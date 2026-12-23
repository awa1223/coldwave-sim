// 《寒潮末日模拟器 v5.5》32 个 reqFlag 后续连锁连续剧 + 6 大成因专属终局剧情库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const SEQUEL_EVENTS = [
    // === 1. reqFlag Act-2 / Act-3 后续连锁连续剧（18 个）===
    {
      id: 'ev_sq_ex_aftermath', phase: 'deep', weight: 9, unique: true, genre: 'slap',
      reqFlag: 'ex_family_shattered',
      title: '【连锁】讨债亲戚的彻底崩盘与群聊社死',
      text: '被你拉黑一周后，那个亲戚竟然偷拿业委会的喇叭在楼道哭嚎说自己冻得脚趾发紫，还试图造谣你私藏发电机。结果整栋楼早就被你拿捏得死死的。',
      choices: [
        { label: '匿名甩出他寒潮前嘲笑囤货的聊天记录', apply: { san: 24, hygge: 22, neighborHate: -20, groupFlex: 1, flag: 'ex_family_finished' } },
        { label: '懒得理会，开着地暖顺手炖一锅热汤压压惊', apply: { hygge: 24, san: 18, bodyTemp: 0.6 } }
      ]
    },
    {
      id: 'ev_sq_container_loyalty', phase: 'deep', weight: 9, unique: true, genre: 'slap',
      reqFlag: 'container_boss_owned',
      title: '【连锁】前黄牛头子的秘密冷库孝敬',
      text: '被你收服的货运头子冒着白毛风把钥匙塞进门缝，表示自己在港口还留着一个没动过的保温应急箱，全当给大佬交的投名状。',
      choices: [
        { label: '大方收下，顺便赏他两包自热饭巩固忠心', apply: { items: ['wagyu', 'diesel_can', 'steel_plate'], faction: { hearth: 16 }, san: 20 } },
        { label: '把货全折算成黑市硬通货与线索', apply: { cash: 5500, items: ['clue_fragment'], san: 16 } }
      ]
    },
    {
      id: 'ev_sq_captain_collapse', phase: 'extreme', weight: 13, unique: true, genre: 'slap',
      reqFlag: 'captain_fallen',
      title: '【连锁】失去队长的旧楼道向你俯首',
      text: '业委会队长彻底社死躲进地下室后，楼道各户推举两位老实住户敲门，希望以后由你制定楼内换物与夜巡规矩。',
      choices: [
        { label: '接下秩序话事权，建立安全屋互助贸易网', apply: { faction: { hearth: 28, shield: 14 }, neighborHate: -26, san: 24, hygge: 18 } },
        { label: '只收巡逻与情报服务，自己稳坐幕后房东', apply: { cash: 4800, moleClue: 1, items: ['copper_coil'], hygge: 22, san: 20 } }
      ]
    },
    {
      id: 'ev_sq_rival_retaliate', phase: 'extreme', weight: 13, unique: true, genre: 'rival',
      reqFlag: 'rival_angered',
      title: '【连锁】宿敌的最后反扑：烟雾与撬棍',
      text: '上次栽在你陷阱里的宿敌小队不甘心，趁着凌晨狂风抬着加长破门锤直扑 18 楼。可惜你的热成像早就锁定了他们的心跳频率。',
      choices: [
        { label: '全开声光警笛与滚油放电，当场反杀清场', apply: { san: 26, hygge: 20, cash: 5200, items: ['pcb_board', 'black_box'], flag: 'rival_crushed' } },
        { label: '假装门内无电诱敌深入，反手锁死楼道闸门', apply: { san: 22, doorArmor: 20, faction: { shield: 18 } } }
      ]
    },
    {
      id: 'ev_sq_mole_confess', phase: 'extreme', weight: 13, unique: true, genre: 'slap',
      reqFlag: 'mole_caught',
      title: '【连锁】内鬼的崩溃招供：幕后黑手名单',
      text: '被抓包的内鬼为了保命，颤抖着交出一张写满无线电频段与接头暗号的纸条。原来他背后早就有人在暗中收购你家的生存数据。',
      choices: [
        { label: '顺藤摸瓜端掉暗桩，缴获黑市绝版储备', apply: { items: ['battery', 'anomaly_core', 'clue_fragment'], unlockAuction: true, san: 22 } },
        { label: '将假情报顺着频段发回去，把幕后黑手遛成狗', apply: { san: 26, hygge: 20, neighborHate: -22, causeProgress: 12 } }
      ]
    },
    {
      id: 'ev_sq_bunker_king_tribute', phase: 'extreme', weight: 12, unique: true, genre: 'lord',
      reqFlag: 'bunker_king',
      title: '【连锁】寒夜供奉：排队递上的稀缺材料',
      text: '你立下的明码标价规矩成了全城公信。今天门外排队的幸存者不但老实交出铜线圈与电路板，还主动替你清除了走廊门口的冰棱。',
      choices: [
        { label: '照单全收并奖励每人半碗滚烫姜糖水', apply: { items: ['copper_coil', 'pcb_board'], faction: { hearth: 22 }, san: 20, hygge: 20 } },
        { label: '趁机加开保温夜宿席位，大赚一笔黑金', apply: { cash: 7800, hygge: 16, san: 18 } }
      ]
    },
    {
      id: 'ev_sq_floor_union_patrol', phase: 'extreme', weight: 12, unique: true, genre: 'lord',
      reqFlag: 'floor_union',
      title: '【连锁】楼道护卫队第一次全胜截击',
      text: '你组建的护卫队半夜拦下了一伙想翻窗偷电线的流浪汉，不但零伤亡，还从对方背包里搜出了未拆封的军用罐头。',
      choices: [
        { label: '论功行赏全员加餐，凝聚力飙升', apply: { faction: { hearth: 25, shield: 18 }, neighborHate: -24, san: 22, hygge: 22 } },
        { label: '审问对方来历，挖出周边高价值撤离坐标', apply: { items: ['clue_fragment', 'smoke_bomb'], causeProgress: 10, san: 18 } }
      ]
    },
    {
      id: 'ev_sq_solitary_heaven', phase: 'extreme', weight: 12, unique: true, genre: 'cozy',
      reqFlag: 'solitary_god',
      title: '【连锁】绝对清静：零下七十度的私人温泉',
      text: '整栋楼再也没人敢敲你的门。外头的极夜风声宛如催眠白噪音，你把暖光调到 2700K，泡进冒着热气的水池里听老爵士。',
      choices: [
        { label: '开一瓶压箱底红酒，享受独狼的终极奢侈', apply: { hygge: 32, san: 26, bodyTemp: 0.8 } },
        { label: '趁彻底安静写下属于自己的凛冬日记', apply: { hygge: 26, san: 24, causeProgress: 8 } }
      ]
    },
    {
      id: 'ev_sq_bath_spa', phase: 'deep', weight: 8, unique: true, genre: 'cozy',
      reqFlag: 'bath_ritual',
      title: '【连锁】蒸汽与香氛：自制极寒汗蒸房',
      text: '有了上回泡澡的灵感，你把热水余汽与尤加利精油结合，硬生生在 1802 卫生间里复刻出了星级酒店级恒温汗蒸体验。',
      choices: [
        { label: '彻底排汗放松，驱散一切积攒的寒气', apply: { hygge: 28, san: 24, bodyTemp: 1.0, hp: 10 } },
        { label: '发张雾气缭绕的脚丫特写匿名气哭邻居', apply: { hygge: 22, san: 20, groupFlex: 1, neighborHate: 5 } }
      ]
    },
    {
      id: 'ev_sq_eco_harvest', phase: 'extreme', weight: 12, unique: true, genre: 'cozy',
      reqFlag: 'eco_pioneer',
      title: '【连锁】冰河纪里的第一顿鲜蔬盛宴',
      text: '你扩建的阳台微菜园迎来了大丰收。脆嫩的小油菜、蒜苗和罗勒叶绿得发亮，在全城连根干草都找不到的日子里宛如奇迹。',
      choices: [
        { label: '全摘下来配雪花和牛涮一锅顶配翡翠火锅', apply: { food: 26, hygge: 30, san: 26, bodyTemp: 0.6 } },
        { label: '打包两份拿去黑市换回珍贵电路板与线索', apply: { items: ['pcb_board', 'clue_fragment'], cash: 3800, san: 18 } }
      ]
    },
    {
      id: 'ev_sq_radio_duet', phase: 'extreme', weight: 12, unique: true, genre: 'cozy',
      reqFlag: 'radio_friend',
      title: '【连锁】跨城频率：来自五十公里外的合奏',
      text: '那个深夜弹肖邦的神秘朋友再次上线，还用短波传给你一份珍贵的地下热泉分布手绘图，叮嘱你无论如何活到天亮。',
      choices: [
        { label: '敲击三短三长报平安，交换彼此的生存坐标', apply: { san: 26, hygge: 24, causeProgress: 12, faction: { hearth: 15 } } },
        { label: '录下这段跨城对话留存，心中涌起滚烫力量', apply: { san: 28, hygge: 26, energy: 15 } }
      ]
    },
    {
      id: 'ev_sq_aurora_signal', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      reqFlag: 'aurora_witness',
      title: '【连锁】极光折射出的隐藏摩斯闪光',
      text: '你翻看上次拍下的极光延时摄影，骤然发现翡翠色光带后面，竟有某种高空残存卫星在反复闪烁加密求救信号。',
      choices: [
        { label: '立刻用工作台解码频段，直逼真相核心', apply: { causeProgress: 20, items: ['black_box'], san: 18 } },
        { label: '将信号坐标卖给零度观测会换取巨额回报', apply: { faction: { zero: 24 }, cash: 6200, san: 14 } }
      ]
    },
    {
      id: 'ev_sq_pet_secret_stash', phase: 'deep', weight: 8, unique: true, genre: 'pet',
      reqFlag: 'pet_treasure',
      title: '【连锁】毛孩子带路发现的防空洞暗格',
      text: '尝到甜头的毛孩子又拽着你的裤脚一路小跑，停在了楼梯转角松动的消防栓盖板前，用爪子轻轻拍了两下。',
      choices: [
        { label: '撬开暗格，喜提满箱应急医疗包与电池', apply: { items: ['antibiotic', 'battery', 'heat_pad'], san: 22, hygge: 20 } },
        { label: '给小家伙封个【首席寻宝官】加餐冻干', apply: { petEvolve: true, hygge: 26, san: 26 } }
      ]
    },
    {
      id: 'ev_sq_pet_legend', phase: 'extreme', weight: 12, unique: true, genre: 'pet',
      reqFlag: 'pet_guard_win',
      title: '【连锁】楼道传说：1802 门后的神秘守卫',
      text: '几次夜袭都被你的萌宠提前粉碎后，周边几个小区竟然开始疯传 1802 养着一头能看透黑夜的雪原灵兽，连铁狼帮都不敢轻易靠近。',
      choices: [
        { label: '顺水推舟，让毛孩子在门禁镜头前霸气出镜', apply: { neighborHate: -30, hygge: 24, san: 24 } },
        { label: '低调喂它一口温牛奶，守住属于你们的温柔', apply: { hygge: 28, san: 26, bodyTemp: 0.5 } }
      ]
    },
    {
      id: 'ev_sq_pure_frost_aura', phase: 'extreme', weight: 12, unique: true, genre: 'anomaly',
      reqFlag: 'axis_pure_frost',
      title: '【连锁】纯净极境：室温与呼吸同频',
      text: '纯净路线修炼到高处，你发现自己只要心念微动，防弹玻璃内侧的冰霜就能乖乖化作一圈隔绝地狱寒意的无形气幕。',
      choices: [
        { label: '稳定维持气幕，大幅降低电力消耗并回暖', apply: { roomTemp: 4, battery: 18, san: 22, hygge: 20 } },
        { label: '借这股空明心境突破异能新一层', apply: { awakenRandom: true, san: 18, bodyLoad: 6 } }
      ]
    },
    {
      id: 'ev_sq_distort_surge', phase: 'extreme', weight: 12, unique: true, genre: 'anomaly',
      reqFlag: 'axis_distort_frost',
      title: '【连锁】畸变暴走：皮肤下的冰蓝晶脉',
      text: '极寒能量在你血管里发出轻微碎裂声。你已经完全感受不到零下六十度的刺痛，但镜中那双冰冷的瞳孔正在冷笑。',
      choices: [
        { label: '彻底接纳畸变力量，直冲【永夜新神】', apply: { mutation: 26, hp: 16, bodyTemp: 1.2, san: -10, items: ['anomaly_core'] } },
        { label: '立刻冲进热水浴缸强行压制躁动晶脉', apply: { mutation: -10, san: 16, hygge: 18 } }
      ]
    },
    {
      id: 'ev_sq_glutton_throne', phase: 'extreme', weight: 12, unique: true, genre: 'anomaly',
      reqFlag: 'glutton_pact',
      title: '【连锁】饕餮共鸣：寒潮在你眼中化作盛宴',
      text: '你吞下的每一颗异象结晶都在体腔内共振。当别人在雪夜里瑟瑟发抖时，你竟然能直接呼吸极寒气浪来填补体力。',
      choices: [
        { label: '放开吞噬权限，体能与畸变双双飙升', apply: { mutation: 22, energy: 25, food: 30, water: 25, san: -12 } },
        { label: '只吸取微弱余波，守住人类理智底线', apply: { san: 14, hygge: 16, bodyTemp: 0.8 } }
      ]
    },
    {
      id: 'ev_sq_zero_vault', phase: 'extreme', weight: 14, unique: true, genre: 'truth',
      reqFlag: 'zero_decoded',
      title: '【连锁】零度观测会的地下秘库密钥',
      text: '凭借先前对出的暗号，你在废弃气象站外围找到了一个铭刻着银色环纹的加密箱，里面静静躺着最后的冰期观测日志。',
      choices: [
        { label: '直接破译日志，真相进度暴涨！', apply: { causeProgress: 26, items: ['black_box'], san: 18 } },
        { label: '把日志副本分送给铁盾残部共同背书', apply: { causeProgress: 18, faction: { shield: 22, zero: 15 }, san: 20 } }
      ]
    },

    // === 2. 6 大隐藏寒潮成因专属终局剧情（6 个）===
    {
      id: 'ev_cause_meteor', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'meteor',
      title: '【成因专章】黑尘暴里的微玻珠铁证',
      text: '融雪过滤桶底部沉淀出一层闪烁诡异光泽的黑色微玻珠。气象对比曲线彻底实锤：遮天蔽日的尘埃幕布源自高空陨石撞击！',
      choices: [
        { label: '封存样本并录入终极报告，大幅推进真相', apply: { causeProgress: 30, san: 22, hygge: 16 } },
        { label: '将样本交由铁盾残部广播预警', apply: { causeProgress: 22, faction: { shield: 24 }, san: 20 } }
      ]
    },
    {
      id: 'ev_cause_solar', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'solar_dim',
      title: '【成因专章】苍白日盘与蒙德极小期重演',
      text: '你透过护目镜看向中午惨白如冷光灯的太阳，仪器显示太阳辐射通量骤降近两成。一切磁暴与断电，都来自恒星自身的深沉休眠！',
      choices: [
        { label: '核对历史辐射周期，锁定太阳苏醒窗口', apply: { causeProgress: 30, san: 22, battery: 15 } },
        { label: '用全屋光伏余电稳住暖光，安静等待日出', apply: { causeProgress: 20, hygge: 26, san: 20 } }
      ]
    },
    {
      id: 'ev_cause_volcano', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'super_volcano',
      title: '【成因专章】硫磺灰雪下的地壳哀鸣',
      text: '你刮下窗台粘腻的灰黄色积雪化验，pH 值低得惊人。远方板块深处的超级火山喷发，将整颗星球拖进了漫长的硫酸气溶胶冬天！',
      choices: [
        { label: '整理酸雪成分报告，彻底揭开成因', apply: { causeProgress: 30, san: 20, items: ['pcb_board'] } },
        { label: '加固新风滤网并分享防酸雪提醒给互助社', apply: { causeProgress: 22, faction: { hearth: 22 }, san: 22 } }
      ]
    },
    {
      id: 'ev_cause_amoc', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'amoc_stop',
      title: '【成因专章】停摆的洋流与无尽湿冷',
      text: '海岸线传来的最新气象浮标残报证实，大西洋经向翻转环流已经彻底停滞。失去热输送的北半球，正在被冰雨与冻雾永恒封锁！',
      choices: [
        { label: '交叉验证浮标数据，完成终极定性', apply: { causeProgress: 30, san: 22, hygge: 16 } },
        { label: '立刻升级防潮烘暖方案，嘲笑窗外冻雾', apply: { causeProgress: 20, wet: -80, bodyTemp: 0.8, hygge: 24 } }
      ]
    },
    {
      id: 'ev_cause_weapon', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'weather_weapon',
      title: '【成因专章】精准跳变温度背后的天幕密钥',
      text: '你把每日降温曲线画在坐标纸上，惊觉那根本不是自然波动，而是整点阶梯式跳变！失控的轨道气候武器阵列，仍在云端盲目执行错误指令。',
      choices: [
        { label: '破译残存密钥信号，掀翻幕后黑幕', apply: { causeProgress: 32, items: ['black_box'], san: 24 } },
        { label: '用短波向全城发送警告，凝聚各方力量', apply: { causeProgress: 24, faction: { shield: 20, hearth: 20 }, san: 22 } }
      ]
    },
    {
      id: 'ev_cause_deepspace', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      causeId: 'deep_space',
      title: '【成因专章】静默冰点与星环凝视',
      text: '高空望远镜镜头里，地球外轨道不知何时多了一道极淡的银白星环。这股超越常理的深空寒潮，同时也在催化着人类前所未有的异能觉醒！',
      choices: [
        { label: '记录星环共振参数，定性深空异象', apply: { causeProgress: 32, mutation: 12, san: 18 } },
        { label: '敞开心神接收星环余波，冲击异能巅峰', apply: { causeProgress: 22, mutation: 18, awakenRandom: true, san: 10 } }
      ]
    },

    // === 3. 强化氛围、工作台与业主群冷门彩蛋（8 个）===
    {
      id: 'ev_fl_workbench_genius', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '灵光一闪：工作台高效改装',
      text: '你在整理散落线材时突然想到一套串联降耗接法，不仅让小电器跑得更稳，还顺手拼出了一块备用蓄电组件。',
      choices: [
        { label: '立刻焊好接入主回路，电量上限回春', apply: { battery: 22, items: ['copper_coil'], san: 16 } },
        { label: '做成便携充电宝留给外勤搜打撤用', apply: { items: ['battery'], san: 14, hygge: 10 } }
      ]
    },
    {
      id: 'ev_fl_group_meme_war', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '业主群斗图大赛：你的表情包封神',
      text: '停电闲得发慌的邻居们在群里互怼，结果不知谁甩出一张冻得鼻涕结冰的惨照。你默默在相册里翻出了自家猫趴在暖气片上翻肚皮的照片。',
      choices: [
        { label: '配文“今天有点闷热”，精准引爆全群', apply: { groupFlex: 1, san: 20, hygge: 22, neighborHate: 12 } },
        { label: '发张白开水照片装穷潜水，安全第一', apply: { neighborHate: -16, san: 12 } }
      ]
    },
    {
      id: 'ev_fl_hotpot_smell', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '牛油红汤：隔着三道密封条的罪恶香气',
      text: '零下五十多度的晚上，整个小区死气沉沉，唯独你家砂锅里滚着肥牛卷、毛肚与响铃卷。空气净化器开到最大档，还是藏不住那股幸福味道。',
      choices: [
        { label: '大口炫完再喝冰可乐，体验极致冰火反差', apply: { food: 22, hygge: 28, san: 24, bodyTemp: 0.7 } },
        { label: '顺手捞两片肥牛赏给守门功臣毛孩子', apply: { hygge: 26, san: 24, adoptPet: true } }
      ]
    },
    {
      id: 'ev_fl_scrap_drone', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '迫降窗台的微型侦察无人机',
      text: '一阵横风把一台没电的民用无人机吹进了你的防盗窗格。拆开存储卡，竟然拍着附近街区完整的物资点分布图。',
      choices: [
        { label: '导出地图并拆下无刷电机与电路板', apply: { items: ['pcb_board', 'clue_fragment'], san: 16 } },
        { label: '修好换上新电池，留着当高空预警眼线', apply: { moleClue: 1, battery: 10, san: 18 } }
      ]
    },
    {
      id: 'ev_fl_old_letter', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '旧棉服口袋里的百元钞与便利贴',
      text: '翻出压箱底的加厚羽绒服时，摸出一张皱巴巴的纸钞和去年冬天写给自己的小纸条：今年一定要对更好的人好一点，对更好吃的饭更认真一点。',
      choices: [
        { label: '把纸条贴在门内侧，当成穿越凛冬的护身符', apply: { san: 18, hygge: 20, cash: 500 } },
        { label: '立刻下单一份热乎乎的零食庆祝这份好运', apply: { hygge: 18, food: 12, san: 14 } }
      ]
    },
    {
      id: 'ev_fl_blackmarket_drop', phase: 'deep', weight: 6, unique: true, genre: 'faction',
      title: '电梯井吊篮：无声夜市的闪电交易',
      text: '凌晨两点，停运的电梯井里竟然垂下一根粗尼龙绳，挂着个贴满荧光胶带的保温桶，里面附着黑市老板的闪电特惠清单。',
      choices: [
        { label: '趁机拿下急需的电池与医疗罐头', apply: { items: ['battery', 'antibiotic'], cash: -1500, unlockAuction: true, san: 14 } },
        { label: '塞进一块冗余铜线换回一条线索碎片', apply: { items: ['clue_fragment'], cash: 2400, san: 14 } }
      ]
    },
    {
      id: 'ev_fl_door_frost_art', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '冰花博物馆：窗外是画，窗内是春',
      text: '真空三层玻璃外缘凝结出宛如羽毛与森林的绝美冰花。你伸出手掌贴在玻璃内侧，指尖触到的却全是融融的暖意。',
      choices: [
        { label: '安静欣赏五分钟，感叹当年提前加固太明智', apply: { hygge: 26, san: 24 } },
        { label: '顺手检测玻璃温差与密封胶条状态', apply: { roomTemp: 2, san: 16 } }
      ]
    },
    {
      id: 'ev_fl_survivor_toast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '敬那个在末日前夕咬牙准备的自己',
      text: '翻看着日志里密密麻麻的 Day -7 到 Day 30 记录，从当初孤军奋战的筹备狂，到如今温暖堡垒的主人，你忍不住对着空气轻轻举杯。',
      choices: [
        { label: '这一杯敬温暖，敬理智，也敬明天必将天亮', apply: { san: 28, hygge: 30, bodyTemp: 0.6, causeProgress: 8 } },
        { label: '把杯底余温留在心底，继续稳守防爆门', apply: { hygge: 24, san: 24, doorArmor: 20 } }
      ]
    }
  ];

  HC3.EVENTS.push(...SEQUEL_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
