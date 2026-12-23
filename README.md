# 寒潮末日模拟器 v31.0（848 剧情 + 18 张场景/成因/结局 CG 全美术包）

纯静态、零构建依赖的极寒末日生存视觉小说游戏，解压后直接打开 `index.html` 或托管至 **GitHub Pages** 即可游玩。

## 全套美术资产（零 UI 纯净原画）

- **6 张日常与抽屉场景背景**：`bg_shelter.jpg`、`bg_prep.jpg`、`bg_outdoor.jpg`、`bg_market.jpg`、`bg_aurora.jpg`、`bg_workshop.jpg`
- **6 张重大末日成因专章 CG**（按 `ev.causeId` 自动切换）：`cg_weather_weapon.jpg`、`cg_meteor.jpg`、`cg_amoc_stop.jpg`、`cg_super_volcano.jpg`、`cg_deep_space.jpg`、`cg_solar_dim.jpg`
- **6 张结局专属终章 CG**（结算时按 `S.ending.id` 自动切换）：`end_cozy_god.jpg`、`end_truth_master.jpg`、`end_anomaly_ascend.jpg`、`end_san_break.jpg`、`end_warlord.jpg`、`end_freeze_fail.jpg`
- **2 张人物立绘**：`char_radio_uncle.jpg`（电台老李）、`char_scout_girl.jpg`（雪夜侦察员）
- **8 格物资手绘图标**：`assets/ui_items_sheet.jpg` + 已切片的 `assets/icons/*.png`

## 核心规模

- **848 条可玩剧情事件**（36 个 JS 模块，均匀覆盖筹备、初寒、崩解、深寒、极寒五阶段）
- **A+B 混搭视觉小说界面**：暖屋全屏舞台 + 左上精简图标 HUD + 底部毛玻璃对话框 + 右侧 5 图标竖向侧边栏与滑出抽屉
- **六大结局与跨周目图鉴**（进度自动保存至浏览器 `localStorage`）

## 本地自动化实证审计

```bash
node tools/sim_test.js
```
