// 《寒潮末日模拟器 v6.5》30 个多分支回响剧情与图鉴拓展事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const ECHO_EVENTS = [
    // === 1. v4.5 备选分支旗标回响续章（18 个）===
    {
      id: 'ev_ec_ex_trade_payoff', phase: 'deep', weight: 8, unique: true, genre: 'slap',
      reqFlag: 'ex_family_traded',
      title: '【回响】昔日亲戚又来敲门换罐头',
      text: '上次用铜线圈换走罐头的亲戚这回不敢嚎了，老老实实隔着门禁递进来一捆密封线材和一张旧储藏室图纸，求你再给两包压箱底饼干。',
      choices: [
        { label: '按极寒市价成交，继续收割稀缺材料', apply: { items: ['copper_coil', 'clue_fragment'], food: -8, san: 16, hygge: 14 } },
        { label: '直接关门立规矩：不再与你做二次交易', apply: { san: 20, neighborHate: -10, hygge: 16 } }
      ]
    },
    {
      id: 'ev_ec_captain_blackmail', phase: 'extreme', weight: 12, unique: true, genre: 'slap',
      reqFlag: 'captain_extorted',
      title: '【回响】业委会队长乖乖交出最后暗格',
      text: '捏在手里的截图比撬棍管用一百倍。曾经不可一世的队长如今低声下气送来配电间总控卡，只求你别在群里公开那晚的监控画面。',
      choices: [
        { label: '收下总控卡掌握全楼电路开关', apply: { battery: 26, items: ['pcb_board', 'keycard'], san: 22, hygge: 18 } },
        { label: '拿完钥匙顺手勒索一批备用干粮', apply: { food: 22, water: 20, cash: 3200, san: 18 } }
      ]
    },
    {
      id: 'ev_ec_captain_looted', phase: 'extreme', weight: 12, unique: true, genre: 'slap',
      reqFlag: 'captain_looted',
      title: '【回响】储水桶见底后的楼道大乱斗',
      text: '失去私藏储水桶的队长急得跳脚，居然怀疑是自己心腹偷喝了水，两人在五楼楼梯口撕打成一团，全楼吃瓜看戏。',
      choices: [
        { label: '坐山观虎斗，顺手低价收走他们丢下的物资', apply: { items: ['diesel_can', 'steel_plate'], san: 20, hygge: 20 } },
        { label: '在群里匿名带节奏，彻底消耗恶邻势力', apply: { neighborHate: -24, groupFlex: 1, san: 22 } }
      ]
    },
    {
      id: 'ev_ec_rival_framed', phase: 'extreme', weight: 12, unique: true, genre: 'rival',
      reqFlag: 'rival_framed',
      title: '【回响】铁盾残部替你端掉了宿敌窝点',
      text: '短波里传来铁盾巡逻队的捷报：多亏先前那条匿名线索，他们昨晚成功端掉了铁狼掠夺团的分仓，特意把一部分缴获分润给了线人。',
      choices: [
        { label: '低调领走分润钢板与军用电池', apply: { items: ['steel_plate', 'battery'], faction: { shield: 20 }, san: 24, hygge: 18 } },
        { label: '顺势搭上铁盾军需热线，解锁稀缺拍品', apply: { unlockAuction: true, cash: 4500, san: 20 } }
      ]
    },
    {
      id: 'ev_ec_rival_tracked', phase: 'extreme', weight: 12, unique: true, genre: 'rival',
      reqFlag: 'rival_tracked',
      title: '【回响】监听频段截获宿敌绝密补给车',
      text: '你持续监听的对讲机频道里忽然响起宿敌的运货暗号。零下六十度的暴雪夜里，他们正打算把一车物资转移进废旧地铁站。',
      choices: [
        { label: '抢先截胡暗藏的应急宝箱', apply: { items: ['warm_tube', 'black_box'], cash: 3600, san: 22 } },
        { label: '把情报卖给黑市买家稳赚一笔', apply: { cash: 6800, unlockAuction: true, san: 18 } }
      ]
    },
    {
      id: 'ev_ec_mole_double', phase: 'extreme', weight: 12, unique: true, genre: 'slap',
      reqFlag: 'mole_double_agent',
      title: '【回响】假芯片反钓出地下线人头目',
      text: '带着你塞进去的假芯片，那个内鬼把幕后上线直接引到了楼下监控死角。你从猫眼与长焦镜头里把每一张脸都拍得清清楚楚。',
      choices: [
        { label: '一键甩给铁盾残部与业主群双重收网', apply: { moleClue: 2, faction: { shield: 18, hearth: 18 }, neighborHate: -25, san: 24 } },
        { label: '敲山震虎逼对方交出黑匣子封口', apply: { items: ['black_box', 'pcb_board'], causeProgress: 16, san: 20 } }
      ]
    },
    {
      id: 'ev_ec_mole_quiet', phase: 'extreme', weight: 12, unique: true, genre: 'slap',
      reqFlag: 'mole_exposed_quiet',
      title: '【回响】冷眼旁观后的楼道大清洗',
      text: '没等你的茶凉，被你暗中曝光动静的几户恶邻已经互相咬得不可开交。原本铁板一块的觊觎者瞬间散了架。',
      choices: [
        { label: '关紧双门泡壶红茶，稳享渔翁之利', apply: { hygge: 26, san: 22, neighborHate: -18 } },
        { label: '趁乱收编两个清醒的老实邻居盯梢', apply: { moleClue: 1, faction: { hearth: 16 }, san: 18 } }
      ]
    },
    {
      id: 'ev_ec_radio_map', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      reqFlag: 'radio_triangulated',
      title: '【回响】顺着钢琴信号定位的地下观测所',
      text: '你根据信号强弱画出的交叉点指向老图书馆地下室。虽然风雪封门，但那里的短波天线还在顽强地发出微弱红光。',
      choices: [
        { label: '整理测算日志，直推寒潮真相进度', apply: { causeProgress: 18, items: ['clue_fragment'], san: 18 } },
        { label: '用加密电文向对方索取一份疫苗坐标', apply: { items: ['vaccine_box'], hygge: 16, san: 20 } }
      ]
    },
    {
      id: 'ev_ec_pet_anomaly', phase: 'extreme', weight: 12, unique: true, genre: 'pet',
      reqFlag: 'pet_anomaly_note',
      title: '【回响】毛孩子体温曲线揭开冰期谜底',
      text: '对比了整整十天的数据后，你震惊地发现每当外头极寒峰值出现，毛孩子体表的微光就会同步增强，仿佛它在抵御某种场域压制。',
      choices: [
        { label: '记录进真相档案，进度显著飙升', apply: { causeProgress: 20, petEvolve: true, san: 22 } },
        { label: '立刻停止采样，只给小家伙加厚毛毯', apply: { hygge: 28, san: 24, bodyTemp: 0.6 } }
      ]
    },
    {
      id: 'ev_ec_time_crafter', phase: 'extreme', weight: 12, unique: true, genre: 'anomaly',
      reqFlag: 'time_crafter',
      title: '【回响】时滞工坊：零失误精密焊装',
      text: '利用短暂冻结的空气与热雾，你把几块废弃主板重新焊接成了几乎零损耗的直流稳压器，整个安全屋的电流声都变得格外温顺。',
      choices: [
        { label: '接入储能墙永久减缓耗电压力', apply: { battery: 32, roomTemp: 3, san: 20, hygge: 18 } },
        { label: '高价挂进地下拍卖行换取黑金', apply: { cash: 6200, san: 18 } }
      ]
    },
    {
      id: 'ev_ec_new_self', phase: 'extreme', weight: 12, unique: true, genre: 'anomaly',
      reqFlag: 'embrace_new_self',
      title: '【回响】冰蓝瞳孔下的新纪元视野',
      text: '现在的你站在窗前，无需热成像仪就能直接看见楼道里每一缕散逸的微弱热量与风流走向。极寒不再是牢笼，而是你的主场。',
      choices: [
        { label: '深化异象共鸣，向新神王座更进一步', apply: { mutation: 20, awakenRandom: true, san: -6, bodyTemp: 1.0 } },
        { label: '用这份视野排查门窗漏风处', apply: { roomTemp: 4, doorArmor: 20, san: 18 } }
      ]
    },
    {
      id: 'ev_ec_shield_medal', phase: 'extreme', weight: 12, unique: true, genre: 'lord',
      reqFlag: 'shield_ally',
      title: '【回响】铁盾残部授衔：高危庇护所特权',
      text: '铁盾联络员冒雪送来一块磨损的金属铭牌，宣布 1802 被列入官方残余系统的优先救援与情报共享白名单。',
      choices: [
        { label: '接下铭牌，稳固全城硬核势力地位', apply: { faction: { shield: 28 }, items: ['steel_plate', 'clue_fragment'], san: 22 } },
        { label: '只要求换取一份高层封存的寒潮报告', apply: { causeProgress: 22, san: 20 } }
      ]
    },
    {
      id: 'ev_ec_hearth_legend', phase: 'extreme', weight: 12, unique: true, genre: 'lord',
      reqFlag: 'hearth_hero',
      title: '【回响】暖炉互助社的寒冬赞歌',
      text: '你那壶滚烫奶茶成了整个防空洞集市流传最广的佳话。今天互助社把大家凑出来的一批精炼建材和干粮悄悄放在了你家门口。',
      choices: [
        { label: '收下大家的心意并回赠几句暖心广播', apply: { faction: { hearth: 26 }, items: ['copper_coil', 'pork_can'], hygge: 24, san: 24 } },
        { label: '借这份威望整合周边楼道防卫线', apply: { faction: { hearth: 20, shield: 14 }, neighborHate: -28, san: 22 } }
      ]
    },
    {
      id: 'ev_ec_truth_echo', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      reqFlag: 'truth_broadcast',
      title: '【回响】短波警报引发的全城醒悟',
      text: '你播出的那段七十二小时录音像一颗火种，短短一夜之间就有四个不同的幸存者营地回电致谢，并主动传回了各自观测到的异常数据。',
      choices: [
        { label: '汇总四方实证，直冲真相终极破译', apply: { causeProgress: 28, faction: { hearth: 16, shield: 16 }, san: 26 } },
        { label: '借机会联络各营地开启稀缺物资互换', apply: { items: ['battery', 'wagyu'], cash: 4200, san: 20 } }
      ]
    },
    {
      id: 'ev_ec_secret_gate', phase: 'deep', weight: 8, unique: true, genre: 'survival',
      reqFlag: 'secret_route',
      title: '【回响】隐蔽撤离通道里的意外惊喜',
      text: '按登山日志标注的方位，你在安全屋楼下废旧管井里摸到了上一位逃难者留下的密封铁盒，里面竟有崭新的军用防寒装备与烟雾弹。',
      choices: [
        { label: '全部收入囊中备战下次外出探索', apply: { items: ['smoke_bomb', 'antibiotic', 'heat_pad'], san: 18, bodyTemp: 0.6 } },
        { label: '拆解铁盒上的通讯配件补充电池', apply: { battery: 20, items: ['copper_coil'], san: 14 } }
      ]
    },
    {
      id: 'ev_ec_peace_watch', phase: 'deep', weight: 8, unique: true, genre: 'social',
      reqFlag: 'peace_made',
      title: '【回响】楼下大爷的深夜敲管暗语',
      text: '笃、笃、笃三声轻响从暖气管传来，那是你和楼下大爷约好的安全暗号。不一会儿手机小窗跳出消息：三楼那俩人刚借着风雪溜出门了。',
      choices: [
        { label: '趁对方空虚摸清楼道内鬼底细', apply: { moleClue: 2, neighborHate: -16, san: 18 } },
        { label: '回大爷一包热姜茶表谢意，暖心互助', apply: { hygge: 22, san: 22, faction: { hearth: 14 } } }
      ]
    },
    {
      id: 'ev_ec_chef_note', phase: 'mid', weight: 8, unique: true, genre: 'cozy',
      reqFlag: 'chef_blessed',
      title: '【回响】老字号老板的秘制高汤配方',
      text: '翻开当年老板塞的袋子底层，竟然还压着一张油纸写的秘制红烧肉高汤配比。在冰天雪地的夜里，照着炖出一锅简直灵魂升天。',
      choices: [
        { label: '开火复刻一锅，享受极致 2.6x 反差爽感', apply: { food: 24, hygge: 28, san: 24, bodyTemp: 0.8 } },
        { label: '拍照留作传家宝，顺手安抚紧张情绪', apply: { san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_ec_dawn_calc', phase: 'extreme', weight: 12, unique: true, genre: 'truth',
      reqFlag: 'dawn_measured',
      title: '【回响】日出夹角测算出的解冻拐点',
      text: '经过连续数日的夹角比对，你发现白昼正在以肉眼难辨却无比坚定的速度回升。冰河并非永恒，而你已经稳稳站在黎明门槛上。',
      choices: [
        { label: '将拐点数据并入真相档案', apply: { causeProgress: 24, san: 24, hygge: 20 } },
        { label: '给整间安全屋点上最暖的灯庆祝', apply: { hygge: 30, san: 26, bodyTemp: 0.6 } }
      ]
    },

    // === 2. 高反差、冷门与终局筹备彩蛋（12 个）===
    {
      id: 'ev_ec_prep_hardware', phase: 'prep', weight: 7, unique: true, genre: 'prep',
      title: '五金批发城闭店前的最后甩卖',
      text: '老城区五金城老板准备连夜回乡下，门口堆着成箱的密封条、钢板边角料与高纯铜线，开价便宜得像白送。',
      choices: [
        { label: '果断搬走全套钢板与铜线圈', apply: { cash: -4500, items: ['steel_plate', 'copper_coil', 'pcb_board'], san: 10 } },
        { label: '手头留现金，先挑走最轻便的密封条与电池', apply: { items: ['battery'], roomTemp: 2, san: 8 } }
      ]
    },
    {
      id: 'ev_ec_prep_vet', phase: 'prep', weight: 6, unique: true, genre: 'pet',
      title: '宠物店临别托付的聪明幼猫',
      text: '寒潮倒计时最后两天，街角宠物店玻璃上贴着转让告示，一只三花小奶猫正隔着玻璃用肉垫轻拍着你的指尖。',
      choices: [
        { label: '直接抱回家加购十袋猫粮，极寒有伴了！', apply: { adoptPet: true, hygge: 20, san: 18, cash: -1200 } },
        { label: '留下一箱罐头给店员，祈祷它平安度冬', apply: { san: 12, hygge: 10 } }
      ]
    },
    {
      id: 'ev_ec_early_frost_pipe', phase: 'early', weight: 6, unique: true, genre: 'survival',
      title: '初寒警告：主水管发出金属悲鸣',
      text: '气温一夜跌破零下二十度，走廊里的铁皮供水管传来一阵可怕的咔咔冻结声，再晚半小时全楼就得断水。',
      choices: [
        { label: '抢先接满所有储水桶与保温瓶', apply: { water: 36, san: 12, hygge: 10 } },
        { label: '给入户阀门缠满保温棉再顺便备水', apply: { water: 24, roomTemp: 2, san: 14 } }
      ]
    },
    {
      id: 'ev_ec_mid_candle_shadow', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '门缝下的双倍长影',
      text: '猫眼显示走廊里空无一人，可门缝底下的冷白光却被拉出一道细长诡异的黑影，整整十秒没有挪动一毫米。',
      choices: [
        { label: '打开门外爆闪灯直接照散异象', apply: { battery: -4, san: 12, hygge: 10 } },
        { label: '戴上降噪耳机窝回暖被里眼不见为净', apply: { san: 8, hygge: 14 } },
        { label: '贴着门缝凝神感应，竟捕获一缕微弱髓核共振', apply: { mutation: 10, items: ['anomaly_core'], san: -6 } }
      ]
    },
    {
      id: 'ev_ec_mid_frozen_delivery', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '楼梯间里的无主生鲜快递箱',
      text: '极寒前一天滞留的保温箱被邻居嫌重扔在楼梯转角。你用撬棍轻轻一挑，里面竟然整整齐齐码着真空排骨与冻干草莓。',
      choices: [
        { label: '趁没人注意悄无声息全端回屋', apply: { items: ['pork_can', 'veg_pack'], food: 16, san: 16, hygge: 16 } },
        { label: '拍照发群里问一句“是谁丢的”再顺势自留', apply: { groupFlex: 1, food: 12, san: 14, neighborHate: 6 } }
      ]
    },
    {
      id: 'ev_ec_deep_battery_heal', phase: 'deep', weight: 6, unique: true, genre: 'survival',
      title: '寒冷反常识：低温保存的满电铁锂块',
      text: '你在整理仓库角落时发现两块封在泡沫箱里的应急电芯，竟然因为恒温保存依然保持着惊人的满电电压。',
      choices: [
        { label: '立刻并网充进主储能系统', apply: { battery: 28, san: 16, hygge: 12 } },
        { label: '留一块当外勤保命电源', apply: { items: ['battery'], san: 14 } }
      ]
    },
    {
      id: 'ev_ec_deep_music_vinyl', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '黑胶唱机里的老城夏日蝉鸣',
      text: '当窗外的冰雹把夜空砸得砰砰作响，你放上一张藏了多年的旧黑胶。细微的沙沙底噪里，盛夏傍晚的晚风与蝉鸣仿佛重新漫过客厅。',
      choices: [
        { label: '泡杯热可可窝在摇椅里静静发呆', apply: { hygge: 26, san: 24, energy: 12 } },
        { label: '顺便把室内温度调高两度享受极致惬意', apply: { hygge: 28, roomTemp: 2, bodyTemp: 0.6 } }
      ]
    },
    {
      id: 'ev_ec_deep_neighbor_beg', phase: 'deep', weight: 6, unique: true, genre: 'slap',
      title: '曾经叫嚣“大家平分”的刺头来借打火机',
      text: '零下五十度把他的嘴硬彻底冻碎了。如今他隔着防盗门小心翼翼问能不能借个火，甚至不敢抬头直视猫眼镜头。',
      choices: [
        { label: '甩给他一根火柴换一包完好香烟与情报', apply: { items: ['cigarette', 'clue_fragment'], neighborHate: -10, san: 18 } },
        { label: '直接关掉对讲机静音，享受清静霸气', apply: { hygge: 20, san: 16 } }
      ]
    },
    {
      id: 'ev_ec_ext_star_freeze', phase: 'extreme', weight: 6, unique: true, genre: 'weird',
      title: '静默之夜：坠落的雪花悬停半空',
      text: '凌晨四点，窗外的漫天鹅毛大雪毫无征兆地悬停了整整五秒，每一片雪晶都折射着幽蓝冷光，随后才啪嗒同时坠落。',
      choices: [
        { label: '迅速记录异常时刻并对比气象仪器', apply: { causeProgress: 14, items: ['clue_fragment'], san: 14 } },
        { label: '屏息体会这股时间凝固的诡谲美感', apply: { mutation: 10, san: 8, hygge: 16 } }
      ]
    },
    {
      id: 'ev_ec_ext_final_dinner', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '末日第 35 夜的烛光牛排大餐',
      text: '算算日子，最艰难的极夜已经近在咫尺。你把最后几支香薰蜡烛点亮，煎得滋滋冒油的厚切牛排香气溢满温暖客厅。',
      choices: [
        { label: '配半杯冰镇红酒，敬这场堪称教科书的求生', apply: { food: 26, hygge: 32, san: 28, bodyTemp: 0.8 } },
        { label: '把餐桌照留存为档案封面，准备迎接结局', apply: { hygge: 28, san: 26, causeProgress: 8 } }
      ]
    },
    {
      id: 'ev_ec_ext_door_knock_3', phase: 'extreme', weight: 6, unique: true, genre: 'rival',
      title: '暴雪尽头的三声礼貌敲门',
      text: '监控显示门外站着一位裹得严严实实的神秘行商，手里提着个恒温铝箱，客气地问你愿不愿意用多余的线索或物资换一件传世硬货。',
      choices: [
        { label: '果断交易拿下绝版恒温管或黑匣子', apply: { items: ['warm_tube', 'black_box'], cash: -2000, san: 20 } },
        { label: '谢绝交易并顺手把对方引入地下拍卖群', apply: { unlockAuction: true, cash: 3800, san: 16 } }
      ]
    },
    {
      id: 'ev_ec_ext_warm_spring', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '地下管网深处传来的温热回响',
      text: '你把耳朵贴在卫生间金属地漏上，惊奇地察觉到地壳深处竟然传来一股极其微弱却持续不断的暖意。这座城市并没有彻底死去。',
      choices: [
        { label: '标出地热波动节点并写入真相日志', apply: { causeProgress: 18, san: 22, hygge: 18 } },
        { label: '趁暖流微回升再稳固一次门甲与保温', apply: { roomTemp: 3, doorArmor: 20, san: 20 } }
      ]
    }
  ];

  HC3.EVENTS.push(...ECHO_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
