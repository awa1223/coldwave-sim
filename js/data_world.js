// 《寒潮末日模拟器 v3.0》世界观、安全屋、享受活动、搜打撤地图、载具、宠物、拍卖行与结局数据
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // 6 大隐藏寒潮成因
  const CAUSES = [
    { id: 'meteor', name: '陨石撞击', tempSlope: -2.6, strangeBase: 0.12, desc: '高空尘埃云遮蔽日光，黑尘暴骤降，融雪里能摸出黑色微玻珠。' },
    { id: 'solar_dim', name: '太阳活动骤降', tempSlope: -2.2, strangeBase: 0.25, desc: '日盘苍白得像快没电的冷光灯，极光与地磁暴干扰电子设备。' },
    { id: 'super_volcano', name: '超级火山冬', tempSlope: -2.4, strangeBase: 0.16, desc: '粘腻硫磺灰雪漫天飞舞，室外机械磨损加速。' },
    { id: 'amoc_stop', name: '大西洋洋流停摆', tempSlope: -2.3, strangeBase: 0.14, desc: '湿冷刺骨，冻雾冰雨封路，体感比温度计还要低十度。' },
    { id: 'weather_weapon', name: '气候武器失控', tempSlope: -2.5, strangeBase: 0.35, desc: '降温像机器调挡一样精确阶梯跳变，暗藏军方残部与天幕密钥。' },
    { id: 'deep_space', name: '未知深空异象', tempSlope: -2.8, strangeBase: 0.72, desc: '无法解释的静默冰点与星环，微奇异事件与异能觉醒最活跃。' }
  ];

  // 5 条 × 4 阶钢铁安全屋升级树
  const BUNKER_LINES = {
    door: {
      name: '门禁与防卫',
      levels: [
        { lv: 0, name: '薄皮原生门', cost: 0, mat: {}, def: 10, insul: 0, noiseCut: 15, desc: '门缝透风，拍一下嗡嗡响，毫无安全感。' },
        { lv: 1, name: '加厚防盗钢门', cost: 4500, mat: {}, def: 38, insul: 6, noiseCut: 35, desc: '密封条塞满门缝，穿堂风总算停了。' },
        { lv: 2, name: '银行级防爆合金门+高清猫眼', cost: 26000, mat: { steel_plate: 1 }, def: 120, insul: 14, noiseCut: 65, desc: '关门沉闷厚实，门外呼气白雾拍得清清楚楚。' },
        { lv: 3, name: '气密双门闸室+热成像监控', cost: 68000, mat: { steel_plate: 2, pcb_board: 1 }, def: 280, insul: 24, noiseCut: 88, desc: '液压锁栓顺次咬合，像潜艇舱一样绝对隔绝地狱。' }
      ]
    },
    wall: {
      name: '墙体与窗户',
      levels: [
        { lv: 0, name: '单层玻璃空心砖', cost: 0, mat: {}, def: 10, insul: 0, noiseCut: 10, desc: '大风一吹咯咯作响，冷气往屋里灌。' },
        { lv: 1, name: '铝箔保温棉+遮光厚帘', cost: 3800, mat: {}, def: 25, insul: 18, noiseCut: 30, desc: '室内不再向外透光，热流失骤降。' },
        { lv: 2, name: '全钢板内衬+聚氨酯发泡', cost: 32000, mat: { steel_plate: 2 }, def: 140, insul: 38, noiseCut: 62, desc: '敲墙发出沉稳低音，变成铁桶保温饭盒。' },
        { lv: 3, name: '防弹三层真空玻璃+装甲卷帘', cost: 78000, mat: { steel_plate: 2, copper_coil: 1 }, def: 260, insul: 62, noiseCut: 86, desc: '冰雹砸在装甲板上啪啪响，窗内温热连霜花都凝不出。' }
      ]
    },
    power: {
      name: '电力与储能',
      levels: [
        { lv: 0, name: '单一市电依赖', cost: 0, mat: {}, powerCap: 15, genBonus: 0, desc: '停电即漆黑，毫无退路。' },
        { lv: 1, name: '大容量 UPS+折叠光伏', cost: 9000, mat: {}, powerCap: 35, genBonus: 4, desc: '整栋楼黑了，你桌上的台灯依然亮着。' },
        { lv: 2, name: '磷酸铁锂储能墙', cost: 38000, mat: { battery: 1 }, powerCap: 70, genBonus: 8, desc: '碧绿呼吸灯带，停电切换零闪烁。' },
        { lv: 3, name: '静音柴油发电机组+双回路配电', cost: 85000, mat: { battery: 1, copper_coil: 2, pcb_board: 1 }, powerCap: 120, genBonus: 16, desc: '隔音箱把轰鸣压成地板下温柔嗡鸣，独立微电网。' }
      ]
    },
    heat: {
      name: '供暖与水循环',
      levels: [
        { lv: 0, name: '小太阳+市政自来水', cost: 0, mat: {}, heatBonus: 0, waterCap: 15, coRisk: 0, desc: '烤脸烫背凉，停水就干渴。' },
        { lv: 1, name: '铸铁燃煤炉+储水架', cost: 5500, mat: {}, heatBonus: 10, waterCap: 30, coRisk: 12, desc: '橘红火苗安心，但密封过严需防一氧化碳。' },
        { lv: 2, name: '静音燃油暖风+前置净水', cost: 28000, mat: { copper_coil: 1 }, heatBonus: 20, waterCap: 55, coRisk: 3, desc: '干燥柔和暖浪，告别倒煤灰。' },
        { lv: 3, name: '全屋水地暖+2000L水塔+即热热水器', cost: 72000, mat: { copper_coil: 2, steel_plate: 1 }, heatBonus: 34, waterCap: 100, coRisk: 0, desc: '光脚踩木地板，3 秒出滚烫瀑布热水。' }
      ]
    },
    life: {
      name: '娱乐与生活舱',
      levels: [
        { lv: 0, name: '旧手机刷缓存', cost: 0, mat: {}, sanBonus: 0, desc: '屋里静得能听见耳鸣，越待越压抑。' },
        { lv: 1, name: '4TB离线影院硬盘+大屏电视', cost: 7500, mat: {}, sanBonus: 10, desc: '窝沙发看老电影，世界毁灭也与我无关。' },
        { lv: 2, name: '降噪影音角+静音单车+暖光灯', cost: 24000, mat: {}, sanBonus: 20, desc: '像极寒里的私人咖啡馆，自律度假。' },
        { lv: 3, name: '恒温按摩浴缸+微菜园生态舱', cost: 58000, mat: { pcb_board: 1 }, sanBonus: 32, desc: '窗外冰河世纪，屋里水汽氤氲伴随青草香。' }
      ]
    }
  };

  // 门外主动防卫陷阱
  const TRAPS = [
    { id: 'siren', name: '声光警报器', cost: 2400, mat: {}, power: 3, defBonus: 15, desc: '爆闪+高频警笛致盲硬直 8 秒，吓退普通混混。' },
    { id: 'ice_spray', name: '高压冰水喷淋', cost: 6800, mat: { copper_coil: 1 }, power: 4, defBonus: 28, desc: '零下三十度浇成冰壳，配合电击伤害翻倍！' },
    { id: 'shock_handle', name: '门把手电击震慑', cost: 9500, mat: { pcb_board: 1 }, power: 6, defBonus: 38, desc: '蓝白电弧瞬间抽搐缴械，湿地状态直接击晕！' },
    { id: 'oil_trip', name: '楼梯滚油绊索', cost: 4200, mat: {}, power: 0, defBonus: 24, desc: '逃跑瞬间上演保龄球飞天，狠狠收割装备。' },
    { id: 'decoy_door', name: '伪装空屋诱饵', cost: 1800, mat: {}, power: 0, defBonus: 18, desc: '故意糊上假灰和破鞋，把 80% 拾荒者骗去撬对门恶邻。' }
  ];

  // 9 类享受级活动（门内天堂）
  const LUXURY_ACTS = [
    { id: 'bath', name: '泡热水澡 / 洗头吹干', water: 3, power: 4, san: 16, hygge: 26, temp: 1.5, wet: -100, minLife: 0, minHeat: 1, text: '风雪砰砰砸在玻璃上，你把吹风机调到热风档，寒气彻底散了。' },
    { id: 'movie', name: '大屏看离线老电影', water: 0, power: 3, san: 15, hygge: 22, temp: 0.4, wet: 0, minLife: 1, minHeat: 0, text: '电影里的夏天蝉鸣聒噪，屋里暖光柔和，门外冰封世界被完全隔绝。' },
    { id: 'tea', name: '冲热奶茶 / 喝红酒', water: 1, power: 1, san: 11, hygge: 18, temp: 0.8, wet: 0, minLife: 0, minHeat: 0, item: ['cocoa', 'red_wine', 'hot_milktea'], text: '杯沿热气扑在脸上，停电夜里你独享这一方微醺暖光。' },
    { id: 'nap', name: '穿烘暖厚绒睡衣午睡', water: 0, power: 2, san: 12, hygge: 20, temp: 1.0, wet: -20, ap: 1, minLife: 0, minHeat: 0, text: '外头白毛风啸叫，你往柔软毯子里一缩，睡得比末日前还踏实。' },
    { id: 'candle', name: '点香薰听老唱片看雪', water: 0, power: 0, san: 14, hygge: 24, temp: 0.2, wet: 0, minLife: 0, minHeat: 0, text: '全城陷入死黑，玻璃外是极夜，玻璃内是你独享的一盏暖光。' },
    { id: 'gym', name: '静音单车微出汗', water: 1, power: 1, san: 10, hygge: 14, temp: 1.2, hp: 5, minLife: 2, minHeat: 0, text: '微微出汗驱散僵冷，感觉自己不是在熬末日，而是在极寒度假。' }
  ];

  // 5 张动态分层搜打撤地图
  const EXTRACT_MAPS = [
    { id: 'hospital', name: '废弃社区医院', stars: 2, minVeh: 0, baseTemp: -24, desc: '碎玻璃遍地易升噪，高产抗生素、缝合包与疫苗箱。', pool: ['antibiotic', 'ibuprofen', 'suture_kit', 'frost_cream', 'bottled_water', 'clue_fragment'], gold: ['vaccine_box', 'anomaly_core', 'amber_fossil'] },
    { id: 'service_area', name: '冻死的高速服务区', stars: 2, minVeh: 0, baseTemp: -28, desc: '空旷风大掉温极快，高产饼干、罐头、柴油与电池。', pool: ['biscuit', 'pork_can', 'self_heat', 'diesel_can', 'coal_bag', 'smoke_bomb', 'cocoa'], gold: ['battery', 'radio_mil', 'hot_braised_rice'] },
    { id: 'cold_chain', name: '封锁的冷链仓库', stars: 3, minVeh: 1, baseTemp: -34, desc: '湿冷刺骨！高产和牛卷、火锅底料、红酒与撬棍。', pool: ['wagyu', 'hotpot_base', 'pork_can', 'red_wine', 'veg_pack', 'heat_pad', 'steel_plate'], gold: ['warm_tube', 'black_box', 'hot_lamb_pot'] },
    { id: 'subway', name: '断电的地铁枢纽', stars: 4, minVeh: 2, baseTemp: -38, desc: '漆黑隧道易踩伏击，高产铜线圈、电路板与武器。', pool: ['copper_coil', 'pcb_board', 'old_microwave', 'keycard', 'flare', 'crowbar', 'cigarette'], gold: ['radio_mil', 'anomaly_core', 'bow'] },
    { id: 'observatory', name: '极寒气象观测站', stars: 5, minVeh: 3, baseTemp: -48, desc: '磁暴与微奇异黑影高频！产出黑匣子、真相核心与髓核。', pool: ['clue_fragment', 'pcb_board', 'battery', 'antibiotic', 'keycard', 'anomaly_core'], gold: ['black_box', 'warm_tube', 'anomaly_core', 'vaccine_box'] }
  ];

  // 5 阶雪地载具线
  const VEHICLES = [
    { tier: 0, name: '双脚 + 折叠手推车', cost: 0, mat: {}, bagCols: 5, bagRows: 4, fuelPerRun: 0, tempBonus: 0, desc: '仅限本街区近距离搜刮。' },
    { tier: 1, name: '改装电动三轮雪橇', cost: 6500, mat: { copper_coil: 1 }, bagCols: 6, bagRows: 4, fuelPerRun: 0, tempBonus: 3, desc: '扩至 24 格移动仓，解锁冷链仓库。' },
    { tier: 2, name: '履带雪地摩托', cost: 18000, mat: { steel_plate: 1, copper_coil: 1 }, bagCols: 6, bagRows: 5, fuelPerRun: 1, tempBonus: 7, desc: '深雪高速穿行，解锁断电地铁枢纽。' },
    { tier: 3, name: '加厚防撞越野皮卡', cost: 42000, mat: { steel_plate: 2, battery: 1 }, bagCols: 7, bagRows: 5, fuelPerRun: 2, tempBonus: 14, desc: '车载暖风+撞障破路，解锁极寒气象观测站！' },
    { tier: 4, name: '防弹恒温重装房车', cost: 95000, mat: { steel_plate: 3, pcb_board: 2, battery: 1 }, bagCols: 8, bagRows: 6, fuelPerRun: 2, tempBonus: 24, desc: '移动主基地！48 格巨仓 + 车内恒温 22℃！' }
  ];

  // 4 类萌宠与觉醒形态
  const PETS = [
    { id: 'cat', name: '流浪三花猫', icon: '🐱', cost: 150, awakenName: '影纹招财灵猫', sanRate: 6, desc: '提前预警踩点，觉醒后能叼回暗格钥匙与揭穿群聊谎言。' },
    { id: 'dog', name: '忠诚中华田园犬', icon: '🐕', cost: 280, awakenName: '凛冬苍狼犬', sanRate: 5, desc: '门神低吼震慑恶邻，觉醒后暖炉庇护 +8℃ 抗寒。' },
    { id: 'rescue_dog', name: '退役搜救犬', icon: '🦮', cost: 600, awakenName: '寒穹黄金猎手', sanRate: 4, desc: '精准嗅出雪下大金与敌人人数，觉醒后全图避险。' },
    { id: 'fox', name: '冰瞳雪狐', icon: '🦊', cost: 1200, awakenName: '九尾极光雪狐', sanRate: 8, desc: '极寒奇遇幼狐，觉醒后定位全城异常结晶与地热坐标。' }
  ];

  // 地下拍卖行绝版拍品池
  const AUCTION_LOTS = [
    { id: 'lot_warm_tube', name: '异常恒温玻璃管', itemId: 'warm_tube', basePrice: 700, desc: '无视零下六十度恒定 37℃，背包热力学神器！' },
    { id: 'lot_core', name: '高纯畸变髓核 ×2', itemId: 'anomaly_core', qty: 2, basePrice: 900, desc: '异能饕餮轴突破与宠物觉醒绝版材料。' },
    { id: 'lot_blackbox', name: '加密气象黑匣子', itemId: 'black_box', basePrice: 850, desc: '直推 35% 寒潮真相进度，价值连城。' },
    { id: 'lot_vaccine', name: '密封冷链疫苗箱', itemId: 'vaccine_box', basePrice: 950, desc: '全城最硬通医疗大金。' },
    { id: 'lot_bow', name: '军工复合猎弓', itemId: 'bow', basePrice: 520, desc: '极低噪音远程利器。' },
    { id: 'lot_wagyu', name: '极品雪花和牛 ×2', itemId: 'wagyu', qty: 2, basePrice: 480, desc: '配合火锅底料打出 2.6x 极寒暴击。' }
  ];

  // 4 大外部势力
  const FACTIONS = [
    { id: 'shield', name: '铁盾残部', desc: '官方残余力量，火力强但极度缺油。' },
    { id: 'hearth', name: '暖炉互助社', desc: '民间互助网络，口碑好但武装薄弱。' },
    { id: 'wolf', name: '灰狼掠夺团', desc: '专搞假情报伏击与强拆，油水最厚。' },
    { id: 'zero', name: '零度观测会', desc: '诡秘组织，狂热收购异常核心与真相。' }
  ];

  // 跨周目记忆天赋
  const LEGACY_PERKS = [
    { id: 'rich_start', name: '离场黑金', cost: 20, desc: '新局开局额外 +20,000 启动资金。' },
    { id: 'early_clue', name: '既视感残片', cost: 25, desc: '开局自带 20% 寒潮真相线索。' },
    { id: 'warm_door', name: '铁门记忆', cost: 30, desc: '开局安全屋门禁直接升至 T1。' },
    { id: 'dog_bond', name: '旧日伴侣', cost: 35, desc: '开局免费带着雪獒犬伙伴起步。' },
    { id: 'lucky_roll', name: '天命眷顾', cost: 40, desc: '开局异能抽取额外提升稀有觉醒概率。' }
  ];

  // 6 大核心结局分层
  const ENDINGS = [
    {
      id: 'truth_master',
      title: '《真理破冰者》',
      tier: 'T3 真相结局',
      desc: '你彻底定性了寒潮的终极成因，并集齐实证，撕开了冰封背后的幕布。',
      epilogue: '第一束破云的阳光照在写满坐标的观测日志上，全城广播静默了三秒，随后响起震耳的欢呼。幸存者们终于知道自己不是在盲目等待神迹，而是在按图索骥走向春天。你的姓名被刻进新纪元气象站的第一块铜牌。'
    },
    {
      id: 'cozy_god',
      title: '《炉火与红酒》',
      tier: 'T1 逍遥结局',
      desc: '门外零下六十度地狱，门内恒温 24 度，你洗着热水澡涮着火锅舒舒服服熬过了凛冬。',
      epilogue: '开春那天下楼倒垃圾时，邻居们裹着发霉棉被震惊地看着你穿着干净毛衣、手里还端着冒热气的手冲咖啡。你回头望了一眼防爆门内温暖的橙色灯光，轻轻笑了笑：末日挺可怕的，但把日子过暖了，寒冬也不过是一场漫长的露营。'
    },
    {
      id: 'anomaly_ascend',
      title: '《永夜新神》',
      tier: 'T3 异能结局',
      desc: '你跨越了人类极限，将整片极寒与异能化作加冕的王座。',
      epilogue: '暴风雪在距离你三米处自动分流，冰晶在肩头凝成微光披风。凡人抬头看天时以为那是极光，只有你听得见整座城市地脉的呼吸。你不再畏惧黑夜，因为你本身就是永夜里唯一不灭的坐标。'
    },
    {
      id: 'warlord',
      title: '《冰原话事人》',
      tier: 'T2 领主结局',
      desc: '你守住了防爆门、揪出了内奸、收服了街区，成为黑夜里唯一的秩序。',
      epilogue: '解冻后的第一场集市就摆在你的楼下。铁盾的巡逻队与暖炉的物资车整齐交错，墙上不再有恐慌的悬赏单，只贴着你亲手写下的交换规矩。从此这片街区换了名字，大家统一管它叫暖灯辖区。'
    },
    {
      id: 'freeze_fail',
      title: '《差一步天亮》',
      tier: 'T5 遗憾败局',
      desc: '寒潮吞没了最后的温度，你带着未完成的悬念倒在黎明前。',
      epilogue: '窗玻璃上的冰花长成了一整片沉默的森林，桌上的温度计停在零下八度，日记本还翻在写了一半的那一页。可就在你合眼后的第二天清晨，第一缕回暖的风轻轻叩响了门缝。记忆化作回响点，下一轮，你会把门封得更严。'
    },
    {
      id: 'san_break',
      title: '《极夜低语》',
      tier: 'T5 精神败局',
      desc: '长时间的幽闭与失控畸变让你分不清梦境与现实。',
      epilogue: '你开始觉得墙里的钢筋在用摩尔斯电码跟你聊天，猫眼外的雪人每天都在靠近半步。直到某个没有钟声的午夜，你笑着拉开了门栓，走进了那片并不存在的夏日阳光里。醒来时，新的轮回已在七天前敲响倒计时。'
    }
  ];

  const ACHIEVEMENTS = [
    { id: 'first_win', name: '破冰而生', desc: '达成任意一个正面生存结局' },
    { id: 'cozy_master', name: '炉火神仙', desc: '达成《炉火与红酒》逍遥结局' },
    { id: 'truth_seeker', name: '破晓追光', desc: '达成《真理破冰者》真相结局' },
    { id: 'night_god', name: '永夜加冕', desc: '达成《永夜新神》异能结局' },
    { id: 'bunker_lord', name: '暖灯话事', desc: '达成《冰原话事人》领主结局' },
    { id: 'trap_king', name: '陷阱大师', desc: '单局触发连环陷阱反杀' },
    { id: 'auction_shark', name: '黑市巨鳄', desc: '单局在地下拍卖会成交拍品' },
    { id: 'pet_bond', name: '灵兽契约', desc: '单局触发宠物觉醒主动技能' },
    { id: 'thermal_smith', name: '暖光匠人', desc: '单局触发热工坊恒温加成合成' },
    { id: 'all_endings', name: '极寒全知', desc: '累计解锁全部 6 大结局' }
  ];

  HC3.ACHIEVEMENTS = ACHIEVEMENTS;
  HC3.CAUSES = CAUSES;
  HC3.BUNKER_LINES = BUNKER_LINES;
  HC3.TRAPS = TRAPS;
  HC3.LUXURY_ACTS = LUXURY_ACTS;
  HC3.EXTRACT_MAPS = EXTRACT_MAPS;
  HC3.VEHICLES = VEHICLES;
  HC3.PETS = PETS;
  HC3.AUCTION_LOTS = AUCTION_LOTS;
  HC3.FACTIONS = FACTIONS;
  HC3.LEGACY_PERKS = LEGACY_PERKS;
  HC3.ENDINGS = ENDINGS;

  // 永久解锁职业库（默认普通人；差异在于知识与"能不能做、会不会做"，而非纯数值堆砌）
  HC3.JOBS = [
    {
      id: 'ordinary',
      name: '普通人',
      rarity: '默认',
      tag: '均衡 · 无限可能',
      desc: '没有专业手艺，但也没有思维定式。啥都不会、啥都普通，也正因如此啥都有可能。',
      unlockHint: '默认可选',
      skills: []
    },
    {
      id: 'electrician',
      name: '老电工',
      rarity: '常见',
      tag: '弱电与应急供电',
      desc: '懂线路、接驳与排查隐患，在断电后依然能让手边的设备亮起来。',
      unlockHint: '电力升级至 T1 或完成任意一局解锁',
      skills: [
        { id: 'bypass_wire', name: '私接应急线', desc: '别人接不了的断网弱电回路。耗 10 精力，强制恢复 +28% 电量（每日1次）' },
        { id: 'safe_check', name: '电路安全检修', desc: '一眼找出短路与废气隐患。清减 20% CO，恢复 +8 理智（每日1次）' }
      ]
    },
    {
      id: 'doctor',
      name: '急诊医生',
      rarity: '稀有',
      tag: '急救与毒理判断',
      desc: '熟悉失温、外伤与中毒处置流程，没药的时候也知道怎么先保住命。',
      unlockHint: '生存至极寒期(Day 0+)或完成任意一局解锁',
      skills: [
        { id: 'triage_care', name: '无药急症处置', desc: '别人不敢动手的清创保温流程。耗 12 精力、8 水分，+22 HP、体温 +1.2℃（每日1次）' },
        { id: 'toxin_check', name: '中毒辨识排险', desc: '能准确辨识一氧化碳与变质风险。立减 25% CO，恢复 +10 理智（每日1次）' }
      ]
    },
    {
      id: 'courier',
      name: '夜班外卖员',
      rarity: '稀有',
      tag: '地形与近道情报',
      desc: '闭着眼都摸得清每一条后巷、车库门和避开人群的时段。',
      unlockHint: '完成任意一次外出探索或达成结局解锁',
      skills: [
        { id: 'shortcut_scout', name: '后巷近道摸粮', desc: '走别人不知道的小路顺回散落补给。耗 12 精力，食物 +12、水分 +12（每日1次）' },
        { id: 'night_run', name: '错峰跑单周转', desc: '趁楼里没人盯着悄然进出。现金 +¥220，邻里敌意 -8（每日1次）' }
      ]
    },
    {
      id: 'broker',
      name: '旧货商 / 线人',
      rarity: '极稀有',
      tag: '行规渠道与识谎',
      desc: '混迹二手圈和消息行，知道东西卖给谁、也听得出谁在说假话。',
      unlockHint: '获得 2 条以上内鬼线索、解锁黑市或达成结局解锁',
      skills: [
        { id: 'gray_market', name: '暗道询价变现', desc: '走私人旧货渠道快速周转闲置品。现金 +¥480（每日1次）' },
        { id: 'read_lie', name: '套话识谎', desc: '无需塞烟试错，直接拆穿话术漏洞。内鬼线索 +1，邻里敌意 -6（每日1次）' }
      ]
    }
  ];

})(typeof window !== 'undefined' ? window : globalThis);
