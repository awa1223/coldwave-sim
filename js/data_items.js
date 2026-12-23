// 《寒潮末日模拟器 v3.0》具象物资库、老字号大宗热食单与制作配方
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // category: food | luxury | med | tool | energy | gold | anomaly | pet
  // tags: freeze_bad(怕冻) | fridge(需冷藏) | warm(发热邻格) | fragile(易碎) | wet_bad(怕湿) | loud(高噪音) | thirst(吃了口渴) | heater(永久恒温)
  const ITEMS = {
    // 主食与基础饮食
    biscuit: { id: 'biscuit', name: '压缩饼干', w: 1, h: 1, weight: 0.25, value: 35, cat: 'food', icon: '🍪', tags: ['thirst'], food: 24, water: -10, san: -3, desc: '顶饿耐放，干噎口渴，最适合填背包边角缝隙。' },
    pork_can: { id: 'pork_can', name: '红烧肉罐头', w: 1, h: 1, weight: 0.45, value: 85, cat: 'food', icon: '🍲', tags: [], food: 38, water: 2, san: 4, temp: 0.3, desc: '末日硬通货，加热后油脂香气拉满。' },
    veg_pack: { id: 'veg_pack', name: '冻干蔬菜包', w: 1, h: 1, weight: 0.1, value: 45, cat: 'food', icon: '🥬', tags: ['wet_bad'], food: 12, san: 3, desc: '极轻怕湿，配肉罐头或火锅能触发营养均衡。' },
    self_heat: { id: 'self_heat', name: '自热米饭', w: 1, h: 2, weight: 0.55, value: 110, cat: 'food', icon: '🍱', tags: ['loud'], food: 48, water: -4, san: 8, temp: 1.4, desc: '自带热源，但撕开冒白汽且声音大。' },
    water_jug: { id: 'water_jug', name: '半冻桶装水', spec: '5L/桶', w: 2, h: 2, weight: 5.0, value: 90, cat: 'food', icon: '💧', tags: ['freeze_bad'], water: 80, desc: '占格又沉手，带回家够喝好几天。' },
    bottled_water: { id: 'bottled_water', name: '矿泉水', w: 1, h: 1, weight: 0.55, value: 25, cat: 'food', icon: '☕', tags: [], water: 30, desc: '轻便保底饮水。' },

    // 享受级食材与热饮
    cocoa: { id: 'cocoa', name: '速溶热可可', w: 1, h: 1, weight: 0.15, value: 75, cat: 'luxury', icon: '☕', tags: ['wet_bad'], water: 12, san: 18, hygge: 18, temp: 0.9, desc: '极寒夜晚最廉价的心理按摩剂。' },
    wagyu: { id: 'wagyu', name: '真空雪花和牛', w: 2, h: 1, weight: 0.6, value: 260, cat: 'luxury', icon: '🥩', tags: ['fridge', 'freeze_bad'], food: 55, san: 28, hygge: 32, temp: 1.2, desc: '双头温区炸弹，太热腐败太冷冻柴，煎完幸福感炸裂。' },
    hotpot_base: { id: 'hotpot_base', name: '牛油火锅底料', w: 1, h: 1, weight: 0.5, value: 150, cat: 'luxury', icon: '🍲', tags: [], food: 18, san: 22, hygge: 35, temp: 1.8, desc: '寒潮精神核弹，下锅直接把全屋变成天堂。' },
    red_wine: { id: 'red_wine', name: '干红葡萄酒', w: 1, h: 3, weight: 1.3, value: 320, cat: 'luxury', icon: '🍷', tags: ['fragile', 'freeze_bad'], san: 26, hygge: 30, temp: -0.2, desc: '易碎怕冻，微醺回 SAN，也能在黑市换重货。' },
    cigarette: { id: 'cigarette', name: '硬盒香烟', spec: '1盒/20支', w: 1, h: 1, weight: 0.03, value: 180, cat: 'luxury', icon: '🚬', tags: ['wet_bad'], san: 16, hygge: 12, desc: '极寒中后期堪比黄金的社交与黑市硬通货。' },

    // 大宗现做热食（静止空间保鲜巅峰）
    hot_braised_rice: { id: 'hot_braised_rice', name: '现焖红烧肉盖饭', w: 1, h: 1, weight: 0.5, value: 190, cat: 'luxury', icon: '🍚', tags: ['warm'], food: 70, water: 8, san: 32, hygge: 34, temp: 2.0, desc: '刚出锅冒热气，静止空间掏出来直接梦回盛夏。' },
    hot_lamb_pot: { id: 'hot_lamb_pot', name: '现熬炭火羊蝎子', w: 2, h: 1, weight: 1.1, value: 380, cat: 'luxury', icon: '🥘', tags: ['warm'], food: 85, water: 15, san: 42, hygge: 48, temp: 2.8, desc: '红油翻滚骨髓满溢，发业主群能直接把恶邻破防到炸锅。' },
    hot_milktea: { id: 'hot_milktea', name: '热黑糖珍珠奶茶', w: 1, h: 1, weight: 0.45, value: 160, cat: 'luxury', icon: '🍵', tags: ['warm'], water: 32, san: 34, hygge: 36, temp: 1.2, desc: '珍珠软糯温热，清零压抑抑郁，捧在手里像小暖炉。' },
    hot_roast_duck: { id: 'hot_roast_duck', name: '果木脆皮烤鸭', w: 2, h: 1, weight: 1.2, value: 420, cat: 'luxury', icon: '🦆', tags: ['warm'], food: 88, san: 40, hygge: 46, temp: 1.8, desc: '鸭皮酥脆到切片发响，肉香能让半栋楼失眠。' },

    // 御寒与医疗
    heat_pad: { id: 'heat_pad', name: '自发热暖宝宝', equipSlot: 'inner', equipStats: { warmth: 4 }, w: 1, h: 1, weight: 0.08, value: 45, cat: 'med', icon: '🔥', tags: ['warm'], temp: 1.2, wet: -18, desc: '贴在邻格能防止电池、红酒、疫苗冻坏。' },
    jacket: { id: 'jacket', name: '三合一冲锋衣', equipSlot: 'coat', equipStats: { warmth: 8, carry: 1 }, w: 2, h: 2, weight: 1.2, value: 280, cat: 'med', icon: '👕', tags: [], desc: '核心防风保暖装备，潮湿时保暖效率暴跌。' },
    ibuprofen: { id: 'ibuprofen', name: '退烧药', w: 1, h: 1, weight: 0.05, value: 110, cat: 'med', icon: '💊', tags: [], hp: 10, desc: '压制失温引发的发烧与模糊视效。' },
    antibiotic: { id: 'antibiotic', name: '广谱抗生素', w: 1, h: 1, weight: 0.08, value: 260, cat: 'med', icon: '💉', tags: ['freeze_bad'], hp: 28, desc: '深层感染唯一救命药，极寒黑市硬通货。' },
    suture_kit: { id: 'suture_kit', name: '战地缝合包', w: 1, h: 2, weight: 0.35, value: 180, cat: 'med', icon: '✚', tags: [], hp: 35, desc: '硬核止血包扎，外勤硬刚暴徒的底气。' },
    frost_cream: { id: 'frost_cream', name: '羊毛脂冻伤膏', w: 1, h: 1, weight: 0.12, value: 95, cat: 'med', icon: '💧', tags: [], temp: 0.6, hp: 8, desc: '缓解指尖失温与浅度冻伤。' },

    // 囤货主食与调味（克制、耐放、寒潮前人们真的会搬回家的东西）
    rice_bag: { id: 'rice_bag', name: '东北大米', spec: '10kg/袋', uses: 8, w: 2, h: 2, weight: 10.0, value: 78, cat: 'food', icon: '🌾', tags: ['wet_bad'], food: 18, water: 2, temp: 0.4, desc: '密封袋装，常温可存半年。淘米下锅煮一锅，够顶一整天。整袋很压手。' },
    flour_bag: { id: 'flour_bag', name: '中筋面粉', spec: '5kg/袋', uses: 6, w: 2, h: 2, weight: 5.0, value: 42, cat: 'food', icon: '🥟', tags: ['wet_bad'], food: 14, water: 2, temp: 0.3, desc: '蒸馒头、摊饼都靠它，怕潮，开袋后得扎紧。和面烙一锅饼很顶饿。' },
    cooking_oil: { id: 'cooking_oil', name: '压榨菜籽油', spec: '1.8L/桶', uses: 10, w: 1, h: 2, weight: 1.8, value: 58, cat: 'food', icon: '🛢️', tags: ['wet_bad'], food: 6, san: 2, desc: '低温会发浑但不影响吃。炒菜、煎蛋都少不了，单喝一口也能顶点热量。' },
    salt_bag: { id: 'salt_bag', name: '加碘精制盐', spec: '1kg/袋', uses: 12, w: 1, h: 1, weight: 1.0, value: 12, cat: 'food', icon: '🍚', tags: [], food: 2, water: -3, desc: '几乎不会坏。腌菜、调味、化雪都派得上用场，别空口吃。' },
    dried_noodles: { id: 'dried_noodles', name: '干挂面', spec: '900g/扎', uses: 5, w: 1, h: 2, weight: 0.9, value: 22, cat: 'food', icon: '🍜', tags: ['wet_bad'], food: 16, water: 1, temp: 0.3, desc: '开水五分钟就能吃，存放期长，适合当最后的口粮。' },
    luncheon_meat: { id: 'luncheon_meat', name: '午餐肉罐头', spec: '200g/罐', w: 1, h: 1, weight: 0.25, value: 26, cat: 'food', icon: '🥩', tags: [], food: 28, san: 4, desc: '铁皮罐保质期三年，切片配挂面或下火锅都行。' },
    instant_noodles: { id: 'instant_noodles', name: '红烧牛肉面', spec: '5包/袋', w: 1, h: 2, weight: 0.55, value: 18, cat: 'food', icon: '🍜', tags: ['wet_bad'], food: 26, water: -6, temp: 1.0, desc: '占地方，但热水一冲就能吃，深夜很顶事，就是有点咸。' },
    milk_powder: { id: 'milk_powder', name: '全脂奶粉', spec: '800g/罐', w: 1, h: 2, weight: 0.95, value: 128, cat: 'food', icon: '🥛', tags: ['wet_bad'], food: 24, water: 8, temp: 0.6, san: 4, desc: '开罐后要防潮。冲一杯热奶能顶饿，也能补点热量。' },
    pickled_veg: { id: 'pickled_veg', name: '榨菜', spec: '500g/袋', w: 1, h: 1, weight: 0.5, value: 16, cat: 'food', icon: '🥬', tags: [], food: 10, water: -4, desc: '咸口的，耐放。配白粥、挂面或者埋头吃都行。' },
    baijiu: { id: 'baijiu', name: '52度白酒', spec: '500ml/瓶', w: 1, h: 1, weight: 0.95, value: 88, cat: 'luxury', icon: '🍶', tags: ['fragile'], san: 14, temp: 0.7, desc: '常温永远不怕冷。一口下肚暖身子，也能拿来消毒换东西。' },

    // 寒潮生活与医疗补充
    cold_medicine: { id: 'cold_medicine', name: '复方感冒冲剂', spec: '10包/盒', w: 1, h: 1, weight: 0.12, value: 25, cat: 'med', icon: '💊', tags: ['wet_bad'], hp: 6, desc: '换季感冒常备，着凉初期喝两包发发汗。' },
    gauze_roll: { id: 'gauze_roll', name: '弹力纱布卷', w: 1, h: 1, weight: 0.05, value: 18, cat: 'med', icon: '✚', tags: [], hp: 6, desc: '扭伤、擦伤的时候缠两圈，比创可贴实在。' },
    vitamin_c: { id: 'vitamin_c', name: '维生素C片', w: 1, h: 1, weight: 0.04, value: 20, cat: 'med', icon: '⚗', tags: [], hp: 4, san: 4, desc: '长期吃不上新鲜菜时，先靠它顶一阵子。' },
    wool_socks: { id: 'wool_socks', name: '加厚羊毛袜', spec: '3双/组', equipSlot: 'inner', equipStats: { warmth: 3 }, w: 1, h: 2, weight: 0.22, value: 38, cat: 'med', icon: '👞', tags: [], temp: 0.8, desc: '脚暖了，人才算真的暖。湿了要尽快换。' },
    hot_water_bottle: { id: 'hot_water_bottle', name: '橡胶热水袋', equipSlot: 'inner', equipStats: { warmth: 5 }, w: 1, h: 1, weight: 0.35, value: 28, cat: 'med', icon: '♨️', tags: ['warm'], temp: 0.9, desc: '灌满开水塞进被窝，睡觉前得先确认盖子拧紧。' },

    // 日用品（超市里的刚需货）
    toilet_paper: { id: 'toilet_paper', name: '卷纸', spec: '12卷/提', w: 2, h: 1, weight: 1.2, value: 36, cat: 'luxury', icon: '🧻', tags: ['wet_bad'], san: 4, desc: '蓬松占地方但很难补货，卫生用品总是最先被抢空的。' },
    lighter: { id: 'lighter', name: '防风打火机', spec: '可充气', uses: 10, w: 1, h: 1, weight: 0.03, value: 8, cat: 'tool', icon: '🔥', tags: [], desc: '点火、烧纸、引炉子都用得上。别靠近高温。' },
    candles: { id: 'candles', name: '白蜡烛', spec: '8根/盒', uses: 8, w: 1, h: 2, weight: 0.28, value: 18, cat: 'tool', icon: '🕯️', tags: ['warm'], temp: 0.3, desc: '停电后最稳的光源之一，无烟，一枚能烧好几个小时。' },
    battery_aa: { id: 'battery_aa', name: '五号碱性电池', spec: '4节/组', uses: 4, power: 8, w: 1, h: 1, weight: 0.1, value: 16, cat: 'energy', icon: '🔋', tags: ['freeze_bad'], desc: '遥控器、钟表、手电筒和测温仪的命根子。' },
    tarp: { id: 'tarp', name: '加厚篷布', spec: '3×4m', w: 2, h: 2, weight: 1.6, value: 48, cat: 'tool', icon: '⛺', tags: ['wet_bad'], desc: '遮风口、包门缝、铺地上挡潮气，怎么用都不嫌多。' },
    tape: { id: 'tape', name: '布基胶带', spec: '1卷', uses: 4, w: 1, h: 1, weight: 0.2, value: 22, cat: 'tool', icon: '✂', tags: [], desc: '封窗缝、缠断管、补破箱子，撕起来费劲但确实管用。' },
    foil_blanket: { id: 'foil_blanket', name: '铝箔急救保温毯', equipSlot: 'coat', equipStats: { warmth: 5 }, w: 1, h: 1, weight: 0.06, value: 30, cat: 'med', icon: '🥉', tags: [], temp: 0.7, desc: '折起来只有巴掌大，展开裹身能挡风蓄热，怕破。' },
    nylon_rope: { id: 'nylon_rope', name: '尼龙绳', spec: '10m', w: 1, h: 1, weight: 0.4, value: 26, cat: 'tool', icon: '🎁', tags: [], desc: '捆东西、晾衣服、拉警戒线，各种情况下都能应急。' },

    // 工具与武器
    crowbar: { id: 'crowbar', name: '重型撬棍', equipSlot: 'hand', equipStats: { atk: 14, stealth: -4 }, w: 1, h: 3, weight: 2.1, value: 140, cat: 'tool', icon: '🔧', tags: ['loud'], desc: '开荒神器，可强撬冰封门锁与防卫近战，噪音明显。' },
    crank_light: { id: 'crank_light', name: '手摇手电', equipSlot: 'light', equipStats: { light: 12, stealth: -2 }, w: 1, h: 1, weight: 0.3, value: 85, cat: 'tool', icon: '🔦', tags: ['loud'], desc: '零电池保底光源，黑暗废墟里降低遇伏率。' },
    bolt_cutter: { id: 'bolt_cutter', name: '断线液压剪', equipSlot: 'hand', equipStats: { atk: 8, stealth: -2 }, w: 2, h: 2, weight: 3.4, value: 300, cat: 'tool', icon: '✂️', tags: [], desc: '死沉但能剪开锁链解锁无声捷径。' },
    bow: { id: 'bow', name: '复合猎弓', equipSlot: 'hand', equipStats: { atk: 20, stealth: 6 }, w: 1, h: 4, weight: 1.9, value: 420, cat: 'tool', icon: '🏹', tags: [], desc: '极低噪音远程利器，长条形超级挑背包。' },
    flare: { id: 'flare', name: '求生信号弹', equipSlot: 'tactic', equipStats: { atk: 6, light: 10 }, w: 1, h: 1, weight: 0.18, value: 120, cat: 'tool', icon: '💥', tags: ['loud'], desc: '驱散黑影或触发信号弹强撤，噪音拉满。' },
    smoke_bomb: { id: 'smoke_bomb', name: '烟雾脱身弹', equipSlot: 'tactic', equipStats: { stealth: 14 }, w: 1, h: 1, weight: 0.22, value: 130, cat: 'tool', icon: '💨', tags: [], desc: '战术遭遇战 100% 强制脱离保命神器。' },
    keycard: { id: 'keycard', name: '加密门禁卡', equipSlot: 'tactic', equipStats: { stealth: 5 }, w: 1, h: 1, weight: 0.01, value: 240, cat: 'tool', icon: '💳', tags: [], desc: '静音刷开核心禁区电子锁，轻巧好带。' },

    // 基建与能源
    diesel_can: { id: 'diesel_can', name: '红色柴油桶', w: 2, h: 2, weight: 9.5, value: 280, cat: 'energy', icon: '⛽', tags: ['fragile'], fuel: 4, desc: '发电机续命血管，搬回家那一刻安心感爆棚。' },
    diesel_fuel: { id: 'diesel_fuel', name: '高标号柴油', spec: '5L/壶', uses: 2, w: 1, h: 2, weight: 4.4, value: 195, cat: 'energy', icon: '⛽', tags: ['fragile'], fuel: 2, desc: '专为储藏间便携柴油发电机加注，每次启动稳定输出电力与暖风。' },
    coal_bag: { id: 'coal_bag', name: '无烟煤袋', w: 2, h: 1, weight: 4.0, value: 120, cat: 'energy', icon: '🔥', tags: ['wet_bad'], fuel: 3, desc: '基础供暖燃料，室内燃烧注意防一氧化碳。' },
    copper_coil: { id: 'copper_coil', name: '漆包铜线圈', w: 1, h: 1, weight: 0.7, value: 130, cat: 'energy', icon: '⚡', tags: [], desc: '改造发电机与防卫机关的卡脖子零件。' },
    pcb_board: { id: 'pcb_board', name: '精密电路板', w: 1, h: 1, weight: 0.15, value: 220, cat: 'energy', icon: '🟩', tags: ['wet_bad', 'fragile'], desc: '修电台与升级安防中枢的核心元件。' },
    battery: { id: 'battery', name: '12V 铅酸电瓶', w: 2, h: 2, weight: 8.2, value: 340, cat: 'energy', icon: '🔋', tags: ['freeze_bad'], power: 25, desc: '重度怕冻，必须先在常温区捂暖再充电。' },
    steel_plate: { id: 'steel_plate', name: '冷轧钢板', w: 2, h: 3, weight: 6.8, value: 260, cat: 'energy', icon: '🛡️', tags: [], desc: '巨型硬片，升级全钢板墙与防爆门核心。' },
    old_microwave: { id: 'old_microwave', name: '报废微波炉', w: 2, h: 2, weight: 7.5, value: 160, cat: 'energy', icon: '📦', tags: [], desc: '回家拆解台开盲盒，保底铜线圈，赌精密电路板。' },

    // 大金与微奇异物
    black_box: { id: 'black_box', name: '气象站黑匣子', w: 2, h: 2, weight: 4.2, value: 980, cat: 'gold', icon: '⬛', tags: ['loud'], clue: 35, desc: '剧情与财富双巅峰，背上它心跳直接快 20 拍。' },
    vaccine_box: { id: 'vaccine_box', name: '密封冷链疫苗箱', w: 2, h: 2, weight: 3.1, value: 1200, cat: 'gold', icon: '🔧', tags: ['fridge', 'freeze_bad'], desc: '严苛温窗大金，务必贴暖宝宝或挨着热源护送。' },
    warm_tube: { id: 'warm_tube', name: '异常恒温玻璃管', equipSlot: 'relic', equipStats: { warmth: 12, san: 4 }, w: 1, h: 2, weight: 0.4, value: 1400, cat: 'anomaly', icon: '⚗', tags: ['fragile', 'warm', 'heater'], desc: '微奇异神器：无视零下六十度恒定 37℃，永久暖热十字邻格。' },
    amber_fossil: { id: 'amber_fossil', name: '冻土琥珀标本', equipSlot: 'relic', equipStats: { san: 6 }, w: 1, h: 1, weight: 0.35, value: 680, cat: 'gold', icon: '🔶', tags: [], san: 10, desc: '极高交易价值，放安全屋陈列架每日自动回 SAN。' },
    anomaly_core: { id: 'anomaly_core', name: '微光畸变髓核', w: 1, h: 1, weight: 0.25, value: 900, cat: 'anomaly', icon: '💎', tags: [], desc: '异能饕餮轴突破与宠物觉醒的关键奇异物，吞噬伴随排异风险。' },
    spirit_core: { id: 'spirit_core', name: '晶核', w: 1, h: 1, weight: 0.2, value: 900, cat: 'anomaly', icon: '◆', tags: [], desc: '从异能者或变异兽体内凝出的微光晶核，异能突破二阶的关键素材。' },
    meteor_shard: { id: 'meteor_shard', name: '陨石碎片', w: 1, h: 1, weight: 0.6, value: 1600, cat: 'anomaly', icon: '★', tags: [], desc: '带着星屑冷芒的奇异陨石碎块，蕴含法则共振能量，突破三阶必备。' },
    alien_sample: { id: 'alien_sample', name: '异族样本', w: 1, h: 1, weight: 0.4, value: 2800, cat: 'anomaly', icon: '◈', tags: [], desc: '来自异族或极光裂隙核心的活性样本，冲击四阶神格的稀有引子。' },
    clue_fragment: { id: 'clue_fragment', name: '异常档案残片', w: 1, h: 1, weight: 0.05, value: 180, cat: 'gold', icon: '📄', tags: ['wet_bad'], clue: 15, desc: '记录本局寒潮真相的关键线索碎片。' },
    radio_mil: { id: 'radio_mil', name: '军用加密手台', w: 1, h: 2, weight: 0.95, value: 780, cat: 'gold', icon: '📻', tags: ['wet_bad'], equipSlot: 'relic', equipStats: { san: 3, light: 4 }, desc: '解锁高可信度情报交叉验证与异常频段。' },
    down_vest: { id: 'down_vest', name: '羽绒内胆马甲', spec: '轻量保暖', equipSlot: 'coat', equipStats: { warmth: 6, carry: 1 }, w: 1, h: 2, weight: 0.45, value: 190, cat: 'med', icon: '🛡', tags: ['wet_bad'], desc: '贴身锁温且轻便，穿在冲锋衣里保暖效率明显提升。' },
    folding_knife: { id: 'folding_knife', name: '折叠工兵刀', spec: '随身防卫', equipSlot: 'hand', equipStats: { atk: 10, stealth: 4 }, w: 1, h: 1, weight: 0.22, value: 115, cat: 'tool', icon: '🔪', tags: [], desc: '比撬棍轻得多且几乎无声，拆箱、割绳与应急防身都顺手。' },
    headlamp: { id: 'headlamp', name: '头戴LED头灯', spec: '免手持', equipSlot: 'light', equipStats: { light: 18, stealth: 2 }, w: 1, h: 1, weight: 0.14, value: 145, cat: 'tool', icon: '💡', tags: ['wet_bad'], desc: '解放双手的夜间探索神器，大大降低黑暗废墟遇伏风险。' },
    tourniquet: { id: 'tourniquet', name: '简易止血绷带', spec: '应急医用', equipSlot: 'tactic', equipStats: { san: 2 }, w: 1, h: 1, weight: 0.08, value: 48, cat: 'med', icon: '✚', tags: [], hp: 20, san: 4, desc: '胶带与纱布缠出的实用急救包，外出受伤时能救命。' },
    field_ration: { id: 'field_ration', name: '便携拌饭干粮', spec: '即食包', w: 1, h: 1, weight: 0.28, value: 55, cat: 'food', icon: '🍙', tags: [], food: 34, water: -2, san: 6, desc: '压缩饼干混拌热可可粉，比干啃饼干顺口得多。' },
    dumpling_pack: { id: 'dumpling_pack', name: '手工三鲜饺子', spec: '速冻装', w: 1, h: 1, weight: 0.65, value: 95, cat: 'food', icon: '🍲', food: 48, water: 12, san: 14, hygge: 18, temp: 2.0, uses: 2, perishable: true, tags: ['cookable'], desc: '皮薄馅大鲜香扑鼻，建议放冰箱冷藏，下锅煮熟幸福感爆棚。' },
    butter_bread: { id: 'butter_bread', name: '现烤法棍黄油盒', spec: '烘焙装', w: 1, h: 1, weight: 0.45, value: 85, cat: 'food', icon: '🍞', food: 38, san: 16, hygge: 15, uses: 2, perishable: true, tags: [], desc: '外酥里嫩带着黄油奶香，末日里极其治愈的早餐。' },
    self_claypot: { id: 'self_claypot', name: '自热煲仔饭', spec: '免火装', w: 1, h: 1, weight: 0.52, value: 90, cat: 'food', icon: '🍱', food: 55, san: 14, hygge: 16, temp: 2.5, tags: ['wet_safe'], desc: '加水就能滚烫冒热气，腊味锅巴香到隔壁敲门。' },
    fried_chicken: { id: 'fried_chicken', name: '酥脆炸鸡桶', spec: '热链桶', w: 2, h: 1, weight: 0.9, value: 160, cat: 'luxury', icon: '🍗', food: 65, san: 28, hygge: 32, temp: 1.5, uses: 2, perishable: true, tags: [], desc: '极寒夜啃上一口金黄酥脆的大鸡腿，理智瞬间拉满。' },
    smoked_salmon: { id: 'smoked_salmon', name: '烟熏三文鱼礼盒', spec: '冷鲜装', w: 1, h: 1, weight: 0.55, value: 210, cat: 'luxury', icon: '🐟', food: 44, san: 26, hygge: 28, uses: 2, perishable: true, tags: [], desc: '油脂丰润入口即化，全屋供暖下务必存进冰箱保鲜。' },
    beef_tomato_pot: { id: 'beef_tomato_pot', name: '清炖番茄牛腩锅', spec: '大锅装', w: 2, h: 1, weight: 1.1, value: 185, cat: 'luxury', icon: '🍲', food: 72, water: 22, san: 30, hygge: 36, temp: 3.0, uses: 2, perishable: true, tags: [], desc: '浓稠酸甜的番茄牛腩汤，暖胃又补水，末日顶配comfort food。' },
    ginger_tea: { id: 'ginger_tea', name: '老红糖姜茶桶', spec: '驱寒装', w: 1, h: 1, weight: 0.4, value: 65, cat: 'food', icon: '☕', water: 28, san: 18, hygge: 20, temp: 2.8, uses: 3, tags: ['warm'], desc: '辛辣暖喉的老姜红糖，外出受寒回来喝一杯立刻回温。' },
    tiramisu_box: { id: 'tiramisu_box', name: '冰镇提拉米苏礼盒', spec: '甜品装', w: 1, h: 1, weight: 0.42, value: 120, cat: 'luxury', icon: '🍰', food: 26, san: 34, hygge: 30, uses: 2, perishable: true, tags: [], desc: '可可粉与马斯卡彭的微醺甜蜜，需放冰箱冷藏保存。' },
    pocket_radio: { id: 'pocket_radio', name: '便携短波收音机', spec: 'SW/FM双频', equipSlot: 'relic', equipStats: { san: 4 }, w: 1, h: 1, weight: 0.32, value: 165, cat: 'tool', icon: '📻', tags: ['wet_bad'], desc: '通讯角监听与外出扫频利器，能更快捕捉幸存者线索。' },
    basement_master_key: { id: 'basement_master_key', name: '地下室总闸钥匙', spec: '物业专控', w: 1, h: 1, weight: 0.12, value: 1800, cat: 'rare', icon: '🔑', hiddenTradeOnly: true, tags: ['story'], desc: '仅限私聊向物业老陈交易取得。可开启18栋地下配电与备用水泵总闸。' },
    thermal_relay: { id: 'thermal_relay', name: '工业温控继电器', spec: '高耐压件', w: 1, h: 1, weight: 0.45, value: 2600, cat: 'rare', icon: '🔌', hiddenTradeOnly: true, tags: ['story'], desc: '仅限私聊交易取得。安全屋多源供暖与排气口改造的稀有核心组件。' },
    imported_antibiotic: { id: 'imported_antibiotic', name: '进口广谱抗生素', spec: '冷链原盒', w: 1, h: 1, weight: 0.18, value: 1600, cat: 'med', icon: '💊', hiddenTradeOnly: true, hp: 48, san: 10, uses: 2, tags: [], desc: '仅限私聊向302-王姐高价转手取得。重症感染与极寒高烧的救命药。' },
    encrypted_drive: { id: 'encrypted_drive', name: '加密硬盘碎片', spec: '离线密盘', w: 1, h: 1, weight: 0.22, value: 2200, cat: 'rare', icon: '💾', hiddenTradeOnly: true, san: 6, tags: ['story'], desc: '仅限私聊向匿名小窗购得。内含极寒爆发前的异常气象与地底异动记录。' }
  };

  // 老字号大宗现做热食定制单（筹备期专属爽点）
  const BULK_ORDERS = [
    { id: 'ord_braised', name: '红烧肉盖饭 ×10', itemId: 'hot_braised_rice', qty: 4, cost: 3200, heat: 6, coverCost: 400, coverText: '公司年底加班餐', desc: '琥珀酱汁挂满五花肉，米饭粒粒分明滚烫不坨。' },
    { id: 'ord_lamb', name: '炭火羊蝎子 ×6 锅', itemId: 'hot_lamb_pot', qty: 3, cost: 4800, heat: 8, coverCost: 600, coverText: '全厂冬至团建', desc: '铜锅红油翻滚骨髓满溢，末日掏出来能让全楼崩溃。' },
    { id: 'ord_milktea', name: '热黑糖珍珠奶茶 ×12 杯', itemId: 'hot_milktea', qty: 4, cost: 2400, heat: 4, coverCost: 300, coverText: '剧组杀青慰问饮品', desc: '珍珠软糯温热不硬芯，清零一切寒潮压抑。' },
    { id: 'ord_duck', name: '果木脆皮烤鸭 ×6 只', itemId: 'hot_roast_duck', qty: 3, cost: 5200, heat: 9, coverCost: 650, coverText: '婚礼答谢冷链代送', desc: '鸭皮酥脆到切片发响，肉香飘三层楼。' },
    { id: 'ord_wagyu', name: '冷鲜和牛礼盒 ×5 份', itemId: 'wagyu', qty: 3, cost: 6500, heat: 7, coverCost: 500, coverText: '私房菜馆备货', desc: '大理石雪花纹顶级和牛，搭配火锅底料就是天堂。' },
    { id: 'ord_hotpot', name: '牛油火锅底料 ×10 块', itemId: 'hotpot_base', qty: 5, cost: 1800, heat: 3, coverCost: 200, coverText: '火锅爱好者拼单', desc: '零下六十度的灵魂核弹，越冷越香。' },
    { id: 'ord_dumplings', name: '手工三鲜饺子 ×8 袋', itemId: 'dumpling_pack', qty: 4, cost: 2600, heat: 4, coverCost: 300, coverText: '社区年货拼单', desc: '皮薄馅大现包速冻，推荐存进冰箱随时下锅。' },
    { id: 'ord_breadbox', name: '现烤法棍黄油盒 ×10', itemId: 'butter_bread', qty: 4, cost: 2100, heat: 3, coverCost: 260, coverText: '烘焙坊清炉甩卖', desc: '酥脆麦香配咸黄油，极寒早晨的能量快充。' },
    { id: 'ord_self_rice', name: '自热煲仔饭礼箱 ×8', itemId: 'self_claypot', qty: 4, cost: 2900, heat: 4, coverCost: 350, coverText: '露营社团团购', desc: '停电断气也能冒热气，腊味锅巴一口回魂。' },
    { id: 'ord_fried_chicken', name: '酥脆炸鸡桶 ×6', itemId: 'fried_chicken', qty: 3, cost: 3400, heat: 6, coverCost: 420, coverText: '跨年聚会加餐', desc: '刚出锅的金黄炸鸡桶，隔着保温袋都能闻到香气。' },
    { id: 'ord_salmon', name: '烟熏三文鱼礼盒 ×4', itemId: 'smoked_salmon', qty: 3, cost: 4900, heat: 5, coverCost: 480, coverText: '冷链日料店清仓', desc: '冷鲜切片油脂丰盈，建议立刻放进家里冰箱锁鲜。' },
    { id: 'ord_beef_soup', name: '清炖番茄牛腩锅 ×6', itemId: 'beef_tomato_pot', qty: 3, cost: 4400, heat: 7, coverCost: 520, coverText: '写字楼食堂包锅', desc: '整锅浓汤酸甜软烂，暖胃补水一锅双得。' },
    { id: 'ord_ginger_tea', name: '老红糖姜茶桶 ×12', itemId: 'ginger_tea', qty: 4, cost: 1650, heat: 2, coverCost: 180, coverText: '办公室冬季热饮', desc: '驱寒老姜红糖，外出归来立刻回温稳住体温。' },
    { id: 'ord_tiramisu', name: '冰镇提拉米苏礼盒 ×6', itemId: 'tiramisu_box', qty: 3, cost: 2800, heat: 3, coverCost: 300, coverText: '甜品店打烊直发', desc: '微醺可可甜品，冰箱冷藏后理智恢复效果绝佳。' }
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
    { id: 'cook_porridge', name: '绵密白米热粥', kind: 'cook', need: { rice_bag: 1 }, waterCost: 2, powerCost: 1, food: 42, san: 14, hygge: 16, temp: 1.5, desc: '消耗 1 份东北大米与少量饮水，小火熬出一锅暖胃白米粥。' },
    { id: 'cook_braised_rice', name: '红烧肉焖大米饭', kind: 'cook', need: { rice_bag: 1, pork_can: 1 }, waterCost: 2, powerCost: 2, food: 68, san: 26, hygge: 32, temp: 2.4, desc: '米粒吸满浓稠肉汁，极寒夜端上桌幸福感直接拉满。' },
    { id: 'cook_noodle', name: '滚烫阳春面', kind: 'cook', need: { dried_noodles: 1, cooking_oil: 1, salt_bag: 1 }, waterCost: 2, powerCost: 1, food: 52, san: 18, hygge: 22, temp: 1.8, desc: '清汤浮油带一点盐香，简单却最能抚平寒潮焦虑。' },
    { id: 'cook_dough_soup', name: '手工葱油面片汤', kind: 'cook', need: { flour_bag: 1, cooking_oil: 1, veg_pack: 1 }, waterCost: 2, powerCost: 2, food: 60, san: 22, hygge: 26, temp: 2.2, desc: '面团手揪入锅煮成热汤，寒风呼啸里连汤都喝得干干净净。' },
    { id: 'craft_window_seal', name: '封窗防风保温补丁', kind: 'craft', need: { tarp: 1, tape: 1 }, fuelGain: 1, tempGain: 1.5, desc: '用加厚篷布与 1 份布基胶带封死窗缝，等效增加室内保温与燃料余量。' },
    { id: 'craft_shelter_tent', name: '屋内简易防风帐', kind: 'craft', need: { tarp: 1, nylon_rope: 1 }, san: 22, hygge: 20, tempGain: 1.8, desc: '在客厅搭起聚热小帐篷，保暖效率大幅提升且安全感十足。' },
    { id: 'craft_warm_fire', name: '打火机引火暖炉', kind: 'craft', need: { lighter: 1 }, san: 8, hygge: 10, tempGain: 1.2, desc: '消耗 1 次打火机快速引燃废纸余炭，瞬间驱散屋内寒意。' },
    { id: 'cook_milk_porridge', name: '奶香热粥', kind: 'cook', need: { rice_bag: 1, milk_powder: 1 }, waterCost: 2, powerCost: 1, food: 62, san: 24, hygge: 28, temp: 2.2, desc: '大米配奶粉小火熬煮，极寒夜里香甜暖胃。' },
    { id: 'craft_headlamp', name: '改造头戴LED灯', kind: 'craft', need: { crank_light: 1, battery_aa: 1, tape: 1 }, out: { headlamp: 1 }, desc: '用手摇手电、电池与胶带改装成解放双手的头灯。' },
    { id: 'craft_shortwave_radio', name: '修复便携短波机', kind: 'craft', need: { pcb_board: 1, copper_coil: 1, battery_aa: 1 }, out: { pocket_radio: 1 }, desc: '精细焊接电路与线圈，拼出可接收远方线索的短波收音机。' },
    { id: 'charge_bat', name: '给蓄电池慢充', kind: 'power', require: { battery: 1 }, need: {}, fuelCost: 1, powerGain: 22, desc: '先确认电池已捂暖，转化柴油为稳定储能。' }
  ];

  // 筹备期社区综合超市清单（食品饮水 / 日用 / 御寒医疗；工具能源已拆去五金店）
  // cat: staple 米面粮油 | drink 饮水冲调 | snack 零食烟酒 | daily 日用纸品 | warm_med 御寒医疗
  const SHOP_STOCK = [
    // 米面粮油 · 耐放主食
    { id: 'rice_bag', price: 78, tag: '囤粮', cat: 'staple' },
    { id: 'flour_bag', price: 42, tag: '囤粮', cat: 'staple' },
    { id: 'cooking_oil', price: 58, tag: '调味', cat: 'staple' },
    { id: 'salt_bag', price: 12, tag: '调味', cat: 'staple' },
    { id: 'dried_noodles', price: 22, tag: '囤粮', cat: 'staple' },
    { id: 'instant_noodles', price: 18, tag: '囤粮', cat: 'staple' },
    { id: 'luncheon_meat', price: 26, tag: '罐头', cat: 'staple' },
    { id: 'pork_can', price: 65, tag: '罐头', cat: 'staple' },
    { id: 'biscuit', price: 28, tag: '囤粮', cat: 'staple' },
    { id: 'veg_pack', price: 32, tag: '配菜', cat: 'staple' },
    { id: 'self_heat', price: 110, tag: '现成', cat: 'staple' },
    { id: 'pickled_veg', price: 16, tag: '配菜', cat: 'staple' },
    { id: 'milk_powder', price: 128, tag: '冲调', cat: 'staple' },
    // 饮水冲调
    { id: 'bottled_water', price: 25, tag: '饮水', cat: 'drink' },
    { id: 'water_jug', price: 60, tag: '饮水', cat: 'drink' },
    { id: 'cocoa', price: 55, tag: '热饮', cat: 'drink' },
    { id: 'hot_milktea', price: 160, tag: '热饮', cat: 'drink' },
    // 零食烟酒
    { id: 'hotpot_base', price: 110, tag: '调味', cat: 'snack' },
    { id: 'red_wine', price: 280, tag: '酒水', cat: 'snack' },
    { id: 'baijiu', price: 88, tag: '酒水', cat: 'snack' },
    { id: 'cigarette', price: 150, tag: '烟草', cat: 'snack' },
    // 日用纸品
    { id: 'toilet_paper', price: 36, tag: '日用', cat: 'daily' },
    { id: 'candles', price: 18, tag: '日用', cat: 'daily' },
    { id: 'lighter', price: 8, tag: '日用', cat: 'daily' },
    { id: 'battery_aa', price: 16, tag: '日用', cat: 'daily' },
    // 御寒医疗
    { id: 'heat_pad', price: 38, tag: '保暖', cat: 'warm_med' },
    { id: 'jacket', price: 240, tag: '保暖', cat: 'warm_med' },
    { id: 'wool_socks', price: 38, tag: '保暖', cat: 'warm_med' },
    { id: 'hot_water_bottle', price: 28, tag: '保暖', cat: 'warm_med' },
    { id: 'foil_blanket', price: 30, tag: '保暖', cat: 'warm_med' },
    { id: 'ibuprofen', price: 90, tag: '医疗', cat: 'warm_med' },
    { id: 'antibiotic', price: 220, tag: '医疗', cat: 'warm_med' },
    { id: 'suture_kit', price: 150, tag: '医疗', cat: 'warm_med' },
    { id: 'frost_cream', price: 95, tag: '医疗', cat: 'warm_med' },
    { id: 'cold_medicine', price: 25, tag: '医疗', cat: 'warm_med' },
    { id: 'gauze_roll', price: 18, tag: '医疗', cat: 'warm_med' },
    { id: 'vitamin_c', price: 20, tag: '医疗', cat: 'warm_med' }
  ];

  // 筹备期街角五金店清单（工具、照明、燃料、建材与应急）
  // cat: tool 手动工具 | light 照明电料 | fuel 燃料采暖 | build 建材防护 | emergency 应急
  const HARDWARE_STOCK = [
    { id: 'crowbar', price: 120, tag: '工具', cat: 'tool' },
    { id: 'bolt_cutter', price: 280, tag: '工具', cat: 'tool' },
    { id: 'folding_knife', price: 115, tag: '工具', cat: 'tool' },
    { id: 'headlamp', price: 145, tag: '照明', cat: 'light' },
    { id: 'pocket_radio', price: 165, tag: '应急', cat: 'emergency' },
    { id: 'bow', price: 420, tag: '工具', cat: 'tool' },
    { id: 'crank_light', price: 70, tag: '照明', cat: 'light' },
    { id: 'battery', price: 280, tag: '电料', cat: 'light' },
    { id: 'copper_coil', price: 130, tag: '电料', cat: 'light' },
    { id: 'pcb_board', price: 220, tag: '电料', cat: 'light' },
    { id: 'diesel_can', price: 220, tag: '燃料', cat: 'fuel' },
    { id: 'diesel_fuel', price: 180, tag: '柴油', cat: 'fuel' },
    { id: 'coal_bag', price: 95, tag: '燃料', cat: 'fuel' },
    { id: 'steel_plate', price: 230, tag: '建材', cat: 'build' },
    { id: 'tarp', price: 48, tag: '防护', cat: 'build' },
    { id: 'tape', price: 22, tag: '防护', cat: 'build' },
    { id: 'nylon_rope', price: 26, tag: '防护', cat: 'build' },
    { id: 'flare', price: 100, tag: '应急', cat: 'emergency' },
    { id: 'smoke_bomb', price: 110, tag: '应急', cat: 'emergency' }
  ];

  HC3.ITEMS = ITEMS;
  HC3.BULK_ORDERS = BULK_ORDERS;
  HC3.RECIPES = RECIPES;
  HC3.SHOP_STOCK = SHOP_STOCK;
  HC3.HARDWARE_STOCK = HARDWARE_STOCK;

  // 随身合成（纯手搓、零工具、零水电，随时随地可用，与安全屋工作台彻底分离）
  const POCKET_RECIPES = [
    { id: 'pk_bandage', name: '缠制简易止血带', energy: 4, minutes: 8, need: { gauze_roll: 1, tape: 1 }, out: { tourniquet: 1 }, desc: '纯手撕胶带固定纱布，野外受伤也能立刻包扎回血。' },
    { id: 'pk_mix_ration', name: '干粮应急拌饭包', energy: 3, minutes: 5, need: { biscuit: 1, cocoa: 1 }, out: { field_ration: 1 }, desc: '捏碎饼干混入可可粉，干吃也顺口得多。' },
    { id: 'pk_tape_warm', name: '临时贴身保温贴', energy: 4, minutes: 10, need: { foil_blanket: 1, tape: 1 }, out: { heat_pad: 2 }, desc: '手撕保温毯裁块封边，应急贴在胸口护住核心体温。' },
    { id: 'pk_smoke_wrap', name: '简易烟雾脱身包', energy: 5, minutes: 10, need: { coal_bag: 1, tape: 1 }, out: { smoke_bomb: 1 }, desc: '用炭粉紧缠成包，遇险时猛甩脱身。' },
    { id: 'pk_cord_pack', name: '绳索绑扎加固', energy: 4, minutes: 10, need: { nylon_rope: 1, tape: 1 }, san: 6, hygge: 6, tempGain: 0.6, desc: '随手扎紧衣物与背包绑带，减少漏风并稳定情绪。' },
    { id: 'pk_fire_warm', name: '打火机点蜡取暖', energy: 2, minutes: 5, need: { lighter: 1, candles: 1 }, san: 8, hygge: 10, tempGain: 1.0, desc: '点燃一支蜡烛烘暖双手，驱散寒意与不安。' }
  ];
  HC3.POCKET_RECIPES = POCKET_RECIPES;

  // 寒潮新闻剧情稿件库（随阶段/天数逐步解锁，可点击阅读全文与线索批注）
  const NEWS_ARTICLES = [
    {
      id: 'nw_blue_alert',
      cat: 'cold',
      tag: '气象预警',
      minPhase: 'prep',
      source: '市气象台官方号',
      time: '07:40',
      reads: '12.8万',
      title: '市气象台发布寒潮蓝色预警，预计未来一周强冷空气南下',
      summary: '夜间最低气温将跌破零下，市政部门提醒市民检查门窗密封与供暖阀门。',
      body: [
        '据市气象台最新实况监测，来自北极圈的高空冷涡正以异常速度南压，预计未来7天内全市气温将出现断崖式下降。',
        '气象专家表示，本次寒潮持续时间偏长，伴随阵性大风与雨雪天气，部分高架路段可能出现暗冰。',
        '市应急办提醒市民及时检查家中门窗胶条、阳台裸露水管及取暖设备通风状况，切勿在密闭室内无通风燃煤。'
      ],
      clue: '提示：提前在安全屋储藏间升级墙窗隔热，能显著降低极寒夜能耗。'
    },
    {
      id: 'nw_market_calm',
      cat: 'life',
      tag: '民生辟谣',
      minPhase: 'prep',
      source: '市政保供专班',
      time: '09:15',
      reads: '9.4万',
      title: '商超米面粮油库存充足，呼吁市民理性采购无需过度囤积',
      summary: '多家连锁超市已启动早间补货机制，生鲜与饮用水配送运力目前正常。',
      body: [
        '针对昨夜社交平台上流传的“部分超市货架见底”视频，市保供专班今晨实地走访了主城区六家综合商超。',
        '目前米面、食用油、瓶装水与常用御寒药品储备充足，价格波动维持在合理区间。',
        '业内人士同时提醒，极端天气临近后外卖与冷链运力可能收紧，如有整单热食或大件物资需求建议错峰下单。'
      ]
    },
    {
      id: 'nw_grid_notice',
      cat: 'life',
      tag: '电网公告',
      minPhase: 'prep',
      source: '城市供电公司',
      time: '11:05',
      reads: '6.1万',
      title: '寒潮来袭前电网进入特巡模式，南郊高压走廊发现覆冰迹象',
      summary: '抢修队已进驻关键变电站，建议居民备好便携照明与备用电源。',
      body: [
        '为应对即将到来的取暖用电高峰，供电公司已对全市主干线路开展无人机红外特巡。',
        '监测数据显示，南郊高压输电走廊今晨已出现轻度雾凇覆冰，一旦风力增强可能触发分时限电保护。',
        '居民家中若有冰箱、电暖或医疗设备，建议提前备好户外储能电源或手动照明工具。'
      ],
      clue: '线索：南郊变电站与旧气象站方向在后续外勤中可能产出精密电气元件。'
    },
    {
      id: 'nw_north_pulse',
      cat: 'anom',
      tag: '突发',
      minPhase: 'prep',
      source: '北郊观测简讯',
      time: '14:22',
      reads: '4.3万',
      title: '北郊观测站记录到短暂地磁扰动，多部短波设备出现杂音脉冲',
      summary: '工作人员称数据正在复核，暂未对民用公网通信造成显著影响。',
      body: [
        '今日午后，北郊高空观测站值班人员在例行记录中发现一段持续约47秒的低频电磁异常波动。',
        '同期多名业余无线电爱好者反馈，短波频段与中波1420kHz附近反复出现规律性摩尔斯状脉冲杂音。',
        '该简讯发布两小时后评论区已关闭，页面仅保留“数据复核中”字样。'
      ],
      clue: '剧情线索：回到家里「通讯角」打开短波无线电台，尝试扫频 MW 1420kHz 或许能截获异常脉冲。'
    },
    {
      id: 'nw_early_ration',
      cat: 'cold',
      tag: '紧急通知',
      minPhase: 'early',
      source: '市防寒指挥部',
      time: '06:30',
      reads: '18.2万',
      title: '全市启动低温二级响应，多区供暖管网降压分时运行',
      summary: '夜间部分居民区将实施轮流限电，请尽量减少同时开启大功率电器。',
      body: [
        '受强冷空气核心过境影响，昨夜城区最低气温已跌破零下二十度，主干热力管网压力接近临界值。',
        '即日起全市实施分时供电与供暖降压调度，各社区物业须加强独居老人排查与楼道防冻巡检。',
        '请市民关闭非必要照明，优先保障客厅核心取暖区与生鲜冰箱供电。'
      ]
    },
    {
      id: 'nw_road_seal',
      cat: 'life',
      tag: '交通封控',
      minPhase: 'mid',
      source: '市交警发布',
      time: '08:00',
      reads: '7.9万',
      title: '多条主干道厚冰封控，全城外卖骑手与快递网点暂停派单',
      summary: '除应急抢修与救护车辆外，社会车辆原则上暂停上路。',
      body: [
        '暴风雪导致主城区高架与跨河大桥出现大面积结冰及多起连环刮擦，交警部门已实施临时交通管制。',
        '多家本地生活配送平台宣布全城暂停接单，请居民依靠现有储备物资度过本轮极寒峰值。'
      ]
    },
    {
      id: 'nw_deep_blackout',
      cat: 'anom',
      tag: '断续讯号',
      minPhase: 'deep',
      source: '离线缓存 · 应急台',
      time: '--:--',
      reads: '离线',
      title: '主网备用机组过载掉线……公网基站预计数小时内陆续休眠',
      summary: '最后一条推送成功落盘的消息，建议全面转入家中短波无线电守听。',
      body: [
        '【缓存正文】……南郊变电枢纽发生二次覆冰倒塔，市域公网信号已大面积衰减……',
        '……如你在屋内收到本条离线推送，请锁紧防盗门、检查排气口与一氧化碳浓度……',
        '……北侧气象信标仍在尝试发送周期脉冲，幸存者可在短波 7.12MHz 保持静默守听……'
      ],
      clue: '剧情线索：公网接近瘫痪，重要情报将转移至家中「通讯角」无线电台。'
    }
  ];
  HC3.NEWS_ARTICLES = NEWS_ARTICLES;

  // 泡泡私聊联系人、剧情对话树与隐藏私聊交易商品
  const CHAT_CONTACTS = [
    {
      id: 'wang',
      name: '302-王姐',
      avatarChar: '王',
      avatarBg: '#e74c3c',
      role: '三楼住户',
      tagline: '热衷打听各家物资和灯光动静',
      initMsgs: [
        { from: 'sys', text: '你们已添加为泡泡联系人', time: '09:12' },
        { from: 'peer', text: '1802的小伙子，你家昨晚窗户怎么还透着黄光？是不是囤了不少炭和肉啊？', time: '09:14' },
        { from: 'peer', text: '对了，我表妹以前在医院药房上班，临封城前塞给我一盒进口广谱抗生素，家里孩子用不上，你要是急用……转账直接放门口鞋柜。', time: '09:18' }
      ],
      replies: [
        {
          id: 'wang_poor',
          label: '装穷打哈哈',
          text: '哪有肉啊王姐，我昨晚点着应急小灯找感冒药呢，窗户结霜厚透点光而已。',
          reply: '切，嘴挺严。行吧，少开大灯省着点电，三楼半夜都有人扒门缝听动静。',
          deltaHate: -8,
          deltaSan: 3
        },
        {
          id: 'wang_ask_med',
          label: '打听抗生素',
          text: '王姐你说的进口抗生素还剩多少？效期没问题吧？',
          reply: '全新未拆封冷链带回来的，保质期还有两年。外面药店早空了，¥1,600 走泡泡转账，概不赊账。',
          deltaSan: 2,
          unlockOfferId: 'offer_wang_abx'
        },
        {
          id: 'wang_probe_leak',
          label: '反问谁在盯门',
          text: '你说三楼半夜有人扒门缝，是不是501赵哥他们？',
          reply: '我可没点名啊！反正昨儿半夜楼道对讲机嗡嗡响，有人报了你们高层好几户的灯色，自己留个心眼。',
          deltaMole: 1,
          deltaSan: 4
        }
      ],
      offers: [
        {
          id: 'offer_wang_abx',
          itemId: 'imported_antibiotic',
          qty: 1,
          cost: 1600,
          lockedInitially: true,
          title: '进口广谱抗生素 (冷链原盒)',
          desc: '泡泡隐藏交易 · 药店/外卖均无售',
          peerConfirm: '收款了。东西放我门外蓝色保温袋里，你趁晚上没人的时候自己拿。'
        }
      ]
    },
    {
      id: 'chen',
      name: '物业老陈',
      avatarChar: '陈',
      avatarBg: '#3498db',
      role: '值班物业',
      tagline: '掌握地下车库门禁与电井钥匙',
      initMsgs: [
        { from: 'sys', text: '以上为历史聊天记录', time: '昨天' },
        { from: 'peer', text: '小兄弟，别在群里声张。这波降温邪门得很，市政暖气压力已经掉两格了。', time: '08:40' },
        { from: 'peer', text: '我值班室抽屉里还剩一把地下室总闸钥匙，和一个工程队落下的工业温控继电器。你要真打算硬扛寒潮，可以私下转给我点辛苦费。', time: '08:43' }
      ],
      replies: [
        {
          id: 'chen_ask_power',
          label: '问供电情况',
          text: '陈叔，咱们18栋配电井还能撑几天？柴油泵还能启吗？',
          reply: '悬。南郊线一旦结冰跳闸，顶层就全靠自家火炉和备用电源了。总闸钥匙拿着，关键时刻能省半条命。',
          deltaSan: 4,
          unlockOfferId: 'offer_chen_key'
        },
        {
          id: 'chen_ask_relay',
          label: '问温控继电器',
          text: '您那儿的工业温控继电器规格够不够接安全屋暖炉？',
          reply: '高耐压原装货，防倒灌防过载，后面你要改排气口和双源供暖都用得上。¥2,600 给你留着，别让1104林总知道。',
          deltaSan: 3,
          unlockOfferId: 'offer_chen_relay'
        },
        {
          id: 'chen_info_mole',
          label: '打听值班室监控',
          text: '陈叔，前两天晚上有人动过咱们楼门禁吗？',
          reply: '昨天凌晨两点有人刷过备卡进楼梯间，记录我截了图，群里水太深，你自己防着点打听物资的人。',
          deltaMole: 1,
          deltaHate: -5
        }
      ],
      offers: [
        {
          id: 'offer_chen_key',
          itemId: 'basement_master_key',
          qty: 1,
          cost: 1800,
          lockedInitially: false,
          title: '地下室总闸钥匙 (物业专控)',
          desc: '泡泡隐藏交易 · 仅老陈私下转让',
          peerConfirm: '行，钱收到了。钥匙我压在1楼消防栓下面，拿完记得把盖子扣回原样。'
        },
        {
          id: 'offer_chen_relay',
          itemId: 'thermal_relay',
          qty: 1,
          cost: 2600,
          lockedInitially: true,
          title: '工业温控继电器 (高耐压件)',
          desc: '泡泡隐藏交易 · 安全屋升级稀有配件',
          peerConfirm: '爽快！继电器包进旧报纸放配电房门口了，以后排气口改造记得加装滤网。'
        }
      ]
    },
    {
      id: 'anon',
      name: '匿名小窗',
      avatarChar: '匿',
      avatarBg: '#9b59b6',
      role: '加密节点',
      tagline: '只在弱网与深夜出现的神秘信源',
      initMsgs: [
        { from: 'sys', text: '对方使用了临时匿名隧道', time: '02:17' },
        { from: 'peer', text: '别问我是谁。你在群里表现得太冷静了，不像第一次经历极寒的人。', time: '02:17' },
        { from: 'peer', text: '我手里有一块从北郊气象站旧机房拆出来的加密硬盘碎片，里面不是普通寒潮预警，还有关于地底管网异常波动的记录。', time: '02:19' }
      ],
      replies: [
        {
          id: 'anon_ask_what',
          label: '追问异常波动',
          text: '地底管网异常波动是什么意思？和这场寒潮有关？',
          reply: '字面上打不出来，风控会吞消息。你把硬盘碎片买回去接离线终端看，顺便检查好你家暖炉排气口。',
          deltaSan: 5,
          unlockOfferId: 'offer_anon_drive'
        },
        {
          id: 'anon_trade_clue',
          label: '确认群内内鬼',
          text: '你能查到幸福里18栋群里是谁在通风报信吗？',
          reply: '我只卖情报不站队。提醒一句，真正危险的人往往嘴上喊着维持秩序，或者热衷打听各家灯光。',
          deltaMole: 1,
          deltaSan: 4
        }
      ],
      offers: [
        {
          id: 'offer_anon_drive',
          itemId: 'encrypted_drive',
          qty: 1,
          cost: 2200,
          lockedInitially: false,
          title: '加密硬盘碎片 (离线密盘)',
          desc: '泡泡隐藏交易 · 剧情核心线索道具',
          peerConfirm: '转账已确认。坐标已抹除，东西在18栋后门绿色快递柜 07 号格，取完即焚。'
        }
      ]
    }
  ];
  HC3.CHAT_CONTACTS = CHAT_CONTACTS;


})(typeof window !== 'undefined' ? window : globalThis);
