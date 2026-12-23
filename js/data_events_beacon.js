// 《寒潮末日模拟器 v12.5》30 个深寒极限、暖灯群像与黎明灯塔事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const BEACON_EVENTS = [
    // === 筹备期：灯塔筑基（6 个）===
    {
      id: 'ev_bc_prep_blanket_sale', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '家纺城撤柜的澳洲羊毛厚被',
      text: '商场撤店清仓，原价两千多的双层重磅羊毛被只卖三百出头。你一摸那厚实蓬松的手感，当场决定给沙发和床各配一条。',
      choices: [
        { label: '果断抱走两条，睡眠幸福感拉满', apply: { cash: -650, hygge: 22, san: 16, roomTemp: 1 } },
        { label: '买一条顺带收一打厚毛袜', apply: { cash: -350, hygge: 16, san: 12, hp: 5 } }
      ]
    },
    {
      id: 'ev_bc_prep_canned_street', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '临街小超市甩卖临期肉罐头',
      text: '店主急着回老家，货架最下排堆着两箱品相完好的 午餐肉与红烧牛肉罐头，保质期还足足有一年半。',
      choices: [
        { label: '整箱搬回仓库压舱底', apply: { cash: -900, items: ['pork_can', 'pork_can'], food: 18 } },
        { label: '挑最划算的牛肉罐头留足现金', apply: { cash: -400, items: ['pork_can'], san: 10 } }
      ]
    },
    {
      id: 'ev_bc_prep_solar_lamp', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '露营博主转手的手摇充电营灯',
      text: '一盏既能太阳能蓄电又能手摇应急发电的暖黄营灯，挂在安全屋玄关里就像一座小小的室内灯塔。',
      choices: [
        { label: '收入囊中打造零停电焦虑照明', apply: { cash: -320, battery: 12, hygge: 16, san: 14 } },
        { label: '顺带把配套备用电池也打包带走', apply: { cash: -600, items: ['battery'], battery: 16 } }
      ]
    },
    {
      id: 'ev_bc_prep_radio_club', phase: 'prep', weight: 5, unique: true, genre: 'truth',
      title: '业余无线电爱好者送的频率表',
      text: '同小区一位戴眼镜的程序员听说你在找应急收音机，爽快分享了一张手抄的全城应急短波与气象播报频率表。',
      choices: [
        { label: '道谢收下并细心塑封进工具箱', apply: { causeProgress: 5, items: ['clue_fragment'], san: 12 } },
        { label: '请他喝杯热奶茶顺便聊聊供电方案', apply: { battery: 10, san: 16, hygge: 12 } }
      ]
    },
    {
      id: 'ev_bc_prep_honey_jar', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '山货摊最后两罐百花纯蜂蜜',
      text: '金黄透亮的蜂蜜在秋阳下像液态琥珀，寒夜里舀一勺冲进温水，既能瞬间回糖还能安抚紧绷了一整天的神经。',
      choices: [
        { label: '两罐全收锁进储物格', apply: { cash: -300, food: 14, hygge: 20, san: 16 } },
        { label: '先泡一大杯犒劳辛苦搬砖的自己', apply: { san: 18, hygge: 20, energy: 12 } }
      ]
    },
    {
      id: 'ev_bc_prep_door_seal', phase: 'prep', weight: 5, unique: true, genre: 'prep',
      title: '装修队遗忘在楼道的加厚发泡条',
      text: '业主群里喊了三天没人认领，物业直接让你顺走处理。用来填满入户门框最后一道毫米级缝隙再合适不过。',
      choices: [
        { label: '连夜贴严实防风隔音再升一级', apply: { doorArmor: 16, roomTemp: 1, san: 12 } },
        { label: '分一半给窗框做双重保温', apply: { roomTemp: 2, hygge: 14, san: 10 } }
      ]
    },

    // === 初寒期：灯塔初亮（6 个）===
    {
      id: 'ev_bc_early_blackout_cheer', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '全城停电那一刻只有你家灯带微亮',
      text: '窗外整排高楼刷地一下黑成剪影，业主群瞬间炸锅，你却靠着遮光帘后的双回路储能墙稳稳续上了桌上的暖黄小灯。',
      choices: [
        { label: '戴上耳机看电影彻底享受这份底气', apply: { hygge: 24, san: 22 } },
        { label: '冷静检查蓄电池放电功率优化续航', apply: { battery: 10, san: 14 } }
      ]
    },
    {
      id: 'ev_bc_early_snow_ruler', phase: 'early', weight: 6, unique: true, genre: 'truth',
      title: '窗外积雪半夜飙升破二十厘米',
      text: '你在窗台立的小尺子短短六小时就被白雪吞没一半，异常降雪速度远远超出历史气象极值记录。',
      choices: [
        { label: '把实测数据记进真相观测档案', apply: { causeProgress: 6, san: 10 } },
        { label: '顺手把松软顶层雪舀进来备用融水', apply: { water: 16, san: 12, hygge: 10 } }
      ]
    },
    {
      id: 'ev_bc_early_warm_noodle', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '第一晚下暴雪的番茄鸡蛋热汤面',
      text: '窗玻璃上呼呼打着冰粒，小锅里番茄化出酸甜红汤，卧上一个金黄溏心蛋，热气糊满眼镜那一刻幸福感直接溢出屏幕。',
      choices: [
        { label: '连汤带面吃个精光浑身冒暖汗', apply: { food: 18, hygge: 24, san: 18, bodyTemp: 0.4 } },
        { label: '给热气腾腾的碗沿留个低调特写', apply: { hygge: 20, san: 16 } }
      ]
    },
    {
      id: 'ev_bc_early_stray_knock', phase: 'early', weight: 5, unique: true, genre: 'social',
      title: '慌张来借打火机的隔壁实习生',
      text: '猫眼里站着个冻得鼻尖通红的小姑娘，小声说燃气灶没电打不着火，只要两根火柴就马上回去。',
      choices: [
        { label: '隔门缝递出一盒防水火柴换一份安心', apply: { neighborHate: -14, san: 18, hygge: 14 } },
        { label: '婉拒开门只隔门教她应急点火窍门', apply: { neighborHate: -6, san: 14, hygge: 10 } }
      ]
    },
    {
      id: 'ev_bc_early_ice_car', phase: 'early', weight: 5, unique: true, genre: 'prep',
      title: '小区停车场一排车轮被彻底冻住',
      text: '俯瞰楼下，那些昨晚还在群里吵着要连夜自驾逃难的邻居，今早只能对着冻成冰雕的车门干瞪眼。',
      choices: [
        { label: '庆幸自己早早把主基地建在安全屋', apply: { san: 18, hygge: 18 } },
        { label: '默默检查自家防寒载具筹备进度', apply: { energy: 10, san: 14 } }
      ]
    },
    {
      id: 'ev_bc_early_quiet_radio', phase: 'early', weight: 5, unique: true, genre: 'weird',
      title: '午夜收音机里突如其来的冰裂回音',
      text: '所有商业电台都变成雪花杂音后，某个无人频段忽然传来类似冰川深处挤压的低沉共鸣，节奏规整得像某种心跳。',
      choices: [
        { label: '记录下奇异频率推进隐藏线索', apply: { causeProgress: 7, san: 8 } },
        { label: '关掉电源享受纯粹的温暖安静', apply: { battery: 6, san: 16, hygge: 14 } }
      ]
    },

    // === 中寒期：灯塔守夜（6 个）===
    {
      id: 'ev_bc_mid_hot_drink_duel', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '业主群里晒冰水比惨被你一杯热可可终结',
      text: '群里正刷屏比谁家水管冻得更艺术，你淡淡飘过去一张热可可拉花照，配文刚烫到舌尖，整整三分钟没人敢回话。',
      choices: [
        { label: '心满意足锁屏继续窝沙发', apply: { hygge: 26, san: 22, neighborHate: 6 } },
        { label: '顺手补一句多喝热水秒变全场焦点', apply: { hygge: 20, san: 18, neighborHate: -4 } }
      ]
    },
    {
      id: 'ev_bc_mid_hearth_note', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '暖炉互助社转来的夜间路线简图',
      text: '常联系的互助社员在门外留下了标记好暗冰与伏击盲区的手绘小地图，帮你在接下来的外勤搜刮里少踩无数坑。',
      choices: [
        { label: '记牢安全通道并回赠一包干粮', apply: { energy: 14, san: 18, food: -6, hygge: 14 } },
        { label: '结合自家线索完善整片街区情报', apply: { causeProgress: 5, san: 14 } }
      ]
    },
    {
      id: 'ev_bc_mid_workshop_tune', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '暖光工作台精密校准门禁感应器',
      text: '你利用闲暇时间重新焊牢了门外陷阱的触发线路，灵敏度提升一大截，连踩在楼道边缘的试探都能瞬间捕捉。',
      choices: [
        { label: '加固防线让恶邻有来无回', apply: { doorArmor: 18, san: 16, hygge: 12 } },
        { label: '顺手检查备用储能电芯健康度', apply: { battery: 12, san: 14 } }
      ]
    },
    {
      id: 'ev_bc_mid_silver_fog', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '笼罩楼宇半腰的银白色发光冻雾',
      text: '气温骤降让水汽凝成细微悬浮冰晶，整栋楼仿佛飘在银色云海之上，安静得只听见屋里暖气片轻微的咔哒声。',
      choices: [
        { label: '记录大气悬浮物特征排查成因', apply: { causeProgress: 8, san: 10 } },
        { label: '拉上窗帘点香薰享受绝对治愈', apply: { hygge: 24, san: 18 } }
      ]
    },
    {
      id: 'ev_bc_mid_auction_rumor', phase: 'mid', weight: 5, unique: true, genre: 'slap',
      title: '黑市倒爷试图抬价被你一眼戳穿',
      text: '蒙面频道里有人把普通废电池包装成军规稀缺货吆喝高价，你用行话报出三个出厂参数，对方灰溜溜立刻下架撤群。',
      choices: [
        { label: '赢得满群暗中佩服稳稳立威', apply: { san: 22, hygge: 16, neighborHate: -10 } },
        { label: '趁机低价抄底一件真正实用的配件', apply: { items: ['copper_coil'], cash: 600, san: 14 } }
      ]
    },
    {
      id: 'ev_bc_mid_diary_spark', phase: 'mid', weight: 5, unique: true, genre: 'cozy',
      title: '在热毯里写下极寒第半程小结',
      text: '回看前几周的物资账本和气温曲线，你惊讶地发现自己不但稳稳活着，日子还越过越舒坦，忍不住给自己点了个赞。',
      choices: [
        { label: '开心复盘给自己加一碗夜宵', apply: { hygge: 24, san: 20, energy: 10 } },
        { label: '标出下半程最关键的破局节点', apply: { causeProgress: 5, san: 16, hygge: 12 } }
      ]
    },

    // === 深寒期：深寒灯火（6 个）===
    {
      id: 'ev_bc_deep_blue_ice', phase: 'deep', weight: 6, unique: true, genre: 'weird',
      title: '玻璃外凝结出如同蓝宝石般的厚冰',
      text: '持续零下五十度的极寒让窗外结霜层厚达数厘米，透进来的微弱天光被折射成梦幻深蓝，整间安全屋像海底潜艇。',
      choices: [
        { label: '享受这份深海潜艇般的绝对安全感', apply: { hygge: 28, san: 24 } },
        { label: '测量冰层厚度校核冷潮衰减斜率', apply: { causeProgress: 10, san: 12 } }
      ]
    },
    {
      id: 'ev_bc_deep_pet_sentry', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '毛孩子深夜叼来你遗忘的暖手宝',
      text: '你正靠在沙发上犯困，它哒哒哒跑过来把充电暖手宝轻轻顶到你手心，黑曜石般的眼睛里写满了快捂暖吧。',
      choices: [
        { label: '感动得紧紧抱住一起蹭暖炉', apply: { san: 26, hygge: 28, hp: 8 } },
        { label: '奖励一小块温热肉干超级加倍', apply: { food: -4, san: 22, hygge: 30 } }
      ]
    },
    {
      id: 'ev_bc_deep_wind_quiet', phase: 'deep', weight: 6, unique: true, genre: 'truth',
      title: '暴风雪骤停后诡异的三分钟真空寂静',
      text: '持续呼啸几昼夜的狂风在零点整突然归零，世界安静得能听见自己心跳，远方云层尽头闪过一道微弱冷光。',
      choices: [
        { label: '抓紧窗口记录电磁与气压异常值', apply: { causeProgress: 11, items: ['clue_fragment'] } },
        { label: '屏息检查门窗锁栓确保万无一失', apply: { doorArmor: 16, san: 16, hygge: 14 } }
      ]
    },
    {
      id: 'ev_bc_deep_lamb_hotpot', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '极寒峰值的滚烫滋补暖锅夜',
      text: '室外温度计已经快爆表冻僵，你却支起小锅慢炖了一煲热气冲天的滋补浓汤，每一口下去都像把太阳咽进了肚子里。',
      choices: [
        { label: '大快朵颐把严寒彻底踩在脚下', apply: { food: 22, hygge: 30, san: 24, hp: 10 } },
        { label: '留半锅明天继续享受恒温幸福', apply: { food: 14, hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_bc_deep_rival_retreat', phase: 'deep', weight: 5, unique: true, genre: 'slap',
      title: '宿敌远远望见灯火通明转身撤走',
      text: '监控镜头扫过积雪覆盖的街口，那伙曾放狠话要抢空你仓库的混混停在百米外看了很久，最终默默低头转身离开了。',
      choices: [
        { label: '不战而屈人之兵，爽感拉满', apply: { neighborHate: -16, san: 24, hygge: 20 } },
        { label: '顺手把剩余陷阱状态调至最佳', apply: { doorArmor: 14, san: 16 } }
      ]
    },
    {
      id: 'ev_bc_deep_mutation_calm', phase: 'deep', weight: 5, unique: true, genre: 'weird',
      title: '狂乱低语在暖灯前化作柔和星尘',
      text: '寒夜最深处，曾经令人不安的耳鸣突然变得清澈透亮，你清晰地感觉到自己的理智与异能达成了前所未有的平衡。',
      choices: [
        { label: '稳稳守住人性锚点迎接黎明', apply: { san: 26, hygge: 22, hp: 8 } },
        { label: '顺势凝练更高层次的异能共鸣', apply: { mutation: 6, causeProgress: 6, hp: 12 } }
      ]
    },

    // === 终局期：暖灯照亮黎明（6 个）===
    {
      id: 'ev_bc_ext_beacon_sync', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '全城各处幸存者灯塔相继亮起回光',
      text: '你的窗口不再是冰夜里唯一的孤灯。从南山顶到旧医院天台，一道道温暖的探照光束依次点亮，把漫长极夜撕开了口子。',
      choices: [
        { label: '接入联合频段汇交完整寒潮档案', apply: { causeProgress: 15, san: 24 } },
        { label: '在自己窗前稳稳守好这束领航光', apply: { san: 26, hygge: 26, neighborHate: -14 } }
      ]
    },
    {
      id: 'ev_bc_ext_warm_floor', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '阳光第一次晒透客厅整条木地板',
      text: '那块被寒霜统治了几十天的窗边角落终于重新变得暖烘烘，你脱掉厚拖鞋踩上去，忍不住发出一声长长的满足叹息。',
      choices: [
        { label: '趴在暖光里享受熬过末日的巅峰时刻', apply: { hygge: 30, san: 28, hp: 12 } },
        { label: '端起热茶静待终章揭晓', apply: { san: 24, hygge: 26 } }
      ]
    },
    {
      id: 'ev_bc_ext_group_toast', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '业主群久违的欢笑刷屏',
      text: '从最开始的恐慌争吵到如今的互道平安，群里刷起一排排热气腾腾的表情包，大家约好等雪化了在楼下摆一桌长街宴。',
      choices: [
        { label: '发句春天见送上最暖的祝福', apply: { neighborHate: -20, san: 26, hygge: 26 } },
        { label: '微笑截图留作这段传奇的见证', apply: { san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_bc_ext_sky_clear', phase: 'extreme', weight: 5, unique: true, genre: 'truth',
      title: '气温曲线第一次稳定拐头向上',
      text: '看着面板上那条冰蓝色折线终于停止俯冲、缓缓爬向暖色区域，你知道这场属于智者与勇者的寒冬大考已经通关。',
      choices: [
        { label: '定格最后一份历史气候曲线报告', apply: { causeProgress: 12, san: 22 } },
        { label: '给自己一个大大的拥抱庆祝胜利', apply: { san: 28, hygge: 28, hp: 10 } }
      ]
    },
    {
      id: 'ev_bc_ext_memory_box', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '封存一盒留给未来的寒潮纪念物',
      text: '你把半张旧车票、一枚温热电池壳和写满心得的生存笔记一起放进小铁盒，仿佛为这一场轰轰烈烈的冬日画上了诗意句号。',
      choices: [
        { label: '盖好盒盖满怀期待推开新世界', apply: { hygge: 30, san: 26, causeProgress: 6 } },
        { label: '再附上一句下一轮也要过得这么暖', apply: { san: 26, hygge: 28, energy: 14 } }
      ]
    },
    {
      id: 'ev_bc_ext_dawn_anthem', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '穿过冰封屋檐的温柔黎明号角',
      text: '第一阵不再刺骨的晨风掠过城市上空，融雪滴答作响，远方天际金碧辉煌。你从容站在防爆门内，迎接属于自己的终局加冕。',
      choices: [
        { label: '笑着迈步走进全新纪元', apply: { san: 30, hygge: 30, hp: 14 } },
        { label: '回望这盏长明暖灯深深致敬', apply: { hygge: 30, san: 28, causeProgress: 6 } }
      ]
    }
  ];

  HC3.EVENTS.push(...BEACON_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
