# 寒潮末日模拟器 v28.5（818 剧情 + 6 成因 CG + 视觉小说全美术包）

纯静态、零构建依赖的极寒末日生存视觉小说游戏，解压后直接打开 `index.html` 或托管至 **GitHub Pages** 即可游玩。

## 全套美术资产（零 UI 纯净原画）

- **6 张日常与抽屉场景背景**：`bg_shelter.jpg`、`bg_prep.jpg`、`bg_outdoor.jpg`、`bg_market.jpg`、`bg_aurora.jpg`、`bg_workshop.jpg`
- **6 张重大末日成因专章 CG**（按 `ev.causeId` 与终局成因自动切换）：
  - `assets/cg_weather_weapon.jpg`（气象武器云涡）
  - `assets/cg_meteor.jpg`（陨石撞击尘柱）
  - `assets/cg_amoc_stop.jpg`（洋流停滞冰海）
  - `assets/cg_super_volcano.jpg`（超级火山灰穹）
  - `assets/cg_deep_space.jpg`（深空寒潮星幕）
  - `assets/cg_solar_dim.jpg`（太阳黯淡赤晕）
- **2 张人物立绘**：`char_radio_uncle.jpg`（电台老李）、`char_scout_girl.jpg`（雪夜侦察员）
- **8 格物资手绘图标**：`assets/ui_items_sheet.jpg` + 已切片的 `assets/icons/*.png`

## 核心规模

- **818 条可玩剧情事件**（35 个 JS 模块，均匀覆盖筹备、初寒、崩解、深寒、极寒五阶段）
- **A+B 混搭视觉小说界面**：暖屋全屏舞台 + 左上精简图标 HUD + 底部毛玻璃对话框 + 右侧 5 图标竖向侧边栏与滑出抽屉
- **六大结局与跨周目图鉴**（进度自动保存至浏览器 `localStorage`）

## 本地自动化实证审计

```bash
node tools/sim_test.js
```
