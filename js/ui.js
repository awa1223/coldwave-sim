// 《寒潮末日模拟器 v32.8》视觉小说混搭视图控制器（A暖屋窗景+左下对话框 + B右侧五图标侧边栏）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  let S = null;
  let activeTab = 'home'; // legacy fallback
  let activeDrawer = null;
  let outMode = 'hub';
  let bsOverlay = null;
  let outTab = 'all'; // all | near | district | far
  let shopCat = 'all';
  let invRightTab = 'items'; // items | craft
  const invListFilter = { bag: 'all', stash: 'all' };
  const invListSelected = { bag: null, stash: null };
  const invDropConfirm = { bag: null, stash: null };
  let dragPayload = null;
  let currentRoom = 'living'; // storage | living | workbench | comm | bedroom
  let titleCodexOpen = false;
  let lastRenderedDrawer = null; // null | bunker | inv | extract | social | ability | history | prep
  let codexFilter = 'all'; // all | unlocked | locked
  let phoneApp = 'home'; // home | wechat | news | weather | market | radio | notes | recents
  let phoneWechatTab = 'chat'; // chat | contacts
  let phoneWechatPeer = null; // null | 'group' | 'wang' | 'chen' | 'anon'
  let phoneNewsTab = 'news';
  let phoneNewsCat = 'all';
  let phoneNewsArticleId = null;
  let phoneLoanTerm = 6; // 3 | 6 | 12
  let phoneMtCat = 'all'; // all | meal | dish | drink | hotpot
  let phoneMtSearch = '';
  let phoneShadeOpen = false;
  let phoneShadeTab = 'control'; // notif | control
  let phoneBrightness = 100;
  let phoneBannerMsg = '';
  let phoneBannerTimer = null;
  const phoneScrollMemo = {};
  function showPhoneBanner(msg) {
    phoneBannerMsg = String(msg || '');
    if (phoneBannerTimer) clearTimeout(phoneBannerTimer);
    phoneBannerTimer = setTimeout(() => {
      phoneBannerMsg = '';
      const b = document.getElementById('phone-push-banner');
      if (b) b.remove();
    }, 2400);
  }
  let phoneRecentApps = ['wechat', 'news'];
  let lastPhoneApp = 'home';
  const PHONE_LAYOUT_KEY = 'hc3_phone_layout_v4';
  const DEFAULT_PHONE_GRID = ['wechat', 'news', 'weather', 'market', 'stocks', 'loan', 'meituan'];
  const DEFAULT_PHONE_DOCK = ['power', 'history', 'settings'];
  const ALL_PHONE_APPS = [...DEFAULT_PHONE_GRID, ...DEFAULT_PHONE_DOCK];
  const MAX_PHONE_DOCK = 4;
  let phoneLayout = loadPhoneLayout();
  let phoneSuppressClickUntil = 0;

  function loadPhoneLayout() {
    try {
      const raw = localStorage.getItem(PHONE_LAYOUT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.grid) && Array.isArray(parsed.dock)) {
          const norm = id => (id === 'radio' ? 'news' : id);
          const seen = new Set();
          const dock = [];
          for (const rawId of parsed.dock) {
            const id = norm(rawId);
            if (ALL_PHONE_APPS.includes(id) && !seen.has(id) && dock.length < MAX_PHONE_DOCK) {
              seen.add(id);
              dock.push(id);
            }
          }
          const grid = [];
          for (const rawId of parsed.grid) {
            const id = norm(rawId);
            if (ALL_PHONE_APPS.includes(id) && !seen.has(id)) {
              seen.add(id);
              grid.push(id);
            }
          }
          for (const id of ALL_PHONE_APPS) {
            if (!seen.has(id)) { seen.add(id); grid.push(id); }
          }
          return { grid, dock };
        }
      }
    } catch (_) {}
    return { grid: DEFAULT_PHONE_GRID.slice(), dock: DEFAULT_PHONE_DOCK.slice() };
  }

  function savePhoneLayout() {
    try { localStorage.setItem(PHONE_LAYOUT_KEY, JSON.stringify(phoneLayout)); } catch (_) {}
  }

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
    battery_aa: 'assets/icons/battery_pack.png',
    pork_can: 'assets/icons/can_food.png',
    luncheon_meat: 'assets/icons/can_food.png',
    cocoa: 'assets/icons/hot_tea.png',
    hot_milktea: 'assets/icons/hot_tea.png',
    antibiotic: 'assets/icons/medkit.png',
    ibuprofen: 'assets/icons/medkit.png',
    cold_medicine: 'assets/icons/medkit.png',
    crank_light: 'assets/icons/oil_lantern.png',
    heat_pad: 'assets/icons/wool_blanket.png',
    foil_blanket: 'assets/icons/wool_blanket.png',
    crowbar: 'assets/icons/crowbar.png',
    smoke_bomb: 'assets/icons/smoke_bomb.png',
    flare: 'assets/icons/flare_gun.png',
    diesel_can: 'assets/icons/diesel_can.png',
    bow: 'assets/icons/combat_knife.png',
    jacket: 'assets/icons/winter_armor.png',
    suture_kit: 'assets/icons/bandage.png',
    gauze_roll: 'assets/icons/bandage.png',
    radio_mil: 'assets/icons/shortwave_radio.png',
    black_box: 'assets/icons/gold_bar.png',
    amber_fossil: 'assets/icons/gold_bar.png',
    clue_fragment: 'assets/icons/gold_bar.png'
  };

  // Fallback crisp vector icons for items prone to missing Unicode 13+ glyphs on Windows
  const ITEM_ICON_SVG = {
    coal_bag: '<svg class="inv-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h8l1.2 2.5L20 12c.7 3.8-.5 7.5-3.2 8.8H7.2C4.5 19.5 3.3 15.8 4 12l2.8-4.5L8 5z" fill="#2c3340" stroke="#7c8ea6" stroke-width="1.3"/><path d="M7.5 8h9" stroke="#f3a446" stroke-width="1.6" stroke-linecap="round"/><circle cx="9.8" cy="14" r="1.4" fill="#151921"/><circle cx="13.8" cy="13.2" r="1.6" fill="#1a202b"/><circle cx="12" cy="16.4" r="1.5" fill="#12161d"/><circle cx="14.6" cy="16.2" r="0.8" fill="#f3a446" opacity="0.85"/></svg>',
    hot_water_bottle: '<svg class="inv-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 3h5v2.2L13.6 7h-3.2l-.9-1.8V3z" fill="#d9a066" stroke="#f4d5a6" stroke-width="0.9"/><rect x="6" y="7" width="12" height="14" rx="4.5" fill="#b84a4a" stroke="#f29a8f" stroke-width="1.2"/><path d="M8.5 12h7M8.5 15h7M8.5 18h7" stroke="rgba(255,230,220,0.4)" stroke-width="1.1" stroke-linecap="round"/></svg>',
    nylon_rope: '<svg class="inv-icon-svg" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="12" rx="7.5" ry="5.5" fill="none" stroke="#8ab8d8" stroke-width="2.1"/><ellipse cx="12" cy="12" rx="4.5" ry="3.2" fill="none" stroke="#c8e4f7" stroke-width="1.5"/><path d="M16 16.4l3.5 2.4" stroke="#8ab8d8" stroke-width="2.1" stroke-linecap="round"/></svg>'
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
    if (png) return `<img class="inv-icon-img" src="${png}" alt="">`;
    const svg = ITEM_ICON_SVG[id];
    if (svg) return svg;
    return fallback || '📦';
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

  function fmtDay(d) {
    const n = Number(d);
    if (!Number.isFinite(n)) return String(d);
    if (n < 0) return `倒计时 ${Math.abs(n)} 天`;
    if (n === 0) return '极寒第 0 天';
    return `第 ${n} 天`;
  }

  function fmtDayShort(d) {
    const n = Number(d);
    if (!Number.isFinite(n)) return String(d);
    return n < 0 ? `前${Math.abs(n)}天` : `第${n}天`;
  }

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
          <div class="sub">${fmtDay(S.day)} · ${phaseLabel} · ${S.bunkerName || "1802 温暖堡垒"} · 门外 ${S.outTemp}℃ vs 门内 ${S.roomTemp}℃（温差倍率 ${mult}x）</div>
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
        <p class="muted">最终生存至 ${fmtDay(S.day)} · 结算得分 ${S.score} · 温差倍率峰值 ${S.psychStats.maxContrast}x · 绝境反击 ${S.psychStats.slapMoments} 次 · 连环陷阱 ${S.psychStats.trapCombos} 次 · 反杀宿敌 ${S.psychStats.rivalWins || 0} 次 · 连锁续集 ${S.psychStats.sequelHits || 0} 次 · 成因专章 ${S.psychStats.causeEventHits || 0} 次 · 热工坊 ${S.psychStats.thermalCrafts || 0} 次 · 拍卖成交 ${S.psychStats.auctionWins || 0} 次 · 宠物觉醒技 ${S.psychStats.petSkills || 0} 次</p>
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
        <h3>黄金筹备期（灾前 ${Math.max(1, S.prepDaysInitial || Math.abs(S.day) || 60)} 天）：变现与备货</h3>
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
            <button class="btn primary" id="btn-next-day" ${S.gameOver || S.currentEvent || S.extract ? 'disabled' : ''}>推进至下一天（${fmtDay(S.day + 1)}）</button>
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
        <h3>设施概况</h3>
        <div class="muted">完整行动记录与生存曲线请打开右侧【手机 → 生存日志】。</div>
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
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0">安全屋设施状态总览</h3>
          <span class="muted" style="font-size:0.76rem">点击下方入口或直接在各房间内点击对应家具操作</span>
        </div>
        <div class="bunker-overview-grid">
          ${[
            ['door', 'furn_door', '客厅 · 1802 防盗门'],
            ['wall', 'furn_wall', '储藏间 · 墙体与窗户'],
            ['power', 'furn_power', '工作台 · 配电箱储能'],
            ['heat', 'furn_stove', '客厅 · 铸铁暖炉'],
            ['vent', 'furn_stove', '客厅 · 暖炉与排气口'],
            ['life', 'furn_sofa', '客厅 · 沙发与电视']
          ].map(([k, dr, loc]) => {
            const line = HC3.BUNKER_LINES[k];
            const cur = S.bunker[k] || 0;
            const curLv = line.levels[cur];
            return `<button class="bunker-ov-card" data-drawer="${dr}">
              <div class="row-wrap" style="justify-content:space-between">
                <b>${line.name}</b>
                <span class="badge ${cur >= 3 ? 'ok' : 'warm'}">T${cur}</span>
              </div>
              <div class="muted" style="font-size:0.74rem;margin:4px 0">${curLv.name}</div>
              <div class="tier-bar"><div class="tier-bar-fill" style="width:${Math.round((cur / (line.levels.length - 1)) * 100)}%"></div></div>
              <div class="bunker-ov-loc">前往：${loc}</div>
            </button>`;
          }).join('')}
        </div>
      </div>`;
  }

  function renderUpgradeLineCard(k) {
    const line = HC3.BUNKER_LINES[k];
    if (!line) return '';
    const cur = S.bunker[k] || 0;
    const curLv = line.levels[cur];
    const next = line.levels[cur + 1];
    return `
      <div class="card frost" style="margin-bottom:10px">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
          <b>${line.name} · T${cur} ${curLv.name}</b>
          ${next ? `<button class="btn primary" data-upgrade="${k}">升级 T${cur + 1}（¥${next.cost.toLocaleString()}）</button>` : '<span class="badge ok">已满级</span>'}
        </div>
        <div class="tier-bar"><div class="tier-bar-fill" style="width:${Math.round((cur / (line.levels.length - 1)) * 100)}%"></div></div>
        ${next && next.mat && Object.keys(next.mat).length ? `<div class="muted" style="margin-top:4px;font-size:0.74rem;color:#fbbf24">所需稀有材料：${Object.entries(next.mat).map(([id, q]) => `${(HC3.ITEMS[id] || {}).name || id} ×${q}（拥有 ${HC3.Grid.countItem(S, id)}）`).join(' / ')}</div>` : ''}
        <div class="muted" style="margin-top:4px">${next ? `下一阶：${next.name} · ${next.desc}` : curLv.desc}</div>
      </div>`;
  }

  function renderFurnPower() {
    const price = HC3.Engine.getDieselGenPrice(S);
    const hasGen = !!S.hasDieselGen;
    const dFuel = HC3.Grid.countItem(S, 'diesel_fuel') + HC3.Grid.countItem(S, 'diesel_can');
    const maxBat = S.maxBattery || 100;
    const bat = Math.max(0, Math.round(S.battery || 0));
    const batPct = Math.round((bat / maxBat) * 100);
    const gridLabel = S.powerLvl === 'L1' ? '市电已断' : (S.powerLvl === 'L3' ? '市电正常' : '市电限电');
    return `
      <div class="card ${batPct <= 20 ? 'warm' : 'frost'}" style="margin-bottom:10px">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
          <b>安全屋蓄电池</b>
          <span class="badge ${batPct <= 20 ? 'bad' : 'ok'}">${batPct}%（${bat}/${maxBat} · ${gridLabel}）</span>
        </div>
        ${renderChargeActionsHtml()}
      </div>
      ${renderUpgradeLineCard('power')}
      <div class="card ${hasGen ? 'warm' : ''}" style="margin-bottom:10px">
        <div class="row-wrap" style="justify-content:space-between;margin-bottom:6px">
          <b>储藏间 · 便携式柴油发电机</b>
          ${hasGen ? '<span class="badge ok">已安装</span>' : `<button class="btn primary" id="btn-buy-gen">购买安装（¥${price.toLocaleString()}）</button>`}
        </div>
        <div class="muted" style="font-size:0.78rem;margin-bottom:6px">${hasGen ? `已接入配电箱并显示在【储藏间】右下角。可用柴油燃料：${dFuel} 份（备用燃料 ${S.fuel || 0}）。` : '购买后出现在【储藏间】右下角，通过电缆与配电箱联动，消耗高标号柴油稳定发电与供暖。'}</div>
        ${hasGen ? `<button class="btn primary" id="btn-run-gen">加注柴油启动发电（安全屋 +28% / 室温 +3℃）</button>` : ''}
      </div>`;
  }

  function renderFurnStove() {
    const hs = HC3.Engine.ensureHeatSources(S);
    const rows = [
      ['stove', '铸铁火炉采暖', '燃烧煤炭/燃料，升温快。'],
      ['electric', '电暖器辅热', '消耗蓄电池/发电机电力（每夜 -6 电，室温 +2.5℃），零废气。'],
      ['radiator', '全屋循环暖气', '筹备期走市政供暖，断电后耗电运行（室温 +2.0℃）。']
    ];
    return `
      ${renderUpgradeLineCard('heat')}
      <div class="card" style="margin-bottom:10px">
        <h3 style="margin:0 0 8px">多源供暖开关</h3>
        ${rows.map(([k, title, desc]) => `
          <div class="bar-item" style="margin-bottom:6px">
            <div class="row-wrap" style="justify-content:space-between">
              <b>${title}</b>
              <button class="btn ${hs[k] ? 'primary' : ''}" data-heat-toggle="${k}">${hs[k] ? '运行中' : '已关闭'}</button>
            </div>
            <div class="muted" style="font-size:0.74rem">${desc}</div>
          </div>`).join('')}
      </div>
      ${renderUpgradeLineCard('vent')}
    `;
  }

  function renderFurnDoor() {
    return `
      ${renderUpgradeLineCard('door')}
      <div class="card" style="margin-bottom:10px">
        <h3>门外防卫陷阱与连招</h3>
        <div class="row-wrap">
          ${HC3.TRAPS.map(t => {
            const has = S.trapsInstalled.includes(t.id);
            return `<button class="btn ${has ? 'frost' : ''}" data-trap="${t.id}" ${has ? 'disabled' : ''}>${t.name}${has ? '（已布置）' : ` ¥${t.cost}`}</button>`;
          }).join('')}
        </div>
      </div>
      <div class="card">
        <div class="row-wrap" style="justify-content:space-between">
          <span class="muted">准备好了可以直接从 1802 防盗门出发</span>
          <button class="btn primary" data-drawer="extract">开门外出</button>
        </div>
      </div>`;
  }

  function renderFurnSofa() {
    const mult = HC3.Engine.getContrastMultiplier(S);
    return `
      ${renderUpgradeLineCard('life')}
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
      </div>`;
  }

  
  function ensureEquip() {
    if (!S.equip || typeof S.equip !== 'object') S.equip = { head: null, body: null, hand: null, light: null };
    return S.equip;
  }

  function equipSlotForItem(def) {
    if (!def) return null;
    const id = def.id || '';
    const tags = def.tags || [];
    if (id === 'jacket' || tags.includes('armor') || tags.includes('cloth')) return 'body';
    if (id === 'crowbar' || id === 'bow' || id === 'shear' || tags.includes('weapon') || tags.includes('tool')) return 'hand';
    if (id === 'crank_light' || id === 'flare' || tags.includes('light')) return 'light';
    if (id === 'heat_pad' || tags.includes('head')) return 'head';
    return null;
  }

  const EQUIP_SLOTS = [
    // 左侧 3 格：穿戴与手持
    { key: 'coat',   label: '防寒外套', cls: 'mc-slot-armor' },
    { key: 'inner',  label: '贴身保暖', cls: 'mc-slot-armor' },
    { key: 'hand',   label: '手持防卫', cls: 'mc-slot-armor' },
    // 右侧 3 格：照明、战术与奇物
    { key: 'light',  label: '随身照明', cls: 'mc-slot-extra' },
    { key: 'tactic', label: '战术应急', cls: 'mc-slot-extra' },
    { key: 'relic',  label: '奇物通讯', cls: 'mc-slot-extra' }
  ];
  const EQUIP_SLOT_KEYS = EQUIP_SLOTS.map(s => s.key);

  function ensureEquip() {
    if (!S.equip || typeof S.equip !== 'object') S.equip = {};
    EQUIP_SLOT_KEYS.forEach(k => {
      if (!Object.prototype.hasOwnProperty.call(S.equip, k)) S.equip[k] = null;
    });
    return S.equip;
  }

  function isEquippable(def) {
    if (!def) return false;
    return !!(def.equipSlot && EQUIP_SLOT_KEYS.includes(def.equipSlot));
  }

  function equipSlotForItem(def) {
    if (!def || !def.equipSlot || !EQUIP_SLOT_KEYS.includes(def.equipSlot)) return null;
    return def.equipSlot;
  }

  function equipSlotLabel(key) {
    const def = EQUIP_SLOTS.find(s => s.key === key);
    return def ? def.label : key;
  }

  const INV_FILTER_TABS = [
    ['all', '全部'],
    ['food', '食物'],
    ['med', '医疗'],
    ['equip', '装备'],
    ['tool', '工具'],
    ['mat', '材料']
  ];
  const INV_CAT_LABEL = {
    food: '食物',
    med: '医疗',
    equip: '装备',
    tool: '工具',
    mat: '材料'
  };

  function isUsableItem(def) {
    if (!def) return false;
    if (['clue_fragment', 'black_box', 'anomaly_core', 'amber_fossil'].includes(def.id)) return true;
    if (def.cat === 'energy' && (def.fuel || def.power)) return true;
    if (!['food', 'luxury', 'med'].includes(def.cat)) return false;
    if (['jacket', 'down_vest', 'wool_socks', 'hot_water_bottle'].includes(def.id)) return false;
    return Boolean(def.food || def.water || def.hp || def.san || def.temp || def.wet || def.hygge);
  }

  function invCatOf(def) {
    if (!def) return 'mat';
    if (def.cat === 'food' || def.cat === 'luxury') return 'food';
    if (def.cat === 'tool') return 'tool';
    if (def.cat === 'med' && def.id !== 'jacket') return 'med';
    if (isEquippable(def)) return 'equip';
    return 'mat';
  }

  function invEffectSummary(def) {
    if (!def) return [];
    const parts = [];
    if (def.food) parts.push(`饱食 ${def.food > 0 ? '+' : ''}${def.food}`);
    if (def.water) parts.push(`水分 ${def.water > 0 ? '+' : ''}${def.water}`);
    if (def.hp) parts.push(`健康 ${def.hp > 0 ? '+' : ''}${def.hp}`);
    if (def.san) parts.push(`SAN ${def.san > 0 ? '+' : ''}${def.san}`);
    if (def.temp) parts.push(`体温 ${def.temp > 0 ? '+' : ''}${def.temp}°C`);
    if (def.fuel) parts.push(`燃料 +${def.fuel}`);
    if (def.power) parts.push(`电量 +${def.power}%`);
    if (def.clue) parts.push(`线索 +${def.clue}%`);
    return parts;
  }

  function invWarnTags(def) {
    if (!def || !Array.isArray(def.tags)) return [];
    const out = [];
    if (def.tags.includes('wet_bad')) out.push('怕潮');
    if (def.tags.includes('freeze_bad')) out.push('怕冻');
    if (def.tags.includes('fragile')) out.push('易碎');
    if (def.tags.includes('warm') || def.tags.includes('heater')) out.push('发热');
    return out;
  }

  function renderVisualGrid(grid, gName) {
    const gn = gName || 'bag';
    const mapByUid = {};
    for (const it of grid.items) mapByUid[it.uid] = it;
    const tm = HC3.Grid.getThermalMap ? HC3.Grid.getThermalMap(grid) : { warmedUids: new Set(), coldRiskUids: new Set() };
    const selKey = invListSelected[gn] || null;
    let cells = '';
    for (let y = 0; y < grid.rows; y++) {
      for (let x = 0; x < grid.cols; x++) {
        const uid = grid.cells[y][x];
        const it = uid ? mapByUid[uid] : null;
        const def = it ? HC3.ITEMS[it.id] : null;
        const gKey = it ? `${it.id}:${it.frozen ? 1 : 0}` : '';
        const isSel = it && selKey === gKey;
        const warm = def && (def.tags.includes('warm') || def.tags.includes('heater'));
        const isWarmed = it && tm.warmedUids.has(it.uid);
        const isCold = it && tm.coldRiskUids.has(it.uid);
        const cls = it
          ? (warm ? 'inv-cell warm' : isWarmed ? 'inv-cell shielded' : isCold ? 'inv-cell coldrisk' : 'inv-cell filled') + (isSel ? ' is-selected' : '')
          : 'inv-cell';
        const icon = def && it.x === x && it.y === y ? renderItemGlyph(it.id, def.icon) : '';
        const status = isWarmed ? '(热源护体)' : isCold ? '(怕冻!)' : it && it.frozen ? '(结冰)' : '';
        const title = def ? `${def.name}${status}（点击查看操作，可拖拽移动）` : '空格（拖入物品放置）';
        const bg = warm ? 'background:rgba(255,179,71,0.28);border-style:solid;border-color:#ffb347;'
          : isWarmed ? 'background:rgba(91,228,155,0.20);border-style:solid;border-color:#5be49b;'
          : isCold ? 'background:rgba(255,107,107,0.20);border-style:solid;border-color:#ff6b6b;'
          : 'background:rgba(96,197,255,0.2);border-style:solid;border-color:#60c5ff;';
        const dragAttr = it ? `draggable="true" data-drag-src="${gn}:${it.uid}"` : '';
        const selectAttr = it ? `data-select-cell="${gn}:${gKey}"` : 'data-cell-info="空格子（可拖入物品存放）"';
        cells += `<div class="${cls}" ${dragAttr} ${selectAttr} data-drop-cell="${gn}:${x}:${y}" title="${title}" style="display:flex;align-items:center;justify-content:center;font-size:1.1rem;cursor:${it ? 'grab' : 'pointer'};${it ? bg : ''}">${icon}</div>`;
      }
    }
    return `<div class="inv-grid-wrap"><div class="inv-grid" style="--grid-cols:${grid.cols};margin-bottom:8px">${cells}</div></div>`;
  }

  function getGridCapacity(grid) {
    const total = (grid.cols || 6) * (grid.rows || 5);
    let used = 0;
    if (Array.isArray(grid.cells)) {
      for (const row of grid.cells) {
        for (const c of row) if (c) used++;
      }
    } else {
      for (const it of (grid.items || [])) {
        const def = HC3.ITEMS[it.id];
        if (def) used += (def.w || 1) * (def.h || 1);
      }
    }
    return { used, total, pct: total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0 };
  }

  function renderInvCapacityBar(grid, gName) {
    const cap = getGridCapacity(grid);
    const weight = HC3.Grid.getWeight(grid, S).toFixed(1);
    const hasStasis = S && Array.isArray(S.abilities) && S.abilities.some(a => a && a.id === 'stasis_space');
    const hasInf = S && Array.isArray(S.abilities) && S.abilities.some(a => a && a.id === 'batch_store');
    const hasPawn = S && Array.isArray(S.abilities) && S.abilities.some(a => a && a.id === 'pawn_system');
    const tm = HC3.Grid.getThermalMap ? HC3.Grid.getThermalMap(grid) : { warmedUids: new Set(), coldRiskUids: new Set() };
    const coldCount = hasStasis ? 0 : tm.coldRiskUids.size;
    const warmCount = tm.warmedUids.size;
    const barCls = cap.pct >= 95 ? 'is-full' : cap.pct >= 78 ? 'is-warn' : '';
    const abBadges = [];
    if (hasStasis) abBadges.push('<em class="inv-cap-tag is-warm">时停保鲜</em>');
    if (hasInf) abBadges.push('<em class="inv-cap-tag is-warm">无限空间 · 负重减半</em>');
    if (hasPawn) abBadges.push(`<em class="inv-cap-tag">积分 ${S.pawnPoints || 0}</em>`);
    return `
      <div class="inv-cap-box">
        <div class="inv-cap-row">
          <div class="inv-cap-stats">
            <span>${grid.items.length} 件</span>
            <span>负重 ${weight}kg</span>
            <span>容量 ${cap.used}/${cap.total}</span>
            ${abBadges.join('')}
            ${coldCount > 0 ? `<em class="inv-cap-tag is-cold">${coldCount} 件怕冻</em>` : (warmCount > 0 && !hasStasis ? `<em class="inv-cap-tag is-warm">热源护体 ${warmCount}</em>` : '')}
          </div>
          ${gName === 'bag' && coldCount > 0 ? `<button class="inv-cap-action" id="btn-autopack">保温整理</button>` : ''}
        </div>
        <div class="inv-cap-track"><div class="inv-cap-fill ${barCls}" style="width:${cap.pct}%"></div></div>
      </div>`;
  }

  function renderInvChipList(grid, gName, opts) {
    const showToBag = opts && opts.showToBag;
    const showToStash = (opts && opts.showToStash != null) ? opts.showToStash : (gName === 'bag' && !S.extract);
    const curFilter = invListFilter[gName] || 'all';
    if (!grid.items.length) {
      invListSelected[gName] = null;
      invDropConfirm[gName] = null;
      return '<div class="inv-list-empty">这里还是空空如也</div>';
    }

    const tm = HC3.Grid.getThermalMap ? HC3.Grid.getThermalMap(grid) : { warmedUids: new Set(), coldRiskUids: new Set() };

    // Group identical items (same id & frozen state) so duplicates don't spam rows
    const groups = [];
    const groupMap = {};
    for (const it of grid.items) {
      const def = HC3.ITEMS[it.id];
      if (!def) continue;
      const gKey = `${it.id}:${it.frozen ? 1 : 0}`;
      if (!groupMap[gKey]) {
        const g = { key: gKey, id: it.id, def, frozen: !!it.frozen, cat: invCatOf(def), items: [], hasColdRisk: false, hasWarmShield: false };
        groupMap[gKey] = g;
        groups.push(g);
      }
      groupMap[gKey].items.push(it);
      if (tm.coldRiskUids.has(it.uid)) groupMap[gKey].hasColdRisk = true;
      if (tm.warmedUids.has(it.uid)) groupMap[gKey].hasWarmShield = true;
    }

    if (invListSelected[gName] && !groupMap[invListSelected[gName]]) {
      invListSelected[gName] = null;
      invDropConfirm[gName] = null;
    }

    const filtered = curFilter === 'all' ? groups : groups.filter(g => g.cat === curFilter);
    const tabHtml = `<div class="inv-filter-bar" role="tablist" aria-label="物品分类">
      ${INV_FILTER_TABS.map(([k, label]) => {
        const cnt = k === 'all' ? groups.length : groups.filter(g => g.cat === k).length;
        const active = curFilter === k;
        return `<button class="inv-filter-tab ${active ? 'active' : ''}" data-inv-filter="${gName}:${k}" ${cnt === 0 && k !== 'all' ? 'data-empty="1"' : ''}>${label}${cnt > 0 && k !== 'all' ? `<span>${cnt}</span>` : ''}</button>`;
      }).join('')}
    </div>`;

    const renderDetailPanel = (grp) => {
      const first = grp.items[0];
      const def = grp.def;
      const qty = grp.items.length;
      const eqable = isEquippable(def);
      const usable = isUsableItem(def);
      const weight = (def.weight || 0.5);
      const effects = invEffectSummary(def);
      const warns = invWarnTags(def);
      const confirming = invDropConfirm[gName] === grp.key;
      const actions = [];
      if (usable) actions.push(`<button class="inv-act-btn is-primary" data-use="${gName}:${first.uid}">使用</button>`);
      if (eqable && gName !== 'stash') actions.push(`<button class="inv-act-btn is-accent" data-equip="${gName}:${first.uid}">装备</button>`);
      if (showToStash) actions.push(`<button class="inv-act-btn is-warm" data-to-stash="${first.uid}">存入仓库</button>`);
      if (showToBag) actions.push(`<button class="inv-act-btn is-accent" data-to-bag="${first.uid}">转入背包</button>`);
      const pawnAb = S && Array.isArray(S.abilities) && S.abilities.find(a => a && a.id === 'pawn_system');
      if (pawnAb) {
        const rate = pawnAb.branch === 'hoard' ? 0.84 : ((pawnAb.lv || 1) >= 2 ? 0.72 : 0.6);
        const estPts = Math.max(10, Math.round((def.value || 80) * rate));
        actions.push(`<button class="inv-act-btn" data-recycle="${gName}:${first.uid}">回收 +${estPts} 积分</button>`);
      }

      return `
        <div class="inv-detail-sheet-scrim" data-inv-close="${gName}"></div>
        <div class="inv-detail-panel" data-inv-detail="${gName}:${grp.key}">
          <div class="inv-detail-handle" aria-hidden="true"></div>
          <div class="inv-detail-head">
            <div class="inv-detail-title">
              <span class="inv-detail-glyph">${renderItemGlyph(def.id, def.icon)}</span>
              <div>
                <b>${def.name}${qty > 1 ? ` <small>×${qty}</small>` : ''}</b>
                <div class="inv-detail-meta">
                  <span>${INV_CAT_LABEL[grp.cat] || '物资'}</span>
                  ${def.spec ? `<span>${def.spec}</span>` : ''}
                  <span>${weight.toFixed(2)}kg</span>
                  ${grp.frozen ? '<span class="is-cold">结冰</span>' : ''}
                  ${grp.hasColdRisk ? '<span class="is-cold">怕冻提醒</span>' : ''}
                  ${grp.hasWarmShield ? '<span class="is-warm">热源护体</span>' : ''}
                </div>
              </div>
            </div>
            <button class="inv-detail-close" data-inv-close="${gName}" aria-label="收起">×</button>
          </div>
          ${def.desc ? `<div class="inv-detail-desc">${def.desc}</div>` : ''}
          ${(effects.length || warns.length) ? `
            <div class="inv-detail-chips">
              ${effects.map(t => {
                const isNeg = /(?:-\s*\d|↓|扣|失血|中毒|降)/.test(t) && !/\+\s*\d/.test(t);
                const isPos = /\+\s*\d|↑|回温|止血|治愈/.test(t);
                const cls = isNeg ? 'is-neg' : (isPos ? 'is-pos' : '');
                return `<span class="inv-eff-chip ${cls}">${t}</span>`;
              }).join('')}
              ${warns.map(t => `<span class="inv-warn-chip">${t}</span>`).join('')}
            </div>` : ''}
          <div class="inv-detail-actions">
            <div class="inv-act-main">${actions.join('')}</div>
            <div class="inv-act-drop">
              ${confirming
                ? `<span class="inv-drop-prompt">丢弃 1 件？</span>
                   <button class="inv-drop-cancel" data-drop-cancel="${gName}">取消</button>
                   <button class="inv-drop-confirm" data-drop="${gName}:${first.uid}">确认丢弃</button>`
                : `<button class="inv-drop-link" data-drop-ask="${gName}:${grp.key}">丢弃</button>`}
            </div>
          </div>
        </div>`;
    };

    const rowsHtml = filtered.length ? filtered.map(grp => {
      const first = grp.items[0];
      const def = grp.def;
      const qty = grp.items.length;
      const isOpen = invListSelected[gName] === grp.key;
      const warm = def.tags && (def.tags.includes('warm') || def.tags.includes('heater'));
      return `
        <div class="inv-list-item ${isOpen ? 'is-open' : ''}">
          <div class="inv-list-row ${warm ? 'is-warm' : ''} ${grp.frozen ? 'is-frozen' : ''}"
            draggable="true" data-drag-src="${gName}:${first.uid}"
            data-inv-select="${gName}:${grp.key}" role="button" tabindex="0">
            <span class="inv-row-icon">${renderItemGlyph(def.id, def.icon)}</span>
            <span class="inv-row-name">${def.name}${grp.frozen ? '<em class="inv-row-dot is-cold">结冰</em>' : grp.hasColdRisk ? '<em class="inv-row-dot is-cold">怕冻</em>' : warm ? '<em class="inv-row-dot is-warm">热源</em>' : ''}</span>
            <span class="inv-row-qty">×${qty}</span>
            <span class="inv-row-chev" aria-hidden="true">›</span>
          </div>
          ${isOpen ? renderDetailPanel(grp) : ''}
        </div>`;
    }).join('') : '<div class="inv-list-empty">该分类下暂时没有物品</div>';

    return `${tabHtml}<div class="inv-list-panel">${rowsHtml}</div>`;
  }

  function renderEquipSlot(slotDef) {
    const def = S.equip ? S.equip[slotDef.key] : null;
    const itemDef = def ? HC3.ITEMS[def.id] : null;
    const cls = `mc-slot ${slotDef.cls} ${itemDef ? 'filled' : ''}`;
    const st = itemDef && itemDef.equipStats ? itemDef.equipStats : {};
    const statTip = Object.entries(st).map(([k, v]) => {
      const lbl = { warmth: '保暖', atk: '防卫', light: '照明', stealth: '隐蔽', carry: '负重', san: '心智' }[k] || k;
      return `${lbl}${v > 0 ? '+' : ''}${v}`;
    }).join(' ');
    const title = itemDef
      ? `${slotDef.label}：${itemDef.name}${statTip ? `（${statTip}）` : ''}（双击卸下）`
      : `${slotDef.label}（拖入对应类型装备）`;
    return `
      <button class="${cls}" data-drop-equip="${slotDef.key}" data-slot-label="${slotDef.label}"
        ${itemDef ? `draggable="true" data-drag-src="equip:${slotDef.key}" data-unequip="${slotDef.key}" title="${title}"` : `title="${title}"`}>
        <span class="mc-slot-tag">${slotDef.label}</span>
        <span class="mc-slot-icon">${itemDef ? renderItemGlyph(def.id, itemDef.icon) : ''}</span>
        ${itemDef ? `<span class="mc-slot-name">${itemDef.name}</span>` : `<span class="mc-slot-empty">空位</span>`}
      </button>`;
  }


  function renderInv() {
    ensureEquip();
    const leftSlots = EQUIP_SLOTS.slice(0, 3).map(renderEquipSlot).join('');
    const rightSlots = EQUIP_SLOTS.slice(3, 6).map(renderEquipSlot).join('');
    const stats = (HC3.Engine && HC3.Engine.getEquipStats)
      ? HC3.Engine.getEquipStats(S)
      : { warmth: 0, atk: 0, light: 0, stealth: 0, carry: 0, san: 0, count: 0 };
    const statItems = [
      ['保暖', stats.warmth, 'warm'],
      ['防卫', stats.atk, 'atk'],
      ['照明', stats.light, 'light'],
      ['隐蔽', stats.stealth, 'stealth'],
      ['负重', stats.carry, 'carry'],
      ['心智', stats.san, 'san']
    ];
    const statRowsHtml = statItems.map(([lbl, val, cls]) => {
      const sign = val > 0 ? `+${val}` : `${val}`;
      const valCls = val > 0 ? 'pos' : (val < 0 ? 'neg' : 'zero');
      return `<div class="mc-stat-cell is-${cls}"><span class="mc-stat-lbl">${lbl}</span><strong class="mc-stat-val ${valCls}">${sign}</strong></div>`;
    }).join('');

    const pocketRecipes = (HC3.POCKET_RECIPES || []).map(r => {
      const needMap = r.need || {};
      const ready = Object.entries(needMap).every(([id, q]) => HC3.Grid.countItem(S, id) >= q);
      const needText = Object.entries(needMap).map(([id, q]) => {
        const have = HC3.Grid.countItem(S, id);
        const nm = (HC3.ITEMS[id] || {}).name || id;
        return `<span class="mc-need-chip ${have >= q ? 'ok' : 'miss'}">${nm} ${have}/${q}</span>`;
      }).join('');
      return `
        <div class="mc-craft-row ${ready ? 'ready' : ''}">
          <div class="mc-craft-info">
            <div class="mc-craft-title"><b>${r.name}</b><span class="mc-craft-meta">${r.minutes || 5}分钟 · -${r.energy || 4}精力</span></div>
            <div class="muted" style="font-size:0.72rem">${r.desc || ''}</div>
            <div class="mc-need-list">${needText}</div>
          </div>
          <button class="btn ${ready ? 'primary' : ''}" data-pocket-craft="${r.id}" ${ready ? '' : 'disabled'}>手搓</button>
        </div>`;
    }).join('');

    return `
      <div class="mc-inv-layout">
        <div class="mc-equip-panel card">
          <div class="mc-equip-head">
            <h3>人物装备</h3>
            <span class="muted" style="font-size:0.72rem">6 大专属槽位（已装 ${stats.count}/6）· 拖入对应槽位 · 点击已装卸下</span>
          </div>
          <div class="mc-equip-board mc-equip-board--6">
            <div class="mc-slot-col mc-slot-col-left">${leftSlots}</div>
            <div class="mc-stats-panel" aria-label="装备属性总览">
              <div class="mc-stats-title">装备加成总览</div>
              <div class="mc-stats-grid">${statRowsHtml}</div>
              <div class="mc-stats-tip">${stats.count === 0 ? '穿戴装备后可在此实时查看属性加成' : '属性实时计入外出与防寒结算'}</div>
            </div>
            <div class="mc-slot-col mc-slot-col-right">${rightSlots}</div>
          </div>
          <div class="mc-trash-zone" id="mc-trash-zone" title="拖拽物品到此处丢弃">
            <span>拖到此处丢弃物品</span>
          </div>
        </div>

        <div class="mc-right-panel card">
          <div class="mc-inv-top">
            <div class="mc-inv-tabs">
              <button class="out-tab ${invRightTab === 'items' ? 'active' : ''}" data-inv-tab="items">背包物品</button>
              <button class="out-tab ${invRightTab === 'craft' ? 'active' : ''}" data-inv-tab="craft">随身合成</button>
            </div>
            ${!S.extract ? `
            <div class="row-wrap" style="gap:6px">
              <button class="btn" data-drawer="storage">储藏间（仓库）</button>
              <button class="btn" data-drawer="workbench">工作台</button>
            </div>` : ''}
          </div>

          ${invRightTab === 'items' ? `
            ${renderInvCapacityBar(S.bag, 'bag')}
            <div class="inv-list-wrap">${renderInvChipList(S.bag, 'bag')}</div>
          ` : `
            <div class="muted" style="font-size:0.76rem;margin:6px 0 8px">✋ 纯手搓随身合成：零工具、零水电，外出途中也能快速应急；热食烹饪、重型改装请回安全屋「工作台」。</div>
            <div class="mc-craft-list">${pocketRecipes || '<span class="muted">暂无可用配方</span>'}</div>
          `}
        </div>
      </div>`;
  }

  function renderStorage() {
    const bg = 'assets/bg_market.jpg';
    return `
      <div class="storage-scene">
        <div class="shop-hero" style="background-image:url('${bg}')">
          <div class="shop-hero-scrim">
            <button class="out-back-btn" data-drawer="inv">返回背包</button>
            <div class="shop-hero-text">
              <h3>1802 储藏间 · 双向存取</h3>
              <p>按分类快速查找物品，点击展开操作，也可直接拖拽到另一侧转移。</p>
            </div>
            <div class="shop-cash-pill">仓重 ${HC3.Grid.getWeight(S.stash, S).toFixed(1)}kg</div>
          </div>
        </div>
        <div class="storage-dual-grid">
          <div class="card storage-pane" data-drop-pane="bag">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px">
              <h3 style="margin:0">背包</h3>
              <button class="btn warm" id="btn-bag-to-stash-all" style="padding:3px 10px;font-size:0.74rem" ${S.bag.items.length ? '' : 'disabled'}>全部存仓</button>
            </div>
            ${renderInvCapacityBar(S.bag, 'bag')}
            <div class="inv-list-wrap">${renderInvChipList(S.bag, 'bag', { showToStash: true })}</div>
          </div>
          <div class="card storage-pane" data-drop-pane="stash">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:8px">
              <h3 style="margin:0">安全屋仓库</h3>
            </div>
            ${renderInvCapacityBar(S.stash, 'stash')}
            <div class="inv-list-wrap">${renderInvChipList(S.stash, 'stash', { showToBag: true })}</div>
          </div>
        </div>
      </div>`;
  }

  function renderRecipeCards(list) {
    return list.map(r => {
      const needMap = r.need || r.in || {};
      const ready = Object.entries(needMap).every(([id, qty]) => HC3.Grid.countItem(S, id) >= qty);
      return `<div class="bar-item">
        <div class="row-wrap" style="justify-content:space-between">
          <b>${r.name} ${ready ? '<span class="badge ok">材料齐备</span>' : ''}</b>
          <div class="row-wrap">
            <button class="btn ${S.trackedRecipeId === r.id ? 'warm' : ''}" data-track-recipe="${r.id}" style="padding:2px 8px;font-size:0.74rem">${S.trackedRecipeId === r.id ? '追踪中' : '追踪缺料'}</button>
            <button class="btn ${ready ? 'primary' : ''}" data-craft="${r.id}">执行（-${r.energy || 10}精力）</button>
          </div>
        </div>
        <div class="muted">${r.desc}</div>
      </div>`;
    }).join('');
  }

  function renderWorkbench() {
    const bg = (S.phase === 'prep' || S.day < 0)
      ? 'assets/rooms/workbench_pre.jpg'
      : 'assets/rooms/workbench_post.jpg';
    const wbRecipes = (HC3.RECIPES || []).filter(r => r.kind !== 'cook' && r.kind !== 'water');
    return `
      <div class="wb-scene">
        <div class="shop-hero" style="background-image:url('${bg}')">
          <div class="shop-hero-scrim">
            <button class="out-back-btn" data-drawer="bunker">返回安全屋</button>
            <div class="shop-hero-text">
              <h3>安全屋工作台</h3>
              <p>制作防身工具、拆解废旧家电、改装电子件与蓄电池维护（烹饪已移至厨房）。</p>
            </div>
            <div class="shop-cash-pill">精力 ${S.energy == null ? 100 : S.energy}</div>
          </div>
        </div>
        <div class="card">
          <div class="choice-list">${renderRecipeCards(wbRecipes)}</div>
        </div>
      </div>`;
  }

  function renderKitchen() {
    const bg = (S.phase === 'prep' || S.day < 0)
      ? 'assets/rooms/kitchen_pre.jpg'
      : 'assets/rooms/kitchen_post.jpg';
    const cookRecipes = (HC3.RECIPES || []).filter(r => r.kind === 'cook' || r.kind === 'water');
    return `
      <div class="wb-scene">
        <div class="shop-hero" style="background-image:url('${bg}')">
          <div class="shop-hero-scrim">
            <button class="out-back-btn" data-drawer="bunker">返回安全屋</button>
            <div class="shop-hero-text">
              <h3>安全屋厨房</h3>
              <p>开火烹煮热食、熬粥煲汤、冲调热饮与熔雪烧水杀菌。</p>
            </div>
            <div class="shop-cash-pill">精力 ${S.energy == null ? 100 : S.energy}</div>
          </div>
        </div>
        <div class="card">
          <div class="choice-list">${renderRecipeCards(cookRecipes)}</div>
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

  function shopCatOf(def) {
    // 兼容：没有在清单里声明 cat 的物品，按类别兜底
    const t = (def && def.tags) || [];
    if (!def) return 'daily';
    if (def.cat === 'med' || t.includes('warm')) return 'warm_med';
    if (def.cat === 'food' || def.cat === 'luxury') return 'staple';
    if (def.cat === 'energy' || def.cat === 'tool') return 'tool';
    return 'daily';
  }

  function shopSvgIcon(cat) {
    if (cat === 'drink') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10l-1 16H8z"/><path d="M8 9h8"/></svg>';
    if (cat === 'snack') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6h12v13H6z"/><path d="M9 6V4h6v2M9 11h6M9 15h4"/></svg>';
    if (cat === 'daily') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>';
    if (cat === 'warm_med') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M4 12h16"/><rect x="4" y="4" width="16" height="16" rx="3"/></svg>';
    if (cat === 'staple') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11h14l-1.5 9h-11z"/><path d="M9 11V7a3 3 0 0 1 6 0v4"/></svg>';
    if (cat === 'light') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/></svg>';
    if (cat === 'fuel') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 4 5 6.5 5 9.5a5 5 0 0 1-10 0C7 9.5 9 7 12 3z"/></svg>';
    if (cat === 'build') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V9l7-5 7 5v12"/><path d="M9 21v-6h6v6"/></svg>';
    if (cat === 'emergency') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="4"/></svg>';
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/></svg>';
  }

  // 商店定义：超市售卖食品日用与御寒医疗；五金店售卖工具能源建材
  const SHOP_DEFS = {
    shop: {
      title: '社区综合超市',
      leaveLabel: '← 离开超市',
      heroBg: () => (S.day >= 0) ? 'assets/rooms/shop_post.jpg' : (S.day >= -7 ? 'assets/rooms/shop_rush.jpg' : 'assets/rooms/shop_pre.jpg'),
      heroSub: '灾前货架充足，按需购入后自动放入背包。',
      stock: () => HC3.SHOP_STOCK || [],
      cats: [
        ['all', '全部商品'],
        ['staple', '米面粮油'],
        ['drink', '饮水冲调'],
        ['snack', '零食烟酒'],
        ['daily', '日用纸品'],
        ['warm_med', '御寒医疗']
      ],
      extraClass: ''
    },
    hw: {
      title: '街角五金店',
      leaveLabel: '← 离开五金店',
      heroBg: () => 'assets/rooms/storage_post.jpg',
      heroSub: '老板正往三轮车上码货，工具、电料、燃料和建材都还能买到。',
      stock: () => HC3.HARDWARE_STOCK || [],
      cats: [
        ['all', '全部五金'],
        ['tool', '手动工具'],
        ['light', '照明电料'],
        ['fuel', '燃料采暖'],
        ['build', '建材防护'],
        ['emergency', '应急器材']
      ],
      extraClass: ' is-hardware'
    }
  };

  function renderShop(mode) {
    const def = SHOP_DEFS[mode] || SHOP_DEFS.shop;
    const stock = def.stock();
    const catIds = def.cats.map(c => c[0]);
    if (!catIds.includes(shopCat)) shopCat = 'all';
    const items = stock.map(entry => {
      const id = typeof entry === 'string' ? entry : entry.id;
      const itemDef = HC3.ITEMS[id];
      if (!itemDef) return null;
      const cat = (typeof entry === 'object' && entry.cat) ? entry.cat : shopCatOf(itemDef);
      const basePrice = (typeof entry === 'object' && entry.price != null) ? entry.price : itemDef.value;
      return { id, def: itemDef, cat, price: HC3.Engine.getPrice(S, basePrice) };
    }).filter(Boolean).filter(x => shopCat === 'all' || x.cat === shopCat);

    const cards = items.length ? items.map(x => {
      const iconPath = ITEM_ICON_PNG[x.id] || '';
      const thumb = iconPath
        ? `<img class="shop-item-img" src="${iconPath}" alt="${x.def.name}" />`
        : (ITEM_ICON_SVG[x.id] ? `<span class="shop-item-svg">${ITEM_ICON_SVG[x.id]}</span>` : (x.def.icon ? `<span class="shop-item-emoji">${x.def.icon}</span>` : `<span class="shop-item-svg">${shopSvgIcon(x.cat)}</span>`));
      const afford = (S.cash || 0) >= x.price;
      const stockTag = x.def.tags.includes('wet_bad') ? '怕潮' : x.def.tags.includes('freeze_bad') ? '怕冻' : x.def.tags.includes('fragile') ? '易碎' : '';
      return `
        <div class="shop-shelf-card ${afford ? '' : 'is-short'}">
          <div class="shop-thumb">${thumb}</div>
          <div class="shop-info">
            <div class="shop-name">${x.def.name}</div>
            <div class="shop-meta"><span class="shop-dim">${x.def.spec ? `${x.def.spec} · ` : `${(x.def.weight || 0.5).toFixed(1)}kg · `}${x.def.uses > 1 ? `${x.def.uses}份` : `${x.def.w}×${x.def.h}`}</span>${stockTag ? `<span class="shop-tag-warn">${stockTag}</span>` : ''}</div>
          </div>
          <button class="shop-buy-btn" data-buy="${x.id}" ${afford ? '' : 'disabled'}>¥${x.price}</button>
        </div>`;
    }).join('') : '<div class="shop-empty-note">这个分类暂时没有货。</div>';

    const heroBg = def.heroBg();
    return `
      <div class="shop-scene${def.extraClass}">
        <div class="shop-top-bar">
          <button class="out-back-btn shop-leave-btn" data-out-mode="hub">${def.leaveLabel}</button>
        </div>
        <div class="shop-hero" style="${heroBg ? `background-image:url('${heroBg}')` : ''}">
          <div class="shop-hero-scrim">
            <div class="shop-hero-text">
              <h3>${def.title}</h3>
              <p>${def.heroSub}</p>
            </div>
            <div class="shop-cash-pill">现金 ¥${(S.cash || 0).toLocaleString()}</div>
          </div>
        </div>
        <div class="shop-tabs">
          ${def.cats.map(([k, label]) => `<button class="shop-tab ${shopCat === k ? 'active' : ''}" data-shop-cat="${k}">${label}</button>`).join('')}
        </div>
        <div class="shop-shelf-grid">${cards}</div>
      </div>`;
  }

  function renderSupermarketShop() { return renderShop('shop'); }

  function renderOutHub() {
    const isPrep = (S.phase === 'prep' || S.day < 0);
    const tabs = [
      ['all', '全部地点'],
      ['near', '本栋 · 门外'],
      ['district', '本街区 · 近郊'],
      ['far', '远郊 · 需载具']
    ];
    const shopBg = (S.day >= 0) ? 'assets/rooms/shop_post.jpg' : (S.day >= -7 ? 'assets/rooms/shop_rush.jpg' : 'assets/rooms/shop_pre.jpg');
    const neighborBg = (S.day >= 0) ? 'assets/rooms/living_post.jpg' : 'assets/rooms/living_pre.jpg';
    const showTab = (t) => outTab === 'all' || outTab === t;

    const neighborCards = (HC3.NEIGHBORS || []).map(nb => {
      const lastDay = (S.neighborRaided && typeof S.neighborRaided[nb.id] === 'number') ? S.neighborRaided[nb.id] : null;
      const onCd = !isPrep && lastDay !== null && (S.day - lastDay < 3);
      const cdLeft = onCd ? (3 - (S.day - lastDay)) : 0;
      const tagText = isPrep ? '灾前抢劫会被报警拘留' : (onCd ? `冷却中（${cdLeft} 天）` : '可潜入掠夺');
      const tagCls = isPrep ? 'danger' : (onCd ? 'frost' : 'warm');
      return `
        <div class="out-loc-card is-neighbor" style="background-image:url('${neighborBg}')">
          <div class="out-loc-scrim">
            <div class="out-loc-badges">
              <span class="out-dist-pill">本栋 · ${nb.distance}</span>
              <span class="out-dist-pill">${nb.travelMin} 分钟</span>
              <span class="out-loc-tag ${tagCls}">${tagText}</span>
            </div>
            <h4>${nb.room} ${nb.name}</h4>
            <p>${nb.desc}</p>
            <div class="out-card-foot">
              <span class="out-foot-meta">防御 ${'★'.repeat(nb.defense)}</span>
              <button class="out-act-btn ${isPrep ? 'is-danger' : 'is-warm'}" data-raid-nb="${nb.id}" ${onCd ? 'disabled' : ''}>
                ${isPrep ? '强闯抢劫（报警拘留）' : (onCd ? '刚被搜过' : '潜入抢劫（-18精力 / 45分）')}
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    const shopCard = isPrep ? `
      <button class="out-loc-card is-shop" data-out-mode="shop" style="background-image:url('${shopBg}')">
        <div class="out-loc-scrim">
          <div class="out-loc-badges">
            <span class="out-dist-pill">街区 · 300 米</span>
            <span class="out-dist-pill">15 分钟</span>
            <span class="out-loc-tag warm">灾前开放</span>
          </div>
          <h4>社区综合超市</h4>
          <p>米面粮油、饮水零食、日用纸品与御寒药品，寒潮前最后几天还能补货。</p>
        </div>
      </button>` : '';

    const hardwareCard = isPrep ? `
      <button class="out-loc-card is-hardware" data-out-mode="hw" style="background-image:url('assets/rooms/storage_post.jpg')">
        <div class="out-loc-scrim">
          <div class="out-loc-badges">
            <span class="out-dist-pill">街区 · 600 米</span>
            <span class="out-dist-pill">20 分钟</span>
            <span class="out-loc-tag warm">灾前开放</span>
          </div>
          <h4>街角五金店</h4>
          <p>撬棍、液压剪、电瓶、柴油、钢板、篷布与胶带。老板已经在收摊了。</p>
        </div>
      </button>` : '';

    const mapCards = (HC3.EXTRACT_MAPS || []).filter(m => showTab(m.zoneTab || 'district')).map(m => {
      const z = (HC3.Extract && HC3.Extract.getZoneStatus) ? HC3.Extract.getZoneStatus(S, m.id) : { tag: 'normal', label: '开放' };
      const lockedByVeh = (S.vehicleTier || 0) < (m.minVeh || 0);
      const isFar = (m.zoneTab === 'far');
      const bg = isFar ? 'assets/rooms/storage_post.jpg' : 'assets/bg_shelter.jpg';
      return `
        <div class="out-loc-card is-explore" style="background-image:url('${bg}')">
          <div class="out-loc-scrim">
            <div class="out-loc-badges">
              <span class="out-dist-pill">${isFar ? '远郊' : '近郊'} · ${m.distance || '未知'}</span>
              <span class="out-dist-pill">${m.travelMin || 30} 分钟</span>
              <span class="out-loc-tag ${z.tag === 'frozen' ? 'danger' : 'frost'}">${isPrep ? '灾前踩点 · 无战斗' : z.label}</span>
            </div>
            <h4>${m.name}</h4>
            <p>${m.desc}</p>
            <div class="out-card-foot">
              <span class="out-foot-meta">危险 ${'★'.repeat(m.stars)} · ${m.baseTemp}℃</span>
              <button class="out-act-btn" data-enter="${m.id}" ${lockedByVeh ? 'disabled' : ''}>
                ${lockedByVeh ? `需 ${HC3.VEHICLES[m.minVeh].name}` : '出发探索（-18精力）'}
              </button>
            </div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="out-hub-wrap">
        <div class="out-tabs">
          ${tabs.map(([k, label]) => `<button class="out-tab ${outTab === k ? 'active' : ''}" data-out-tab="${k}">${label}</button>`).join('')}
        </div>
        <div class="out-hub">
          ${showTab('near') ? neighborCards : ''}
          ${showTab('district') ? shopCard + hardwareCard : ''}
          ${mapCards}
        </div>
      </div>`;
  }

  function renderExtract() {
    const veh = HC3.VEHICLES[S.vehicleTier] || HC3.VEHICLES[0];
    const nextVeh = HC3.VEHICLES[S.vehicleTier + 1];
    const mast = HC3.Extract.getMasteryRank ? HC3.Extract.getMasteryRank(S.combatMastery || 0) : { rank: 'F', bonusAtk: 0 };
    const missingIds = getTrackedMissingIds();

    if (!S.extract && outMode === 'hub') return renderOutHub();
    if (!S.extract && (outMode === 'shop' || outMode === 'hw')) {
      if (S.phase === 'prep') return renderShop(outMode);
      outMode = 'hub';
      return renderOutHub();
    }
    if (S.extract) {
      const ex = S.extract;
      const alertCls = ex.alert >= 85 ? 'bad' : ex.alert >= 60 ? 'warm' : 'ok';
      const quickIds = ['ibuprofen', 'heat_pad', 'biscuit', 'bottled_water'];
      const quickBtns = quickIds.map(id => {
        const cnt = HC3.Grid.countItem(S, id, [S.bag].filter(Boolean));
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
        ${HC3.EXTRACT_MAPS.filter(m => !m.permanentOnly || S.worldFate === 'permanent').map(m => {
          const z = HC3.Extract.getZoneStatus ? HC3.Extract.getZoneStatus(S, m.id) : { tag: 'normal', label: '开放' };
          const hasCorpse = S.corpseDrop && S.corpseDrop.mapId === m.id;
          const lockedByDay = m.permanentOnly
            ? S.worldFate !== 'permanent'
            : (typeof m.unlockDay === 'number' && S.day >= 0 && S.day < m.unlockDay);
          return `
            <div class="card ${z.tag === 'gold' ? 'warm' : z.tag === 'boost' ? 'frost' : ''}">
              <div class="row-wrap" style="justify-content:space-between;margin-bottom:4px">
                <h3>${m.name}</h3>
                <span class="pill ${lockedByDay ? '' : (z.tag === 'frozen' ? 'bad' : z.tag === 'gold' ? 'warm' : z.tag === 'boost' ? 'frost' : '')}" style="font-size:0.72rem">${lockedByDay ? `寒潮第 ${m.unlockDay} 天开放` : z.label}</span>
              </div>
              <p class="muted" style="font-size:0.78rem">${m.desc}</p>
              <div class="row-wrap" style="gap:6px;margin:6px 0">
                <span class="muted" style="font-size:0.74rem">危险 ${'★'.repeat(m.stars)} · ${m.baseTemp}℃ · ${m.distance}</span>
                ${hasCorpse ? '<span class="badge danger">有上次遗落包裹</span>' : ''}
              </div>
              <button class="btn ${lockedByDay ? '' : 'primary'}" data-enter="${m.id}" ${lockedByDay ? 'disabled' : ''}>
                ${lockedByDay ? `寒潮第 ${m.unlockDay} 天开放` : '出发探索（-18精力）'}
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
      wechat: { id: 'wechat', name: '泡泡', bg: 'linear-gradient(145deg, #22c55e, #059669)', badge: S.chatLog ? Math.min(99, S.chatLog.length) : 0, desc: '幸福里18栋业主群', icon: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none"><path d="M19.5 14.5c0 2.4-2.2 4.3-4.9 4.3-.6 0-1.2-.1-1.7-.3L10 20l.6-2.2c-1-.8-1.6-2-1.6-3.3 0-2.4 2.2-4.3 4.9-4.3 2.8 0 5.6 1.9 5.6 4.3z" fill="rgba(255,255,255,0.52)"/><path d="M4.5 9.8c0-2.9 3-5.3 6.7-5.3 3.7 0 6.7 2.4 6.7 5.3 0 2.9-3 5.3-6.7 5.3-.9 0-1.8-.1-2.6-.4L5.2 16l.8-2.6C5.1 12.5 4.5 11.2 4.5 9.8z" fill="#fff"/><rect x="8.2" y="8.2" width="6" height="1.45" rx=".72" fill="#059669"/><rect x="8.2" y="10.8" width="4.2" height="1.45" rx=".72" fill="#059669"/></svg>' },
      news: { id: 'news', name: '寒潮新闻', bg: 'linear-gradient(145deg, #dc2626, #991b1b)', badge: 0, desc: '实时快讯与官方通告', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6M7 16h10"/></svg>' },
      weather: { id: 'weather', name: '气象台', bg: '#2f80ed', badge: 0, desc: '极寒气温与未来预报', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M17.5 19H7a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 10.5a3.5 3.5 0 0 1 .5 8.5z"/></svg>' },
      market: { id: 'market', name: '黑市暗网', bg: '#c58a24', badge: S.auctionUnlocked ? Math.max(0, HC3.AUCTION_LOTS.length - S.auctionBought.length) : 0, desc: '地下防空洞拍卖行', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>' },
      radio: { id: 'radio', name: '应急电台', bg: '#0f9b8e', badge: 0, desc: '电力通信与短波频段', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="2.2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/></svg>' },
      power: { id: 'power', name: '电源充电', bg: '#16a34a', badge: ((typeof S.phoneBattery === 'number' ? S.phoneBattery : 85) <= 25 ? 1 : 0), desc: '手机电量与应急充电', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="#fff"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>' },
      stocks: { id: 'stocks', name: '股市', bg: 'linear-gradient(145deg, #1d4ed8, #0f172a)', badge: 0, desc: (S && HC3.Engine && HC3.Engine.hasFinanceEye && HC3.Engine.hasFinanceEye(S)) ? '极寒证券与行情预感风险洞察' : '极寒证券与实时行情', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>' },
      loan: { id: 'loan', name: '贷款', bg: '#b45309', badge: 0, desc: '筹备期信用借贷与套现', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/></svg>' },
      meituan: { id: 'meituan', name: '暖团外卖', bg: '#ffc300', badge: 0, desc: '热食整单团购配送', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#1f2937" stroke-width="2"><path d="M6 8h12l-1 11H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9.5 13c1.2 1.4 3.8 1.4 5 0"/></svg>' },
      history: { id: 'history', name: '生存日志', bg: '#475569', badge: 0, desc: '历史记录与生存曲线', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg>' },
      settings: { id: 'settings', name: '设置', bg: '#334155', badge: 0, desc: '音效、音量与系统设置', icon: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>' }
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
    const batPct = Math.round(Math.max(0, Math.min(100, (typeof S.phoneBattery === 'number' ? S.phoneBattery : 85))));
    const barsHtml = [1, 2, 3, 4].map(i => `<span class="ps-bar ${i <= sig.bars ? 'on' : ''}" style="height:${4 + i * 2}px"></span>`).join('');
    return `
      <div class="phone-status-bar ${phoneApp === 'wechat' ? 'wechat-tint' : ''}">
        <div class="ps-left">
          <span class="ps-time${(S.minute || 480) >= 1320 ? ' is-night' : ''}" title="${(S.minute || 480) >= 1320 ? '夜深了，建议推进至次日' : '当日游戏时间（不同行动消耗不同分钟）'}">${(HC3.Engine && HC3.Engine.formatClock) ? HC3.Engine.formatClock(S) : '08:00'}</span>
          <span class="ps-carrier">${sig.carrier}</span>
        </div>
        <div class="phone-dynamic-island" aria-hidden="true"><span class="pdi-cam"></span><span class="pdi-dot"></span></div>
        <div class="ps-right">
          <span class="ps-bars" title="${sig.status}">${barsHtml}</span>
          ${sig.net ? `<span class="ps-net">${sig.net}</span>` : '<span class="ps-net off">×</span>'}
          <button class="ps-bat-btn" data-phone-app="power" title="点击进入电源与充电（蓄电池 ${batPct}%）"><span class="ps-bat"><span class="ps-bat-fill ${batPct <= 20 ? 'low' : ''}" style="width:${batPct}%"></span></span><span class="ps-bat-pct">${batPct}%</span></button>
        </div>
      </div>`;
  }

  function renderPhoneHome() {
    const appIds = phoneLayout.grid;
    const dockIds = phoneLayout.dock;
    const sig = phoneSignalInfo();

    const makeIcon = (id, showLabel, zone) => {
      const m = phoneAppMeta(id);
      return `
        <button class="phone-app-item" data-phone-app="${id}" data-phone-drag-id="${id}" data-phone-zone="${zone}" title="${m.desc}（长按可拖动换位置）">
          <span class="phone-app-icon" style="background:${m.bg}">
            ${m.icon}
            ${m.badge > 0 ? `<span class="phone-app-badge">${m.badge}</span>` : ''}
          </span>
          ${showLabel ? `<span class="phone-app-label">${m.name}</span>` : ''}
        </button>`;
    };

    const wpCls = 'wp-' + (S.phase || 'prep');
    return `
      <div class="phone-home ${wpCls}" id="phone-home">
        <div class="phone-wp-orb a" aria-hidden="true"></div>
        <div class="phone-wp-orb b" aria-hidden="true"></div>
        ${renderDayWeatherWidget({
          mode: 'phone',
          phoneFoot: `<div class="pwg-foot vdw-phone-foot"><span>${sig.bars > 0 ? `${sig.status}` : '无公网 · 切短波'}</span><span>敌意 ${S.neighborHate || 0}</span></div>`
        })}

        <div class="phone-app-grid" id="phone-app-grid" data-phone-drop-zone="grid">
          ${appIds.map(id => makeIcon(id, true, 'grid')).join('')}
        </div>

        <div class="phone-page-dots" aria-hidden="true">
          <span class="active"></span><span></span>
        </div>

        <div class="phone-dock" id="phone-dock" data-phone-drop-zone="dock">
          ${dockIds.map(id => makeIcon(id, false, 'dock')).join('')}
        </div>
      </div>`;
  }

  function renderPhoneStocks() {
    const st = HC3.Engine.ensureStockState(S);
    const mkt = HC3.Engine.getStockMarketPhase(S);
    const hasEye = HC3.Engine.hasFinanceEye(S);
    const quotes = Object.values(st.quotes || {});
    let mv = 0;
    quotes.forEach(q => { mv += Math.round((st.holdings[q.sym] || 0) * q.price); });
    const latestInsight = st.insightLog && st.insightLog[0] ? st.insightLog[0] : null;

    const makeSpark = (sym, up) => {
      const pts = st.history[sym] || [10, 10];
      const min = Math.min(...pts);
      const max = Math.max(...pts);
      const span = Math.max(0.01, max - min);
      const poly = pts.map((v, i) => {
        const x = (i / Math.max(1, pts.length - 1)) * 56;
        const y = 20 - ((v - min) / span) * 16;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');
      return `<svg viewBox="0 0 56 22" width="56" height="22" aria-hidden="true"><polyline fill="none" stroke="${up ? '#f87171' : '#34d399'}" stroke-width="1.8" points="${poly}"/></svg>`;
    };

    return `
      <div class="phone-app-screen stk-app">
        <div class="pa-header stk-header">
          <button class="pa-back" data-phone-app="home" title="返回桌面">‹</button>
          <div class="pa-title">极寒证券</div>
          <span class="stk-status ${mkt.code}">${escapeHtmlLite(mkt.label)}</span>
        </div>
        <div class="pa-body phone-screen-scroll stk-body">
          <div class="stk-summary">
            <div class="stk-sum-item"><span>可用现金</span><b>¥${(S.cash || 0).toLocaleString()}</b>${(() => { const fz = (st.pendingOrders || []).reduce((acc, o) => acc + (o.side === 'buy' ? (o.lockedCash || 0) : 0), 0); return fz > 0 ? `<small style="display:block;font-size:0.62rem;color:#fbbf24;margin-top:2px">委托冻结 ¥${fz.toLocaleString()}</small>` : ''; })()}</div>
            <div class="stk-sum-item"><span>持仓市值</span><b>¥${mv.toLocaleString()}</b></div>
            <div class="stk-sum-item"><span>T+1 待提现</span><b class="warn">¥${(st.cashPendingT1 || 0).toLocaleString()}</b></div>
          </div>
          <div class="stk-mkt-tip">${escapeHtmlLite(mkt.desc)}</div>

          ${hasEye ? `
          <div class="stk-eye-card">
            <div class="stk-eye-top">
              <b>行情预感 · 风险洞察</b>
              <span class="stk-eye-pill">${st.insightUsedToday ? '今日 0/1' : '今日 1/1'}</span>
            </div>
            <div class="stk-mode-row">
              <button class="stk-mode-btn ${st.abilityMode === 'trend' ? 'active' : ''}" data-stk-mode="trend">趋势预测</button>
              <button class="stk-mode-btn ${st.abilityMode === 'risk' ? 'active' : ''}" data-stk-mode="risk">风险预警</button>
            </div>
            ${latestInsight ? `<div class="stk-insight-box">${escapeHtmlLite(latestInsight.text)}</div>` : '<div class="stk-insight-box muted">异能只能更早看懂市场，无法创造买家或绕过停牌/T+1。</div>'}
          </div>` : ''}

          <div class="stk-list">
            ${quotes.map(q => {
              const held = st.holdings[q.sym] || 0;
              const pBuy = (st.pendingOrders || []).reduce((n, o) => n + ((o.sym === q.sym && o.side === 'buy') ? o.qty : 0), 0);
              const pSell = (st.pendingOrders || []).reduce((n, o) => n + ((o.sym === q.sym && o.side === 'sell') ? o.qty : 0), 0);
              const pendTag = `${pBuy ? ` · <em style="color:#fbbf24;font-style:normal">挂买 ${pBuy}</em>` : ''}${pSell ? ` · <em style="color:#34d399;font-style:normal">挂卖 ${pSell}</em>` : ''}`;
              const up = q.changePct >= 0;
              return `
                <div class="stk-card">
                  <div class="stk-card-top">
                    <div class="stk-name-col">
                      <b>${escapeHtmlLite(q.name)} <span class="stk-sym">${escapeHtmlLite(q.sym)}</span></b>
                      <span class="stk-sector">${escapeHtmlLite(q.sector)} · 持仓 ${held}股${pendTag} · 流动性 ${q.liq}%</span>
                    </div>
                    ${makeSpark(q.sym, up)}
                    <div class="stk-price-col ${up ? 'up' : 'down'}">
                      <b>¥${q.price.toFixed(2)}</b>
                      <span>${up ? '+' : ''}${q.changePct.toFixed(1)}%</span>
                    </div>
                  </div>
                  <div class="stk-rumor">${escapeHtmlLite(q.rumor || '')}</div>
                  <div class="stk-actions">
                    <button class="stk-btn buy" data-stk-buy="${escapeHtmlLite(q.sym)}" ${mkt.halt ? 'disabled' : ''}>买10股</button>
                    <button class="stk-btn sell" data-stk-sell="${escapeHtmlLite(q.sym)}" ${(mkt.halt || held < 10) ? 'disabled' : ''}>卖10股</button>
                    <button class="stk-btn clear" data-stk-clear="${escapeHtmlLite(q.sym)}" ${(mkt.halt || held <= 0) ? 'disabled' : ''}>清仓</button>
                    ${hasEye ? `<button class="stk-btn eye" data-stk-eye="${escapeHtmlLite(q.sym)}" ${st.insightUsedToday ? 'disabled' : ''}>洞察</button>` : ''}
                  </div>
                </div>`;
            }).join('')}
          </div>

          ${st.pendingOrders.length ? `
            <div class="stk-section-title">当日委托（次日撮合 / 结算）</div>
            <div class="stk-orders">
              ${st.pendingOrders.map(o => `
                <div class="stk-order-row">
                  <span>${o.side === 'buy' ? '买入' : '卖出'} ${escapeHtmlLite(o.name)} ${o.qty}股${o.side === 'buy' && o.lockedCash ? ` · <em style="color:#fbbf24;font-style:normal">冻结 ¥${o.lockedCash.toLocaleString()}</em>` : ''}</span>
                  <button class="stk-cancel-btn" data-stk-cancel="${escapeHtmlLite(o.id)}">撤单</button>
                </div>`).join('')}
            </div>` : ''}

          <div class="stk-section-title">交易与行情动态</div>
          <div class="stk-logs">
            ${(st.logs || []).slice(0, 6).map(l => `<div class="stk-log-item">${escapeHtmlLite(l)}</div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  function renderPhoneWechat() {
    if (HC3.Engine && HC3.Engine.ensureDmState) HC3.Engine.ensureDmState(S);
    const hate = S.neighborHate || 0;
    const hateCls = hate >= 65 ? 'danger' : hate >= 35 ? 'warn' : 'ok';
    const contacts = HC3.CHAT_CONTACTS || [];
    const activePeer = (phoneWechatPeer && phoneWechatPeer !== 'group')
      ? contacts.find(c => c.id === phoneWechatPeer)
      : null;

    // 1. 群聊气泡（去重相邻重复消息，更真实自然）
    const rawLogs = (S.chatLog || []).slice(0, 28).slice().reverse();
    const dedupLogs = [];
    for (const entry of rawLogs) {
      const prev = dedupLogs[dedupLogs.length - 1];
      if (prev && prev.who === entry.who && prev.msg === entry.msg) continue;
      dedupLogs.push(entry);
    }
    const groupBubbles = dedupLogs.length
      ? dedupLogs.map(c => {
          const whoRaw = String(c.who || '匿名邻居');
          const isMe = whoRaw.startsWith('你');
          const avatarChar = isMe ? '我' : whoRaw.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '').slice(-1) || '邻';
          const bg = isMe ? '#07c160' : avatarColorFor(whoRaw);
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

    // 2. 泡泡会话列表（真实聊天列表视图）
    const lastGroup = dedupLogs[dedupLogs.length - 1];
    const groupPreview = lastGroup ? `${String(lastGroup.who || '').replace(/（.*?）/g, '')}: ${lastGroup.msg}` : '点击进入幸福里18栋业主群';
    const sessionListHtml = `
      <div class="wc-session-list">
        <button class="wc-session-row is-pinned" data-wc-open="group">
          <div class="wc-avatar wc-av-lg" style="background:#07c160">群</div>
          <div class="wc-session-mid">
            <div class="wc-session-top"><b>幸福里18栋业主群 (42)</b><span class="wc-time">置顶</span></div>
            <div class="wc-session-sub">${escapeHtmlLite(groupPreview)}</div>
          </div>
          <span class="wc-unread-dot ok"></span>
        </button>
        ${contacts.map(c => {
          const dm = (S.dmLogs && S.dmLogs[c.id]) ? S.dmLogs[c.id] : [];
          const last = dm[dm.length - 1] || {};
          const preview = last.kind === 'transfer'
            ? `[转账] ¥${Number(last.amount || 0).toLocaleString()}`
            : (last.kind === 'receipt' ? `[已收款] ${last.title || '交易完成'}` : (last.text || c.tagline));
          const hasAvailOffer = (c.offers || []).some(o => (!o.lockedInitially || (S.dmUnlocked && S.dmUnlocked[o.id])) && !(S.dmBought && S.dmBought[o.id]));
          const hasUnread = !(S.dmRead && S.dmRead[c.id]) && dm.length > 0;
          return `
            <button class="wc-session-row" data-wc-open="${escapeHtmlLite(c.id)}">
              <div class="wc-avatar wc-av-lg" style="background:${c.avatarBg}">${escapeHtmlLite(c.avatarChar)}</div>
              <div class="wc-session-mid">
                <div class="wc-session-top"><b>${escapeHtmlLite(c.name)}</b><span class="wc-time">${escapeHtmlLite(last.time || '')}</span></div>
                <div class="wc-session-sub">${escapeHtmlLite(preview)}</div>
              </div>
              ${hasAvailOffer ? '<span class="wc-trade-badge">可交易</span>' : (hasUnread ? '<span class="wc-unread-dot"></span>' : '')}
            </button>`;
        }).join('')}
      </div>`;

    // 3. 通讯录（全部可点击进入对应群聊或私聊）
    const contactsHtml = `
      <div class="wc-contact-list">
        <div class="wc-contact-group">群聊</div>
        <button class="wc-contact-row is-clickable" data-wc-open="group">
          <div class="wc-avatar" style="background:#07c160">群</div>
          <div class="wc-contact-info"><b>幸福里18栋业主群 (42)</b><span>当前敌意 ${hate}/100 · 动态 ${(S.chatLog || []).length} 条</span></div>
          <span class="wc-contact-arrow">›</span>
        </button>
        <div class="wc-contact-group">楼栋联系人（点击发起私聊）</div>
        ${contacts.map(c => {
          const openOfferCount = (c.offers || []).filter(o => !(S.dmBought && S.dmBought[o.id])).length;
          const desc = c.id === 'anon'
            ? (S.molePurged ? '内鬼已清洗，消息已安全' : `已掌握内鬼线索 ${S.moleClue || 0}/4 · 含加密交易`)
            : `${c.tagline}${openOfferCount ? ' · 有隐藏物品' : ''}`;
          return `
            <button class="wc-contact-row is-clickable" data-wc-open="${escapeHtmlLite(c.id)}">
              <div class="wc-avatar" style="background:${c.avatarBg}">${escapeHtmlLite(c.avatarChar)}</div>
              <div class="wc-contact-info"><b>${escapeHtmlLite(c.name)}</b><span>${escapeHtmlLite(desc)}</span></div>
              <span class="wc-contact-arrow">›</span>
            </button>`;
        }).join('')}
      </div>`;

    // 4. 私聊窗口（消息 + 转账卡片 + 剧情回复 + 隐藏交易）
    let dmBodyHtml = '';
    let dmComposerHtml = '';
    if (activePeer) {
      const dm = (S.dmLogs && S.dmLogs[activePeer.id]) ? S.dmLogs[activePeer.id] : [];
      dmBodyHtml = dm.map(m => {
        if (m.from === 'sys') {
          return `<div class="wc-sys-tip">${escapeHtmlLite(m.text)}${m.time ? ` · ${escapeHtmlLite(m.time)}` : ''}</div>`;
        }
        const isMe = m.from === 'me';
        const avChar = isMe ? '我' : activePeer.avatarChar;
        const avBg = isMe ? '#07c160' : activePeer.avatarBg;
        if (m.kind === 'transfer' || m.kind === 'receipt') {
          const isRcpt = m.kind === 'receipt';
          return `
            <div class="wc-row ${isMe ? 'me' : 'other'}">
              ${!isMe ? `<div class="wc-avatar" style="background:${avBg}">${escapeHtmlLite(avChar)}</div>` : ''}
              <div class="wc-col">
                <div class="wc-transfer-card ${isRcpt ? 'is-receipt' : ''}">
                  <div class="wc-transfer-main">
                    <span class="wc-transfer-ico">${isRcpt ? '✓' : '¥'}</span>
                    <div class="wc-transfer-txt">
                      <b>¥${Number(m.amount || 0).toLocaleString()}.00</b>
                      <span>${escapeHtmlLite(m.title || '泡泡转账')}</span>
                    </div>
                  </div>
                  <div class="wc-transfer-foot">${escapeHtmlLite(isRcpt ? (m.status || '已收款') : '泡泡转账 · 支付成功')}</div>
                </div>
              </div>
              ${isMe ? `<div class="wc-avatar" style="background:${avBg}">${escapeHtmlLite(avChar)}</div>` : ''}
            </div>`;
        }
        return `
          <div class="wc-row ${isMe ? 'me' : 'other'}">
            ${!isMe ? `<div class="wc-avatar" style="background:${avBg}">${escapeHtmlLite(avChar)}</div>` : ''}
            <div class="wc-col">
              <div class="wc-bubble">${escapeHtmlLite(m.text || '')}</div>
              ${m.time ? `<div class="wc-msg-time ${isMe ? 'me' : ''}">${escapeHtmlLite(m.time)}</div>` : ''}
            </div>
            ${isMe ? `<div class="wc-avatar" style="background:${avBg}">${escapeHtmlLite(avChar)}</div>` : ''}
          </div>`;
      }).join('');

      const repliedIds = (S.dmReplied && S.dmReplied[activePeer.id]) ? S.dmReplied[activePeer.id] : [];
      const availReplies = (activePeer.replies || []).filter(r => !repliedIds.includes(r.id));
      const offers = (activePeer.offers || []).filter(o => !o.lockedInitially || (S.dmUnlocked && S.dmUnlocked[o.id]));

      dmComposerHtml = `
        <div class="wc-composer wc-dm-composer">
          ${availReplies.length ? `
            <div class="wc-quick-row">
              ${availReplies.map(r => `<button class="wc-chip" data-wc-reply="${escapeHtmlLite(activePeer.id)}:${escapeHtmlLite(r.id)}">${escapeHtmlLite(r.label)}</button>`).join('')}
            </div>` : '<div class="wc-dm-done-tip">当前剧情对话已全部触发，可留意后续交易或群动态。</div>'}
          ${offers.map(o => {
            const bought = !!(S.dmBought && S.dmBought[o.id]);
            const def = HC3.ITEMS[o.itemId] || {};
            return `
              <div class="wc-offer-bar ${bought ? 'is-bought' : ''}">
                <div class="wc-offer-info">
                  <b>${escapeHtmlLite(def.icon || '')} ${escapeHtmlLite(o.title || def.name)}</b>
                  <span>${escapeHtmlLite(bought ? '已完成转账交易，物品已交付' : (o.desc || '私聊隐藏物品'))}</span>
                </div>
                ${bought
                  ? '<span class="wc-offer-done">已购</span>'
                  : `<button class="wc-transfer-btn" data-wc-buy="${escapeHtmlLite(activePeer.id)}:${escapeHtmlLite(o.id)}">转账 ¥${o.cost.toLocaleString()}</button>`}
              </div>`;
          }).join('')}
        </div>`;
    }

    // 头部与底部栏
    const inSubChat = phoneWechatPeer === 'group' || !!activePeer;
    const headerBackAttr = inSubChat ? 'data-wc-back="1"' : 'data-phone-app="home"';
    const headerTitle = activePeer
      ? activePeer.name
      : (phoneWechatPeer === 'group' ? '幸福里18栋业主群 (42)' : (phoneWechatTab === 'contacts' ? '通讯录' : '泡泡'));
    const headerBadge = activePeer
      ? `<span class="wc-sub-pill cash">余额 ¥${(S.cash || 0).toLocaleString()}</span>`
      : `<span class="wc-sub-pill ${hateCls}">敌意 ${hate}</span>`;
    const headerRight = phoneWechatPeer === 'group'
      ? '<button class="wc-more" data-group="refresh" title="刷新群消息">刷新</button>'
      : (activePeer ? `<span class="wc-role-pill">${escapeHtmlLite(activePeer.role || '联系人')}</span>` : '<button class="wc-more" data-group="refresh" title="刷新动态">刷新</button>');

    let bodyContent = '';
    if (activePeer) {
      bodyContent = dmBodyHtml;
    } else if (phoneWechatPeer === 'group') {
      bodyContent = `
        <div class="wc-sys-tip">${S.molePurged ? '群内内鬼已被清洗，消息泄露风险下降' : `内鬼线索 ${S.moleClue || 0}/4 · ${S.phase === 'extreme' ? '公网已断，仅存缓存记录' : '以下为最新群聊记录'}`}</div>
        ${groupBubbles}`;
    } else if (phoneWechatTab === 'contacts') {
      bodyContent = contactsHtml;
    } else {
      bodyContent = sessionListHtml;
    }

    return `
      <div class="wc-app">
        <div class="wc-header">
          <button class="wc-back" ${headerBackAttr} title="${inSubChat ? '返回消息列表' : '返回桌面'}">‹</button>
          <div class="wc-title">
            <b>${escapeHtmlLite(headerTitle)}</b>
            ${headerBadge}
          </div>
          ${headerRight}
        </div>

        <div class="phone-screen-scroll wc-body">
          ${bodyContent}
        </div>

        ${phoneWechatPeer === 'group' ? `
        <div class="wc-composer">
          <div class="wc-quick-row">
            <button class="wc-chip" data-group="lurk">装穷哭惨</button>
            <button class="wc-chip hot" data-group="flex">发火锅图</button>
            <button class="wc-chip" data-group="bribe">套内鬼话</button>
            <button class="wc-chip" data-group="rumor_bust">辟谣反钓</button>
            <button class="wc-chip" data-group="flash_trade">快闪换物</button>
          </div>
          ${S.moleClue >= 3 && !S.molePurged ? '<button class="wc-danger-btn" id="btn-purge-mole">反向收网：清洗群内内鬼！</button>' : ''}
        </div>` : dmComposerHtml}

        ${!inSubChat ? `
        <div class="wc-tabbar">
          <button class="wc-tab ${phoneWechatTab === 'chat' ? 'active' : ''}" data-phone-wc-tab="chat">
            <span>泡泡</span>
          </button>
          <button class="wc-tab ${phoneWechatTab === 'contacts' ? 'active' : ''}" data-phone-wc-tab="contacts">
            <span>通讯录</span>
          </button>
        </div>` : ''}
      </div>`;
  }

  function renderPhoneNews() {
    const phaseRank = { prep: 0, early: 1, mid: 2, deep: 3, extreme: 4 };
    const curRank = phaseRank[S.phase] ?? 0;
    const sig = phoneSignalInfo();
    const allArticles = (HC3.NEWS_ARTICLES || []).filter(a => (phaseRank[a.minPhase] ?? 0) <= curRank);
    const activeArticle = phoneNewsArticleId ? allArticles.find(a => a.id === phoneNewsArticleId) : null;

    const statusText = sig.bars >= 3 ? '实时更新' : (sig.bars > 0 ? '弱网同步' : '离线缓存');
    const cats = [
      { id: 'all', label: '推荐' },
      { id: 'cold', label: '寒潮' },
      { id: 'life', label: '民生' },
      { id: 'anom', label: '异常' }
    ];

    if (activeArticle) {
      const paras = (activeArticle.body || []).map(p => `<p>${escapeHtmlLite(p)}</p>`).join('');
      return `
        <div class="pn-app pn-modern">
          <div class="pa-header crimson">
            <button class="pa-back" data-news-back="1">‹</button>
            <b>新闻详情</b>
            <span class="pa-tag">${escapeHtmlLite(activeArticle.tag)}</span>
          </div>
          <div class="phone-screen-scroll pa-body pn-article-body">
            <div class="pn-art-kicker">${escapeHtmlLite(activeArticle.tag)}</div>
            <h2 class="pn-art-title">${escapeHtmlLite(activeArticle.title)}</h2>
            <div class="pn-art-meta">
              <span>${escapeHtmlLite(activeArticle.source)}</span>
              <span>${escapeHtmlLite(activeArticle.time)}</span>
              <span>阅读 ${escapeHtmlLite(activeArticle.reads)}</span>
            </div>
            <div class="pn-art-content">${paras}</div>
            <button class="pn-art-return-btn" data-news-back="1">返回新闻列表</button>
          </div>
        </div>`;
    }

    const filtered = allArticles.filter(a => phoneNewsCat === 'all' || a.cat === phoneNewsCat);
    const hero = filtered[0] || allArticles[0];
    const rest = hero ? filtered.filter(a => a.id !== hero.id) : [];

    const listHtml = rest.length ? rest.map(a => `
      <button class="pn-news-card" data-news-open="${a.id}">
        <div class="pn-nc-main">
          <div class="pn-nc-title">${escapeHtmlLite(a.title)}</div>
          <div class="pn-nc-meta">
            <span class="pn-nc-tag is-${escapeHtmlLite(a.cat)}">${escapeHtmlLite(a.tag)}</span>
            <span>${escapeHtmlLite(a.source)}</span>
            <span>${escapeHtmlLite(a.time)}</span>
          </div>
        </div>
        <span class="pn-nc-arrow">›</span>
      </button>`).join('') : '';

    return `
      <div class="pn-app pn-modern">
        <div class="pa-header crimson">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>寒潮新闻</b>
          <span class="pa-tag">${statusText}</span>
        </div>
        <div class="pn-cat-bar">
          ${cats.map(c => `<button class="pn-cat-btn ${phoneNewsCat === c.id ? 'active' : ''}" data-news-cat="${c.id}">${c.label}</button>`).join('')}
        </div>
        <div class="phone-screen-scroll pa-body pn-feed-body">
          ${hero ? `
            <button class="pn-hero-card" data-news-open="${hero.id}">
              <div class="pn-hero-top">
                <span class="pn-hero-pill">头条 · ${escapeHtmlLite(hero.tag)}</span>
                <span class="pn-hero-time">${escapeHtmlLite(hero.time)}</span>
              </div>
              <h3>${escapeHtmlLite(hero.title)}</h3>
              <p>${escapeHtmlLite(hero.summary)}</p>
              <div class="pn-hero-foot">
                <span>${escapeHtmlLite(hero.source)}</span>
                <span>阅读 ${escapeHtmlLite(hero.reads)} · 点击阅读全文</span>
              </div>
            </button>` : '<div class="wc-empty">当前频道暂无已同步的新闻报道。</div>'}
          ${listHtml ? `<div class="pn-card-list">${listHtml}</div>` : ''}
        </div>
      </div>`;
  }

  function pwSvg(kind) {
    if (kind === 'sun') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffd166" stroke-width="1.9"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
    if (kind === 'cloud') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#d0dff0" stroke-width="1.9"><path d="M17.5 19H7a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 10.5a3.5 3.5 0 0 1 .5 8.5z"/></svg>';
    if (kind === 'snow') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#bce6ff" stroke-width="1.8"><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/></svg>';
    if (kind === 'blizzard') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#90d5ff" stroke-width="1.9"><path d="M4 9h11a2 2 0 1 0-2-2"/><path d="M3 13h15a2.5 2.5 0 1 1-2.5 2.5"/><path d="M6 17h7"/></svg>';
    if (kind === 'moon') return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#c8d8ff" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#cfe2ff" stroke-width="1.8"><path d="M17.5 17H7a4 4 0 0 1-.7-7.9A5.2 5.2 0 0 1 16.5 9a3.2 3.2 0 0 1 1 8z"/><path d="M9 20l-1 2M13 20l-1 2M17 20l-1 2"/></svg>';
  }

  function pwCondMeta(temp, hour, dayNum) {
    const isNight = hour < 6 || hour >= 19;
    if (temp <= -45) return { text: '极寒白毛风', icon: 'blizzard' };
    if (temp <= -22) return { text: '强暴雪', icon: 'blizzard' };
    if (temp <= -5) return { text: '大雪降温', icon: 'snow' };
    if (temp <= 2) return { text: '雨夹雪', icon: 'sleet' };
    if (temp <= 8) return { text: isNight ? '阴冷' : '多云转阴', icon: isNight ? 'moon' : 'cloud' };
    return { text: isNight ? '晴朗微寒' : '晴间多云', icon: isNight ? 'moon' : 'sun' };
  }

  function renderPhoneWeather() {
    const curTemp = Math.round(S.outTemp != null ? S.outTemp : 0);
    const roomTemp = Math.round(S.roomTemp != null ? S.roomTemp : 20);
    const diff = roomTemp - curTemp;
    const minOfDay = (S.minute != null ? S.minute : 720);
    const curHour = Math.floor(minOfDay / 60) % 24;
    const weekNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const baseWd = ((S.day || 0) % 7 + 7 + 3) % 7;

    const rawFc = HC3.Engine.getWeatherForecast ? HC3.Engine.getWeatherForecast(S, 6) : [];
    const curCond = pwCondMeta(curTemp, curHour, S.day || 0);

    // Theme gradient matched to temperature & time
    let skyCls = 'is-mild';
    if (curTemp <= -30) skyCls = 'is-arctic';
    else if (curTemp <= -5) skyCls = 'is-snow';
    else if (curHour < 6 || curHour >= 19) skyCls = 'is-night';

    // Realistic hourly strip (diurnal wave anchored to current temp)
    const hourly = [];
    for (let i = 0; i < 8; i++) {
      const h = (curHour + i) % 24;
      const diurnal = Math.round(Math.sin((h - 8) / 24 * Math.PI * 2) * (curTemp <= -20 ? 3 : 4));
      const baseDiurnal = Math.round(Math.sin((curHour - 8) / 24 * Math.PI * 2) * (curTemp <= -20 ? 3 : 4));
      const t = curTemp + (diurnal - baseDiurnal);
      const cm = pwCondMeta(t, h, S.day || 0);
      hourly.push({ label: i === 0 ? '现在' : `${String(h).padStart(2, '0')}时`, temp: t, icon: cm.icon });
    }

    // 7-day forecast (anchor Today to current outdoor temp)
    const todayLow = curTemp - (curTemp <= -20 ? 4 : 3);
    const todayHigh = curTemp + (curTemp <= -20 ? 2 : 4);
    const days7 = [
      { label: '今天', low: todayLow, high: todayHigh, tag: S.day < 0 && S.day >= -3 ? '寒潮将至' : '', icon: curCond.icon, isToday: true }
    ];
    rawFc.forEach((f, idx) => {
      const wd = weekNames[(baseWd + idx + 1) % 7];
      const lbl = idx === 0 ? '明天' : wd;
      const hi = f.temp + (f.temp <= -20 ? 2 : 3);
      const lo = f.temp - (f.temp <= -20 ? 5 : 4);
      const cm = pwCondMeta(f.temp, 14, f.day);
      let shortTag = '';
      if (f.day === 0) shortTag = '极寒';
      else if (f.day === 7 || f.day === 17 || f.day === 29) shortTag = '骤降';
      days7.push({ label: lbl, low: lo, high: hi, tag: shortTag, icon: cm.icon, isToday: false });
    });

    const minAll = Math.min(...days7.map(d => d.low));
    const maxAll = Math.max(...days7.map(d => d.high));
    const span = Math.max(1, maxAll - minAll);

    // Realistic meteorological metrics
    const windLevel = curTemp <= -45 ? 9 : curTemp <= -25 ? 7 : curTemp <= -5 ? 5 : curTemp <= 3 ? 4 : 2;
    const windDir = curTemp <= 0 ? '西北风' : '北风';
    const feelsLike = curTemp - Math.round(windLevel * 0.9);
    const humidity = curTemp <= -25 ? 38 : curTemp <= -5 ? 56 : curTemp <= 5 ? 72 : 58;
    const pressure = Math.min(1062, Math.max(1012, 1018 + Math.round(Math.max(0, 12 - curTemp) * 0.65)));
    const vis = curTemp <= -40 ? '0.2 km' : curTemp <= -20 ? '0.8 km' : curTemp <= -5 ? '3.5 km' : '12 km';
    const uvText = curTemp <= -20 ? '极弱' : curTemp <= 0 ? '弱' : '中';

    // Realistic warning banner
    let warnBanner = '';
    if (curTemp <= -45) warnBanner = { cls: 'is-red', title: '市气象台信号中断', desc: '当前数据为本地自动观测站末次回传。极高失温风险，请勿无防护外出。' };
    else if (curTemp <= -15 || S.day >= 0) warnBanner = { cls: 'is-red', title: '寒潮红色预警信号', desc: '24小时内最低气温将继续骤降，伴随强风与道路结冰，请注意防寒保暖。' };
    else if (S.day >= -5) warnBanner = { cls: 'is-amber', title: '寒潮黄色预警信号', desc: '强冷空气正自西伯利亚南下，预计未来数日气温出现断崖式下跌。' };

    return `
      <div class="pw-app ${skyCls}">
        <div class="pw-topbar">
          <button class="pa-back" data-phone-app="home">‹</button>
          <div class="pw-loc">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
            <span>城区 · 1802 附近</span>
          </div>
          <span class="pw-live-dot">${S.day < 0 ? '自动站' : '离线估算'}</span>
        </div>

        <div class="phone-screen-scroll pw-scroll">
          <section class="pw-hero-v2">
            <div class="pw-city">城区</div>
            <div class="pw-temp-main">${curTemp}°</div>
            <div class="pw-cond-text">${curCond.text}</div>
            <div class="pw-hilo">最高 ${todayHigh}° &nbsp;&nbsp; 最低 ${todayLow}°</div>
          </section>

          ${warnBanner ? `
            <div class="pw-warn-card ${warnBanner.cls}">
              <div class="pw-warn-title">${warnBanner.title}</div>
              <div class="pw-warn-desc">${warnBanner.desc}</div>
            </div>` : ''}

          <section class="pw-glass-card">
            <div class="pw-card-cap">24 小时预报</div>
            <div class="pw-hourly-row">
              ${hourly.map(h => `
                <div class="pw-hour-cell">
                  <span class="pw-hour-lbl">${h.label}</span>
                  <span class="pw-hour-ico">${pwSvg(h.icon)}</span>
                  <b class="pw-hour-val">${h.temp}°</b>
                </div>`).join('')}
            </div>
          </section>

          <section class="pw-glass-card">
            <div class="pw-card-cap">7 日预报</div>
            <div class="pw-daily-list">
              ${days7.map(d => {
                const leftPct = Math.round(((d.low - minAll) / span) * 100);
                const widthPct = Math.max(10, Math.round(((d.high - d.low) / span) * 100));
                const barCls = d.high <= -15 ? 'is-ice' : d.high <= 2 ? 'is-cold' : 'is-cool';
                return `
                  <div class="pw-day-row ${d.isToday ? 'is-today' : ''}">
                    <span class="pw-day-lbl">${d.label}</span>
                    <span class="pw-day-ico">${pwSvg(d.icon)}</span>
                    <span class="pw-day-lo">${d.low}°</span>
                    <div class="pw-range-track">
                      <div class="pw-range-fill ${barCls}" style="left:${leftPct}%;width:${widthPct}%"></div>
                    </div>
                    <span class="pw-day-hi">${d.high}°</span>
                  </div>`;
              }).join('')}
            </div>
          </section>

          <section class="pw-metrics-grid">
            <div class="pw-metric-tile">
              <div class="pw-m-label">体感温度</div>
              <div class="pw-m-val">${feelsLike}°</div>
              <div class="pw-m-sub">${feelsLike < curTemp ? '风寒效应显著' : '与实测接近'}</div>
            </div>
            <div class="pw-metric-tile">
              <div class="pw-m-label">${windDir}</div>
              <div class="pw-m-val">${windLevel} 级</div>
              <div class="pw-m-sub">${windLevel >= 7 ? '高空阵风强劲' : windLevel >= 4 ? '冷风刺骨' : '微风吹拂'}</div>
            </div>
            <div class="pw-metric-tile">
              <div class="pw-m-label">相对湿度</div>
              <div class="pw-m-val">${humidity}%</div>
              <div class="pw-m-sub">室外大气</div>
            </div>
            <div class="pw-metric-tile">
              <div class="pw-m-label">海平面气压</div>
              <div class="pw-m-val">${pressure}</div>
              <div class="pw-m-sub">hPa · ${pressure >= 1030 ? '强冷高压' : '稳定'}</div>
            </div>
            <div class="pw-metric-tile">
              <div class="pw-m-label">能见度</div>
              <div class="pw-m-val">${vis}</div>
              <div class="pw-m-sub">${windLevel >= 7 ? '风雪遮蔽视线' : '视野尚可'}</div>
            </div>
            <div class="pw-metric-tile">
              <div class="pw-m-label">紫外线指数</div>
              <div class="pw-m-val">${uvText}</div>
              <div class="pw-m-sub">06:48 / 17:12</div>
            </div>
          </section>

          <section class="pw-glass-card pw-indoor-cmp">
            <div class="pw-card-cap">室内外温度对比</div>
            <div class="pw-cmp-row">
              <div><span class="pw-cmp-lbl">室外</span><b>${curTemp}℃</b></div>
              <div class="pw-cmp-delta">温差 ${diff}℃</div>
              <div><span class="pw-cmp-lbl">1802 室内</span><b>${roomTemp}℃</b></div>
            </div>
          </section>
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
    const pBat = Math.max(0, Math.min(100, Math.round(typeof S.phoneBattery === 'number' ? S.phoneBattery : 85)));
    const maxBat = S.maxBattery || 100;
    const bunkerPct = Math.max(0, Math.min(100, Math.round(((S.battery || 0) / maxBat) * 100)));
    const ph = S.phase || 'prep';
    const gridOn = (ph === 'prep' || ph === 'early') && S.powerLvl !== 'L1';
    const aaCount = (HC3.Grid && HC3.Grid.countItem) ? HC3.Grid.countItem(S, 'battery_aa') : 0;
    const isFull = pBat >= 100;
    const barCls = pBat <= 20 ? 'low' : (pBat >= 80 ? 'full' : '');
    return `
      <div class="pn-notes-app">
        <div class="pa-header" style="background:linear-gradient(90deg,#15803d,#16a34a)">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>手机充电</b>
          <span class="pa-tag">${pBat}%</span>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="pwr-hero">
            <div class="pwr-big">${pBat}%</div>
            <div class="pwr-bar"><div class="pwr-bar-fill ${barCls}" style="width:${pBat}%"></div></div>
            <div class="pwr-sub">手机电量 · 独立计电（安全屋蓄电池 ${bunkerPct}%）</div>
          </div>
          <div class="pn-section-label">为手机充电</div>
          <div class="pwr-grid">
            <button class="pwr-btn" data-charge-phone="grid" ${isFull || !gridOn ? 'disabled' : ''}>
              <b>🔌 插座直充</b>
              <span>${gridOn ? '手机 +50% · 耗时 15 分钟' : '当前无市电'}</span>
            </button>
            <button class="pwr-btn" data-charge-phone="bunker" ${isFull || (S.battery || 0) < 10 ? 'disabled' : ''}>
              <b>🔋 从安全屋供电</b>
              <span>手机 +35% · 安全屋 -10%（余${bunkerPct}%）</span>
            </button>
            <button class="pwr-btn" data-charge-phone="battery_aa" ${isFull || aaCount < 1 ? 'disabled' : ''}>
              <b>🔋 五号电池应急</b>
              <span>手机 +25% · 消耗1组（余${aaCount}组）</span>
            </button>
            <button class="pwr-btn" data-charge-phone="crank" ${isFull || (S.energy || 0) < 12 ? 'disabled' : ''}>
              <b>⚡ 手摇应急充</b>
              <span>手机 +18% · -12精力</span>
            </button>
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


  function renderPhoneSettings() {
    const preset = (HC3.Audio && HC3.Audio.getPreset) ? HC3.Audio.getPreset() : 'mute';
    const volPct = (HC3.Audio && HC3.Audio.getVolume) ? Math.round(HC3.Audio.getVolume() * 100) : 50;
    const modes = [
      { id: 'standard', label: '标准环境音' },
      { id: 'immersive', label: '沉浸环境音' },
      { id: 'mute', label: '静音' }
    ];
    return `
      <div class="phone-app-screen ps-settings-app">
        <div class="pa-header">
          <button class="pa-back" data-phone-app="home">‹</button>
          <div class="pa-title">系统设置</div>
        </div>
        <div class="phone-screen-scroll pa-body">
          <div class="ps-card">
            <div class="ps-card-title">声音与环境音</div>
            <div class="ps-mode-row">
              ${modes.map(m => `<button class="ps-mode-btn ${preset === m.id ? 'is-active' : ''}" data-phone-audio-preset="${m.id}">${m.label}</button>`).join('')}
            </div>
            <div class="ps-vol-row">
              <span>环境音量</span>
              <input type="range" id="phone-audio-vol" min="0" max="100" step="1" value="${volPct}">
              <b id="phone-audio-vol-num">${volPct}%</b>
            </div>
            <div class="ps-hint">环境音仅保留风雪、壁炉与室内氛围声，无刺耳按钮提示音。</div>
          </div>

          <div class="ps-card">
            <div class="ps-card-title">存档与系统</div>
            <div class="ps-info-row"><span>当前版本</span><b>v32.38</b></div>
            <div class="ps-info-row"><span>当前进度</span><b>${fmtDay(S.day)}</b></div>
            <button class="ps-danger-btn" id="btn-phone-reset-run">放弃本局并开启新轮回</button>
          </div>
        </div>
      </div>`;
  }

  function renderPhoneShade() {
    const preset = (HC3.Audio && HC3.Audio.getPreset) ? HC3.Audio.getPreset() : 'mute';
    const isMuted = preset === 'mute';
    const batPct = Math.round(Math.max(0, Math.min(100, (typeof S.phoneBattery === 'number' ? S.phoneBattery : 85))));
    const sig = phoneSignalInfo();
    const phaseRankN = { prep: 0, early: 1, mid: 2, deep: 3, extreme: 4 };
    const curRankN = phaseRankN[S.phase] ?? 0;
    const notifs = (HC3.NEWS_ARTICLES || []).filter(a => (phaseRankN[a.minPhase] ?? 0) <= curRankN).slice(0, 4);
    const isNotif = phoneShadeTab === 'notif';
    return `
      <div class="phone-shade-overlay" id="phone-shade-overlay">
        <div class="phone-shade-tabs">
          <button class="phone-shade-tab ${isNotif ? 'active' : ''}" data-shade-tab="notif">通知中心</button>
          <button class="phone-shade-tab ${!isNotif ? 'active' : ''}" data-shade-tab="control">控制中心</button>
          <button class="phone-shade-close" id="btn-close-shade">收起</button>
        </div>
        <div class="phone-shade-panel">
          ${isNotif ? `
            <div class="phone-notif-list">
              ${notifs.length ? notifs.map(n => `
                <button class="phone-notif-card" data-shade-app="news">
                  <span class="pnc-top"><b>寒潮新闻 · ${escapeHtmlLite(n.tag || '快讯')}</b><small>${escapeHtmlLite(n.time || '')}</small></span>
                  <span class="pnc-txt">${escapeHtmlLite(n.title)}</span>
                </button>`).join('') : '<div class="phone-notif-empty">暂无新通知</div>'}
            </div>
          ` : `
            <div class="phone-cc-grid">
              <button class="phone-cc-tile ${!isMuted ? 'is-on' : ''}" id="btn-shade-audio">
                <span class="pcc-ico">${isMuted ? '🔇' : '🔊'}</span>
                <span class="pcc-lbl">${isMuted ? '已静音' : '环境音开'}</span>
              </button>
              <button class="phone-cc-tile is-on" data-shade-app="weather">
                <span class="pcc-ico">🌡️</span>
                <span class="pcc-lbl">室外 ${Math.round(S.outTemp || 0)}℃</span>
              </button>
              <button class="phone-cc-tile ${batPct <= 25 ? 'is-warn' : 'is-on'}" data-shade-app="power">
                <span class="pcc-ico">🔋</span>
                <span class="pcc-lbl">电量 ${batPct}%</span>
              </button>
              <button class="phone-cc-tile ${sig.bars > 0 ? 'is-on' : 'is-warn'}" data-shade-app="news">
                <span class="pcc-ico">${sig.bars > 0 ? '📶' : '📻'}</span>
                <span class="pcc-lbl">${sig.bars > 0 ? sig.net : '短波'}</span>
              </button>
            </div>
            <div class="phone-cc-bright">
              <span>☀️ 亮度</span>
              <input type="range" id="phone-bright-slider" min="45" max="110" step="1" value="${phoneBrightness}">
              <b id="phone-bright-val">${phoneBrightness}%</b>
            </div>
          `}
        </div>
        <div class="phone-shade-handle" id="phone-shade-handle"><span></span></div>
      </div>`;
  }
  function renderSocial() {
    let screen = '';
    if (phoneApp === 'wechat') screen = renderPhoneWechat();
    else if (phoneApp === 'news') screen = renderPhoneNews();
    else if (phoneApp === 'weather') screen = renderPhoneWeather();
    else if (phoneApp === 'market') screen = renderPhoneMarket();
    else if (phoneApp === 'radio') { phoneApp = 'news'; screen = renderPhoneNews(); }
    else if (phoneApp === 'power') screen = renderPhonePower();
    else if (phoneApp === 'stocks') screen = renderPhoneStocks();
    else if (phoneApp === 'loan') screen = renderPhoneLoanScreen();
    else if (phoneApp === 'meituan') screen = renderPhoneMeituanScreen();
    else if (phoneApp === 'history') screen = `<div class="phone-app-screen"><div class="pa-header"><button class="pa-back" data-phone-app="home">‹</button><div class="pa-title">生存日志与曲线</div></div><div class="pa-body phone-embed-body">${renderHistoryDrawerContent()}</div></div>`;
    else if (phoneApp === 'settings') screen = renderPhoneSettings();
    else if (phoneApp === 'recents') screen = renderPhoneRecents();
    else screen = renderPhoneHome();

    return `
      <div class="phone-overlay" role="dialog" aria-label="随身智能手机">
        <div class="phone-scrim" id="vn-scrim"></div>
        <div class="phone-device">
          <span class="phone-hw-btn is-mute" aria-hidden="true"></span>
          <span class="phone-hw-btn is-vol-up" aria-hidden="true"></span>
          <span class="phone-hw-btn is-vol-down" aria-hidden="true"></span>
          <button class="phone-hw-btn is-power" id="btn-close-phone-hw" title="锁屏 / 收起手机" aria-label="锁屏"></button>
          <button class="phone-putaway-btn" id="btn-close-phone" title="收起手机（Esc）">×</button>
          <div class="phone-screen" style="filter:brightness(${(Math.max(45, Math.min(110, phoneBrightness)) / 100).toFixed(2)})">
            ${renderPhoneStatusBar()}
            ${phoneBannerMsg ? `<div class="phone-push-banner" id="phone-push-banner"><span class="ppb-dot"></span><span>${escapeHtmlLite(phoneBannerMsg)}</span></div>` : ''}
            ${phoneShadeOpen ? renderPhoneShade() : ''}
            <div class="phone-viewport">
              ${screen}
            </div>
            <div class="phone-navbar phone-classic-nav" aria-label="安卓三大金刚键">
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
    const axisLabels = { blood: '体能', devour: '吞噬', forge: '制作', mind: '感知', omen: '预兆' };
    const origin = HC3.ORIGINS.find(o => o.id === S.originId);
    if (!S.abilities || !S.abilities.length) {
      return `<div class="card"><p class="muted">当前尚未觉醒任何异能。</p></div>`;
    }
    return `
      <div class="card">
        <h3>已觉醒异能（身体负荷 ${S.bodyLoad}/100 · 失控风险 ${S.mutation}%）</h3>
        <div class="tier-bar" style="margin:4px 0 8px"><div class="mut-bar-fill" style="width:${Math.min(100, Math.max(0, S.mutation || 0))}%"></div></div>
        ${S.mutation >= 65 ? '<div class="mut-warn">失控风险偏高，继续强行强化可能触发副作用。</div>' : ''}
        <div class="row-wrap" style="margin:6px 0">${Object.entries(S.axes || {}).map(([ax, val]) => `<span class="badge ${val >= 2 ? 'warm' : ''}">${axisLabels[ax] || ax} ${val}</span>`).join('')}</div>
        <div class="muted" style="margin-bottom:6px">已触发关键线索：<b>${Object.keys(S.flags || {}).length}</b> 项</div>
        <p class="muted">开局来源：<b>${origin ? origin.name : '普通'}</b> · 组合效果：${S.activeSynergies.length ? S.activeSynergies.join('、') : '暂未触发'}</p>
        ${S.abilities.map(a => {
          const def = (HC3.ABILITIES && HC3.ABILITIES[a.id]) || HC3.START_ABILITIES[a.id] || HC3.MID_ABILITIES[a.id];
          if (!def) return '';
          const branches = (def.branches || []).map(b =>
            `<button class="btn" data-evolve="${a.id}:${b.id}:0">安全强化 · ${b.name}</button>`
          ).join('');
          return `<div class="bar-item" style="margin-bottom:8px">
            <b>${def.name} · ${a.lv}级 ${a.distorted ? '<span class="badge danger">失控倾向</span>' : ''}</b>
            <div class="muted">${def.desc}</div>
            <div class="row-wrap" style="margin-top:6px">
              ${a.lv < 4 ? `${branches}<button class="btn danger" data-evolve="${a.id}:none:1">冒险强化（失控风险 +22%）</button>` : '<span class="badge warm">已升满级</span>'}
            </div>
          </div>`;
        }).join('')}
      </div>`;
  }

  function renderCodexArchive() {
    const meta = HC3.State.loadMeta();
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
      <div class="card frost">
        <h3>档案与图鉴</h3>
        <p>历史总局数：<b>${meta.runs}</b> · 回响点：<b>${meta.echoPoints}</b> · 剧情总数：<b>${allEvs.length}</b> 篇 · 完成度：<b>${codexPct}%</b></p>
        ${S.causeRevealed && cause ? `<p class="muted">已查明寒潮成因：<b>${cause.name}</b></p>` : ''}
        <div class="tier-bar" style="margin:4px 0 6px"><div class="codex-bar-fill" style="width:${Math.min(100, Math.max(0, codexPct))}%"></div></div>
        <div class="phase-dist-strip">${phaseDistHtml}</div>
        <div class="grid-3" style="margin:8px 0">
          <div class="bar-item"><div class="muted">最佳生存</div><b>${fmtDay(meta.bestDay || 0)}</b></div>
          <div class="bar-item"><div class="muted">最大温差</div><b>${meta.bestContrast || 0}℃</b></div>
          <div class="bar-item"><div class="muted">已获勋章</div><b>${(meta.achievements || []).length}/${(HC3.ACHIEVEMENTS || []).length}</b></div>
        </div>
        <div class="codex-filter-bar">
          <button class="filter-pill ${codexFilter === 'all' ? 'active' : ''}" data-codex-filter="all">全部 (${codexTotal})</button>
          <button class="filter-pill ${codexFilter === 'unlocked' ? 'active' : ''}" data-codex-filter="unlocked">已解锁 (${codexDone})</button>
          <button class="filter-pill ${codexFilter === 'locked' ? 'active' : ''}" data-codex-filter="locked">未解锁 (${Math.max(0, codexTotal - codexDone)})</button>
        </div>
        <h3 style="margin-top:10px">结局图鉴（${meta.endings.length}/${HC3.ENDINGS.length}）</h3>
        <div class="codex-grid">${HC3.ENDINGS.filter(e => codexFilter === 'all' || (codexFilter === 'unlocked' ? meta.endings.includes(e.id) : !meta.endings.includes(e.id))).map(e => {
          const ok = meta.endings.includes(e.id);
          if (!ok) return `<div class="codex-card"><b>未解锁</b><div class="muted" style="margin-top:4px">达成对应结局后显示详情。</div></div>`;
          return `<div class="codex-card unlocked"><div class="row-wrap" style="justify-content:space-between"><b>${e.title}</b><span class="badge warm">${e.tier}</span></div><div class="muted" style="margin-top:4px">${e.desc}</div></div>`;
        }).join('') || '<div class="muted">暂无条目。</div>'}</div>
        <h3 style="margin-top:12px">成因档案（${meta.codexCauses.length}/${HC3.CAUSES.length}）</h3>
        <div class="codex-grid">${HC3.CAUSES.filter(c => codexFilter === 'all' || (codexFilter === 'unlocked' ? meta.codexCauses.includes(c.id) : !meta.codexCauses.includes(c.id))).map(c => {
          const ok = meta.codexCauses.includes(c.id);
          if (!ok) return `<div class="codex-card"><b>未解锁</b><div class="muted" style="margin-top:4px">收集更多线索后解锁寒潮成因。</div></div>`;
          return `<div class="codex-card cause-unlocked"><b>${c.name}</b><div class="muted" style="margin-top:4px">${c.desc}</div></div>`;
        }).join('') || '<div class="muted">暂无条目。</div>'}</div>
        <h3 style="margin-top:12px">勋章（${(meta.achievements || []).length}/${(HC3.ACHIEVEMENTS || []).length}）</h3>
        <div class="codex-grid">${(HC3.ACHIEVEMENTS || []).filter(a => codexFilter === 'all' || (codexFilter === 'unlocked' ? (meta.achievements || []).includes(a.id) : !(meta.achievements || []).includes(a.id))).map(a => {
          const ok = (meta.achievements || []).includes(a.id);
          return `<div class="codex-card ${ok ? 'unlocked' : ''}"><div class="row-wrap" style="justify-content:space-between"><b>${a.name}</b><span class="badge ${ok ? 'warm' : ''}">${ok ? '已解锁' : '未达成'}</span></div><div class="muted" style="margin-top:4px">${a.desc}</div></div>`;
        }).join('') || '<div class="muted">暂无条目。</div>'}</div>
        <h3 style="margin-top:14px">继承加成（回响点 ${meta.echoPoints}）</h3>
        <div class="codex-grid">
          ${HC3.LEGACY_PERKS.map(p => {
            const own = meta.perks.includes(p.id);
            return `<div class="codex-card ${own ? 'unlocked' : ''}"><div class="row-wrap" style="justify-content:space-between"><b>${p.name}</b><span class="badge ${own ? 'warm' : 'frost'}">${own ? '已拥有' : p.cost + ' 点'}</span></div><div class="muted" style="margin:4px 0 6px">${p.desc}</div><button class="btn primary" data-perk="${p.id}" ${own ? 'disabled' : ''}>${own ? '已解锁' : '兑换'}</button></div>`;
          }).join('')}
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
      fullscreen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
      exitFullscreen: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>',
      close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    };
    return icons[name] || '';
  }

  function renderDayWeatherWidget(opts) {
    const mode = (opts && opts.mode) || 'desk';
    const phaseLabel = { prep: '筹备期', early: '初寒期', mid: '崩解期', deep: '深寒期', extreme: '极寒期' }[S.phase] || '';
    const isPre = S.day < 0;
    const dateEyebrow = isPre ? '距极寒降临' : '极寒生存';
    const dateNum = isPre ? Math.abs(S.day) : S.day;
    const eng = Math.max(0, Math.min(100, S.energy == null ? 100 : S.energy));
    const tempCold = (S.outTemp || 0) <= -20 ? '❄️' : ((S.outTemp || 0) <= 0 ? '🌨️' : '⛅');
    const phoneFoot = (opts && opts.phoneFoot) ? opts.phoneFoot : '';
    const isPhone = mode === 'phone';
    const openTag = isPhone
      ? `<div class="vn-desk-widget is-phone-bound is-clickable" data-phone-app="weather" role="button" tabindex="0" aria-label="打开气象台与未来预报" title="点击打开气象台与未来预报">`
      : `<div class="vn-desk-widget" aria-label="状态小组件">`;
    return `
      ${openTag}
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
        ${phoneFoot}
      </div>`;
  }

  function renderFirstGuidePill() {
    if (!S || S.firstGuideDone || activeDrawer || S.extract || S.gameOver || introMode !== 'none') return '';
    const g = getFirstStepGuide();
    return `<div class="vn-first-guide" id="vn-first-guide">
      <span class="vfg-dot"></span>
      <span class="vfg-text">${escapeHtmlLite(g.hint)}</span>
      <button class="vfg-btn" id="btn-dismiss-guide">知道了</button>
    </div>`;
  }

  function renderVnHudTrackedRecipe() {
    if (!S.trackedRecipeId || !HC3.RECIPES) return '';
    const rec = HC3.RECIPES.find(r => r.id === S.trackedRecipeId);
    if (!rec) return '';
    const needMap = rec.need || rec.in || {};
    const entries = Object.entries(needMap);
    if (!entries.length) return '';
    let allReady = true;
    const rowsHtml = entries.map(([id, qty]) => {
      const have = (HC3.Grid && HC3.Grid.countItem) ? HC3.Grid.countItem(S, id) : 0;
      const ok = have >= qty;
      if (!ok) allReady = false;
      const nm = (HC3.ITEMS && HC3.ITEMS[id] && HC3.ITEMS[id].name) ? HC3.ITEMS[id].name : id;
      return `<div class="vht-row ${ok ? 'is-ok' : 'is-miss'}"><span class="vht-mark">${ok ? '✓' : '○'}</span><span class="vht-name">${escapeHtml(nm)}</span><b>${have}/${qty}</b></div>`;
    }).join('');
    return `
      <div class="vn-hud-track ${allReady ? 'is-ready' : ''}" aria-label="追踪配方清单">
        <div class="vht-head">
          <b>${escapeHtml(rec.name)}${allReady ? ' <em class="vht-ready">可做</em>' : ''}</b>
          <button class="vht-close" id="btn-clear-tracked-recipe" title="取消追踪" aria-label="取消追踪">×</button>
        </div>
        <div class="vht-list">${rowsHtml}</div>
      </div>`;
  }

  function renderVnHudLeft() {
    return `
      <aside class="vn-hud-left">
        ${renderDayWeatherWidget({ mode: 'desk' })}
        ${renderVnHudStats()}
        ${renderVnHudTrackedRecipe()}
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
    return '';
  }

  function renderVnRail() {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    const items = [
      ['bunker', 'bunker', '避难所', false],
      ['inv', 'inv', '背包', false],
      ['extract', 'extract', '出门', Boolean(S.extract)],
      ['social', 'social', '手机', (S.chatLog && S.chatLog.length > 0) || S.phase !== 'prep'],
      ...(S.abilities && S.abilities.length ? [['ability', 'ability', '异能', false]] : [])
    ];
    return `
      <nav class="vn-rail" aria-label="快捷功能侧边栏">
        ${items.map(([key, icon, label, dot]) => `
          <button class="vn-rail-btn ${activeDrawer === key ? 'active' : ''}" data-drawer="${key}" title="${label}">
            ${dot ? '<span class="vn-rail-dot"></span>' : ''}
            ${vnIcon(icon)}
            <span>${label}</span>
          </button>`).join('')}
        <span class="vn-rail-sep" aria-hidden="true"></span>
        <button class="vn-rail-btn vn-rail-fs ${isFs ? 'is-fs-active' : ''}" id="btn-fullscreen-landscape" title="${isFs ? '退出全屏' : '进入全屏'}" aria-label="${isFs ? '退出全屏' : '进入全屏'}">
          ${vnIcon(isFs ? 'exitFullscreen' : 'fullscreen')}
          <span>${isFs ? '退出' : '全屏'}</span>
        </button>
      </nav>`;
  }

  function renderVnDialogue() {
    if (S.gameOver) {
      return `<div class="vn-dialogue-wrap"><div class="vn-dialogue">${renderEndingBox()}</div></div>`;
    }
    const phaseMap = { prep: '筹备黄金期', early: '初寒降临', mid: '秩序崩解', deep: '深寒长夜', extreme: '极寒终局' };
    const phaseName = phaseMap[S.phase] || S.phase;
    const genreMap = { cozy: '温暖时刻', mystery: '悬疑线索', prep: '筹备行动', suspense: '暗流危机', combat: '突袭冲突', anomaly: '异常觉醒', social: '邻里风波' };
    const dateLabel = S.day < 0 ? `距极寒降临 ${Math.abs(S.day)} 天` : `灾变第 ${S.day} 天`;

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
              <span class="vn-meta-date">${dateLabel}</span>
            </div>
            <h2 class="vn-dlg-title">${ev.title}</h2>
            <div class="vn-dlg-text">${ev.text || ev.desc || ''}</div>
            <div class="vn-choices">${choices}</div>
          </div>
        </div>`;
    }

    return `
      <div class="vn-nextday-dock">
        <button class="vn-primary-btn vn-nextday-pill" id="btn-next-day" ${S.extract ? 'disabled' : ''}>进入下一天</button>
      </div>`;
  }

  function renderLoanAppContent() {
    const isPrep = (S.phase === 'prep' || S.day < 0);
    const hasFin = (S.abilities || []).some(a => a.id === 'finance_eye');
    const heat = Math.max(0, Math.min(100, S.heat || 0));
    const maxQuota = hasFin ? 220000 : 120000;
    const estPerRun = hasFin ? 19000 : 12000;
    const usedEst = Math.min(maxQuota, (S.log || []).filter(l => /套现|变现/.test(l.text || '')).length * estPerRun);
    const remainQuota = Math.max(isPrep ? 15000 : 0, maxQuota - usedEst);
    const quotaPct = Math.round((remainQuota / maxQuota) * 100);
    const term = [3, 6, 12].includes(phoneLoanTerm) ? phoneLoanTerm : 6;
    const rateMap = { 3: 0.0006, 6: 0.0005, 12: 0.00045 };
    const dailyRate = rateMap[term];
    const monthlyPay = Math.round(estPerRun / term + estPerRun * dailyRate * 30);
    const heatCls = heat >= 60 ? 'is-danger' : heat >= 35 ? 'is-warn' : 'is-safe';
    const heatLabel = heat >= 60 ? '高危风控' : heat >= 35 ? '触发预警' : '信用正常';

    return `
      <div class="loan-app-shell">
        <div class="loan-hero-card">
          <div class="loan-hero-top">
            <span class="loan-brand-tag">极融信用 · 极速放款</span>
            <span class="loan-cash-pill">余额 ¥${(S.cash || 0).toLocaleString()}</span>
          </div>
          <div class="loan-quota-label">${isPrep ? '预估可借额度（元）' : '通道状态'}</div>
          <div class="loan-quota-num">${isPrep ? remainQuota.toLocaleString() : '已冻结'}</div>
          <div class="loan-hero-meta">
            <span>日利率 ${(dailyRate * 100).toFixed(2)}%</span>
            <span>单笔预计 ¥${(hasFin ? 16500 : 9500).toLocaleString()}起</span>
            <span>${hasFin ? '金融眼加成' : '常规额度'}</span>
          </div>
          <div class="loan-progress-track">
            <div class="loan-progress-fill" style="width:${isPrep ? quotaPct : 0}%"></div>
          </div>
          <div class="loan-progress-cap"><span>剩余额度 ${quotaPct}%</span><span>总额度 ¥${maxQuota.toLocaleString()}</span></div>
        </div>

        ${isPrep ? `
          <div class="loan-panel">
            <div class="loan-panel-title">
              <b>分期试算（仅供参考）</b>
              <span class="loan-badge">随借随还</span>
            </div>
            <div class="loan-term-row">
              ${[3, 6, 12].map(t => `
                <button class="loan-term-btn ${term === t ? 'active' : ''}" data-loan-term="${t}">
                  <b>${t} 期</b>
                  <small>月供约 ¥${Math.round(estPerRun / t + estPerRun * rateMap[t] * 30).toLocaleString()}</small>
                </button>`).join('')}
            </div>
            <div class="loan-info-list">
              <div class="loan-info-row"><span>到账银行卡</span><b>招商储蓄卡 (8842)</b></div>
              <div class="loan-info-row"><span>本次预计到账</span><b class="loan-gold">¥${(hasFin ? 16500 : 9500).toLocaleString()} ~ ¥${(hasFin ? 22000 : 15000).toLocaleString()}</b></div>
              <div class="loan-info-row"><span>预计耗时 / 精力</span><b>1 小时 / -15 精力</b></div>
            </div>
            <button class="loan-cta-btn" id="btn-cashout" ${(S.energy || 0) < 15 ? 'disabled' : ''}>
              ${(S.energy || 0) < 15 ? '精力不足，暂无法申请' : `立即申请借款（${term}期）`}
            </button>
          </div>

          <div class="loan-panel">
            <div class="loan-panel-title">
              <b>账户风控与监管热度</b>
              <span class="loan-risk-pill ${heatCls}">${heatLabel} ${heat}/100</span>
            </div>
            <div class="loan-heat-track"><div class="loan-heat-fill ${heatCls}" style="width:${heat}%"></div></div>
            <div class="loan-risk-tip">
              ${heat >= 35 ? '当前监管热度偏高，继续大额套现容易触发银行与执法查访。' : '当前信用记录良好，每次借款会上升监管热度（约 +' + (hasFin ? 6 : 10) + '）。'}
            </div>
          </div>
        ` : `
          <div class="loan-frozen-card">
            <div class="loan-frozen-ico">🔒</div>
            <h3>清算与放款通道已停摆</h3>
            <p>极寒降临后，央行支付系统与商业银行线上接口全面离线，所有信用借贷与套现业务已暂停。</p>
          </div>
        `}

        <div class="loan-footer-note">合作持牌金融机构 · 数据加密传输 · 末日前请理性借贷</div>
      </div>`;
  }

  function renderPhoneLoanScreen() {
    return `
      <div class="phone-app-screen loan-screen">
        <div class="pa-header loan-header">
          <button class="pa-back" data-phone-app="home">‹</button>
          <b>信用借贷</b>
          <span class="pa-tag">极融</span>
        </div>
        <div class="phone-screen-scroll pa-body loan-scroll-body">
          ${renderLoanAppContent()}
        </div>
      </div>`;
  }

  function mtOrderCat(o) {
    if (/milktea/.test(o.id)) return 'drink';
    if (/hotpot|lamb|beef_soup/.test(o.id)) return 'hotpot';
    if (/duck|wagyu|fried_chicken|salmon/.test(o.id)) return 'dish';
    if (/milktea|ginger_tea|tiramisu/.test(o.id)) return 'drink';
    return 'meal';
  }

  function renderMeituanAppContent() {
    const isPrep = (S.phase === 'prep' || S.day < 0);
    const cats = [
      { id: 'all', label: '全部', ico: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#d97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 4-2 6-2 10a4 4 0 0 0 8 0c0-3-2-5-2-7 3 2 5 6 5 9a9 9 0 1 1-18 0c0-5 4-8 9-12z"/></svg>' },
      { id: 'meal', label: '热食盖饭', ico: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M6 11a6 6 0 0 1 12 0"/><path d="M9 19h6"/></svg>' },
      { id: 'dish', label: '招牌硬菜', ico: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#c2410c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7"/><circle cx="12" cy="13" r="3"/><path d="M8 6h8"/></svg>' },
      { id: 'hotpot', label: '火锅炖菜', ico: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#dc2626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h18"/><path d="M5 12v4a6 6 0 0 0 12 0v-4"/><path d="M9 7v2M12 6v3M15 7v2"/></svg>' },
      { id: 'drink', label: '热饮甜品', ico: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 5c0 1 1 1 1 2M12 5c0 1 1 1 1 2"/></svg>' }
    ];
    const kw = String(phoneMtSearch || '').trim().toLowerCase();
    const list = (HC3.BULK_ORDERS || []).filter(o => {
      const catOk = phoneMtCat === 'all' || mtOrderCat(o) === phoneMtCat;
      const kwOk = !kw || (o.name + ' ' + o.desc + ' ' + (o.coverText || '')).toLowerCase().includes(kw);
      return catOk && kwOk;
    });
    const boughtCount = (S.bulkBought || []).length;
    const totalCount = (HC3.BULK_ORDERS || []).length;

    const cardsHtml = list.length ? list.map((o, idx) => {
      const done = S.bulkBought.includes(o.id);
      const price = HC3.Engine.getPrice(S, o.cost);
      const origPrice = Math.round(price * 1.18);
      const itemDef = HC3.ITEMS && HC3.ITEMS[o.itemId];
      const pngPath = ITEM_ICON_PNG[o.itemId];
      const thumbHtml = pngPath
        ? `<img src="${pngPath}" alt="${escapeHtmlLite(o.name)}">`
        : `<span>${itemDef ? itemDef.icon : '🍱'}</span>`;
      const eta = 28 + ((idx * 7) % 18);
      const sales = 240 + ((idx * 83) % 420);
      return `
        <div class="mt-shop-card ${done ? 'is-done' : ''}">
          <div class="mt-shop-thumb">${thumbHtml}</div>
          <div class="mt-shop-main">
            <div class="mt-shop-title">
              <b>${escapeHtmlLite(o.name)}</b>
              ${done ? '<span class="mt-done-tag">已送达</span>' : ''}
            </div>
            <div class="mt-shop-meta">
              <span class="mt-star">★ 4.9</span>
              <span>月售 ${sales}+</span>
              <span>${eta}分钟送达</span>
            </div>
            <div class="mt-shop-desc">${escapeHtmlLite(o.desc)}</div>
            <div class="mt-shop-tags">
              <span class="mt-tag-promo">热链保温</span>
              <span class="mt-tag-sub">${escapeHtmlLite(o.coverText || '整单直达')}</span>
            </div>
            <div class="mt-shop-foot">
              <div class="mt-price-box">
                <span class="mt-price-cur">¥${price.toLocaleString()}</span>
                <span class="mt-price-orig">¥${origPrice.toLocaleString()}</span>
              </div>
              <button class="mt-buy-pill ${done ? 'is-done' : ''}" data-bulk="${o.id}" ${done ? 'disabled' : ''}>${done ? '已送达' : '立即下单'}</button>
            </div>
          </div>
        </div>`;
    }).join('') : '<div class="mt-empty-box">没找到匹配的热食店铺，换个关键词试试吧</div>';

    return `
      <div class="mt-app-shell">
        <div class="mt-top-zone">
          <div class="mt-search-wrap">
            <span class="mt-search-ico"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#64748b" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>
            <input type="text" id="phone-mt-search" class="mt-search-input" value="${escapeHtmlLite(phoneMtSearch)}" placeholder="搜烤鸭、羊蝎子、红烧肉、奶茶...">
          </div>
          <div class="mt-cat-strip">
            ${cats.map(c => `
              <button class="mt-cat-btn ${phoneMtCat === c.id ? 'active' : ''}" data-mt-cat="${c.id}">
                <span class="mt-cat-ico">${c.ico}</span>
                <span>${c.label}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="mt-notice-bar">
          <span class="mt-notice-dot">公告</span>
          <span>${isPrep ? '寒潮前运力紧张，现做热食整单保温直达，建议尽早囤货' : '极寒封路，全城骑手已暂停接单'}</span>
        </div>

        ${isPrep ? `
          <div class="mt-shop-list">${cardsHtml}</div>
        ` : `
          <div class="mt-closed-card">
            <div class="mt-closed-ico"><svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M6.5 17.5h6l3-7h-5"/><path d="M13 6h3l2 5"/></svg></div>
            <h3>全城运力已停摆</h3>
            <p>极寒与道路结冰导致外卖平台停止派单，仅保留历史订单记录。</p>
            <div class="mt-closed-stat">筹备期已完成下单：<b>${boughtCount} / ${totalCount}</b> 单</div>
          </div>
        `}

        <div class="mt-bottom-bar">
          <div class="mt-cart-info">
            <span class="mt-cart-badge">已购 ${boughtCount}/${totalCount}</span>
            <span class="mt-cart-cash">余额 <b>¥${(S.cash || 0).toLocaleString()}</b></span>
          </div>
          <span class="mt-cart-tip">${isPrep ? '满额免配送费' : '暂停接单'}</span>
        </div>
      </div>`;
  }

  function renderPhoneMeituanScreen() {
    return `
      <div class="phone-app-screen mt-screen">
        <div class="mt-yellow-header">
          <button class="pa-back mt-back" data-phone-app="home">‹</button>
          <div class="mt-loc-box">
            <b>📍 幸福里18栋1802室 ▾</b>
            <span>暖团外卖 · 热食整单专送</span>
          </div>
          <span class="mt-cash-chip">¥${(S.cash || 0).toLocaleString()}</span>
        </div>
        <div class="phone-screen-scroll pa-body mt-scroll-body">
          ${renderMeituanAppContent()}
        </div>
      </div>`;
  }

  function renderPrepDrawerContent() {
    return renderLoanAppContent() + renderMeituanAppContent();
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
          ${bar('一氧化碳 CO', S.co, 100, S.co > 45 ? '#ff6b6b' : '#93a7c4')}
          ${bar('真相破译', S.causeProgress, 100, '#5be49b', '%')}
        </div>
        ${renderTempSparkline()}
      </div>
      <div class="card">
        <h3>历史事件日志</h3>
        <div class="log-box" style="max-height:46vh">${S.log.slice(0, 30).map(l => `<div class="log-entry ${l.kind}">[${fmtDayShort(l.day)}] ${l.text}</div>`).join('')}</div>
      </div>`;
  }

  function renderBsExtractScreen() {
    const ex = S.extract;
    if (!ex) return '';
    const BS_EX_ZONE_BG = {
      hospital: 'assets/ex_hospital.jpg',
      service_area: 'assets/ex_supermarket.jpg',
      cold_chain: 'assets/ex_harbor.jpg',
      subway: 'assets/ex_subway.jpg',
      observatory: 'assets/ex_substation.jpg'
    };
    const bg = BS_EX_ZONE_BG[ex.mapId] || 'assets/bg_outdoor.jpg';
    const mast = (HC3.Extract && HC3.Extract.getMasteryRank) ? HC3.Extract.getMasteryRank(S.combatMastery || 0) : { rank: 'F', bonusAtk: 0 };
    const stObj = (HC3.Extract.STANCES && HC3.Extract.STANCES[ex.stance || 'normal']) || { id: 'normal', label: '常规姿态' };
    const stShort = stObj.label.replace('姿态', '');
    const alertPct = Math.max(0, Math.min(100, ex.alert || 0));
    const alertLevel = alertPct >= 85 ? 'crit' : alertPct >= 60 ? 'warn' : 'safe';
    const pending = Array.isArray(ex.pendingLoot) ? ex.pendingLoot : [];
    const dropped = Array.isArray(ex.droppedItems) ? ex.droppedItems : [];
    const quickIds = ['ibuprofen', 'heat_pad', 'biscuit', 'bottled_water'];
    const quickBtns = quickIds.map(id => {
      const cnt = HC3.Grid.countItem(S, id, [S.bag].filter(Boolean));
      if (cnt <= 0) return '';
      const def = HC3.ITEMS[id] || { name: id, icon: '' };
      return `<button class="bs-quick-btn" data-quick-use="${id}">${renderItemGlyph(id, def.icon)}<span>${def.name}</span><em>x${cnt}</em></button>`;
    }).join('');

    const alerts = [];
    if (alertPct >= 85) alerts.push({ cls: 'is-crit', text: '警戒爆表：撤离成功率大幅下降' });
    else if (alertPct >= 60) alerts.push({ cls: 'is-warn', text: '周围动静偏大，可能引来伏击' });
    if (S.bodyTemp <= 33.5) alerts.push({ cls: 'is-cold', text: `体温警报：当前 ${S.bodyTemp}℃` });

    let centerHtml = '';
    if (ex.encounter) {
      const en = ex.encounter;
      const enPct = Math.max(0, Math.round((en.curHp / en.maxHp) * 100));
      centerHtml = `
        <div class="bs-modal bs-encounter-modal">
          <div class="bs-enc-head">${en.isRival ? '宿敌遭遇战' : '遭遇敌对目标'}</div>
          <div class="bs-enc-body">
            <img src="${pickEnemySprite(en)}" alt="${en.name}" class="bs-enc-portrait">
            <div class="bs-enc-info">
              <h3>${en.name}</h3>
              <div class="bs-hp-track"><div class="bs-hp-fill" style="width:${enPct}%"></div></div>
              <div class="bs-enc-meta">HP ${en.curHp}/${en.maxHp} · 攻击 ${en.atk}</div>
              <p class="bs-enc-desc">${en.desc}</p>
              <div class="bs-enc-actions">
                <button class="bs-btn is-primary" data-enc="fight">硬刚反击</button>
                <button class="bs-btn is-warm" data-enc="ambush">潜行偷袭</button>
                <button class="bs-btn" data-enc="bribe">扔物资买命</button>
                <button class="bs-btn is-frost" data-enc="smoke">烟雾弹脱战</button>
                <button class="bs-btn" data-enc="flee">掩体撤退</button>
              </div>
            </div>
          </div>
        </div>`;
    } else if (bsOverlay === 'gates') {
      centerHtml = `
        <div class="bs-modal bs-gates-modal">
          <div class="bs-modal-head">
            <span>选择撤离闸门</span>
            <button class="bs-close-btn" id="btn-bs-close-overlay">返回</button>
          </div>
          <p class="bs-modal-sub">撤离成功后，背包中的战利品将安全带回 1802 仓库。</p>
          <div class="bs-gate-grid">
            ${HC3.Extract.GATES.map(g => {
              const needName = g.cost && HC3.ITEMS[g.cost] ? HC3.ITEMS[g.cost].name : '';
              return `
                <button class="bs-gate-card" data-gate="${g.id}">
                  <div class="bs-gate-title">${g.name}${needName ? `<span class="bs-gate-req">需 ${needName}</span>` : ''}</div>
                  <div class="bs-gate-desc">${g.desc}</div>
                  <div class="bs-gate-meta">成功率基准 ${Math.round((g.okRate || 0.85) * 100)}% · 噪声 +${g.noiseAdd || 0}</div>
                </button>`;
            }).join('')}
          </div>
        </div>`;
    } else if (bsOverlay === 'dropped') {
      centerHtml = `
        <div class="bs-modal bs-dropped-modal">
          <div class="bs-modal-head">
            <span>本区域已丢弃物品 (${dropped.length})</span>
            <button class="bs-close-btn" id="btn-bs-close-overlay">返回</button>
          </div>
          ${dropped.length ? `
            <div class="bs-loot-list">
              ${dropped.map((id, idx) => {
                const def = HC3.ITEMS[id] || { name: id, w: 1, h: 1, desc: '' };
                return `
                  <div class="bs-loot-row">
                    <div class="bs-loot-glyph">${renderItemGlyph(id, def.icon)}</div>
                    <div class="bs-loot-info">
                      <div class="bs-loot-name">${def.name}<span class="bs-loot-dim">${def.w || 1}x${def.h || 1}</span></div>
                      <div class="bs-loot-desc">${def.desc || '可重新拾回至背包'}</div>
                    </div>
                    <button class="bs-btn is-primary" data-bs-recover="${idx}">拾回</button>
                  </div>`;
              }).join('')}
            </div>` : `<div class="bs-empty-note">地面上没有丢弃的物品。</div>`}
        </div>`;
    } else if (pending.length > 0) {
      centerHtml = `
        <div class="bs-modal bs-loot-modal">
          <div class="bs-modal-head">
            <span>发现物品 (${pending.length})</span>
            <div class="bs-modal-head-actions">
              ${pending.length > 1 ? `<button class="bs-btn is-primary bs-sm" id="btn-bs-take-all">全部获取</button>` : ''}
            </div>
          </div>
          <div class="bs-loot-list">
            ${pending.map((id, idx) => {
              const def = HC3.ITEMS[id] || { name: id, w: 1, h: 1, desc: '' };
              const isFirst = idx === 0;
              return `
                <div class="bs-loot-row ${isFirst ? 'is-focus' : ''}">
                  <div class="bs-loot-glyph">${renderItemGlyph(id, def.icon)}</div>
                  <div class="bs-loot-info">
                    <div class="bs-loot-name">${def.name}<span class="bs-loot-dim">${def.w || 1}x${def.h || 1}</span></div>
                    <div class="bs-loot-desc">${def.desc || '可带回安全屋或现场使用'}</div>
                  </div>
                  <div class="bs-loot-btns">
                    <button class="bs-btn is-primary" data-bs-take="${idx}">获取</button>
                    <button class="bs-btn" data-bs-drop="${idx}">丢弃</button>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`;
    } else {
      centerHtml = `
        <div class="bs-idle-hint">
          <span class="bs-idle-area">${ex.mapName} · ${HC3.Extract.layerName(ex.layer)}</span>
          <span class="bs-idle-tip">点击右下「搜索」搜寻本区域</span>
        </div>`;
    }

    const curStance = ex.stance || 'normal';
    const stanceDefs = [
      { id: 'stealth', label: '潜行', desc: '遇敌 -22%，警戒涨幅减缓' },
      { id: 'normal', label: '常规', desc: '均衡搜索，提升物资概率' },
      { id: 'offensive', label: '突击', desc: '遇敌 +22%，攻击 +25%' }
    ];
    const stanceHtml = stanceDefs.map(st =>
      `<button class="bs-rail-btn bs-stance-btn ${curStance === st.id ? 'active' : ''}" data-stance="${st.id}" title="${st.desc}">${st.label}</button>`
    ).join('');
    const canClickBlank = !ex.encounter && !bsOverlay;

    return `
      <div class="bs-extract-screen ${canClickBlank ? 'is-explorable' : ''}" id="bs-explore-surface" style="background-image:url('${bg}')">
        <div class="bs-vignette"></div>

        <header class="bs-top-bar bs-top-bar--minimal">
          <div class="bs-top-left">
            <div class="bs-zone-title">${ex.mapName}</div>
            <span class="bs-layer-badge">${HC3.Extract.layerName(ex.layer)}</span>
            <span class="bs-weather-badge">${ex.weather}</span>
          </div>
        </header>

        <aside class="bs-left-rail" aria-label="状态数值">
          <div class="bs-rail-stat"><span class="bs-rl-lbl">HP</span><b class="bs-rl-val ${S.hp <= 30 ? 'is-danger' : ''}">${S.hp}</b></div>
          <div class="bs-rail-stat"><span class="bs-rl-lbl">体温</span><b class="bs-rl-val ${S.bodyTemp < 35.5 ? 'is-cold' : ''}">${S.bodyTemp}℃</b></div>
          <div class="bs-rail-stat"><span class="bs-rl-lbl">潮湿</span><b class="bs-rl-val ${(S.wet || 0) >= 50 ? 'is-cold' : ''}">${S.wet || 0}%</b></div>
          <div class="bs-rail-stat"><span class="bs-rl-lbl">步数</span><b class="bs-rl-val">${ex.steps}/${ex.maxSteps}</b></div>
          <div class="bs-rail-stat"><span class="bs-rl-lbl">已搜</span><b class="bs-rl-val">${ex.looted.length}</b></div>
          <div class="bs-rail-stat"><span class="bs-rl-lbl">熟练</span><b class="bs-rl-val">${mast.rank}</b></div>
          <div class="bs-rail-alert is-${alertLevel}" title="警戒值">
            <div class="bs-rl-alert-head"><span>警戒</span><b>${alertPct}</b></div>
            <div class="bs-alert-track"><div class="bs-alert-fill" style="width:${alertPct}%"></div></div>
          </div>
        </aside>

        <aside class="bs-right-rail" aria-label="探索操作">
          <div class="bs-rail-group">
            <div class="bs-rail-title">姿态</div>
            ${stanceHtml}
          </div>
          <div class="bs-rail-group">
            <div class="bs-rail-title">行动</div>
            <button class="bs-rail-btn" id="btn-ex-deep" ${(ex.encounter || ex.layer >= 3) ? 'disabled' : ''}>${ex.layer >= 3 ? '已至核心' : '深入下层'}</button>
            <button class="bs-rail-btn is-accent" id="btn-bs-gate-toggle" ${ex.encounter ? 'disabled' : ''}>撤离闸门</button>
          </div>
          <div class="bs-rail-group">
            <div class="bs-rail-title">随身</div>
            <button class="bs-rail-btn" id="btn-bs-open-inv">背包</button>
            <button class="bs-rail-btn" id="btn-bs-open-dropped">已丢弃 (${dropped.length})</button>
            <button class="bs-rail-btn is-ghost" id="btn-bs-abort" title="原路撤回安全屋，回到出门地点选择（遭遇战中不可用）">↩ 返回地点</button>
          </div>
        </aside>

        ${alerts.length ? `<div class="bs-alert-stack">${alerts.map(a => `<div class="bs-alert-pill ${a.cls}">${a.text}</div>`).join('')}</div>` : ''}

        <main class="bs-center-stage">${centerHtml}${canClickBlank ? '<div class="bs-blank-hint">点击画面空白处探索</div>' : ''}</main>

        <footer class="bs-bottom-bar bs-bottom-bar--clean">
          <div class="bs-log-panel">
            <div class="bs-log-title">探索日志</div>
            ${(ex.log || []).slice(0, 4).map(t => `<div class="bs-log-line">${t}</div>`).join('')}
          </div>
          ${quickBtns ? `<div class="bs-quick-strip bs-quick-strip--corner">${quickBtns}</div>` : ''}
        </footer>
      </div>`;
  }

  function renderFurnFridge() {
    if (!Array.isArray(S.fridge)) S.fridge = [];
    const mode = (HC3.Engine && HC3.Engine.getFridgeMode)
      ? HC3.Engine.getFridgeMode(S)
      : { id: 'powered', label: '通电冷藏 · 4℃ 锁鲜', cls: 'is-cold', desc: '全屋供暖下持续制冷。' };
    const storedHtml = S.fridge.length
      ? S.fridge.map((it, idx) => {
          const def = HC3.ITEMS[it.id] || { name: it.id, icon: '📦' };
          return `
            <div class="fridge-item-row">
              <div class="fridge-item-main">
                <span class="fridge-ico">${renderItemGlyph(it.id, def.icon)}</span>
                <div><b>${def.name}</b><div class="muted" style="font-size:0.7rem">${def.spec || '冷藏保鲜中'}</div></div>
              </div>
              <button class="btn" data-fridge-take="${idx}">取出</button>
            </div>`;
        }).join('')
      : '<div class="muted" style="font-size:0.78rem;padding:10px 0">冰箱还是空的，快把生鲜、熟食和甜品塞进来锁鲜吧。</div>';

    const candBag = (S.bag && S.bag.items || []).filter(it => {
      const d = HC3.ITEMS[it.id];
      return d && (['food', 'luxury'].includes(d.cat) || d.perishable);
    }).map(it => ({ g: 'bag', it, def: HC3.ITEMS[it.id] }));
    const candStash = (S.stash && S.stash.items || []).filter(it => {
      const d = HC3.ITEMS[it.id];
      return d && (['food', 'luxury'].includes(d.cat) || d.perishable);
    }).map(it => ({ g: 'stash', it, def: HC3.ITEMS[it.id] }));
    const cands = candBag.concat(candStash);
    const candHtml = cands.length
      ? cands.slice(0, 18).map(c => `
          <div class="fridge-item-row">
            <div class="fridge-item-main">
              <span class="fridge-ico">${renderItemGlyph(c.it.id, c.def.icon)}</span>
              <div><b>${c.def.name}</b><div class="muted" style="font-size:0.7rem">${c.g === 'bag' ? '来自背包' : '来自仓库'}${c.def.perishable ? ' · 建议冷藏' : ''}</div></div>
            </div>
            <button class="btn primary" data-fridge-put="${c.g}:${c.it.uid}">存入</button>
          </div>`).join('')
      : '<div class="muted" style="font-size:0.78rem;padding:10px 0">背包和仓库里暂无可冷藏的食物或饮品。</div>';

    return `
      <div class="fridge-modal-wrap">
        <div class="fridge-status-bar ${mode.cls}">
          <div>
            <b>${mode.label}</b>
            <div class="muted" style="font-size:0.73rem">${mode.desc}</div>
          </div>
          <span class="fridge-cap-pill">${S.fridge.length} / 24</span>
        </div>
        <div class="fridge-grid">
          <div class="fridge-col">
            <div class="fridge-col-title">冰箱内物资</div>
            <div class="fridge-list">${storedHtml}</div>
          </div>
          <div class="fridge-col">
            <div class="fridge-col-title">可放入冰箱（背包 / 仓库）</div>
            <div class="fridge-list">${candHtml}</div>
          </div>
        </div>
      </div>`;
  }

  function renderFurnRadio() {
    const hasRadio = (HC3.Grid.countItem(S, 'pocket_radio') > 0) || (HC3.Grid.countItem(S, 'radio_mil') > 0);
    const recentLogs = (S.log || []).filter(x => x && /\[FM 98\.5\]|\[SW 7\.12MHz\]|\[MW 1420kHz\]/.test(x.text || '')).slice(-5).reverse();
    const logHtml = recentLogs.length
      ? recentLogs.map(x => `<div class="radio-log-item"><span class="radio-log-day">D${x.day ?? S.day}</span><span>${x.text}</span></div>`).join('')
      : '<div class="muted" style="font-size:0.78rem;padding:8px 0">暂无收听记录，选一个频段开始扫频吧。</div>';
    return `
      <div class="radio-modal-wrap">
        <div class="radio-head-status">
          <div>
            <b>通讯角 · 短波无线电台</b>
            <div class="muted" style="font-size:0.74rem">${hasRadio ? '已检测到便携收音机 / 军用加密手台，信号捕获加成 +40%' : '当前使用屋内置台天线，携带便携短波收音机可提升线索捕获率'}</div>
          </div>
          <span class="radio-bat-pill">电量 ${Math.round(S.battery || 0)}%</span>
        </div>
        <div class="radio-band-list">
          <div class="radio-band-card">
            <div class="radio-band-info">
              <b>FM 98.5 · 市政应急广播</b>
              <div class="muted" style="font-size:0.73rem">收听供暖、限电与天气提醒，稳定心智（SAN↑）</div>
            </div>
            <button class="btn primary" data-radio-scan="em">扫频（-3%电 / 20分）</button>
          </div>
          <div class="radio-band-card">
            <div class="radio-band-info">
              <b>SW 7.12MHz · 幸存者私频</b>
              <div class="muted" style="font-size:0.73rem">截获邻居交易与旧气象站暗号，有概率推进真相破译</div>
            </div>
            <button class="btn primary" data-radio-scan="surv">扫频（-3%电 / 20分）</button>
          </div>
          <div class="radio-band-card is-anom">
            <div class="radio-band-info">
              <b>MW 1420kHz · 异常杂音脉冲</b>
              <div class="muted" style="font-size:0.73rem">高强度破译低温摩斯脉冲，真相进度大幅提升（SAN -3）</div>
            </div>
            <button class="btn" data-radio-scan="anom">破译（-6%电 / 20分）</button>
          </div>
        </div>
        <div class="radio-log-box">
          <div class="radio-log-title">近期电台截获日志</div>
          ${logHtml}
        </div>
      </div>`;
  }

  function renderFurnCultivate() {
    const abs = Array.isArray(S.abilities) ? S.abilities : [];
    const doneToday = S.cultivateCountToday || 0;
    const tempHint = S.roomTemp >= 20 ? '室温舒适 +12%' : (S.roomTemp >= 14 ? '室温微暖 +6%' : '室温偏冷 -8%');
    const sanHint = S.san >= 75 ? '心境澄明 +10%' : (S.san >= 50 ? '心境平稳 +4%' : '心神动摇 -10%');
    const header = `
      <div class="card warm">
        <div class="row-wrap" style="justify-content:space-between;align-items:center">
          <div>
            <h3>卧室静修 · 修炼与闭关突破</h3>
            <p class="muted" style="font-size:0.8rem">${tempHint} · ${sanHint} · 身体负荷 ${S.bodyLoad || 0}/100</p>
          </div>
          <span class="pill ${doneToday >= 2 ? '' : 'ok'}">今日调息 ${doneToday}/2</span>
        </div>
        <div class="row-wrap" style="gap:8px;margin-top:8px">
          <button class="btn primary" data-room-cultivate="1" ${doneToday >= 2 || S.energy < 12 ? 'disabled' : ''}>${abs.length ? '修炼调息（-12 精力 / 1 小时）' : '感官调息（-12 精力 / 1 小时）'}</button>
          <button class="btn warm" data-room-sleep="1">休息 · 进入下一天</button>
        </div>
      </div>`;
    if (!abs.length) {
      const se = S.senseExp || 0;
      return header + `
        <div class="card" style="margin-top:10px">
          <h3>当前状态：普通人（0 异能）</h3>
          <p class="muted" style="font-size:0.8rem">心神沉淀到极致时，或许能触碰到某种界限。</p>
          <div style="margin:8px 0;font-size:0.84rem">感官专注度：<b>${se}%</b></div>
          <button class="btn warm" id="btn-sense-awaken" ${se >= 100 ? '' : 'disabled'}>凝神冲关</button>
        </div>`;
    }
    const cards = abs.map(a => {
      const def = (HC3.ABILITIES && HC3.ABILITIES[a.id]) || HC3.START_ABILITIES[a.id] || HC3.MID_ABILITIES[a.id] || { name: a.id, desc: '', godTitle: '神格', branches: [] };
      const lv = Math.max(1, a.lv || 1);
      const prev = HC3.Engine.getBreakthroughPreview ? HC3.Engine.getBreakthroughPreview(S, a.id, false) : { ok: false };
      const distPrev = HC3.Engine.getBreakthroughPreview ? HC3.Engine.getBreakthroughPreview(S, a.id, true) : { ok: false };
      const tierName = (def.tierName && def.tierName[lv - 1]) || `第 ${lv} 阶`;
      return `
        <div class="card" style="margin-top:10px">
          <div class="row-wrap" style="justify-content:space-between">
            <h3>${def.name} · ${lv}/4 阶（${tierName}）</h3>
            <span class="pill ok">灵性 ${a.exp || 0}%</span>
          </div>
          <p class="muted" style="font-size:0.78rem">${def.desc || ''}</p>
          ${lv >= 4 ? `<div class="badge warm" style="margin-top:6px">已成就终极神格：${def.godTitle}</div>` : `
            <div class="muted" style="font-size:0.76rem;margin:6px 0">
              纯净突破：成功率 <b>${prev.chancePct}%</b> · 需 <b>${prev.matName}</b>（持有 ${prev.matHave}/1） · ${prev.backlashText}
            </div>
            <div class="row-wrap" style="gap:6px">
              <button class="btn primary" data-evolve="${a.id}:none:0" ${prev.matHave >= 1 ? '' : 'disabled'}>纯净突破（${prev.chancePct}%）</button>
              <button class="btn bad" data-evolve="${a.id}:none:1">风险畸变突破（${distPrev.chancePct}%）</button>
            </div>`}
        </div>`;
    }).join('');
    return header + cards;
  }

  function renderVnDrawer() {
    if (!activeDrawer) return '';
    if (activeDrawer === 'social') return renderSocial();
    const titles = {
      bunker: '避难所 · 设施状态总览',
      furn_door: '客厅 · 1802 防盗门与陷阱',
      furn_wall: '储藏间 · 墙体与窗户隔热',
      furn_power: '工作台 · 配电箱与储能',
      kitchen: '厨房 · 烹饪与熔雪',
      furn_stove: '客厅 · 暖炉供暖与排气口防护',
      furn_gen: '储藏间 · 柴油发电机',
      furn_sofa: '客厅 · 沙发娱乐与休整',
      furn_radio: '通讯角 · 短波无线电台',
      furn_fridge: '厨房 · 家用保鲜冰箱',
      furn_cultivate: '卧室 · 床铺与静修',
      inv: '人物装备与背包',
      storage: '储藏间 · 安全屋仓库',
      workbench: '工作台 · 制作与拆解',
      extract: '外勤 · 探索地图',
      social: '随身智能手机',
      ability: '已觉醒异能',
      history: '历史记录与生存曲线',
      prep: '黄金筹备期 · 套现与整单'
    };
    let content = '';
    if (activeDrawer === 'bunker') content = renderBunker();
    else if (activeDrawer === 'furn_door') content = renderFurnDoor();
    else if (activeDrawer === 'furn_wall') content = renderUpgradeLineCard('wall');
    else if (activeDrawer === 'furn_power' || activeDrawer === 'furn_gen') content = renderFurnPower();
    else if (activeDrawer === 'furn_stove') content = renderFurnStove();
    else if (activeDrawer === 'furn_sofa') content = renderFurnSofa();
    else if (activeDrawer === 'furn_radio') content = renderFurnRadio();
    else if (activeDrawer === 'furn_fridge') content = renderFurnFridge();
    else if (activeDrawer === 'furn_cultivate') content = renderFurnCultivate();
    else if (activeDrawer === 'inv') content = renderInv();
    else if (activeDrawer === 'storage') content = renderStorage();
    else if (activeDrawer === 'workbench') content = renderWorkbench();
    else if (activeDrawer === 'kitchen') content = renderKitchen();
    else if (activeDrawer === 'extract') content = renderExtract();
    else if (activeDrawer === 'social') content = renderSocial();
    else if (activeDrawer === 'ability') content = renderAbility();
    else if (activeDrawer === 'history') content = renderHistoryDrawerContent();
    else if (activeDrawer === 'prep') content = renderPrepDrawerContent();

    return `
      <div class="vn-scrim" id="vn-scrim"></div>
      <aside class="vn-drawer${(activeDrawer === 'inv' || activeDrawer === 'storage' || activeDrawer === 'workbench' || activeDrawer === 'kitchen' || activeDrawer === 'furn_fridge') ? ' vn-drawer--inv-full' : (String(activeDrawer || '').startsWith('furn_') ? ' vn-drawer--center-modal' : '')}" role="dialog" aria-label="${titles[activeDrawer] || '面板'}">
        <div class="vn-drawer-head">
          <h2>${titles[activeDrawer] || '面板'}</h2>
          <button class="vn-circle-btn" id="btn-close-drawer" title="关闭（Esc）">${vnIcon('close')}</button>
        </div>
        <div class="vn-drawer-body">${(activeDrawer === "bunker" || activeDrawer === "prep" || activeDrawer === "extract" || activeDrawer === "social") ? renderInfraStrip() : ""}${content}</div>
      </aside>`;
  }

  const ROOM_ORDER = ['storage', 'living', 'workbench', 'kitchen', 'comm', 'bedroom'];
  const ROOM_META = {
    storage: {
      name: '储藏间',
      pre: 'assets/rooms/storage_pre.jpg',
      post: 'assets/rooms/storage_post.jpg',
      spots: [
        { label: '货架', x: 28, y: 54, action: 'drawer', target: 'storage' },
        { label: '墙窗', x: 62, y: 38, action: 'drawer', target: 'furn_wall' }
      ]
    },
    living: {
      name: '客厅',
      pre: 'assets/rooms/living_pre.jpg',
      post: 'assets/rooms/living_post.jpg',
      spots: [
        { label: '暖炉', x: 22, y: 70, action: 'drawer', target: 'furn_stove' },
        { label: '沙发电视', x: 45, y: 66, action: 'drawer', target: 'furn_sofa' },
        { label: '1802 门', x: 68, y: 50, tx: 91, ty: 52, action: 'drawer', target: 'furn_door' }
      ]
    },
    workbench: {
      name: '工作台',
      pre: 'assets/rooms/workbench_pre.jpg',
      post: 'assets/rooms/workbench_post.jpg',
      spots: [
        { label: '操作台', x: 34, y: 58, action: 'drawer', target: 'workbench' },
        { label: '配电箱', x: 66, y: 44, tx: 89, ty: 48, action: 'drawer', target: 'furn_power' }
      ]
    },
    kitchen: {
      name: '厨房',
      pre: 'assets/rooms/kitchen_pre.jpg',
      post: 'assets/rooms/kitchen_post.jpg',
      spots: [
        { label: '灶台', x: 22, y: 62, action: 'drawer', target: 'kitchen' },
        { label: '橱柜', x: 54, y: 58, action: 'drawer', target: 'inv' },
        { label: '冰箱', x: 80, y: 56, action: 'drawer', target: 'furn_fridge' }
      ]
    },
    comm: {
      name: '通讯角',
      pre: 'assets/rooms/comm_pre.jpg',
      post: 'assets/rooms/comm_post.jpg',
      spots: [
        { label: '无线电台', x: 48, y: 57, action: 'drawer', target: 'furn_radio' }
      ]
    },
    bedroom: {
      name: '卧室',
      pre: 'assets/rooms/bedroom_pre.jpg',
      post: 'assets/rooms/bedroom_post.jpg',
      spots: [
        { label: '床铺', x: 54, y: 64, action: 'drawer', target: 'furn_cultivate' }
      ]
    }
  };

  function getRoomBg(roomId) {
    const r = ROOM_META[roomId] || ROOM_META.living;
    if (roomId === 'storage' && S && S.hasDieselGen) {
      return (S.day >= 0) ? 'assets/rooms/storage_gen_post.jpg' : 'assets/rooms/storage_gen_pre.jpg';
    }
    return (S && S.day >= 0) ? r.post : r.pre;
  }

  function renderRoomNav() {
    if (activeDrawer || S.gameOver || S.extract || introMode !== 'none') return '';
    const r = ROOM_META[currentRoom] || ROOM_META.living;
    const dynSpots = (r.spots || []).slice();
    if (currentRoom === 'storage' && S && S.hasDieselGen) {
      dynSpots.push({ label: '柴油发电机', x: 62, y: 74, tx: 83, ty: 81, action: 'drawer', target: 'furn_gen' });
    }
    const leaderLines = S.currentEvent ? '' : dynSpots.map(sp => {
      if (sp.tx == null || sp.ty == null) return '';
      if (Math.hypot(sp.tx - sp.x, sp.ty - sp.y) < 3) return '';
      const cls = sp.action === 'sleep' ? 'rh-leader-line is-warm' : 'rh-leader-line';
      return `<line class="${cls}" x1="${sp.x}" y1="${sp.y}" x2="${sp.tx}" y2="${sp.ty}" />`;
    }).join('');
    const leaderDots = S.currentEvent ? '' : dynSpots.map(sp => {
      if (sp.tx == null || sp.ty == null) return '';
      if (Math.hypot(sp.tx - sp.x, sp.ty - sp.y) < 3) return '';
      const cls = sp.action === 'sleep' ? 'rh-anchor is-warm' : 'rh-anchor';
      return `<span class="${cls}" style="left:${sp.tx}%;top:${sp.ty}%" aria-hidden="true"></span>`;
    }).join('');
    const spotsHtml = S.currentEvent ? '' : dynSpots.map(sp => {
      if (sp.action === 'sleep') {
        return `<button class="room-hotspot is-warm" style="left:${sp.x}%;top:${sp.y}%" data-room-sleep="1"><span class="rh-dot"></span><span class="rh-label">${sp.label}</span></button>`;
      }
      if (sp.action === 'cultivate') {
        const lbl = (S.abilities && S.abilities.length) ? sp.label : '蒲团 · 感官调息';
        return `<button class="room-hotspot" style="left:${sp.x}%;top:${sp.y}%" data-room-cultivate="1"><span class="rh-dot"></span><span class="rh-label">${lbl}</span></button>`;
      }
      return `<button class="room-hotspot" style="left:${sp.x}%;top:${sp.y}%" data-drawer="${sp.target}"><span class="rh-dot"></span><span class="rh-label">${sp.label}</span></button>`;
    }).join('');

    return `
      <div class="room-hotspots">
        ${leaderLines ? `<svg class="rh-leader-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${leaderLines}</svg>${leaderDots}` : ''}
        ${spotsHtml}
      </div>
      <button class="room-arrow is-left" id="btn-room-prev" title="上一间房（←）" aria-label="上一间房">‹</button>
      <button class="room-arrow is-right" id="btn-room-next" title="下一间房（→）" aria-label="下一间房">›</button>
      <div class="room-switcher" role="tablist" aria-label="切换房间">
        ${ROOM_ORDER.map(id => `<button class="room-pill ${currentRoom === id ? 'active' : ''}" data-room="${id}">${ROOM_META[id].name}</button>`).join('')}
      </div>`;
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
      true_meteor: 'assets/cg_meteor.jpg',
      true_solar_dim: 'assets/cg_solar_dim.jpg',
      true_super_volcano: 'assets/cg_super_volcano.jpg',
      true_amoc_stop: 'assets/cg_amoc_stop.jpg',
      true_weather_weapon: 'assets/cg_weather_weapon.jpg',
      true_deep_space: 'assets/cg_deep_space.jpg',
      truth_master: 'assets/end_truth_master.jpg',
      thaw_survive: 'assets/bg_aurora.jpg',
      cozy_god: 'assets/end_cozy_god.jpg',
      god_ascend: 'assets/end_anomaly_ascend.jpg',
      anomaly_ascend: 'assets/end_anomaly_ascend.jpg',
      cold_king: 'assets/end_warlord.jpg',
      warlord: 'assets/end_warlord.jpg',
      mortal_miracle: 'assets/end_truth_master.jpg',
      freeze_fail: 'assets/end_freeze_fail.jpg',
      san_break: 'assets/end_san_break.jpg'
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
      observatory: 'assets/ex_substation.jpg',
      military_lab: 'assets/ex_substation.jpg',
      aurora_rift: 'assets/bg_aurora.jpg'
    };
    if (S.extract && EX_ZONE_BG[S.extract.mapId]) return EX_ZONE_BG[S.extract.mapId];
    if (activeDrawer === 'extract') return 'assets/bg_outdoor.jpg';
    // 手机与背景彻底解耦：打开手机不切换场景底图，沿用当前背景
    if (activeDrawer === 'storage' || activeDrawer === 'furn_wall' || activeDrawer === 'furn_gen') return getRoomBg('storage');
    if (activeDrawer === 'workbench' || activeDrawer === 'furn_power') return getRoomBg('workbench');
    if (activeDrawer === 'kitchen' || activeDrawer === 'furn_fridge') return getRoomBg('kitchen');
    if (activeDrawer === 'furn_radio') return getRoomBg('comm');
    if (activeDrawer === 'bunker' || activeDrawer === 'furn_door' || activeDrawer === 'furn_stove' || activeDrawer === 'furn_sofa') return getRoomBg('living');
    if (activeDrawer === 'inv') return getRoomBg(currentRoom);
    if (activeDrawer === 'social') return getRoomBg(currentRoom);
    if (S.phase === 'extreme' || S.gameOver) return 'assets/bg_aurora.jpg';
    return getRoomBg(currentRoom);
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

  function getFirstStepGuide() {
    const ab = (S && Array.isArray(S.abilities) && S.abilities[0]) ? S.abilities[0] : null;
    const id = ab ? ab.id : '';
    const map = {
      stasis_space: {
        title: '异能初醒：时停空间',
        text: '你试着把桌上滚烫的杯子收进掌心那片小静库，里面的时间彻底凝固，再拿出来依旧冒着热气。趁外卖还没停，先打开手机【暖团外卖】把热食和怕冻药品囤进背包。',
        hint: '第一步：点右侧【手机】看看新闻与外卖，或打开【背包】确认保鲜状态。',
        target: 'phone'
      },
      batch_store: {
        title: '异能初醒：无限空间',
        text: '视野里多出一座巨大的折叠储仓，主包直接扩容 +3 行，所有物资负重减半。注意空间内时间照常流逝，记得搭配冷藏或保温。',
        hint: '第一步：点右侧【手机】打开【暖团外卖】趁 8.5 折批量囤货。',
        target: 'phone'
      },
      finance_eye: {
        title: '异能初醒：预知系',
        text: '你隐约看清了盘面波动与即将断崖式下跌的气温走势。每日可在【极寒证券】使用 1 次风险洞察，也能提前识破陷阱与内奸。',
        hint: '第一步：点右侧【手机】→ 打开【股市】或【气象台】查看预警。',
        target: 'phone'
      },
      blueprint_mind: {
        title: '异能初醒：工程强化',
        text: '扫过墙角的暖炉、门框与配电箱，哪处耗电、怎么加固最省材，心里瞬间有数。先切到【工作台】看看升级缺料。',
        hint: '第一步：点底部【工作台】查看配电箱与升级缺料。',
        target: 'workbench'
      },
      pawn_system: {
        title: '异能初醒：物资回收',
        text: '手边多余的杂物在你眼里多了一行安静的估值标记。打开【背包】点击任意物品即可一键回收成寒潮积分，反兑稀缺补给。',
        hint: '第一步：打开【背包】试试回收功能，或先看【寒潮新闻】。',
        target: 'phone'
      },
      fire_art: {
        title: '异能初醒：火系',
        text: '掌心骤然腾起一缕灼热火苗，你成了极寒世界里行走的火炉，既能烧退强敌，也能辅助取暖融雪。',
        hint: '第一步：点右侧【手机】了解寒潮动静，准备迎接低温。',
        target: 'phone'
      },
      ice_art: {
        title: '异能初醒：冰系',
        text: '寒风掠过指尖却化作顺从的冰晶，气温越低你的力量越强。先趁筹备期把安全屋与补给安排妥当。',
        hint: '第一步：点右侧【手机】查看【寒潮新闻】与【暖团外卖】。',
        target: 'phone'
      },
      thunder_art: {
        title: '异能初醒：雷系',
        text: '指节间窜过一道清脆的蓝白电弧，既能破甲制敌，关键时刻也能应急供电。先摸清家里电力与库存情况。',
        hint: '第一步：点右侧【手机】查看动态，或切到【工作台】看配电箱。',
        target: 'phone'
      },
      rock_art: {
        title: '异能初醒：岩系',
        text: '皮肤瞬间绷出沉稳厚重的质感，你天生就是最硬的前排壁垒。先检查安全屋防盗门与储备物资。',
        hint: '第一步：点右侧【手机】看看业主群与新闻动静。',
        target: 'phone'
      },
      shield_art: {
        title: '异能初醒：光盾系',
        text: '身前浮现一层几乎不可见的折光力场，能挡流弹、降噪声、护队伍。先趁秩序还在把物资备齐。',
        hint: '第一步：点右侧【手机】查看【寒潮新闻】与【泡泡】。',
        target: 'phone'
      },
      wood_art: {
        title: '异能初醒：木系',
        text: '体内流转起温和的生机，外伤愈合更快，连难以下咽的干粮都能消化出更多热量。先开始你的筹备吧。',
        hint: '第一步：点右侧【手机】查看【寒潮新闻】与【暖团外卖】。',
        target: 'phone'
      }
    };
    return map[id] || {
      title: '筹备开始：先摸清风声',
      text: '开局暂未觉醒异能，但脑子里多了一份求生清单。先打开右侧边栏【手机】看看今天的新闻与业主群动静。',
      hint: '第一步：点右侧【手机】查看【寒潮新闻】与【泡泡】。',
      target: 'phone'
    };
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
      },
      (() => {
        const g = getFirstStepGuide();
        return { title: g.title, text: g.text, hint: g.hint };
      })()
    ];
  }

  function renderIntroOverlay() {
    if (introMode === 'none') return '';
    if (introMode === 'title' && titleCodexOpen) {
      return `
        <div class="vn-intro-overlay" role="dialog" aria-label="档案与图鉴">
          <div class="vn-title-codex-modal">
            <div class="row-wrap" style="justify-content:space-between;margin-bottom:10px">
              <h2 style="margin:0;color:#fff6e8;font-size:1.15rem">跨周目档案与图鉴</h2>
              <button class="btn" id="btn-close-title-codex">返回开始界面</button>
            </div>
            <div class="vn-title-codex-body">${renderCodexArchive()}</div>
          </div>
        </div>`;
    }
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
              <button class="btn vn-title-btn secondary" id="btn-open-title-codex">档案与图鉴</button>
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
          ${beat.hint ? `<div class="vp-guide-hint">${escapeHtmlLite(beat.hint)}</div>` : ""}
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
    if (S.extract) {
      const invOverlay = activeDrawer === 'inv' ? renderVnDrawer() : '';
      app.innerHTML = `<div class="vn-stage is-bs-extract">${renderBsExtractScreen()}${invOverlay}</div>`;
    } else {
      bsOverlay = null;
      app.innerHTML = `<div class="vn-stage${(activeDrawer === 'inv' || activeDrawer === 'storage' || activeDrawer === 'workbench' || activeDrawer === 'kitchen' || activeDrawer === 'furn_fridge') ? ' is-inv-full' : ''}">${renderRoomNav()}${renderFirstGuidePill()}${renderVnHudLeft()}${renderVnRail()}${renderVnDialogue()}${renderVnDrawer()}</div>`;
    }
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
      `结局：${e ? (e.title || e.name) : '进行中'}（${fmtDay(S.day)} · 得分 ${S.score}）`,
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
      `结局：${e ? (e.title || e.name) : '进行中'}（${fmtDay(S.day)} · 得分 ${S.score}）`,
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
      a.download = `寒潮末日战报_${fmtDayShort(S.day)}.txt`;
      a.click();
      toast('已导出本局编年史战报！');
    } catch (err) {
      toast('战报已生成（浏览器限制自动下载）。');
    }
  }

  function bindIntro() {
    const openCodexBtn = el('btn-open-title-codex');
    if (openCodexBtn) openCodexBtn.onclick = () => { titleCodexOpen = true; render(); };
    const closeCodexBtn = el('btn-close-title-codex');
    if (closeCodexBtn) closeCodexBtn.onclick = () => { titleCodexOpen = false; render(); };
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
    if (el('btn-close-phone-hw')) el('btn-close-phone-hw').onclick = () => { if (el('btn-close-phone')) el('btn-close-phone').click(); };
    if (el('btn-close-phone')) el('btn-close-phone').onclick = () => { activeDrawer = null; render(); };
    document.querySelectorAll('[data-phone-audio-preset]').forEach(btn => btn.onclick = () => {
      const p = btn.dataset.phoneAudioPreset;
      if (HC3.Audio && HC3.Audio.setPreset) HC3.Audio.setPreset(p);
      else if (HC3.Audio && HC3.Audio.setEnabled) HC3.Audio.setEnabled(p !== 'mute');
      toast(p === 'mute' ? '已切换为静音' : p === 'immersive' ? '已切换为沉浸环境音' : '已切换为标准环境音');
      render();
    });
    const phoneVol = el('phone-audio-vol');
    if (phoneVol) phoneVol.oninput = () => {
      const v = Math.max(0, Math.min(100, +phoneVol.value || 0));
      const numEl = el('phone-audio-vol-num');
      if (numEl) numEl.textContent = v + '%';
      if (HC3.Audio && HC3.Audio.setVolume) HC3.Audio.setVolume(v / 100);
    };
    const phoneReset = el('btn-phone-reset-run');
    if (phoneReset) phoneReset.onclick = () => {
      if (!window.confirm || window.confirm('确定要放弃当前进度并开启新轮回吗？')) {
        S = HC3.State.createState();
        activeTab = 'home'; activeDrawer = null; phoneApp = 'home'; prologueStep = 0; introMode = 'prologue';
        saveAndRender();
      }
    };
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
    document.querySelectorAll('[data-phone-app]').forEach(btn => btn.onclick = (ev) => {
      if (Date.now() < phoneSuppressClickUntil) {
        phoneSuppressClickUntil = 0;
        if (ev) ev.preventDefault();
        return;
      }
      const target = btn.getAttribute('data-phone-app'); if (Date.now() < phoneSuppressClickUntil) return;
      if (!target) return;
      if (target !== 'home' && target !== 'recents') {
        phoneRecentApps = [target, ...phoneRecentApps.filter(id => id !== target)].slice(0, 6);
      }
      phoneApp = target;
      render();
    });
    // Allow keyboard Enter/Space on the phone weather widget
    document.querySelectorAll('.vn-desk-widget.is-clickable').forEach(w => {
      w.onkeydown = (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          w.click();
        }
      };
    });
    // Cross-zone long-press drag-to-reorder between desktop grid and bottom dock
    const phoneHome = el('phone-home');
    if (phoneHome) {
      let pressTimer = null;
      let draggingId = null;
      let draggingZone = null;
      let draggingEl = null;
      let dropTarget = null;
      let startX = 0;
      let startY = 0;
      let pointerId = null;

      const clearDragState = () => {
        clearTimeout(pressTimer);
        pressTimer = null;
        if (draggingEl) draggingEl.classList.remove('is-dragging');
        phoneHome.classList.remove('is-reordering');
        phoneHome.querySelectorAll('.is-drop-target').forEach(n => n.classList.remove('is-drop-target'));
        draggingId = null;
        draggingZone = null;
        draggingEl = null;
        dropTarget = null;
        pointerId = null;
      };

      const findDropTarget = (clientX, clientY) => {
        const hit = document.elementFromPoint(clientX, clientY);
        if (!hit || !hit.closest) return null;
        const item = hit.closest('[data-phone-drag-id]');
        if (item && phoneHome.contains(item)) {
          return { zone: item.getAttribute('data-phone-zone'), id: item.getAttribute('data-phone-drag-id') };
        }
        const zoneEl = hit.closest('[data-phone-drop-zone]');
        if (zoneEl && phoneHome.contains(zoneEl)) {
          return { zone: zoneEl.getAttribute('data-phone-drop-zone'), id: null };
        }
        return null;
      };

      const applyDrop = (fromId, fromZone, target) => {
        if (!target) return false;
        const toZone = target.zone;
        const toId = target.id;
        if (fromZone === toZone && toId === fromId) return false;
        const grid = phoneLayout.grid.slice();
        const dock = phoneLayout.dock.slice();
        const srcArr = fromZone === 'dock' ? dock : grid;
        const dstArr = toZone === 'dock' ? dock : grid;
        const fromIdx = srcArr.indexOf(fromId);
        if (fromIdx === -1) return false;

        if (fromZone === toZone) {
          const targetIdx = toId ? dstArr.indexOf(toId) : -1;
          const [moved] = srcArr.splice(fromIdx, 1);
          if (targetIdx !== -1) dstArr.splice(targetIdx, 0, moved);
          else dstArr.push(moved);
        } else if (toZone === 'dock' && dock.length >= MAX_PHONE_DOCK) {
          const swapIdx = toId ? dock.indexOf(toId) : dock.length - 1;
          if (swapIdx === -1) return false;
          const displaced = dock[swapIdx];
          dock[swapIdx] = fromId;
          grid[fromIdx] = displaced;
        } else {
          const [moved] = srcArr.splice(fromIdx, 1);
          if (toId) {
            const toIdx = dstArr.indexOf(toId);
            if (toIdx !== -1) dstArr.splice(toIdx, 0, moved);
            else dstArr.push(moved);
          } else {
            dstArr.push(moved);
          }
        }
        phoneLayout = { grid, dock };
        savePhoneLayout();
        return true;
      };

      phoneHome.querySelectorAll('[data-phone-drag-id]').forEach(btn => {
        btn.oncontextmenu = (ev) => ev.preventDefault();
        btn.onpointerdown = (ev) => {
          if (ev.pointerType === 'mouse' && ev.button !== 0) return;
          clearDragState();
          const id = btn.getAttribute('data-phone-drag-id');
          const zone = btn.getAttribute('data-phone-zone');
          startX = ev.clientX;
          startY = ev.clientY;
          pointerId = ev.pointerId;
          pressTimer = setTimeout(() => {
            draggingId = id;
            draggingZone = zone;
            draggingEl = btn;
            dropTarget = { zone, id };
            phoneHome.classList.add('is-reordering');
            btn.classList.add('is-dragging');
            try { btn.setPointerCapture(pointerId); } catch (_) {}
          }, 380);
        };
        btn.onpointermove = (ev) => {
          if (pointerId !== ev.pointerId) return;
          if (!draggingId) {
            if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 10) {
              clearTimeout(pressTimer);
              pressTimer = null;
            }
            return;
          }
          ev.preventDefault();
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          draggingEl.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
          const prevPE = draggingEl.style.pointerEvents;
          draggingEl.style.pointerEvents = 'none';
          const hit = findDropTarget(ev.clientX, ev.clientY);
          draggingEl.style.pointerEvents = prevPE;
          dropTarget = hit || dropTarget;
          phoneHome.querySelectorAll('.is-drop-target').forEach(n => n.classList.remove('is-drop-target'));
          if (hit) {
            if (hit.id && hit.id !== draggingId) {
              const targetEl = phoneHome.querySelector(`[data-phone-drag-id="${hit.id}"]`);
              if (targetEl) targetEl.classList.add('is-drop-target');
            } else if (!hit.id && hit.zone !== draggingZone) {
              const zoneEl = phoneHome.querySelector(`[data-phone-drop-zone="${hit.zone}"]`);
              if (zoneEl) zoneEl.classList.add('is-drop-target');
            }
          }
        };
        btn.onpointerup = (ev) => {
          if (pointerId !== ev.pointerId) return;
          if (!draggingId) { clearDragState(); return; }
          const fromId = draggingId, fromZone = draggingZone, target = dropTarget;
          draggingEl.style.transform = '';
          phoneSuppressClickUntil = Date.now() + 180;
          clearDragState();
          if (applyDrop(fromId, fromZone, target)) render();
        };
        btn.onpointercancel = () => {
          if (draggingEl) {
            draggingEl.style.transform = '';
            phoneSuppressClickUntil = Date.now() + 180;
          }
          clearDragState();
        };
      });
    }
    document.querySelectorAll('[data-phone-wc-tab]').forEach(btn => btn.onclick = () => {
      phoneWechatTab = btn.getAttribute('data-phone-wc-tab') || 'chat';
      phoneWechatPeer = null;
      render();
    });
    document.querySelectorAll('[data-wc-open]').forEach(btn => btn.onclick = () => {
      if (Date.now() < phoneSuppressClickUntil) return;
      const target = btn.getAttribute('data-wc-open') || 'group';
      phoneWechatPeer = target;
      if (target !== 'group' && S && S.dmRead) S.dmRead[target] = true;
      render();
      requestAnimationFrame(() => {
        const sc = document.querySelector('.wc-body');
        if (sc) sc.scrollTop = sc.scrollHeight;
      });
    });
    document.querySelectorAll('[data-wc-back]').forEach(btn => btn.onclick = () => {
      phoneWechatPeer = null;
      render();
    });
    document.querySelectorAll('[data-wc-reply]').forEach(btn => btn.onclick = () => {
      const [peerId, choiceId] = (btn.getAttribute('data-wc-reply') || '').split(':');
      const res = HC3.Engine.chatSendReply(S, peerId, choiceId);
      if (!res.ok) toast(res.msg);
      else toast(`已回复 ${res.contact.name}`);
      saveAndRender();
      requestAnimationFrame(() => {
        const sc = document.querySelector('.wc-body');
        if (sc) sc.scrollTop = sc.scrollHeight;
      });
    });
    document.querySelectorAll('[data-wc-buy]').forEach(btn => btn.onclick = () => {
      const [peerId, offerId] = (btn.getAttribute('data-wc-buy') || '').split(':');
      const res = HC3.Engine.chatTransferBuy(S, peerId, offerId);
      if (!res.ok) toast(res.msg);
      else toast(`转账成功！获得隐藏物品【${res.item.name}】`);
      saveAndRender();
      requestAnimationFrame(() => {
        const sc = document.querySelector('.wc-body');
        if (sc) sc.scrollTop = sc.scrollHeight;
      });
    });
    document.querySelectorAll('[data-stk-mode]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.stockSetAbilityMode(S, btn.getAttribute('data-stk-mode'));
      toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-stk-eye]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.stockUseInsight(S, btn.getAttribute('data-stk-eye'));
      toast(res.ok ? '已完成今日风险洞察！' : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-stk-buy]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.stockPlaceOrder(S, btn.getAttribute('data-stk-buy'), 'buy', 10);
      toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-stk-sell]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.stockPlaceOrder(S, btn.getAttribute('data-stk-sell'), 'sell', 10);
      toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-stk-clear]').forEach(btn => btn.onclick = () => {
      const sym = btn.getAttribute('data-stk-clear');
      const st = HC3.Engine.ensureStockState(S);
      const held = st.holdings[sym] || 0;
      const res = HC3.Engine.stockPlaceOrder(S, sym, 'sell', held);
      toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-stk-cancel]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.stockCancelOrder(S, btn.getAttribute('data-stk-cancel'));
      toast(res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-news-cat]').forEach(btn => btn.onclick = () => { if (Date.now() < phoneSuppressClickUntil) return;
      phoneNewsCat = btn.getAttribute('data-news-cat') || 'all';
      phoneNewsArticleId = null;
      render();
    });
    document.querySelectorAll('[data-news-open]').forEach(btn => btn.onclick = () => { if (Date.now() < phoneSuppressClickUntil) return;
      phoneNewsArticleId = btn.getAttribute('data-news-open') || null;
      render();
    });
    document.querySelectorAll('[data-news-back]').forEach(btn => btn.onclick = () => { if (Date.now() < phoneSuppressClickUntil) return;
      phoneNewsArticleId = null;
      render();
    });
    document.querySelectorAll('[data-loan-term]').forEach(btn => btn.onclick = () => { if (Date.now() < phoneSuppressClickUntil) return;
      const t = parseInt(btn.getAttribute('data-loan-term'), 10);
      if ([3, 6, 12].includes(t)) { phoneLoanTerm = t; render(); }
    });
    // Restore/save scroll position & left-edge swipe-back for phone screens (drag scrolling is handled globally)
    document.querySelectorAll('.phone-screen-scroll, .phone-embed-body, .pw-scroll, .wc-body').forEach(scroller => {
      if (scroller.dataset.phoneScrollMemoBound) return;
      scroller.dataset.phoneScrollMemoBound = '1';
      const memoKey = phoneApp + ':' + phoneNewsTab + ':' + phoneWechatTab + ':' + (phoneWechatPeer || 'list') + ':' + phoneMtCat;
      if (phoneScrollMemo[memoKey] != null) {
        requestAnimationFrame(() => { scroller.scrollTop = phoneScrollMemo[memoKey]; });
      }
      scroller.addEventListener('scroll', () => {
        phoneScrollMemo[memoKey] = scroller.scrollTop;
      }, { passive: true });

      let edgeStartX = 0;
      let edgeStartY = 0;
      let edgeBack = false;
      let edgePid = null;
      scroller.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        if (phoneApp === 'home') return;
        const rect = scroller.getBoundingClientRect();
        if ((e.clientX - rect.left) <= 24) {
          edgeBack = true;
          edgePid = e.pointerId;
          edgeStartX = e.clientX;
          edgeStartY = e.clientY;
        }
      });
      scroller.addEventListener('pointermove', (e) => {
        if (!edgeBack || (edgePid !== null && e.pointerId !== edgePid)) return;
        const dx = e.clientX - edgeStartX;
        const dy = e.clientY - edgeStartY;
        if (dx > 68 && Math.abs(dy) < 42) {
          edgeBack = false;
          edgePid = null;
          phoneSuppressClickUntil = Date.now() + 260;
          phoneApp = 'home';
          render();
        }
      });
      const clearEdge = () => { edgeBack = false; edgePid = null; };
      scroller.addEventListener('pointerup', clearEdge);
      scroller.addEventListener('pointercancel', clearEdge);
    });

    // Rock-solid left/right corner pull-down (works even when pointer leaves status bar or starts near battery!)
    const sb = document.querySelector('.phone-status-bar');
    if (sb && !sb.dataset.shadeBound) {
      sb.dataset.shadeBound = '1';
      sb.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const rect = sb.getBoundingClientRect();
        const isLeft = (e.clientX - rect.left) < rect.width * 0.5;
        const startY = e.clientY;
        const startedOnBat = !!(e.target && e.target.closest('.ps-bat-btn'));
        let opened = false;

        const onMove = (ev) => {
          if (opened) return;
          if (ev.clientY - startY > 14) {
            opened = true;
            phoneSuppressClickUntil = Date.now() + 260;
            phoneShadeTab = isLeft ? 'notif' : 'control';
            phoneShadeOpen = true;
            cleanup();
            render();
          }
        };
        const onUp = (ev) => {
          cleanup();
          if (!opened && !startedOnBat && Math.abs(ev.clientY - startY) < 8) {
            phoneShadeTab = isLeft ? 'notif' : 'control';
            phoneShadeOpen = !phoneShadeOpen;
            render();
          }
        };
        const cleanup = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      });
    }

    // Gesture bar swipe-up -> Home
    const gbar = document.querySelector('.phone-gesture-bar');
    if (gbar && !gbar.dataset.gestBound) {
      gbar.dataset.gestBound = '1';
      let gStartY = null;
      gbar.addEventListener('pointerdown', (e) => { gStartY = e.clientY; });
      gbar.addEventListener('pointerup', (e) => {
        if (gStartY == null) return;
        const dy = gStartY - e.clientY;
        gStartY = null;
        if (dy > 20) {
          phoneShadeOpen = false;
          phoneApp = 'home';
          render();
        }
      });
    }

    // Control Center / Notification Shade controls
    document.querySelectorAll('[data-shade-tab]').forEach(btn => btn.onclick = () => { phoneShadeTab = btn.getAttribute('data-shade-tab') || 'control'; render(); });
    if (el('btn-close-shade')) el('btn-close-shade').onclick = () => { phoneShadeOpen = false; render(); };
    if (el('phone-shade-handle')) el('phone-shade-handle').onclick = () => { phoneShadeOpen = false; render(); };
    if (el('phone-shade-overlay')) {
      el('phone-shade-overlay').onclick = (e) => {
        if (e.target === el('phone-shade-overlay')) { phoneShadeOpen = false; render(); }
      };
    }
    if (el('btn-shade-audio')) {
      el('btn-shade-audio').onclick = () => {
        if (HC3.Audio && HC3.Audio.setPreset) {
          const cur = HC3.Audio.getPreset ? HC3.Audio.getPreset() : 'mute';
          const next = cur === 'mute' ? 'standard' : 'mute';
          HC3.Audio.setPreset(next);
          showPhoneBanner(next === 'mute' ? '已开启静音模式' : '已开启标准环境音');
          render();
        }
      };
    }
    document.querySelectorAll('[data-shade-app]').forEach(btn => btn.onclick = () => {
      const target = btn.getAttribute('data-shade-app');
      phoneShadeOpen = false;
      if (target) { phoneApp = target; }
      render();
    });
    const brightSlider = el('phone-bright-slider');
    if (brightSlider) {
      brightSlider.oninput = (e) => {
        phoneBrightness = Math.max(45, Math.min(110, parseInt(e.target.value, 10) || 100));
        const scr = document.querySelector('.phone-screen');
        if (scr) scr.style.filter = `brightness(${(phoneBrightness / 100).toFixed(2)})`;
        const val = el('phone-bright-val');
        if (val) val.textContent = phoneBrightness + '%';
      };
    }
    document.querySelectorAll('[data-mt-cat]').forEach(btn => btn.onclick = () => { if (Date.now() < phoneSuppressClickUntil) return;
      phoneMtCat = btn.getAttribute('data-mt-cat') || 'all';
      render();
    });
    const mtSearch = el('phone-mt-search');
    if (mtSearch) {
      mtSearch.oninput = (ev) => {
        phoneMtSearch = ev.target.value || '';
        const pos = ev.target.selectionStart || phoneMtSearch.length;
        render();
        const nextInput = el('phone-mt-search');
        if (nextInput) { nextInput.focus(); try { nextInput.setSelectionRange(pos, pos); } catch (_) {} }
      };
    }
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
    document.querySelectorAll('[data-out-mode]').forEach(btn => btn.onclick = () => {
      outMode = btn.dataset.outMode || 'hub';
      render();
    });
    const stepRoom = (dir) => {
      const idx = ROOM_ORDER.indexOf(currentRoom);
      const nextIdx = (idx + dir + ROOM_ORDER.length) % ROOM_ORDER.length;
      currentRoom = ROOM_ORDER[nextIdx];
      render();
    };
    const rPrev = el('btn-room-prev');
    if (rPrev) rPrev.onclick = () => stepRoom(-1);
    const rNext = el('btn-room-next');
    if (rNext) rNext.onclick = () => stepRoom(1);
    document.querySelectorAll('[data-room]').forEach(btn => btn.onclick = () => {
      const rId = btn.dataset.room;
      if (ROOM_META[rId]) {
        currentRoom = rId;
        render();
      }
    });
    document.querySelectorAll('[data-room-sleep]').forEach(btn => btn.onclick = () => {
      const nextBtn = el('btn-next-day');
      if (nextBtn) nextBtn.click();
    });
    document.querySelectorAll('[data-out-tab]').forEach(btn => btn.onclick = () => {
      outTab = btn.dataset.outTab || 'all';
      render();
    });
    document.querySelectorAll('[data-raid-nb]').forEach(btn => btn.onclick = () => {
      const nb = (HC3.NEIGHBORS || []).find(n => n.id === btn.dataset.raidNb);
      if (!nb) return;
      const isPrep = (S.phase === 'prep' || S.day < 0);
      if (isPrep) {
        const ok = window.confirm(`当前极寒尚未降临，法治与监控仍在运转。确认强闯 ${nb.room} 抢劫吗？（可能会被报警拘留 2 至 4 天并罚款）`);
        if (!ok) return;
      }
      const res = HC3.Engine.raidNeighbor(S, nb.id);
      toast(res.msg || (res.ok ? '行动完成' : '无法行动'));
      saveAndRender();
    });
    document.querySelectorAll('[data-shop-cat]').forEach(btn => btn.onclick = () => {
      shopCat = btn.dataset.shopCat || 'all';
      render();
    });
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
    document.querySelectorAll('[data-recycle]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.recycle.split(':');
      const res = HC3.Engine.recycleItem ? HC3.Engine.recycleItem(S, g, +uid) : { ok: false, msg: '暂不支持回收' };
      toast(res.ok ? `已回收 ${res.def.name}，积分 +${res.pts}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-inv-tab]').forEach(btn => btn.onclick = () => {
      invRightTab = btn.dataset.invTab || 'items';
      render();
    });
    const gridByName = (n) => n === 'stash' ? S.stash : n === 'pocket' ? S.pocket : S.bag;
    const doEquip = (gName, uidNum, targetSlot) => {
      const g = gridByName(gName);
      if (!g) return;
      const it = g.items.find(i => i.uid === uidNum);
      if (!it) return;
      const def = HC3.ITEMS[it.id];
      const slot = equipSlotForItem(def);
      if (!slot) { toast('这件物品无法穿戴到装备栏'); return; }
      if (targetSlot && targetSlot !== slot) {
        toast(`该物品只能装入「${equipSlotLabel(slot)}」槽位`);
        return;
      }
      const eq = ensureEquip();
      const prev = eq[slot];
      HC3.Grid.removeByUid(g, uidNum);
      eq[slot] = it;
      if (prev) HC3.Grid.addSmart(S, prev.id);
      toast(`已装备到【${equipSlotLabel(slot)}】：${def.name}`);
      saveAndRender();
    };
    const doDiscard = (gName, uidNum) => {
      const g = gridByName(gName);
      if (!g) return;
      const it = g.items.find(i => i.uid === uidNum);
      if (!it) return;
      const def = HC3.ITEMS[it.id];
      HC3.Grid.removeByUid(g, uidNum);
      toast(`已丢弃：${def ? def.name : '物品'}`);
      saveAndRender();
    };
    document.querySelectorAll('[data-equip]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.equip.split(':');
      doEquip(g, +uid);
    });
    document.querySelectorAll('[data-unequip]').forEach(btn => btn.onclick = () => {
      const slot = btn.dataset.unequip;
      const eq = ensureEquip();
      const it = eq[slot];
      if (!it) return;
      if (!HC3.Grid.addToAny(S, S.bag, it.id)) { toast('背包已满，无法卸下'); return; }
      eq[slot] = null;
      toast(`已卸下：${(HC3.ITEMS[it.id] || {}).name || '装备'}`);
      saveAndRender();
    });
    document.querySelectorAll('[data-drop]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.drop.split(':');
      invDropConfirm[g] = null;
      doDiscard(g, +uid);
    });
    document.querySelectorAll('[data-inv-filter]').forEach(btn => btn.onclick = () => {
      const [g, cat] = btn.dataset.invFilter.split(':');
      invListFilter[g] = cat || 'all';
      invDropConfirm[g] = null;
      render();
    });
    document.querySelectorAll('[data-inv-select]').forEach(row => {
      const toggle = () => {
        const parts = row.dataset.invSelect.split(':');
        const g = parts[0];
        const key = parts.slice(1).join(':');
        invDropConfirm[g] = null;
        invListSelected[g] = (invListSelected[g] === key) ? null : key;
        render();
      };
      row.onclick = toggle;
      row.onkeydown = (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggle(); }
      };
    });
    document.querySelectorAll('[data-select-cell]').forEach(cell => cell.onclick = () => {
      const parts = cell.dataset.selectCell.split(':');
      const g = parts[0];
      const key = parts.slice(1).join(':');
      invDropConfirm[g] = null;
      invListSelected[g] = (invListSelected[g] === key) ? null : key;
      invListFilter[g] = 'all';
      render();
    });
    document.querySelectorAll('[data-inv-close]').forEach(elClose => elClose.onclick = () => {
      const g = elClose.dataset.invClose;
      invListSelected[g] = null;
      invDropConfirm[g] = null;
      render();
    });
    document.querySelectorAll('[data-drop-ask]').forEach(btn => btn.onclick = () => {
      const parts = btn.dataset.dropAsk.split(':');
      const g = parts[0];
      const key = parts.slice(1).join(':');
      invDropConfirm[g] = key;
      render();
    });
    document.querySelectorAll('[data-drop-cancel]').forEach(btn => btn.onclick = () => {
      const g = btn.dataset.dropCancel;
      invDropConfirm[g] = null;
      render();
    });
    document.querySelectorAll('[data-to-bag]').forEach(btn => btn.onclick = () => {
      const ok = HC3.Grid.transfer(S, S.stash, S.bag, +btn.dataset.toBag);
      toast(ok ? '已转入背包' : '背包空间不足');
      saveAndRender();
    });
    document.querySelectorAll('[data-to-stash]').forEach(btn => btn.onclick = () => {
      const ok = HC3.Grid.transfer(S, S.bag, S.stash, +btn.dataset.toStash);
      toast(ok ? '已存入安全屋仓库' : '安全屋仓库空间不足');
      saveAndRender();
    });
    const toStashAllBtn = el('btn-bag-to-stash-all');
    if (toStashAllBtn) toStashAllBtn.onclick = () => {
      const ids = S.bag.items.map(it => it.uid);
      let moved = 0;
      for (const uid of ids) {
        if (HC3.Grid.transfer(S, S.bag, S.stash, uid)) moved++;
      }
      toast(moved > 0 ? `已存入 ${moved} 件物资到仓库${moved < ids.length ? `（${ids.length - moved} 件仓库已满）` : ''}` : '安全屋仓库空间不足');
      saveAndRender();
    };

    // HTML5 拖拽：支持格子内/跨格子移动、拖入装备槽穿戴、拖入丢弃区丢弃
    document.querySelectorAll('[data-drag-src]').forEach(elDrag => {
      elDrag.addEventListener('dragstart', (ev) => {
        const [g, uid] = elDrag.dataset.dragSrc.split(':');
        dragPayload = { g, uid: +uid };
        if (ev.dataTransfer) {
          ev.dataTransfer.effectAllowed = 'move';
          ev.dataTransfer.setData('text/plain', elDrag.dataset.dragSrc);
        }
      });
    });
    document.querySelectorAll('[data-drop-cell]').forEach(cell => {
      cell.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        cell.classList.add('drag-over');
      });
      cell.addEventListener('dragleave', () => cell.classList.remove('drag-over'));
      cell.addEventListener('drop', (ev) => {
        ev.preventDefault();
        cell.classList.remove('drag-over');
        if (!dragPayload) return;
        const [toName, tx, ty] = cell.dataset.dropCell.split(':');
        const fromG = gridByName(dragPayload.g);
        const toG = gridByName(toName);
        if (fromG && toG && HC3.Grid.transferAt) {
          const ok = HC3.Grid.transferAt(S, fromG, toG, dragPayload.uid, +tx, +ty);
          toast(ok ? '已移动物品位置' : '该格空间不足，无法放置');
          dragPayload = null;
          saveAndRender();
        }
      });
    });
    document.querySelectorAll('[data-drop-pane]').forEach(pane => {
      pane.addEventListener('dragover', (ev) => {
        if (!dragPayload || dragPayload.g === pane.dataset.dropPane) return;
        ev.preventDefault();
        pane.classList.add('drag-over');
      });
      pane.addEventListener('dragleave', (ev) => {
        if (!pane.contains(ev.relatedTarget)) pane.classList.remove('drag-over');
      });
      pane.addEventListener('drop', (ev) => {
        pane.classList.remove('drag-over');
        if (!dragPayload) return;
        const toName = pane.dataset.dropPane;
        if (dragPayload.g === toName) return;
        ev.preventDefault();
        const fromG = gridByName(dragPayload.g);
        const toG = gridByName(toName);
        if (fromG && toG) {
          const ok = HC3.Grid.transfer(S, fromG, toG, dragPayload.uid);
          toast(ok ? (toName === 'stash' ? '已存入安全屋仓库' : '已转入背包') : (toName === 'stash' ? '安全屋仓库空间不足' : '背包空间不足'));
          dragPayload = null;
          saveAndRender();
        }
      });
    });
    document.querySelectorAll('[data-drop-equip]').forEach(slotEl => {
      slotEl.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        slotEl.classList.add('drag-over');
      });
      slotEl.addEventListener('dragleave', () => slotEl.classList.remove('drag-over'));
      slotEl.addEventListener('drop', (ev) => {
        ev.preventDefault();
        slotEl.classList.remove('drag-over');
        if (!dragPayload) return;
        doEquip(dragPayload.g, dragPayload.uid, slotEl.dataset.dropEquip);
        dragPayload = null;
      });
    });
    const trashZone = el('mc-trash-zone');
    if (trashZone) {
      trashZone.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        trashZone.classList.add('drag-over');
      });
      trashZone.addEventListener('dragleave', () => trashZone.classList.remove('drag-over'));
      trashZone.addEventListener('drop', (ev) => {
        ev.preventDefault();
        trashZone.classList.remove('drag-over');
        if (!dragPayload) return;
        doDiscard(dragPayload.g, dragPayload.uid);
        dragPayload = null;
      });
    }
    document.querySelectorAll('[data-craft]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.craftRecipe(S, btn.dataset.craft);
      toast(res.ok ? `完成：${res.rec.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-pocket-craft]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.craftPocketRecipe(S, btn.dataset.pocketCraft);
      toast(res.ok ? `手搓完成：${res.rec.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-radio-scan]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.scanRadioBand(S, btn.dataset.radioScan);
      toast(res.ok ? res.text : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-fridge-put]').forEach(btn => btn.onclick = () => {
      const [g, uid] = btn.dataset.fridgePut.split(':');
      const res = HC3.Engine.fridgePut(S, g, +uid);
      toast(res.ok ? `已放入冰箱：${res.def.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-fridge-take]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.fridgeTake(S, +btn.dataset.fridgeTake);
      toast(res.ok ? `已取出：${res.def.name}` : res.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-enter]').forEach(btn => btn.onclick = () => {
      const res = HC3.Extract.start(S, btn.dataset.enter);
      if (!res.ok) toast(res.msg);
      else outMode = 'hub';
      saveAndRender();
    });
    const abortExBtn = el('btn-bs-abort');
    if (abortExBtn) abortExBtn.onclick = () => {
      const res = HC3.Extract.abortExtract ? HC3.Extract.abortExtract(S) : { ok: false, msg: '无法撤回' };
      toast(res.msg || (res.ok ? '已撤回安全屋' : '当前无法撤回'));
      saveAndRender();
    };
    document.querySelectorAll('[data-stance]').forEach(btn => btn.onclick = () => {
      const r = HC3.Extract.setStance(S, btn.dataset.stance);
      if (r.ok) toast(`已切换为：${(HC3.Extract.STANCES[r.stance] || {}).label || r.stance}`);
      saveAndRender();
    });
    document.querySelectorAll('[data-track-recipe]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.trackRecipe;
      S.trackedRecipeId = S.trackedRecipeId === id ? null : id;
      toast(S.trackedRecipeId ? '已将配方固定到左上角清单' : '已取消配方追踪');
      saveAndRender();
    });
    const clrTrackBtn = el('btn-clear-tracked-recipe');
    if (clrTrackBtn) clrTrackBtn.onclick = () => {
      S.trackedRecipeId = null;
      toast('已取消配方追踪');
      saveAndRender();
    };
    document.querySelectorAll('[data-quick-use]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.quickUse;
      let gName = 'bag', found = S.bag && S.bag.items.find(it => it.id === id);
      
      if (!found) { toast('背包中没有该消耗品'); return; }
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
      if (res.ok) bsOverlay = null;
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
    document.querySelectorAll('[data-charge-phone]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.chargePhone(S, btn.dataset.chargePhone);
      toast(res.msg || (res.ok ? '手机充电完成！' : '无法充电'));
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
    document.querySelectorAll('[data-room-cultivate]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.cultivateAction ? HC3.Engine.cultivateAction(S) : { ok: false, msg: '暂不可调息' };
      toast(res.ok ? (res.kind === 'sense' ? `感官专注度 +${res.gain}%（当前 ${res.cur}%）` : `全异能灵性进度 +${res.gain}%`) : res.msg);
      saveAndRender();
    });
    const senseBtn = el('btn-sense-awaken');
    if (senseBtn) senseBtn.onclick = () => {
      const ab = HC3.Engine.triggerAwakening ? HC3.Engine.triggerAwakening(S, null, false) : null;
      toast(ab ? `保底觉醒成功：【${ab.name}】！` : '当前暂未触发觉醒');
      saveAndRender();
    };
    document.querySelectorAll('[data-evolve]').forEach(btn => btn.onclick = () => {
      const [id, branch, dist] = btn.dataset.evolve.split(':');
      const res = HC3.Engine.evolveAbility(S, id, branch === 'none' ? null : branch, dist === '1');
      toast(res.ok ? (res.failed ? res.msg : `突破成功（${res.chancePct}%）！`) : res.msg);
      saveAndRender();
    });

    const buyGenBtn = el('btn-buy-gen');
    if (buyGenBtn) buyGenBtn.onclick = () => {
      const res = HC3.Engine.buyDieselGen(S);
      toast(res.ok ? '已购入柴油发电机！请前往储藏间右下角查看。' : res.msg);
      saveAndRender();
    };
    const runGenBtn = el('btn-run-gen');
    if (runGenBtn) runGenBtn.onclick = () => {
      const res = HC3.Engine.runDieselGen(S);
      toast(res.ok ? `发电成功（消耗 ${res.usedName}）：电量 +28 / 室温 +3℃` : res.msg);
      saveAndRender();
    };
    document.querySelectorAll('[data-heat-toggle]').forEach(btn => btn.onclick = () => {
      const res = HC3.Engine.toggleHeatSource(S, btn.getAttribute('data-heat-toggle'));
      toast(res.msg);
      saveAndRender();
    });
    const dismissGuideBtn = el('btn-dismiss-guide');
    if (dismissGuideBtn) dismissGuideBtn.onclick = () => {
      S.firstGuideDone = true;
      saveAndRender();
    };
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
    if (stepBtn) stepBtn.onclick = () => {
      bsOverlay = null;
      const r = HC3.Extract.stepExplore(S, undefined, { manualLoot: true });
      if (r && !r.ok) toast(r.msg || '无法推进');
      saveAndRender();
    };
    const exploreSurface = el('bs-explore-surface');
    if (exploreSurface && S.extract && !S.extract.encounter && !bsOverlay) {
      exploreSurface.addEventListener('click', (ev) => {
        if (ev.target.closest('button, a, input, select, textarea, .bs-left-rail, .bs-right-rail, .bs-top-bar, .bs-log-panel, .bs-quick-strip, .bs-overlay-card, .bs-enc-card, .bs-loot-card, .bs-alert-stack')) return;
        const r = HC3.Extract.stepExplore(S, undefined, { manualLoot: true });
        if (r && !r.ok) toast(r.msg || '无法推进');
        saveAndRender();
      });
    }
    const cycleStanceBtn = el('btn-bs-cycle-stance');
    if (cycleStanceBtn && S.extract) cycleStanceBtn.onclick = () => {
      const order = ['stealth', 'normal', 'offensive'];
      const curIdx = order.indexOf(S.extract.stance || 'normal');
      const next = order[(curIdx + 1) % order.length];
      const r = HC3.Extract.setStance(S, next);
      if (r.ok) toast(`已切换为：${(HC3.Extract.STANCES[r.stance] || {}).label || r.stance}`);
      saveAndRender();
    };
    const openGatesBtn = el('btn-bs-open-gates');
    if (openGatesBtn) openGatesBtn.onclick = () => { bsOverlay = bsOverlay === 'gates' ? null : 'gates'; render(); };
    const gateToggleBtn = el('btn-bs-gate-toggle');
    if (gateToggleBtn) gateToggleBtn.onclick = () => { bsOverlay = bsOverlay === 'gates' ? null : 'gates'; render(); };
    const openDroppedBtn = el('btn-bs-open-dropped');
    if (openDroppedBtn) openDroppedBtn.onclick = () => { bsOverlay = bsOverlay === 'dropped' ? null : 'dropped'; render(); };
    const openBsInvBtn = el('btn-bs-open-inv');
    if (openBsInvBtn) openBsInvBtn.onclick = () => { activeDrawer = activeDrawer === 'inv' ? null : 'inv'; render(); };
    const closeBsOverlayBtn = el('btn-bs-close-overlay');
    if (closeBsOverlayBtn) closeBsOverlayBtn.onclick = () => { bsOverlay = null; render(); };
    const takeAllBtn = el('btn-bs-take-all');
    if (takeAllBtn) takeAllBtn.onclick = () => {
      const r = HC3.Extract.takeAllLoot(S);
      toast(r.msg || (r.ok ? '全部获取' : '背包已满'));
      saveAndRender();
    };
    document.querySelectorAll('[data-bs-take]').forEach(btn => btn.onclick = () => {
      const r = HC3.Extract.takeLoot(S, +btn.dataset.bsTake);
      toast(r.ok ? `已获取：${r.name}` : r.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-bs-drop]').forEach(btn => btn.onclick = () => {
      const r = HC3.Extract.dropLoot(S, +btn.dataset.bsDrop);
      toast(r.ok ? `已丢弃：${r.name}` : r.msg);
      saveAndRender();
    });
    document.querySelectorAll('[data-bs-recover]').forEach(btn => btn.onclick = () => {
      const r = HC3.Extract.recoverDropped(S, +btn.dataset.bsRecover);
      toast(r.ok ? `已拾回：${r.name}` : r.msg);
      saveAndRender();
    });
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

  // === v32.40: 全局触屏式鼠标拖拽滚动（支持所有纵向/横向可滚动容器 + 惯性 + 防误触） ===
  let globalDragScrollBound = false;
  let dragScrollSuppressUntil = 0;

  function initGlobalDragScroll() {
    if (globalDragScrollBound) return;
    globalDragScrollBound = true;

    const SCROLL_RE = /(auto|scroll|overlay)/;
    const THRESHOLD = 6;
    let isDown = false;
    let activePid = null;
    let downTarget = null;
    let scroller = null;
    let axis = null; // 'y' | 'x'
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let startScrollTop = 0;
    let lastX = 0;
    let lastY = 0;
    let lastT = 0;
    let velX = 0;
    let velY = 0;
    let inertiaRaf = null;

    const stopInertia = () => {
      if (inertiaRaf) { cancelAnimationFrame(inertiaRaf); inertiaRaf = null; }
    };

    const isExcludedTarget = (node) => {
      if (!node || typeof node.closest !== 'function') return true;
      if (node.closest('input, textarea, select, option, [contenteditable="true"], [draggable="true"], [data-no-drag-scroll="1"]')) return true;
      if (node.closest('.phone-status-bar, .phone-gesture-bar, .phone-hw-btn')) return true;
      const lbl = node.closest('label');
      if (lbl && lbl.querySelector('input, select, textarea')) return true;
      if (node.closest('.phone-home.is-reordering, .phone-app-item.is-dragging')) return true;
      return false;
    };

    const canScrollAxis = (el, dir) => {
      if (!el || el === document.body || el === document.documentElement) return false;
      const cs = window.getComputedStyle(el);
      if (dir === 'y') return SCROLL_RE.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1;
      return SCROLL_RE.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1;
    };

    const findScrollableAncestor = (node, preferAxis) => {
      let cur = node && node.nodeType === 1 ? node : (node ? node.parentElement : null);
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (canScrollAxis(cur, preferAxis)) return { el: cur, axis: preferAxis };
        cur = cur.parentElement;
      }
      const fallbackAxis = preferAxis === 'y' ? 'x' : 'y';
      cur = node && node.nodeType === 1 ? node : (node ? node.parentElement : null);
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (canScrollAxis(cur, fallbackAxis)) return { el: cur, axis: fallbackAxis };
        cur = cur.parentElement;
      }
      return null;
    };

    const hasAnyScrollableAncestor = (node) => {
      let cur = node && node.nodeType === 1 ? node : (node ? node.parentElement : null);
      while (cur && cur !== document.body && cur !== document.documentElement) {
        if (canScrollAxis(cur, 'y') || canScrollAxis(cur, 'x')) return true;
        cur = cur.parentElement;
      }
      return false;
    };

    const cancelActiveDrag = () => {
      if (scroller) scroller.classList.remove('is-drag-scrolling');
      document.body.classList.remove('is-drag-scrolling');
      isDown = false;
      activePid = null;
      downTarget = null;
      scroller = null;
      axis = null;
      moved = false;
    };

    document.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      stopInertia();
      if (isExcludedTarget(e.target)) return;
      if (!hasAnyScrollableAncestor(e.target)) return;
      isDown = true;
      activePid = e.pointerId;
      downTarget = e.target;
      scroller = null;
      axis = null;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      velX = 0;
      velY = 0;
    }, true);

    window.addEventListener('pointermove', (e) => {
      if (!isDown || (activePid !== null && e.pointerId !== activePid)) return;
      if (downTarget && downTarget.closest && downTarget.closest('.phone-home.is-reordering, .phone-app-item.is-dragging')) {
        cancelActiveDrag();
        return;
      }
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved) {
        if (Math.hypot(dx, dy) < THRESHOLD) return;
        const preferAxis = Math.abs(dy) >= Math.abs(dx) ? 'y' : 'x';
        const hit = findScrollableAncestor(downTarget, preferAxis);
        if (!hit) { cancelActiveDrag(); return; }
        scroller = hit.el;
        axis = hit.axis;
        startScrollLeft = scroller.scrollLeft;
        startScrollTop = scroller.scrollTop;
        moved = true;
        scroller.classList.add('is-drag-scrolling');
        document.body.classList.add('is-drag-scrolling');
        const sel = window.getSelection ? window.getSelection() : null;
        if (sel && sel.rangeCount > 0) {
          try { sel.removeAllRanges(); } catch (_) {}
        }
      }
      if (!scroller || !scroller.isConnected) { cancelActiveDrag(); return; }
      const now = performance.now();
      const dt = Math.max(8, now - lastT);
      velX = (lastX - e.clientX) / dt;
      velY = (lastY - e.clientY) / dt;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
      if (axis === 'y') scroller.scrollTop = startScrollTop - dy;
      else scroller.scrollLeft = startScrollLeft - dx;
    }, { passive: true });

    const endDrag = () => {
      if (!isDown) return;
      const targetEl = scroller;
      const dragAxis = axis;
      const wasMoved = moved;
      const vx0 = velX * 16;
      const vy0 = velY * 16;
      cancelActiveDrag();
      if (wasMoved && targetEl) {
        const until = Date.now() + 200;
        dragScrollSuppressUntil = until;
        phoneSuppressClickUntil = Math.max(phoneSuppressClickUntil, until);
        let vx = dragAxis === 'x' ? vx0 : 0;
        let vy = dragAxis === 'y' ? vy0 : 0;
        if (Math.abs(vx) > 1.2 || Math.abs(vy) > 1.2) {
          const step = () => {
            if (!targetEl.isConnected) { inertiaRaf = null; return; }
            const prevL = targetEl.scrollLeft;
            const prevT = targetEl.scrollTop;
            if (dragAxis === 'y') targetEl.scrollTop += vy;
            else targetEl.scrollLeft += vx;
            const stuck = (dragAxis === 'y' ? targetEl.scrollTop === prevT : targetEl.scrollLeft === prevL);
            vx *= 0.92;
            vy *= 0.92;
            if (!stuck && (Math.abs(vx) > 0.45 || Math.abs(vy) > 0.45)) {
              inertiaRaf = requestAnimationFrame(step);
            } else {
              inertiaRaf = null;
            }
          };
          inertiaRaf = requestAnimationFrame(step);
        }
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('blur', cancelActiveDrag);

    // Cancel accidental click triggered right after a drag-scroll
    document.addEventListener('click', (e) => {
      if (Date.now() < dragScrollSuppressUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    // Prevent browser native ghost-dragging of plain images/links while drag-scrolling
    window.addEventListener('dragstart', (e) => {
      if (e.target && e.target.closest && e.target.closest('[draggable="true"]')) return;
      if (isDown || moved) e.preventDefault();
    }, true);
  }

  function init() {
    const saved = HC3.State.loadState();
    hasSavedRun = Boolean(saved && !saved.gameOver);
    S = saved || HC3.State.createState();
    introMode = 'title';
    prologueStep = 0;
    initSnow();
    initGlobalDragScroll();
    const syncFsState = () => render();
    document.addEventListener('fullscreenchange', syncFsState);
    document.addEventListener('webkitfullscreenchange', syncFsState);
    render();
    document.addEventListener('keydown', e => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape') {
        if (activeDrawer) {
          if (activeDrawer === 'social' && phoneApp !== 'home') { phoneApp = 'home'; render(); return; }
          activeDrawer = null; render(); return;
        }
        if (bsOverlay) { bsOverlay = null; render(); return; }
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
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
