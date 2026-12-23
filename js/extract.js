// 《寒潮末日模拟器 v4.0》硬核搜打撤与宿敌伏击系统（外中核三层、双时钟、遇敌博弈、5类撤离闸门与跑尸回收）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  const ENEMIES = [
    { id: 'scav', name: '绝望拾荒者', hp: 28, atk: 9, loot: ['biscuit', 'bottled_water', 'copper_coil'], desc: '手抖握着生锈管子，眼神既害怕又贪婪。' },
    { id: 'raider', name: '铁狼帮掠夺者', hp: 46, atk: 14, loot: ['pork_can', 'diesel_can', 'smoke_bomb'], desc: '穿着加厚旧棉服，腰间挂着撬棍和打火机。' },
    { id: 'beast', name: '变异雪狼', hp: 52, atk: 16, loot: ['amber_fossil', 'wagyu'], desc: '毛皮结满冰甲，呼吸喷出灼热白雾。' },
    { id: 'zealot', name: '零度教狂热哨兵', hp: 60, atk: 17, loot: ['anomaly_core', 'clue_fragment', 'battery'], desc: '赤着双脚踩在雪地里，口中不断念叨静默冰点。' }
  ];

  const RIVALS = [
    { id: 'rival_fox', name: '宿敌·白狐掠夺者', isRival: true, hp: 68, atk: 18, cashDrop: 3200, loot: ['black_box', 'anomaly_core', 'warm_tube'], desc: '戴着白色狐狸半面具，专抢独狼的顶级高价值包，嘴角挂着冷笑。' },
    { id: 'rival_wolf', name: '铁狼队头目·刀疤', isRival: true, hp: 78, atk: 20, cashDrop: 2800, loot: ['bow', 'diesel_can', 'steel_plate'], desc: '扛着改装破门锤，一直盯着业主群里的你！' },
    { id: 'rival_silver', name: '银服清理队长', isRival: true, hp: 82, atk: 19, cashDrop: 4200, loot: ['clue_fragment', 'vaccine_box', 'pcb_board'], desc: '穿着来源不明的隔热银服，声称奉命回收一切违禁线索。' }
  ];

  const GATES = [
    { id: 'safe', name: '主街安全口', desc: '零代价撤离，但耗费较多行动步数。', noiseAdd: 6, cost: null, okRate: 0.96 },
    { id: 'fast', name: '侧巷翻墙捷径', desc: '快速脱身，噪声中等，略耗体温。', noiseAdd: 12, cost: null, okRate: 0.88 },
    { id: 'power', name: '卷帘门通电口', desc: '消耗电池瞬间开闸撤离！', noiseAdd: 18, cost: 'battery', okRate: 0.98 },
    { id: 'rope', name: '天台烟幕滑索', desc: '消耗烟雾弹强行无伤脱身！', noiseAdd: 4, cost: 'smoke_bomb', okRate: 1.0 },
    { id: 'silent', name: '地下暗渠潜行', desc: '极低噪声撤离，但极其湿冷。', noiseAdd: 2, cost: null, wetAdd: 22, okRate: 0.82 }
  ];



  const POCKET_PRIORITY = ['clue_fragment', 'anomaly_core', 'black_box', 'vaccine_box', 'keycard'];
  function addFieldLoot(state, id) {
    if (!HC3.Grid) return false;
    // Try secure 2x2 pocket first for high-value quest items (uses real Grid.addToAny, NEVER touches stash!)
    if (POCKET_PRIORITY.includes(id) && state.pocket && HC3.Grid.addToAny) {
      const pIt = HC3.Grid.addToAny(state, state.pocket, id);
      if (pIt) {
        if (state.extract && Array.isArray(state.extract.pocketLooted)) state.extract.pocketLooted.push({ uid: pIt.uid, id });
        return 'pocket';
      }
    }
    if (state.bag && HC3.Grid.addToAny) {
      const bIt = HC3.Grid.addToAny(state, state.bag, id);
      if (bIt) {
        if (state.extract && Array.isArray(state.extract.bagLooted)) state.extract.bagLooted.push({ uid: bIt.uid, id });
        return 'bag';
      }
    }
    return false;
  }

  const STANCES = {
    stealth: { id: 'stealth', label: '潜行姿态', desc: '遇敌 -22%，警戒涨幅减缓，适合安全摸货。', ambushMod: -0.22, alertMod: 0.65, atkMod: 0.9, lootBonus: 0 },
    normal:  { id: 'normal',  label: '常规姿态', desc: '均衡搜索，提升发现物资与线索的概率。', ambushMod: 0, alertMod: 1.0, atkMod: 1.0, lootBonus: 0.12 },
    offensive:{ id: 'offensive', label: '突击姿态', desc: '遇敌 +22%，攻击 +25%，容易撞见宿敌抢密函。', ambushMod: 0.22, alertMod: 1.25, atkMod: 1.25, lootBonus: 0.08 }
  };

  const MASTERY_RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
  function getMasteryRank(pts) {
    const idx = Math.max(0, Math.min(MASTERY_RANKS.length - 1, Math.floor((pts || 0) / 3)));
    return { rank: MASTERY_RANKS[idx], idx, bonusAtk: idx * 3, armorPierce: idx >= 6 ? 0.12 : 0 };
  }

  const ZONE_SEARCH_LINES = {
    hospital: [
      '你在结霜的药房柜台下摸到半格未封口的铁盒，铝箔反着微光。',
      '玻璃碎渣在靴底发出清脆的“咔嚓”声，走廊尽头似乎有回音。',
      '翻开倒扣的病历夹，里面压着前人留下的物资标记。',
      '冷雾从破窗灌进来，你在护士站抽屉暗格里摸到了冰凉的物资。'
    ],
    service_area: [
      '加油机旁的防雪帆布下藏着半箱未被抢空的应急补给。',
      '狂风卷着碎雪拍打超市玻璃门，货架后传出金属滚落的闷响。',
      '你撬开被冻死的自动贩卖机侧板，指尖几乎粘在铁皮上。',
      '便利店冷柜早已停电，但最底层角落里还压着不少耐寒物资。'
    ],
    cold_chain: [
      '厚重的冷库门缝结满白霜，撬开时一阵刺骨寒气扑面而来。',
      '集装箱内意外保持着整齐堆放，看来上一批拾荒者没敢深入。',
      '冰面上印着几串新鲜却急促的脚印，旁边散落着几件东西。',
      '铁钩在半空轻轻摇晃，发出令人头皮发麻的“吱呀”声。'
    ],
    subway: [
      '应急灯在隧道深处闪烁了一下，照出轨道边被遗弃的战术背包。',
      '漆黑的站台回音极重，你放轻呼吸把手伸进了售票亭暗槽。',
      '一截结冰的电缆垂在闸机上方，附近散落着精密零件。',
      '远处的风管里传来低沉呜咽，像风雪，又像有人在咳嗽。'
    ],
    observatory: [
      '磁暴让仪表盘残针轻轻颤动，记录仪夹层里藏着珍贵线索。',
      '圆顶破口直面墨蓝色极寒夜空，脚下的实验箱覆着一层奇异白霜。',
      '你在备用电源机柜后发现了贴着封条的加密存储盒。',
      '空气里弥漫着微弱的臭氧味，仿佛有什么正注视着这片雪原。'
    ]
  };

  function getZoneStatus(state, mapId) {
    const maps = HC3.EXTRACT_MAPS || [];
    const idx = maps.findIndex(m => m.id === mapId);
    if (idx < 0) return { tag: 'normal', label: '常规' };
    const day = (state && state.day) || 1;
    const boostIdx = (day * 2 + 1) % maps.length;
    const goldIdx = (day * 3 + 2) % maps.length;
    const frozenIdx = (day + 3) % maps.length;
    if (idx === goldIdx && day >= 3) return { tag: 'gold', label: '金星稀有' };
    if (idx === boostIdx) return { tag: 'boost', label: '蓝光掉率+50%' };
    if (idx === frozenIdx && day >= 8 && idx !== 0 && idx !== 1) return { tag: 'frozen', label: '暴雪暂封' };
    return { tag: 'normal', label: '开放' };
  }

  function setStance(state, stanceId) {
    const ex = state && state.extract;
    if (!ex || !STANCES[stanceId]) return { ok: false, msg: '无效姿态' };
    ex.stance = stanceId;
    ex.log.unshift(`切换至【${STANCES[stanceId].label}】：${STANCES[stanceId].desc}`);
    return { ok: true, stance: stanceId };
  }

  function start(state, mapId, rng) {
    const r = rng || Math.random;
    const map = HC3.EXTRACT_MAPS.find(m => m.id === mapId);
    if (!map || state.energy < 18) return { ok: false, msg: '精力不足或地图不存在。' };
    if ((state.vehicleTier || 0) < (map.minVeh || 0)) {
      const needVeh = (HC3.VEHICLES && HC3.VEHICLES[map.minVeh]) ? HC3.VEHICLES[map.minVeh].name : '更高阶载具';
      return { ok: false, msg: `${map.name} 路况险恶，需【${needVeh}】及以上才可抵达。` };
    }
    const zInfo = getZoneStatus(state, mapId);
    if (zInfo.tag === 'frozen' && (state.vehicleTier || 0) < 2) return { ok: false, msg: `${map.name} 今日暴雪封路，需履带雪地摩托及以上或等待明日重开。` };
    state.energy -= 18;

    const veh = HC3.VEHICLES[state.vehicleTier] || HC3.VEHICLES[0];
    const hasCorpse = state.corpseDrop && state.corpseDrop.mapId === mapId;

    state.extract = {
      mapId: map.id,
      mapName: map.name,
      layer: 1, // 1=外围 2=中层 3=核心
      steps: 0,
      maxSteps: 10,
      alert: (map.stars || 2) * 5,
      stance: 'normal',
      weather: r() < 0.35 ? '白毛风骤起' : '静默极寒',
      looted: [],
      bagLooted: [],
      pocketLooted: [],
      encounter: null,
      lockedGate: false,
      corpseRecovered: false,
      hasCorpse: !!hasCorpse,
      carryBonus: (veh.bagCols || 5) * (veh.bagRows || 4),
      desc: map.desc,
      log: [`踏入【${map.name}】外围，载具【${veh.name}】停靠在掩体后。`]
    };
    return { ok: true, msg: `已进入${map.name}` };
  }

  function stepExplore(state, rng) {
    const r = rng || Math.random;
    const ex = state.extract;
    if (!ex || ex.encounter) return { ok: false, msg: '当前无法搜寻。' };
    const map = HC3.EXTRACT_MAPS.find(m => m.id === ex.mapId);
    ex.steps++;

    const veh = HC3.VEHICLES[state.vehicleTier] || HC3.VEHICLES[0];
    const coldCut = Math.min(0.6, (veh.tempBonus || 0) * 0.04);
    const wetMult = 1 + Math.min(0.65, (state.wet || 0) / 100);
    const tempDrop = Math.max(1.5, Math.abs(state.outTemp) * 0.08 * (1 - coldCut) * wetMult);
    state.bodyTemp = Math.max(30, +(state.bodyTemp - tempDrop * 0.45).toFixed(1));
    const stanceCfg = STANCES[ex.stance || 'normal'] || STANCES.normal;
    ex.alert = Math.min(100, Math.round(ex.alert + (8 + ex.layer * 4) * stanceCfg.alertMod));

    // 异能加成
    const hasSnowVeil = state.abilities.some(a => a.id === 'snow_veil');
    const hasEcho = state.abilities.some(a => a.id === 'echo_ear');
    const hasBlink = state.abilities.some(a => a.id === 'stasis_space' && a.branch === 'blink');
    if (hasSnowVeil) ex.alert = Math.max(0, ex.alert - 5);

    // 跑尸找回判定
    if (ex.hasCorpse && !ex.corpseRecovered && r() < 0.45) {
      const items = (state.corpseDrop && state.corpseDrop.items) || [];
      const kept = [];
      const remaining = [];
      items.forEach(id => {
        const slot = addFieldLoot(state, id);
        if (slot) { ex.looted.push(id); kept.push(id); }
        else { remaining.push(id); }
      });
      if (remaining.length > 0) {
        state.corpseDrop = { mapId: ex.mapId, items: remaining };
        ex.corpseRecovered = kept.length > 0 ? false : false;
        ex.log.unshift(`你在雪坑里找回 ${kept.length} 件遗落物资，还有 ${remaining.length} 件因空间不足留在原地。`);
      } else {
        ex.corpseRecovered = true;
        state.corpseDrop = null;
        ex.log.unshift('你在雪坑里找回了自己上次遗落的防水背包！损失失而复得。');
      }
      return { ok: true, type: 'corpse', items: kept, remaining: remaining.length };
    }

    // 遇敌概率
    const ambushRate = Math.max(0.08, Math.min(0.76, (ex.alert / 140) + ex.layer * 0.08 + stanceCfg.ambushMod - (hasSnowVeil ? 0.18 : 0)));
    if (r() < ambushRate) {
      const rivalChance = ex.layer >= 2 ? (0.22 + (state.neighborHate >= 50 ? 0.14 : 0) + (state.flags && state.flags.rival_angered ? 0.18 : 0)) : 0;
      const isRivalAmbush = ex.layer >= 2 && r() < rivalChance;
      const pool = isRivalAmbush ? RIVALS : (ex.layer >= 3 ? ENEMIES : ENEMIES.slice(0, 3));
      const base = pool[Math.floor(r() * pool.length)];
      ex.encounter = {
        ...base,
        curHp: base.hp + (ex.layer - 1) * (isRivalAmbush ? 6 : 10),
        maxHp: base.hp + (ex.layer - 1) * (isRivalAmbush ? 6 : 10),
        turn: 1
      };
      const warn = hasEcho ? '（回声耳提前预警了他的脚步！）' : '';
      const tag = isRivalAmbush ? '【宿敌伏击】' : '【遇敌】';
      ex.log.unshift(`${tag}${base.name}堵住了通道！${warn}`);
      return { ok: true, type: 'encounter', isRival: isRivalAmbush, enemy: ex.encounter };
    }

    // 搜刮战利品
    const zStatus = getZoneStatus(state, ex.mapId);
    const pool = (map.pool || []).slice();
    if ((ex.layer >= 3 || zStatus.tag === 'gold') && map.gold && map.gold.length) pool.push(...map.gold);
    if (zStatus.tag === 'gold' && map.gold && map.gold.length) pool.push(...map.gold);
    if (ex.layer >= 2 && r() < 0.35) pool.push('clue_fragment');
    if (ex.layer >= 3 && r() < 0.35) pool.push('anomaly_core');
    if (hasBlink && r() < 0.3) pool.push('pcb_board');

    const extraRoll = (zStatus.tag === 'boost' && r() < 0.5) || (zStatus.tag === 'gold' && r() < 0.45) || (r() < stanceCfg.lootBonus);
    const count = (ex.layer >= 3 ? 2 : 1) + (extraRoll ? 1 : 0);
    const flavorPool = ZONE_SEARCH_LINES[ex.mapId] || ZONE_SEARCH_LINES.service_area;
    const flavorLine = flavorPool[Math.floor(r() * flavorPool.length)];
    const gained = [];
    for (let i = 0; i < count; i++) {
      const id = pool[Math.floor(r() * pool.length)];
      const slot = addFieldLoot(state, id);
      if (slot) {
        gained.push(id);
        ex.looted.push(id);
      } else {
        ex.log.unshift(`⚠️ 背包已满，未能装下 ${(HC3.ITEMS[id] || {}).name || id}（可当场消耗腾格）。`);
      }
    }

    if (gained.length > 0) {
      const names = gained.map(id => (HC3.ITEMS[id] || {}).name || id).join('、');
      ex.log.unshift(`${flavorLine} 收获：${names}。`);
    } else {
      ex.log.unshift(`${flavorLine} 空间不足，本次未能带走物资。`);
    }

    // 失温警告 / 死前一瞬近失感
    if (state.bodyTemp <= 33.5) {
      state.psychStats.nearMisses++;
      ex.log.unshift('⚠️ 体温警报！指尖已经发麻，建议立刻撤离或深入赌一把！');
    }
    return { ok: true, type: 'loot', gained };
  }

  function goDeeper(state) {
    const ex = state.extract;
    if (!ex || ex.encounter || ex.layer >= 3) return { ok: false, msg: '已抵达最深层核心。' };
    ex.layer++;
    ex.alert = Math.min(100, ex.alert + 10);
    ex.log.unshift(`推开结霜铁门，踏入【${layerName(ex.layer)}】！高价值物资概率上升。`);
    return { ok: true, layer: ex.layer };
  }

  function resolveEncounter(state, mode, rng) {
    const r = rng || Math.random;
    const ex = state.extract;
    if (!ex || !ex.encounter) return { ok: false };
    const en = ex.encounter;

    const fieldGrids = [state.bag, state.pocket].filter(Boolean);
    const hasCrowbar = HC3.Grid.countItem(state, 'crowbar', fieldGrids) > 0;
    const hasBow = HC3.Grid.countItem(state, 'bow', fieldGrids) > 0;
    const hasBerserk = state.abilities.some(a => a.id === 'berserk_over');
    const hasArmor = state.abilities.some(a => a.id === 'frost_armor');

    if (mode === 'smoke') {
      if (!HC3.Grid.consumeItem(state, 'smoke_bomb', 1, fieldGrids)) return { ok: false, msg: '背包里没有烟雾弹。' };
      ex.encounter = null;
      ex.alert = Math.max(0, ex.alert - 15);
      ex.log.unshift('砰！烟雾弹炸开白雾，你从侧翼优雅脱战。');
      return { ok: true, result: 'flee' };
    }

    if (mode === 'flee') {
      const ok = r() < (hasBerserk ? 0.85 : 0.65);
      if (ok) {
        ex.encounter = null;
        ex.alert = Math.min(100, ex.alert + 8);
        ex.log.unshift('你利用废墟掩体甩开了对方！');
        return { ok: true, result: 'flee' };
      } else {
        const dmg = Math.max(4, en.atk - (hasArmor ? 6 : 0));
        state.hp = Math.max(0, state.hp - dmg);
        ex.log.unshift(`脱身慢了半拍，被擦伤 -${dmg} HP！`);
        if (state.hp <= 0) {
          state.extract = null;
          if (state.log) state.log.unshift({ day: state.day, kind: 'danger', text: '💀 在撤退途中失血倒下，再没能站起来。' });
          if (HC3.Engine && HC3.Engine.checkEnding) HC3.Engine.checkEnding(state);
          return { ok: true, result: 'dead', dmg };
        }
        return { ok: true, result: 'hit', dmg };
      }
    }

    if (mode === 'bribe') {
      const bribePool = ['biscuit', 'pork_can', 'cigarette', 'bottled_water'];
      const spent = bribePool.find(id => HC3.Grid.consumeItem(state, id, 1, fieldGrids));
      if (!spent) return { ok: false, msg: '没有可供脱身的饼干/罐头/香烟/饮水。' };
      ex.encounter = null;
      ex.alert = Math.max(0, ex.alert - 10);
      ex.log.unshift(`你将 ${(HC3.ITEMS[spent] || {}).name || spent} 扔进雪堆，趁对方争抢转身撤离！`);
      return { ok: true, result: 'bribe', spent };
    }

    if (mode === 'ambush') {
      const ambushOk = r() < (ex.stance === 'stealth' ? 0.78 : 0.48);
      if (!ambushOk) {
        const dmg = Math.max(5, Math.round(en.atk * 1.15) - (hasArmor ? 6 : 0));
        state.hp = Math.max(0, state.hp - dmg);
        ex.log.unshift(`偷袭被察觉！遭反击 -${dmg} HP！`);
        if (state.hp <= 0) {
          state.extract = null;
          if (state.log) state.log.unshift({ day: state.day, kind: 'danger', text: '💀 偷袭失手遭反杀，倒在了冰冷废墟里。' });
          if (HC3.Engine && HC3.Engine.checkEnding) HC3.Engine.checkEnding(state);
          return { ok: true, result: 'dead', dmg };
        }
        return { ok: true, result: 'hit', dmg };
      }
      const crit = Math.round((26 + (hasCrowbar ? 14 : 0) + (hasBow ? 20 : 0)) * 1.35);
      en.curHp -= crit;
      ex.log.unshift(`潜行背刺暴击！造成 ${crit} 伤害！`);
      if (en.curHp > 0) return { ok: true, result: 'trade', dmg: 0 };
      const dropAmb = en.loot[Math.floor(r() * en.loot.length)];
      const ambSlot = addFieldLoot(state, dropAmb);
      if (ambSlot) ex.looted.push(dropAmb);
      ex.encounter = null;
      state.combatMastery = (state.combatMastery || 0) + (en.isRival ? 2 : 1);
      state.san = Math.min(100, state.san + (en.isRival ? 16 : 6));
      if (en.isRival) {
        const cashGain = en.cashDrop || 2500;
        state.cash += cashGain;
        state.hygge = Math.min(100, state.hygge + 12);
        state.auctionUnlocked = true;
        state.flags.rival_defeated = true;
        state.psychStats.slapMoments++;
        state.psychStats.rivalWins = (state.psychStats.rivalWins || 0) + 1;
        ex.log.unshift(`🔥 暗杀宿敌【${en.name}】！缴获 ${(HC3.ITEMS[dropAmb] || {}).name || dropAmb} 与现金 ¥${cashGain}！`);
      } else {
        ex.log.unshift(`潜行一击解决【${en.name}】！缴获 ${(HC3.ITEMS[dropAmb] || {}).name || dropAmb}。`);
      }
      return { ok: true, result: 'win', drop: dropAmb, isRival: !!en.isRival };
    }

    // fight
    const stanceAtk = (STANCES[ex.stance || 'normal'] || STANCES.normal).atkMod;
    const mast = getMasteryRank(state.combatMastery || 0);
    let atk = Math.round((18 + (hasCrowbar ? 12 : 0) + (hasBow ? 18 : 0) + (hasBerserk ? 16 : 0) + mast.bonusAtk) * stanceAtk * (1 + (mast.armorPierce || 0)));
    if (state.overloadActive) atk = Math.round(atk * 1.45);
    en.curHp -= atk;
    ex.alert = Math.min(100, ex.alert + 10);

    if (en.curHp <= 0) {
      const drop = en.loot[Math.floor(r() * en.loot.length)];
      const dropSlot = addFieldLoot(state, drop);
      if (dropSlot) ex.looted.push(drop);
      else ex.log.unshift(`⚠️ 背包已满，战利品 ${(HC3.ITEMS[drop] || {}).name || drop} 遗落在现场。`);
      ex.encounter = null;
      state.combatMastery = (state.combatMastery || 0) + (en.isRival ? 2 : 1);
      state.san = Math.min(100, state.san + (en.isRival ? 16 : 6));
      if (en.isRival) {
        const cashGain = en.cashDrop || 2500;
        state.cash += cashGain;
        state.hygge = Math.min(100, state.hygge + 12);
        state.auctionUnlocked = true;
        state.flags.rival_defeated = true;
        state.psychStats.slapMoments++;
        state.psychStats.rivalWins = (state.psychStats.rivalWins || 0) + 1;
        ex.log.unshift(`🔥 反杀宿敌【${en.name}】！缴获 ${(HC3.ITEMS[drop] || {}).name || drop} 与现金 ¥${cashGain}，同时搜出地下拍卖会密函！`);
      } else {
        ex.log.unshift(`一击制胜击退【${en.name}】！缴获 ${(HC3.ITEMS[drop] || {}).name || drop}。`);
      }
      return { ok: true, result: 'win', drop, isRival: !!en.isRival };
    }

    const dmg = Math.max(3, en.atk - (hasArmor ? 6 : 0) - (hasBow ? 3 : 0));
    state.hp = Math.max(0, state.hp - dmg);
    en.turn++;
    ex.log.unshift(`互换一轮：造成 ${atk} 伤害，对方残血 ${en.curHp}，你受 ${dmg} 伤害。`);
    if (state.hp <= 0) {
      state.extract = null;
      if (state.log) state.log.unshift({ day: state.day, kind: 'danger', text: '💀 在废墟交战中重伤不治，倒在了风雪之中。' });
      if (HC3.Engine && HC3.Engine.checkEnding) HC3.Engine.checkEnding(state);
      return { ok: true, result: 'dead', dmg };
    }
    return { ok: true, result: 'trade', dmg };
  }

  function attemptGate(state, gateId, rng) {
    const r = rng || Math.random;
    const ex = state.extract;
    if (!ex || ex.encounter) return { ok: false, msg: '战斗中无法撤离。' };
    const gate = GATES.find(g => g.id === gateId) || GATES[0];
    const fieldGrids = [state.bag, state.pocket].filter(Boolean);
    if (gate.cost && !HC3.Grid.consumeItem(state, gate.cost, 1, fieldGrids)) {
      return { ok: false, msg: `缺少撤离耗材（仅限随身背包）：${(HC3.ITEMS[gate.cost] || {}).name || gate.cost}` };
    }
    if (gate.noiseAdd) { state.noise = Math.min(100, (state.noise || 0) + gate.noiseAdd); ex.alert = Math.min(100, (ex.alert || 0) + gate.noiseAdd); }
    if (gate.wetAdd) state.wet = Math.min(100, (state.wet || 0) + gate.wetAdd);

    const hasBlink = state.abilities.some(a => a.id === 'stasis_space' && a.branch === 'blink');
    const chance = Math.min(1, gate.okRate + (hasBlink ? 0.15 : 0) - (ex.alert > 85 ? 0.22 : 0));

    if (r() < chance) {
      state.psychStats.extractWins++;
      const lootCount = ex.looted.length;
      state.log.unshift({ day: state.day, kind: 'extract', text: `✅ 成功从【${ex.mapName}】经【${gate.name}】安全撤离，带回 ${lootCount} 件物资！` });
      // 更新破译线索进度
      const clues = ex.looted.filter(id => id === 'clue_fragment' || id === 'black_box').length;
      if (clues > 0) state.causeProgress = Math.min(100, state.causeProgress + clues * 12);
      state.extract = null;
      return { ok: true, success: true, lootCount, gate: gate.name };
    }
    return failExtract(state, `在【${gate.name}】遭遇阻击，仓促逃回安全屋遗落了部分战利品。`);
  }

  function failExtract(state, msg) {
    const ex = state.extract;
    if (!ex) return { ok: false };
    state.psychStats.extractFails++;
    state.psychStats.nearMisses++;
    state.hp = Math.max(12, state.hp - 12);
    state.bodyTemp = Math.max(33.5, state.bodyTemp);
    // 只掉落背包中的一半战利品（保密口袋不受影响，真实从 bag 移除防复制！）
    const bagEntries = Array.isArray(ex.bagLooted) ? ex.bagLooted : [];
    const dropCount = Math.ceil(bagEntries.length / 2);
    const drop = [];
    for (let i = 0; i < dropCount; i++) {
      const entry = bagEntries[i];
      if (!entry) continue;
      if (state.bag && HC3.Grid && HC3.Grid.removeByUid(state.bag, entry.uid)) {
        drop.push(entry.id);
      }
    }
    if (drop.length) {
      if (state.corpseDrop && state.corpseDrop.mapId === ex.mapId && Array.isArray(state.corpseDrop.items)) {
        state.corpseDrop.items = state.corpseDrop.items.concat(drop);
      } else {
        state.corpseDrop = { mapId: ex.mapId, items: drop };
      }
    }
    state.log.unshift({ day: state.day, kind: 'warn', text: `⚠️ ${msg}（可重返同一地图找回遗落包裹！）` });
    state.extract = null;
    return { ok: true, success: false, msg };
  }

  function layerName(lv) {
    return lv === 1 ? '外围' : lv === 2 ? '中层' : '核心禁区';
  }

  HC3.Extract = { GATES, ENEMIES, RIVALS, STANCES, addFieldLoot, getMasteryRank, getZoneStatus, setStance, start, stepExplore, goDeeper, resolveEncounter, attemptGate, layerName };
})(window);
