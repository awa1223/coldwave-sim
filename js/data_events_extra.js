// 《寒潮末日模拟器 v3.5》扩展剧情包（42 个多流派冷门与高光桥段，无缝追加至 HC3.EVENTS）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const EXTRA_EVENTS = [
    // ================= 筹备期扩充（Vol A 爽文精华） =================
    {
      id: 'ev_x_overseas_buy', phase: 'prep', genre: 'prep', weight: 9, unique: true,
      title: '跨国免税仓包圆极地装备',
      text: '国内羽绒服与发电机开始限购。你直飞尚未预警的中转港包下保税仓，扫空挪威鳕鱼肝油、军用脱水牛肉与广谱抗生素，海关官员眼神开始怀疑。',
      choices: [
        { label: '双倍包机费走紧急医疗通道直运', desc: '全量到手医疗与极地装备，零滞留。', req: { cash: 9000 }, apply: { cash: -9000, items: ['antibiotic', 'antibiotic', 'suture_kit', 'jacket', 'pork_can'], heat: 8, san: 10 } },
        { label: '以海外科考名义分批海运', desc: '极低热度，稳拿物资与线索。', req: { cash: 4200 }, apply: { cash: -4200, items: ['antibiotic', 'veg_pack', 'clue_fragment'], heat: 2 } },
        { label: '留一箱泡沫假货戏耍竞争买手', desc: '省钱顺走紧俏药品并大笑一场。', apply: { cash: -2000, items: ['ibuprofen', 'frost_cream', 'pork_can'], san: 14, hygge: 10 } }
      ]
    },
    {
      id: 'ev_x_slaughter_cold', phase: 'prep', genre: 'prep', weight: 9, unique: true,
      title: '凌晨四点冷库截胡火锅店总监',
      text: '白雾弥漫的郊区肉类冷库里，连锁火锅店总监想强砍老板三成价。你直接拎出装满现金的手提箱加价一成包圆整间三号冷库！',
      choices: [
        { label: '现汇全量包圆急冻锁鲜', desc: '疯狂收获和牛与火锅底料！', req: { cash: 8500 }, apply: { cash: -8500, items: ['wagyu', 'wagyu', 'hotpot_base', 'hotpot_base', 'pork_can'], san: 16, hygge: 18, heat: 6 } },
        { label: '只挑顶级雪花牛与备用冷媒', desc: '性价比拉满，热度极低。', req: { cash: 3600 }, apply: { cash: -3600, items: ['wagyu', 'pork_can', 'copper_coil'], heat: 2 } },
        { label: '手头现金不足，礼貌谢绝先回屋保暖', apply: { san: 1 } }
    ]
    },
    {
      id: 'ev_x_bunker_build', phase: 'prep', genre: 'prep', weight: 9, unique: true,
      title: '三支施工队分段秘密爆改安全屋',
      text: '你让三支互不相识的装修队分别铺保温层、焊合金门和装新风。物业经理闻风上门，怀疑你违规改动承重墙要强行停工。',
      choices: [
        { label: '塞上厚烟与加厚隔音备案平滑验收', desc: '施工加速，安全屋护甲与保温暗升。', req: { cash: 3200 }, apply: { cash: -3200, items: ['steel_plate', 'copper_coil'], heat: -8, san: 10 } },
        { label: '反手溢价租下左右空房当隔温缓冲层', desc: '绝对隐蔽！邻里仇恨清零。', req: { cash: 5500 }, apply: { cash: -5500, neighborHate: -15, hygge: 18, san: 14 } },
        { label: '手头紧暂不施工，先记下加固思路', apply: { san: 2 } }
    ]
    },
    {
      id: 'ev_x_solar_city', phase: 'prep', genre: 'prep', weight: 9, unique: true,
      title: '工业设备城大扫荡遇神秘同行',
      text: '你清空了所有负五十号柴油与磷酸铁锂储能电池。余光瞥见角落里另一个戴鸭舌帽的买家，似乎也在疯狂扫同型号极寒电芯。',
      choices: [
        { label: '现款买断剩余电芯并记下对方特征', desc: '垄断电力并拿到线索碎片。', req: { cash: 4800 }, apply: { cash: -4800, items: ['battery', 'battery', 'diesel_can', 'clue_fragment'], heat: 5 } },
        { label: '主动递杯热茶套取气象预警消息', desc: '双赢！获线索与电量。', apply: { items: ['clue_fragment', 'cocoa'], battery: 15, san: 8 } }
      ]
    },
    {
      id: 'ev_x_subway_bunker', phase: 'prep', genre: 'prep', weight: 8, unique: true,
      title: '城郊废弃人防工程暗仓招标',
      text: '一处地下十米的废弃防空洞对外招租，天然恒温十度，三道铅皮防爆门完好无损。唯一麻烦是几个包工头占着洞口不肯搬。',
      choices: [
        { label: '爽快付清搬迁费拿捏绝对秘仓', desc: '获得顶级钢材与柴油储备！', req: { cash: 7500 }, apply: { cash: -7500, items: ['steel_plate', 'steel_plate', 'diesel_can', 'coal_bag'], san: 16, hygge: 16 } },
        { label: '只租最深处储物间存热食与电池', desc: '省钱稳妥。', req: { cash: 2500 }, apply: { cash: -2500, items: ['battery', 'pork_can'], san: 8 } },
        { label: '没带够钱，默默拍下布局图备用', apply: { san: 2 } }
    ]
    },
    {
      id: 'ev_x_salt_tea_sugar', phase: 'prep', genre: 'prep', weight: 8, unique: true,
      title: '囤积盐茶糖咖啡：末日软黄金',
      text: '所有人都在疯抢泡面米面，你却拐进茶叶与调味品批发城，低价搬空了红茶、速溶可可、精盐、白糖与几十箱硬盒香烟。',
      choices: [
        { label: '整车拉走软黄金储备', desc: '未来黑市硬通货拉满！', req: { cash: 3600 }, apply: { cash: -3600, items: ['cocoa', 'cocoa', 'cigarette', 'cigarette', 'hot_milktea'], san: 14, hygge: 14 } },
        { label: '精挑小份便携装填满背包缝隙', desc: '极轻高值。', req: { cash: 1400 }, apply: { cash: -1400, items: ['cocoa', 'cigarette'], san: 8 } },
        { label: '资金留着升级门墙，先买点散装盐记账', apply: { food: 4, san: 2 } }
    ]
    },

    // ================= 囤货打脸与日常奢靡扩充 =================
    {
      id: 'ev_x_first_night_contrast', phase: 'early', genre: 'slap', weight: 10, unique: true,
      title: '全城停暖第一夜的群聊哀嚎',
      text: '暴风雪砸响防弹玻璃，全市电网彻底瘫痪。业主群炸成哭嚎海洋，而你穿着短袖在 26℃ 客厅里烫着红油毛肚。',
      choices: [
        { label: '绝对静默拉帘开启内循环吃火锅', desc: '外面地狱里面天堂，幸福感飙升！', apply: { san: 22, hygge: 28, neighborHate: -8 } },
        { label: '热成像记录楼道里趁乱撬锁的恶人', desc: '提前锁定内鬼名单与敌意动态。', apply: { moleClue: 1, san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_x_cinema_hall', phase: 'deep', genre: 'slap', weight: 9, unique: true,
      title: '极夜百寸投影影院与焦糖爆米花',
      text: '极夜持续了整整半个月，外面不少人崩溃绝望。你在恒温客厅里打开离线硬盘放老喜剧，爆米花甜香满屋飘散。',
      choices: [
        { label: '关紧隔音门独享沉浸式逃离现实', desc: '理智与幸福直接回满！', apply: { san: 28, hygge: 32, energy: 10 } },
        { label: '隔着小窗向守规矩的邻居收门票放片', desc: '精神娱乐变暴利！收获现金与电池。', apply: { cash: 16000, items: ['battery'], san: 18, faction: { hearth: 12 } } }
      ]
    },
    {
      id: 'ev_x_salt_barter', phase: 'deep', genre: 'slap', weight: 8, unique: true,
      title: '一罐香料与半包烟的离谱黑市汇率',
      text: '某避难所二把手裹着貂皮上门，红着眼愿用三组工业零件换你一包硬盒香烟和两盒热可可。',
      choices: [
        { label: '限量饥饿营销换走电路板与柴油', desc: '稳坐味觉与物资垄断庄家！', req: { item: 'cigarette' }, apply: { removeItem: 'cigarette', items: ['pcb_board', 'diesel_can', 'pork_can'], cash: 9000, san: 16 } },
        { label: '交易中故意套出对方基地换班规律', desc: '白嫖内鬼与阵营情报。', apply: { moleClue: 1, items: ['clue_fragment'], faction: { wolf: 8 }, san: 12 } }
      ]
    },
    {
      id: 'ev_x_ex_karma', phase: 'extreme', genre: 'slap', weight: 9, unique: true,
      title: '昔日黑心主管冻着脚跪求热汤',
      text: '曾把你踢出项目组的黑心主管如今拖着冻伤的腿混在流民队里，抬头看到暖气玻璃后喝着热可可的你，整张脸瞬间惨白。',
      choices: [
        { label: '当众端热汤逼他自曝脏事再逐出边界', desc: '杀人诛心！爽感直接顶穿天花板！', apply: { san: 30, hygge: 32, faction: { shield: 10 } } },
        { label: '编入外围清雪队干满十天换口热粥', desc: '废物利用收集煤炭。', apply: { items: ['coal_bag', 'coal_bag'], san: 18, hygge: 14 } }
      ]
    },
    {
      id: 'ev_x_hotpot_smell', phase: 'mid', genre: 'slap', weight: 9,
      title: '排风阀微漏飘出红油牛肉香',
      text: '你在屋里煮了锅热腾腾的牛油火锅，一阵倒风把霸道辛香顺着通风口吹进了三楼走廊，外面瞬间安静得能听见咽口水的声音。',
      choices: [
        { label: '立刻拍段沸腾火锅短视频发业主群', desc: '物理+心理双重破防！仇恨暴涨但太爽了！', apply: { san: 24, hygge: 26, neighborHate: 14, groupFlex: 1 } },
        { label: '反手在群里谎称是邻居老王家偷炖肉', desc: '完美祸水东引！', apply: { neighborHate: -14, san: 16, hygge: 10 } }
      ]
    },
    {
      id: 'ev_x_dog_guard', phase: 'mid', genre: 'pet', weight: 9, unique: true,
      title: '混混爬窗被毛孩子一声不吭吓坠',
      text: '半夜隔壁偷窃惯犯顺着空调外机想撬你阳台，刚探头就被守在暗影里的毛孩子低吼扑窗，吓得手滑滑进厚雪堆。',
      choices: [
        { label: '加餐一块肉罐头狠狠夸奖小英雄', desc: '情绪价值爆表，安全屋夜防强化！', req: { item: 'pork_can' }, apply: { removeItem: 'pork_can', san: 24, hygge: 26, neighborHate: -14 } },
        { label: '记下坠落脚印顺藤摸瓜敲打全楼', desc: '威慑力拉满。', apply: { san: 14, neighborHate: -10 } }
      ]
    },

    // ================= 基建领主与群像争霸扩充（Vol B） =================
    {
      id: 'ev_x_lord_ticket', phase: 'mid', genre: 'lord', weight: 9, unique: true,
      title: '工分暖票与印刷学徒的假票风波',
      text: '周边难民开始认可你发行的“暖票”换热水。然而懒散的印刷学徒居然偷刻了萝卜章私印新票，激怒了一群拼命铲雪的锅炉工。',
      choices: [
        { label: '改发穿孔铁皮代币彻底终结伪造', desc: '建立钢铁信用！阵营声望大涨。', apply: { faction: { shield: 14, hearth: 10 }, san: 14, cash: 6000 } },
        { label: '收编学徒印制防伪跨区通行券', desc: '反向套利换回药品与电池！', apply: { items: ['antibiotic', 'battery'], cash: 9000, mutation: 4 } }
      ]
    },
    {
      id: 'ev_x_lord_boiler', phase: 'deep', genre: 'lord', weight: 9, unique: true,
      title: '锅炉房暗火与倒置太阳焦炭符',
      text: '凌晨三点主排烟管竟被一块湿棉被死死堵住，墙角用焦炭画着一个诡异的倒置太阳。CO 报警器差点被抠掉电池！',
      choices: [
        { label: '封锁楼层逐一比对煤灰锁定内鬼', desc: '拿到关键内鬼线索与线索碎片！', apply: { moleClue: 1, items: ['clue_fragment'], co: -18, san: 10 } },
        { label: '伪装锅炉报废设伏抓获破坏小组', desc: '缴获燃料并震慑狂热教派。', apply: { items: ['diesel_can', 'coal_bag'], faction: { zero: -15, shield: 12 }, san: 16 } }
      ]
    },
    {
      id: 'ev_x_lord_codex', phase: 'deep', genre: 'lord', weight: 9, unique: true,
      title: '末世第一法典：偷半块面包的少年',
      text: '大厅公审桌上放着《寒潮第一法典》。被告是个十四岁孤儿，偷吃了半块巧克力，胳膊上却留着帮避难所清冰划出的血痂。',
      choices: [
        { label: '改判极寒采冰队抵债戴罪立功', desc: '兼顾威严与温度，收获意外宝藏！', apply: { items: ['pork_can', 'pcb_board'], faction: { hearth: 16, shield: 8 }, san: 18 } },
        { label: '铁血依法驱逐以儆效尤', desc: '内部秩序拉满，略损心安。', apply: { faction: { shield: 14 }, neighborHate: -10, san: -6 } }
      ]
    },
    {
      id: 'ev_x_lord_traitor_map', phase: 'extreme', genre: 'lord', weight: 8, unique: true,
      title: '雪地截获绑着布防图的冻僵信鸽',
      text: '斥候抓到一只信鸽，脚环里竟塞着精细到死角的防线草图，字迹指向为了救妹妹而动摇的后勤老哥。',
      choices: [
        { label: '秘密留用他给敌方持续发假防线图', desc: '反间计大获全胜！缴获大量物资。', apply: { items: ['steel_plate', 'diesel_can', 'antibiotic'], faction: { shield: 15, wolf: -12 }, san: 20 } },
        { label: '公审严惩绝不姑息', desc: '铁血统治确立。', apply: { faction: { shield: 18 }, san: -8 } }
      ]
    },
    {
      id: 'ev_x_lord_radio_tower', phase: 'deep', genre: 'lord', weight: 9, unique: true,
      title: '修复楼顶调频广播塔后的三方竞标',
      text: '方圆三十公里唯一的信号塔重新亮灯。科研残部、黑市联盟与绝望电台主持人都争抢着每晚的黄金播音时段。',
      choices: [
        { label: '昼播气象密码，夜播老歌与寻人启事', desc: '成为全城精神灯塔，获北方密电线索！', apply: { items: ['clue_fragment', 'clue_fragment'], faction: { hearth: 18, shield: 12 }, san: 22, hygge: 18 } },
        { label: '卖给黑市播放物资报价抽成', desc: '现金与燃料滚滚而来。', apply: { cash: 18000, items: ['diesel_can'], san: 10 } }
      ]
    },
    {
      id: 'ev_x_lord_river_pipe', phase: 'mid', genre: 'lord', weight: 8, unique: true,
      title: '隔壁聚落用冻石堵截你的排水口',
      text: '对面断水后不敢强攻，却派老水利工挖暗渠堵住你的出水口，趁机喊话要求平分六成净水。',
      choices: [
        { label: '签署阶梯水价协议把对手变成外围劳工', desc: '零损耗稳定收获零件与煤炭！', apply: { items: ['coal_bag', 'copper_coil'], faction: { hearth: 10 }, san: 14 } },
        { label: '反向往支管投放工业盐逼对方退让', desc: '狠辣反制彻底夺回水源控制权。', apply: { items: ['water_jug'], faction: { wolf: 10 }, san: 10 } }
      ]
    },
    {
      id: 'ev_x_lord_mall_boss', phase: 'extreme', genre: 'lord', weight: 9, unique: true,
      title: '废弃大润发的“罐头寡头”胖哥',
      text: '城中旧商城被仓库管理员胖哥霸占，他在三楼玻璃后吊起二十桶汽油威胁同归于尽。',
      choices: [
        { label: '潜入排风管道切断点火线奇袭接管', desc: '毫发无损收割商城级物资宝库！', apply: { items: ['pork_can', 'pork_can', 'wagyu', 'diesel_can', 'antibiotic'], faction: { shield: 16, hearth: 14 }, san: 24 } },
        { label: '用荣誉顾问空头支票体面诱降', desc: '稳妥拿下整座商场粮仓。', apply: { items: ['pork_can', 'veg_pack', 'coal_bag'], cash: 12000, san: 14 } }
      ]
    },
    {
      id: 'ev_x_lord_council', phase: 'extreme', genre: 'lord', weight: 8, unique: true,
      title: '废铁议会：三巨头火车站秘密峰会',
      text: '掌握地热粮仓的你、铁轨帮与高压社围着篝火摊开破旧市政图，供电、供粮、运力三条命脉摆上谈判桌。',
      choices: [
        { label: '提议共建市政委员会共享能源粮食', desc: '黄金同盟成型！阵营声望暴涨！', apply: { faction: { shield: 22, hearth: 22 }, san: 22, hygge: 18 } },
        { label: '联手铁轨帮趁夜拿下高压社变电站', desc: '独揽电网霸权！', apply: { battery: 45, items: ['pcb_board', 'copper_coil'], faction: { shield: 18, wolf: -10 }, san: 16 } }
      ]
    },
    {
      id: 'ev_x_lord_grave', phase: 'deep', genre: 'lord', weight: 7, unique: true,
      title: '冻土硬如花岗岩：老元老的葬礼',
      text: '陪你扛过无数危机的老木匠在睡梦中安详离去，两个学徒红着眼眶举着喷灯跪在门口请求体面下葬。',
      choices: [
        { label: '破例批燃料烤化冻土举行公祭', desc: '凝聚力顶峰！理智与幸福感大幅回升。', apply: { battery: -12, faction: { hearth: 24, shield: 14 }, san: 24, hygge: 16 } },
        { label: '安置于北坡冰洞立下刻名铁牌', desc: '庄严克制，不耗宝贵能源。', apply: { faction: { hearth: 14 }, san: 14 } }
      ]
    },
    {
      id: 'ev_x_lord_shadow_deputy', phase: 'extreme', genre: 'lord', weight: 7, unique: true,
      title: '影子政府：副手的联署印章',
      text: '视察粮库时，你发现自己的提货条被退回，理由是“没有副手联署不能放粮”。齿轮仍在运转，但握柄的手悄悄换了人。',
      choices: [
        { label: '深夜摊牌亮出暗哨兵权收回印章', desc: '彻底稳固领主权威！', apply: { faction: { shield: 18 }, san: 16, hygge: 10 } },
        { label: '顺水推舟退居幕后独揽阀门与药库', desc: '稳坐幕后操盘手，零内耗。', apply: { faction: { hearth: 14 }, san: 12, energy: 15 } }
      ]
    },

    // ================= 公路远征 / 房车漂流扩充（Vol B） =================
    {
      id: 'ev_x_road_bottle', phase: 'mid', genre: 'road', weight: 8, unique: true,
      title: '雪原路标上挂着的求救漂流瓶',
      text: '被风雪吹弯的指示牌下晃着一个塑料矿泉水瓶，里面塞着一张画满箭头的牛皮纸，标注着一处未启封的应急补给箱。',
      choices: [
        { label: '谨慎绕行侧翼核实并挖出补给箱', desc: '白捡罐头与线索碎片！', apply: { items: ['pork_can', 'clue_fragment', 'flare'], san: 10 } },
        { label: '警惕陷阱只远距离拍下箭头坐标', desc: '安全拿到线索。', apply: { items: ['clue_fragment'], san: 6 } }
      ]
    },
    {
      id: 'ev_x_road_station', phase: 'deep', genre: 'road', weight: 8, unique: true,
      title: '极地补给站黑吃黑交易局',
      text: '废弃服务区里一群持棍汉子想用掺了水的假柴油换你的消炎药，身后阴影里还蹲着两个放暗哨的同伴。',
      choices: [
        { label: '甩烟雾弹瞬间突围反顺走他们真油桶', desc: '刺激反转！大赚柴油与零件。', req: { item: 'smoke_bomb' }, apply: { removeItem: 'smoke_bomb', items: ['diesel_can', 'diesel_can', 'copper_coil'], san: 18 } },
        { label: '先亮出硬家伙震慑后再公平交易', desc: '零消耗稳拿燃料。', apply: { items: ['diesel_can', 'biscuit'], san: 12 } }
      ]
    },
    {
      id: 'ev_x_road_train', phase: 'extreme', genre: 'road', weight: 8, unique: true,
      title: '冰原上缓缓驶过的幽灵破冰列车',
      text: '死寂的原野突然响起低沉汽笛！一列焊满装甲铲的绿皮列车亮着温暖黄灯从地平线滑过，广播里循环播报着车票交换条件。',
      choices: [
        { label: '用一枚线索碎片换取车厢补给大礼包', desc: '满满一袋稀缺好货！', apply: { items: ['wagyu', 'battery', 'antibiotic', 'warm_tube'], san: 22, hygge: 20 } },
        { label: '只跟车抄录他们的前线气象与铁路图', desc: '真相破译大幅推进！', apply: { items: ['clue_fragment', 'clue_fragment'], faction: { shield: 12 }, san: 14 } }
      ]
    },

    // ================= 科幻气象阴谋 / 微奇异规则扩充 =================
    {
      id: 'ev_x_sci_sun_dim', phase: 'deep', genre: 'scifi', weight: 9, unique: true,
      title: '太阳亮度读数呈精确阶梯跳变',
      text: '你拿着自制光敏表连续记录三天，发现正午日光并非逐渐变弱，而是像有人扭动旋钮一样每隔 24 小时精确下降 4.0%！',
      choices: [
        { label: '比对历史日志锁定天幕干扰源', desc: '寒潮真相大跨步推进！', apply: { items: ['clue_fragment', 'clue_fragment'], san: 10, strange: 10 } },
        { label: '把数据封进保密袋专心顾好自己小窝', desc: '不瞎操心，身心舒坦。', apply: { san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_x_sci_key_brawl', phase: 'extreme', genre: 'scifi', weight: 9, unique: true,
      title: '抢夺“气候逆转密钥”三方混战',
      text: '信号塔废墟下爆出红光！银服清理队、铁狼帮与零度教正在暴雪里疯抢一枚泛着蓝光的加密硬盘盒。',
      choices: [
        { label: '等三方两败俱伤后滑下抢走密钥黑匣子', desc: '终极真相铁证到手！', apply: { items: ['black_box', 'anomaly_core', 'clue_fragment'], hp: -8, san: 22, faction: { shield: 15 } } },
        { label: '乘乱偷走外围电池箱与装备潇洒撤离', desc: '零风险满载而归。', apply: { items: ['battery', 'battery', 'pcb_board'], san: 14 } }
      ]
    },
    {
      id: 'ev_x_weird_white_figure', phase: 'deep', genre: 'weird', weight: 8, unique: true,
      title: '积雪表面多出一串无回程单行脚印',
      text: '你从热成像猫眼往下看，雪地里出现一串赤脚脚印直通你单元门口，走到门垫前凭空消失，既没有进去也没有退回。',
      choices: [
        { label: '锁死双重气密阀用强光扫射门廊', desc: '异常消散，留下一块微温琥珀。', apply: { items: ['amber_fossil'], battery: -6, strange: 10, san: -4 } },
        { label: '隔着窗户默念规则绝不低头数脚印', desc: '守住心神，无事发生。', apply: { san: 6, strange: 4 } }
      ]
    },
    {
      id: 'ev_x_weird_bell', phase: 'extreme', genre: 'weird', weight: 8, unique: true,
      title: '零下六十度风声里的旧校园下课铃',
      text: '整座城市寂静无声，午夜窗外却清清楚楚飘来一段生锈广播里的下课铃声，紧接着是无数看不见的人齐声欢呼。',
      choices: [
        { label: '戴上降噪耳机窝进暖被里看喜剧压惊', desc: '暖屋护体！SAN 狂回。', apply: { san: 18, hygge: 20, strange: 6 } },
        { label: '强行集中精神解析铃声里的暗码', desc: '触发脑域震荡与觉醒契机！', apply: { san: -10, bodyLoad: 14, items: ['clue_fragment'], awakenRandom: true } }
      ]
    },
    {
      id: 'ev_x_weird_warm_coin', phase: 'mid', genre: 'weird', weight: 8, unique: true,
      title: '门垫下凭空出现的 37℃ 旧铜币',
      text: '清扫门廊时，一枚刻着模糊霜纹的铜币在零下四十度的雪里保持着刚好 37℃ 的体温，握在掌心竟让人心神宁静。',
      choices: [
        { label: '收进贴身口袋当作护身幸运物', desc: '心情安宁并微幅提升异能共鸣。', apply: { san: 16, hygge: 16, bodyLoad: 6, strange: 6 } },
        { label: '带回工作台测算能量波动', desc: '提取出一条高价值线索碎片！', apply: { items: ['clue_fragment'], san: 8, strange: 8 } }
      ]
    },

    // ================= 生存保底与日常暖心爽点（提升中后期流畅度） =================
    {
      id: 'ev_x_supply_drop', phase: 'mid', genre: 'hardcore', weight: 10,
      title: '高空残余运输机抛下的应急伞包',
      text: '一朵橘红色降落伞挂在对面楼顶天线上，下面吊着防水物资袋，风雪正好遮住大半视线。',
      choices: [
        { label: '趁风雪掩护敏捷取回物资袋', desc: '稳定补充食物、饮水与药品！', apply: { items: ['pork_can', 'bottled_water', 'ibuprofen'], bodyTemp: -4, san: 12 } },
        { label: '先观察半小时确定没人埋伏再去捡', desc: '绝对安全拿到保底口粮。', apply: { items: ['biscuit', 'bottled_water'], san: 8 } }
      ]
    },
    {
      id: 'ev_x_sunny_noon', phase: 'deep', genre: 'hardcore', weight: 9,
      title: '难得放晴的极寒午后光伏大回血',
      text: '暴风雪罕见歇了半天，苍白却锐利的阳光洒满窗台光伏板，蓄电池充电指示灯疯狂闪烁绿光！',
      choices: [
        { label: '趁机晒干被褥满电充能并喝杯热可可', desc: '电量、心情与健康全部大回血！', apply: { battery: 38, wet: -40, san: 18, hygge: 20 } },
        { label: '边晒太阳边修补门框密封条', desc: '防爆门耐久回复！', apply: { battery: 26, doorArmor: 28, san: 12 } }
      ]
    },
    {
      id: 'ev_x_ice_fish', phase: 'deep', genre: 'hardcore', weight: 8,
      title: '公园人工湖破冰钓获意外肥鱼',
      text: '你在背风冰面上凿开一个圆洞，不到二十分钟浮漂猛地一沉，竟拉上一条活蹦乱跳的大肥鱼！',
      choices: [
        { label: '回家立刻炖一锅奶白热鱼汤', desc: '营养与幸福感爆炸！', apply: { food: 35, water: 20, san: 22, hygge: 26, hp: 10 } },
        { label: '拿半条鱼去黑市换几块电池', desc: '补充急需电力。', apply: { food: 18, battery: 28, cash: 4000, san: 12 } }
      ]
    },
    {
      id: 'ev_x_bunker_repair', phase: 'extreme', genre: 'hardcore', weight: 8,
      title: '极寒金属脆裂预警与紧急养护',
      text: '室外逼近零下七十度，阳台合页发出清脆咔嚓声。趁尚未损坏，赶紧涂上防冻油脂并紧固螺栓。',
      choices: [
        { label: '细致检修并加装双层密封胶', desc: '门甲耐久恢复，室内温度更稳。', apply: { doorArmor: 35, roomTemp: 4, san: 12 } },
        { label: '顺手把废金属拆成备用电池组件', desc: '小补电量。', apply: { battery: 24, san: 6 } }
      ]
    },
    {
      id: 'ev_x_neighbor_trade', phase: 'mid', genre: 'neighbor', weight: 9,
      title: '沉默退伍老兵敲门以物易物',
      text: '住你斜对门的老兵平日从不参与群聊，此刻只在门缝塞进一张纸条：愿用干净柴油与零件换一盒退烧药或热水。',
      choices: [
        { label: '慷慨赠予饮水换取老兵友情与柴油', desc: '可靠盟友！大幅降低夜袭概率！', req: { item: 'bottled_water' }, apply: { removeItem: 'bottled_water', items: ['diesel_can', 'steel_plate'], neighborHate: -20, faction: { shield: 12 }, san: 16 } },
        { label: '礼貌互换信息并留下联系方式', desc: '稳赚内鬼线索与安心感。', apply: { moleClue: 1, san: 10 } }
      ]
    },
    {
      id: 'ev_x_cat_gift', phase: 'mid', genre: 'pet', weight: 8,
      title: '雪夜门口多了一颗发光玻璃珠',
      text: '早上打开监视器，一只受过你接济的流浪动物竟在门垫上叼放了一块奇怪的微温结晶，眨眨眼消失在风雪里。',
      choices: [
        { label: '收下礼物并给门外留一碗温水', desc: '收获异象结晶与极高幸福感！', apply: { items: ['amber_fossil'], san: 20, hygge: 22 } },
        { label: '直接放进工作台研究成因', desc: '拿到线索碎片。', apply: { items: ['clue_fragment'], san: 12 } }
      ]
    },
    {
      id: 'ev_x_mutation_echo', phase: 'extreme', genre: 'weird', weight: 8,
      title: '体内冰晶共鸣：纯粹 vs 畸变的抉择',
      text: '极寒峰值与你的神经频段完全同步，只要轻轻一念就能吸收整条走廊的寒气，代价是皮肤表面浮现一层淡蓝霜纹。',
      choices: [
        { label: '欣然接纳进化！迈向异象飞升', desc: '畸变与体载大涨，开启特殊飞升结局线！', apply: { mutation: 26, bodyLoad: 18, awakenRandom: true, san: 6 } },
        { label: '守住温暖体温与人性底线', desc: '畸变清退，理智与幸福感回归。', apply: { mutation: -18, san: 20, hygge: 18 } }
      ]
    },
    {
      id: 'ev_x_aurora_banquet', phase: 'extreme', genre: 'slap', weight: 8, unique: true,
      title: '极光满天夜的顶配私享火锅宴',
      text: '城市在零下六十八度里陷入死寂，绿紫极光在防弹玻璃外无声流淌。你摆上最后一份现熬羊蝎子和红酒，敬自己活成了末日天花板。',
      choices: [
        { label: '不炫耀不发群，独享极致的安静奢靡', desc: '理智幸福爆满，直通安逸享乐神结局！', apply: { san: 35, hygge: 40, hp: 12, food: 25, water: 20 } },
        { label: '顺手拍张无定位剪影发黑市炫耀', desc: '全场惊呼！声望与爽感双丰收。', apply: { san: 26, hygge: 28, faction: { hearth: 15 }, neighborHate: 8 } }
      ]
    },
    {
      id: 'ev_x_warlord_banner', phase: 'extreme', genre: 'lord', weight: 8, unique: true,
      title: '三个避难所代表齐声请求你挂旗统领',
      text: '历经数十日严寒洗礼，周围存活的三个聚落推举代表冒雪前来，递上各自仓库钥匙，愿奉你的钢铁安全屋为最高中枢！',
      choices: [
        { label: '接下盟主旗帜颁布统一配给法典', desc: '阵营声望暴涨！直通寒原领主结局！', apply: { faction: { shield: 28, hearth: 28 }, san: 26, hygge: 22 } },
        { label: '只做绝对中立的能源与情报庄家', desc: '不担包袱只收厚礼。', apply: { cash: 25000, items: ['pcb_board', 'antibiotic'], san: 20 } }
      ]
    },
    {
      id: 'ev_x_truth_terminal', phase: 'deep', genre: 'scifi', weight: 9,
      title: '加密卫星数据包终于完成校验',
      text: '你从旧设备里导出的残片突然拼合出完整校验码，寒潮背后那只看不见的手露出了清晰轮廓。',
      choices: [
        { label: '全力破译拼图向真相发起最后冲刺', desc: '线索进度大幅跃升！', apply: { items: ['black_box', 'clue_fragment'], san: 16 } },
        { label: '复制一份交给守望者换取硬核补给', desc: '收获电池与药品并提升阵营关系。', apply: { battery: 30, items: ['antibiotic', 'pork_can'], faction: { shield: 16 }, san: 12 } }
      ]
    },
    {
      id: 'ev_x_cozy_bath_night', phase: 'mid', genre: 'slap', weight: 9,
      title: '零下四十度夜里放满一浴缸热水',
      text: '你拉上遮光帘点起香薰，蒸汽把浴室玻璃染成温暖乳白。门外狂风怒号，你却把吹风机开到热风档吹干头发。',
      choices: [
        { label: '闭眼享受这穿越地狱的极乐半小时', desc: '大幅恢复健康、理智与幸福感！', apply: { hp: 10, san: 22, hygge: 28, wet: -40, bodyTemp: 1.0 } },
        { label: '泡完澡顺便听会儿老歌整理物资', desc: '回精力回理智。', apply: { san: 16, hygge: 18, energy: 20 } }
      ]
    },
    {
      id: 'ev_x_diesel_cache', phase: 'early', genre: 'hardcore', weight: 9,
      title: '地下车库柱子后发现未启封备用油桶',
      text: '物业维修工灾前随手藏在杂物间的一箱负五十号柴油与一袋炭块，居然没人发现！',
      choices: [
        { label: '迅速悄悄搬回安全屋补足能源底牌', desc: '电量与燃煤储备大涨！', apply: { battery: 25, items: ['diesel_can', 'coal_bag'], san: 14 } },
        { label: '顺手把周围打扫干净不留一丝痕迹', desc: '绝对隐蔽，仇恨清零。', apply: { items: ['diesel_can'], neighborHate: -10, san: 10 } }
      ]
    }
  ];

  EXTRA_EVENTS.forEach(ev => HC3.EVENTS.push(ev));
  HC3.EXTRA_EVENT_COUNT = EXTRA_EVENTS.length;
})(window);
