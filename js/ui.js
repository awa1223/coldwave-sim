// 《寒潮末日模拟器 v32.8》视觉小说混搭视图控制器（A暖屋窗景+左下对话框 + B右侧五图标侧边栏）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  let S = null;
  let activeTab = 'home'; // legacy fallback
  let activeDrawer = null;
  let lastRenderedDrawer = null; // null | bunker | inv | extract | social | ability | history | prep
  let codexFilter = 'all'; // all | unlocked | locked
  let phoneApp = 'home'; // home | wechat | news | weather | market | radio | notes | recents
  let phoneWechatTab = 'chat'; // chat | contacts
  let phoneRecentApps = ['wechat', 'news'];
  let lastPhoneApp = 'home';
  let introMode = 'title'; // 'title' | 'prologue' | 'none'
  let prologueStep = 0;
  let hasSavedRun = false;
  let selectedJobId = 'ordinary';
  let toastTimer = null;
  let snowWind = 0.25;
  let snowActiveCount = 65;
  let audioVolOpen = false;

  const ITEM_ICON_PNG = {
    battery: 'assets/icons/battery_pack.png',
    pork_can: 'assets/icons/can_food.png',
    cocoa: 'assets/icons/hot_tea.png',
    hot_milktea: 'assets/icons/hot_tea.png',
    antibiotic: 'assets/icons/medkit.png',
    ibuprofen: 'assets/icons/medkit.png',
    crank_light: 'assets/icons/oil_lantern.png',
    heat_pad: 'assets/icons/wool_blanket.png',
    crowbar: 'assets/icons/crowbar.png',
    smoke_bomb: 'assets/icons/smoke_bomb.png',
    flare: 'assets/icons/flare_gun.png',
    diesel_can: 'assets/icons/diesel_can.png',
    bow: 'assets/icons/combat_knife.png',
    jacket: 'assets/icons/winter_armor.png',
    suture_kit: 'assets/icons/bandage.png',
    black_box: 'assets/icons/gold_bar.png',
    amber_fossil: 'assets/icons/gold_bar.png',
    clue_fragment: 'assets/icons/gold_bar.png'
  };

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderItemGlyph(id, fallback) {
    const png = ITEM_ICON_PNG[id];
    return png ? `<img class="inv-icon-img" src="${png}" alt="">` : (fallback || '📦');
  }

  function showContrastBanner(mult, label) {
    const old = el('vn-contrast-pop');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    const b = document.createElement('div');
    b.id = 'vn-contrast-pop';
    b.className = 'vn-contrast-pop';
    b.textContent = `🔥 ${label || '暖屋安心时刻'} · ${mult}x 暴击！`;
    document.body.appendChild(b);
    setTimeout(() => { if (b.parentNode) b.parentNode.removeChild(b); }, 2700);
  }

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
          <h1>寒潮末日模拟器 v32.3</h1>
          <div class="sub">Day ${S.day} · ${phaseLabel} · ${S.bunkerName || "1802 温暖堡垒"} · 门外 ${S.outTemp}℃ vs 门内 ${S.roomTemp}℃（反差 ${mult}x）</div>
        </div>
        <div class="hud-pills">
          <span class="pill frost">室外 ${S.outTemp}℃</span>
          <span class="pill warm">室内 ${S.roomTemp}℃</span>
          <span class="pill ${mult >= 2.0 ? 'warm' : mult >= 1.4 ? 'ok' : ''}" title="门外与门内温差带来的舒适加成倍率">${contrastTag} ${mult}x</span>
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
      ['extract', '外出探索'],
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
        <p class="muted">最终生存至 Day ${S.day} · 结算得分 ${S.score} · 反差峰值 ${S.psychStats.maxContrast}x · 绝境反击 ${S.psychStats.slapMoments} 次 · 连环陷阱 ${S.psychStats.trapCombos} 次 · 反杀宿敌 ${S.psychStats.rivalWins || 0} 次 · 连锁续集 ${S.psychStats.sequelHits || 0} 次 · 成因专章 ${S.psychStats.causeEventHits || 0} 次 · 热工坊 ${S.psychStats.thermalCrafts || 0} 次 · 拍卖成交 ${S.psychStats.auctionWins || 0} 次 · 宠物觉醒技 ${S.psychStats.petSkills || 0} 次</p>
        <div class="row-wrap" style="margin:6px 0 10px"><span class="badge warm">安逸连击 ${S.psychStats.hyggeStreak || 0} 天</span><span class="badge ok">真相进度 ${S.causeProgress || 0}%</span><span class="badge frost">图鉴总览 ${meta.endings.length}/${HC3.ENDINGS.length}</span></div>
        ${(() => {
          const evMap = {};
          (HC3.EVENTS || []).forEach(ev => { evMap[ev.id] = ev; });
          const phaseTxt = { prep: '筹备期', early: '初寒期', mid: '崩解期', deep: '深寒期', extreme: '极寒期' };
          const seenList = (S.seenEvents || []).slice().reverse().map(id => evMap[id]).filter(Boolean);
          const uniqueSeen = [];
          const picked = new Set();
          for (const ev of seenList) {
            if (!picked.has(ev.id)) { picked.add(ev.id); uniqueSeen.push(ev); }
            if (uniqueSeen.length >= 8) break;
          }
          const candidates = uniqueSeen.length ? uniqueSeen : (HC3.EVENTS || []).slice(0, 6);
          const curId = meta.anchoredEvent ? meta.anchoredEvent.id : null;
          return `
            <div class="anchor-card">
              <div class="anchor-head">
                <b>记忆锚点 · 选定一件下一世必定重演的事</b>
                ${curId ? '<button class="anchor-clear" id="btn-clear-anchor">取消锁定</button>' : '<span class="muted" style="font-size:0.74rem">点击下方任意事件刻入记忆</span>'}
              </div>
              <div class="anchor-grid">
                ${candidates.map(ev => {
                  const active = curId === ev.id;
                  return `<button class="anchor-item ${active ? 'active' : ''}" data-anchor-event="${ev.id}">
                    <span class="anchor-title">${escapeHtmlLite(ev.title)}</span>
                    <span class="anchor-tag">${active ? '已锁定 · 下世必现' : (phaseTxt[ev.phase] || '未知阶段')}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>`;
        })()}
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
        <span><b>室内外温差曲线</b>（近 ${hist.length} 日）</span>
        <span><span style="color:#ffb347">■ 室内 ${S.roomTemp}℃</span> · <span style="color:#60c5ff">■ 室外 ${S.outTemp}℃</span> · <b title="室内外温差超过 15℃ 后，享受生活回 SAN 倍率提升（最高 2.6x）">温差 ${diff}℃</b></span>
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
            <span class="badge" title="室内外温差超过 15℃ 后，享受生活回 SAN 倍率提升（最高 2.6x）">温差倍率 ${mult}x</span>
            ${S.pet ? `<span class="badge warm">宠物：${escapeHtml(S.pet.name)}${S.pet.awakened ? '（觉醒）' : ''}</span>` : ''}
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
          ${bar('SAN值', S.san, 100, '#60c5ff')}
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

  function renderInfraStrip() {
    const ph = S.phase || 'prep';
    const powerLvlMap = { L3: ['电网 正常', ''], L2: ['电网 限电', 'warn'], L1: ['电网 断电', 'down'] };
    const [powTxt, powCls] = powerLvlMap[S.powerLvl] || ['电网 正常', ''];
    const sigMap = {
      prep: ['信号 良好', ''],
      early: ['信号 拥堵', 'warn'],
      mid: ['信号 弱', 'warn'],
      deep: ['仅应急/电台', 'down'],
      extreme: ['无信号/电台', 'down']
    };
    const [sigTxt, sigCls] = sigMap[ph] || ['信号 弱', 'warn'];
    const heatTxt = ph === 'prep' ? '供暖 市政正常' : (ph === 'early' ? '供暖 降压' : '供暖 自备炉');
    const heatCls = ph === 'prep' ? '' : (ph === 'early' ? 'warn' : 'down');
    const waterTxt = ph === 'prep' || ph === 'early' ? '供水 正常' : '供水 融雪净化';
    const waterCls = ph === 'prep' || ph === 'early' ? '' : 'warn';
    return `<div class="vn-infra-strip" aria-label="基础设施与信号状态">
      <span class="vn-infra-pill ${powCls}">${powTxt}</span>
      <span class="vn-infra-pill ${sigCls}">${sigTxt}</span>
      <span class="vn-infra-pill ${heatCls}">${heatTxt}</span>
      <span class="vn-infra-pill ${waterCls}">${waterTxt}</span>
      <span class="vn-infra-pill">选址 市区高层 (孤立度低)</span>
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
      ${HC3.Engine.getWeatherForecast ? `
      <div class="card frost" style="margin-bottom:10px">
        <h3 style="margin-bottom:6px">❄️ 未来 5 天寒潮骤降预报（当前燃料 ${S.fuel || 0} 桶）</h3>
        <div class="row-wrap" style="gap:6px">
          ${HC3.Engine.getWeatherForecast(S, 5).map(f => `
            <span class="pill ${f.temp <= -35 ? 'bad' : f.temp <= -12 ? 'warm' : 'frost'}" style="font-size:0.76rem">
              D${f.day}: ${f.temp}℃ · ${f.tag}
            </span>`).join('')}
        </div>
      </div>` : ''}
      <div class="card" style="margin-bottom:10px">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
          <h3>⚡ 蓄电池与应急充电</h3>
          <span class="badge ${(S.battery || 0) <= 25 ? 'danger' : 'ok'}">${S.battery}/${S.maxBattery || 100}</span>
        </div>
        ${renderChargeActionsHtml()}
      </div>
      ${(() => {
        const job = (HC3.JOBS || []).find(j => j.id === S.jobId) || (HC3.JOBS || [])[0];
        if (!job) return '';
        const used = Array.isArray(S.jobSkillsUsedToday) ? S.jobSkillsUsedToday : [];
        return `
          <div class="card" style="margin-bottom:10px">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
              <h3>职业知识 · ${job.name}</h3>
              <span class="badge ${job.id === 'ordinary' ? '' : 'warm'}">${job.rarity} · ${job.tag}</span>
            </div>
            ${job.skills && job.skills.length ? `
              <div class="pwr-grid">
                ${job.skills.map(sk => {
                  const done = used.includes(sk.id);
                  return `<button class="pwr-btn job-skill-btn" data-job-skill="${sk.id}" ${done ? 'disabled' : ''}>
                    <b>${sk.name}${done ? '（今日已用）' : ''}</b>
                    <span>${sk.desc}</span>
                  </button>`;
                }).join('')}
              </div>` : `<p class="muted" style="margin:0;font-size:0.78rem">${job.desc}</p>`}
          </div>`;
      })()}
      <div class="bunker-status-strip">
        <span class="badge warm">今日享受进度：${luxDone}/${luxTotal}</span>
        <span class="badge ok" title="室内外温差超过 15℃ 后，享受生活回 SAN 倍率提升（最高 2.6x）">当前温差倍率：${mult}x</span>
        <span class="badge frost">总防御：${HC3.Engine.getBunkerStats(S).def} · 总保温：${HC3.Engine.getBunkerStats(S).insul}</span>
        <span class="badge ${comboReady ? 'warm' : ''}">${comboReady ? '联动防卫装置：已就绪' : `门外陷阱：已布置 ${S.trapsInstalled.length} 项`}</span>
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
            <h3>暖屋生活与休整（舒适倍率 ${mult}x）</h3>
            <div class="grid-2">
              ${HC3.LUXURY_ACTS.map(a => {
                const done = S.luxuryDoneToday.includes(a.id);
                return `<div class="bar-item">
                  <b>${a.name}</b>
                  <div class="muted">${a.text || a.desc || ''}</div>
                  <div class="muted">电 -${a.power || 4}% · SAN值 +${Math.round(a.san * mult)}</div>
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
            <div class="muted" style="margin-top:6px">提示：同时布置【楼梯滚油绊索】+【门把手电击震慑】可触发强力连环反杀！</div>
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
        const icon = def && it.x === x && it.y === y ? renderItemGlyph(it.id, def.icon) : '';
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
    return `<div class="inv-grid-wrap"><div class="inv-grid" style="--grid-cols:${grid.cols};margin-bottom:8px">${cells}</div></div>`;
  }

  function renderInv() {
    const renderItems = (grid, gName) => grid.items.length
      ? grid.items.map(it => {
          const def = HC3.ITEMS[it.id];
          if (!def) return '';
          const cls = def.tags.includes('warm') ? 'warm' : it.frozen ? 'frozen' : '';
          return `<span class="inv-item-chip ${cls}" title="${def.desc}">
            ${renderItemGlyph(it.id, def.icon)} <b>${def.name}</b> <small class="muted">${def.w}×${def.h}</small>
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
            const basePrice = (typeof entry === 'object' && entry.price != null) ? entry.price : def.value;
            const p = HC3.Engine.getPrice(S, basePrice);
            return `<button class="btn" data-buy="${id}">${renderItemGlyph(id, def.icon)} ${def.name} ¥${p}</button>`;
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
          ${S.pocket ? `<h3 style="margin-top:12px">保密口袋（2×1 · 外勤失败不掉落）</h3><div>${renderItems(S.pocket, 'pocket')}</div>` : ''}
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
                  <div class="row-wrap"><button class="btn ${S.trackedRecipeId === r.id ? 'warm' : ''}" data-track-recipe="${r.id}" style="padding:2px 8px;font-size:0.74rem">${S.trackedRecipeId === r.id ? '🎯 追踪中' : '追踪缺料'}</button><button class="btn ${ready ? 'primary' : ''}" data-craft="${r.id}">执行（-${r.energy || 10}精力）</button></div>
                </div>
                <div class="muted">${r.desc}</div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>`;
  }

  function pickEnemySprite(en) {
    if (!en) return 'assets/char_raider.jpg';
    if (en.id === 'beast') return 'assets/char_snow_wolf.jpg';
    if (en.id === 'rival_fox') return 'assets/char_rival_fox.jpg';
    if (en.id === 'zealot' || en.id === 'rival_silver') return 'assets/char_silver_agent.jpg';
    return 'assets/char_raider.jpg';
  }

  function getTrackedMissingIds() {
    if (!S.trackedRecipeId || !HC3.RECIPES) return [];
    const rec = HC3.RECIPES.find(r => r.id === S.trackedRecipeId);
    if (!rec) return [];
    const needMap = rec.need || rec.in || {};
    return Object.entries(needMap)
      .filter(([id, qty]) => HC3.Grid.countItem(S, id) < qty)
      .map(([id]) => id);
  }

  function renderExtract() {
    const veh = HC3.VEHICLES[S.vehicleTier] || HC3.VEHICLES[0];
    const nextVeh = HC3.VEHICLES[S.vehicleTier + 1];
    const mast = HC3.Extract.getMasteryRank ? HC3.Extract.getMasteryRank(S.combatMastery || 0) : { rank: 'F', bonusAtk: 0 };
    const missingIds = getTrackedMissingIds();

    if (S.extract) {
      const ex = S.extract;
      const alertCls = ex.alert >= 85 ? 'bad' : ex.alert >= 60 ? 'warm' : 'ok';
      const quickIds = ['ibuprofen', 'heat_pad', 'biscuit', 'bottled_water'];
      const quickBtns = quickIds.map(id => {
        const cnt = HC3.Grid.countItem(S, id, [S.bag, S.pocket].filter(Boolean));
        if (cnt <= 0) return '';
        const def = HC3.ITEMS[id] || { name: id, icon: '📦' };
        return `<button class="btn" data-quick-use="${id}" style="padding:3px 8px;font-size:0.75rem">${renderItemGlyph(id, def.icon)} ${def.name} ×${cnt}</button>`;
      }).join('');

      return `
        <div class="card frost">
          <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
            <h2>${ex.mapName} · ${HC3.Extract.layerName(ex.layer)}</h2>
            <div class="row-wrap" style="gap:6px">
              <span class="pill frost">熟练 ${mast.rank}（+${mast.bonusAtk}攻）</span>
              <span class="pill ${alertCls}">警戒 ${ex.alert}/100</span>
            </div>
          </div>
          <div class="row-wrap muted" style="gap:8px;font-size:0.78rem;margin-bottom:8px">
            <span>HP ${S.hp}</span>
            <span>体温 ${S.bodyTemp}℃</span>
            <span>潮湿 ${S.wet || 0}%</span>
            <span>步数 ${ex.steps}/${ex.maxSteps}</span>
            <span>已搜 ${ex.looted.length} 件</span>
            <span>${ex.weather}</span>
          </div>
          ${ex.alert >= 60 ? `<div class="vn-prep-hint" style="margin-bottom:8px">声响心跳预警：${ex.alert >= 85 ? '警戒爆表！撤离成功率大幅下降，建议立即烟雾弹脱身！' : '周围动静偏大，可能引来雪兽或宿敌伏击！'}</div>` : ''}

          <div class="row-wrap" style="gap:6px;margin-bottom:10px">
            <span class="muted" style="font-size:0.76rem">搜索姿态：</span>
            ${Object.values(HC3.Extract.STANCES || {}).map(st => `
              <button class="btn ${ex.stance === st.id ? 'warm' : ''}" data-stance="${st.id}" title="${st.desc}" style="padding:3px 10px;font-size:0.76rem">${st.label}</button>
            `).join('')}
          </div>

          ${ex.encounter ? `
            <div class="event-box" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap">
              <img src="${pickEnemySprite(ex.encounter)}" alt="${ex.encounter.name}" class="ex-enemy-portrait">
              <div style="flex:1;min-width:190px">
                <h3>${ex.encounter.isRival ? '🔥 宿敌遭遇：' : '⚔️ 遭遇战：'}${ex.encounter.name}</h3>
                <div class="bar-track" style="margin:6px 0 8px"><div class="bar-fill" style="width:${Math.max(0, Math.round((ex.encounter.curHp / ex.encounter.maxHp) * 100))}%;background:#ff6b6b"></div></div>
                <div class="muted" style="font-size:0.78rem;margin-bottom:6px">HP ${ex.encounter.curHp}/${ex.encounter.maxHp} · 攻击 ${ex.encounter.atk}</div>
                <p class="muted" style="margin-bottom:10px">${ex.encounter.desc}</p>
                <div class="row-wrap" style="gap:6px">
                  <button class="btn primary" data-enc="fight">硬刚反击</button>
                  <button class="btn warm" data-enc="ambush">潜行偷袭</button>
                  <button class="btn" data-enc="bribe">扔物资买命</button>
                  <button class="btn frost" data-enc="smoke">烟雾弹脱战</button>
                  <button class="btn" data-enc="flee">掩体撤退</button>
                </div>
              </div>
            </div>` : `
            <div class="row-wrap" style="margin-bottom:10px;gap:8px">
              <button class="btn primary" id="btn-ex-step">🔍 点击搜刮一格</button>
              ${ex.layer < 3 ? `<button class="btn frost" id="btn-ex-deep">深入下一层</button>` : ''}
            </div>
            ${quickBtns ? `<div class="row-wrap" style="margin-bottom:10px;gap:6px;align-items:center"><span class="muted" style="font-size:0.75rem">随身续命：</span>${quickBtns}</div>` : ''}
            <div class="muted" style="margin-bottom:6px;font-size:0.78rem">选择撤离闸门（撤离后战利品才会安全转入 1802 仓库）：</div>
            <div class="row-wrap" style="gap:6px">
              ${HC3.Extract.GATES.map(g => `<button class="btn" data-gate="${g.id}" title="${g.desc}">${g.name}${g.cost ? `（需${HC3.ITEMS[g.cost].name}）` : ''}</button>`).join('')}
            </div>`}
          <div class="log-box" style="margin-top:12px">${ex.log.slice(0, 12).map(t => `<div class="log-entry">${t}</div>`).join('')}</div>
        </div>`;
    }

    return `
      <div class="card warm">
        <div class="row-wrap" style="justify-content:space-between">
          <div>
            <h3>雪地载具：${veh.name}（${veh.desc}）</h3>
            <p class="muted" style="font-size:0.78rem">战斗熟练度：${mast.rank}（+${mast.bonusAtk}攻） · 外勤战利品仅进入背包与保密口袋，绝不隔空进仓库！</p>
          </div>
          ${nextVeh ? `<button class="btn primary" id="btn-veh-up">升级至 ${nextVeh.name}（¥${nextVeh.cost.toLocaleString()}）</button>` : '<span class="badge ok">已满阶</span>'}
        </div>
      </div>
      <div class="grid-2" style="margin-top:10px">
        ${HC3.EXTRACT_MAPS.map(m => {
          const z = HC3.Extract.getZoneStatus ? HC3.Extract.getZoneStatus(S, m.id) : { tag: 'normal', label: '开放' };
          const hasCorpse = S.corpseDrop && S.corpseDrop.mapId === m.id;
          const matchesNeed = missingIds.filter(id => (m.pool || []).includes(id) || (m.gold || []).includes(id));
          const lockedByVeh = (S.vehicleTier || 0) < (m.minVeh || 0);
          return `
            <div class="card ${z.tag === 'gold' ? 'warm' : z.tag === 'boost' ? 'frost' : ''}">
              <div class="row-wrap" style="justify-content:space-between;margin-bottom:4px">
                <h3>${m.name}</h3>
                <span class="pill ${z.tag === 'frozen' ? 'bad' : z.tag === 'gold' ? 'warm' : z.tag === 'boost' ? 'frost' : ''}" style="font-size:0.72rem">${z.label}</span>
              </div>
              <p class="muted" style="font-size:0.78rem">${m.desc}</p>
              <div class="row-wrap" style="gap:6px;margin:6px 0">
                <span class="muted" style="font-size:0.74rem">危险 ${'★'.repeat(m.stars)} · ${m.baseTemp}℃</span>
                ${hasCorpse ? '<span class="badge danger">🎒 有上次遗落包裹</span>' : ''}
                ${matchesNeed.length ? `<span class="badge ok">🎯 产追踪缺料：${matchesNeed.map(id => (HC3.ITEMS[id] || {}).name || id).join('/')}</span>` : ''}
              </div>
              <button class="btn ${lockedByVeh ? '' : 'primary'}" data-enter="${m.id}" ${lockedByVeh ? 'disabled' : ''}>
                ${lockedByVeh ? `需 ${HC3.VEHICLES[m.minVeh].name}` : '出发探索（-18精力）'}
              </button>
            </div>`;
        }).join('')}
      </div>`;
  }

  function escapeHtmlLite(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function phoneSignalInfo() {
    const ph = S.phase || 'prep';
    const map = {
      prep: { bars: 4, net: '5G', carrier: '中国冷链', status: '信号满格' },
      early: { bars: 3, net: '4G', carrier: '市网拥堵', status: '基站过载' },
      mid: { bars: 2, net: '3G', carrier: '应急漫游', status: '间歇断连' },
      deep: { bars: 1, net: 'E', carrier: '备用铁塔', status: '仅微弱应急包' },
      extreme: { bars: 0, net: '', carrier: '无服务', status: '公网已彻底瘫痪' }
    };
    return map[ph] || map.prep;
  }

  function phoneAppMeta(id) {
    const meta = {
      wechat: { id: 'wechat', name: '微信', bg: '#07c160', badge: S.chatLog ? Math.min(99, S.chatLog.length) : 0, desc: '幸福里18栋业主群', icon: '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M9.2 4C5.2 4 2 6.8 2 10.2c0 1.9 1 3.7 2.6 4.8L4 17.5l2.8-1.4c.8.2 1.6.3 2.4.3.3 0 .6 0 .9-.1-.2-.6-.3-1.2-.3-1.8 0-3.1 2.9-5.6 6.5-5.6.3 0 .5 0 .8.1C16.4 6.1 13.1 4 9.2 4zm-2.3 4.9c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1zm4.6 0c-.6 0-1-.4-1-1s.4-1 1-1 1 .4 1 1-.4 1-1 1z"/><path d="M16.3 9.9c-3.1 0-5.7 2.1-5.7 4.7s2.6 4.7 5.7 4.7c.7 0 1.4-.1 2-.3l2.2 1.1-.5-2c1.2-.9 2-2.2 2-3.5 0-2.6-2.6-4.7-5.7-4.7zm-1.9 3.9c-.5 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.3.8-.8.8zm3.8 0c-.5 0-.8-.3-.8-.8s.3-.8.8-.8.8.3.8.8-.3.8-.8.8z"/></svg>' },
      news: { id: 'news', name: '寒潮新闻', bg: '#d9483b', badge: (S.log && S.log.length) ? Math.min(99, S.log.filter(l => l.kind === 'warn' || l.kind === 'danger').length) : 0, desc: '实时快讯与官方通告', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h10"/></svg>' },
      weather: { id: 'weather', name: '气象台', bg: '#2f80ed', badge: 0, desc: '极寒气温与未来预报', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M17.5 19H7a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 10.5a3.5 3.5 0 0 1 .5 8.5z"/></svg>' },
      market: { id: 'market', name: '黑市暗网', bg: '#c58a24', badge: S.auctionUnlocked ? Math.max(0, HC3.AUCTION_LOTS.length - S.auctionBought.length) : 0, desc: '地下防空洞拍卖行', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>' },
      radio: { id: 'radio', name: '应急电台', bg: '#0f9b8e', badge: 0, desc: '电力通信与短波频段', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="2.2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/></svg>' },
      power: { id: 'power', name: '电源充电', bg: '#16a34a', badge: ((S.battery || 0) <= 25 ? 1 : 0), desc: '蓄电池与多种充电方案', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="#fff"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>' },
      notes: { id: 'notes', name: '备忘录', bg: '#e6a23c', badge: 0, desc: '生存清单与真相线索', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>' }
    };
    return meta[id] || meta.wechat;
  }

  function avatarColorFor(name) {
    const palette = ['#4f8ef7', '#e67e22', '#9b59b6', '#e74c3c', '#1abc9c', '#3498db', '#d35400', '#2ecc71'];
    let h = 0;
    const s = String(name || '');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return palette[h % palette.length];
  }

  function renderPhoneStatusBar() {
    const sig = phoneSignalInfo();
    const batPct = Math.round(Math.max(0, Math.min(100, ((S.battery || 0) / Math.max(1, S.maxBattery || 100)) * 100)));
    const dayStr = S.day < 0 ? `D${S.day}` : `D+${S.day}`;
    const barsHtml = [1, 2, 3, 4].map(i => `<span class="ps-bar ${i <= sig.bars ? 'on' : ''}" style="height:${4 + i * 2}px"></span>`).join('');
    return `
      <div class="phone-status-bar ${phoneApp === 'wechat' ? 'wechat-tint' : ''}">
        <div class="ps-left">
          <span class="ps-time">${dayStr} 20:${String(Math.abs(S.day * 7 + (S.chatLog ? S.chatLog.length : 0) * 3) % 60).padStart(2, '0')}</span>
          <span class="ps-carrier">${sig.carrier}</span>
        </div>
        <div class="phone-camera-hole" aria-hidden="true"></div>
        <div class="ps-right">
          <span class="ps-bars" title="${sig.status}">${barsHtml}</span>
          ${sig.net ? `<span class="ps-net">${sig.net}</span>` : '<span class="ps-net off">×</span>'}
          <button class="ps-bat-btn" data-phone-app="power" title="点击进入电源与充电（蓄电池 ${batPct}%）"><span class="ps-bat"><span class="ps-bat-fill ${batPct <= 20 ? 'low' : ''}" style="width:${batPct}%"></span></span><span class="ps-bat-pct">${batPct}%</span></button>
        </div>
      </div>`;
  }

  function renderPhoneHome() {
    const dayText = S.day < 0 ? `倒计时 ${Math.abs(S.day)} 天` : `寒潮第 ${S.day} 天`;
    const phaseLabel = { prep: '筹备期', early: '初寒期', mid: '崩解期', deep: '深寒期', extreme: '极寒终局' }[S.phase] || '未知';
    const diff = Math.round((S.roomTemp || 0) - (S.outTemp || 0));
    const appIds = ['wechat', 'news', 'weather', 'market', 'radio', 'power', 'notes'];
    const dockIds = ['wechat', 'news', 'weather', 'market'];
    const sig = phoneSignalInfo();

    const makeIcon = (id, showLabel) => {
      const m = phoneAppMeta(id);
      return `
        <button class="phone-app-item" data-phone-app="${id}" title="${m.desc}">
          <span class="phone-app-icon" style="background:${m.bg}">
            ${m.icon}
            ${m.badge > 0 ? `<span class="phone-app-badge">${m.badge}</span>` : ''}
          </span>
          ${showLabel ? `<span class="phone-app-label">${m.name}</span>` : ''}
        </button>`;
    };

    return `
      <div class="phone-home">
        <div class="phone-widget-card">
          <div class="pwg-top">
            <div>
              <div class="pwg-clock">${S.day < 0 ? `D${S.day}` : `D+${S.day}`}</div>
              <div class="pwg-sub">${dayText} · ${phaseLabel}</div>
            </div>
            <div class="pwg-temp-col">
              <div class="pwg-temp">${S.outTemp}℃</div>
              <div class="pwg-sub">室内 ${S.roomTemp}℃ · 差 ${diff}℃</div>
            </div>
          </div>
          <div class="pwg-foot">
            <span>${sig.bars > 0 ? `📡 ${sig.status}` : '⚠️ 无公网信号，请切短波电台'}</span>
            <span>敌意 ${S.neighborHate || 0}</span>
          </div>
        </div>

        <div class="phone-app-grid">
          ${appIds.map(id => makeIcon(id, true)).join('')}
        </div>

        <div class="phone-dock">
          ${dockIds.map(id => makeIcon(id, false)).join('')}
        </div>
      </div>`;
  }

  function renderPhoneWechat() {
    const hate = S.neighborHate || 0;
    const hateCls = hate >= 65 ? 'danger' : hate >= 35 ? 'warn' : 'ok';
    const logs = (S.chatLog || []).slice(0, 24).slice().reverse();

    const chatBubbles = logs.length
      ? logs.map(c => {
          const whoRaw = String(c.who || '匿名邻居');
          const isMe = whoRaw.startsWith('你');
          const avatarChar = isMe ? '我' : whoRaw.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '').slice(-1) || '邻';
          const bg = isMe ? '#4e8cff' : avatarColorFor(whoRaw);
          return `
            <div class="wc-row ${isMe ? 'me' : 'other'}">
              ${!isMe ? `<div class="wc-avatar" style="background:${bg}">${escapeHtmlLite(avatarChar)}</div>` : ''}
              <div class="wc-col">
                ${!isMe ? `<div class="wc-name">${escapeHtmlLite(whoRaw)}</div>` : ''}
                <div class="wc-bubble">${escapeHtmlLite(c.msg)}</div>
              </div>
              ${isMe ? `<div class="wc-avatar" style="background:${bg}">${escapeHtmlLite(avatarChar)}</div>` : ''}
            </div>`;
        }).join('')
      : '<div class="wc-empty">群里暂时寂静，点下方快捷消息或刷新看看邻居们的动静。</div>';

    const contactsHtml = `
      <div class="wc-contact-list">
        <div class="wc-contact-group">楼栋联系人</div>
        <div class="wc-contact-row">
          <div class="wc-avatar" style="background:#07c160">群</div>
          <div class="wc-contact-info"><b>幸福里18栋业主群 (42)</b><span>当前敌意 ${hate}/100 · 动态 ${S.chatLog.length} 条</span></div>
        </div>
        <div class="wc-contact-row">
          <div class="wc-avatar" style="background:#e74c3c">王</div>
          <div class="wc-contact-info"><b>302-王姐</b><span>热衷打听各家物资和灯光动静</span></div>
        </div>
        <div class="wc-contact-row">
          <div class="wc-avatar" style="background:#3498db">陈</div>
          <div class="wc-contact-info"><b>物业老陈</b><span>掌握地下车库门禁与电井钥匙</span></div>
        </div>
        <div class="wc-contact-row">
          <div class="wc-avatar" style="background:#9b59b6">匿</div>
          <div class="wc-contact-info"><b>匿名小窗</b><span>${S.molePurged ? '内鬼已清洗，消息已安全' : `已掌握内鬼线索 ${S.moleClue || 0}/4`}</span></div>
        </div>
      </div>`;

    return `
      <div class="wc-app">
        <div class="wc-header">
          <button class="wc-back" data-phone-app="home" title="返回桌面">‹</button>
          <div class="wc-title">
            <b>${phoneWechatTab === 'chat' ? '幸福里18栋业主群 (42)' : '通讯录'}</b>
            <span class="wc-sub-pill ${hateCls}">敌意 ${hate}</span>
          </div>
          <button class="wc-more" data-group="refresh" title="刷新群消息">刷新</button>
        </div>

        <div class="phone-screen-scroll wc-body">
          ${phoneWechatTab === 'chat' ? `
            <div class="wc-sys-tip">${S.molePurged ? '🛡️ 群内内鬼已被清洗，消息泄露风险下降' : `内鬼线索 ${S.moleClue || 0}/4 · ${S.phase === 'extreme' ? '公网已断，仅存缓存记录' : '以下为最新群聊记录'}`}</div>
            ${chatBubbles}
          ` : contactsHtml}
        </div>

        ${phoneWechatTab === 'chat' ? `
        <div class="wc-composer">
          <div class="wc-quick-row">
            <button class="wc-chip" data-group="lurk">装穷哭惨</button>
            <button class="wc-chip hot" data-group="flex">发火锅图</button>
            <button class="wc-chip" data-group="bribe">套内鬼话</button>
            <button class="wc-chip" data-group="rumor_bust">辟谣反钓</button>
            <button class="wc-chip" data-group="flash_trade">快闪换物</button>
          </div>
          ${S.moleClue >= 3 && !S.molePurged ? '<button class="wc-danger-btn" id="btn-purge-mole">反向收网：清洗群内内鬼！</button>' : ''}
        </div>` : ''}

        <div class="wc-tabbar">
          <button class="wc-tab ${phoneWechatTab === 'chat' ? 'active' : ''}" data-phone-wc-tab="chat">
            <span>微信</span>
          </button>
          <button class="wc-tab ${phoneWechatTab === 'contacts' ? 'active' : ''}" data-phone-wc-tab="contacts">
            <span>通讯录</span>
          </button>
        </div>
      </div>`;
  }

  function renderPhoneNews() {
    const headlineMap = {
      prep: { tag: '气象预警', title: '市气象台发布寒潮蓝色预警，市民无需过度囤积', body: '各大商超供应充足，官方呼吁理性采购，夜间气温预计稳步走低。' },
      early: { tag: '紧急通知', title: '多地电网实施分时限电，供暖管网降压运行', body: '请各社区做好防寒保暖工作，避免同时开启大功率取暖设备。' },
      mid: { tag: '应急广播', title: '交通干线结冰封控，社区物资实行统一调度', body: '请居民尽量减少不必要外出，保持手机低功耗待机以接收指令。' },
      deep: { tag: '断续广播', title: '……主网备用机组过载……请改用短波收听……', body: '官方信号出现大面积中断，各地避难所请自行维持供暖与秩序。' },
      extreme: { tag: '杂音 / 无讯', title: '当前无公网新闻源，仅显示本地缓存快讯', body: '城市广播塔已沉默，你所能依靠的只有这间屋子和应急短波。' }
    };
    const hl = headlineMap[S.phase] || headlineMap.prep;
    const logs = (S.log || []).slice(0, 28);
    return `
      <div class="pn-app">
        <div class="pa-header crimson">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>寒潮新闻</b>
          <span class="pa-tag">${hl.tag}</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pn-hero">
            <div class="pn-hero-tag">头条 · ${hl.tag}</div>
            <h3>${hl.title}</h3>
            <p>${hl.body}</p>
          </div>
          <div class="pn-section-label">本地快讯与事件流（最新 ${logs.length} 条）</div>
          ${logs.length ? logs.map(l => `
            <div class="pn-item ${escapeHtmlLite(l.kind || '')}">
              <span class="pn-day">D${l.day}</span>
              <div class="pn-text">${escapeHtmlLite(l.text)}</div>
            </div>`).join('') : '<div class="wc-empty">暂无历史快讯记录。</div>'}
        </div>
      </div>`;
  }

  function renderPhoneWeather() {
    const fc = HC3.Engine.getWeatherForecast ? HC3.Engine.getWeatherForecast(S, 5) : [];
    const diff = Math.round((S.roomTemp || 0) - (S.outTemp || 0));
    return `
      <div class="pw-app">
        <div class="pa-header sky">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>气象台</b>
          <span class="pa-tag">室外</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pw-hero">
            <div class="pw-big">${S.outTemp}℃</div>
            <div class="pw-meta">
              <span>室内暖度 ${S.roomTemp}℃</span>
              <span>温差 ${diff}℃</span>
            </div>
            <div class="pw-meta">
              <span>当前燃料 ${S.fuel || 0} 桶</span>
              <span>潮湿度 ${S.wet || 0}%</span>
            </div>
          </div>
          <div class="pn-section-label">未来 5 天气温趋势</div>
          <div class="pw-list">
            ${fc.map(f => `
              <div class="pw-row">
                <span class="pw-day">D${f.day}</span>
                <span class="pw-cond">${escapeHtmlLite(f.label)}</span>
                <b class="pw-val">${f.temp}℃</b>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderPhoneMarket() {
    const lots = HC3.AUCTION_LOTS || [];
    return `
      <div class="pm-app">
        <div class="pa-header gold">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>黑市暗网</b>
          <span class="pa-tag">¥${(S.cash || 0).toLocaleString()}</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          ${S.auctionUnlocked ? lots.map(l => {
            const bought = S.auctionBought.includes(l.id);
            const price = l.basePrice || l.price || 1000;
            return `
              <div class="pm-card ${bought ? 'bought' : ''}">
                <div class="pm-row">
                  <b>${escapeHtmlLite(l.name)}</b>
                  <span class="pm-price">${bought ? '已成交' : `¥${price.toLocaleString()}`}</span>
                </div>
                <p>${escapeHtmlLite(l.desc)}</p>
                <button class="btn primary" data-lot="${l.id}" ${bought ? 'disabled' : ''}>${bought ? '已拍下' : `立即竞拍 ¥${price.toLocaleString()}`}</button>
              </div>`;
          }).join('') : `
            <div class="pm-locked">
              <div class="pm-lock-icon">🔒</div>
              <h3>暗号通道未开启</h3>
              <p>尚未收到地下防空洞拍卖会密函，在深寒阶段触发相关事件后会自动接入本应用。</p>
            </div>`}
        </div>
      </div>`;
  }

  function renderPhoneRadio() {
    const sig = phoneSignalInfo();
    return `
      <div class="pr-app">
        <div class="pa-header teal">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>应急电台</b>
          <span class="pa-tag">FM 98.5</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pr-freq-card">
            <div class="pr-freq">98.5 MHz</div>
            <div class="pr-status">${sig.bars > 0 ? `公网残余：${sig.status}` : '公网已断 · 正在监听短波应急频段'}</div>
          </div>
          <div class="pn-section-label">基础设施与选址状态</div>
          ${renderInfraStrip()}
          <div class="pr-note">提示：随着寒潮进入深寒与极寒阶段，基站会逐级失效，但你仍可以通过短波电台与本地备忘录掌握避难所状况。</div>
        </div>
      </div>`;
  }

  function renderChargeActionsHtml() {
    const maxBat = S.maxBattery || 100;
    const isFull = (S.battery || 0) >= maxBat;
    const ph = S.phase || 'prep';
    const gridOn = ph === 'prep' || ph === 'early';
    const gridCost = ph === 'prep' ? 80 : 160;
    const batItems = (HC3.Grid && HC3.Grid.countItem) ? HC3.Grid.countItem(S, 'battery') : 0;
    const crankGain = (S.bunker && S.bunker.power >= 2) ? 22 : 15;
    return `
      <div class="pwr-grid">
        <button class="pwr-btn" data-charge="grid" ${isFull || !gridOn || (S.cash || 0) < gridCost || (S.energy || 0) < 5 ? 'disabled' : ''}>
          <b>🔌 市电快充</b>
          <span>${gridOn ? `电量 +35% · ¥${gridCost} · -5精力` : '公网已断电，不可用'}</span>
        </button>
        <button class="pwr-btn" data-charge="crank" ${isFull || (S.energy || 0) < 18 ? 'disabled' : ''}>
          <b>⚡ 手摇应急发电</b>
          <span>电量 +${crankGain}% · -18精力</span>
        </button>
        <button class="pwr-btn" data-charge="fuel_gen" ${isFull || (S.fuel || 0) < 1 ? 'disabled' : ''}>
          <b>⛽ 燃油发电机</b>
          <span>电量 +45% · -1燃料 · CO+6%（余${S.fuel || 0}桶）</span>
        </button>
        <button class="pwr-btn" data-charge="battery_item" ${isFull || batItems < 1 ? 'disabled' : ''}>
          <b>🔋 备用电池包直充</b>
          <span>电量 +30% · 消耗1节（余${batItems}节）</span>
        </button>
      </div>`;
  }

  function renderPhonePower() {
    const maxBat = S.maxBattery || 100;
    const pct = Math.max(0, Math.min(100, Math.round(((S.battery || 0) / maxBat) * 100)));
    const barCls = pct <= 20 ? 'low' : (pct >= 80 ? 'full' : '');
    return `
      <div class="pn-notes-app">
        <div class="pa-header" style="background:linear-gradient(90deg,#15803d,#16a34a)">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>电源与充电</b>
          <span class="pa-tag">${pct}%</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pwr-hero">
            <div class="pwr-big">${pct}%</div>
            <div class="pwr-bar"><div class="pwr-bar-fill ${barCls}" style="width:${pct}%"></div></div>
            <div class="pwr-sub">当前蓄电池 ${S.battery}/${maxBat} · 精力 ${S.energy == null ? 100 : S.energy} · 功耗档 ${S.powerLvl || 'L2'}</div>
          </div>
          <div class="pn-section-label">选择充电方式</div>
          ${renderChargeActionsHtml()}
          <div class="pr-note">提示：市电仅在筹备期与初寒期可用；深寒断电后可依赖手摇发电、燃油发电机或备用电池包续命。</div>
        </div>
      </div>`;
  }

  function renderPhoneNotes() {
    const cause = (HC3.CAUSES || []).find(c => c.id === S.causeId);
    return `
      <div class="pn-notes-app">
        <div class="pa-header amber">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>备忘录</b>
          <span class="pa-tag">生存笔记</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pm-card">
            <div class="pm-row"><b>寒潮真相破译</b><span class="pm-price">${S.causeProgress || 0}%</span></div>
            <p>${S.causeRevealed ? `已揭晓成因：${escapeHtmlLite(cause ? cause.name : '未知成因')}` : '继续收集异常线索与档案，揭开寒潮背后的真相。'}</p>
          </div>
          <div class="pm-card">
            <div class="pm-row"><b>当前体征快照</b><span class="pm-price">D${S.day}</span></div>
            <p>生命 ${S.hp} · 理智 ${S.san} · 体温 ${S.bodyTemp}℃ · 现金 ¥${(S.cash || 0).toLocaleString()}</p>
          </div>
          <div class="pm-card">
            <div class="pm-row"><b>避难所状态</b><span class="pm-price">${S.roomTemp}℃</span></div>
            <p>食物 ${S.food} · 饮水 ${S.water} · 蓄电池 ${S.battery}/${S.maxBattery} · 燃料 ${S.fuel || 0} 桶</p>
          </div>
        </div>
      </div>`;
  }

  function renderPhoneRecents() {
    const list = phoneRecentApps.slice();
    return `
      <div class="prc-app">
        <div class="pa-header dark">
          <span style="width:28px"></span>
          <b>后台多任务 (${list.length})</b>
          <button class="pa-clear" id="btn-phone-clear-recents">清空</button>
        </div>
        <div class="phone-screen-scroll pa-body">
          ${list.length ? `<div class="prc-grid">${list.map(id => {
            const m = phoneAppMeta(id);
            return `
              <div class="prc-card">
                <div class="prc-card-head" style="background:${m.bg}">
                  <span>${m.name}</span>
                  <button class="prc-x" data-phone-close-recent="${id}" title="关闭应用">×</button>
                </div>
                <button class="prc-card-body" data-phone-app="${id}">
                  <div class="prc-icon-big" style="background:${m.bg}">${m.icon}</div>
                  <div class="prc-desc">${m.desc}</div>
                </button>
              </div>`;
          }).join('')}</div>` : '<div class="wc-empty" style="margin-top:40px">暂无后台运行的应用</div>'}
        </div>
      </div>`;
  }

  function renderSocial() {
    let screen = '';
    if (phoneApp === 'wechat') screen = renderPhoneWechat();
    else if (phoneApp === 'news') screen = renderPhoneNews();
    else if (phoneApp === 'weather') screen = renderPhoneWeather();
    else if (phoneApp === 'market') screen = renderPhoneMarket();
    else if (phoneApp === 'radio') screen = renderPhoneRadio();
    else if (phoneApp === 'power') screen = renderPhonePower();
    else if (phoneApp === 'notes') screen = renderPhoneNotes();
    else if (phoneApp === 'recents') screen = renderPhoneRecents();
    else screen = renderPhoneHome();

    return `
      <div class="phone-overlay" role="dialog" aria-label="随身智能手机">
        <div class="phone-scrim" id="vn-scrim"></div>
        <div class="phone-device">
          <button class="phone-putaway-btn" id="btn-close-phone" title="收起手机（Esc）">×</button>
          <div class="phone-screen">
            ${renderPhoneStatusBar()}
            <div class="phone-viewport">
              ${screen}
            </div>
            <div class="phone-navbar" aria-label="安卓三大金刚键">
              <button class="phone-nav-btn" data-phone-nav="back" title="返回">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <button class="phone-nav-btn" data-phone-nav="home" title="回到桌面">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="7"/></svg>
              </button>
              <button class="phone-nav-btn" data-phone-nav="recents" title="多任务后台">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="5" width="14" height="14" rx="2.5"/></svg>
              </button>
            </div>
          </div>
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
          <p>当前真相破译：<b>${S.causeProgress}%</b>${S.causeRevealed ? `（已揭晓：${cause ? cause.name : '未知成因'}）` : '（继续搜集线索碎片解锁）'}</p>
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
      soundOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
      log: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
      bunker: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>',
      inv: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
      extract: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
      social: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="2.5" width="12" height="19" rx="2.6"/><circle cx="12" cy="18.2" r="0.8" fill="currentColor"/></svg>',
      ability: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      fullscreen: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
      close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    };
    return icons[name] || '';
  }

  function renderVnHudLeft() {
    const phaseLabel = { prep: '筹备期', early: '初寒期', mid: '崩解期', deep: '深寒期', extreme: '极寒期' }[S.phase] || '';
    const isPre = S.day < 0;
    const dateEyebrow = isPre ? '距极寒降临' : '极寒生存';
    const dateNum = isPre ? Math.abs(S.day) : S.day;
    const eng = Math.max(0, Math.min(100, S.energy == null ? 100 : S.energy));
    const batPct = Math.max(0, Math.min(100, Math.round(((S.battery || 0) / Math.max(1, S.maxBattery || 100)) * 100)));
    const tempCold = (S.outTemp || 0) <= -20 ? '❄️' : ((S.outTemp || 0) <= 0 ? '🌨️' : '⛅');
    return `
      <aside class="vn-hud-left">
        <div class="vn-desk-widget" aria-label="状态桌面小组件">
          <div class="vdw-top">
            <div class="vdw-date-block">
              <div class="vdw-eyebrow">
                <span>${dateEyebrow}</span>
                <span class="vdw-phase-pill ${S.phase || 'prep'}">${phaseLabel}</span>
              </div>
              <div class="vdw-date-hero">
                ${isPre ? '' : '<span class="vdw-date-unit">第</span>'}<span class="vdw-date-num">${dateNum}</span><span class="vdw-date-unit">天</span>
              </div>
            </div>
            <div class="vdw-vdiv" aria-hidden="true"></div>
            <div class="vdw-weather-block" title="室外与室内温度">
              <div class="vdw-weather-main">${tempCold} <span>${S.outTemp}℃</span></div>
              <div class="vdw-weather-in">室内 ${S.roomTemp >= 0 ? '+' : ''}${S.roomTemp}℃</div>
            </div>
          </div>
          <div class="vdw-resources">
            <span class="vdw-res" title="体力 / 精力"><b>体力</b> ${eng}</span>
            <span class="vdw-res ${S.san < 35 ? 'danger' : ''}" title="SAN值（理智）"><b>SAN值</b> ${S.san}</span>
            <span class="vdw-res money" title="现金">¥${S.cash.toLocaleString()}</span>
          </div>
        </div>
        ${renderVnHudStats()}
      </aside>`;
  }

  function renderVnHudStats() {
    const rows = [
      { label: '健康', value: `${S.hp}`, cls: S.hp < 35 ? 'danger' : '' },
      { label: '饱食', value: `${S.food}`, cls: S.food < 30 ? 'warn' : '' },
      { label: '水分', value: `${S.water}`, cls: S.water < 30 ? 'warn' : '' },
      { label: '体温', value: `${S.bodyTemp}℃`, cls: (S.bodyTemp || 37) < 35.5 ? 'danger' : '' }
    ];
    if ((S.co || 0) > 0) {
      rows.push({ label: '一氧化碳', value: `${S.co}%`, cls: 'danger' });
    }
    return `
      <div class="vn-hud-stats" aria-label="核心生存数值">
        ${rows.map(r => `<div class="vhs-row ${r.cls}"><span>${r.label}：</span><b>${r.value}</b></div>`).join('')}
      </div>`;
  }

  function renderVnUtilsTop() {
    const preset = (HC3.Audio && HC3.Audio.getPreset) ? HC3.Audio.getPreset() : 'mute';
    const presetLabel = { mute: '静音', standard: '标准环境音', immersive: '沉浸环境音' }[preset] || '环境音';
    const audioOn = preset !== 'mute';
    const volPct = (HC3.Audio && HC3.Audio.getVolume) ? Math.round(HC3.Audio.getVolume() * 100) : 50;
    const audible = audioOn && volPct > 0;
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    return `
      <div class="vn-utils-top">
        <button class="vn-audio-pill vn-audio-icononly vn-fs-btn" id="btn-fullscreen-landscape" title="${isFs ? '退出全屏横屏' : '全屏并锁定横屏（手机端自动切换为与 PC 一致的横屏布局）'}" aria-label="${isFs ? '退出全屏横屏' : '全屏横屏'}">${vnIcon('fullscreen')}</button>
        <div class="vn-audio-group ${audioVolOpen ? 'is-open' : ''}">
          <button class="vn-audio-pill vn-audio-icononly" id="btn-audio-toggle" title="点击展开/收起音量（当前：${presetLabel}，${volPct}%）" aria-label="环境音音量：${volPct}%" aria-expanded="${audioVolOpen ? 'true' : 'false'}">${vnIcon(audible ? 'soundOn' : 'soundOff')}</button>
          <div class="vn-audio-vol" title="环境音音量（拖动调节）">
            <input type="range" id="audio-volume-slider" min="0" max="100" step="1" value="${volPct}" aria-label="环境音音量">
            <span class="vn-audio-vol-num" id="audio-volume-num">${volPct}%</span>
            <button class="vn-audio-mode" id="btn-audio-mode" title="切换环境音模式：标准 / 沉浸 / 静音（当前：${presetLabel}）">${presetLabel.replace('环境音', '')}</button>
          </div>
        </div>
      </div>`;
  }

  function renderVnRail() {
    const items = [
      ['bunker', 'bunker', '避难所', false],
      ['inv', 'inv', '背包', false],
      ['extract', 'extract', '地图', Boolean(S.extract)],
      ['social', 'social', '手机', (S.chatLog && S.chatLog.length > 0) || S.phase !== 'prep'],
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
        `<button class="vn-choice-btn" data-choice="${i}"><b><span class="vn-keycap">${i + 1}</span>${c.label}</b>${c.desc ? `<small>${c.desc}</small>` : ''}</button>`
      ).join('');
      return `
        <div class="vn-dialogue-wrap">
          ${pickVnSprite()}
          <div class="vn-dialogue">
            <div class="vn-dlg-meta">
              <span class="vn-tag">${gLabel}</span>
              ${ev.reqFlag ? '<span class="vn-tag ok">连锁后续</span>' : ''}
              ${ev.causeId ? '<span class="vn-tag frost">成因专章</span>' : ''}
              <span class="vn-meta-sub">${phaseName} · 温差倍率 ${mult}x</span>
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
    const prepHint = S.phase === 'prep'
      ? `<div class="vn-prep-hint">筹备提示：Day 0 极寒降临！先套现/买齐保温与燃料，室内越暖、屋外越冷，享受生活回 SAN 的温差倍率越高（最高 2.6x）。</div>`
      : '';
    return `
      <div class="vn-dialogue-wrap">
        ${pickVnSprite()}
        <div class="vn-dialogue">
          <div class="vn-dlg-meta">
            <span class="vn-tag frost">${phaseName}</span>
            <span class="vn-meta-sub">${S.bunkerName || '1802 温暖堡垒'} · 温差倍率 ${mult}x · 精力 ${S.energy}</span>
          </div>
          <h2 class="vn-dlg-title">Day ${S.day} · 静谧时刻</h2>
          ${prepHint}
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
          <span class="badge warm" title="室内外温差超过 15℃ 后，享受生活回 SAN 倍率提升（最高 2.6x）">温差倍率 ${mult}x</span>
        </div>
        <div class="bars">
          ${bar('生命 HP', S.hp, 100, '#5be49b')}
          ${bar('SAN值', S.san, 100, '#60c5ff')}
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
    if (activeDrawer === 'social') return renderSocial();
    const titles = {
      bunker: '避难所 · 升级与暖屋生活',
      inv: '背包 · 商店与工作台',
      extract: '外勤 · 探索地图',
      social: '随身智能手机',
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
        <div class="vn-drawer-body">${(activeDrawer === "bunker" || activeDrawer === "prep" || activeDrawer === "extract" || activeDrawer === "social") ? renderInfraStrip() : ""}${content}</div>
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
    const ENDING_CG = {
      cozy_god: 'assets/end_cozy_god.jpg',
      truth_master: 'assets/end_truth_master.jpg',
      anomaly_ascend: 'assets/end_anomaly_ascend.jpg',
      san_break: 'assets/end_san_break.jpg',
      warlord: 'assets/end_warlord.jpg',
      freeze_fail: 'assets/end_freeze_fail.jpg'
    };
    if (S.gameOver && S.ending && ENDING_CG[S.ending.id] && activeDrawer !== 'extract' && activeDrawer !== 'social') {
      return ENDING_CG[S.ending.id];
    }
    if (!activeDrawer && S.gameOver && S.causeId && CAUSE_CG[S.causeId]) {
      return CAUSE_CG[S.causeId];
    }
    const EX_ZONE_BG = {
      hospital: 'assets/ex_hospital.jpg',
      service_area: 'assets/ex_supermarket.jpg',
      cold_chain: 'assets/ex_harbor.jpg',
      subway: 'assets/ex_subway.jpg',
      observatory: 'assets/ex_substation.jpg'
    };
    if (S.extract && EX_ZONE_BG[S.extract.mapId]) return EX_ZONE_BG[S.extract.mapId];
    if (activeDrawer === 'extract') return 'assets/bg_outdoor.jpg';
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
      return '<div class="vn-sprite-wrap is-radio"><img class="vn-sprite" src="assets/char_radio_uncle.jpg" alt="电台老李"></div>';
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
    const isOutdoor = activeDrawer === 'extract' || Boolean(S.extract);
    const roomTemp = typeof S.roomTemp === 'number' ? S.roomTemp : 20;
    const outTemp = typeof S.outTemp === 'number' ? S.outTemp : 5;
    const coldFactor = Math.max(0, Math.min(1, (10 - outTemp) / 70));
    const diff = roomTemp - outTemp;

    glow.style.opacity = String(Math.max(0.18, Math.min(0.88, (mult - 1.0) * 0.46 + 0.26)));
    if (glow.classList) glow.classList.toggle('is-hearth', !isOutdoor && roomTemp >= 16);

    const bg = el('vn-bg');
    if (bg) bg.style.backgroundImage = `url("${pickVnBackground()}")`;

    if (document.body && document.body.classList) {
      document.body.classList.toggle('is-outdoor', isOutdoor);
    }
    const rootStyle = document.documentElement && document.documentElement.style;
    if (rootStyle && rootStyle.setProperty) {
      const frostAlpha = S.phase === 'prep' ? 0 : Math.min(0.56, coldFactor * 0.58 + (isOutdoor ? 0.14 : 0));
      const auroraOn = S.phase === 'extreme' || S.causeId === 'deep_space' || (S.gameOver && S.ending && (S.ending.id === 'truth_master' || S.ending.id === 'anomaly_ascend'));
      const condenseAlpha = (!isOutdoor && diff >= 24) ? Math.min(0.75, (diff - 24) / 40) : 0;
      rootStyle.setProperty('--frost-alpha', frostAlpha.toFixed(2));
      rootStyle.setProperty('--aurora-alpha', auroraOn ? '0.88' : '0');
      rootStyle.setProperty('--condense-alpha', condenseAlpha.toFixed(2));
    }

    snowWind = isOutdoor ? (1.8 + coldFactor * 2.4) : (0.2 + coldFactor * 1.35);
    snowActiveCount = isOutdoor ? 120 : (S.phase === 'prep' ? 42 : Math.round(55 + coldFactor * 55));

    if (HC3.Audio && HC3.Audio.updateScene) {
      HC3.Audio.updateScene(S, activeDrawer);
    }
  }

  function getPrologueBeats() {
    const days = Math.max(1, S.prepDaysInitial || Math.abs(S.day) || 60);
    return [
      {
        title: '冻结的终点',
        text: '上一刻，你还在零下七十度的死寂里发抖。窗框冻裂，暖炉彻底熄灭，整座城市像一座沉默的冰雕，连呼吸都刮着嗓子。'
      },
      {
        title: '突如其来的温热',
        text: '再次吸气时，肺里灌进来的不是刀割般的冷风，而是带着阳光、尘土和旧木头味道的温热空气。你的心脏猛地跳动起来。'
      },
      {
        title: '窗外的寻常午后',
        text: '你撑着床沿坐起身。窗外阳光斜斜落在街角，行道树还没挂霜，楼下传来熟悉的车流声。你颤抖着抓起手机，屏幕上亮着一个早已被你遗忘的日期。'
      },
      {
        title: '刻进骨髓的记忆',
        text: '这不是幻觉。停电、断水、封控、挨饿、门外越来越躁动的敲门声，上一世所有的教训，全都清清楚楚刻在你的脑海里。'
      },
      {
        title: `倒计时：${days} 天`,
        text: `你在心里一遍遍核算完那一天。距离这场吞没一切的极寒降临，还有整整 ${days} 天。这一次，你还有时间。`,
        highlight: `${days} 天`
      }
    ];
  }

  function renderIntroOverlay() {
    if (introMode === 'none') return '';
    if (introMode === 'title') {
      return `
        <div class="vn-intro-overlay title-mode" role="dialog" aria-label="开始游戏">
          <div class="vn-title-card">
            <div class="vn-title-kicker">生存模拟</div>
            <h1 class="vn-title-main">寒潮末日模拟器</h1>
            <p class="vn-title-sub">回到灾难降临之前，在时间耗尽前守住属于你的那一盏暖灯。</p>
            ${(() => {
              const meta = HC3.State.loadMeta();
              const unlocked = Array.isArray(meta.unlockedJobs) ? meta.unlockedJobs : ['ordinary'];
              if (!unlocked.includes(selectedJobId)) selectedJobId = 'ordinary';
              const jobs = HC3.JOBS || [];
              const curJob = jobs.find(j => j.id === selectedJobId) || jobs[0];
              return `
                <div class="vn-job-picker">
                  <div class="vjp-label">前世身份（默认普通人，解锁后永久可选）</div>
                  <div class="vjp-row">
                    ${jobs.map(j => {
                      const ok = unlocked.includes(j.id);
                      const act = selectedJobId === j.id;
                      return `<button class="vjp-chip ${act ? 'active' : ''} ${ok ? '' : 'locked'}" data-pick-job="${j.id}" ${ok ? '' : 'disabled'} title="${ok ? j.desc : j.unlockHint}">
                        ${ok ? '' : '🔒 '}${j.name}
                      </button>`;
                    }).join('')}
                  </div>
                  ${curJob ? `<div class="vjp-desc"><b>${curJob.name}</b> · ${curJob.desc}</div>` : ''}
                </div>`;
            })()}
            <div class="vn-title-actions">
              <button class="btn primary vn-title-btn" id="btn-start-new">开始游戏</button>
              ${hasSavedRun ? '<button class="btn vn-title-btn secondary" id="btn-continue-save">继续存档</button>' : ''}
            </div>
          </div>
        </div>`;
    }
    const beats = getPrologueBeats();
    const idx = Math.max(0, Math.min(beats.length - 1, prologueStep));
    const beat = beats[idx];
    const isLast = idx === beats.length - 1;
    const progressDots = beats.map((_, i) => `<span class="vp-dot ${i <= idx ? 'on' : ''}"></span>`).join('');
    return `
      <div class="vn-intro-overlay prologue-mode" role="dialog" aria-label="重生序章">
        <button class="vn-prologue-skip" id="btn-prologue-skip">跳过序章</button>
        <div class="vn-prologue-card" id="prologue-advance-area">
          <div class="vp-meta">
            <span class="vp-tag">${beat.title}</span>
            <span class="vp-step">${idx + 1} / ${beats.length}</span>
          </div>
          ${beat.highlight ? `<div class="vp-countdown-hero"><span>距离寒潮降临还有</span><b>${beat.highlight}</b></div>${S.anchoredEvent && S.anchoredEvent.title ? `<div class="vp-anchor-badge">前世记忆锚点：<b>「${escapeHtmlLite(S.anchoredEvent.title)}」</b> 将在本局必定重演</div>` : ''}` : ''}
          <p class="vp-text">${beat.text}</p>
          <div class="vp-footer">
            <div class="vp-dots">${progressDots}</div>
            <button class="btn primary vp-next-btn" id="btn-prologue-next">${isLast ? '进入游戏 · 开始筹备' : '继续'}</button>
          </div>
        </div>
      </div>`;
  }

  function render() {
    const app = el('app');
    if (!app || !S) return;
    const prevDrawerBody = document.querySelector && document.querySelector('.vn-drawer-body');
    const savedScroll = prevDrawerBody ? prevDrawerBody.scrollTop : 0;
    const prevPhoneScroll = document.querySelector && document.querySelector('.phone-screen-scroll');
    const savedPhoneScroll = prevPhoneScroll ? prevPhoneScroll.scrollTop : 0;
    if (introMode !== 'none') {
      app.innerHTML = renderIntroOverlay();
      bindIntro();
      return;
    }
    app.innerHTML = `<div class="vn-stage">${renderVnHudLeft()}${renderVnUtilsTop()}${renderVnRail()}${renderVnDialogue()}${renderVnDrawer()}</div>`;
    const newDrawerBody = document.querySelector && document.querySelector('.vn-drawer-body');
    if (newDrawerBody && savedScroll > 0 && activeDrawer === lastRenderedDrawer) newDrawerBody.scrollTop = savedScroll;
    const newPhoneScroll = document.querySelector && document.querySelector('.phone-screen-scroll');
    if (newPhoneScroll && activeDrawer === 'social' && phoneApp === lastPhoneApp && savedPhoneScroll > 0) {
      newPhoneScroll.scrollTop = savedPhoneScroll;
    } else if (newPhoneScroll && phoneApp === 'wechat' && phoneWechatTab === 'chat' && lastPhoneApp !== 'wechat') {
      newPhoneScroll.scrollTop = newPhoneScroll.scrollHeight;
    }
    lastPhoneApp = phoneApp;
    lastRenderedDrawer = activeDrawer;
    updateAmbientGlow();
    bindEvents();
  }

  function buildChronicleText() {
    const e = S.ending;
    const cause = HC3.CAUSES.find(c => c.id === S.causeId);
    const lines = [
      '《寒潮末日模拟器》本局编年史战报',
      `据点名称：${S.bunkerName || '1802 温暖堡垒'}${S.pet ? ` · 宠物：${escapeHtml(S.pet.name)}` : ''}`,
      `结局：${e ? (e.title || e.name) : '进行中'}（Day ${S.day} · 得分 ${S.score}）`,
      `隐藏寒潮成因：${S.causeRevealed && cause ? cause.name : '未完全破译'}（进度 ${S.causeProgress}%）`,
      `反差倍率峰值：${S.psychStats.maxContrast}x · 暖屋时刻：${S.psychStats.contrastPeaks}`,
      `绝境反击：${S.psychStats.slapMoments} · 连环陷阱：${S.psychStats.trapCombos} · 反杀宿敌：${S.psychStats.rivalWins || 0}`,
      `外出探索：成功 ${S.psychStats.extractWins} / 失败 ${S.psychStats.extractFails}`,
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
      `据点名称：${S.bunkerName || '1802 温暖堡垒'}${S.pet ? ` · 宠物：${escapeHtml(S.pet.name)}` : ''}`,
      `结局：${e ? (e.title || e.name) : '进行中'}（Day ${S.day} · 得分 ${S.score}）`,
      `隐藏寒潮成因：${S.causeRevealed && cause ? cause.name : '未完全破译'}（进度 ${S.causeProgress}%）`,
      `反差倍率峰值：${S.psychStats.maxContrast}x · 暖屋时刻：${S.psychStats.contrastPeaks}`,
      `绝境反击：${S.psychStats.slapMoments} · 连环陷阱：${S.psychStats.trapCombos} · 反杀宿敌：${S.psychStats.rivalWins || 0}`,
      `外出探索：成功 ${S.psychStats.extractWins} / 失败 ${S.psychStats.extractFails}`,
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

  function bindIntro() {
    const startBtn = el('btn-start-new');
    if (startBtn) startBtn.onclick = () => {
      S = HC3.State.createState({ jobId: selectedJobId || 'ordinary' });
      activeTab = 'home';
      activeDrawer = null;
      prologueStep = 0;
      introMode = 'prologue';
      if (HC3.State.saveState) HC3.State.saveState(S);
      render();
    };
    document.querySelectorAll('[data-pick-job]').forEach(btn => {
      btn.onclick = () => {
        selectedJobId = btn.getAttribute('data-pick-job') || 'ordinary';
        const meta = HC3.State.loadMeta();
        meta.selectedJobId = selectedJobId;
        HC3.State.saveMeta(meta);
        render();
      };
    });
    const contBtn = el('btn-continue-save');
    if (contBtn) contBtn.onclick = () => {
      introMode = 'none';
      render();
    };
    const finishPrologue = () => {
      const days = Math.max(1, S.prepDaysInitial || Math.abs(S.day) || 60);
      introMode = 'none';
      render();
      toast(`距离极寒降临还有 ${days} 天，抓紧时间筹备！`);
    };
    const skipBtn = el('btn-prologue-skip');
    if (skipBtn) skipBtn.onclick = (e) => { e.stopPropagation(); finishPrologue(); };
    const nextStep = () => {
      const beats = getPrologueBeats();
      if (prologueStep < beats.length - 1) {
        prologueStep++;
        render();
      } else {
        finishPrologue();
      }
    };
    const nextBtn = el('btn-prologue-next');
    if (nextBtn) nextBtn.onclick = (e) => { e.stopPropagation(); nextStep(); };
    const area = el('prologue-advance-area');
    if (area) area.onclick = nextStep;
  }

  function bindEvents() {
    if (el('btn-audio-toggle')) {
      el('btn-audio-toggle').onclick = () => {
        if (HC3.Audio) HC3.Audio.unlock();
        audioVolOpen = !audioVolOpen;
        render();
      };
    }
    if (el('btn-audio-mode')) {
      el('btn-audio-mode').onclick = () => {
        if (HC3.Audio) { HC3.Audio.unlock(); HC3.Audio.cyclePreset ? HC3.Audio.cyclePreset() : HC3.Audio.toggle(); }
        render();
      };
    }
    const volSlider = el('audio-volume-slider');
    if (volSlider) {
      const syncAudioIcon = () => {
        const btn = el('btn-audio-toggle');
        if (!btn) return;
        const v = Number(volSlider.value);
        const preset = (HC3.Audio && HC3.Audio.getPreset) ? HC3.Audio.getPreset() : 'standard';
        const audible = preset !== 'mute' && v > 0;
        btn.innerHTML = vnIcon(audible ? 'soundOn' : 'soundOff');
        btn.setAttribute('aria-label', `环境音音量：${v}%`);
      };
      volSlider.oninput = () => {
        const v = Number(volSlider.value);
        if (HC3.Audio && HC3.Audio.setVolume) HC3.Audio.setVolume(v / 100);
        if (HC3.Audio && HC3.Audio.unlock) HC3.Audio.unlock();
        const num = el('audio-volume-num');
        if (num) num.textContent = `${v}%`;
        syncAudioIcon();
      };
    }
    if (el('btn-export-chronicle')) el('btn-export-chronicle').onclick = exportChronicle;
    if (el('btn-copy-chronicle')) el('btn-copy-chronicle').onclick = copyChronicle;
    document.querySelectorAll('[data-cell-info]').forEach(cell => cell.onclick = () => toast(cell.dataset.cellInfo));
    if (el('btn-rename-bunker')) el('btn-rename-bunker').onclick = () => {
      const n = window.prompt('给你的安全屋起个专属名字：', S.bunkerName || '1802 温暖堡垒');
      if (n && n.trim()) {
        S.bunkerName = n.trim().slice(0, 18);
        const m = HC3.State.loadMeta(); m.bunkerName = S.bunkerName; HC3.State.saveMeta(m);
        toast(`安全屋已更名为：${escapeHtml(S.bunkerName)}`);
        saveAndRender();
      }
    };
    if (el('btn-rename-pet')) el('btn-rename-pet').onclick = () => {
      if (!S.pet) return;
      const n = window.prompt('给你的毛孩子起个新名字：', S.pet.name || '雪獒');
      if (n && n.trim()) {
        S.pet.name = n.trim().slice(0, 12);
        const m = HC3.State.loadMeta(); m.petName = S.pet.name; HC3.State.saveMeta(m);
        toast(`宠物已更名为：${escapeHtml(S.pet.name)}`);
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
    if (el('btn-close-phone')) el('btn-close-phone').onclick = () => { activeDrawer = null; render(); };
    if (el('btn-fullscreen-landscape')) el('btn-fullscreen-landscape').onclick = async () => {
      const docEl = document.documentElement;
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      try {
        if (!isFs) {
          if (docEl.requestFullscreen) await docEl.requestFullscreen();
          else if (docEl.webkitRequestFullscreen) docEl.webkitRequestFullscreen();
          if (screen.orientation && screen.orientation.lock) {
            try { await screen.orientation.lock('landscape'); } catch (_) {}
          }
          if (window.innerHeight > window.innerWidth) {
            toast('若未自动横屏，请将手机横向旋转以获得完整 PC 同款界面');
          }
        } else {
          if (document.exitFullscreen) await document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          if (screen.orientation && screen.orientation.unlock) {
            try { screen.orientation.unlock(); } catch (_) {}
          }
        }
      } catch (_) {
        toast('当前浏览器不支持自动全屏，请旋转手机横屏游玩');
      }
      render();
    };
    document.querySelectorAll('[data-phone-app]').forEach(btn => btn.onclick = () => {
      const target = btn.getAttribute('data-phone-app');
      if (!target) return;
      if (target !== 'home' && target !== 'recents') {
        phoneRecentApps = [target, ...phoneRecentApps.filter(id => id !== target)].slice(0, 6);
      }
      phoneApp = target;
      render();
    });
    document.querySelectorAll('[data-phone-wc-tab]').forEach(btn => btn.onclick = () => {
      phoneWechatTab = btn.getAttribute('data-phone-wc-tab') || 'chat';
      render();
    });
    document.querySelectorAll('[data-phone-close-recent]').forEach(btn => btn.onclick = (ev) => {
      ev.stopPropagation();
      const target = btn.getAttribute('data-phone-close-recent');
      phoneRecentApps = phoneRecentApps.filter(id => id !== target);
      render();
    });
    if (el('btn-phone-clear-recents')) el('btn-phone-clear-recents').onclick = () => {
      phoneRecentApps = [];
      render();
    };
    document.querySelectorAll('[data-phone-nav]').forEach(btn => btn.onclick = () => {
      const act = btn.getAttribute('data-phone-nav');
      if (act === 'home') {
        phoneApp = 'home';
      } else if (act === 'recents') {
        phoneApp = phoneApp === 'recents' ? 'home' : 'recents';
      } else if (act === 'back') {
        if (phoneApp !== 'home') phoneApp = 'home';
        else activeDrawer = null;
      }
      render();
    });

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
      if (res.ok && res.mult >= 1.5) showContrastBanner(res.mult, '暖屋反差享受');
      toast(res.ok ? `暖屋安心加成 ${res.mult}x！SAN+${res.sanGain}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-rot]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.rot.split(':');
      const grid = g === 'stash' ? S.stash : g === 'pocket' ? S.pocket : S.bag;
      const ok = HC3.Grid && HC3.Grid.rotateItem ? HC3.Grid.rotateItem(grid, +uid) : false;
      toast(ok ? '已旋转 90°' : '当前位置空间不足，无法旋转');
      saveAndRender();
    });
    document.querySelectorAll('[data-perk]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine && HC3.Engine.buyLegacyPerk ? HC3.Engine.buyLegacyPerk(btn.dataset.perk) : { ok: false, msg: '暂不可兑换' };
      toast(res.ok ? `已解锁继承天赋：${res.perk.name}` : res.msg);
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
    document.querySelectorAll('[data-stance]').forEach(btn => btn.onclick = () => {
      const r = HC3.Extract.setStance(S, btn.dataset.stance);
      if (r.ok) toast(`已切换为：${(HC3.Extract.STANCES[r.stance] || {}).label || r.stance}`);
      saveAndRender();
    });
    document.querySelectorAll('[data-track-recipe]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.trackRecipe;
      S.trackedRecipeId = S.trackedRecipeId === id ? null : id;
      toast(S.trackedRecipeId ? '已追踪缺料！前往探索地图查看高亮区域' : '已取消配方追踪');
      saveAndRender();
    });
    document.querySelectorAll('[data-quick-use]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.quickUse;
      let gName = 'bag', found = S.bag && S.bag.items.find(it => it.id === id);
      if (!found && S.pocket) { gName = 'pocket'; found = S.pocket.items.find(it => it.id === id); }
      if (!found) { toast('随身背包中没有该消耗品'); return; }
      const r = HC3.Engine.useItem(S, gName, found.uid);
      toast(r.ok ? `已使用 ${(HC3.ITEMS[id] || {}).name || id}` : r.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-enc]').forEach(btn => btn.onclick = () => {
      const res = HC3.Extract.resolveEncounter(S, btn.dataset.enc);
      if (!res.ok) toast(res.msg || '当前无法执行该动作');
      else if (res.result === 'win') toast(res.isRival ? '反杀宿敌！获得密函与赏金' : '击退敌人！战利品已入包');
      else if (res.result === 'flee' || res.result === 'bribe') toast(res.result === 'bribe' ? '扔出物资引开注意，成功脱身！' : '成功脱战！');
      else if (res.result === 'dead') toast('重伤不治，倒在了风雪中...');
      else if (res.result === 'hit' || res.result === 'trade') toast(res.dmg > 0 ? `受击 -${res.dmg} HP` : '交锋未受伤');
      saveAndRender();
    });
    document.querySelectorAll('[data-gate]').forEach(btn => btn.onclick = () => {
      const res = HC3.Extract.attemptGate(S, btn.dataset.gate);
      toast(res.ok ? (res.success ? `撤离成功！带回 ${res.lootCount} 件物资` : res.msg) : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-job-skill]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.useJobSkill(S, btn.dataset.jobSkill);
      toast(res.msg || (res.ok ? '技能施展成功！' : '无法使用'));
      saveAndRender();
    });
    document.querySelectorAll('[data-charge]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.chargeBattery(S, btn.dataset.charge);
      toast(res.msg || (res.ok ? '充电完成！' : '无法充电'));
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
      const res = HC3.Engine.nextDay(S); if (HC3.Audio) { if (S.gameOver) HC3.Audio.playEnding(); else if (S.hp < 35 || S.san < 35 || S.roomTemp < 8) HC3.Audio.playWarn(); }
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
    if (stepBtn) stepBtn.onclick = () => { const r = HC3.Extract.stepExplore(S); if (r && !r.ok) toast(r.msg || '无法推进'); saveAndRender(); };
    const deepBtn = el('btn-ex-deep');
    if (deepBtn) deepBtn.onclick = () => { const r = HC3.Extract.goDeeper(S); if (r && !r.ok) toast(r.msg || '无法深入'); saveAndRender(); };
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
    const resetBtn = el('btn-reset-run');
    if (resetBtn) resetBtn.onclick = () => {
      if (!window.confirm || window.confirm('确定要放弃当前进度并开启新轮回吗？')) {
        S = HC3.State.createState();
        activeTab = 'home'; activeDrawer = null; prologueStep = 0; introMode = 'prologue';
        saveAndRender();
      }
    };
    document.querySelectorAll('[data-anchor-event]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-anchor-event');
        const ev = (HC3.EVENTS || []).find(x => x.id === id);
        if (!ev) return;
        const meta = HC3.State.loadMeta();
        meta.anchoredEvent = { id: ev.id, title: ev.title, phase: ev.phase || 'prep' };
        HC3.State.saveMeta(meta);
        toast(`已刻入记忆：「${ev.title}」将在下一世必定发生！`);
        render();
      };
    });
    const clearAnc = el('btn-clear-anchor');
    if (clearAnc) clearAnc.onclick = () => {
      const meta = HC3.State.loadMeta();
      meta.anchoredEvent = null;
      HC3.State.saveMeta(meta);
      toast('已取消记忆锚点锁定');
      render();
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
      activeTab = 'home'; activeDrawer = null; prologueStep = 0; introMode = 'prologue';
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
    const flakes = Array.from({ length: 120 }, () => ({
      x: Math.random() * c.width, y: Math.random() * c.height,
      r: 0.9 + Math.random() * 2.4, vx: -0.2 + Math.random() * 0.6, vy: 0.7 + Math.random() * 1.4
    }));
    const tick = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = 'rgba(220,240,255,0.74)';
      const count = Math.min(flakes.length, snowActiveCount);
      for (let i = 0; i < count; i++) {
        const f = flakes[i];
        f.x += f.vx + snowWind; f.y += f.vy + snowWind * 0.35;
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
    const saved = HC3.State.loadState();
    hasSavedRun = Boolean(saved && !saved.gameOver);
    S = saved || HC3.State.createState();
    introMode = 'title';
    prologueStep = 0;
    initSnow();
    render();
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && activeDrawer) {
        if (activeDrawer === 'social' && phoneApp !== 'home') { phoneApp = 'home'; render(); return; }
        activeDrawer = null; render(); return;
      }
      if (!activeDrawer && S.currentEvent && ['1', '2', '3', '4'].includes(e.key)) {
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
