// 《寒潮末日模拟器 v18.5》30 个极光归心、暖屋群像与凛冬守望事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const AURORA_EVENTS = [
    // === 筹备期：极光序曲与暖屋准备（6 个）===
    {
      id: 'ev_au_prep_compass', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '夜市旧物摊淘到的黄铜老罗盘',
      text: '摊主说这只罗盘的指针最近总在深夜微微颤动，指向正北天空那片发紫的云层，像是提前感知到了地磁扰动。',
      choices: [
        { label: '买下挂在窗边观察地磁异动', apply: { cash: -180, causeProgress: 10, san: 14, reputation: 4 } },
        { label: '记下摆动规律省下钱买电池', apply: { causeProgress: 6, battery: 6, san: 10 } }
      ]
    },
    {
      id: 'ev_au_prep_cedar_candles', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '手工坊特调的雪松肉桂大豆蜡烛',
      text: '点燃一根就能把小小的安全屋熏得像森林木屋，橘黄色的火苗轻轻晃动，心里的焦躁一下子就被抚平了。',
      choices: [
        { label: '一口气包圆六罐囤进储物柜', apply: { cash: -240, hygge: 26, san: 22, roomTemp: 1 } },
        { label: '带两罐试用顺便留点余钱', apply: { cash: -90, hygge: 16, san: 14 } }
      ]
    },
    {
      id: 'ev_au_prep_weather_seal', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金店角落的加厚硅胶门缝挡风条',
      text: '这批工程尾货比普通海绵条厚实一倍，零下几十度也不发硬开裂，正好把入户门底最后一道冷风缝封死。',
      choices: [
        { label: '仔细贴满入户门和阳台推拉门', apply: { cash: -210, roomTemp: 2, hygge: 14, san: 12 } },
        { label: '多剪一截顺手把邻居家门缝也补了', apply: { cash: -210, roomTemp: 1, reputation: 12, san: 14 } }
      ]
    },
    {
      id: 'ev_au_prep_oats_barrel', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '粮油站密封包装的即食燕麦大桶',
      text: '一桶足足能煮几十顿热腾腾的奶香燕麦粥，冷天早上捧着碗吹热气，胃里暖了整个人都有底气。',
      choices: [
        { label: '搬回两桶并配好奶粉和葡萄干', apply: { cash: -320, food: 18, hygge: 20, san: 14 } },
        { label: '先带一桶留出空间装高热量罐头', apply: { cash: -170, food: 10, hp: 4, san: 10 } }
      ]
    },
    {
      id: 'ev_au_prep_radio_manual', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '图书馆废旧书筐里的短波频段手册',
      text: '泛黄的纸页上密密麻麻记着全国气象台、应急救援站和民间无线电爱好者的备用频点，极夜里每一条信号都珍贵无比。',
      choices: [
        { label: '完整抄录一份压塑防水随身保管', apply: { causeProgress: 8, san: 12, reputation: 6 } },
        { label: '挑出本市高频段先调好收音机', apply: { causeProgress: 5, battery: 8, san: 10 } }
      ]
    },
    {
      id: 'ev_au_prep_slippers', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '巷口织坊刚出炉的羊羔绒包跟棉拖',
      text: '踩进去像把脚埋进了刚晒过太阳的软云里，防滑厚底隔绝了地板寒气，在屋里走动再也不怕脚底冰凉。',
      choices: [
        { label: '给自己和常来的伙伴各备一双', apply: { cash: -220, hygge: 24, san: 18, reputation: 6 } },
        { label: '挑一双加厚款安心窝在沙发里', apply: { cash: -110, hygge: 18, san: 14, hp: 3 } }
      ]
    },

    // === 初寒期：初雪暖灯与邻里初聚（6 个）===
    {
      id: 'ev_au_early_window_frost', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '窗玻璃上绽开的第一片羽毛冰花',
      text: '室外气温已经跌破冰点，双层玻璃外结出精致的银白蕨类冰纹，屋里却飘着刚煮开的姜枣茶香气。',
      choices: [
        { label: '拉半幅厚帘留一角赏雪喝茶', apply: { hygge: 24, san: 20, roomTemp: 1 } },
        { label: '拍下冰花纹理比对气象记录', apply: { causeProgress: 8, san: 12, reputation: 4 } }
      ]
    },
    {
      id: 'ev_au_early_thermos_share', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼道口共享热水的保温壶小角',
      text: '三楼阿姨在防火门旁放了一只旧纸箱，贴着字条说谁有多余的开水或暖贴都可以互相救急，很快大家就在群里呼应起来。',
      choices: [
        { label: '悄悄放进两卷暖宝宝和一壶热水', apply: { cash: -120, reputation: 14, hygge: 18, san: 16 } },
        { label: '留下一张防冻管道小贴士', apply: { reputation: 10, san: 12, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_au_early_battery_test', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '阳台低温锂电池放电效率实测',
      text: '寒风一吹，普通充电宝掉电速度肉眼可见地加快。你决定给备用电源做一次保温棉套包裹测试，数据比预想的还要乐观。',
      choices: [
        { label: '给所有电源都穿上定制保温套', apply: { battery: 12, roomTemp: 1, san: 14 } },
        { label: '把实测结果发到业主群提醒大家', apply: { battery: 8, reputation: 12, san: 12 } }
      ]
    },
    {
      id: 'ev_au_early_ginger_soup', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '深夜窗外雪粒子沙沙时的一碗红糖姜汤',
      text: '滚烫的姜汤滑过喉咙，指尖很快重新泛起暖意。屋外风越紧，这口小锅咕嘟咕嘟的声音就越让人安心。',
      choices: [
        { label: '慢火再熬二十分钟加一把桂圆', apply: { food: -2, hygge: 26, hp: 8, san: 20 } },
        { label: '倒进保温杯留着明天早起喝', apply: { hygge: 18, san: 14, hp: 4 } }
      ]
    },
    {
      id: 'ev_au_early_stray_sparrow', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '落单在阳台避风角的灰羽小麻雀',
      text: '一只圆滚滚的小麻雀抖掉翅膀上的碎雪，歪着脑袋隔着玻璃看你，一点也不怕生。',
      choices: [
        { label: '在窗台外撒一小撮碎燕麦和温水', apply: { food: -1, hygge: 22, san: 20, reputation: 4 } },
        { label: '静静观察它从哪个方向飞来避寒', apply: { causeProgress: 7, san: 12 } }
      ]
    },
    {
      id: 'ev_au_early_group_poll', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '业主群里悄悄发起的冬夜观影投票',
      text: '断网前的最后一个周末，大家居然把紧张感暂放一边，认真在《冰雪奇缘》和老喜剧片之间投票，笑声刷屏了几百条。',
      choices: [
        { label: '投老喜剧片顺手发个暖心表情包', apply: { reputation: 12, hygge: 20, san: 18 } },
        { label: '趁热闹提醒大家今晚把水桶接满', apply: { reputation: 10, san: 10, hp: 4 } }
      ]
    },

    // === 深冬期：极光初现与同心御寒（6 个）===
    {
      id: 'ev_au_mid_first_aurora', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '城市正北天际第一次掠过的淡绿极光',
      text: '原本不可能出现极光的纬度，今夜竟然垂下了一缕如丝绸般流动的翡翠光带。整栋楼的窗口先后亮起微弱的手电光。',
      choices: [
        { label: '架起简易记录本画下光带走向', apply: { causeProgress: 14, san: 22, reputation: 6 } },
        { label: '关掉顶灯安静欣赏这份天地奇观', apply: { hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_au_mid_stove_potato', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '炭炉灰堆里慢慢煨熟的焦糖烤红薯',
      text: '锡纸包刚掀开一个小角，甜香就瞬间占满了整间暖屋。烫手地掰开两半，金黄色的薯心冒着白腾腾的甜雾。',
      choices: [
        { label: '吹凉一点配着温开水慢慢享用', apply: { food: -1, hygge: 30, hp: 8, san: 24 } },
        { label: '多烤一个隔门递给值班的邻居', apply: { food: -2, reputation: 16, hygge: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_au_mid_solar_trickle', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '高空冰晶折射带来的意外日光峰值',
      text: '午后短短一小时，雪面反射的阳光亮得晃眼，你赶紧调整折叠光伏板的角度，电表指示灯跳出久违的快充绿光。',
      choices: [
        { label: '全力给主储能电池补电', apply: { battery: 18, roomTemp: 1, san: 14 } },
        { label: '一边充电一边记录太阳折射角度', apply: { battery: 12, causeProgress: 10, san: 12 } }
      ]
    },
    {
      id: 'ev_au_mid_story_night', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '楼道应急灯下的口述故事接龙夜',
      text: '对讲机里大家轮流讲起自己小时候下雪的趣事，有人讲堆雪人掉鞋，有人讲偷吃冻梨，连平时最严肃的老大爷都笑出了声。',
      choices: [
        { label: '接上一段关于暖灯和热汤的故事', apply: { reputation: 16, hygge: 24, san: 22 } },
        { label: '安静听着顺手给设备做个巡检', apply: { battery: 8, san: 14, hp: 4 } }
      ]
    },
    {
      id: 'ev_au_mid_frost_bell', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '零下五十度冰雾里传来的清脆风铃声',
      text: '空气干燥通透到极点，连对面小区楼顶的一串铜风铃都能清晰传进耳朵，叮咚一声仿佛敲在时间的冰面上。',
      choices: [
        { label: '记下声音传播距离推算气压变化', apply: { causeProgress: 12, san: 12 } },
        { label: '跟着节奏深呼吸稳住心神', apply: { san: 24, hygge: 18 } }
      ]
    },
    {
      id: 'ev_au_mid_knit_patch', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '灯下把磨破的羊毛手套缝出小星星补丁',
      text: '针脚算不上多精致，却结结实实把寒风挡在了外面。看了一眼手背上歪歪扭扭的小金星，忍不住笑出了声。',
      choices: [
        { label: '顺手把围巾边缘也加固一圈', apply: { hygge: 22, hp: 6, san: 18, roomTemp: 1 } },
        { label: '收好针线盒准备帮楼里人修补', apply: { reputation: 14, hygge: 16, san: 16 } }
      ]
    },

    // === 极夜期：极光归心与铁壁守望（6 个）===
    {
      id: 'ev_au_late_aurora_curtain', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '漫天紫绿极光如穹顶般缓缓合拢',
      text: '最深邃的极夜里，天空却比白昼还要绚烂。光幕低垂得仿佛伸手就能触到，整个冰封世界陷入了静谧而庄严的温柔。',
      choices: [
        { label: '用尽专注记录极光磁暴峰值曲线', apply: { causeProgress: 16, san: 18, reputation: 8 } },
        { label: '在光幕下许愿所有人平安迎春', apply: { hygge: 32, san: 28 } }
      ]
    },
    {
      id: 'ev_au_late_radio_choir', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '短波频道里跨越千里的民间合唱',
      text: '信号时断时续，电流沙沙声里却清晰传来陌生人们轻声哼唱的民谣。你按住通话键轻轻跟着和了两句。',
      choices: [
        { label: '报出坐标平安信息传递暖意', apply: { reputation: 18, hygge: 24, san: 24 } },
        { label: '把频道频率同步给全楼邻居', apply: { reputation: 22, san: 18, causeProgress: 6 } }
      ]
    },
    {
      id: 'ev_au_late_hearth_glow', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下七十度夜里的屋中恒温二十二度',
      text: '窗外是足以瞬间冻结钢铁的极寒深渊，窗内却是穿短袖吃热粥的温柔天地。这一刻，你比任何时候都庆幸当初每一次细心筹备。',
      choices: [
        { label: '煮一壶热牛奶奖励辛苦的自己', apply: { hygge: 34, hp: 10, san: 26, roomTemp: 1 } },
        { label: '巡检一遍炉温与通风确保零隐患', apply: { roomTemp: 2, hp: 8, san: 18 } }
      ]
    },
    {
      id: 'ev_au_late_ice_beacon', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '楼顶应急反光灯带拼出的温暖箭头',
      text: '几个热心邻居趁风歇的半小时，合力把反光条和低功耗 LED 串成一枚指向避风通道的暖橙箭头，照亮风雪中归家的人。',
      choices: [
        { label: '捐出一组备用小电池接通电源', apply: { battery: -6, reputation: 24, san: 20 } },
        { label: '负责在楼内用对讲机实时指引', apply: { reputation: 16, san: 16, causeProgress: 6 } }
      ]
    },
    {
      id: 'ev_au_late_dream_spring', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '炉火轻响时梦见的第一场微雨',
      text: '你在摇椅上打了十分钟小盹，梦见冰面裂开细缝，春雨敲打绿叶的声音清脆又轻盈。醒来时脸上竟带着笑。',
      choices: [
        { label: '把梦里的声音写进手账最后一页', apply: { hygge: 28, san: 28, hp: 6 } },
        { label: '伸个懒腰精神百倍继续守夜', apply: { san: 20, hp: 10, battery: 4 } }
      ]
    },
    {
      id: 'ev_au_late_star_map', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '极夜正中格外清晰的猎户座腰带',
      text: '没有光污染的冰原天空上，三颗亮星如同温柔的灯塔悬在南方。你忽然明白，寒冷再漫长，星辰依然按时运行。',
      choices: [
        { label: '对照星历估算极夜结束倒计时', apply: { causeProgress: 14, san: 20 } },
        { label: '给窗外的猫猫或伙伴指认星星', apply: { hygge: 24, san: 24, reputation: 6 } }
      ]
    },

    // === 破晓期：极光褪去与春信归来（6 个）===
    {
      id: 'ev_au_end_amber_edge', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '东南天际线泛出的第一道琥珀色微光',
      text: '极光悄悄退场，天边浮起一线柔和的琥珀金。你屏住呼吸推开窗缝，风里竟然少了那股刺骨的锋利。',
      choices: [
        { label: '站在窗前完整迎接这束久违的光', apply: { hygge: 32, san: 30, hp: 8 } },
        { label: '立刻在群里敲下四个字：天亮了', apply: { reputation: 24, hygge: 26, san: 26 } }
      ]
    },
    {
      id: 'ev_au_end_drip_song', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '屋檐冰棱融化滴落的第一声嘀嗒',
      text: '起初只是一声轻响，紧接着接二连三响成一片细碎的春之序曲。整栋楼的阳台上都探出了微笑的面孔。',
      choices: [
        { label: '拿只小碗接下第一滴融雪水纪念', apply: { hygge: 26, san: 28, causeProgress: 8 } },
        { label: '煮一壶好茶跟大家隔窗举杯', apply: { reputation: 20, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_au_end_log_archive', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '装订成册的《极寒五十日温差日志》',
      text: '从第一张筹备清单到最后一束破晓金光，整整几十页密密麻麻的数据与小故事，成了这座楼最珍贵的共同记忆。',
      choices: [
        { label: '抄送一份给科研站协助气候复盘', apply: { causeProgress: 18, reputation: 22, san: 20 } },
        { label: '锁进安全屋木箱作为传家纪念', apply: { hygge: 30, san: 26 } }
      ]
    },
    {
      id: 'ev_au_end_neighbor_feast', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '走廊长桌上凑出来的破晓百味暖宴',
      text: '有人端出最后一罐午餐肉，有人拿来自己腌的脆萝卜，你捧出那口热腾腾的牛油火锅底料，整条楼道都在笑着干杯。',
      choices: [
        { label: '把压箱底的好茶也拿出来共享', apply: { food: -2, reputation: 28, hygge: 34, san: 28 } },
        { label: '拍下大家笑脸满满的大合影', apply: { reputation: 20, hygge: 30, san: 28 } }
      ]
    },
    {
      id: 'ev_au_end_seed_sprout', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台旧玻璃瓶里顶出的一抹嫩绿芽尖',
      text: '不知何时埋下的那颗小种子，借着安全屋长明的暖灯和破晓第一缕阳光，倔强地舒展出了两片晶莹的新叶。',
      choices: [
        { label: '轻轻移到最向阳的窗台悉心照料', apply: { hygge: 34, hp: 10, san: 30 } },
        { label: '给新芽起个名字叫“小破晓”', apply: { hygge: 30, san: 32, reputation: 6 } }
      ]
    },
    {
      id: 'ev_au_end_lantern_off', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '郑重关掉长明守夜暖灯的那一刻',
      text: '阳光已经铺满大半张书桌，你轻轻拨下那盏陪你走过最黑极夜的暖灯开关，微笑着擦亮灯罩，把它收进了向阳的木格里。',
      choices: [
        { label: '在手账末尾写下：寒潮已过，人间长安', apply: { hygge: 36, san: 32, reputation: 12 } },
        { label: '保养好装备留待未来守望下一场风雪', apply: { battery: 12, hp: 10, san: 24, causeProgress: 10 } }
      ]
    }
  ];

  HC3.EVENTS.push(...AURORA_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
