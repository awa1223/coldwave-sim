// 《寒潮末日模拟器 v3.0》具象物资库、老字号大宗热食单与制作配方
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // category: food | luxury | med | tool | energy | gold | anomaly | pet
  // tags: freeze_bad(怕冻) | fridge(需冷藏) | warm(发热邻格) | fragile(易碎) | wet_bad(怕湿) | loud(高噪音) | thirst(吃了口渴) | heater(永久恒温)
  const ITEMS = {
    // 主食与基础饮食
    biscuit: { id: 'biscuit', name: '压缩饼干', w: 1, h: 1, weight: 0.25, value: 35, cat: 'food', icon: '🍪', tags: ['thirst'], food: 24, water: -10, san: -3, desc: '顶饿耐放，干噎口渴，最适合填背包边角缝隙。' },
    pork_can: { id: 'pork_can', name: '红烧肉罐头', w: 1, h: 1, weight: 0.45, value: 85, cat: 'food', icon: '🥫', tags: [], food: 38, water: 2, san: 4, temp: 0.3, desc: '末日硬通货，加热后油脂香气拉满。' },
    veg_pack: { id: 'veg_pack', name: '冻干蔬菜包', w: 1, h: 1, weight: 0.1, value: 45, cat: 'food', icon: '🥬', tags: ['wet_bad'], food: 12, san: 3, desc: '极轻怕湿，配肉罐头或火锅能触发营养均衡。' },
    self_heat: { id: 'self_heat', name: '自热米饭', w: 1, h: 2, weight: 0.55, value: 110, cat: 'food', icon: '🍱', tags: ['loud'], food: 48, water: -4, san: 8, temp: 1.4, desc: '自带热源，但撕开冒白汽且声音大。' },
    water_jug: { id: 'water_jug', name: '半冻桶装水', w: 2, h: 2, weight: 4.5, value: 90, cat: 'food', icon: '💧', tags: ['freeze_bad'], water: 80, desc: '极重极占格，带回家够喝好几天。' },
    bottled_water: { id: 'bottled_water', name: '矿泉水', w: 1, h: 1, weight: 0.55, value: 25, cat: 'food', icon: '🥤', tags: [], water: 30, desc: '轻便保底饮水。' },

    // 享受级食材与热饮
    cocoa: { id: 'cocoa', name: '速溶热可可', w: 1, h: 1, weight: 0.15, value: 75, cat: 'luxury', icon: '☕', tags: ['wet_bad'], water: 12, san: 18, hygge: 18, temp: 0.9, desc: '极寒夜晚最廉价的心理按摩剂。' },
    wagyu: { id: 'wagyu', name: '真空雪花和牛', w: 2, h: 1, weight: 0.6, value: 260, cat: 'luxury', icon: '🥩', tags: ['fridge', 'freeze_bad'], food: 55, san: 28, hygge: 32, temp: 1.2, desc: '双头温区炸弹，太热腐败太冷冻柴，煎完幸福感炸裂。' },
    hotpot_base: { id: 'hotpot_base', name: '牛油火锅底料', w: 1, h: 1, weight: 0.5, value: 150, cat: 'luxury', icon: '🍲', tags: [], food: 18, san: 22, hygge: 35, temp: 1.8, desc: '寒潮精神核弹，下锅直接把全屋变成天堂。' },
    red_wine: { id: 'red_wine', name: '干红葡萄酒', w: 1, h: 3, weight: 1.3, value: 320, cat: 'luxury', icon: '🍷', tags: ['fragile', 'freeze_bad'], san: 26, hygge: 30, temp: -0.2, desc: '易碎怕冻，微醺回 SAN，也能在黑市换重货。' },
    cigarette: { id: 'cigarette', name: '硬盒香烟', w: 1, h: 1, weight: 0.08, value: 180, cat: 'luxury', icon: '🚬', tags: ['wet_bad'], san: 16, hygge: 12, desc: '极寒中后期堪比黄金的社交与黑市硬通货。' },

    // 大宗现做热食（静止空间保鲜巅峰）
    hot_braised_rice: { id: 'hot_braised_rice', name: '现焖红烧肉盖饭', w: 1, h: 1, weight: 0.5, value: 190, cat: 'luxury', icon: '🍚', tags: ['warm'], food: 70, water: 8, san: 32, hygge: 34, temp: 2.0, desc: '刚出锅冒热气，静止空间掏出来直接梦回盛夏。' },
    hot_lamb_pot: { id: 'hot_lamb_pot', name: '现熬炭火羊蝎子', w: 2, h: 1, weight: 1.1, value: 380, cat: 'luxury', icon: '🥘', tags: ['warm'], food: 85, water: 15, san: 42, hygge: 48, temp: 2.8, desc: '红油翻滚骨髓满溢，发业主群能直接把恶邻破防到炸锅。' },
    hot_milktea: { id: 'hot_milktea', name: '热黑糖珍珠奶茶', w: 1, h: 1, weight: 0.45, value: 160, cat: 'luxury', icon: '🧋', tags: ['warm'], water: 32, san: 34, hygge: 36, temp: 1.2, desc: '珍珠软糯温热，清零压抑抑郁，捧在手里像小暖炉。' },
    hot_roast_duck: { id: 'hot_roast_duck', name: '果木脆皮烤鸭', w: 2, h: 1, weight: 1.2, value: 420, cat: 'luxury', icon: '🦆', tags: ['warm'], food: 88, san: 40, hygge: 46, temp: 1.8, desc: '鸭皮酥脆到切片发响，肉香能让半栋楼失眠。' },

    // 御寒与医疗
    heat_pad: { id: 'heat_pad', name: '自发热暖宝宝', w: 1, h: 1, weight: 0.08, value: 45, cat: 'med', icon: '🔥', tags: ['warm'], temp: 1.2, wet: -18, desc: '贴在邻格能防止电池、红酒、疫苗冻坏。' },
    jacket: { id: 'jacket', name: '三合一冲锋衣', w: 2, h: 2, weight: 1.2, value: 280, cat: 'med', icon: '🧥', tags: [], desc: '核心防风保暖装备，潮湿时保暖效率暴跌。' },
    ibuprofen: { id: 'ibuprofen', name: '退烧药', w: 1, h: 1, weight: 0.05, value: 110, cat: 'med', icon: '💊', tags: [], hp: 10, desc: '压制失温引发的发烧与模糊视效。' },
    antibiotic: { id: 'antibiotic', name: '广谱抗生素', w: 1, h: 1, weight: 0.08, value: 260, cat: 'med', icon: '💉', tags: ['freeze_bad'], hp: 28, desc: '深层感染唯一救命药，极寒黑市硬通货。' },
    suture_kit: { id: 'suture_kit', name: '战地缝合包', w: 1, h: 2, weight: 0.35, value: 180, cat: 'med', icon: '🩹', tags: [], hp: 35, desc: '硬核止血包扎，外勤硬刚暴徒的底气。' },
    frost_cream: { id: 'frost_cream', name: '羊毛脂冻伤膏', w: 1, h: 1, weight: 0.12, value: 95, cat: 'med', icon: '🧴', tags: [], temp: 0.6, hp: 8, desc: '缓解指尖失温与浅度冻伤。' },

    // 工具与武器
    crowbar: { id: 'crowbar', name: '重型撬棍', w: 1, h: 3, weight: 2.1, value: 140, cat: 'tool', icon: '🔧', tags: ['loud'], desc: '开荒神器，可强撬冰封门锁与防卫近战，噪音明显。' },
    crank_light: { id: 'crank_light', name: '手摇手电', w: 1, h: 1, weight: 0.3, value: 85, cat: 'tool', icon: '🔦', tags: ['loud'], desc: '零电池保底光源，黑暗废墟里降低遇伏率。' },
    bolt_cutter: { id: 'bolt_cutter', name: '断线液压剪', w: 2, h: 2, weight: 3.4, value: 300, cat: 'tool', icon: '✂️', tags: [], desc: '死沉但能剪开锁链解锁无声捷径。' },
    bow: { id: 'bow', name: '复合猎弓', w: 1, h: 4, weight: 1.9, value: 420, cat: 'tool', icon: '🏹', tags: [], desc: '极低噪音远程利器，长条形超级挑背包。' },
    flare: { id: 'flare', name: '求生信号弹', w: 1, h: 1, weight: 0.18, value: 120, cat: 'tool', icon: '🧨', tags: ['loud'], desc: '驱散黑影或触发信号弹强撤，噪音拉满。' },
    smoke_bomb: { id: 'smoke_bomb', name: '烟雾脱身弹', w: 1, h: 1, weight: 0.22, value: 130, cat: 'tool', icon: '💨', tags: [], desc: '战术遭遇战 100% 强制脱离保命神器。' },
    keycard: { id: 'keycard', name: '加密门禁卡', w: 1, h: 1, weight: 0.03, value: 240, cat: 'tool', icon: '💳', tags: [], desc: '静音刷开核心禁区电子锁，建议塞进保险箱。' },

    // 基建与能源
    diesel_can: { id: 'diesel_can', name: '红色柴油桶', w: 2, h: 2, weight: 9.5, value: 280, cat: 'energy', icon: '⛽', tags: ['fragile'], fuel: 4, desc: '发电机续命血管，搬回家那一刻安心感爆棚。' },
    coal_bag: { id: 'coal_bag', name: '无烟煤袋', w: 2, h: 1, weight: 4.0, value: 120, cat: 'energy', icon: '🪨', tags: ['wet_bad'], fuel: 3, desc: '基础供暖燃料，室内燃烧注意防一氧化碳。' },
    copper_coil: { id: 'copper_coil', name: '漆包铜线圈', w: 1, h: 1, weight: 0.7, value: 130, cat: 'energy', icon: '🧲', tags: [], desc: '改造发电机与防卫机关的卡脖子零件。' },
    pcb_board: { id: 'pcb_board', name: '精密电路板', w: 1, h: 1, weight: 0.15, value: 220, cat: 'energy', icon: '🟩', tags: ['wet_bad', 'fragile'], desc: '修电台与升级安防中枢的核心元件。' },
    battery: { id: 'battery', name: '12V 铅酸电瓶', w: 2, h: 2, weight: 8.2, value: 340, cat: 'energy', icon: '🔋', tags: ['freeze_bad'], power: 25, desc: '重度怕冻，必须先在常温区捂暖再充电。' },
    steel_plate: { id: 'steel_plate', name: '冷轧钢板', w: 2, h: 3, weight: 6.8, value: 260, cat: 'energy', icon: '🛡️', tags: [], desc: '巨型硬片，升级全钢板墙与防爆门核心。' },
    old_microwave: { id: 'old_microwave', name: '报废微波炉', w: 2, h: 2, weight: 7.5, value: 160, cat: 'energy', icon: '📦', tags: [], desc: '回家拆解台开盲盒，保底铜线圈，赌精密电路板。' },

    // 大金与微奇异物
    black_box: { id: 'black_box', name: '气象站黑匣子', w: 2, h: 2, weight: 4.2, value: 980, cat: 'gold', icon: '⬛', tags: ['loud'], clue: 35, desc: '剧情与财富双巅峰，背上它心跳直接快 20 拍。' },
    vaccine_box: { id: 'vaccine_box', name: '密封冷链疫苗箱', w: 2, h: 2, weight: 3.1, value: 1200, cat: 'gold', icon: '🧰', tags: ['fridge', 'freeze_bad'], desc: '严苛温窗大金，塞进保险箱或贴暖宝宝护送。' },
    warm_tube: { id: 'warm_tube', name: '异常恒温玻璃管', w: 1, h: 2, weight: 0.4, value: 1400, cat: 'anomaly', icon: '🧪', tags: ['fragile', 'warm', 'heater'], desc: '微奇异神器：无视零下六十度恒定 37℃，永久暖热十字邻格。' },
    amber_fossil: { id: 'amber_fossil', name: '冻土琥珀标本', w: 1, h: 1, weight: 0.35, value: 680, cat: 'gold', icon: '🔶', tags: [], san: 10, desc: '极高交易价值，放安全屋陈列架每日自动回 SAN。' },
    anomaly_core: { id: 'anomaly_core', name: '微光畸变髓核', w: 1, h: 1, weight: 0.25, value: 900, cat: 'anomaly', icon: '💎', tags: [], desc: '异能饕餮轴突破与宠物觉醒的关键奇异物，吞噬伴随排异风险。' },
    clue_fragment: { id: 'clue_fragment', name: '异常档案残片', w: 1, h: 1, weight: 0.05, value: 180, cat: 'gold', icon: '📄', tags: ['wet_bad'], clue: 15, desc: '记录本局寒潮真相的关键线索碎片。' },
    radio_mil: { id: 'radio_mil', name: '军用加密手台', w: 1, h: 2, weight: 0.95, value: 780, cat: 'gold', icon: '📻', tags: ['wet_bad'], desc: '解锁高可信度情报交叉验证与异常频段。' }
  };

  // 老字号大宗现做热食定制单（筹备期专属爽点）
  const BULK_ORDERS = [
    { id: 'ord_braised', name: '红烧肉盖饭 ×10', itemId: 'hot_braised_rice', qty: 4, cost: 3200, heat: 6, coverCost: 400, coverText: '公司年底加班餐', desc: '琥珀酱汁挂满五花肉，米饭粒粒分明滚烫不坨。' },
    { id: 'ord_lamb', name: '炭火羊蝎子 ×6 锅', itemId: 'hot_lamb_pot', qty: 3, cost: 4800, heat: 8, coverCost: 600, coverText: '全厂冬至团建', desc: '铜锅红油翻滚骨髓满溢，末日掏出来能让全楼崩溃。' },
    { id: 'ord_milktea', name: '热黑糖珍珠奶茶 ×12 杯', itemId: 'hot_milktea', qty: 4, cost: 2400, heat: 4, coverCost: 300, coverText: '剧组杀青慰问饮品', desc: '珍珠软糯温热不硬芯，清零一切寒潮压抑。' },
    { id: 'ord_duck', name: '果木脆皮烤鸭 ×6 只', itemId: 'hot_roast_duck', qty: 3, cost: 5200, heat: 9, coverCost: 650, coverText: '婚礼答谢冷链代送', desc: '鸭皮酥脆到切片发响，肉香飘三层楼。' },
    { id: 'ord_wagyu', name: '冷鲜和牛礼盒 ×5 份', itemId: 'wagyu', qty: 3, cost: 6500, heat: 7, coverCost: 500, coverText: '私房菜馆备货', desc: '大理石雪花纹顶级和牛，搭配火锅底料就是天堂。' },
    { id: 'ord_hotpot', name: '牛油火锅底料 ×10 块', itemId: 'hotpot_base', qty: 5, cost: 1800, heat: 3, coverCost: 200, coverText: '火锅爱好者拼单', desc: '零下六十度的灵魂核弹，越冷越香。' }
  ];

  // 工作台配方（拆解 / 烹饪 / 合成）
  const RECIPES = [
    { id: 'salvage_mw', name: '拆解报废微波炉', kind: 'salvage', need: { old_microwave: 1 }, out: { copper_coil: 1 }, bonus: { id: 'pcb_board', chance: 0.35 }, fuelGain: 1, noise: 18, desc: '保底 1 个铜线圈 + 1 份引火废料，35% 概率开出精密电路板。' },
    { id: 'cook_stew', name: '红烧肉炖冻干菜', kind: 'cook', need: { pork_can: 1, veg_pack: 1 }, waterCost: 1, powerCost: 2, food: 78, san: 24, hygge: 28, temp: 2.2, desc: '把糊弄餐升级成热乎正餐，附带暖身回血。' },
    { id: 'cook_hotpot', name: '极寒雪夜和牛火锅', kind: 'cook', need: { wagyu: 1, hotpot_base: 1 }, waterCost: 2, powerCost: 4, food: 100, san: 48, hygge: 62, temp: 3.5, anchor: true, desc: '触发幸福记忆锚点！极寒夜爽度最高 2.6 倍暴击。' },
    { id: 'cook_cocoa', name: '冲泡滚烫热可可', kind: 'cook', need: { cocoa: 1 }, waterCost: 1, powerCost: 1, san: 22, hygge: 20, temp: 1.3, desc: '简单快捷的深夜精神按摩剂。' },
    { id: 'craft_smoke', name: '自制烟雾脱身弹', kind: 'craft', need: { coal_bag: 1 }, out: { smoke_bomb: 1 }, desc: '用炭粉与纸筒搓出保命逃跑弹。' },
    { id: 'craft_heat', name: '简易暖贴包', kind: 'craft', need: { copper_coil: 1 }, out: { heat_pad: 2 }, desc: '利用电阻丝与盐袋做 2 片临时暖贴。' },
    { id: 'melt_snow', name: '熔雪烧开纯净水', kind: 'water', need: {}, fuelCost: 1, waterGain: 3, tempGain: 1.0, desc: '室外铲雪入锅煮沸杀菌，顺便烤暖厨房。' },
    { id: 'charge_bat', name: '给蓄电池慢充', kind: 'power', require: { battery: 1 }, need: {}, fuelCost: 1, powerGain: 22, desc: '先确认电池已捂暖，转化柴油为稳定储能。' }
  ];

  // 筹备期常规零售与黑市清单
  const SHOP_STOCK = [
    { id: 'pork_can', price: 65, tag: '刚需' },
    { id: 'biscuit', price: 28, tag: '填缝' },
    { id: 'veg_pack', price: 32, tag: '做菜' },
    { id: 'water_jug', price: 60, tag: '饮水' },
    { id: 'cocoa', price: 55, tag: '回SAN' },
    { id: 'hotpot_base', price: 110, tag: '核弹' },
    { id: 'red_wine', price: 280, tag: '享受' },
    { id: 'cigarette', price: 150, tag: '硬通货' },
    { id: 'heat_pad', price: 38, tag: '温控' },
    { id: 'jacket', price: 240, tag: '防寒' },
    { id: 'ibuprofen', price: 90, tag: '医疗' },
    { id: 'antibiotic', price: 220, tag: '救命' },
    { id: 'suture_kit', price: 150, tag: '医疗' },
    { id: 'crowbar', price: 120, tag: '工具' },
    { id: 'crank_light', price: 70, tag: '光源' },
    { id: 'bolt_cutter', price: 280, tag: '捷径' },
    { id: 'flare', price: 100, tag: '强撤' },
    { id: 'smoke_bomb', price: 110, tag: '保命' },
    { id: 'diesel_can', price: 220, tag: '能源' },
    { id: 'coal_bag', price: 95, tag: '燃料' },
    { id: 'battery', price: 280, tag: '储能' },
    { id: 'steel_plate', price: 230, tag: '基建' }
  ];

  HC3.ITEMS = ITEMS;
  HC3.BULK_ORDERS = BULK_ORDERS;
  HC3.RECIPES = RECIPES;
  HC3.SHOP_STOCK = SHOP_STOCK;
})(typeof window !== 'undefined' ? window : globalThis);
