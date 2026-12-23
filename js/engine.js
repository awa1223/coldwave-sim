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
    if (s.worldFate === 'thawed' && s.day >= 30) {
      const thawDays = s.day - 30;
      const base = -42 + thawDays * 4.6;
      const wave = Math.sin(s.day * 0.6) * 2;
      return Math.round(clamp(base + wave, -48, 12));
    }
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
  // 推进当日真实时钟（单日上限 23:59，跨日由 nextDay 重置为 08:00）
  function advanceTime(s, mins) {
    const add = Math.max(0, Math.round(mins || 0));
    if (!add) return typeof s.minute === 'number' ? s.minute : 480;
    s.minute = clamp((typeof s.minute === 'number' ? s.minute : 480) + add, 0, 1439);
    return s.minute;
  }

  function formatClock(s) {
    const m = (s && typeof s.minute === 'number') ? clamp(Math.round(s.minute), 0, 1439) : 480;
    const hh = String(Math.floor(m / 60)).padStart(2, '0');
    const mm = String(m % 60).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function buyItem(s, itemId) {
    if (s.phase !== 'prep') return { ok: false, msg: '极寒降临后常规零售商店已关闭。' };
    const def = HC3.ITEMS[itemId];
    if (!def) return { ok: false, msg: '商品不存在。' };
    const stock = (HC3.SHOP_STOCK || []).concat(HC3.HARDWARE_STOCK || []).find(x => (typeof x === 'string' ? x : x.id) === itemId);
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
    advanceTime(s, 20);
    log(s, 'buy', `购入【${def.name}】（¥${price}，耗时 20 分钟）。`);
    return { ok: true, price, item: def, timeCost: 20 };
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
    advanceTime(s, 90);
    log(s, 'buy', `🍲 大宗定制【${ord.name}】到货！塞入 ${added} 份热腾腾硬货，耗时 90 分钟，心情暴涨！`);
    return { ok: true, ord, added, timeCost: 90 };
  }


  // 聚合当前穿戴/手持装备的全部属性加成
  function getEquipStats(s) {
    const out = { warmth: 0, atk: 0, light: 0, stealth: 0, carry: 0, san: 0, count: 0 };
    const eq = (s && s.equip) || {};
    for (const item of Object.values(eq)) {
      if (!item) continue;
      const def = HC3.ITEMS[item.id];
      if (!def) continue;
      out.count += 1;
      const st = def.equipStats || {};
      if (st.warmth) out.warmth += st.warmth;
      if (st.atk) out.atk += st.atk;
      if (st.light) out.light += st.light;
      if (st.stealth) out.stealth += st.stealth;
      if (st.carry) out.carry += st.carry;
      if (st.san) out.san += st.san;
    }
    return out;
  }

  // 随身合成（纯手搓、零工具、零水电，随时随地可用）
  function craftPocketRecipe(s, recipeId) {
    const rec = (HC3.POCKET_RECIPES || []).find(r => r.id === recipeId);
    if (!rec) return { ok: false, msg: '配方不存在。' };
    const needMap = rec.need || {};
    for (const [id, qty] of Object.entries(needMap)) {
      if (HC3.Grid.countItem(s, id) < qty) {
        return { ok: false, msg: `缺少材料：${(HC3.ITEMS[id] || {}).name || id} ×${qty}` };
      }
    }
    const engCost = rec.energy || 4;
    if ((s.energy || 0) < engCost) return { ok: false, msg: '精力不足。' };
    s.energy -= engCost;
    for (const [id, qty] of Object.entries(needMap)) {
      HC3.Grid.consumeItem(s, id, qty);
    }
    if (rec.out) {
      for (const [id, qty] of Object.entries(rec.out)) {
        for (let q = 0; q < qty; q++) HC3.Grid.addSmart(s, id);
      }
    }
    if (rec.san) s.san = clamp((s.san || 0) + rec.san, 0, 100);
    if (rec.hygge) s.hygge = clamp((s.hygge || 0) + rec.hygge, 0, 100);
    if (rec.tempGain) s.roomTemp = clamp(+((s.roomTemp || 16) + rec.tempGain).toFixed(1), -40, 32);
    if (rec.minutes) advanceTime(s, rec.minutes);
    log(s, 'craft', `✋ 随手搓出【${rec.name}】（耗时 ${rec.minutes || 5} 分钟）。`);
    return { ok: true, rec };
  }

  // 家用冰箱保鲜系统（全屋供暖下存放生鲜与熟食）
  function getFridgeMode(s) {
    const bat = Math.max(0, Math.round(s.battery || 0));
    const maxBat = Math.max(1, s.maxBattery || 100);
    const batPct = Math.round((bat / maxBat) * 100);
    const gridOn = Boolean(s.powerLvl && s.powerLvl !== 'L1');
    if (gridOn) {
      const lvLabel = s.powerLvl === 'L3' ? '市电正常' : '市电限电';
      return { id: 'powered', label: '通电冷藏 · 4℃ 锁鲜', cls: 'is-cold', desc: `${lvLabel}，蓄电池 ${batPct}%，生鲜熟食保鲜无忧。` };
    }
    if (bat > 0) {
      return { id: 'powered', label: '备用电冷藏 · 4℃ 锁鲜', cls: 'is-cold', desc: `市电已断，正由蓄电池（${batPct}%）持续供电制冷。` };
    }
    if ((s.roomTemp ?? 16) <= 2) return { id: 'natural', label: '极寒天然冷库', cls: 'is-ice', desc: '断电但室温极低，冰箱箱体充当天然保鲜柜。' };
    return { id: 'warm', label: '断电常温 · 需留意损耗', cls: 'is-warn', desc: '市电已断且蓄电池耗尽，请尽快充电/启动发电机或优先食用。' };
  }

  function fridgePut(s, fromGridName, uid) {
    if (!Array.isArray(s.fridge)) s.fridge = [];
    if (s.fridge.length >= 24) return { ok: false, msg: '冰箱已满（最多 24 件）。' };
    const g = fromGridName === 'stash' ? s.stash : s.bag;
    if (!g || !Array.isArray(g.items)) return { ok: false, msg: '来源容器无效。' };
    const it = g.items.find(x => x.uid === uid);
    if (!it) return { ok: false, msg: '未找到该物品。' };
    const def = HC3.ITEMS[it.id];
    if (!def || !(['food', 'luxury'].includes(def.cat) || def.perishable)) {
      return { ok: false, msg: '只有食物、热饮或生鲜适合放进冰箱。' };
    }
    HC3.Grid.removeByUid(g, uid);
    s.fridge.push({ uid: it.uid, id: it.id, usesLeft: it.usesLeft });
    log(s, 'info', `❄ 已将【${def.name}】放入冰箱保鲜。`);
    return { ok: true, def };
  }

  function fridgeTake(s, idx) {
    if (!Array.isArray(s.fridge) || idx < 0 || idx >= s.fridge.length) return { ok: false, msg: '冰箱内无此物品。' };
    const it = s.fridge[idx];
    const def = HC3.ITEMS[it.id];
    const ok = HC3.Grid.addSmart(s, it.id, 1);
    if (!ok) return { ok: false, msg: '背包与仓库空间已满。' };
    s.fridge.splice(idx, 1);
    log(s, 'info', `❄ 已从冰箱取出【${def ? def.name : it.id}】。`);
    return { ok: true, def };
  }

  // 通讯角短波无线电扫频（触发情报、线索与隐藏剧情）
  function scanRadioBand(s, band) {
    const batCost = band === 'anom' ? 6 : 3;
    const engCost = 6;
    if ((s.battery || 0) < batCost) return { ok: false, msg: `电量不足 ${batCost}%，请先充电。` };
    if ((s.energy || 0) < engCost) return { ok: false, msg: '精力不足。' };
    s.battery = clamp(s.battery - batCost, 0, s.maxBattery || 100);
    s.energy -= engCost;
    advanceTime(s, 20);
    const hasRadio = (HC3.Grid.countItem(s, 'pocket_radio') > 0) || (HC3.Grid.countItem(s, 'radio_mil') > 0);
    const bonus = hasRadio ? 1.4 : 1.0;

    if (band === 'em') {
      const msgs = [
        '应急广播播报：主城区供暖管网进入限流模式，请减少频繁外出。',
        '应急频段播报：南郊高压走廊结冰抢修延迟，预计明日气温继续下探。',
        '市政广播循环提醒：请勿在密闭室内无通风燃煤，警惕一氧化碳。'
      ];
      const text = msgs[Math.floor(Math.random() * msgs.length)];
      s.san = clamp((s.san || 0) + Math.round(4 * bonus), 0, 100);
      log(s, 'info', `📻 [FM 98.5] ${text}`);
      return { ok: true, text, kind: 'em' };
    }
    if (band === 'surv') {
      const roll = Math.random();
      if (roll < 0.45 * bonus) {
        const gain = hasRadio ? 10 : 6;
        s.causeProgress = clamp((s.causeProgress || 0) + gain, 0, 100);
        const text = `捕获幸存者私频暗号！提到「旧气象站北侧仍有备用信标」，真相破译 +${gain}%。`;
        log(s, 'truth', `📡 [SW 7.12MHz] ${text}`);
        return { ok: true, text, kind: 'surv', gain };
      }
      const text = '断续听见邻居频道在交换抗生素与干电池，暂未暴露你的位置。';
      s.san = clamp((s.san || 0) + 3, 0, 100);
      log(s, 'info', `📡 [SW 7.12MHz] ${text}`);
      return { ok: true, text, kind: 'surv' };
    }
    // anom: 异常杂音脉冲
    const gain = Math.round((hasRadio ? 14 : 9));
    s.causeProgress = clamp((s.causeProgress || 0) + gain, 0, 100);
    s.san = clamp((s.san || 0) - 3, 0, 100);
    const text = `收到一段规律的低温摩斯脉冲……破译出关键数据片段！真相破译 +${gain}%（SAN -3）。`;
    log(s, 'truth', `⚡ [MW 1420kHz] ${text}`);
    return { ok: true, text, kind: 'anom', gain };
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
    advanceTime(s, 60);
    log(s, 'cash', `📈 成功套现/清仓变现 +¥${gain.toLocaleString()}（耗时 1 小时），热度上升！`);
    return { ok: true, gain, timeCost: 60 };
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
    advanceTime(s, 90);
    log(s, 'bunker', `🛡️ 安全屋【${line.name}】升级至 T${cur + 1}：${next.name}（耗时 90 分钟）！`);
    return { ok: true, next, timeCost: 90 };
  }

  // 安装门外陷阱
  function installTrap(s, trapId) {
    const trap = HC3.TRAPS.find(t => t.id === trapId);
    if (!trap) return { ok: false };
    if (s.trapsInstalled.includes(trapId)) return { ok: false, msg: '该陷阱已安装。' };
    if (s.cash < trap.cost) return { ok: false, msg: '资金不足。' };
    s.cash -= trap.cost;
    s.trapsInstalled.push(trapId);
    advanceTime(s, 40);
    log(s, 'bunker', `⚡ 已布置门外防卫：【${trap.name}】（耗时 40 分钟）。`);
    return { ok: true, trap, timeCost: 40 };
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
    advanceTime(s, 60);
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
    const grid = gridName === 'stash' ? s.stash : s.bag;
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
      const maxU = def.uses || 1;
      let leftTxt = '';
      if (maxU > 1) {
        if (item.uses == null) item.uses = maxU;
        item.uses -= 1;
        if (item.uses <= 0) HC3.Grid.removeByUid(grid, uid);
        else leftTxt = `（余 ${item.uses}/${maxU} 份）`;
      } else {
        HC3.Grid.removeByUid(grid, uid);
      }
      log(s, 'use', `⛽ 补充【${def.name}】${def.fuel ? `（燃料 +${def.fuel}）` : ''}${def.power ? `（电量 +${def.power}%）` : ''}${leftTxt}。`);
      return { ok: true, def };
    }
    if (!['food', 'luxury', 'med'].includes(def.cat)) {
      return { ok: false, msg: '该物品为工具或材料，可在升级/工作台/外勤中使用。' };
    }
    const hasConsumeEffect = Boolean(def.food || def.water || def.hp || def.san || def.temp || def.wet || def.hygge);
    if (['jacket', 'down_vest', 'wool_socks', 'hot_water_bottle'].includes(def.id) || (def.equipSlot && !hasConsumeEffect)) {
      return { ok: false, msg: '该物品为可穿戴装备，请点击「装备」使用。' };
    }
    if (!hasConsumeEffect) {
      return { ok: false, msg: '该物品暂无可消耗增益，无法直接使用。' };
    }

    const hasWood = Array.isArray(s.abilities) && s.abilities.some(a => a.id === 'wood_art');
    const mult = def.cat === 'luxury' ? getContrastMultiplier(s) : 1.0;
    const foodGain = def.food ? Math.round(def.food * (hasWood ? 1.35 : 1.0)) : 0;
    const sanRaw = def.san ? Math.round(def.san * mult) : 0;
    const sanGain = (hasWood && def.cat === 'food' && sanRaw < 0) ? 0 : sanRaw;
    if (foodGain) s.food = clamp(s.food + foodGain, 0, 100);
    if (def.water) s.water = clamp(s.water + def.water, 0, 100);
    if (def.hp) s.hp = clamp(s.hp + def.hp, 0, s.maxHp);
    if (sanGain) s.san = clamp(s.san + sanGain, 0, 100);
    if (def.hygge) s.hygge = clamp(s.hygge + Math.round(def.hygge * mult), 0, 100);
    if (def.temp) s.bodyTemp = clamp(+(s.bodyTemp + def.temp).toFixed(1), 28, 37.6);
    if (def.wet) s.wet = clamp((s.wet || 0) + def.wet, 0, 100);
    if (def.cat === 'luxury' && mult >= 1.5) {
      s.psychStats.contrastPeaks++;
      s.psychStats.maxContrast = Math.max(s.psychStats.maxContrast, mult);
    }

    const _maxU = def.uses || 1;
    let _leftTxt = '';
    if (_maxU > 1) {
      if (item.uses == null) item.uses = _maxU;
      item.uses -= 1;
      if (item.uses <= 0) HC3.Grid.removeByUid(grid, uid);
      else _leftTxt = `（余 ${item.uses}/${_maxU} 份）`;
    } else {
      HC3.Grid.removeByUid(grid, uid);
    }
    log(s, 'use', `使用【${def.name}】${_leftTxt}${mult > 1.2 ? `（反差 ${mult}x 爽感翻倍！）` : '。'}`);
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
    if (rec.san) s.san = clamp((s.san || 0) + rec.san, 0, 100);
    if (rec.hygge) s.hygge = clamp((s.hygge || 0) + rec.hygge, 0, 100);
    if (rec.tempGain) s.roomTemp = clamp(+( (s.roomTemp || 16) + rec.tempGain ).toFixed(1), -40, 32);
    if (rec.fuelGain) s.fuel = clamp((s.fuel || 0) + rec.fuelGain, 0, 99);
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
    advanceTime(s, 45);
    return { ok: true, rec, warmCraft, timeCost: 45 };
  }

  // 物资回收：把背包/仓库多余物品直接折算为寒潮积分
  function recycleItem(s, gridName, uid) {
    const ab = (s.abilities || []).find(a => a && a.id === 'pawn_system');
    if (!ab) return { ok: false, msg: '需要觉醒【物资回收】异能后才可在背包一键回收。' };
    const grid = gridName === 'stash' ? s.stash : s.bag;
    const item = grid.items.find(i => i.uid === uid);
    if (!item) return { ok: false, msg: '未找到该物品。' };
    const def = HC3.ITEMS[item.id];
    if (!def) return { ok: false, msg: '该物品无法回收。' };
    const rate = ab.branch === 'hoard' ? 0.84 : (ab.lv >= 2 ? 0.72 : 0.6);
    const pts = Math.max(10, Math.round((def.value || 80) * rate));
    HC3.Grid.removeByUid(grid, uid);
    s.pawnPoints = (typeof s.pawnPoints === 'number' ? s.pawnPoints : 0) + pts;
    log(s, 'use', `【物资回收】分解【${def.name}】，获得寒潮积分 +${pts}（当前 ${s.pawnPoints}）。`);
    return { ok: true, pts, def };
  }

  // 统一异能池觉醒（上限 2 个：0 异能 100% 保底，1 异能概率二觉且可失败）
  function triggerAwakening(s, forceId, allowDistort) {
    const poolObj = HC3.ABILITIES || HC3.MID_ABILITIES;
    if (!Array.isArray(s.abilities)) s.abilities = [];
    if (s.abilities.length >= 2) {
      log(s, 'sys', '你的双异能位已满，无法再觉醒第三个异能，多余灵性已转为修炼经验。');
      s.abilities.forEach(a => { a.exp = Math.min(100, (a.exp || 0) + 25); });
      return null;
    }
    const owned = new Set(s.abilities.map(a => a.id));
    const candidates = Object.keys(poolObj).filter(id => !owned.has(id));
    if (!candidates.length) return null;

    // 已有 1 个异能 -> 二次觉醒有概率失败（可通过理智与室温提高成功率）
    if (s.abilities.length === 1 && !forceId) {
      s.secondAwakenTried = true;
      const bonus = (s.san >= 70 ? 0.12 : 0) + (s.roomTemp >= 16 ? 0.08 : 0) + ((s.cultivateCount || 0) >= 2 ? 0.1 : 0);
      const chance = Math.min(0.92, 0.55 + bonus);
      if (Math.random() > chance) {
        s.san = clamp(s.san - 6, 0, 100);
        s.bodyLoad = clamp(s.bodyLoad + 8, 0, 100);
        log(s, 'warn', `二次觉醒冲关受阻（本次成功率 ${Math.round(chance * 100)}%），好在原本的异能稳固未损。`);
        return null;
      }
    }

    const mappedForce = forceId && ((HC3.LEGACY_ABILITY_MAP && HC3.LEGACY_ABILITY_MAP[forceId]) || forceId);
    const pickedId = (mappedForce && poolObj[mappedForce] && !owned.has(mappedForce))
      ? mappedForce
      : candidates[Math.floor(Math.random() * candidates.length)];
    const def = poolObj[pickedId];
    s.abilities.push({ id: pickedId, lv: 1, exp: 0, branch: null, distorted: !!allowDistort });
    if (pickedId === 'pawn_system' && (!s.pawnPoints || s.pawnPoints < 1)) s.pawnPoints = 600;
    if (HC3.Grid && HC3.Grid.syncAbilityBag) HC3.Grid.syncAbilityBag(s);
    s.bodyLoad = clamp(s.bodyLoad + (def.load || 18), 0, 100);
    s.psychStats.awakenCount++;
    if (s.bodyLoad >= 85) s.overloadActive = true;
    checkSynergies(s);
    log(s, 'ab', `【因果觉醒】你觉醒了${s.abilities.length === 2 ? '第二异能' : '异能'}【${def.name}】！`);
    return def;
  }

  function getBreakthroughMat(lv) {
    if (lv <= 1) return { id: 'spirit_core', name: '晶核', fallback: ['anomaly_core', 'clue_fragment'] };
    if (lv === 2) return { id: 'meteor_shard', name: '陨石碎片', fallback: ['amber_fossil', 'anomaly_core'] };
    return { id: 'alien_sample', name: '异族样本', fallback: ['anomaly_core'] };
  }

  function getBreakthroughPreview(s, abId, distort) {
    const ab = (s.abilities || []).find(a => a && a.id === abId);
    if (!ab) return { ok: false, msg: '尚未拥有该异能。' };
    const lv = Math.max(1, ab.lv || 1);
    if (lv >= 4) return { ok: false, maxed: true, msg: '已达第四阶终极神格。' };
    const base = { 1: 0.72, 2: 0.52, 3: 0.34 }[lv] || 0.34;
    const tempBonus = s.roomTemp >= 20 ? 0.12 : (s.roomTemp >= 14 ? 0.06 : -0.08);
    const sanBonus = s.san >= 75 ? 0.10 : (s.san >= 50 ? 0.04 : -0.10);
    const expBonus = Math.min(0.15, Math.floor((ab.exp || 0) / 20) * 0.03);
    const chance = clamp(base + tempBonus + sanBonus + expBonus + (distort ? 0.15 : 0), 0.15, 0.96);
    const matInfo = getBreakthroughMat(lv);
    let matHave = HC3.Grid.countItem(s, matInfo.id);
    let useMatId = matInfo.id;
    let useMatName = matInfo.name;
    if (!distort && matHave < 1) {
      for (const fb of matInfo.fallback) {
        const fbHave = HC3.Grid.countItem(s, fb);
        if (fbHave > 0) {
          useMatId = fb;
          useMatName = (HC3.ITEMS[fb] || {}).name || fb;
          matHave = fbHave;
          break;
        }
      }
    }
    return {
      ok: true,
      lv,
      nextLv: lv + 1,
      exp: ab.exp || 0,
      chancePct: Math.round(chance * 100),
      tempBonusPct: Math.round(tempBonus * 100),
      sanBonusPct: Math.round(sanBonus * 100),
      expBonusPct: Math.round(expBonus * 100),
      matId: useMatId,
      matName: useMatName,
      matNeed: distort ? 0 : 1,
      matHave,
      backlashText: distort ? '必加畸变 +22、理智 -10；失败另扣理智 -12、负荷 +10、进度 -25' : '失败扣理智 -12、负荷 +10、进度 -25，材料不退'
    };
  }

  function cultivateAction(s) {
    s.cultivateCountToday = s.cultivateCountToday || 0;
    if (s.cultivateCountToday >= 2) return { ok: false, msg: '今日已完成 2 次调息修炼，继续强撑容易走火入魔。' };
    if (s.energy < 12) return { ok: false, msg: '精力不足（需要至少 12 点精力）。' };
    const envMult = Math.max(0.6, 1 + (s.roomTemp >= 20 ? 0.35 : (s.roomTemp >= 14 ? 0.15 : -0.15)) + (s.san >= 70 ? 0.20 : 0));
    s.energy = clamp(s.energy - 12, 0, s.maxEnergy || 100);
    advanceTime(s, 60);
    s.cultivateCount = (s.cultivateCount || 0) + 1;
    s.cultivateCountToday += 1;

    if (!s.abilities || s.abilities.length === 0) {
      const gain = Math.round(28 * envMult);
      s.senseExp = clamp((s.senseExp || 0) + gain, 0, 100);
      s.san = clamp(s.san + 6, 0, 100);
      s.bodyTemp = clamp(+(s.bodyTemp + 0.4).toFixed(1), 28, 37.6);
      log(s, 'ab', `【感官调息】你在卧室静坐 1 小时，感官专注度 +${gain}%（当前 ${s.senseExp}%）。`);
      return { ok: true, kind: 'sense', gain, cur: s.senseExp };
    }

    const gain = Math.round(26 * envMult);
    s.abilities.forEach(a => { a.exp = clamp((a.exp || 0) + gain, 0, 100); });
    s.san = clamp(s.san + 4, 0, 100);
    s.bodyLoad = clamp((s.bodyLoad || 0) - 3, 0, 100);
    log(s, 'ab', `【修炼调息】你在卧室打坐 1 小时，全异能灵性进度 +${gain}%，身体负荷 -3。`);
    return { ok: true, kind: 'cultivate', gain };
  }

  function evolveAbility(s, abId, branchId, distort, rng) {
    const ab = s.abilities.find(a => a.id === abId);
    if (!ab) return { ok: false, msg: '尚未拥有该异能。' };
    const poolObj = HC3.ABILITIES || HC3.START_ABILITIES;
    const def = poolObj[abId] || HC3.START_ABILITIES[abId] || HC3.MID_ABILITIES[abId];
    if (!def) return { ok: false };
    if ((ab.lv || 1) >= 4) return { ok: false, msg: '已达第四阶终极神格。' };
    const prev = getBreakthroughPreview(s, abId, !!distort);
    if (!distort && prev.matHave < 1) {
      const m = getBreakthroughMat(ab.lv || 1);
      return { ok: false, msg: `纯净突破需要【${m.name}】×1（也可选择风险畸变突破）。` };
    }
    if (!distort) {
      HC3.Grid.consumeItem(s, prev.matId, 1);
    } else {
      s.mutation = clamp(s.mutation + 22, 0, 100);
      s.san = clamp(s.san - 10, 0, 100);
    }
    const r = (typeof rng === 'function') ? rng() : Math.random();
    if (r * 100 > prev.chancePct) {
      s.san = clamp(s.san - 12, 0, 100);
      s.bodyLoad = clamp((s.bodyLoad || 0) + 10, 0, 100);
      s.mutation = clamp((s.mutation || 0) + (distort ? 12 : 8), 0, 100);
      ab.exp = Math.max(0, (ab.exp || 0) - 25);
      log(s, 'warn', `【突破失败】${def.name} 冲关受挫（成功率 ${prev.chancePct}%），理智 -12、负荷 +10、灵性回退 25%。`);
      return { ok: true, failed: true, chancePct: prev.chancePct, ab, msg: `冲关失败（${prev.chancePct}%），遭受反噬！` };
    }
    ab.lv = Math.min(4, (ab.lv || 1) + 1);
    ab.exp = 0;
    if (branchId) {
      ab.branch = branchId;
      const b = (def.branches || []).find(x => x.id === branchId);
      if (b && b.axis) s.axes[b.axis] = (s.axes[b.axis] || 0) + 1;
    }
    if (distort) ab.distorted = true;
    checkSynergies(s);
    const tierLabel = ab.lv === 4 && def.godTitle ? `第 4 阶【${def.godTitle}】` : `第 ${ab.lv} 阶`;
    log(s, 'ab', `【闭关突破】异能【${def.name}】突破至 ${tierLabel}${distort ? '（畸变路线）' : '（纯净路线）'}！`);
    return { ok: true, failed: false, chancePct: prev.chancePct, ab };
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
    // 刷新一段群聊剧场（避免连续两条重复）
    const pool = HC3.GROUP_CHAT[phaseKey] || HC3.GROUP_CHAT.mid;
    const lastMsg = s.chatLog && s.chatLog[0] ? s.chatLog[0].msg : '';
    const candidates = pool.filter(x => x.msg !== lastMsg);
    const pickPool = candidates.length ? candidates : pool;
    const item = pickPool[Math.floor(Math.random() * pickPool.length)];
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
    if (ap.setTruthContinue) { s.flags = s.flags || {}; s.flags.truthForkContinued = true; }
    if (ap.forceEnding) { s.flags = s.flags || {}; s.flags.forcedEnding = ap.forceEnding; }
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
    s.minute = 480; // 新的一天重置为 08:00
    s.phase = getPhase(s.day);
    s.outTemp = computeTemp(s);
    s.luxuryDoneToday = [];
    s.jobSkillsUsedToday = [];
    s.cookSimpleCountToday = 0;
    s.flashTradeDoneToday = false;
    s.groupDoneToday = [];
    s.cultivateCountToday = 0;
    if (Array.isArray(s.abilities) && s.abilities.some(a => a && a.id === 'wood_art') && s.hp < s.maxHp) {
      s.hp = clamp(s.hp + 4, 0, s.maxHp);
    }
    s.energy = s.maxEnergy;
    if (s.stocks) tickStockDay(s, r);


    const bk = getBunkerStats(s);
    // 室内热力学 + 柴油燃料真实取暖消耗（有燃料加温护盘，无燃料且低电真正骤降）
    const powerMul = s.powerLvl === 'L3' ? 1.55 : s.powerLvl === 'L2' ? 1.25 : 0.7;
    const sealRatio = clamp(0.28 + bk.insul * 0.016, 0.28, 0.94);
    const ambientLoss = (s.outTemp - 18) * (1 - sealRatio);
    const hs = ensureHeatSources(s);
    let multiHeatBonus = 0;
    if (hs.electric && (s.battery || 0) >= 6) { s.battery = Math.max(0, s.battery - 6); multiHeatBonus += 2.5; }
    if (hs.radiator && (s.phase === 'prep' || (s.battery || 0) >= 4)) {
      if (s.phase !== 'prep') s.battery = Math.max(0, s.battery - 4);
      multiHeatBonus += 2.0;
    }
    let fuelTempMod = multiHeatBonus;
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

    // 安全屋电量结算 & 手机独立电量结算
    const drain = s.powerLvl === 'L3' ? 9 : s.powerLvl === 'L2' ? 4 : 1;
    s.battery = clamp(s.battery + bk.genBonus + (s.bunker.power >= 2 ? 3 : 0) - drain, 0, s.maxBattery);
    if (s.battery <= 0 && s.powerLvl !== 'L1') {
      s.powerLvl = 'L1';
      log(s, 'warn', '⚠️ 安全屋蓄电池耗尽，自动切回 L1 最低保命功耗！');
    }
    const pbDrain = s.roomTemp < 6 ? 14 : 8;
    s.phoneBattery = clamp((typeof s.phoneBattery === 'number' ? s.phoneBattery : 85) - pbDrain, 0, 100);

    // 饮食与体温（筹备期城市正常运转，不出现灾前饿死）
    if (s.day < 0) {
      s.food = clamp(Math.max(s.food, 85), 0, 100);
      s.water = clamp(Math.max(s.water, 85), 0, 100);
      s.battery = clamp(Math.max(s.battery, 60), 0, s.maxBattery);
      s.phoneBattery = clamp(Math.max(s.phoneBattery, 70), 0, 100);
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

    // 寒潮降临日仪式感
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

    // 事件驱动敌人生态解锁（未发生事件前绝对不会刷出异兽/异族）
    s.flags = s.flags || {};
    if (!s.flags.beastActive && s.day >= 10 && r() < 0.35) {
      s.flags.beastActive = true;
      log(s, 'warn', '【生态异变】街区外传来非人的嚎叫，寒潮催化出变异雪兽，外出探索时可能遭遇【异兽】！');
    }
    if (!s.flags.alienActive && s.causeId === 'deep_space' && s.day >= 6) {
      s.flags.alienActive = true;
      log(s, 'truth', '【异族入侵】高空星环亮起冷光，未知生物现身城区，外出探索时可能遭遇【异族】！');
    }

    // 寒潮第 30 天：世界命运判定（概率回暖结束 vs 永冬期）
    if ((!s.worldFate || s.worldFate === 'pending') && s.day >= 30) {
      const thawChance = s.causeProgress >= 100 ? 0.80 : 0.45;
      if (r() < thawChance) {
        s.worldFate = 'thawed';
        log(s, 'truth', '【寒潮转折】寒潮第 30 天，高空云层裂开第一道微光，气温开始缓慢回升，秩序有望恢复！');
      } else {
        s.worldFate = 'permanent';
        log(s, 'warn', '【永冬降临】寒潮第 30 天并未等来回暖，世界滑入无尽的【永冬期】！新区域已在冰原深处显现。');
      }
    }

    // 《真理破冰者》分叉节点（真相满 100% 且寒潮第 22 天起）
    if (!s.flags.truthForkShown && s.causeProgress >= 100 && s.day >= 22 && !s.gameOver) {
      s.flags.truthForkShown = true;
      s.currentEvent = {
        id: 'ev_truth_breaker_fork',
        title: '真理破冰者：坐标已闭合',
        text: `寒潮第 ${s.day} 天，你手里的观测日志、加密黑匣子与残片终于拼成一条严丝合缝的证据链。现在公布真相立刻收官，还是封存日志继续追寻本局终极真结局？`,
        choices: [
          { label: '立刻广播全城实证，在此刻破冰收官', desc: '立即结算达成《真理破冰者》结局并结束本局。', apply: { forceEnding: 'truth_master' } },
          { label: '暂不广播，继续留守追寻专属真结局', desc: '本局继续进行，终局时解锁当前成因对应的真结局。', apply: { setTruthContinue: true, san: 12, hygge: 10 } }
        ]
      };
    } else {
      drawEvent(s, r);
    }
    checkEnding(s);
    return { ok: true, day: s.day, outTemp: s.outTemp, event: s.currentEvent };
  }

  // 结局判定与元进度折算
  function checkEnding(s) {
    if (s.gameOver) return;
    s.hygge = s.san;
    let endId = null;
    const hasGodAb = Array.isArray(s.abilities) && s.abilities.find(a => a && (a.lv || 1) >= 4);
    const hasDomainAb = Array.isArray(s.abilities) && s.abilities.some(a => a && (a.lv || 1) >= 3);
    const isMortal = !Array.isArray(s.abilities) || s.abilities.length === 0;
    if (s.flags && s.flags.forcedEnding) {
      endId = s.flags.forcedEnding;
    } else if (s.hp <= 0 || s.bodyTemp <= 29.0) {
      endId = 'freeze_fail';
    } else if (s.san <= 0) {
      endId = 'san_break';
    } else if (s.day >= 40) {
      if (s.flags && s.flags.truthForkContinued && s.causeProgress >= 100) endId = `true_${s.causeId}`;
      else if (hasGodAb) endId = 'god_ascend';
      else if (s.worldFate === 'permanent' && hasDomainAb) endId = 'cold_king';
      else if (isMortal) endId = 'mortal_miracle';
      else if ((s.factions.shield >= 45 || s.factions.hearth >= 45) && (s.psychStats.hyggeStreak || 0) < 24) endId = 'warlord';
      else if (s.worldFate === 'thawed' && s.hygge >= 78) endId = 'cozy_god';
      else if (s.worldFate === 'thawed') endId = 'thaw_survive';
      else endId = 'cold_king';
    } else if (s.worldFate === 'thawed' && s.day >= 35 && s.causeProgress < 100) {
      if (isMortal) endId = 'mortal_miracle';
      else if (s.hygge >= 80) endId = 'cozy_god';
      else endId = 'thaw_survive';
    }

    if (endId) {
      s.gameOver = true;
      const baseEnd = HC3.ENDINGS.find(e => e.id === endId) || HC3.ENDINGS[0];
      if (endId === 'god_ascend' && baseEnd.godTitles) {
        const topAb = (s.abilities || []).slice().sort((a, b) => (b.lv || 1) - (a.lv || 1))[0];
        const gt = (topAb && baseEnd.godTitles[topAb.id]) || '万象之神';
        s.ending = { ...baseEnd, title: `《万象成神 · ${gt}》`, epilogue: `${baseEnd.epilogue} 你的尊号是【${gt}】。` };
      } else {
        s.ending = baseEnd;
      }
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
        if (!['freeze_fail', 'san_break'].includes(endId)) unlock('first_win');
        if (endId === 'cozy_god') unlock('cozy_master');
        if (endId === 'truth_master') unlock('truth_seeker');
        if (endId === 'god_ascend' || endId === 'anomaly_ascend') unlock('night_god');
        if (endId === 'warlord') unlock('bunker_lord');
        if ((s.psychStats.trapCombos || 0) >= 1) unlock('trap_king');
        if ((s.psychStats.auctionWins || 0) >= 1) unlock('auction_shark');
        if ((s.psychStats.petSkills || 0) >= 1) unlock('pet_bond');
        if ((s.psychStats.thermalCrafts || 0) >= 1) unlock('thermal_smith');
        if (meta.endings.length >= (HC3.ENDINGS || []).length) unlock('all_endings');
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
      advanceTime(s, 60);
      log(s, 'ok', `🔌 市电快充完成：电量 +${gain}%（支出 ¥${cost}，耗时 1 小时）`);
      return { ok: true, gain, timeCost: 60, msg: `市电快充完成，电量 +${gain}%` };
    }

    if (method === 'crank') {
      if ((s.energy || 0) < 18) return { ok: false, msg: '精力不足（手摇发电需 18 精力）' };
      s.energy = Math.max(0, (s.energy || 0) - 18);
      const gain = powerLv >= 2 ? 22 : 15;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      advanceTime(s, 45);
      log(s, 'ok', `⚡ 手摇应急发电完成：消耗 18 精力，电量 +${gain}%（耗时 45 分钟）`);
      return { ok: true, gain, timeCost: 45, msg: `手摇发电完成，电量 +${gain}%` };
    }

    if (method === 'fuel_gen') {
      if ((s.fuel || 0) < 1) return { ok: false, msg: '燃料不足（需 1 桶燃料）' };
      s.fuel = Math.max(0, (s.fuel || 0) - 1);
      const gain = 45;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      s.co = clamp((s.co || 0) + 6, 0, 100);
      advanceTime(s, 60);
      log(s, 'warn', `⛽ 燃油发电机运转：电量 +${gain}%，消耗 1 桶燃料（CO +6%，耗时 1 小时）`);
      return { ok: true, gain, timeCost: 60, msg: `燃油发电完成，电量 +${gain}%（CO +6%）` };
    }

    if (method === 'battery_item') {
      if (!HC3.Grid || HC3.Grid.countItem(s, 'battery') < 1) {
        return { ok: false, msg: '背包或仓库中没有蓄电电池包' };
      }
      HC3.Grid.consumeItem(s, 'battery', 1);
      const gain = 30;
      s.battery = clamp((s.battery || 0) + gain, 0, maxBat);
      advanceTime(s, 15);
      log(s, 'ok', `🔋 接入备用电池包：电量 +${gain}%（耗时 15 分钟）`);
      return { ok: true, gain, timeCost: 15, msg: `已接入电池包，电量 +${gain}%` };
    }

    return { ok: false, msg: '未知的充电方式' };
  }

  // 独立手机充电（与安全屋蓄电池解耦）
  function chargePhone(s, method) {
    if (typeof s.phoneBattery !== 'number' || !Number.isFinite(s.phoneBattery)) s.phoneBattery = 85;
    if (s.phoneBattery >= 100) return { ok: false, msg: '手机已满电，无需充电。' };
    const ph = s.phase || 'prep';
    const gridOn = (ph === 'prep' || ph === 'early') && s.powerLvl !== 'L1';

    if (method === 'grid') {
      if (!gridOn) return { ok: false, msg: '当前无市电，请改用安全屋蓄电池或其他方式充电。' };
      const gain = 50;
      s.phoneBattery = clamp(s.phoneBattery + gain, 0, 100);
      advanceTime(s, 15);
      log(s, 'ok', `🔌 手机插电快充完成：手机电量 +${gain}%`);
      return { ok: true, gain, msg: `手机电量 +${gain}%` };
    }
    if (method === 'bunker') {
      if ((s.battery || 0) < 10) return { ok: false, msg: '安全屋蓄电池不足 10%，请先在配电箱充电。' };
      s.battery = Math.max(0, (s.battery || 0) - 10);
      const gain = 35;
      s.phoneBattery = clamp(s.phoneBattery + gain, 0, 100);
      advanceTime(s, 15);
      log(s, 'ok', `🔋 从安全屋蓄电池为手机充电：手机 +${gain}%（安全屋 -10%）`);
      return { ok: true, gain, msg: `手机电量 +${gain}%（安全屋 -10%）` };
    }
    if (method === 'battery_aa') {
      if (!HC3.Grid || HC3.Grid.countItem(s, 'battery_aa') < 1) {
        return { ok: false, msg: '没有可用的五号碱性电池' };
      }
      HC3.Grid.consumeItem(s, 'battery_aa', 1);
      const gain = 25;
      s.phoneBattery = clamp(s.phoneBattery + gain, 0, 100);
      advanceTime(s, 10);
      log(s, 'ok', `🔋 使用五号电池应急充手机：手机电量 +${gain}%`);
      return { ok: true, gain, msg: `手机电量 +${gain}%` };
    }
    if (method === 'crank') {
      if ((s.energy || 0) < 12) return { ok: false, msg: '精力不足（需 12 精力）' };
      s.energy = Math.max(0, (s.energy || 0) - 12);
      const gain = 18;
      s.phoneBattery = clamp(s.phoneBattery + gain, 0, 100);
      advanceTime(s, 30);
      log(s, 'ok', `⚡ 手摇应急为手机充电：手机电量 +${gain}%`);
      return { ok: true, gain, msg: `手机电量 +${gain}%` };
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
      log(s, 'ok', '❤【急诊医生·无药急症处置】按急救流程清创复温，HP +22，体温 +1.2℃。');
      return { ok: true, msg: '急症处置完成：HP +22，体温 +1.2℃' };
    }
    if (skillId === 'toxin_check') {
      s.co = clamp((s.co || 0) - 25, 0, 100);
      s.san = clamp((s.san || 0) + 10, 0, 100);
      s.jobSkillsUsedToday.push(skillId);
      log(s, 'ok', '⚗【急诊医生·中毒辨识排险】确认空气与饮水无碍，CO -25%，理智 +10。');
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

  // 抢劫同楼层邻居：寒潮前（day < 0）触发报警拘留数日并罚款；寒潮后（day >= 0）执行无序掠夺判定
  function raidNeighbor(s, neighborId, rng) {
    if (s.gameOver) return { ok: false, msg: '本局已结束。' };
    if (s.currentEvent) return { ok: false, msg: '请先处理当前事件。' };
    if (s.extract) return { ok: false, msg: '请先从当前外出地点撤离。' };
    const r = rng || Math.random;
    const nb = (HC3.NEIGHBORS || []).find(n => n.id === neighborId);
    if (!nb) return { ok: false, msg: '目标住户不存在。' };
    s.neighborRaided = s.neighborRaided || {};
    const lastDay = s.neighborRaided[neighborId];
    if (typeof lastDay === 'number' && s.day - lastDay < 3 && s.day >= 0) {
      const wait = 3 - (s.day - lastDay);
      return { ok: false, msg: `${nb.room} 刚被翻过，至少再等 ${wait} 天。` };
    }

    // 寒潮前：法治仍在运转，直接报警抓进派出所拘留 2 至 4 天
    if (s.phase === 'prep' || s.day < 0) {
      const jailDays = 2 + Math.floor(r() * 3); // 2, 3, 4 天
      const fine = 1500 + Math.floor(r() * 1501);
      const paid = Math.min(s.cash || 0, fine);
      s.cash = Math.max(0, (s.cash || 0) - paid);
      s.san = clamp((s.san || 80) - 12, 0, 100);
      s.heat = clamp((s.heat || 0) + 25, 0, 100);
      s.noise = clamp((s.noise || 0) + 18, 0, 100);

      for (let i = 0; i < jailDays; i++) {
        s.day++;
        s.minute = 480;
        s.phase = getPhase(s.day);
        s.outTemp = computeTemp(s);
        s.luxuryDoneToday = [];
        s.jobSkillsUsedToday = [];
        s.cookSimpleCountToday = 0;
        s.flashTradeDoneToday = false;
        s.groupDoneToday = [];
        s.energy = s.maxEnergy;
      }
      const crossed = s.day >= 0;
      const msg = crossed
        ? `寒潮前闯入 ${nb.room} 被当场报警！拘留 ${jailDays} 天并罚款 ¥${paid.toLocaleString()}。出来时极寒已经降临！`
        : `寒潮前闯入 ${nb.room} 被监控拍下并报警！拘留 ${jailDays} 天并罚款 ¥${paid.toLocaleString()}，倒计时被白白浪费。`;
      log(s, 'warn', msg);
      return { ok: true, jailed: true, jailDays, fine: paid, crossed, msg };
    }

    // 寒潮后：通讯与警力瘫痪，进入掠夺判定
    if ((s.energy || 0) < 18) return { ok: false, msg: '精力不足（需要 18 精力）。' };
    s.energy -= 18;
    advanceTime(s, 45);
    s.heat = clamp((s.heat || 0) + 12, 0, 100);
    s.noise = clamp((s.noise || 0) + 15, 0, 100);
    s.san = clamp((s.san || 80) - 6, 0, 100);
    s.neighborRaided[neighborId] = s.day;

    const hasWeapon = (HC3.Grid.countItem(s, 'crowbar') > 0 || HC3.Grid.countItem(s, 'bow') > 0);
    const winChance = clamp(0.82 - nb.defense * 0.14 + (hasWeapon ? 0.18 : 0), 0.25, 0.92);
    const looted = [];

    if (r() < winChance) {
      const count = nb.defense >= 3 && r() < 0.55 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const pick = nb.loot[Math.floor(r() * nb.loot.length)];
        if (HC3.Grid.addSmart(s, pick)) looted.push((HC3.ITEMS[pick] || {}).name || pick);
      }
      const msg = looted.length
        ? `潜入 ${nb.room} 得手（耗时 45 分钟），带回：${looted.join('、')}。`
        : `闯入 ${nb.room} 但背包与仓库已满，没能塞下物资。`;
      log(s, 'warn', msg);
      return { ok: true, jailed: false, resisted: false, looted, timeCost: 45, msg };
    } else {
      const dmg = 10 + nb.defense * 5 + Math.floor(r() * 6);
      s.hp = Math.max(1, (s.hp || 100) - dmg);
      if (r() < 0.5) {
        const pick = nb.loot[Math.floor(r() * nb.loot.length)];
        if (HC3.Grid.addSmart(s, pick)) looted.push((HC3.ITEMS[pick] || {}).name || pick);
      }
      const msg = looted.length
        ? `${nb.room} 住户拼死反抗！受伤 -${dmg} HP，仅仓促抢走：${looted.join('、')}。`
        : `${nb.room} 住户持械反抗！受伤 -${dmg} HP，被迫空手退回 1802。`;
      log(s, 'bad', msg);
      return { ok: true, jailed: false, resisted: true, dmg, looted, timeCost: 45, msg };
    }
  }


  // 泡泡私聊状态初始化与互动（剧情推进 + 隐藏转账交易）
  function ensureDmState(s) {
    if (!s.dmLogs || typeof s.dmLogs !== 'object') s.dmLogs = {};
    if (!s.dmReplied || typeof s.dmReplied !== 'object') s.dmReplied = {};
    if (!s.dmBought || typeof s.dmBought !== 'object') s.dmBought = {};
    if (!s.dmUnlocked || typeof s.dmUnlocked !== 'object') s.dmUnlocked = {};
    if (!s.dmRead || typeof s.dmRead !== 'object') s.dmRead = {};
    (HC3.CHAT_CONTACTS || []).forEach(c => {
      if (!Array.isArray(s.dmLogs[c.id]) || s.dmLogs[c.id].length === 0) {
        s.dmLogs[c.id] = (c.initMsgs || []).map(m => Object.assign({}, m));
      }
      if (!Array.isArray(s.dmReplied[c.id])) s.dmReplied[c.id] = [];
    });
  }

  function chatSendReply(s, peerId, choiceId) {
    ensureDmState(s);
    const contact = (HC3.CHAT_CONTACTS || []).find(c => c.id === peerId);
    if (!contact) return { ok: false, msg: '未找到联系人。' };
    const ch = (contact.replies || []).find(r => r.id === choiceId);
    if (!ch) return { ok: false, msg: '无效的回复选项。' };
    if (s.dmReplied[peerId].includes(choiceId)) {
      return { ok: false, msg: '这条消息已经发过了。' };
    }
    const clk = formatClock(s.clockMin || 600);
    s.dmReplied[peerId].push(choiceId);
    s.dmLogs[peerId].push({ from: 'me', text: ch.text, time: clk });
    if (ch.reply) {
      s.dmLogs[peerId].push({ from: 'peer', text: ch.reply, time: clk });
    }
    if (ch.deltaHate) s.neighborHate = clamp((s.neighborHate || 0) + ch.deltaHate, 0, 100);
    if (ch.deltaSan) s.san = clamp((s.san || 0) + ch.deltaSan, 0, 100);
    if (ch.deltaMole) s.moleClue = clamp((s.moleClue || 0) + ch.deltaMole, 0, 4);
    if (ch.unlockOfferId) {
      s.dmUnlocked[ch.unlockOfferId] = true;
      s.dmLogs[peerId].push({ from: 'sys', text: '对方发起了一笔隐藏私聊交易报价', time: clk });
    }
    log(s, 'social', `泡泡私聊【${contact.name}】：已交流并获取新回应。`);
    return { ok: true, contact, choice: ch };
  }

  function chatTransferBuy(s, peerId, offerId) {
    ensureDmState(s);
    const contact = (HC3.CHAT_CONTACTS || []).find(c => c.id === peerId);
    if (!contact) return { ok: false, msg: '未找到联系人。' };
    const offer = (contact.offers || []).find(o => o.id === offerId);
    if (!offer) return { ok: false, msg: '未找到该交易报价。' };
    if (offer.lockedInitially && !s.dmUnlocked[offer.id]) {
      return { ok: false, msg: '请先通过私聊对话解锁该隐藏报价。' };
    }
    if (s.dmBought[offer.id]) return { ok: false, msg: '这件隐藏物品已经交易完成了。' };
    if ((s.cash || 0) < offer.cost) {
      return { ok: false, msg: `余额不足，需要 ¥${offer.cost.toLocaleString()}。` };
    }
    const itemDef = HC3.ITEMS[offer.itemId];
    if (!itemDef) return { ok: false, msg: '物品配置缺失。' };

    const qty = offer.qty || 1;
    let added = 0;
    for (let q = 0; q < qty; q++) {
      if (HC3.Grid.addSmart(s, offer.itemId)) added++;
    }
    if (added === 0) {
      return { ok: false, msg: '背包和储藏间都装不下了，请先腾出空间！' };
    }

    s.cash -= offer.cost;
    s.dmBought[offer.id] = true;
    const clk = formatClock(s.clockMin || 600);
    const where = '背包/储藏间';
    s.dmLogs[peerId].push({
      from: 'me',
      kind: 'transfer',
      amount: offer.cost,
      title: offer.title || itemDef.name,
      status: '已发起转账',
      time: clk
    });
    s.dmLogs[peerId].push({
      from: 'peer',
      kind: 'receipt',
      amount: offer.cost,
      title: offer.title || itemDef.name,
      status: `已收款 · 物品已存入${where}`,
      time: clk
    });
    if (offer.peerConfirm) {
      s.dmLogs[peerId].push({ from: 'peer', text: offer.peerConfirm, time: clk });
    }
    log(s, 'buy', `泡泡转账 ¥${offer.cost.toLocaleString()} 给【${contact.name}】，隐藏物品【${itemDef.name}】已存入${where}！`);
    return { ok: true, item: itemDef, where, cost: offer.cost };
  }


  // === 股市系统 & 行情预感（有限次数风险洞察 + T+1 + 流动性/停牌风险） ===
  const STOCK_DEFS = [
    { sym: 'NTHR', name: '凛风热能', sector: '供暖公用', base: 42.0, vol: 0.09, liqBase: 0.88 },
    { sym: 'ICEL', name: '冰隧冷运', sector: '运输配送', base: 28.5, vol: 0.14, liqBase: 0.78 },
    { sym: 'FRST', name: '霜原生物', sector: '抗寒医药', base: 64.0, vol: 0.16, liqBase: 0.74 },
    { sym: 'GOLD', name: '避险金条', sector: '大宗商品', base: 108.0, vol: 0.05, liqBase: 0.94 }
  ];

  function getStockMarketPhase(s) {
    const d = s.day;
    if (d <= -3) return { code: 'open', label: '正常交易', liqMult: 1.0, halt: false, desc: '市场运转正常，T+1 资金次日可提现。' };
    if (d <= -1) return { code: 'volatile', label: '谣言高波动', liqMult: 0.72, halt: false, desc: '降温谣言与急跌增多，流动性开始收紧。' };
    if (d <= 4 && s.phase !== 'deep' && s.phase !== 'extreme') {
      return { code: 'restricted', label: '流动性枯竭', liqMult: 0.42, halt: false, desc: '交易撮合变慢，卖出可能滑点折价或无法即时成交。' };
    }
    return { code: 'halted', label: '停摆休市', liqMult: 0, halt: true, desc: '电力与通信中断，市场停牌且暂停提现通道。' };
  }

  function hasFinanceEye(s) {
    return Array.isArray(s.abilities) && s.abilities.some(a => a && a.id === 'finance_eye');
  }

  function ensureStockState(s) {
    if (!s.stocks || typeof s.stocks !== 'object' || !s.stocks.quotes) {
      const quotes = {};
      const history = {};
      const nextBias = {};
      STOCK_DEFS.forEach(def => {
        quotes[def.sym] = {
          sym: def.sym, name: def.name, sector: def.sector,
          price: def.base, prev: def.base, changePct: 0,
          liq: Math.round(def.liqBase * 100),
          halted: false,
          rumor: '盘面平稳，暂无异常公告。',
          isFakeRumor: false
        };
        history[def.sym] = [def.base * 0.98, def.base * 1.01, def.base * 0.99, def.base];
        nextBias[def.sym] = (Math.random() - 0.48) * def.vol;
      });
      s.stocks = {
        quotes,
        history,
        nextBias,
        holdings: { NTHR: 60, GOLD: 20 },
        cashPendingT1: 0,
        pendingOrders: [],
        abilityMode: 'trend', // 'trend' | 'risk'
        insightUsedToday: false,
        insightLog: [],
        logs: ['账户已初始化：获赠凛风热能 60 股与避险金条 20 股，卖出资金 T+1 日可提现。'],
        orderSeq: 1
      };
    }
    return s.stocks;
  }

  function stockSetAbilityMode(s, mode) {
    const st = ensureStockState(s);
    if (mode !== 'trend' && mode !== 'risk') return { ok: false, msg: '无效模式。' };
    st.abilityMode = mode;
    const msg = mode === 'trend'
      ? '【行情预感】已切换为「趋势预测」：重点识别次日涨跌倾向与假利好。'
      : '【行情预感】已切换为「风险预警」：重点提前发现停牌、限售与流动性枯竭信号。';
    st.logs.unshift(msg);
    if (st.logs.length > 20) st.logs.pop();
    return { ok: true, msg };
  }

  function stockUseInsight(s, sym) {
    const st = ensureStockState(s);
    if (!hasFinanceEye(s)) {
      return { ok: false, msg: '需持有【行情预感】异能才能使用每日风险洞察（开局或觉醒可获得）。' };
    }
    if (st.insightUsedToday) {
      return { ok: false, msg: '今日风险洞察次数已用完（每日限 1 次）。' };
    }
    const q = st.quotes[sym] || st.quotes.NTHR;
    if (!q) return { ok: false, msg: '未找到股票标的。' };
    const mkt = getStockMarketPhase(s);
    const bias = st.nextBias[q.sym] || 0;
    st.insightUsedToday = true;

    let note = '';
    if (st.abilityMode === 'risk') {
      if (mkt.halt) {
        note = `[风险预警·${q.sym}] 市场已停摆，异能确认当前无撮合对手盘，无法强行成交或提现。`;
      } else if (s.day <= -2) {
        note = `[风险预警·${q.sym}] 寒潮倒计时缩短，预计未来 2 日内流动性将显著收紧，建议提前分批挂单。`;
      } else if (q.liq <= 55 || mkt.code === 'restricted') {
        note = `[风险预警·${q.sym}] 买盘深度恶化（流动性 ${q.liq}%），继续持有可能面临卖不出或被迫折价风险。`;
      } else {
        note = `[风险预警·${q.sym}] 明日账户提现通道预计正常，但仍需遵守 T+1 结算规则。`;
      }
    } else {
      const dir = bias > 0.02 ? '明日上涨概率偏高' : (bias < -0.02 ? '明日回调风险偏高' : '明日大概率震荡盘整');
      const fake = q.isFakeRumor ? '；注意：当前利好消息疑似假消息！' : '';
      const caveat = mkt.code === 'restricted' ? '（低流动性下即便看准方向也可能难以成交）' : '';
      note = `[趋势预测·${q.sym}] ${dir}${fake}${caveat}`;
    }

    st.insightLog.unshift({ day: s.day, sym: q.sym, mode: st.abilityMode, text: note });
    if (st.insightLog.length > 10) st.insightLog.pop();
    st.logs.unshift(note);
    if (st.logs.length > 20) st.logs.pop();
    return { ok: true, text: note };
  }

  function stockPlaceOrder(s, sym, side, shares) {
    const st = ensureStockState(s);
    const mkt = getStockMarketPhase(s);
    const q = st.quotes[sym];
    if (!q) return { ok: false, msg: '无效的股票代码。' };
    if (mkt.halt || q.halted) {
      return { ok: false, msg: `市场当前处于【${mkt.label}】，异能无法绕过停牌或创造买家。` };
    }
    const qty = Math.max(1, Math.floor(shares || 10));
    const gross = Math.round(q.price * qty);
    if (side === 'buy') {
      if ((s.cash || 0) < gross) {
        return { ok: false, msg: `可用现金不足，挂单需要 ¥${gross.toLocaleString()}。` };
      }
      s.cash -= gross;
      st.pendingOrders.push({
        id: 'ORD' + (st.orderSeq++), sym, name: q.name, side: 'buy', qty, estPrice: q.price, lockedCash: gross, day: s.day
      });
      const msg = `已提交买入委托：${q.name} ${qty} 股（冻结 ¥${gross.toLocaleString()}），等待下一交易日撮合成交。`;
      st.logs.unshift(msg);
      return { ok: true, msg };
    }
    if (side === 'sell') {
      const held = st.holdings[sym] || 0;
      if (held < qty) return { ok: false, msg: `持仓不足，当前仅持有 ${held} 股。` };
      st.holdings[sym] = held - qty;
      st.pendingOrders.push({
        id: 'ORD' + (st.orderSeq++), sym, name: q.name, side: 'sell', qty, estPrice: q.price, lockedCash: 0, day: s.day
      });
      const msg = `已提交卖出委托：${q.name} ${qty} 股，成交后资金进入 T+1 待提现账户。`;
      st.logs.unshift(msg);
      return { ok: true, msg };
    }
    return { ok: false, msg: '无效委托方向。' };
  }

  function stockCancelOrder(s, orderId) {
    const st = ensureStockState(s);
    const idx = st.pendingOrders.findIndex(o => o.id === orderId);
    if (idx < 0) return { ok: false, msg: '未找到该委托。' };
    const ord = st.pendingOrders.splice(idx, 1)[0];
    if (ord.side === 'buy') {
      s.cash = (s.cash || 0) + (ord.lockedCash || 0);
    } else {
      st.holdings[ord.sym] = (st.holdings[ord.sym] || 0) + ord.qty;
    }
    const msg = `已撤单：${ord.name} ${ord.side === 'buy' ? '买入' : '卖出'} ${ord.qty} 股，资金/股份已退回。`;
    st.logs.unshift(msg);
    return { ok: true, msg };
  }

  function tickStockDay(s, rng) {
    const st = ensureStockState(s);
    const r = rng || Math.random;
    st.insightUsedToday = false;

    // 1. 结算昨日卖出的 T+1 待提现资金（停摆日暂停提现）
    const mkt = getStockMarketPhase(s);
    if (st.cashPendingT1 > 0) {
      if (mkt.halt) {
        st.logs.unshift(`市场停摆，¥${st.cashPendingT1.toLocaleString()} T+1 资金暂时冻结无法提现。`);
      } else {
        s.cash = (s.cash || 0) + st.cashPendingT1;
        st.logs.unshift(`T+1 到账：¥${st.cashPendingT1.toLocaleString()} 已转入可用现金。`);
        st.cashPendingT1 = 0;
      }
    }

    // 2. 更新价格与谣言
    const fakeRumors = [
      '网传某供暖集团获紧急财政注资（待核实）',
      '小道消息称寒潮明日突然北撤，多头急拉',
      '匿名研报宣称主力资金正在抄底冷链板块'
    ];
    const realRumors = [
      '寒潮预警升级，避险买盘小幅增加',
      '道路结冰加重，物流成本显著上升',
      '居民囤药情绪升温，板块成交波动放大'
    ];
    STOCK_DEFS.forEach(def => {
      const q = st.quotes[def.sym];
      const bias = st.nextBias[def.sym] || 0;
      if (mkt.halt) {
        q.halted = true;
        q.liq = 0;
        q.changePct = 0;
        q.rumor = '受电力与通信中断影响，已临时停牌。';
        q.isFakeRumor = false;
      } else {
        q.halted = false;
        const noise = (r() - 0.5) * def.vol;
        const delta = bias + noise;
        q.prev = q.price;
        q.price = Math.max(4.0, Math.round(q.price * (1 + delta) * 100) / 100);
        q.changePct = Math.round(((q.price - q.prev) / q.prev) * 1000) / 10;
        q.liq = Math.max(8, Math.min(98, Math.round(def.liqBase * mkt.liqMult * 100 + (r() - 0.5) * 12)));
        const fake = mkt.code === 'volatile' && r() < 0.4;
        q.isFakeRumor = fake;
        q.rumor = fake
          ? fakeRumors[Math.floor(r() * fakeRumors.length)]
          : realRumors[Math.floor(r() * realRumors.length)];
        st.nextBias[def.sym] = fake ? -Math.abs(def.vol * 0.65) : (r() - 0.5) * def.vol * 1.1;
      }
      const arr = st.history[def.sym] || [];
      arr.push(q.price);
      if (arr.length > 10) arr.shift();
      st.history[def.sym] = arr;
    });

    // 3. 撮合昨日挂单（考虑流动性与停牌）
    const remaining = [];
    for (const ord of st.pendingOrders) {
      const q = st.quotes[ord.sym];
      if (mkt.halt || !q || q.halted) {
        remaining.push(ord);
        st.logs.unshift(`委托 ${ord.name} 因停摆未成交，继续挂单等待复牌。`);
        continue;
      }
      const fillChance = Math.min(0.98, Math.max(0.28, (q.liq || 50) / 100));
      if (r() > fillChance) {
        remaining.push(ord);
        st.logs.unshift(`低流动性提醒：${ord.name} ${ord.side === 'buy' ? '买' : '卖'}单未完全撮合，顺延至次日。`);
        continue;
      }
      const slippage = mkt.code === 'restricted' ? 0.08 : (mkt.code === 'volatile' ? 0.025 : 0);
      if (ord.side === 'buy') {
        const execPrice = Math.round(q.price * (1 + slippage) * 100) / 100;
        const cost = Math.round(execPrice * ord.qty);
        const diff = (ord.lockedCash || 0) - cost;
        if (diff > 0) s.cash = (s.cash || 0) + diff;
        st.holdings[ord.sym] = (st.holdings[ord.sym] || 0) + ord.qty;
        st.logs.unshift(`成交：买入 ${ord.name} ${ord.qty} 股（成交价 ¥${execPrice.toFixed(2)}）。`);
      } else {
        const execPrice = Math.round(q.price * (1 - slippage) * 100) / 100;
        const proceeds = Math.round(execPrice * ord.qty);
        st.cashPendingT1 = (st.cashPendingT1 || 0) + proceeds;
        st.logs.unshift(`成交：卖出 ${ord.name} ${ord.qty} 股（成交价 ¥${execPrice.toFixed(2)}），¥${proceeds.toLocaleString()} 进入 T+1 待提现。`);
      }
    }
    st.pendingOrders = remaining;
    if (st.logs.length > 20) st.logs = st.logs.slice(0, 20);
  }


  // === v32.48 柴油发电机（购买后储藏间显示）+ 多源供暖 ===
  function getDieselGenPrice(s) {
    return (s && s.phase === 'prep') ? 3800 : 6500;
  }

  function buyDieselGen(s) {
    if (s.hasDieselGen) return { ok: false, msg: '储藏间已经安装便携式柴油发电机了。' };
    const price = getDieselGenPrice(s);
    if ((s.cash || 0) < price) return { ok: false, msg: `现金不足，购买柴油发电机需要 ¥${price.toLocaleString()}。` };
    s.cash -= price;
    s.hasDieselGen = true;
    s.bunker = s.bunker || {};
    log(s, 'buy', `花费 ¥${price.toLocaleString()} 购入便携式柴油发电机！已安装至【储藏间】右下角并接入配电箱。`);
    return { ok: true, price };
  }

  function runDieselGen(s) {
    if (!s.hasDieselGen) return { ok: false, msg: '尚未购买柴油发电机，请先前往工作台【配电箱】购入。' };
    let usedName = '';
    if (HC3.Grid.consumeItem(s, 'diesel_fuel', 1)) usedName = '高标号柴油';
    else if (HC3.Grid.consumeItem(s, 'diesel_can', 1)) usedName = '红色柴油桶';
    else if ((s.fuel || 0) >= 1) { s.fuel -= 1; usedName = '备用燃料'; }
    else return { ok: false, msg: '缺少【高标号柴油】或【红色柴油桶】燃料！' };

    const maxB = s.maxBattery || 100;
    s.battery = clamp((s.battery || 0) + 28, 0, maxB);
    s.roomTemp = (s.roomTemp || 14) + 3.0;
    s.san = clamp((s.san || 60) + 4, 0, 100);
    log(s, 'good', `启动柴油发电机（消耗 ${usedName}）：蓄电池 +28，室温 +3.0℃。`);
    return { ok: true, usedName, battery: s.battery, roomTemp: s.roomTemp };
  }

  function ensureHeatSources(s) {
    if (!s.heatSources || typeof s.heatSources !== 'object') {
      s.heatSources = { stove: true, electric: false, radiator: false };
    }
    return s.heatSources;
  }

  function toggleHeatSource(s, key) {
    const hs = ensureHeatSources(s);
    if (!['stove', 'electric', 'radiator'].includes(key)) return { ok: false, msg: '无效供暖源。' };
    hs[key] = !hs[key];
    const names = { stove: '铸铁火炉', electric: '电暖器', radiator: '循环暖气' };
    return { ok: true, key, on: hs[key], msg: `${names[key]}已${hs[key] ? '开启' : '关闭'}。` };
  }

  HC3.Engine = {
    clamp, advanceTime, formatClock, raidNeighbor, getPhase, getBunkerStats, getContrastMultiplier, computeTemp,
    getEquipStats, craftPocketRecipe, scanRadioBand, getFridgeMode, fridgePut, fridgeTake,
    getPrice, buyItem, buyBulkOrder, cashOutAction, upgradeBunker, installTrap,
    doLuxury, useItem, recycleItem, craftRecipe, triggerAwakening, evolveAbility, cultivateAction, getBreakthroughPreview,
    groupAction, purgeMole, ensureDmState, chatSendReply, chatTransferBuy, getDieselGenPrice, buyDieselGen, runDieselGen, ensureHeatSources, toggleHeatSource, getStockMarketPhase, hasFinanceEye, ensureStockState, stockSetAbilityMode, stockUseInsight, stockPlaceOrder, stockCancelOrder, tickStockDay, upgradeVehicle, buyAuction, drawEvent, applyChoice,
    getWeatherForecast, meltSnow, cookSimple, chargeBattery, chargePhone, useJobSkill, checkUnlockJobs, buyLegacyPerk, nextDay, checkEnding
  };
})(window);
