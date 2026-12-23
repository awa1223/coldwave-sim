// 《寒潮末日模拟器 v5.0》真 2D 网格背包、旋转整理与相邻热传导系统
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  function getDef(id) {
    return HC3.ITEMS[id] || null;
  }

  function dims(item) {
    const def = getDef(item.id);
    if (!def) return { w: 1, h: 1 };
    return item.rot ? { w: def.h, h: def.w } : { w: def.w, h: def.h };
  }

  function canPlace(grid, defId, x, y, rot, ignoreUid) {
    const def = getDef(defId);
    if (!def) return false;
    const w = rot ? def.h : def.w;
    const h = rot ? def.w : def.h;
    if (x < 0 || y < 0 || x + w > grid.cols || y + h > grid.rows) return false;
    for (let dy = 0; dy < h; dy++) {
      for (let dx = 0; dx < w; dx++) {
        const occ = grid.cells[y + dy][x + dx];
        if (occ !== null && occ !== ignoreUid) return false;
      }
    }
    return true;
  }

  function markCells(grid, item, val) {
    const d = dims(item);
    for (let dy = 0; dy < d.h; dy++) {
      for (let dx = 0; dx < d.w; dx++) {
        if (grid.cells[item.y + dy] && item.x + dx < grid.cols) {
          grid.cells[item.y + dy][item.x + dx] = val;
        }
      }
    }
  }

  function place(state, grid, defId, x, y, rot) {
    if (!canPlace(grid, defId, x, y, rot, null)) return null;
    const item = { uid: state.nextUid++, id: defId, x, y, rot: !!rot, spoiled: false, frozen: false, cond: 100 };
    grid.items.push(item);
    markCells(grid, item, item.uid);
    return item;
  }

  function addToAny(state, grid, defId) {
    const def = getDef(defId);
    if (!def) return null;
    for (const rot of [false, true]) {
      const w = rot ? def.h : def.w;
      const h = rot ? def.w : def.h;
      if (w > grid.cols || h > grid.rows) continue;
      for (let y = 0; y <= grid.rows - h; y++) {
        for (let x = 0; x <= grid.cols - w; x++) {
          if (canPlace(grid, defId, x, y, rot, null)) {
            return place(state, grid, defId, x, y, rot);
          }
        }
      }
    }
    return null;
  }

  function addSmart(state, defId) {
    // 优先放入背包，放不下尝试放入安全屋仓库
    let it = addToAny(state, state.bag, defId);
    if (!it) it = addToAny(state, state.stash, defId);
    return it;
  }

  function removeByUid(grid, uid) {
    const idx = grid.items.findIndex(i => i.uid === uid);
    if (idx === -1) return null;
    const [item] = grid.items.splice(idx, 1);
    markCells(grid, item, null);
    return item;
  }

  function findByDefId(grid, defId) {
    return grid.items.find(i => i.id === defId) || null;
  }

  function countItem(state, defId, optGrids) {
    let n = 0;
    const grids = (optGrids || [state.bag, state.stash]).filter(Boolean);
    for (const g of grids) {
      if (g && Array.isArray(g.items)) {
        const _def = getDef(defId);
        const _maxU = (_def && _def.uses) ? _def.uses : 1;
        for (const it of g.items) {
          if (it.id === defId) n += (_maxU > 1 ? (it.uses != null ? it.uses : _maxU) : 1);
        }
      }
    }
    return n;
  }

  function consumeItem(state, defId, qty, optGrids) {
    let left = qty || 1;
    const grids = (optGrids || [state.bag, state.stash]).filter(Boolean);
    if (countItem(state, defId, grids) < left) return false;
    const def = getDef(defId);
    for (const g of grids) {
      while (left > 0) {
        const it = findByDefId(g, defId);
        if (!it) break;
        const maxU = (def && def.uses) ? def.uses : 1;
        if (maxU > 1) {
          if (it.uses == null) it.uses = maxU;
          const take = Math.min(it.uses, left);
          it.uses -= take;
          left -= take;
          if (it.uses <= 0) removeByUid(g, it.uid);
        } else {
          removeByUid(g, it.uid);
          left--;
        }
      }
    }
    return true;
  }

  function rotateItem(grid, uid) {
    const item = grid.items.find(i => i.uid === uid);
    if (!item) return false;
    const nextRot = !item.rot;
    if (!canPlace(grid, item.id, item.x, item.y, nextRot, uid)) return false;
    markCells(grid, item, null);
    item.rot = nextRot;
    markCells(grid, item, item.uid);
    return true;
  }

  function moveItem(grid, uid, x, y) {
    const item = grid.items.find(i => i.uid === uid);
    if (!item) return false;
    if (!canPlace(grid, item.id, x, y, item.rot, uid)) return false;
    markCells(grid, item, null);
    item.x = x;
    item.y = y;
    markCells(grid, item, item.uid);
    return true;
  }

  function transferAt(state, fromGrid, toGrid, uid, x, y) {
    const item = fromGrid.items.find(i => i.uid === uid);
    if (!item) return false;
    if (fromGrid === toGrid) return moveItem(fromGrid, uid, x, y);
    if (canPlace(toGrid, item.id, x, y, item.rot, null)) {
      const added = place(state, toGrid, item.id, x, y, item.rot);
      if (!added) return false;
      removeByUid(fromGrid, uid);
      added.cond = item.cond;
      added.frozen = item.frozen;
      added.spoiled = item.spoiled;
      return true;
    }
    return transfer(state, fromGrid, toGrid, uid);
  }

  function transfer(state, fromGrid, toGrid, uid) {
    const item = fromGrid.items.find(i => i.uid === uid);
    if (!item) return false;
    const def = getDef(item.id);
    if (!def) return false;
    const added = addToAny(state, toGrid, item.id);
    if (!added) return false;
    removeByUid(fromGrid, uid);
    added.cond = item.cond;
    added.frozen = item.frozen;
    added.spoiled = item.spoiled;
    return true;
  }

  function autoPack(state, grid) {
    const backupItems = grid.items.map(i => ({ ...i }));
    const backupCells = grid.cells.map(row => row.slice());
    const snapshot = grid.items.map(i => ({ id: i.id, cond: i.cond, frozen: i.frozen, spoiled: i.spoiled }));
    // 大件优先排序
    snapshot.sort((a, b) => {
      const da = getDef(a.id), db = getDef(b.id);
      return ((db ? db.w * db.h : 1) - (da ? da.w * da.h : 1));
    });
    grid.items = [];
    grid.cells = Array.from({ length: grid.rows }, () => Array(grid.cols).fill(null));
    let overflow = 0;
    for (const sItem of snapshot) {
      const placed = addToAny(state, grid, sItem.id);
      if (placed) {
        placed.cond = sItem.cond;
        placed.frozen = sItem.frozen;
        placed.spoiled = sItem.spoiled;
      } else {
        overflow++;
      }
    }
    if (overflow > 0) {
      grid.items = backupItems;
      grid.cells = backupCells;
      return { packed: backupItems.length, overflow, reverted: true };
    }
    return { packed: snapshot.length, overflow: 0 };
  }

  function hasAbility(state, id) {
    return !!(state && Array.isArray(state.abilities) && state.abilities.some(a => a && a.id === id));
  }

  function expandRows(grid, targetRows) {
    if (!grid || !Array.isArray(grid.cells)) return false;
    const rows = Math.max(grid.rows, targetRows);
    if (rows <= grid.rows) return false;
    while (grid.cells.length < rows) {
      grid.cells.push(Array(grid.cols).fill(null));
    }
    grid.rows = rows;
    return true;
  }

  function syncAbilityBag(state) {
    if (!state || !state.bag) return false;
    // 无限空间：大储仓（主包从 6x5 扩 +3 行至 6x8）；时停空间保持精致小静库（6x5）
    if (hasAbility(state, 'batch_store')) {
      return expandRows(state.bag, 8);
    }
    return false;
  }

  function getWeight(grid, state) {
    if (!grid || !Array.isArray(grid.items)) return 0;
    const raw = grid.items.reduce((sum, i) => {
      const def = getDef(i.id);
      return sum + (def ? def.weight : 0);
    }, 0);
    const mult = hasAbility(state, 'batch_store') ? 0.5 : 1.0;
    return raw * mult;
  }

  function hasHeaterNeighbor(grid, item) {
    const d = dims(item);
    const seen = new Set();
    for (let y = Math.max(0, item.y - 1); y <= Math.min(grid.rows - 1, item.y + d.h); y++) {
      for (let x = Math.max(0, item.x - 1); x <= Math.min(grid.cols - 1, item.x + d.w); x++) {
        const uid = grid.cells[y][x];
        if (uid && uid !== item.uid && !seen.has(uid)) {
          seen.add(uid);
          const n = grid.items.find(i => i.uid === uid);
          const nd = n && getDef(n.id);
          if (nd && (nd.tags.includes('warm') || nd.tags.includes('heater'))) return true;
        }
      }
    }
    return false;
  }

  // 每天结算邻格热传导与温区标签
  function tickThermal(state, grid, ambientTemp) {
    const hasStasis = state.abilities.some(a => a.id === 'stasis_space');
    let frozenCount = 0;
    let savedByWarm = 0;
    if (hasStasis) return { frozenCount: 0, savedByWarm: 0, stasis: true };

    for (const item of grid.items) {
      const def = getDef(item.id);
      if (!def) continue;
      if (def.tags.includes('freeze_bad')) {
        const warmed = hasHeaterNeighbor(grid, item);
        if (ambientTemp < 0 && !warmed) {
          item.frozen = true;
          item.cond = Math.max(20, item.cond - 10);
          frozenCount++;
        } else if (warmed && ambientTemp < 0) {
          item.frozen = false;
          savedByWarm++;
        }
      }
    }
    return { frozenCount, savedByWarm, stasis: false };
  }

  function getThermalMap(grid) {
    const warmedUids = new Set();
    const coldRiskUids = new Set();
    for (const it of grid.items) {
      const def = getDef(it.id);
      if (!def || !def.tags.includes('freeze_bad')) continue;
      if (hasHeaterNeighbor(grid, it)) warmedUids.add(it.uid);
      else coldRiskUids.add(it.uid);
    }
    return { warmedUids, coldRiskUids };
  }

  // 智能保温整理：热源优先居中靠前，怕冻物资紧邻热源排放
  function smartPackWarm(state, grid) {
    const backupItems = grid.items.map(i => ({ ...i }));
    const backupCells = grid.cells.map(row => row.slice());
    const snapshot = grid.items.map(i => ({ id: i.id, cond: i.cond, frozen: i.frozen, spoiled: i.spoiled }));
    const rank = id => {
      const d = getDef(id);
      if (!d) return 3;
      if (d.tags.includes('warm') || d.tags.includes('heater')) return 0;
      if (d.tags.includes('freeze_bad')) return 1;
      return 2;
    };
    snapshot.sort((a, b) => {
      const ra = rank(a.id), rb = rank(b.id);
      if (ra !== rb) return ra - rb;
      const da = getDef(a.id), db = getDef(b.id);
      return (db.w * db.h) - (da.w * da.h);
    });
    grid.items = [];
    grid.cells = Array.from({ length: grid.rows }, () => Array(grid.cols).fill(null));
    let overflow = 0;
    for (const sItem of snapshot) {
      const placed = addToAny(state, grid, sItem.id);
      if (placed) {
        placed.cond = sItem.cond;
        placed.frozen = sItem.frozen;
        placed.spoiled = sItem.spoiled;
      } else {
        overflow++;
      }
    }
    if (overflow > 0) {
      grid.items = backupItems;
      grid.cells = backupCells;
      const tmBack = getThermalMap(grid);
      return { packed: backupItems.length, overflow, reverted: true, warmed: tmBack.warmedUids.size, coldRisk: tmBack.coldRiskUids.size };
    }
    const tm = getThermalMap(grid);
    return { packed: snapshot.length, overflow: 0, warmed: tm.warmedUids.size, coldRisk: tm.coldRiskUids.size };
  }

  HC3.Grid = {
    getDef, dims, canPlace, place, addToAny, addSmart, removeByUid,
    findByDefId, countItem, consumeItem, rotateItem, moveItem, transferAt, transfer,
    autoPack, smartPackWarm, getThermalMap, getWeight, hasHeaterNeighbor, tickThermal,
    expandRows, syncAbilityBag
  };
})(window);
