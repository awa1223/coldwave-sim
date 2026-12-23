// 《寒潮末日模拟器 v7.0》核心演算引擎（热力学/反差多巴胺/业主群/异能进化/陷阱连招/拍卖/内鬼/结局）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function getPhase(day) {
    if (day < 0) return 'prep';
    if (day <= 6) return 'early';
    if (day <= 16) return 'mid';
    if (day <= 28) return 'deep';
    return 'extreme';
  }

  function getBunkerStats(s) {
    const d = HC3.BUNKER_LINES.door.levels[s.bunker.door] || HC3.BUNKER_LINES.door.levels[0];
    const w = HC3.BUNKER_LINES.wall.levels[s.bunker.wall] || HC3.BUNKER_LINES.wall.levels[0];
    const p = HC3.BUNKER_LINES.power.levels[s.bunker.power] || HC3.BUNKER_LINES.power.levels[0];
    const h = HC3.BUNKER_LINES.heat.levels[s.bunker.heat] || HC3.BUNKER_LINES.heat.levels[0];
    const l = HC3.BUNKER_LINES.life.levels[s.bunker.life] || HC3.BUNKER_LINES.life.levels[0];
    return {
      def: d.def + w.def,
      insul: d.insul + w.insul,
      noiseCut: Math.min(92, Math.round((d.noiseCut + w.noiseCut) * 0.65)),
      powerCap: p.powerCap,
      genBonus: p.genBonus,
      heatOut: h.heatBonus || 0,
      coRisk: h.coRisk || 0,
      hyggeBonus: l.sanBonus || 0
    };
  }

  // 核心心理学公式：门外地狱 vs 门内天堂 反差倍率（最高 2.6x）
  function getContrastMultiplier(s) {
    const delta = s.roomTemp - s.outTemp;
    if (delta <= 15) return 1.0;
    const mult = 1.0 + Math.min(1.6, (delta - 15) * 0.032);
    return +mult.toFixed(2);
  }

  function computeTemp(s) {
    const cause = HC3.CAUSES.find(c => c.id === s.causeId) || HC3.CAUSES[0];
    if (s.day < 0) {
      const preWave = Math.sin(s.day * 0.45) * 1.5;
      return Math.round(clamp(Math.abs(s.day) * 0.16 + preWave, -2, 22));
    }
    // 阶梯降温曲线：Day 0 = -15，Day 15 = -48，Day 30+ = -68 附近波动
    const base = -16 + s.day * cause.tempSlope * 0.78;
    const wave = Math.sin(s.day * 0.7) * 4;
    return Math.round(clamp(base + wave, -78, -6));
  }

  function hasDiscount(s) {
    return s.abilities.some(a => a.id === 'batch_store');
  }

  function getPrice(s, base) {
    return Math.round(base * (hasDiscount(s) ? 0.85 : 1.0));
  }

  function log(s, kind, text) {
    s.log.unshift({ day: s.day, kind, text });
    if (s.log.length > 80) s.log.length = 80;
  }

  // 筹备期：零售购买
  function buyItem(s, itemId) {
    if (s.phase !== 'prep') return { ok: false, msg: '极寒降临后常规零售商店已关闭。' };
    const def = HC3.ITEMS[itemId];
    if (!def) return { ok: false, msg: '商品不存在。' };
    const stock = (HC3.SHOP_STOCK || []).find(x => (typeof x === 'string' ? x : x.id) === itemId);
    const basePrice = (stock && typeof stock === 'object' && stock.price != null) ? stock.price : def.value;
    const price = getPrice(s, basePrice);
    if (s.cash < price) return { ok: false, msg: '现金不足。' };
    const placed = HC3.Grid.addSmart(s, itemId);
    if (!placed) return { ok: false, msg: '背包与仓库空间都已满！请先整理或食用。' };
    s.cash -= price;
    if (s.phase === 'prep') {
      const heatAdd = hasDiscount(s) ? 2 : 3;
      s.heat = clamp(s.heat + heatAdd, 0, 100);
    }
    log(s, 'buy', `购入【${def.name}】（¥${price}）。`);
    return { ok: true, price, item: def };
  }

  // 筹备期：老字号大宗现做热食定制
  function buyBulkOrder(s, orderId) {
    const ord = HC3.BULK_ORDERS.find(o => o.id === orderId);
    if (!ord) return { ok: false, msg: '套餐不存在。' };
    if (s.bulkBought.includes(orderId)) return { ok: false, msg: '该定制单已完成交付。' };
    const price = getPrice(s, ord.cost);
    if (s.cash < price) return { ok: false, msg: '现金不足。' };
    s.cash -= price;
    s.heat = clamp(s.heat + (hasDiscount(s) ? Math.ceil(ord.heat * 0.65) : ord.heat), 0, 100);
    s.bulkBought.push(orderId);
    s.psychStats.bulkOrders++;
    const totalQty = ord.qty || 1;
    let added = 0;
    for (let i = 0; i < totalQty; i++) {
      if (HC3.Grid.addSmart(s, ord.itemId)) added++;
    }
    if (added < totalQty) {
      const unitRefund = Math.round(price / totalQty);
      s.cash += unitRefund * (totalQty - added);
      log(s, 'warn', `⚠️ 仓库空间不足，${totalQty - added} 份未交付已自动折返 ¥${unitRefund * (totalQty - added)}。`);
    }
    s.san = clamp(s.san + 12, 0, 100);
    s.hygge = clamp(s.hygge + 16, 0, 100);
    log(s, 'buy', `🍲 大宗定制【${ord.name}】到货！塞入 ${added} 份热腾腾硬货，心情暴涨！`);
    return { ok: true, ord, added };
  }

  // 筹备期：金融眼 / 套现打野
  function cashOutAction(s) {
    if (s.phase !== 'prep') return { ok: false, msg: '极寒降临后银行已停摆。' };
    if (s.energy < 15) return { ok: false, msg: '精力不足。' };
    s.energy -= 15;
    const hasFin = s.abilities.some(a => a.id === 'finance_eye');
    const gain = Math.round((hasFin ? 16500 : 9500) + Math.random() * 5500);
    s.cash += gain;
    s.heat = clamp(s.heat + (hasFin ? 6 : 10), 0, 100);
    s.san = clamp(s.san + 5, 0, 100);
    log(s, 'cash', `📈 成功套现/清仓变现 +¥${gain.toLocaleString()}，热度上升！`);
    return { ok: true, gain };
  }

  // 安全屋升级
  function upgradeBunker(s, lineKey) {
    const line = HC3.BUNKER_LINES[lineKey];
    if (!line) return { ok: false, msg: '升级线不存在。' };
    const cur = s.bunker[lineKey] || 0;
    if (cur >= 3) return { ok: false, msg: '已达到最高 T3 堡垒阶位。' };
    const next = line.levels[cur + 1];
    const hasBP = s.abilities.some(a => a.id === 'blueprint_mind');
    const cost = Math.round(next.cost * (hasBP ? 0.8 : 1.0));
    if (s.cash < cost) return { ok: false, msg: `现金不足（需要 ¥${cost.toLocaleString()}）。` };

    for (const [matId, qty] of Object.entries(next.mat || {})) {
      if (HC3.Grid.countItem(s, matId) < qty) {
        return { ok: false, msg: `缺少关键建材：${(HC3.ITEMS[matId] || {}).name || matId} ×${qty}` };
      }
    }
    s.cash -= cost;
    for (const [matId, qty] of Object.entries(next.mat || {})) {
      HC3.Grid.consumeItem(s, matId, qty);
    }
    s.bunker[lineKey] = cur + 1;
    if (lineKey === 'door') {
      s.doorMaxArmor = 100 + (cur + 1) * 50;
      s.doorArmor = s.doorMaxArmor;
    }
    s.san = clamp(s.san + 10, 0, 100);
    s.hygge = clamp(s.hygge + 12, 0, 100);
    log(s, 'bunker', `🛡️ 安全屋【${line.name}】升级至 T${cur + 1}：${next.name}！`);
    return { ok: true, next };
  }

  // 安装门外陷阱
  function installTrap(s, trapId) {
    const trap = HC3.TRAPS.find(t => t.id === trapId);
    if (!trap) return { ok: false };
    if (s.trapsInstalled.includes(trapId)) return { ok: false, msg: '该陷阱已安装。' };
    if (s.cash < trap.cost) return { ok: false, msg: '资金不足。' };
    s.cash -= trap.cost;
    s.trapsInstalled.push(trapId);
    log(s, 'bunker', `⚡ 已布置门外防卫：【${trap.name}】。`);
    return { ok: true, trap };
  }

  // 享受级生活活动（核心反差多巴胺峰值！）
  function doLuxury(s, actId) {
    const act = HC3.LUXURY_ACTS.find(a => a.id === actId);
    if (!act) return { ok: false, msg: '活动不存在。' };
    if (s.luxuryDoneToday.includes(actId)) return { ok: false, msg: '今天已经享受过这项活动啦。' };
    if (act.minLife && s.bunker.life < act.minLife) {
      return { ok: false, msg: `需要生活与享受线达到 T${act.minLife}。` };
    }
    if (act.minHeat && s.bunker.heat < act.minHeat) {
      return { ok: false, msg: `需要供暖线达到 T${act.minHeat}。` };
    }
    const pwrCost = act.power || 4;
    if (s.battery < pwrCost) return { ok: false, msg: '蓄电池电量不足。' };
    const waterCost = act.water || 0;
    if (waterCost > 0 && (s.water || 0) < waterCost) return { ok: false, msg: `饮水不足 ${waterCost}。` };
    if (act.item) {
      const pool = Array.isArray(act.item) ? act.item : [act.item];
      const picked = pool.find(id => HC3.Grid.consumeItem(s, id, 1));
      if (!picked) {
        const names = pool.map(id => (HC3.ITEMS[id] || {}).name || id).join('/');
        return { ok: false, msg: `缺少消耗品：${names}` };
      }
    }
    s.battery = clamp(s.battery - pwrCost, 0, s.maxBattery);
    if (waterCost > 0) s.water = clamp(s.water - waterCost, 0, 100);
    s.luxuryDoneToday.push(actId);

    const mult = getContrastMultiplier(s);
    const sanGain = Math.round(act.san * mult);
    s.san = clamp(s.san + sanGain, 0, 100);
    s.hygge = s.san;
    if (act.temp) s.bodyTemp = clamp(+(s.bodyTemp + act.temp).toFixed(1), 28, 37.6);
    if (act.wet) s.wet = clamp((s.wet || 0) + act.wet, 0, 100);
    if (act.hp) s.hp = clamp(s.hp + act.hp, 0, s.maxHp);
    s.energy = clamp(s.energy + (act.ap ? act.ap * 8 : 10), 0, s.maxEnergy);
    s.psychStats.hyggeStreak++;
    if (mult >= 1.5) {
      s.psychStats.contrastPeaks++;
      s.psychStats.maxContrast = Math.max(s.psychStats.maxContrast, mult);
    }
    log(s, 'hygge', `✨ 门外 ${s.outTemp}℃、门内 ${s.roomTemp}℃！享受【${act.name}】（温差倍率 ${mult}x：SAN值 +${sanGain}）。`);
    return { ok: true, act, mult, sanGain, hygGain: sanGain };
  }

  // 使用背包/仓库物品
  function useItem(s, gridName, uid) {
    const grid = gridName === 'stash' ? s.stash : gridName === 'pocket' ? s.pocket : s.bag;
    const item = grid.items.find(i => i.uid === uid);
    if (!item) return { ok: false, msg: '未找到该物品。' };
    const def = HC3.ITEMS[item.id];
    if (!def) return { ok: false };

    if (def.id === 'clue_fragment' || def.id === 'black_box') {
      const gain = def.clue || (def.id === 'black_box' ? 35 : 15);
      s.causeProgress = clamp(s.causeProgress + gain, 0, 100);
      HC3.Grid.removeByUid(grid, uid);
      if (s.causeProgress >= 100 && !s.causeRevealed) {
        s.causeRevealed = true;
        const c = HC3.CAUSES.find(x => x.id === s.causeId);
        log(s, 'truth', `🔎 寒潮真相彻底破译！本局成因是【${c.name}】：${c.desc}`);
      } else {
        log(s, 'truth', `破译【${def.name}】，真相进度 +${gain}%（当前 ${s.causeProgress}%）。`);
      }
      return { ok: true, def };
    }

    if (def.id === 'anomaly_core' || def.id === 'amber_fossil') {
      HC3.Grid.removeByUid(grid, uid);
      s.bodyLoad = clamp(s.bodyLoad + 14, 0, 100);
      s.mutation = clamp(s.mutation + 8, 0, 100);
      const ab = triggerAwakening(s, null, false);
      if (!ab) s.san = clamp(s.san + 15, 0, 100);
      return { ok: true, def };
    }

    if (def.cat === 'energy' && (def.fuel || def.power)) {
      if (def.fuel) s.fuel = clamp((s.fuel || 0) + def.fuel, 0, 99);
      if (def.power) s.battery = clamp((s.battery || 0) + def.power, 0, s.maxBattery || 100);
      HC3.Grid.removeByUid(grid, uid);
      log(s, 'use', `⛽ 补充【${def.name}】${def.fuel ? `（燃料 +${def.fuel}）` : ''}${def.power ? `（电量 +${def.power}%）` : ''}。`);
      return { ok: true, def };
    }
    if (!['food', 'luxury', 'med'].includes(def.cat)) {
      return { ok: false, msg: '该物品为工具或材料，可在升级/工作台/外勤中使用。' };
    }

    const mult = def.cat === 'luxury' ? getContrastMultiplier(s) : 1.0;
    if (def.food) s.food = clamp(s.food + def.food, 0, 100);
    if (def.water) s.water = clamp(s.water + def.water, 0, 100);
    if (def.hp) s.hp = clamp(s.hp + def.hp, 0, s.maxHp);
    if (def.san) s.san = clamp(s.san + Math.round(def.san * mult), 0, 100);
    if (def.hygge) s.hygge = clamp(s.hygge + Math.round(def.hygge * mult), 0, 100);
    if (def.temp) s.bodyTemp = clamp(+(s.bodyTemp + def.temp).toFixed(1), 28, 37.6);
    if (def.wet) s.wet = clamp((s.wet || 0) + def.wet, 0, 100);
    if (def.cat === 'luxury' && mult >= 1.5) {
      s.psychStats.contrastPeaks++;
      s.psychStats.maxContrast = Math.max(s.psychStats.maxContrast, mult);
    }

    HC3.Grid.removeByUid(grid, uid);
    log(s, 'use', `使用【${def.name}】${mult > 1.2 ? `（反差 ${mult}x 爽感翻倍！）` : '。'}`);
    return { ok: true, def, mult };
  }

  // 工作台制作/拆解
  function craftRecipe(s, recipeId) {
    const rec = HC3.RECIPES.find(r => r.id === recipeId);
    if (!rec) return { ok: false };
    const reqMap = rec.require || {};
    for (const [id, qty] of Object.entries(reqMap)) {
      if (HC3.Grid.countItem(s, id) < qty) {
        return { ok: false, msg: `需要持有设备：${(HC3.ITEMS[id] || {}).name || id} ×${qty}` };
      }
    }
    const needMap = rec.need || rec.in || {};
    const engCost = rec.energy || 10;
    for (const [id, qty] of Object.entries(needMap)) {
      if (HC3.Grid.countItem(s, id) < qty) {
        return { ok: false, msg: `缺少材料：${(HC3.ITEMS[id] || {}).name || id} ×${qty}` };
      }
    }
    if (rec.waterCost && (s.water || 0) < rec.waterCost) return { ok: false, msg: `饮水不足 ${rec.waterCost}。` };
    if (rec.powerCost && (s.battery || 0) < rec.powerCost) return { ok: false, msg: `电量不足 ${rec.powerCost}%。` };
    if (rec.fuelCost && (s.fuel || 0) < rec.fuelCost) return { ok: false, msg: `燃料不足 ${rec.fuelCost}。` };
    if (s.energy < engCost) return { ok: false, msg: '精力不足。' };
    s.energy -= engCost;
    if (rec.waterCost) s.water = clamp(s.water - rec.waterCost, 0, 100);
    if (rec.powerCost) s.battery = clamp(s.battery - rec.powerCost, 0, s.maxBattery);
    if (rec.fuelCost) s.fuel = Math.max(0, s.fuel - rec.fuelCost);
    for (const [id, qty] of Object.entries(needMap)) {
      HC3.Grid.consumeItem(s, id, qty);
    }
    if (rec.out) {
      if (Array.isArray(rec.out)) {
        for (const id of rec.out) HC3.Grid.addSmart(s, id);
      } else {
        for (const [id, qty] of Object.entries(rec.out)) {
          for (let q = 0; q < qty; q++) HC3.Grid.addSmart(s, id);
        }
      }
    }
    if (rec.bonus && Math.random() < rec.bonus.chance) HC3.Grid.addSmart(s, rec.bonus.id);
    if (rec.battery) s.battery = clamp(s.battery + rec.battery, 0, s.maxBattery);
    if (rec.noise) s.noise = clamp(s.noise + rec.noise, 0, 100);
    if (rec.food) s.food = clamp((s.food || 0) + rec.food, 0, 100);
    if (rec.waterGain) s.water = clamp((s.water || 0) + rec.waterGain, 0, 100);
    if (rec.powerGain) s.battery = clamp((s.battery || 0) + rec.powerGain, 0, 100);
    if (rec.fuelGain) s.fuel = clamp((s.fuel || 0) + rec.fuelGain, 0, 100);
    if (rec.temp) s.bodyTemp = clamp((s.bodyTemp || 36.5) + rec.temp, 30, 38.5);
    if (rec.tempGain) s.roomTemp = clamp((s.roomTemp || 18) + rec.tempGain, -20, 32);
    if (rec.san) s.san = clamp(s.san + rec.san, 0, 100);
    if (rec.hygge) s.hygge = clamp(s.hygge + rec.hygge, 0, 100);
    const warmCraft = s.roomTemp >= 20;
    if (warmCraft) {
      s.san = clamp(s.san + 4, 0, 100);
      s.hygge = clamp(s.hygge + 6, 0, 100);
      s.psychStats.thermalCrafts = (s.psychStats.thermalCrafts || 0) + 1;
      log(s, 'craft', `🔥 热工坊加成！恒温室内完成【${rec.name}】，理智 +4，幸福 +6。`);
    } else {
      log(s, 'craft', `🔨 工作台完成：【${rec.name}】。`);
    }
    return { ok: true, rec, warmCraft };
  }

  // 异能觉醒与五轴进化
  function triggerAwakening(s, forceId, allowDistort) {
    const owned = new Set(s.abilities.map(a => a.id));
    const midPool = Object.keys(HC3.MID_ABILITIES).filter(id => !owned.has(id));
    if (!midPool.length) return null;
    const pickedId = (forceId && HC3.MID_ABILITIES[forceId] && !owned.has(forceId))
      ? forceId
      : midPool[Math.floor(Math.random() * midPool.length)];
    const def = HC3.MID_ABILITIES[pickedId];
    s.abilities.push({ id: pickedId, lv: 1, branch: null, distorted: !!allowDistort });
    s.bodyLoad = clamp(s.bodyLoad + def.load, 0, 100);
    s.psychStats.awakenCount++;
    if (s.bodyLoad >= 85) s.overloadActive = true;
    checkSynergies(s);
    log(s, 'ab', `⚡ 【因果觉醒】你在极寒淬炼中觉醒了【${def.name}】！`);
    return def;
  }

  function evolveAbility(s, abId, branchId, distort) {
    const ab = s.abilities.find(a => a.id === abId);
    if (!ab) return { ok: false, msg: '尚未拥有该异能。' };
    const def = HC3.START_ABILITIES[abId] || HC3.MID_ABILITIES[abId];
    if (!def) return { ok: false };
    const cost = distort ? 0 : 1;
    if (!distort && HC3.Grid.countItem(s, 'anomaly_core') < cost && HC3.Grid.countItem(s, 'clue_fragment') < 1) {
      return { ok: false, msg: '纯净晋升需要【异象结晶】或【寒潮线索碎片】×1（也可选择风险畸变晋升）。' };
    }
    if (!distort) {
      if (!HC3.Grid.consumeItem(s, 'anomaly_core', 1)) HC3.Grid.consumeItem(s, 'clue_fragment', 1);
    } else {
      s.mutation = clamp(s.mutation + 22, 0, 100);
      s.san = clamp(s.san - 10, 0, 100);
    }
    ab.lv = Math.min(3, ab.lv + 1);
    if (branchId) {
      ab.branch = branchId;
      const b = (def.branches || []).find(x => x.id === branchId);
      if (b && b.axis) s.axes[b.axis] = (s.axes[b.axis] || 0) + 1;
    }
    if (distort) ab.distorted = true;
    checkSynergies(s);
    log(s, 'ab', `✨ 异能【${def.name}】晋升至 T${ab.lv}${distort ? '（畸变路线！）' : '（纯净路线）'}！`);
    return { ok: true, ab };
  }

  function checkSynergies(s) {
    const ids = new Set(s.abilities.map(a => a.id));
    s.activeSynergies = HC3.SYNERGIES.filter(syn => syn.a && syn.b && ids.has(syn.a) && ids.has(syn.b)).map(syn => syn.name);
  }

  // 业主群动作：潜水装穷 / 发火锅破防 / 贿赂套内鬼
  function groupAction(s, act) {
    const phaseKey = s.phase === 'prep' ? 'early' : s.phase;
    s.groupDoneToday = Array.isArray(s.groupDoneToday) ? s.groupDoneToday : [];
    if (act === 'lurk') {
      if (s.groupDoneToday.includes('lurk')) return { ok: false, msg: '今天已经装穷过了，再哭穷大家要起疑了。' };
      s.groupDoneToday.push('lurk');
      s.neighborHate = clamp(s.neighborHate - 14, 0, 100);
      s.san = clamp(s.san + 4, 0, 100);
      s.chatLog.unshift({ who: '你（装穷）', msg: '我家也快冻僵了，连热水都没得喝，大家撑住啊。' });
      log(s, 'social', '你在业主群成功潜水哭穷，邻里仇恨值大幅下降！');
      return { ok: true };
    }
    if (act === 'flex') {
      if (s.groupDoneToday.includes('flex')) return { ok: false, msg: '今天已经发图破防过一次啦。' };
      const luxuryFood = ['hot_lamb_pot', 'hot_roast_duck', 'hot_braised_rice', 'wagyu', 'hotpot_base'].find(id => HC3.Grid.countItem(s, id) > 0);
      if (!luxuryFood) return { ok: false, msg: '背包或仓库里需要有热食/火锅/和牛才能发图破防！' };
      s.groupDoneToday.push('flex');
      const name = HC3.ITEMS[luxuryFood].name;
      s.neighborHate = clamp(s.neighborHate + 16, 0, 100);
      const mult = getContrastMultiplier(s);
      s.san = clamp(s.san + Math.round(14 * mult), 0, 100);
      s.hygge = clamp(s.hygge + Math.round(16 * mult), 0, 100);
      s.psychStats.groupFlexes++;
      s.psychStats.slapMoments++;
      s.chatLog.unshift({ who: '302-王姐', msg: '你个没良心的！大家都快饿死了你还发这种图！' });
      s.chatLog.unshift({ who: '你（发图）', msg: `[高清照片：26℃室温下冒着红油热气的${name}] 嗯，味道还行。` });
      log(s, 'slap', `📸 业主群甩出【${name}】实拍，全楼瞬间破防炸锅！爽感拉满！`);
      return { ok: true };
    }
    if (act === 'bribe') {
      if (!HC3.Grid.consumeItem(s, 'cigarette', 1) && !HC3.Grid.consumeItem(s, 'biscuit', 1)) {
        return { ok: false, msg: '需要香烟或压缩饼干打点知情人。' };
      }
      s.moleClue = clamp(s.moleClue + 1, 0, 4);
      s.chatLog.unshift({ who: '匿名小窗', msg: '哥，昨晚三楼有人往对讲机里报你家灯光情况...' });
      log(s, 'social', `🕵️ 暗中打点拿到内鬼线索（${s.moleClue}/4）。`);
      return { ok: true };
    }
    if (act === 'rumor_bust') {
      if (s.energy < 10) return { ok: false, msg: '精力不足 10。' };
      s.energy -= 10;
      s.neighborHate = clamp(s.neighborHate - 18, 0, 100);
      s.san = clamp(s.san + 16, 0, 100);
      s.hygge = clamp(s.hygge + 8, 0, 100);
      s.moleClue = clamp(s.moleClue + 1, 0, 4);
      s.psychStats.slapMoments++;
      s.psychStats.rumorBusts = (s.psychStats.rumorBusts || 0) + 1;
      s.chatLog.unshift({ who: '你（甩实锤）', msg: '别造谣了，刚录的门禁时间戳发出来了，自己看谁在偷偷溜门缝。' });
      log(s, 'slap', '📢 业主群当众辟谣反转！仇恨下降、理智 +16、内鬼线索 +1！');
      return { ok: true };
    }
    if (act === 'flash_trade') {
      if (s.flashTradeDoneToday) return { ok: false, msg: '今天黑市快闪交易已打烊，明天再来。' };
      if ((s.energy || 0) < 10) return { ok: false, msg: '精力不足 10。' };
      if (!HC3.Grid.consumeItem(s, 'pork_can', 1) && !HC3.Grid.consumeItem(s, 'biscuit', 1)) {
        return { ok: false, msg: '快闪换物需要多余罐头或饼干 1 份。' };
      }
      s.energy -= 10;
      s.flashTradeDoneToday = true;
      const multPhase = s.phase === 'prep' ? 0.16 : s.phase === 'early' ? 0.45 : 1.0;
      const gain = Math.round((480 + Math.random() * 420) * multPhase);
      s.cash += gain;
      s.neighborHate = clamp((s.neighborHate || 0) + 4, 0, 100);
      s.san = clamp(s.san + 5, 0, 100);
      s.psychStats.flashTrades = (s.psychStats.flashTrades || 0) + 1;
      if (Math.random() < 0.35) s.auctionUnlocked = true;
      s.chatLog.unshift({ who: '匿名买家', msg: `货已收，转账 ¥${gain}，下回有好东西还私我！` });
      log(s, 'buy', `💱 群聊黑市快闪换出物资 +¥${gain.toLocaleString()}！`);
      return { ok: true, gain };
    }
    // 刷新一段群聊剧场
    const pool = HC3.GROUP_CHAT[phaseKey] || HC3.GROUP_CHAT.mid;
    const item = pool[Math.floor(Math.random() * pool.length)];
    s.chatLog.unshift(item);
    return { ok: true, item };
  }

  // 清洗内鬼
  function purgeMole(s) {
    if (s.moleClue < 3 || s.molePurged) return { ok: false, msg: '需要至少 3 条内鬼线索才能反向收网。' };
    s.molePurged = true;
    s.neighborHate = clamp(s.neighborHate - 28, 0, 100);
    s.san = clamp(s.san + 22, 0, 100);
    s.hygge = clamp(s.hygge + 18, 0, 100);
    HC3.Grid.addSmart(s, 'steel_plate');
    HC3.Grid.addSmart(s, 'clue_fragment');
    log(s, 'slap', '🎯 反向做局彻底揪出楼道内鬼并公之于众！恶邻势力大乱，仇恨骤降。');
    return { ok: true };
  }

  // 载具升级
  function upgradeVehicle(s) {
    const nextIdx = s.vehicleTier + 1;
    if (nextIdx >= HC3.VEHICLES.length) return { ok: false, msg: '已是终极防弹重装房车！' };
    const next = HC3.VEHICLES[nextIdx];
    if (s.cash < next.cost) return { ok: false, msg: `资金不足（需要 ¥${next.cost.toLocaleString()}）。` };
    for (const [mid, qty] of Object.entries(next.mat || {})) {
      if (HC3.Grid.countItem(s, mid) < qty) {
        return { ok: false, msg: `缺少关键材料：${(HC3.ITEMS[mid] || {}).name || mid} ×${qty}` };
      }
    }
    s.cash -= next.cost;
    for (const [mid, qty] of Object.entries(next.mat || {})) {
      HC3.Grid.consumeItem(s, mid, qty);
    }
    s.vehicleTier = nextIdx;
    s.san = clamp(s.san + 16, 0, 100);
    log(s, 'bunker', `🚐 载具升级至【${next.name}】！抗寒与外勤载重暴涨。`);
    return { ok: true, vehicle: next };
  }

  // 地下蒙面拍卖行
  function buyAuction(s, lotId) {
    if (!s.auctionUnlocked) return { ok: false, msg: '尚未获得地下拍卖会密函。' };
    const lot = HC3.AUCTION_LOTS.find(l => l.id === lotId);
    if (!lot || s.auctionBought.includes(lotId)) return { ok: false, msg: '拍品已售出。' };
    const base = lot.basePrice || lot.price || 1000;
    const rivalBid = Math.random() < 0.45;
    const price = rivalBid ? Math.round(base * 1.15) : base;
    if (s.cash < price) return { ok: false, msg: `现金不足（当前竞价 ¥${price.toLocaleString()}）。` };
    s.cash -= price;
    s.auctionBought.push(lotId);
    s.psychStats.auctionWins = (s.psychStats.auctionWins || 0) + 1;
    const qty = lot.qty || 1;
    let aucAdded = 0;
    for (let q = 0; q < qty; q++) {
      if (HC3.Grid.addSmart(s, lot.itemId || lot.item)) aucAdded++;
    }
    if (aucAdded === 0) {
      s.cash += price;
      s.auctionBought = s.auctionBought.filter(x => x !== lotId);
      s.psychStats.auctionWins = Math.max(0, (s.psychStats.auctionWins || 1) - 1);
      return { ok: false, msg: '背包与仓库空间已满，拍卖成交已退回现金。' };
    }
    s.san = clamp(s.san + (rivalBid ? 16 : 10), 0, 100);
    if (rivalBid) {
      s.hygge = clamp(s.hygge + 8, 0, 100);
      s.psychStats.slapMoments++;
      log(s, 'slap', `🎭 黑市竞价压过白狐马甲！以 ¥${price.toLocaleString()} 强势截胡【${lot.name}】！`);
    } else {
      log(s, 'buy', `🎭 拍卖会压轴拍下【${lot.name}】（¥${price.toLocaleString()}）！`);
    }
    return { ok: true, lot, price, rivalBid };
  }

  // 事件触发与选项结算
  function drawEvent(s, rng) {
    // 重生者记忆锚点：下一局在对应阶段必定重演选定事件
    if (s.anchoredEvent && !s.anchoredEvent.triggered) {
      const ancEv = (HC3.EVENTS || []).find(ev => ev.id === s.anchoredEvent.id);
      if (ancEv && (!ancEv.phase || ancEv.phase === s.phase)) {
        s.anchoredEvent.triggered = true;
        try {
          const meta = HC3.State.loadMeta();
          if (meta && meta.anchoredEvent && meta.anchoredEvent.id === ancEv.id) {
            meta.anchoredEvent = null;
            HC3.State.saveMeta(meta);
          }
        } catch (_) {}
        log(s, 'ab', `【预知应验】「${ancEv.title}」如你记忆中那样准时发生了。`);
        return ancEv;
      }
    }
    const r = rng || Math.random;
    const candidates = HC3.EVENTS.filter(ev => {
      if (ev.unique && s.seenEvents.includes(ev.id)) return false;
      if (ev.phase !== 'any' && ev.phase !== s.phase) return false;
      if (ev.minHeat && s.heat < ev.minHeat) return false;
      if (ev.reqFlag && !(s.flags && s.flags[ev.reqFlag])) return false;
      if (ev.causeId && ev.causeId !== s.causeId) return false;
      if (ev.minCause && s.causeProgress < ev.minCause) return false;
      return true;
    });
    if (!candidates.length) return null;
    const effWeight = e => {
      let w = e.weight || 5;
      if (e.reqFlag) w *= 2.4;
      if (e.causeId) w *= 2.2;
      return w;
    };
    const total = candidates.reduce((sum, e) => sum + effWeight(e), 0);
    let roll = r() * total;
    for (const ev of candidates) {
      roll -= effWeight(ev);
      if (roll <= 0) {
        s.currentEvent = ev;
        return ev;
      }
    }
    s.currentEvent = candidates[0];
    return candidates[0];
  }

  function applyChoice(s, choiceIdx) {
    const ev = s.currentEvent;
    if (!ev) return { ok: false };
    const ch = ev.choices[choiceIdx];
    if (!ch) return { ok: false };

    if (ch.req) {
      if (ch.req.cash && s.cash < ch.req.cash) return { ok: false, msg: '现金不足。' };
      if (ch.req.item && HC3.Grid.countItem(s, ch.req.item) < 1) {
        return { ok: false, msg: `缺少物品：${(HC3.ITEMS[ch.req.item] || {}).name || ch.req.item}` };
      }
    }

    const ap = ch.apply || {};
    if (ap.cash) s.cash = Math.max(0, s.cash + ap.cash);
    if (ap.heat) s.heat = clamp(s.heat + ap.heat, 0, 100);
    if (ap.san) s.san = clamp(s.san + ap.san, 0, 100);
    if (ap.hygge) s.hygge = clamp(s.hygge + ap.hygge, 0, 100);
    if (ap.hp) s.hp = clamp(s.hp + ap.hp, 0, s.maxHp);
    if (ap.battery) s.battery = clamp(s.battery + ap.battery, 0, s.maxBattery);
    if (ap.food) s.food = clamp(s.food + ap.food, 0, 100);
    if (ap.water) s.water = clamp(s.water + ap.water, 0, 100);
    if (ap.groupFlex) s.psychStats.groupFlexes += ap.groupFlex;
    if (ap.energy) s.energy = clamp(s.energy + ap.energy, 0, s.maxEnergy);
    if (ap.bodyTemp) {
      const btDelta = Math.abs(ap.bodyTemp) > 2 ? ap.bodyTemp * 0.18 : ap.bodyTemp;
      s.bodyTemp = clamp(+(s.bodyTemp + btDelta).toFixed(1), 30.5, 37.4);
    }
    if (ap.roomTemp) s.roomTemp = clamp(s.roomTemp + ap.roomTemp, -15, 29);
    if (ap.co) s.co = clamp(s.co + ap.co, 0, 100);
    if (ap.wet) s.wet = clamp((s.wet || 0) + ap.wet, 0, 100);
    if (ap.strange) s.strange = clamp(s.strange + ap.strange, 0, 100);
    if (ap.neighborHate) s.neighborHate = clamp(s.neighborHate + ap.neighborHate, 0, 100);
    if (ap.doorArmor) s.doorArmor = clamp(s.doorArmor + ap.doorArmor, 0, s.doorMaxArmor);
    if (ap.moleClue) s.moleClue = clamp(s.moleClue + ap.moleClue, 0, 4);
    if (ap.bodyLoad) s.bodyLoad = clamp(s.bodyLoad + ap.bodyLoad, 0, 100);
    if (ap.mutation) s.mutation = clamp(s.mutation + ap.mutation, 0, 100);
    if (ap.removeItem) HC3.Grid.consumeItem(s, ap.removeItem, 1);
    if (ap.items) ap.items.forEach(id => HC3.Grid.addSmart(s, id));
    if (ap.flag) s.flags[ap.flag] = true;
    if (ap.flags && typeof ap.flags === 'object') {
      for (const [fk, fv] of Object.entries(ap.flags)) s.flags[fk] = fv;
    }
    if (ap.reputation) {
      s.factions = s.factions || { shield: 0, hearth: 10, wolf: 0, zero: 0 };
      s.factions.hearth = clamp((s.factions.hearth || 0) + ap.reputation, -50, 100);
      s.neighborHate = clamp((s.neighborHate || 0) - Math.round(ap.reputation * 0.4), 0, 100);
    }
    if (ap.causeProgress) s.causeProgress = clamp(s.causeProgress + ap.causeProgress, 0, 100);
    if (ev.reqFlag) s.psychStats.sequelHits = (s.psychStats.sequelHits || 0) + 1;
    if (ev.causeId) s.psychStats.causeEventHits = (s.psychStats.causeEventHits || 0) + 1;
    if (ap.unlockAuction) s.auctionUnlocked = true;
    if (ap.adoptPet && !s.pet) s.pet = { id: 'cat', name: '暖暖', awakened: false, fedToday: true };
    if (ap.petEvolve && s.pet) s.pet.awakened = true;
    if (ap.faction) {
      for (const [k, v] of Object.entries(ap.faction)) s.factions[k] = clamp((s.factions[k] || 0) + v, -50, 100);
    }
    if (ap.awakenTrigger) triggerAwakening(s, ap.awakenTrigger, false);
    if (ap.awakenRandom) triggerAwakening(s, null, false);
    if (ev.genre === 'slap') s.psychStats.slapMoments++;

    if (!s.seenEvents.includes(ev.id)) s.seenEvents.push(ev.id);
    log(s, 'ev', `【${ev.title}】选择了：${ch.label}`);
    s.currentEvent = null;
    checkEnding(s);
    return { ok: true, ev, ch };
  }

  // 过天主循环（热力学 + CO + 电网 + 门外陷阱连招 + 宠物预警 + 业主群动态 + 结局判定）
  function nextDay(s, rng) {
    if (s.gameOver) return { ok: false, msg: '本局已结束。' };
    if (s.currentEvent) return { ok: false, msg: '请先处理当前事件！' };
    if (s.extract) return { ok: false, msg: '外出探索尚未撤离！' };
    const r = rng || Math.random;

    s.day++;
    s.phase = getPhase(s.day);
    s.outTemp = computeTemp(s);
    s.luxuryDoneToday = [];
    s.jobSkillsUsedToday = [];
    s.cookSimpleCountToday = 0;
    s.flashTradeDoneToday = false;
    s.groupDoneToday = [];
    s.energy = s.maxEnergy;


    const bk = getBunkerStats(s);
    // 室内热力学 + 柴油燃料真实取暖消耗（有燃料加温护盘，无燃料且低电真正骤降）
    const powerMul = s.powerLvl === 'L3' ? 1.55 : s.powerLvl === 'L2' ? 1.25 : 0.7;
    const sealRatio = clamp(0.28 + bk.insul * 0.016, 0.28, 0.94);
    const ambientLoss = (s.outTemp - 18) * (1 - sealRatio);
    let fuelTempMod = 0;
    if (s.day > 0 && s.outTemp < -10) {
      if ((s.fuel || 0) > 0 && (s.powerLvl === 'L2' || s.powerLvl === 'L3' || (s.roomTemp || 16) < 16)) {
        s.fuel = Math.max(0, s.fuel - 1);
        fuelTempMod = 3;
      } else if ((s.fuel || 0) <= 0 && (s.battery || 0) < 25) {
        fuelTempMod = -3;
        log(s, 'warn', '⛽ 燃料耗尽且电量偏低，室内温度骤降！');
      }
    }
    const heatGain = 8 + bk.heatOut * powerMul * 1.25 + fuelTempMod;
    const rawTarget = 18 + ambientLoss + heatGain;
    s.roomTemp = Math.round(clamp(rawTarget, s.outTemp + 8, 27));
    if (s.day < 0) s.roomTemp = Math.max(20, s.roomTemp);

    // 电量结算
    const drain = s.powerLvl === 'L3' ? 9 : s.powerLvl === 'L2' ? 4 : 1;
    s.battery = clamp(s.battery + bk.genBonus + (s.bunker.power >= 2 ? 3 : 0) - drain, 0, s.maxBattery);
    if (s.battery <= 0 && s.powerLvl !== 'L1') {
      s.powerLvl = 'L1';
      log(s, 'warn', '⚠️ 蓄电池耗尽，自动切回 L1 最低保命功耗！');
    }

    // 饮食与体温（筹备期城市正常运转，不出现灾前饿死）
    if (s.day < 0) {
      s.food = clamp(Math.max(s.food, 85), 0, 100);
      s.water = clamp(Math.max(s.water, 85), 0, 100);
      s.battery = clamp(Math.max(s.battery, 60), 0, s.maxBattery);
    } else {
      s.food = clamp(s.food - 6, 0, 100);
      s.water = clamp(s.water - 7, 0, 100);
    }
    const coVent = s.bunker.heat >= 2 ? 16 : (s.bunker.life >= 1 ? 12 : 8);
    s.co = clamp(s.co + bk.coRisk - coVent, 0, 100);
    s.wet = clamp((s.wet || 0) - 15, 0, 100);

    if (s.roomTemp >= 16) {
      s.bodyTemp = clamp(+(s.bodyTemp + 0.8).toFixed(1), 28, 37.0);
    } else if (s.roomTemp < 2) {
      s.bodyTemp = clamp(+(s.bodyTemp - 1.1).toFixed(1), 28, 37.0);
    } else if (s.roomTemp < 8) {
      s.bodyTemp = clamp(+(s.bodyTemp - 0.5).toFixed(1), 28, 37.0);
    }

    if (s.food <= 0) s.hp = Math.max(0, s.hp - 5);
    if (s.water <= 0) s.hp = Math.max(0, s.hp - 6);
    if (s.co >= 55) { s.hp = Math.max(0, s.hp - 10); s.san = Math.max(0, s.san - 8); log(s, 'warn', '⚠️ 一氧化碳浓度偏高！头昏耳鸣，请改善通风！'); }
    if (s.bodyTemp <= 33.5) { s.hp = Math.max(0, s.hp - 10); s.psychStats.nearMisses++; }
    if (s.mutation >= 75) { s.san = Math.max(0, s.san - 6); }
    if (s.roomTemp < 6) { s.san = Math.max(0, s.san - 5); }

    // 舒适度并入 SAN值（幸福指数与 SAN值合并）
    const comfortDelta = Math.round(bk.hyggeBonus * 0.15) + (s.roomTemp >= 22 ? 2 : 0) - (s.roomTemp < 10 ? 4 : 0);
    s.san = clamp(s.san + comfortDelta, 0, 100);
    s.hygge = s.san;
    if (s.pet) {
      s.san = clamp(s.san + (s.pet.awakened ? 8 : 5), 0, 100);
      s.neighborHate = clamp(s.neighborHate - (s.pet.awakened ? 5 : 2), 0, 100);
      if (s.pet.awakened && r() < 0.25) {
        s.psychStats.petSkills = (s.psychStats.petSkills || 0) + 1;
        if (s.pet.id === 'cat') {
          s.cash += 400;
          if (!s.molePurged) s.moleClue = clamp(s.moleClue + 1, 0, 4);
          log(s, 'ok', `🐾 【觉醒技】${s.pet.name}叼回一只旧铁盒，额外收获 ¥400 并顺手盯紧楼道异常。`);
        } else if (s.pet.id === 'fox') {
          s.causeProgress = clamp(s.causeProgress + 2, 0, 100);
          s.san = clamp(s.san + 6, 0, 100);
          log(s, 'ok', `🐾 【觉醒技】${s.pet.name}凝视窗外极光，真相破译 +2%，理智 +6。`);
        } else {
          s.roomTemp = Math.min(27, +(s.roomTemp + 2).toFixed(1));
          s.hygge = clamp(s.hygge + 6, 0, 100);
          log(s, 'ok', `🐾 【觉醒技】${s.pet.name}伏在门前暖炉旁守夜，室内体感 +2℃，幸福 +6。`);
        }
      }
    }

    // 邻里夜袭与陷阱连招！
    if (s.day >= 5 && s.neighborHate >= 38 && r() < (s.neighborHate / 120)) {
      if (s.trapsInstalled.includes('oil_trip') && s.trapsInstalled.includes('shock_handle')) {
        s.psychStats.trapCombos++;
        s.psychStats.slapMoments++;
        s.neighborHate = clamp(s.neighborHate - 24, 0, 100);
        s.san = clamp(s.san + 18, 0, 100);
        HC3.Grid.addSmart(s, 'pork_can');
        log(s, 'slap', '⚡ 连环陷阱触发！偷袭者踩滑油面撞上高压门把直接躺平，缴获罐头 1 盒！');
      } else if (s.trapsInstalled.length > 0) {
        s.neighborHate = clamp(s.neighborHate - 14, 0, 100);
        s.san = clamp(s.san + 10, 0, 100);
        log(s, 'bunker', '🛡️ 门外陷阱成功吓退了夜间窥伺的恶邻！');
      } else {
        const dmg = Math.max(3, Math.round(22 - Math.round(bk.def * 0.1)));
        s.doorArmor = clamp(s.doorArmor - dmg, 0, s.doorMaxArmor);
        s.san = clamp(s.san - 6, 0, 100);
        log(s, 'warn', `⚠️ 恶邻夜间砸门！防爆门耐久 -${dmg}。`);
      }
    }

    // 内鬼破坏与地下拍卖会密函联动
    if (!s.auctionUnlocked && s.day >= 10 && s.cash >= 10000 && r() < 0.14) {
      s.auctionUnlocked = true;
      log(s, 'social', '🎭 业主群神秘小窗甩来一张漆黑请柬：地下蒙面拍卖会已为你解锁！');
    }
    const moleChance = 0.12;
    if (!s.molePurged && s.day >= 10 && s.neighborHate >= 50 && r() < moleChance) {
      if (s.pet && s.pet.awakened) {
        s.moleClue = clamp(s.moleClue + 1, 0, 4);
        s.psychStats.slapMoments++;
        log(s, 'slap', '🐾 觉醒萌宠半夜抓包楼道内鬼偷窥电表，直接拿到实锤线索！');
      } else if (s.trapsInstalled.length >= 2) {
        s.moleClue = clamp(s.moleClue + 1, 0, 4);
        s.san = clamp(s.san + 6, 0, 100);
        log(s, 'bunker', '⚡ 门外陷阱误触发揪出偷拍脚印，内鬼线索 +1！');
      } else {
        s.battery = clamp(s.battery - 5, 0, s.maxBattery);
        s.san = clamp(s.san - 5, 0, 100);
        log(s, 'warn', '⚠️ 疑似楼道内鬼暗中拉闸试探，蓄电池波动 -5%。');
      }
    }

    // 背包邻格热传导检定
    HC3.Grid.tickThermal(s, s.bag, s.roomTemp);
    s.tempHistory = Array.isArray(s.tempHistory) ? s.tempHistory : [];
    s.tempHistory.push({ day: s.day, out: s.outTemp, room: s.roomTemp });
    if (s.tempHistory.length > 18) s.tempHistory.shift();

    // 自动刷一条业主群动态
    if (s.day >= 0) groupAction(s, 'refresh');

    // Day 0 仪式感
    if (s.day === 0) {
      log(s, 'sys', '❄️ 【极寒降临】暴风雪瞬间吞没城市，全城电网瘫痪！幸好你已筑起温暖堡垒。');
      s.san = clamp(s.san + 12, 0, 100);
    }

    // 门外极寒门内恒温：每日自然触发反差满足感
    if (s.day >= 3 && s.roomTemp >= 22 && s.outTemp <= -30) {
      const m = getContrastMultiplier(s);
      if (m >= 1.8) {
        s.psychStats.maxContrast = Math.max(s.psychStats.maxContrast, m);
      }
    }

    // 抽今日事件
    drawEvent(s, r);
    checkEnding(s);
    return { ok: true, day: s.day, outTemp: s.outTemp, event: s.currentEvent };
  }

  // 结局判定与元进度折算
  function checkEnding(s) {
    if (s.gameOver) return;
    s.hygge = s.san;
    let endId = null;
    if (s.hp <= 0 || s.bodyTemp <= 29.0) endId = 'freeze_fail';
    else if (s.san <= 0) endId = 'san_break';
    else if (s.day >= 40) {
      if (s.causeProgress >= 100) endId = 'truth_master';
      else if (s.mutation >= 65) endId = 'anomaly_ascend';
      else if ((s.factions.shield >= 50 || s.factions.hearth >= 50) && (s.psychStats.hyggeStreak || 0) < 24) endId = 'warlord';
      else if (s.hygge >= 85 && (s.psychStats.hyggeStreak >= 18 || (s.factions.shield < 50 && s.factions.hearth < 50))) endId = 'cozy_god';
      else if (s.factions.shield >= 40 || s.factions.hearth >= 40) endId = 'warlord';
      else endId = 'cozy_god';
    } else if (s.causeProgress >= 100 && s.day >= 30) {
      endId = 'truth_master';
    }

    if (endId) {
      s.gameOver = true;
      s.ending = HC3.ENDINGS.find(e => e.id === endId) || HC3.ENDINGS[0];
      const origin = HC3.ORIGINS.find(o => o.id === s.originId) || { scoreMult: 1 };
      const rawScore = Math.max(10, (s.day + 8) * 18 + s.hygge * 4 + s.causeProgress * 5 + s.psychStats.slapMoments * 30 + s.psychStats.extractWins * 40);
      s.score = Math.round(rawScore * (origin.scoreMult || 1));
      const echoGain = Math.max(15, Math.round(s.score / 25));

      try {
        const meta = HC3.State.loadMeta();
        meta.echoPoints += echoGain;
        meta.runs++;
        if (s.day > meta.bestDay) meta.bestDay = s.day;
        if (!meta.endings.includes(endId)) meta.endings.push(endId);
        if (!meta.codexCauses.includes(s.causeId)) meta.codexCauses.push(s.causeId);
        meta.achievements = Array.isArray(meta.achievements) ? meta.achievements : [];
        const unlock = id => { if (!meta.achievements.includes(id)) meta.achievements.push(id); };
        if (['cozy_god', 'truth_master', 'anomaly_ascend', 'warlord'].includes(endId)) unlock('first_win');
        if (endId === 'cozy_god') unlock('cozy_master');
        if (endId === 'truth_master') unlock('truth_seeker');
        if (endId === 'anomaly_ascend') unlock('night_god');
        if (endId === 'warlord') unlock('bunker_lord');
        if ((s.psychStats.trapCombos || 0) >= 1) unlock('trap_king');
        if ((s.psychStats.auctionWins || 0) >= 1) unlock('auction_shark');
        if ((s.psychStats.petSkills || 0) >= 1) unlock('pet_bond');
        if ((s.psychStats.thermalCrafts || 0) >= 1) unlock('thermal_smith');
        if (meta.endings.length >= 6) unlock('all_endings');
        const curDiff = Math.max(0, +(s.roomTemp - s.outTemp).toFixed(1));
        meta.bestContrast = Math.max(meta.bestContrast || 0, curDiff);
        meta.bestDay = Math.max(meta.bestDay || -7, s.day);
        HC3.State.saveMeta(meta);
      } catch (e) {}

      log(s, 'sys', `🏁 达成结局【${s.ending.title || s.ending.name}】！得分 ${s.score}（获回响点 +${echoGain}）。`);
    }
  }

  
  // 室内烧雪融水（防软锁保底）
  function meltSnow(s) {
    if (s.energy < 10) return { ok: false, msg: '精力不足。' };
    s.energy -= 10;
    s.water = clamp(s.water + 22, 0, 100);
    s.hygge = clamp((s.hygge || 0) - 2, 0, 100);
    s.co = clamp((s.co || 0) + (s.bunker && s.bunker.heat >= 2 ? 2 : 5), 0, 100);
    s.san = clamp(s.san + 2, 0, 100);
    log(s, 'craft', '💧 室内烧融积雪过滤沉淀，饮水 +22。');
    return { ok: true };
  }

  // 室内简易热食（消耗少量电力保底回饱食与体温）
  function cookSimple(s) {
    if ((s.cookSimpleCountToday || 0) >= 2) return { ok: false, msg: '今天已简易开火 2 次，再熬糊弄汤太耗心神了。' };
    if (s.energy < 12) return { ok: false, msg: '精力不足。' };
    if (s.battery < 4) return { ok: false, msg: '电量不足 4%。' };
    s.cookSimpleCountToday = (s.cookSimpleCountToday || 0) + 1;
    s.energy -= 12;
    s.battery = clamp(s.battery - 4, 0, s.maxBattery);
    s.food = clamp(s.food + 22, 0, 100);
    s.bodyTemp = clamp(+(s.bodyTemp + 0.5).toFixed(1), 28, 37.4);
    s.hygge = clamp(s.hygge - 2, 0, 100);
    log(s, 'craft', '🍲 开火热了锅杂粮浓汤，饱食 +22，全身暖洋洋。');
    return { ok: true };
  }

  // 跨周目回响点商城
  function buyLegacyPerk(perkId) {
    const perk = HC3.LEGACY_PERKS.find(p => p.id === perkId);
    if (!perk) return { ok: false, msg: '天赋不存在。' };
    const meta = HC3.State.loadMeta();
    if (meta.perks.includes(perkId)) return { ok: false, msg: '已永久解锁。' };
    if (meta.echoPoints < perk.cost) return { ok: false, msg: `回响点不足（需要 ${perk.cost}）。` };
    meta.echoPoints -= perk.cost;
    meta.perks.push(perkId);
    HC3.State.saveMeta(meta);
    return { ok: true, perk };
  }

  // 未来 N 天寒潮预报（Frostpunk 损失厌恶前瞻张力）
  function getWeatherForecast(s, count) {
    const n = count || 5;
    const out = [];
    for (let i = 1; i <= n; i++) {
      const d = (s.day || 0) + i;
      const ph = getPhase(d);
      const est = Math.round(computeTemp({ ...s, day: d }));
      let tag = '寒潮推进';
      if (d === 0) tag = '⚠️ 极寒降临';
      else if (d === 7 || d === 17 || d === 29) tag = '❄️ 极涡骤降';
      else if (d % 9 === 0 && d > 0) tag = '⚡ 电网波谷';
      out.push({ day: d, temp: est, phase: ph, tag });
    }
    return out;
  }

  // 蓄电池与随身电源充电（市电快充 / 手摇应急 / 燃油发电 / 电池包直充）
  function chargeBattery(s, method) {
    if (s.gameOver) return { ok: false, msg: '本局已结束' };
    const maxBat = s.maxBattery || 100;
    if ((s.battery || 0) >= maxBat) return { ok: false, msg: '蓄电池已满电，无需继续充电！' };
    const ph = s.phase || 'prep';
    const powerLv = (s.bunker && s.bunker.power) || 0;

    if (method === 'grid') {
      if (ph !== 'prep' && ph !== 'early') {
        return { ok: false, msg: '公网电力已中断，请改用手摇、燃油发电或电池包！' };
      }
      const cost = ph === 'prep' ? 80 : 160;
      if ((s.cash || 0) < cost) return { ok: false, msg: `电费不足（需 ¥${cost}）` };
      if ((s.energy || 0) < 5) return { ok: false, msg: '精力不足（需 5 精力）' };
      s.cash -= cost;
      s.energy = Math.max(0, (s.energy || 0) - 5);
      const gain = 35;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      log(s, 'ok', `🔌 市电快充完成：电量 +${gain}%（支出 ¥${cost}）`);
      return { ok: true, gain, msg: `市电快充完成，电量 +${gain}%` };
    }

    if (method === 'crank') {
      if ((s.energy || 0) < 18) return { ok: false, msg: '精力不足（手摇发电需 18 精力）' };
      s.energy = Math.max(0, (s.energy || 0) - 18);
      const gain = powerLv >= 2 ? 22 : 15;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      log(s, 'ok', `⚡ 手摇应急发电完成：消耗 18 精力，电量 +${gain}%`);
      return { ok: true, gain, msg: `手摇发电完成，电量 +${gain}%` };
    }

    if (method === 'fuel_gen') {
      if ((s.fuel || 0) < 1) return { ok: false, msg: '燃料不足（需 1 桶燃料）' };
      s.fuel = Math.max(0, (s.fuel || 0) - 1);
      const gain = 45;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      s.co = clamp((s.co || 0) + 6, 0, 100);
      log(s, 'warn', `⛽ 燃油发电机运转：电量 +${gain}%，消耗 1 桶燃料（CO +6%，注意通风）`);
      return { ok: true, gain, msg: `燃油发电完成，电量 +${gain}%（CO +6%）` };
    }

    if (method === 'battery_item') {
      if (!HC3.Grid || HC3.Grid.countItem(s, 'battery') < 1) {
        return { ok: false, msg: '背包或仓库中没有蓄电电池包' };
      }
      HC3.Grid.consumeItem(s, 'battery', 1);
      const gain = 30;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      log(s, 'ok', `🔋 接入备用电池包：电量 +${gain}%`);
      return { ok: true, gain, msg: `已接入电池包，电量 +${gain}%` };
    }

    return { ok: false, msg: '未知的充电方式' };
  }

  // 职业永久解锁判定（游玩一次满足条件即可解锁，后续永久可选）
  function checkUnlockJobs(s) {
    if (!HC3.State || !HC3.State.loadMeta) return [];
    const meta = HC3.State.loadMeta();
    if (!Array.isArray(meta.unlockedJobs)) meta.unlockedJobs = ['ordinary'];
    const unlockedNow = [];
    const tryUnlock = (id, label) => {
      if (!meta.unlockedJobs.includes(id)) {
        meta.unlockedJobs.push(id);
        unlockedNow.push(label);
        log(s, 'ab', `【新职业记忆解锁】「${label}」已永久加入可选职业！`);
      }
    };
    if ((s.bunker && s.bunker.power >= 1) || s.gameOver) tryUnlock('electrician', '老电工');
    if (s.day >= 0 || s.gameOver) tryUnlock('doctor', '急诊医生');
    if (((s.psychStats && s.psychStats.extractWins) || 0) >= 1 || s.gameOver) tryUnlock('courier', '夜班外卖员');
    if ((s.moleClue || 0) >= 2 || s.auctionUnlocked || s.gameOver) tryUnlock('broker', '旧货商 / 线人');
    if (unlockedNow.length) HC3.State.saveMeta(meta);
    return unlockedNow;
  }

  // 职业知识技能（差异在于"能不能做、会不会做"，非纯数值加成）
  function useJobSkill(s, skillId) {
    if (s.gameOver) return { ok: false, msg: '本局已结束' };
    if (!Array.isArray(s.jobSkillsUsedToday)) s.jobSkillsUsedToday = [];
    if (s.jobSkillsUsedToday.includes(skillId)) {
      return { ok: false, msg: '今日已使用过该专业技能，明天再试。' };
    }
    const job = (HC3.JOBS || []).find(j => j.id === s.jobId) || (HC3.JOBS || [])[0];
    if (!job || !(job.skills || []).some(sk => sk.id === skillId)) {
      return { ok: false, msg: '当前职业不掌握这项专业知识。' };
    }
    if (skillId === 'bypass_wire') {
      if ((s.energy || 0) < 10) return { ok: false, msg: '精力不足（需 10 精力）' };
      s.energy = Math.max(0, s.energy - 10);
      s.battery = clamp((s.battery || 0) + 28, 0, s.maxBattery || 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '⚡【老电工·私接应急线】绕开故障节点拼出弱电回路，电量 +28%。');
      return { ok: true, msg: '应急接驳成功，电量 +28%' };
    }
    if (skillId === 'safe_check') {
      s.co = clamp((s.co || 0) - 20, 0, 100);
      s.san = clamp((s.san || 0) + 8, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🛠️【老电工·电路安全检修】排除了短路与废气隐患，CO -20%，理智 +8。');
      return { ok: true, msg: '安全检修完成：CO -20%，理智 +8' };
    }
    if (skillId === 'triage_care') {
      if ((s.energy || 0) < 12) return { ok: false, msg: '精力不足（需 12 精力）' };
      if ((s.water || 0) < 8) return { ok: false, msg: '水分不足（需 8 水分）' };
      s.energy = Math.max(0, s.energy - 12);
      s.water = Math.max(0, s.water - 8);
      s.hp = clamp((s.hp || 0) + 22, 0, s.maxHp || 100);
      s.bodyTemp = clamp(+((s.bodyTemp || 36) + 1.2).toFixed(1), 28, 37.0);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🩺【急诊医生·无药急症处置】按急救流程清创复温，HP +22，体温 +1.2℃。');
      return { ok: true, msg: '急症处置完成：HP +22，体温 +1.2℃' };
    }
    if (skillId === 'toxin_check') {
      s.co = clamp((s.co || 0) - 25, 0, 100);
      s.san = clamp((s.san || 0) + 10, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🧪【急诊医生·中毒辨识排险】确认空气与饮水无碍，CO -25%，理智 +10。');
      return { ok: true, msg: '辨识排险完成：CO -25%，理智 +10' };
    }
    if (skillId === 'shortcut_scout') {
      if ((s.energy || 0) < 12) return { ok: false, msg: '精力不足（需 12 精力）' };
      s.energy = Math.max(0, s.energy - 12);
      s.food = clamp((s.food || 0) + 12, 0, 100);
      s.water = clamp((s.water || 0) + 12, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🛵【夜班外卖员·后巷近道摸粮】避开主路顺回补给，食物 +12，水分 +12。');
      return { ok: true, msg: '近道带回补给：食物 +12，水分 +12' };
    }
    if (skillId === 'night_run') {
      s.cash = (s.cash || 0) + 220;
      s.neighborHate = clamp((s.neighborHate || 0) - 8, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🌙【夜班外卖员·错峰跑单周转】趁夜色悄悄进出，进账 ¥220，邻里敌意 -8。');
      return { ok: true, msg: '错峰周转完成：现金 +¥220，敌意 -8' };
    }
    if (skillId === 'gray_market') {
      s.cash = (s.cash || 0) + 480;
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '💼【旧货商·暗道询价变现】联系老买家快速出手闲置品，现金 +¥480。');
      return { ok: true, msg: '暗道变现完成：现金 +¥480' };
    }
    if (skillId === 'read_lie') {
      s.moleClue = Math.min(4, (s.moleClue || 0) + 1);
      s.neighborHate = clamp((s.neighborHate || 0) - 6, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '🔍【旧货商·套话识谎】直接拆穿了对方话术漏洞，内鬼线索 +1，敌意 -6。');
      return { ok: true, msg: '识谎成功：内鬼线索 +1，敌意 -6' };
    }
    return { ok: false, msg: '未知技能' };
  }

  HC3.Engine = {
    clamp, getPhase, getBunkerStats, getContrastMultiplier, computeTemp,
    getPrice, buyItem, buyBulkOrder, cashOutAction, upgradeBunker, installTrap,
    doLuxury, useItem, craftRecipe, triggerAwakening, evolveAbility,
    groupAction, purgeMole, upgradeVehicle, buyAuction, drawEvent, applyChoice,
    getWeatherForecast, meltSnow, cookSimple, chargeBattery, useJobSkill, checkUnlockJobs, buyLegacyPerk, nextDay, checkEnding
  };
})(window);
