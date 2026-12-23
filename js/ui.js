// 《寒潮末日模拟器 v28.5》视觉小说混搭视图控制器（A暖屋窗景+左下对话框 + B右侧五图标侧边栏）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  let S = null;
  let activeTab = 'home'; // legacy fallback
  let activeDrawer = null; // null | bunker | inv | extract | social | ability | history | prep
  let codexFilter = 'all'; // all | unlocked | locked
  let toastTimer = null;

  function el(id) { return document.getElementById(id); }

  function toast(msg) {
    let t = el('toast-msg');
    if (!t) {
      t = document.createElement('div');
      t.id = 'toast-msg';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.style.display = 'none'; }, 2400);
  }

  function saveAndRender() {
    HC3.State.saveState(S);
    render();
  }

  function bar(label, val, max, color, suffix) {
    const pct = Math.max(0, Math.min(100, Math.round((val / max) * 100)));
    return `<div class="bar-item"><div class="bar-label"><span>${label}</span><span>${val}${suffix || ''}</span></div><div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${color}"></div></div></div>`;
  }

  function renderTopBar() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    const meta = HC3.State.loadMeta();
    const contrastTag = mult >= 2.0 ? '极爽反差' : mult >= 1.4 ? '暖意反差' : '稳温守护';
    const phaseLabel = { prep: '筹备黄金期', early: '初寒降临', mid: '秩序崩解', deep: '深寒长夜', extreme: '极寒终局' }[S.phase] || S.phase;
    return `
      <div class="topbar">
        <div class="brand">
          <h1>寒潮末日模拟器 v27.0</h1>
          <div class="sub">Day ${S.day} · ${phaseLabel} · ${S.bunkerName || "1802 温暖堡垒"} · 门外 ${S.outTemp}℃ vs 门内 ${S.roomTemp}℃（反差 ${mult}x）</div>
        </div>
        <div class="hud-pills">
          <span class="pill frost">室外 ${S.outTemp}℃</span>
          <span class="pill warm">室内 ${S.roomTemp}℃</span>
          <span class="pill ${mult >= 2.0 ? 'warm' : mult >= 1.4 ? 'ok' : ''}" title="门外与门内温差带来的反差爽感倍率">${contrastTag} ${mult}x</span>
          <span class="pill ${S.hp < 35 ? 'bad' : 'ok'}">HP ${S.hp}</span>
          <span class="pill ${S.san < 35 ? 'bad' : ''}">SAN ${S.san}</span>
          <span class="pill warm">¥${S.cash.toLocaleString()}</span>
          <span class="pill">电 ${S.battery}% (${S.powerLvl})</span>
          <span class="pill">精力 ${S.energy}</span>
          <span class="pill ok" title="跨周目已解锁结局图鉴进度">结局 ${meta.endings.length}/${HC3.ENDINGS.length}</span>
          <button class="pill" id="btn-audio-toggle" style="cursor:pointer">${HC3.Audio && HC3.Audio.isEnabled() ? "🔊 风雪音效开" : "🔇 音效关"}</button>
        </div>
      </div>`;
  }

  function renderTabs() {
    const defs = [
      ['home', '日常与主控'],
      ['bunker', '安全屋与享受'],
      ['inv', '背包与工作台'],
      ['extract', '搜打撤外勤'],
      ['social', '门外与业主群'],
      ['ability', '异能与档案']
    ];
    return `<div class="tabs">${defs.map(([k, lbl]) =>
      `<button class="tab-btn ${activeTab === k ? 'active' : ''}" data-tab="${k}">${lbl}</button>`
    ).join('')}</div>`;
  }

  function renderEventBox() {
    if (!S.currentEvent) return '';
    const ev = S.currentEvent;
    const choices = ev.choices.map((c, i) =>
      `<button class="choice-btn" data-choice="${i}"><b>${i + 1}. ${c.label}</b><small>${c.desc || ''}</small></button>`
    ).join('');
    return `
      <div class="event-box">
        <div class="row-wrap"><span class="badge warm">${ev.genre.toUpperCase()}</span>${ev.reqFlag ? '<span class="badge ok">后续连锁</span>' : ''}${ev.causeId ? '<span class="badge">成因专章</span>' : ''}<h2 style="margin:0;color:#ffb347">${ev.title}</h2></div>
        <div class="event-text">${ev.text || ev.desc || ""}</div>
        <div class="choice-list">${choices}</div>
      </div>`;
  }

  function renderEndingBox() {
    const e = S.ending;
    const meta = HC3.State.loadMeta();
    return `
      <div class="card warm ending-hero">
        <div class="row-wrap" style="justify-content:space-between;align-items:center">
          <h2 style="margin:0">结局达成：${e ? (e.title || e.name) : '轮回结束'}</h2>
          <div class="row-wrap">${e && e.tier ? `<span class="badge warm">${e.tier}</span>` : ''}<span class="badge ok">图鉴 ${meta.endings.length}/${HC3.ENDINGS.length}</span></div>
        </div>
        <p>${e ? e.desc : ''}</p>
        ${e && e.epilogue ? `<div class="bar-item" style="margin:10px 0;border-left:3px solid #ffb347;padding-left:10px;line-height:1.65"><b>终局尾声</b><div class="muted" style="margin-top:4px">${e.epilogue}</div></div>` : ''}
        <p class="muted">最终生存至 Day ${S.day} · 结算得分 ${S.score} · 反差峰值 ${S.psychStats.maxContrast}x · 打脸瞬间 ${S.psychStats.slapMoments} 次 · 连环陷阱 ${S.psychStats.trapCombos} 次 · 反杀宿敌 ${S.psychStats.rivalWins || 0} 次 · 连锁续集 ${S.psychStats.sequelHits || 0} 次 · 成因专章 ${S.psychStats.causeEventHits || 0} 次 · 热工坊 ${S.psychStats.thermalCrafts || 0} 次 · 拍卖成交 ${S.psychStats.auctionWins || 0} 次 · 宠物觉醒技 ${S.psychStats.petSkills || 0} 次</p>
        <div class="row-wrap" style="margin:6px 0 10px"><span class="badge warm">安逸连击 ${S.psychStats.hyggeStreak || 0} 天</span><span class="badge ok">真相进度 ${S.causeProgress || 0}%</span><span class="badge frost">图鉴总览 ${meta.endings.length}/${HC3.ENDINGS.length}</span></div>
        <div class="row-wrap"><button class="btn primary" id="btn-new-run">开启新轮回（保留回响点与图鉴）</button><button class="btn frost" id="btn-export-chronicle">导出本局编年史战报</button><button class="btn" id="btn-copy-chronicle">一键复制战报</button></div>
      </div>`;
  }

  function renderTempSparkline() {
    const hist = Array.isArray(S.tempHistory) && S.tempHistory.length ? S.tempHistory : [{ day: S.day, out: S.outTemp, room: S.roomTemp }];
    const W = 320, H = 56, pad = 6;
    const minT = Math.min(-60, ...hist.map(h => h.out));
    const maxT = Math.max(28, ...hist.map(h => h.room));
    const span = Math.max(1, maxT - minT);
    const sx = i => hist.length === 1 ? W / 2 : pad + (i / (hist.length - 1)) * (W - pad * 2);
    const sy = v => H - pad - ((v - minT) / span) * (H - pad * 2);
    const outPts = hist.map((h, i) => `${sx(i).toFixed(1)},${sy(h.out).toFixed(1)}`).join(' ');
    const roomPts = hist.map((h, i) => `${sx(i).toFixed(1)},${sy(h.room).toFixed(1)}`).join(' ');
    const diff = (S.roomTemp - S.outTemp).toFixed(1);
    return `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(15,24,42,0.55);border:1px solid rgba(96,197,255,0.2)">
      <div class="row-wrap" style="justify-content:space-between;font-size:0.78rem;margin-bottom:4px">
        <span><b>温差反差曲线</b>（近 ${hist.length} 日）</span>
        <span><span style="color:#ffb347">■ 室内 ${S.roomTemp}℃</span> · <span style="color:#60c5ff">■ 室外 ${S.outTemp}℃</span> · <b>反差 ${diff}℃</b></span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:56px;display:block">
        <polyline fill="none" stroke="#60c5ff" stroke-width="2" points="${outPts}" />
        <polyline fill="none" stroke="#ffb347" stroke-width="2.2" points="${roomPts}" />
      </svg>
    </div>`;
  }

  function renderHome() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    const bk = HC3.Engine.getBunkerStats(S);
    const prepPanel = S.phase === 'prep' ? `
      <div class="card warm">
        <h3>黄金筹备期（Day -7 至 Day 0）：变现与狂扫物资</h3>
        <div class="row-wrap" style="margin-bottom:8px">
          <button class="btn primary" id="btn-cashout">套现/清仓打野（消耗15精力）</button>
          <span class="muted">当前热度 Heat：${S.heat}/100（高于 35 易触发查访）</span>
        </div>
        <div class="grid-3">
          ${HC3.BULK_ORDERS.map(o => {
            const done = S.bulkBought.includes(o.id);
            const price = HC3.Engine.getPrice(S, o.cost);
            return `<div class="bar-item">
              <div><b>${o.name}</b> <span class="badge warm">¥${price.toLocaleString()}</span></div>
              <div class="muted">${o.desc}</div>
              <button class="btn" style="margin-top:6px" data-bulk="${o.id}" ${done ? 'disabled' : ''}>${done ? '已交付' : '整单定制'}</button>
            </div>`;
          }).join('')}
        </div>
      </div>` : '';

    return `
      ${S.gameOver ? renderEndingBox() : ''}
      ${renderEventBox()}
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:10px">
          <div>
            <b>生存核心仪表面板</b>
            <span class="badge">反差倍率 ${mult}x</span>
            ${S.pet ? `<span class="badge warm">宠物：${S.pet.name}${S.pet.awakened ? '（觉醒）' : ''}</span>` : ''}
          </div>
          <div class="row-wrap">
            ${['L1', 'L2', 'L3'].map(lv => `<button class="btn ${S.powerLvl === lv ? 'primary' : ''}" data-power="${lv}">电网 ${lv}</button>`).join('')}
            <button class="btn frost" id="btn-melt-snow">烧雪融水</button>
            <button class="btn frost" id="btn-cook-simple">煮热汤</button>
            <button class="btn primary" id="btn-next-day" ${S.gameOver || S.currentEvent || S.extract ? 'disabled' : ''}>推进至下一天（Day ${S.day + 1}）</button>
          </div>
        </div>
        <div class="bars">
          ${bar('生命 HP', S.hp, 100, '#5be49b')}
          ${bar('理智 SAN', S.san, 100, '#60c5ff')}
          ${bar('幸福 Hygge', S.hygge, 100, '#ffb347')}
          ${bar('体温', S.bodyTemp, 37.5, S.bodyTemp < 34.5 ? '#ff6b6b' : '#ffb347', '℃')}
          ${bar('饱食', S.food, 100, '#f5a623')}
          ${bar('水分', S.water, 100, '#4dabf7')}
          ${bar('一氧化碳 CO', S.co, 100, S.co > 45 ? '#ff6b6b' : '#93a7c4')}
          ${bar('真相破译', S.causeProgress, 100, '#5be49b', '%')}
        </div>
        <div class="muted" style="margin-top:8px">安全屋防御 ${bk.def} · 保温 ${bk.insul} · 隔音 ${bk.noiseCut}% · 门甲耐久 ${S.doorArmor}/${S.doorMaxArmor}</div>
        ${renderTempSparkline()}
      </div>
      ${prepPanel}
      <div class="card">
        <h3>实时事件日志</h3>
        <div class="log-box">${S.log.slice(0, 18).map(l => `<div class="log-entry ${l.kind}">[D${l.day}] ${l.text}</div>`).join('')}</div>
      </div>`;
  }

  function renderBunker() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    const luxDone = S.luxuryDoneToday.length;
    const luxTotal = HC3.LUXURY_ACTS.length;
    const hasOil = S.trapsInstalled.includes('oil_trip');
    const hasShock = S.trapsInstalled.includes('shock_handle');
    const comboReady = hasOil && hasShock;
    return `
      <div class="bunker-status-strip">
        <span class="badge warm">今日享受进度：${luxDone}/${luxTotal}</span>
        <span class="badge ok">当前温差反差：${mult}x</span>
        <span class="badge frost">总防御：${HC3.Engine.getBunkerStats(S).def} · 总保温：${HC3.Engine.getBunkerStats(S).insul}</span>
        <span class="badge ${comboReady ? 'warm' : ''}">${comboReady ? '连环防卫陷阱：已就绪' : `门外陷阱：已布置 ${S.trapsInstalled.length} 项`}</span>
      </div>
      <div class="grid-2">
        <div class="card frost">
          <h3>钢铁安全屋 5 线升级（T0 至 T3）</h3>
          ${Object.entries(HC3.BUNKER_LINES).map(([k, line]) => {
            const cur = S.bunker[k] || 0;
            const curLv = line.levels[cur];
            const next = line.levels[cur + 1];
            return `<div class="bar-item" style="margin-bottom:8px">
              <div class="row-wrap" style="justify-content:space-between">
                <b>${line.name} · T${cur} ${curLv.name}</b>
                ${next ? `<button class="btn primary" data-upgrade="${k}">升级 T${cur + 1}（¥${next.cost.toLocaleString()}）</button>` : '<span class="badge ok">已满级</span>'}
              </div>
              <div class="tier-bar"><div class="tier-bar-fill" style="width:${Math.round((cur / (line.levels.length - 1)) * 100)}%"></div></div>
              <div class="muted">${next ? `下一阶：${next.name} - ${next.desc}` : curLv.desc}</div>
            </div>`;
          }).join('')}
        </div>
        <div>
          <div class="card warm">
            <h3>门内天堂：享受级生活活动（当前反差 ${mult}x）</h3>
            <div class="grid-2">
              ${HC3.LUXURY_ACTS.map(a => {
                const done = S.luxuryDoneToday.includes(a.id);
                return `<div class="bar-item">
                  <b>${a.name}</b>
                  <div class="muted">${a.text || a.desc || ''}</div>
                  <div class="muted">电 -${a.power || 4}% · SAN +${Math.round(a.san * mult)} · 幸福 +${Math.round(a.hygge * mult)}</div>
                  <button class="btn primary" style="margin-top:6px" data-lux="${a.id}" ${done ? 'disabled' : ''}>${done ? '今日已完成' : '享受此刻'}</button>
                </div>`;
              }).join('')}
            </div>
          </div>
          <div class="card">
            <h3>门外防卫陷阱与连招</h3>
            <div class="row-wrap">
              ${HC3.TRAPS.map(t => {
                const has = S.trapsInstalled.includes(t.id);
                return `<button class="btn ${has ? 'frost' : ''}" data-trap="${t.id}" ${has ? 'disabled' : ''}>${t.name}${has ? '（已布置）' : ` ¥${t.cost}`}</button>`;
              }).join('')}
            </div>
            <div class="muted" style="margin-top:6px">提示：同时布置【地板浇油绊线】+【门把高压放电】可触发强力连环反杀！</div>
          </div>
        </div>
      </div>`;
  }

  
  function renderVisualGrid(grid) {
    const mapByUid = {};
    for (const it of grid.items) mapByUid[it.uid] = it;
    const tm = HC3.Grid.getThermalMap ? HC3.Grid.getThermalMap(grid) : { warmedUids: new Set(), coldRiskUids: new Set() };
    let cells = '';
    for (let y = 0; y < grid.rows; y++) {
      for (let x = 0; x < grid.cols; x++) {
        const uid = grid.cells[y][x];
        const it = uid ? mapByUid[uid] : null;
        const def = it ? HC3.ITEMS[it.id] : null;
        const warm = def && (def.tags.includes('warm') || def.tags.includes('heater'));
        const isWarmed = it && tm.warmedUids.has(it.uid);
        const isCold = it && tm.coldRiskUids.has(it.uid);
        const cls = it ? (warm ? 'inv-cell warm' : isWarmed ? 'inv-cell shielded' : isCold ? 'inv-cell coldrisk' : 'inv-cell filled') : 'inv-cell';
        const icon = def && it.x === x && it.y === y ? def.icon : '';
        const status = isWarmed ? '(热源护体)' : isCold ? '(怕冻!)' : it && it.frozen ? '(结冰)' : '';
        const title = def ? def.name + status : '空格';
        const bg = warm ? 'background:rgba(255,179,71,0.28);border-style:solid;border-color:#ffb347;'
          : isWarmed ? 'background:rgba(91,228,155,0.20);border-style:solid;border-color:#5be49b;'
          : isCold ? 'background:rgba(255,107,107,0.20);border-style:solid;border-color:#ff6b6b;'
          : 'background:rgba(96,197,255,0.2);border-style:solid;border-color:#60c5ff;';
        const tapInfo = def ? `${def.icon} ${def.name} (${def.w}×${def.h})${status}` : "空格子（可存放物资）";
        cells += `<div class="${cls}" title="${title}" data-cell-info="${tapInfo.replace(/"/g, '&quot;')}" style="display:flex;align-items:center;justify-content:center;font-size:1.1rem;cursor:pointer;${it ? bg : ''}">${icon}</div>`;
      }
    }
    return `<div class="inv-grid" style="grid-template-columns:repeat(${grid.cols},44px);margin-bottom:8px">${cells}</div>`;
  }

  function renderInv() {
    const renderItems = (grid, gName) => grid.items.length
      ? grid.items.map(it => {
          const def = HC3.ITEMS[it.id];
          if (!def) return '';
          const cls = def.tags.includes('warm') ? 'warm' : it.frozen ? 'frozen' : '';
          return `<span class="inv-item-chip ${cls}" title="${def.desc}">
            ${def.icon} <b>${def.name}</b> <small class="muted">${def.w}×${def.h}</small>
            <button class="btn" style="padding:2px 6px;font-size:0.74rem" data-rot="${gName}:${it.uid}" title="旋转">↻</button><button class="btn" style="padding:2px 6px;font-size:0.74rem" data-use="${gName}:${it.uid}">用</button>
          </span>`;
        }).join('')
      : '<span class="muted">空空如也</span>';

    const shop = S.phase === 'prep' ? `
      <div class="card warm">
        <h3>零售应急商店（筹备期无限扫货）</h3>
        <div class="row-wrap">
          ${HC3.SHOP_STOCK.map(entry => {
            const id = typeof entry === 'string' ? entry : entry.id;
            const def = HC3.ITEMS[id];
            if (!def) return '';
            const p = HC3.Engine.getPrice(S, def.value);
            return `<button class="btn" data-buy="${id}">${def.icon} ${def.name} ¥${p}</button>`;
          }).join('')}
        </div>
      </div>` : '';

    return `
      ${shop}
      <div class="grid-2">
        <div class="card">
          <div class="row-wrap" style="justify-content:space-between">
            <h3>随身背包（6×5 · 负重 ${HC3.Grid.getWeight(S.bag).toFixed(1)}kg）</h3>
            <button class="btn frost" id="btn-autopack">智能保温整理</button>
          </div>
          ${renderVisualGrid(S.bag)}<div>${renderItems(S.bag, 'bag')}</div>
          <h3 style="margin-top:12px">安全屋仓库（10×6）</h3>
          <div>${renderItems(S.stash, 'stash')}</div>
        </div>
        <div class="card">
          <h3>工作台制作 / 拆解 / 融雪</h3>
          <div class="choice-list">
            ${HC3.RECIPES.map(r => {
              const needMap = r.need || r.in || {};
              const ready = Object.entries(needMap).every(([id, qty]) => HC3.Grid.countItem(S, id) >= qty);
              return `<div class="bar-item">
                <div class="row-wrap" style="justify-content:space-between">
                  <b>${r.name} ${ready ? '<span class="badge ok">材料齐备</span>' : ''}</b>
                  <button class="btn ${ready ? 'primary' : ''}" data-craft="${r.id}">执行（-${r.energy || 10}精力）</button>
                </div>
                <div class="muted">${r.desc}</div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderExtract() {
    const veh = HC3.VEHICLES[S.vehicleTier] || HC3.VEHICLES[0];
    const nextVeh = HC3.VEHICLES[S.vehicleTier + 1];
    if (S.extract) {
      const ex = S.extract;
      return `
        <div class="card frost">
          <div class="row-wrap" style="justify-content:space-between">
            <h2>搜打撤进行中：${ex.mapName} · ${HC3.Extract.layerName(ex.layer)}</h2>
            <span class="pill ${ex.alert > 70 ? 'bad' : 'warm'}">警觉 ${ex.alert}/100</span>
          </div>
          <p class="muted">步数 ${ex.steps}/${ex.maxSteps} · 本次已搜刮 ${ex.looted.length} 件 · 天气：${ex.weather}</p>
          ${ex.encounter ? `
            <div class="event-box">
              <h3>遭遇战：${ex.encounter.name}（残血 ${ex.encounter.curHp}/${ex.encounter.maxHp}）</h3>
              <p class="muted">${ex.encounter.desc}</p>
              <div class="row-wrap">
                <button class="btn primary" data-enc="fight">硬刚反击</button>
                <button class="btn frost" data-enc="smoke">烟雾弹脱战</button>
                <button class="btn" data-enc="flee">掩体撤退</button>
              </div>
            </div>` : `
            <div class="row-wrap" style="margin-bottom:10px">
              <button class="btn primary" id="btn-ex-step">继续搜刮</button>
              ${ex.layer < 3 ? `<button class="btn frost" id="btn-ex-deep">深入下一层</button>` : ''}
            </div>
            <div class="muted" style="margin-bottom:6px">选择撤离闸门：</div>
            <div class="row-wrap">
              ${HC3.Extract.GATES.map(g => `<button class="btn" data-gate="${g.id}">${g.name}${g.cost ? `（需${HC3.ITEMS[g.cost].name}）` : ''}</button>`).join('')}
            </div>`}
          <div class="log-box" style="margin-top:12px">${ex.log.slice(0, 12).map(t => `<div class="log-entry">${t}</div>`).join('')}</div>
        </div>`;
    }

    return `
      <div class="card warm">
        <div class="row-wrap" style="justify-content:space-between">
          <div><b>当前雪地载具：${veh.name}</b> <span class="muted">容量 ${veh.bagCols || 5}×${veh.bagRows || 4} 格 · 保温+${veh.tempBonus || 0}℃</span></div>
          ${nextVeh ? `<button class="btn primary" id="btn-veh-up">升级至 ${nextVeh.name}（¥${nextVeh.cost.toLocaleString()}）</button>` : '<span class="badge warm">终极房车</span>'}
        </div>
      </div>
      <div class="grid-3">
        ${HC3.EXTRACT_MAPS.map(m => `<div class="card frost">
          <h3>${m.name}</h3>
          <p class="muted">${m.desc}</p>
          <p class="muted">风险等级：${'⚠️'.repeat(m.stars || 2)}${S.corpseDrop && S.corpseDrop.mapId === m.id ? ' <b style="color:#ffb347">（有遗落包裹可找回！）</b>' : ''}</p>
          <button class="btn primary" data-enter="${m.id}">出发搜刮（-18精力）</button>
        </div>`).join('')}
      </div>`;
  }

  function renderSocial() {
    return `
      <div class="grid-2">
        <div class="card">
          <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px">
            <h3>业主群剧场 · ${{prep:"筹备期",early:"初寒期",mid:"崩解期",deep:"深寒期",extreme:"终局期"}[S.phase]||S.phase}（仇恨 ${S.neighborHate}/100）</h3>
            <span class="badge">${S.molePurged ? '内鬼已清洗' : `内鬼线索 ${S.moleClue}/4`}</span>
          </div>
          <div class="bunker-status-strip" style="margin-bottom:8px">
            <span class="badge frost">动态总数：${S.chatLog.length} 条</span>
            <span class="badge ${S.neighborHate >= 65 ? 'danger' : S.neighborHate >= 35 ? 'warm' : 'ok'}">${S.neighborHate >= 65 ? '楼内敌意：高危' : S.neighborHate >= 35 ? '楼内敌意：警惕' : '楼内敌意：平稳'}</span>
            ${S.auctionUnlocked ? `<span class="badge warm">黑市拍品：已购 ${S.auctionBought.length}/${HC3.AUCTION_LOTS.length}</span>` : ''}
          </div>
          <div class="row-wrap" style="margin-bottom:10px">
            <button class="btn frost" data-group="lurk">潜水哭穷（降仇恨）</button>
            <button class="btn primary" data-group="flex">发火锅/热食图破防全楼</button>
            <button class="btn" data-group="bribe">塞烟/饼干套内鬼线索</button>
            <button class="btn frost" data-group="rumor_bust">辟谣反钓（-10精力）</button>
            <button class="btn" data-group="flash_trade">快闪换物</button>
            <button class="btn" data-group="refresh">刷动态</button>
            ${S.moleClue >= 3 && !S.molePurged ? '<button class="btn danger" id="btn-purge-mole">反向收网清洗内鬼！</button>' : ''}
          </div>
          <div class="chat-box">${S.chatLog.length ? S.chatLog.slice(0, 14).map((c, idx) => `<div class="chat-msg" style="${idx === 0 ? 'border-left:3px solid #ffb347;padding-left:8px;background:rgba(255,179,71,0.08);' : ''}"><b>${c.who}</b>${c.msg}</div>`).join('') : '<div class="muted">群里暂时寂静，点击刷新看看邻居们在说什么。</div>'}</div>
        </div>
        <div class="card warm">
          <h3>地下蒙面黑市拍卖行</h3>
          ${S.auctionUnlocked ? `
            <div class="codex-grid">${HC3.AUCTION_LOTS.map(l => {
              const bought = S.auctionBought.includes(l.id);
              const price = l.basePrice || l.price || 1000;
              return `<div class="codex-card ${bought ? 'unlocked' : ''}">
                <div class="row-wrap" style="justify-content:space-between"><b>${l.name}</b><span class="badge ${bought ? 'warm' : 'frost'}">${bought ? '已成交' : `起拍 ¥${price.toLocaleString()}`}</span></div>
                <div class="muted" style="margin:4px 0 6px">${l.desc}</div>
                <button class="btn primary" data-lot="${l.id}" ${bought ? 'disabled' : ''}>${bought ? '已拍下' : `立即竞拍 ¥${price.toLocaleString()}`}</button>
              </div>`;
            }).join('')}</div>` : '<p class="muted">尚未收到地下防空洞拍卖会密函，在深寒阶段触发相关事件后自动解锁！</p>'}
        </div>
      </div>`;
  }

  function renderAbility() {
    const meta = HC3.State.loadMeta();
    const origin = HC3.ORIGINS.find(o => o.id === S.originId);
    const cause = HC3.CAUSES.find(c => c.id === S.causeId);
    const allEvs = HC3.EVENTS || [];
    const codexTotal = HC3.ENDINGS.length + HC3.CAUSES.length + (HC3.ACHIEVEMENTS || []).length;
    const codexDone = meta.endings.length + meta.codexCauses.length + (meta.achievements || []).length;
    const codexPct = codexTotal ? Math.round((codexDone / codexTotal) * 100) : 0;
    const phaseLabels = [['prep', '筹备'], ['early', '初寒'], ['mid', '中寒'], ['deep', '深寒'], ['extreme', '极寒']];
    const phaseCounts = {};
    allEvs.forEach(ev => { phaseCounts[ev.phase] = (phaseCounts[ev.phase] || 0) + 1; });
    const phaseDistHtml = phaseLabels.map(([k, label]) => `<span class="badge">${label} ${phaseCounts[k] || 0}</span>`).join('');
    return `
      <div class="grid-2">
        <div class="card">
          <h3>命格与异能觉醒（体载 ${S.bodyLoad}/100 · 畸变度 ${S.mutation}%）</h3>
          <div class="tier-bar" style="margin:4px 0 8px"><div class="mut-bar-fill" style="width:${Math.min(100, Math.max(0, S.mutation || 0))}%"></div></div>
          ${S.mutation >= 65 ? '<div class="mut-warn">⚠️ 高畸变警示：你已逼近【永夜新神】进化阈值，理智将承受额外低语压迫！</div>' : ''}
          <div class="row-wrap" style="margin:6px 0">${Object.entries(S.axes || {}).map(([ax, val]) => `<span class="badge ${val >= 2 ? 'warm' : ''}">${ax}:${val}</span>`).join('')}</div>
          <div class="muted" style="margin-bottom:6px">已触发因果连锁旗标：<b>${Object.keys(S.flags || {}).length}</b> 项</div>
          <p class="muted">开局命格：<b>${origin ? origin.name : ''}</b> · 联动羁绊：${S.activeSynergies.length ? S.activeSynergies.join('、') : '暂未激活'}</p>
          ${S.abilities.length ? S.abilities.map(a => {
            const def = HC3.START_ABILITIES[a.id] || HC3.MID_ABILITIES[a.id];
            if (!def) return '';
            const branches = (def.branches || []).map(b =>
              `<button class="btn" data-evolve="${a.id}:${b.id}:0">纯净晋升·${b.name}</button>`
            ).join('');
            return `<div class="bar-item" style="margin-bottom:8px">
              <b>${def.name} · T${a.lv} ${a.distorted ? '<span class="badge danger">畸变</span>' : ''}</b>
              <div class="muted">${def.desc}</div>
              <div class="row-wrap" style="margin-top:6px">
                ${a.lv < 3 ? `${branches}<button class="btn danger" data-evolve="${a.id}:none:1">风险畸变晋升（+22%畸变）</button>` : '<span class="badge warm">已臻顶阶</span>'}
              </div>
            </div>`;
          }).join('') : '<p class="muted">纯凡人硬核命格，无初始异能，但享有 2.5x 结算倍率！</p>'}
        </div>
        <div class="card frost">
          <h3>寒潮真相与跨周目档案</h3>
          <p>当前真相破译：<b>${S.causeProgress}%</b>${S.causeRevealed ? `（已揭晓：${cause.name}）` : '（继续搜集线索碎片解锁）'}</p>
          <p class="muted">历史轮回：${meta.runs} 次 · 回响点：${meta.echoPoints} · 剧情库：${allEvs.length} 篇${allEvs.length >= 700 ? ' <span class="badge milestone">七百史诗</span>' : allEvs.length >= 600 ? ' <span class="badge milestone">六百典藏</span>' : allEvs.length >= 500 ? ' <span class="badge milestone">五百传奇</span>' : ''} · 图鉴总完成度：${codexPct}%${meta.endings.length >= 6 ? ' <span class="badge warm">极寒全知者</span>' : meta.endings.length >= 3 ? ' <span class="badge ok">破冰先驱</span>' : ''}</p>
          <div class="tier-bar" style="margin:4px 0 6px"><div class="codex-bar-fill" style="width:${Math.min(100, Math.max(0, codexPct))}%"></div></div>
          <div class="phase-dist-strip">${phaseDistHtml}</div>
          <div class="grid-3" style="margin:8px 0">
            <div class="bar-item"><div class="muted">历史最佳天数</div><b>Day ${meta.bestDay || -7}</b></div>
            <div class="bar-item"><div class="muted">历史最大温差</div><b>${meta.bestContrast || 0}℃</b></div>
            <div class="bar-item"><div class="muted">已获勋章</div><b>${(meta.achievements || []).length}/${(HC3.ACHIEVEMENTS || []).length}</b></div>
          </div>
          <div class="choice-list" style="margin-top:8px">
            ${Object.entries(S.factions).map(([k, v]) => {
              const f = HC3.FACTIONS.find(x => x.id === k);
              return `<div class="bar-item row-wrap" style="justify-content:space-between"><b>${f ? f.name : k}</b><span class="badge">${v}</span></div>`;
            }).join('')}
          </div>
          <div class="row-wrap" style="margin-top:12px">
            <button class="btn frost" id="btn-rename-bunker">安全屋命名</button>${S.pet ? '<button class="btn" id="btn-rename-pet">宠物改名</button>' : ''}<button class="btn danger" id="btn-reset-run">重开一局</button>
          </div>
          <div class="codex-filter-bar">
            <button class="filter-pill ${codexFilter === 'all' ? 'active' : ''}" data-codex-filter="all">全部图鉴 (${codexTotal})</button>
            <button class="filter-pill ${codexFilter === 'unlocked' ? 'active' : ''}" data-codex-filter="unlocked">已解锁 (${codexDone})</button>
            <button class="filter-pill ${codexFilter === 'locked' ? 'active' : ''}" data-codex-filter="locked">未解锁 (${Math.max(0, codexTotal - codexDone)})</button>
          </div>
          <h3 style="margin-top:10px">结局图鉴（${meta.endings.length}/${HC3.ENDINGS.length}）</h3>
          <div class="codex-grid">${HC3.ENDINGS.filter(e => codexFilter === 'all' || (codexFilter === 'unlocked' ? meta.endings.includes(e.id) : !meta.endings.includes(e.id))).map(e => {
            const ok = meta.endings.includes(e.id);
            if (!ok) {
              return `<div class="codex-card"><div class="row-wrap" style="justify-content:space-between"><b>???</b><span class="badge">${e.tier}</span></div><div class="muted" style="margin-top:4px">达成该结局后解锁尾声典藏文案。</div></div>`;
            }
            return `<div class="codex-card unlocked"><div class="row-wrap" style="justify-content:space-between"><b>${e.title}</b><span class="badge warm">${e.tier}</span></div><div class="muted" style="margin-top:4px">${e.desc}</div>${e.epilogue ? `<div class="codex-epilogue">${e.epilogue}</div>` : ''}</div>`;
          }).join('') || '<div class="muted">当前筛选下暂无结局条目。</div>'}</div>
          <h3 style="margin-top:12px">隐藏成因图鉴（${meta.codexCauses.length}/${HC3.CAUSES.length}）</h3>
          <div class="codex-grid">${HC3.CAUSES.filter(c => codexFilter === 'all' || (codexFilter === 'unlocked' ? meta.codexCauses.includes(c.id) : !meta.codexCauses.includes(c.id))).map(c => {
            const ok = meta.codexCauses.includes(c.id);
            if (!ok) {
              return `<div class="codex-card"><b>未破译</b><div class="muted" style="margin-top:4px">继续搜集真相线索解锁寒潮成因档案。</div></div>`;
            }
            return `<div class="codex-card cause-unlocked"><div class="row-wrap" style="justify-content:space-between"><b>${c.name}</b><span class="badge ok">斜率 ${c.tempSlope}</span></div><div class="muted" style="margin-top:4px">${c.desc}</div></div>`;
          }).join('') || '<div class="muted">当前筛选下暂无成因档案。</div>'}</div>
          <h3 style="margin-top:12px">成就勋章墙（${(meta.achievements || []).length}/${(HC3.ACHIEVEMENTS || []).length} · ${Math.round(((meta.achievements || []).length / Math.max(1, (HC3.ACHIEVEMENTS || []).length)) * 100)}%）</h3>
          <div class="tier-bar" style="margin:4px 0 8px"><div class="ach-bar-fill" style="width:${Math.min(100, Math.round(((meta.achievements || []).length / Math.max(1, (HC3.ACHIEVEMENTS || []).length)) * 100))}%"></div></div>
          <div class="codex-grid">${(HC3.ACHIEVEMENTS || []).filter(a => codexFilter === 'all' || (codexFilter === 'unlocked' ? (meta.achievements || []).includes(a.id) : !(meta.achievements || []).includes(a.id))).map(a => {
            const ok = (meta.achievements || []).includes(a.id);
            return `<div class="codex-card ${ok ? 'unlocked' : ''}"><div class="row-wrap" style="justify-content:space-between"><b>${ok ? '🏅 ' : '🔒 '}${a.name}</b><span class="badge ${ok ? 'warm' : ''}">${ok ? '已解锁' : '未达成'}</span></div><div class="muted" style="margin-top:4px">${a.desc}</div></div>`;
          }).join('') || '<div class="muted">当前筛选下暂无成就条目。</div>'}</div>
          <h3 style="margin-top:14px">跨周目回响点商城（永久继承 · 当前 ${meta.echoPoints} 点）</h3>
          <div class="codex-grid">
            ${HC3.LEGACY_PERKS.map(p => {
              const own = meta.perks.includes(p.id);
              return `<div class="codex-card ${own ? 'unlocked' : ''}"><div class="row-wrap" style="justify-content:space-between"><b>${p.name}</b><span class="badge ${own ? 'warm' : 'frost'}">${own ? '已拥有' : p.cost + ' 点'}</span></div><div class="muted" style="margin:4px 0 6px">${p.desc}</div><button class="btn primary" data-perk="${p.id}" ${own ? 'disabled' : ''}>${own ? '已解锁' : '兑换继承'}</button></div>`;
            }).join('')}
          </div>
          <div style="display:none">
          </div>
        </div>
      </div>`;
  }

  function vnIcon(name) {
    const icons = {
      cal: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      thermo: '<svg width="18" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
      bolt: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
      coin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 10h6M9 14h6M12 7v10"/></svg>',
      soundOn: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
      soundOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
      log: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
      bunker: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>',
      inv: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
      extract: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
      social: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
      ability: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    };
    return icons[name] || '';
  }

  function renderVnHudLeft() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    const dayStr = S.day < 0 ? `D${S.day}` : `D${S.day}`;
    const hpPct = Math.max(0, Math.min(100, S.hp));
    const sanPct = Math.max(0, Math.min(100, S.san));
    return `
      <aside class="vn-hud-left">
        <div class="vn-brand">
          <div class="vn-brand-title">寒潮末日模拟器</div>
          <div class="vn-brand-sub">Frost Apocalypse Simulator</div>
        </div>
        <div class="vn-day-pill" title="当前天数 / 阶段">${vnIcon('cal')} <span>${dayStr}</span></div>
        <div class="vn-thermo-card ${mult >= 2.0 ? 'peak' : ''}" title="室外 vs 室内温差（反差倍率 ${mult}x）">
          <div class="vn-thermo-col cold">
            <span style="color:#7cd4ff">${vnIcon('thermo')}</span>
            <span class="temp-val">${S.outTemp}℃</span>
          </div>
          <div class="vn-thermo-sep"></div>
          <div class="vn-thermo-col warm">
            <span style="color:#ffb961">${vnIcon('thermo')}</span>
            <span class="temp-val">${S.roomTemp >= 0 ? '+' : ''}${S.roomTemp}℃</span>
          </div>
        </div>
        <div class="vn-vitals-card">
          <div class="vn-vital-row" title="生命值 HP ${S.hp}/100">
            <span class="v-lbl">HP</span>
            <div class="vn-vital-track"><div class="vn-vital-fill hp ${S.hp < 35 ? 'low' : ''}" style="width:${hpPct}%"></div></div>
          </div>
          <div class="vn-vital-row" title="理智值 SAN ${S.san}/100">
            <span class="v-lbl">SAN</span>
            <div class="vn-vital-track"><div class="vn-vital-fill san ${S.san < 35 ? 'low' : ''}" style="width:${sanPct}%"></div></div>
          </div>
        </div>
        <div class="vn-res-pill">
          <span class="vn-res-item" style="color:#ffd479" title="电量 ${S.battery}%">${vnIcon('bolt')} ${S.battery}%</span>
          <span class="vn-res-item" style="color:#f5c56b" title="现金">¥${S.cash.toLocaleString()}</span>
        </div>
      </aside>`;
  }

  function renderVnUtilsTop() {
    const audioOn = HC3.Audio && HC3.Audio.isEnabled();
    return `
      <div class="vn-utils-top">
        <button class="vn-circle-btn" id="btn-audio-toggle" title="${audioOn ? '关闭风雪音效' : '开启风雪音效'}">${vnIcon(audioOn ? 'soundOn' : 'soundOff')}</button>
        <button class="vn-circle-btn" data-drawer="history" title="查看事件历史记录">${vnIcon('log')}</button>
      </div>`;
  }

  function renderVnRail() {
    const items = [
      ['bunker', 'bunker', '避难所', false],
      ['inv', 'inv', '背包', false],
      ['extract', 'extract', '地图', Boolean(S.extract)],
      ['social', 'social', '通讯', S.phase !== 'prep'],
      ['ability', 'ability', '图鉴', false]
    ];
    return `
      <nav class="vn-rail" aria-label="快捷功能侧边栏">
        ${items.map(([key, icon, label, dot]) => `
          <button class="vn-rail-btn ${activeDrawer === key ? 'active' : ''}" data-drawer="${key}" title="${label}">
            ${dot ? '<span class="vn-rail-dot"></span>' : ''}
            ${vnIcon(icon)}
            <span>${label}</span>
          </button>`).join('')}
      </nav>`;
  }

  function renderVnDialogue() {
    if (S.gameOver) {
      return `<div class="vn-dialogue-wrap"><div class="vn-dialogue">${renderEndingBox()}</div></div>`;
    }
    const mult = HC3.Engine.getContrastMultiplier(S);
    const phaseMap = { prep: '筹备黄金期', early: '初寒降临', mid: '秩序崩解', deep: '深寒长夜', extreme: '极寒终局' };
    const phaseName = phaseMap[S.phase] || S.phase;
    const genreMap = { cozy: '温暖时刻', mystery: '悬疑线索', prep: '筹备行动', suspense: '暗流危机', combat: '突袭冲突', anomaly: '异常觉醒', social: '邻里风波' };

    if (S.currentEvent) {
      const ev = S.currentEvent;
      const gLabel = genreMap[ev.genre] || '遭遇事件';
      const choices = ev.choices.map((c, i) =>
        `<button class="vn-choice-btn" data-choice="${i}"><b>${c.label}</b>${c.desc ? `<small>${c.desc}</small>` : ''}</button>`
      ).join('');
      return `
        <div class="vn-dialogue-wrap">
          <div class="vn-dialogue">
            <div class="vn-dlg-meta">
              <span class="vn-tag">${gLabel}</span>
              ${ev.reqFlag ? '<span class="vn-tag ok">连锁后续</span>' : ''}
              ${ev.causeId ? '<span class="vn-tag frost">成因专章</span>' : ''}
              <span class="vn-meta-sub">${phaseName} · 反差 ${mult}x</span>
            </div>
            <h2 class="vn-dlg-title">${ev.title}</h2>
            <div class="vn-dlg-text">${ev.text || ev.desc || ''}</div>
            <div class="vn-choices">${choices}</div>
          </div>
        </div>`;
    }

    const latestLog = S.log && S.log.length ? S.log[0].text : '窗外风雪正紧，屋内灯火温暖如初。';
    const prepBtn = S.phase === 'prep'
      ? `<button class="btn warm" data-drawer="prep">筹备整单 / 套现</button>`
      : '';
    return `
      <div class="vn-dialogue-wrap">
        <div class="vn-dialogue">
          <div class="vn-dlg-meta">
            <span class="vn-tag frost">${phaseName}</span>
            <span class="vn-meta-sub">${S.bunkerName || '1802 温暖堡垒'} · 反差 ${mult}x · 精力 ${S.energy}</span>
          </div>
          <h2 class="vn-dlg-title">Day ${S.day} · 静谧时刻</h2>
          <div class="vn-dlg-text">${latestLog}</div>
          <div class="vn-idle-actions">
            <button class="btn primary" id="btn-next-day" ${S.extract ? 'disabled' : ''}>推进至下一天（Day ${S.day + 1}）</button>
            ${prepBtn}
            <button class="btn frost" data-drawer="bunker">安全屋整顿</button>
            <button class="btn" data-drawer="history">查看历史</button>
          </div>
        </div>
      </div>`;
  }

  function renderPrepDrawerContent() {
    return `
      <div class="card warm">
        <h3>黄金筹备期（Day -7 至 Day 0）：变现与狂扫物资</h3>
        <div class="row-wrap" style="margin-bottom:8px">
          <button class="btn primary" id="btn-cashout">套现/清仓打野（消耗15精力）</button>
          <span class="muted">当前热度 Heat：${S.heat}/100（高于 35 易触发查访）</span>
        </div>
        <div class="grid-3">
          ${HC3.BULK_ORDERS.map(o => {
            const done = S.bulkBought.includes(o.id);
            const price = HC3.Engine.getPrice(S, o.cost);
            return `<div class="bar-item">
              <div><b>${o.name}</b> <span class="badge warm">¥${price.toLocaleString()}</span></div>
              <div class="muted">${o.desc}</div>
              <button class="btn" style="margin-top:6px" data-bulk="${o.id}" ${done ? 'disabled' : ''}>${done ? '已交付' : '整单定制'}</button>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderHistoryDrawerContent() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    return `
      <div class="card" style="margin-bottom:12px">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px">
          <b>核心生存指标</b>
          <span class="badge warm">反差 ${mult}x</span>
        </div>
        <div class="bars">
          ${bar('生命 HP', S.hp, 100, '#5be49b')}
          ${bar('理智 SAN', S.san, 100, '#60c5ff')}
          ${bar('幸福 Hygge', S.hygge, 100, '#ffb347')}
          ${bar('体温', S.bodyTemp, 37.5, S.bodyTemp < 34.5 ? '#ff6b6b' : '#ffb347', '℃')}
          ${bar('饱食', S.food, 100, '#f5a623')}
          ${bar('水分', S.water, 100, '#4dabf7')}
          ${bar('一氧化碳 CO', S.co, 100, S.co > 45 ? '#ff6b6b' : '#93a7c4')}
          ${bar('真相破译', S.causeProgress, 100, '#5be49b', '%')}
        </div>
        ${renderTempSparkline()}
      </div>
      <div class="card">
        <h3>历史事件日志</h3>
        <div class="log-box" style="max-height:46vh">${S.log.slice(0, 30).map(l => `<div class="log-entry ${l.kind}">[D${l.day}] ${l.text}</div>`).join('')}</div>
      </div>`;
  }

  function renderVnDrawer() {
    if (!activeDrawer) return '';
    const titles = {
      bunker: '避难所 · 升级与暖屋生活',
      inv: '背包 · 商店与工作台',
      extract: '外勤 · 搜打撤地图',
      social: '通讯 · 业主群与黑市拍卖',
      ability: '图鉴 · 异能与跨周目档案',
      history: '历史记录与生存曲线',
      prep: '黄金筹备期 · 套现与整单'
    };
    let content = '';
    if (activeDrawer === 'bunker') content = renderBunker();
    else if (activeDrawer === 'inv') content = renderInv();
    else if (activeDrawer === 'extract') content = renderExtract();
    else if (activeDrawer === 'social') content = renderSocial();
    else if (activeDrawer === 'ability') content = renderAbility();
    else if (activeDrawer === 'history') content = renderHistoryDrawerContent();
    else if (activeDrawer === 'prep') content = renderPrepDrawerContent();

    return `
      <div class="vn-scrim" id="vn-scrim"></div>
      <aside class="vn-drawer" role="dialog" aria-label="${titles[activeDrawer] || '面板'}">
        <div class="vn-drawer-head">
          <h2>${titles[activeDrawer] || '面板'}</h2>
          <button class="vn-circle-btn" id="btn-close-drawer" title="关闭（Esc）">${vnIcon('close')}</button>
        </div>
        <div class="vn-drawer-body">${content}</div>
      </aside>`;
  }

  function pickVnBackground() {
    const CAUSE_CG = {
      weather_weapon: 'assets/cg_weather_weapon.jpg',
      meteor: 'assets/cg_meteor.jpg',
      amoc_stop: 'assets/cg_amoc_stop.jpg',
      super_volcano: 'assets/cg_super_volcano.jpg',
      deep_space: 'assets/cg_deep_space.jpg',
      solar_dim: 'assets/cg_solar_dim.jpg'
    };
    if (!activeDrawer && S.currentEvent && S.currentEvent.causeId && CAUSE_CG[S.currentEvent.causeId]) {
      return CAUSE_CG[S.currentEvent.causeId];
    }
    if (!activeDrawer && S.gameOver && S.causeId && CAUSE_CG[S.causeId]) {
      return CAUSE_CG[S.causeId];
    }
    if (activeDrawer === 'extract' || S.extract) return 'assets/bg_outdoor.jpg';
    if (activeDrawer === 'social') return 'assets/bg_market.jpg';
    if (activeDrawer === 'bunker' || activeDrawer === 'inv') return 'assets/bg_workshop.jpg';
    if (S.phase === 'prep') return 'assets/bg_prep.jpg';
    if (S.phase === 'extreme' || S.gameOver) return 'assets/bg_aurora.jpg';
    return 'assets/bg_shelter.jpg';
  }

  function pickVnSprite() {
    if (!S.currentEvent || activeDrawer) return '';
    const txt = (S.currentEvent.title || '') + ' ' + (S.currentEvent.text || '');
    if (/电台|老李|广播|信号|邻居|播报|短波/.test(txt)) {
      return '<div class="vn-sprite-wrap"><img class="vn-sprite" src="assets/char_radio_uncle.jpg" alt="电台老李"></div>';
    }
    if (/侦察|外勤|街道|破冰|雪原|巡逻|黑市|交易|女孩|姑娘/.test(txt)) {
      return '<div class="vn-sprite-wrap"><img class="vn-sprite" src="assets/char_scout_girl.jpg" alt="雪夜侦察员"></div>';
    }
    return '';
  }

  function updateAmbientGlow() {
    const glow = el('vn-glow');
    if (!glow || !S) return;
    const mult = HC3.Engine.getContrastMultiplier(S);
    glow.style.opacity = String(Math.max(0.22, Math.min(0.85, (mult - 1.0) * 0.45 + 0.25)));
    const bg = el('vn-bg');
    if (bg) bg.style.backgroundImage = `url("${pickVnBackground()}")`;
  }

  function render() {
    const app = el('app');
    if (!app || !S) return;
    app.innerHTML = `<div class="vn-stage">${renderVnHudLeft()}${renderVnUtilsTop()}${renderVnRail()}${pickVnSprite()}${renderVnDialogue()}${renderVnDrawer()}</div>`;
    updateAmbientGlow();
    bindEvents();
  }

  function buildChronicleText() {
    const e = S.ending;
    const cause = HC3.CAUSES.find(c => c.id === S.causeId);
    const lines = [
      '《寒潮末日模拟器》本局编年史战报',
      `据点名称：${S.bunkerName || '1802 温暖堡垒'}${S.pet ? ` · 宠物：${S.pet.name}` : ''}`,
      `结局：${e ? (e.title || e.name) : '进行中'}（Day ${S.day} · 得分 ${S.score}）`,
      `隐藏寒潮成因：${S.causeRevealed && cause ? cause.name : '未完全破译'}（进度 ${S.causeProgress}%）`,
      `反差倍率峰值：${S.psychStats.maxContrast}x · 反差爽点：${S.psychStats.contrastPeaks}`,
      `打脸瞬间：${S.psychStats.slapMoments} · 连环陷阱：${S.psychStats.trapCombos} · 反杀宿敌：${S.psychStats.rivalWins || 0}`,
      `搜打撤：成功 ${S.psychStats.extractWins} / 失败 ${S.psychStats.extractFails}`,
      `后续连锁命中：${S.psychStats.sequelHits || 0} · 成因专章：${S.psychStats.causeEventHits || 0} · 热工坊：${S.psychStats.thermalCrafts || 0} · 拍卖成交：${S.psychStats.auctionWins || 0} · 宠物觉醒技：${S.psychStats.petSkills || 0}`,
      `触发旗标数：${Object.keys(S.flags || {}).length}`,
      e && e.epilogue ? `终局尾声：${e.epilogue}` : ''
    ];
    return lines.filter(Boolean).join('\n');
  }

  function copyChronicle() {
    const txt = buildChronicleText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast('已复制编年史战报到剪贴板！')).catch(() => toast('复制受限，请改用导出按钮。'));
    } else {
      toast('当前浏览器不支持一键复制，请点击导出按钮。');
    }
  }

  function exportChronicle() {
    const e = S.ending;
    const cause = HC3.CAUSES.find(c => c.id === S.causeId);
    const lines = [
      '《寒潮末日模拟器》本局编年史战报',
      `据点名称：${S.bunkerName || '1802 温暖堡垒'}${S.pet ? ` · 宠物：${S.pet.name}` : ''}`,
      `结局：${e ? (e.title || e.name) : '进行中'}（Day ${S.day} · 得分 ${S.score}）`,
      `隐藏寒潮成因：${S.causeRevealed && cause ? cause.name : '未完全破译'}（进度 ${S.causeProgress}%）`,
      `反差倍率峰值：${S.psychStats.maxContrast}x · 反差爽点：${S.psychStats.contrastPeaks}`,
      `打脸瞬间：${S.psychStats.slapMoments} · 连环陷阱：${S.psychStats.trapCombos} · 反杀宿敌：${S.psychStats.rivalWins || 0}`,
      `搜打撤：成功 ${S.psychStats.extractWins} / 失败 ${S.psychStats.extractFails}`,
      `后续连锁命中：${S.psychStats.sequelHits || 0} · 成因专章：${S.psychStats.causeEventHits || 0} · 热工坊：${S.psychStats.thermalCrafts || 0} · 拍卖成交：${S.psychStats.auctionWins || 0} · 宠物觉醒技：${S.psychStats.petSkills || 0}`,
      `触发旗标数：${Object.keys(S.flags || {}).length}`,
      e && e.epilogue ? `终局尾声：${e.epilogue}` : ''
    ];
    const txt = lines.join('\n');
    try {
      const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `寒潮末日战报_D${S.day}.txt`;
      a.click();
      toast('已导出本局编年史战报！');
    } catch (err) {
      toast('战报已生成（浏览器限制自动下载）。');
    }
  }

  function bindEvents() {
    if (el('btn-audio-toggle')) el('btn-audio-toggle').onclick = () => { if (HC3.Audio) HC3.Audio.toggle(); render(); };
    if (el('btn-export-chronicle')) el('btn-export-chronicle').onclick = exportChronicle;
    if (el('btn-copy-chronicle')) el('btn-copy-chronicle').onclick = copyChronicle;
    document.querySelectorAll('[data-cell-info]').forEach(cell => cell.onclick = () => toast(cell.dataset.cellInfo));
    if (el('btn-rename-bunker')) el('btn-rename-bunker').onclick = () => {
      const n = window.prompt('给你的安全屋起个专属名字：', S.bunkerName || '1802 温暖堡垒');
      if (n && n.trim()) {
        S.bunkerName = n.trim().slice(0, 18);
        const m = HC3.State.loadMeta(); m.bunkerName = S.bunkerName; HC3.State.saveMeta(m);
        toast(`安全屋已更名为：${S.bunkerName}`);
        saveAndRender();
      }
    };
    if (el('btn-rename-pet')) el('btn-rename-pet').onclick = () => {
      if (!S.pet) return;
      const n = window.prompt('给你的毛孩子起个新名字：', S.pet.name || '雪獒');
      if (n && n.trim()) {
        S.pet.name = n.trim().slice(0, 12);
        const m = HC3.State.loadMeta(); m.petName = S.pet.name; HC3.State.saveMeta(m);
        toast(`宠物已更名为：${S.pet.name}`);
        saveAndRender();
      }
    };
    document.querySelectorAll('[data-tab]').forEach(btn => btn.onclick = () => { activeDrawer = btn.dataset.tab; render(); });
    document.querySelectorAll('[data-drawer]').forEach(btn => btn.onclick = () => {
      const target = btn.dataset.drawer;
      activeDrawer = activeDrawer === target ? null : target;
      render();
    });
    if (el('vn-scrim')) el('vn-scrim').onclick = () => { activeDrawer = null; render(); };
    if (el('btn-close-drawer')) el('btn-close-drawer').onclick = () => { activeDrawer = null; render(); };

    document.querySelectorAll('[data-choice]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.applyChoice(S, +btn.dataset.choice);
      if (!res.ok) toast(res.msg || '无法选择');
      saveAndRender();
    });
    document.querySelectorAll('[data-power]').forEach(btn => btn.onclick = () => { S.powerLvl = btn.dataset.power; saveAndRender(); });
    document.querySelectorAll('[data-buy]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.buyItem(S, btn.dataset.buy);
      toast(res.ok ? `购入 ${res.item.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-bulk]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.buyBulkOrder(S, btn.dataset.bulk);
      toast(res.ok ? `定制单 ${res.ord.name} 到货！` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-upgrade]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.upgradeBunker(S, btn.dataset.upgrade);
      toast(res.ok ? `升级成功：${res.next.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-trap]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.installTrap(S, btn.dataset.trap);
      toast(res.ok ? `已布置 ${res.trap.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-lux]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.doLuxury(S, btn.dataset.lux);
      toast(res.ok ? `反差爽感 ${res.mult}x！SAN+${res.sanGain}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-use]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.use.split(':');
      const res = HC3.Engine.useItem(S, g, +uid);
      toast(res.ok ? `已使用 ${res.def.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-craft]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.craftRecipe(S, btn.dataset.craft);
      toast(res.ok ? `完成：${res.rec.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-enter]').forEach(btn => btn.onclick = () => {
      const res = HC3.Extract.start(S, btn.dataset.enter);
      if (!res.ok) toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-enc]').forEach(btn => btn.onclick = () => {
      HC3.Extract.resolveEncounter(S, btn.dataset.enc);
      saveAndRender();
    });
    document.querySelectorAll('[data-gate]').forEach(btn => btn.onclick = () => {
      const res = HC3.Extract.attemptGate(S, btn.dataset.gate);
      toast(res.ok ? (res.success ? `撤离成功！带回 ${res.lootCount} 件物资` : res.msg) : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-group]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.groupAction(S, btn.dataset.group);
      if (!res.ok) toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-lot]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.buyAuction(S, btn.dataset.lot);
      toast(res.ok ? `拍下 ${res.lot.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-evolve]').forEach(btn => btn.onclick = () => {
      const [id, branch, dist] = btn.dataset.evolve.split(':');
      const res = HC3.Engine.evolveAbility(S, id, branch === 'none' ? null : branch, dist === '1');
      toast(res.ok ? '异能晋升完成！' : res.msg);
      saveAndRender();
    });

    const cashBtn = el('btn-cashout');
    if (cashBtn) cashBtn.onclick = () => {
      const res = HC3.Engine.cashOutAction(S);
      toast(res.ok ? `套现 +¥${res.gain.toLocaleString()}` : res.msg);
      saveAndRender();
    };
    const nextBtn = el('btn-next-day');
    if (nextBtn) nextBtn.onclick = () => {
      const res = HC3.Engine.nextDay(S); if (HC3.Audio) { if (S.gameOver) HC3.Audio.playEnding(); else if (S.hp < 35 || S.san < 35 || S.roomTemp < 8) HC3.Audio.playWarn(); else HC3.Audio.playClick(); }
      if (!res.ok) toast(res.msg);
      saveAndRender();
    };
    const packBtn = el('btn-autopack');
    if (packBtn) packBtn.onclick = () => {
      const r = HC3.Grid.smartPackWarm ? HC3.Grid.smartPackWarm(S, S.bag) : HC3.Grid.autoPack(S, S.bag);
      toast(`已整理 ${r.packed} 件物品`);
      saveAndRender();
    };
    const stepBtn = el('btn-ex-step');
    if (stepBtn) stepBtn.onclick = () => { HC3.Extract.stepExplore(S); saveAndRender(); };
    const deepBtn = el('btn-ex-deep');
    if (deepBtn) deepBtn.onclick = () => { HC3.Extract.goDeeper(S); saveAndRender(); };
    const vehBtn = el('btn-veh-up');
    if (vehBtn) vehBtn.onclick = () => {
      const res = HC3.Engine.upgradeVehicle(S);
      toast(res.ok ? `升级至 ${res.vehicle.name}` : res.msg);
      saveAndRender();
    };
    const purgeBtn = el('btn-purge-mole');
    if (purgeBtn) purgeBtn.onclick = () => {
      const res = HC3.Engine.purgeMole(S);
      toast(res.ok ? '内鬼已彻底清除！' : res.msg);
      saveAndRender();
    };
    const resetBtn = el('btn-reset-run') || el('btn-new-run');
    if (resetBtn) resetBtn.onclick = () => {
      S = HC3.State.createState();
      activeTab = 'home'; activeDrawer = null;
      saveAndRender();
      toast('新轮回已开启！');
    };
    document.querySelectorAll('[data-codex-filter]').forEach(btn => {
      btn.onclick = () => {
        codexFilter = btn.getAttribute('data-codex-filter') || 'all';
        render();
      };
    });
    const newBtn = el('btn-new-run');
    if (newBtn) newBtn.onclick = () => {
      S = HC3.State.createState();
      activeTab = 'home'; activeDrawer = null;
      saveAndRender();
    };
  }

  function initSnow() {
    const c = el('snow-bg');
    if (!c) return;
    const ctx = c.getContext('2d');
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const flakes = Array.from({ length: 65 }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: 1 + Math.random() * 2.4, vx: -0.4 + Math.random() * 0.8, vy: 0.7 + Math.random() * 1.4
    }));
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = 'rgba(220,240,255,0.72)';
      for (const f of flakes) {
        f.x += f.vx; f.y += f.vy;
        if (f.y > c.height) { f.y = -4; f.x = Math.random() * c.width; }
        if (f.x < 0) f.x = c.width;
        if (f.x > c.width) f.x = 0;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  function init() {
    S = HC3.State.loadState() || HC3.State.createState();
    initSnow();
    render();
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && activeDrawer) { activeDrawer = null; render(); return; }
      if (S.currentEvent && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = +e.key - 1;
        if (S.currentEvent.choices[idx]) {
          HC3.Engine.applyChoice(S, idx);
          saveAndRender();
        }
      }
    });
  }

  HC3.UI = { init, render };
  window.addEventListener('DOMContentLoaded', init);
})(window);
