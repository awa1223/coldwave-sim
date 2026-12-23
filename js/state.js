// 《寒潮末日模拟器 v3.0》状态工厂、存档与跨周目元进度
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  const SAVE_KEY = 'hc3_save_v1';
  const META_KEY = 'hc3_meta_v1';

  function loadMeta() {
    const def = { echoPoints: 0, runs: 0, endings: [], perks: [], bestDay: -7, codexCauses: [] };
    try {
      const raw = localStorage.getItem(META_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return {
            ...def,
            ...parsed,
            endings: Array.isArray(parsed.endings) ? parsed.endings : [],
            perks: Array.isArray(parsed.perks) ? parsed.perks : [],
            codexCauses: Array.isArray(parsed.codexCauses) ? parsed.codexCauses : []
          };
        }
      }
    } catch (e) {}
    return def;
  }

  function saveMeta(meta) {
    try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {}
  }

  function pickWeighted(list, rng) {
    const r = rng || Math.random;
    const total = list.reduce((s, x) => s + (x.weight || 1), 0);
    let roll = r() * total;
    for (const item of list) {
      roll -= item.weight || 1;
      if (roll <= 0) return item;
    }
    return list[0];
  }

  function pickOne(list, rng) {
    const r = rng || Math.random;
    return list[Math.floor(r() * list.length)];
  }

  function createEmptyGrid(cols, rows) {
    return { cols, rows, cells: Array.from({ length: rows }, () => Array(cols).fill(null)), items: [] };
  }

  function createState(options) {
    const opts = options || {};
    const rng = opts.rng || Math.random;
    const meta = opts.meta || loadMeta();

    const origin = opts.originId
      ? HC3.ORIGINS.find(o => o.id === opts.originId) || HC3.ORIGINS[0]
      : pickWeighted(HC3.ORIGINS, rng);

    const cause = opts.causeId
      ? HC3.CAUSES.find(c => c.id === opts.causeId) || HC3.CAUSES[0]
      : pickOne(HC3.CAUSES, rng);

    const startAbIds = Object.keys(HC3.START_ABILITIES);
    const initialAbilities = [];
    if (origin.id !== 'mortal') {
      const chosen = opts.startAbId && HC3.START_ABILITIES[opts.startAbId]
        ? opts.startAbId
        : pickOne(startAbIds, rng);
      initialAbilities.push({ id: chosen, lv: 1, branch: null, distorted: false });
      if (origin.id === 'heavenly') {
        const rest = startAbIds.filter(id => id !== chosen);
        initialAbilities.push({ id: pickOne(rest, rng), lv: 1, branch: null, distorted: false });
      }
    }

    const richBonus = meta.perks.includes('rich_start') ? 20000 : 0;
    const clueStart = meta.perks.includes('early_clue') ? 20 : 0;
    const doorStart = meta.perks.includes('warm_door') ? 1 : 0;
    const endedCount = Array.isArray(meta.endings) ? meta.endings.length : 0;
    const codexCashBonus = endedCount >= 6 ? 20000 : endedCount >= 3 ? 8000 : 0;
    const codexClueBonus = endedCount >= 3 ? 10 : 0;
    const codexHpBonus = endedCount >= 6 ? 10 : 0;

    const prepDays = (typeof opts.prepDays === 'number' && opts.prepDays >= 1)
      ? Math.round(opts.prepDays)
      : (45 + Math.floor(rng() * 76)); // 45 至 120 天随机筹备期
    const startOutTemp = Math.round(Math.min(22, Math.max(0, prepDays * 0.16)));

    const s = {
      schemaVersion: 32,
      day: -prepDays,
      prepDaysInitial: prepDays,
      phase: 'prep', // prep | early | mid | deep | extreme
      outTemp: startOutTemp,
      roomTemp: 20,
      bodyTemp: 37.0,
      hp: 100 + codexHpBonus,
      maxHp: 100 + codexHpBonus,
      food: 90,
      water: 90,
      san: 88,
      hygge: 65,
      energy: 100,
      maxEnergy: 100,
      wet: 0,
      co: 0,
      noise: 5,
      heat: 8,
      cash: 12000 + (origin.cashBonus || 0) + richBonus + codexCashBonus,
      powerLvl: 'L2', // L1 | L2 | L3
      battery: 65,
      maxBattery: 100,
      fuel: 3, // 柴油储备单位（可与背包联动）

      // 隐藏成因与破译
      causeId: cause.id,
      causeProgress: clueStart + codexClueBonus,
      bunkerName: (meta && meta.bunkerName) || '1802 温暖堡垒',
      strange: Math.round(cause.strangeBase * 10),
      causeRevealed: false,

      // 安全屋 5 线与陷阱
      bunker: { door: doorStart, wall: 0, power: 0, heat: 0, life: 0 },
      doorArmor: 100,
      doorMaxArmor: 100,
      trapsInstalled: [],
      trapCd: {},

      // 邻里与攻防
      neighborHate: 12,
      moleClue: 0,
      molePurged: false,
      auctionUnlocked: false,
      auctionBought: [],
      bulkBought: [],
      luxuryDoneToday: [],

      // 载具与宠物
      vehicleTier: 0,
      pet: meta.perks.includes('dog_bond') ? { id: 'dog', name: (meta && meta.petName) || '雪獒', awakened: false, fedToday: true } : null,

      // 异能体系
      originId: origin.id,
      abilities: initialAbilities,
      bodyLoad: initialAbilities.reduce((sum, a) => {
        const def = HC3.START_ABILITIES[a.id] || HC3.MID_ABILITIES[a.id];
        return sum + (def ? def.load : 10);
      }, 0),
      mutation: 0,
      overloadActive: false,
      activeSynergies: [],
      axes: { blood: 0, devour: 0, forge: 0, mind: 0, omen: 0 },

      // 势力关系
      factions: { shield: 0, hearth: 10, wolf: 0, zero: 0 },

      // 2D 网格背包（6x5主包 + 2x2保密口袋 + 安全屋仓库10x6）
      bag: createEmptyGrid(6, 5),
      pocket: createEmptyGrid(2, 2),
      stash: createEmptyGrid(10, 6),
      nextUid: 1,

      // 搜打撤运行态与 v31 字段
      extract: null,
      corpseDrop: null, // { mapId, items: [id...] }
      combatMastery: 0,
      trackedRecipeId: null,
      cookSimpleCountToday: 0,
      flashTradeDoneToday: false,
      groupDoneToday: [],

      // 事件与日志
      seenEvents: [],
      anchoredEvent: meta.anchoredEvent ? { ...meta.anchoredEvent, triggered: false } : null,
      jobId: (opts && opts.jobId) ? opts.jobId : ((meta && meta.selectedJobId) || 'ordinary'),
      jobSkillsUsedToday: [],
      flags: {},
      currentEvent: null,
      tempHistory: [{ day: -prepDays, out: startOutTemp, room: 20 }],
      chatLog: [],
      log: [],
      gameOver: false,
      ending: null,
      score: 0,

      // 心理学追踪指标（供实证审计用）
      psychStats: {
        contrastPeaks: 0,
        nearMisses: 0,
        slapMoments: 0,
        awakenCount: initialAbilities.length,
        trapCombos: 0,
        extractWins: 0,
        extractFails: 0,
        groupFlexes: 0,
        bulkOrders: 0,
        hyggeStreak: 0,
        maxContrast: 1.0
      }
    };

    // 开局自带基础实用物品
    const startBag = ['biscuit', 'bottled_water', 'crowbar', 'heat_pad', 'crank_light'];
    const startStash = ['pork_can', 'pork_can', 'cocoa', 'water_jug', 'coal_bag', 'jacket', 'ibuprofen'];
    if (HC3.Grid) {
      startBag.forEach(id => HC3.Grid.addToAny(s, s.bag, id));
      startStash.forEach(id => HC3.Grid.addToAny(s, s.stash, id));
      if (origin.id === 'heavenly') {
        ['hot_lamb_pot', 'wagyu', 'steel_plate', 'diesel_can'].forEach(id => HC3.Grid.addToAny(s, s.stash, id));
      }
      if (endedCount >= 6) {
        HC3.Grid.addToAny(s, s.bag, 'clue_fragment');
      }
    }

    s.log.push({ day: -prepDays, kind: 'sys', text: `【重生归来】你回到了极寒降临前的第 ${prepDays} 天（据点：${s.bunkerName}）。距离灾难爆发还有 ${prepDays} 天，抓紧时间做好准备。` });
    if (s.anchoredEvent && s.anchoredEvent.title) {
      s.log.push({ day: -prepDays, kind: 'ab', text: `【前世预知】你清晰记得有一件事一定会再次发生：「${s.anchoredEvent.title}」。` });
    }
    if (codexCashBonus > 0) {
      s.log.push({ day: -prepDays, kind: 'ok', text: `【图鉴里程碑加成】${endedCount >= 6 ? '极寒全知者' : '破冰先驱'}生效：启动资金 +¥${codexCashBonus.toLocaleString()}，真相线索 +${codexClueBonus}%${codexHpBonus ? `，生命上限 +${codexHpBonus}，附赠线索残片` : ''}！` });
    }
    if (initialAbilities.length) {
      const abNames = initialAbilities.map(a => (HC3.START_ABILITIES[a.id] || {}).name || a.id).join('、');
      s.log.push({ day: -prepDays, kind: 'ab', text: `觉醒开局异能：${abNames}。` });
    }
    return s;
  }

  function saveState(s) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function migrateState(s) {
    if (!s || typeof s !== 'object' || Array.isArray(s)) return null;
    if (typeof s.day !== 'number' || !s.bag || !Array.isArray(s.bag.items) || !s.stash || !Array.isArray(s.stash.items)) {
      return null;
    }
    if (!s.pocket || !Array.isArray(s.pocket.items)) {
      s.pocket = createEmptyGrid(2, 2);
    }
    if (typeof s.wet !== 'number' || !Number.isFinite(s.wet)) s.wet = 0;
    if (typeof s.fuel !== 'number' || !Number.isFinite(s.fuel)) s.fuel = 0;
    if (typeof s.combatMastery !== 'number' || !Number.isFinite(s.combatMastery)) s.combatMastery = 0;
    if (s.corpseDrop === undefined) s.corpseDrop = null;
    if (s.trackedRecipeId === undefined) s.trackedRecipeId = null;
    if (typeof s.cookSimpleCountToday !== 'number') s.cookSimpleCountToday = 0;
    if (typeof s.flashTradeDoneToday !== 'boolean') s.flashTradeDoneToday = false;
    if (!Array.isArray(s.groupDoneToday)) s.groupDoneToday = [];
    if (!s.factions || typeof s.factions !== 'object') s.factions = { shield: 0, hearth: 10, wolf: 0, zero: 0 };
    if (!s.bunker || typeof s.bunker !== 'object') s.bunker = { door: 0, wall: 0, power: 0, heat: 0, life: 0 };
    s.schemaVersion = 31;
    return s;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return migrateState(parsed);
      }
    } catch (e) {}
    return null;
  }

  function clearSave() {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  }

  HC3.State = { loadMeta, saveMeta, createState, saveState, loadState, migrateState, clearSave, createEmptyGrid };
})(window);
