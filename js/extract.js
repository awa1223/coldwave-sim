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

  function start(state, mapId, rng) {
    const r = rng || Math.random;
    const map = HC3.EXTRACT_MAPS.find(m => m.id === mapId);
    if (!map || state.energy < 18) return { ok: false, msg: '精力不足或地图不存在。' };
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
      weather: r() < 0.35 ? '白毛风骤起' : '静默极寒',
      looted: [],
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
    const tempDrop = Math.max(1.5, Math.abs(state.outTemp) * 0.08 * (1 - coldCut));
    state.bodyTemp = Math.max(30, +(state.bodyTemp - tempDrop * 0.45).toFixed(1));
    ex.alert = Math.min(100, ex.alert + 8 + ex.layer * 4);

    // 异能加成
    const hasSnowVeil = state.abilities.some(a => a.id === 'snow_veil');
    const hasEcho = state.abilities.some(a => a.id === 'echo_ear');
    const hasBlink = state.abilities.some(a => a.id === 'stasis_space' && a.branch === 'blink');
    if (hasSnowVeil) ex.alert = Math.max(0, ex.alert - 5);

    // 跑尸找回判定
    if (ex.hasCorpse && !ex.corpseRecovered && r() < 0.45) {
      ex.corpseRecovered = true;
      const items = (state.corpseDrop && state.corpseDrop.items) || [];
      items.forEach(id => { ex.looted.push(id); HC3.Grid.addSmart(state, id); });
      state.corpseDrop = null;
      ex.log.unshift('你在雪坑里找回了自己上次遗落的防水背包！损失失而复得。');
      return { ok: true, type: 'corpse', items };
    }

    // 遇敌概率
    const ambushRate = Math.min(0.68, (ex.alert / 140) + ex.layer * 0.08 - (hasSnowVeil ? 0.18 : 0));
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
    const pool = (map.pool || []).slice();
    if (ex.layer >= 3 && map.gold && map.gold.length) pool.push(...map.gold);
    if (ex.layer >= 2 && r() < 0.35) pool.push('clue_fragment');
    if (ex.layer >= 3 && r() < 0.35) pool.push('anomaly_core');
    if (hasBlink && r() < 0.3) pool.push('pcb_board');

    const count = ex.layer >= 3 ? 2 : 1;
    const gained = [];
    for (let i = 0; i < count; i++) {
      const id = pool[Math.floor(r() * pool.length)];
      gained.push(id);
      ex.looted.push(id);
      HC3.Grid.addSmart(state, id);
    }

    const names = gained.map(id => (HC3.ITEMS[id] || {}).name || id).join('、');
    ex.log.unshift(`在【${layerName(ex.layer)}】搜到：${names}。`);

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

    const hasCrowbar = HC3.Grid.countItem(state, 'crowbar') > 0;
    const hasBow = HC3.Grid.countItem(state, 'bow') > 0;
    const hasBerserk = state.abilities.some(a => a.id === 'berserk_over');
    const hasArmor = state.abilities.some(a => a.id === 'frost_armor');

    if (mode === 'smoke') {
      if (!HC3.Grid.consumeItem(state, 'smoke_bomb', 1)) return { ok: false, msg: '背包里没有烟雾弹。' };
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
        return { ok: true, result: 'hit', dmg };
      }
    }

    // fight
    let atk = 18 + (hasCrowbar ? 12 : 0) + (hasBow ? 18 : 0) + (hasBerserk ? 16 : 0);
    if (state.overloadActive) atk = Math.round(atk * 1.45);
    en.curHp -= atk;
    ex.alert = Math.min(100, ex.alert + 10);

    if (en.curHp <= 0) {
      const drop = en.loot[Math.floor(r() * en.loot.length)];
      ex.looted.push(drop);
      HC3.Grid.addSmart(state, drop);
      ex.encounter = null;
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
      return failExtract(state, '在废墟交战中重伤撤回，遗落了本次战利品。');
    }
    return { ok: true, result: 'trade', dmg };
  }

  function attemptGate(state, gateId, rng) {
    const r = rng || Math.random;
    const ex = state.extract;
    if (!ex || ex.encounter) return { ok: false, msg: '战斗中无法撤离。' };
    const gate = GATES.find(g => g.id === gateId) || GATES[0];
    if (gate.cost && !HC3.Grid.consumeItem(state, gate.cost, 1)) {
      return { ok: false, msg: `缺少撤离耗材：${(HC3.ITEMS[gate.cost] || {}).name || gate.cost}` };
    }
    if (gate.wetAdd) state.wet = Math.min(100, state.wet + gate.wetAdd);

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
    // 掉一半战利品到跑尸点
    const drop = ex.looted.slice(0, Math.ceil(ex.looted.length / 2));
    if (drop.length) {
      state.corpseDrop = { mapId: ex.mapId, items: drop };
    }
    state.log.unshift({ day: state.day, kind: 'warn', text: `⚠️ ${msg}（可重返同一地图找回遗落包裹！）` });
    state.extract = null;
    return { ok: true, success: false, msg };
  }

  function layerName(lv) {
    return lv === 1 ? '外围' : lv === 2 ? '中层' : '核心禁区';
  }

  HC3.Extract = { GATES, ENEMIES, RIVALS, start, stepExplore, goDeeper, resolveEncounter, attemptGate, layerName };
})(window);
