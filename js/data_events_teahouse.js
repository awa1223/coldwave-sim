// 《寒潮末日模拟器 v22.5》30 个雪夜茶寮、极北回响与四海暖灯事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const TEAHOUSE_EVENTS = [
    // === 筹备期：茶寮初备与暖炉启程（6 个）===
    {
      id: 'ev_th_prep_clay_teapot', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老陶艺摊收尾甩卖的粗陶手捏茶壶',
      text: '壶身厚实又带点温润的砂砾感，店主说用它焖熟普或陈皮茶最能锁住热量，寒夜捧着连指腹都能被捂暖。',
      choices: [
        { label: '连同两只厚胎茶杯一起端回家', apply: { cash: -140, hygge: 26, san: 20 } },
        { label: '再顺手挑一套竹编茶垫防烫桌', apply: { cash: -190, hygge: 30, san: 22, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_th_prep_pu_erh_brick', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '巷口老茶庄清仓的陈年老寿眉茶饼',
      text: '油纸包得整整齐齐，凑近闻有一股干净的枣香和晒谷场般的暖气。哪怕存上好几年也越陈越醇厚。',
      choices: [
        { label: '抱回三块收进防潮铁罐最里层', apply: { cash: -170, food: 6, hygge: 26, san: 20 } },
        { label: '掰小半块先试煮一壶检验香气', apply: { cash: -170, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_th_prep_wool_felt_curtain', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '裁缝铺边角料拼成的加厚毛毡门帘',
      text: '针脚细密又厚实，挂在入户门和阳台推拉门之间能硬生生挡掉大半穿堂风，室内保温效率直接飙升。',
      choices: [
        { label: '立刻挂在客厅与玄关交界处', apply: { cash: -150, roomTemp: 2, hygge: 20, san: 14 } },
        { label: '把门缝底部也裁条压实不漏风', apply: { cash: -210, roomTemp: 3, hygge: 24, san: 16 } }
      ]
    },
    {
      id: 'ev_th_prep_ginger_sugar', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '早市大姐熬制的古法红糖姜枣膏',
      text: '玻璃瓶沉甸甸的，姜丝细软、红枣熬成绵密果蓉，舀一勺冲热水就是驱寒神器，胃里立刻暖烘烘的。',
      choices: [
        { label: '囤下四大瓶备着极寒夜救急', apply: { cash: -160, food: 8, hp: 6, hygge: 24 } },
        { label: '多留一瓶打算送给楼上独居老人', apply: { cash: -160, food: 4, reputation: 16, hygge: 22 } }
      ]
    },
    {
      id: 'ev_th_prep_compass_bell', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '旧货摊角落挂着黄铜风铃的极北罗盘',
      text: '卖家说它以前跟着科考队去过北极圈，指针稳得像定海神针。风铃轻晃时发出清亮而安神的叮当声。',
      choices: [
        { label: '买下放在书桌旁兼作观测小仪', apply: { cash: -130, causeProgress: 5, san: 16 } },
        { label: '顺带把底座防滑棉垫也换新', apply: { cash: -160, causeProgress: 6, hygge: 18, san: 16 } }
      ]
    },
    {
      id: 'ev_th_prep_thermos_rack', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '百货店打折清出的不锈钢保温壶阵',
      text: '一次备齐三个大容量真空壶，早上烧开一壶水就能管一整天的热茶、泡面与温水，大幅节省电力和燃气。',
      choices: [
        { label: '全员编号洗净整齐排在操作台', apply: { cash: -180, battery: 12, food: 4, san: 14 } },
        { label: '套上自缝的毛线保温套再锁热', apply: { cash: -180, battery: 10, roomTemp: 1, hygge: 20 } }
      ]
    },

    // === 初寒期：茶雾初起与邻里暖言（6 个）===
    {
      id: 'ev_th_early_roast_orange', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '电陶炉边慢烤出焦糖香的小砂糖橘',
      text: '橘皮微微焦黑时裂开一道小缝，酸甜热气混着精油香瞬间填满客厅，外头的雪风似乎都温柔了许多。',
      choices: [
        { label: '剥一颗趁热吃掉满口生津', apply: { food: 4, hygge: 28, san: 24 } },
        { label: '拍张暖融融照片留作初冬纪念', apply: { hygge: 24, san: 22, reputation: 10 } }
      ]
    },
    {
      id: 'ev_th_early_window_poem', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼道黑板上多出来的那句手写暖话',
      text: '不知哪位邻居用彩色粉笔写道：雪再大也有融化的时候，今晚各家窗里的灯都亮得很好看呀。',
      choices: [
        { label: '补画一朵圆滚滚的小太阳回应', apply: { reputation: 18, san: 22, hygge: 20 } },
        { label: '记下这句暖话抄进自己的手账', apply: { san: 24, hygge: 22, causeProgress: 3 } }
      ]
    },
    {
      id: 'ev_th_early_kettle_song', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '铜壶烧水时细密如松风的沸鸣声',
      text: '水珠在壶底轻轻跳跃，发出仿佛山间松涛般的白噪音。你闭着眼听了一会儿，紧绷的肩颈彻底松弛下来。',
      choices: [
        { label: '顺手泡一杯热腾腾的茉莉花茶', apply: { hygge: 28, san: 26 } },
        { label: '把沸水灌满两个暖水袋捂脚底', apply: { roomTemp: 1, hp: 8, hygge: 24 } }
      ]
    },
    {
      id: 'ev_th_early_barter_honey', phase: 'early', weight: 6, unique: true, genre: 'trade',
      title: '邻居拎着半罐槐花蜜来换几节干电池',
      text: '蜂蜜金黄浓稠，对方笑得爽朗：家里孩子最近爱咳嗽，正缺两节电池点小夜灯，这罐蜜算我的一点心意。',
      choices: [
        { label: '爽快换给他并多送两颗润喉糖', apply: { battery: -4, food: 8, reputation: 20, hygge: 24 } },
        { label: '顺手教对方省电小灯的串联法', apply: { battery: -2, food: 6, reputation: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_th_early_radio_whisper', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '短波频段里飘来的极北气象站报时声',
      text: '沙沙电流声里有人平稳地念出气温曲线与极光窗口预测，那份专业与克制像黑夜里一盏遥远的灯塔。',
      choices: [
        { label: '拿铅笔仔细抄录气压与降温波谷', apply: { causeProgress: 6, san: 18 } },
        { label: '顺手校准室内温湿度计的基准', apply: { causeProgress: 5, roomTemp: 1, san: 16 } }
      ]
    },
    {
      id: 'ev_th_early_door_sweep', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '趁雪势暂歇清扫单元门口的薄冰阶梯',
      text: '撒上一层粗盐与炉灰后，原本滑溜溜的台阶瞬间稳稳当当。路过的上班族回头向你连连道谢。',
      choices: [
        { label: '顺便把扶手也擦干抹上防滑布', apply: { reputation: 20, hp: 6, san: 18 } },
        { label: '收工回家立刻奖励自己热可可', apply: { reputation: 14, hygge: 26, san: 22 } }
      ]
    },

    // === 中寒期：雪夜茶寮与极北来信（6 个）===
    {
      id: 'ev_th_mid_teahouse_open', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '公寓二楼连廊支起的迷你暖灯茶角',
      text: '大家凑了两把折叠椅和一壶姜茶，哪怕寒风拍打走廊玻璃，捧着热水聊上十分钟也能把心里捂热一大截。',
      choices: [
        { label: '端去自家的桂花饼与大家同享', apply: { food: -3, reputation: 26, hygge: 30, san: 24 } },
        { label: '坐着听邻居讲北方老家的雪景故事', apply: { reputation: 18, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_th_mid_frost_fern', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '双层玻璃上凝结出的银白松针冰花',
      text: '室内暖气与室外严寒的温差，把窗角雕琢成一幅透明的水晶浮雕，阳光照过来时闪烁着细碎蓝光。',
      choices: [
        { label: '泡杯热乌龙靠在窗边慢慢欣赏', apply: { hygge: 30, san: 26 } },
        { label: '顺手把冰花素描进旅行手账里', apply: { hygge: 26, san: 24, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_th_mid_north_postcard', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '信箱夹缝里躺着的一张极北科考明信片',
      text: '邮戳已经模糊，背面写着一行隽秀钢笔字：极夜并非终点，风雪只是替大地盖好被子，等待下一个晴朗清晨。',
      choices: [
        { label: '夹进手账首页并研究背面气象符号', apply: { causeProgress: 7, san: 22, hygge: 18 } },
        { label: '压在玻璃桌板下天天抬头看一眼', apply: { hygge: 26, san: 26, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_th_mid_charcoal_brazier', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '检修密封安全阀后的无烟暖炉小试验',
      text: '你在严格保持微通风的前提下测试了备用炉芯，室内升温飞快且空气清新，极寒防线再加一道双保险。',
      choices: [
        { label: '记录最佳通风缝宽与燃料配比', apply: { roomTemp: 3, battery: 6, san: 18 } },
        { label: '顺便校准一氧化碳报警器灵敏度', apply: { roomTemp: 2, hp: 10, san: 22 } }
      ]
    },
    {
      id: 'ev_th_mid_amber_jam', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '在暖光灯下慢火熬成琥珀色的苹果肉桂酱',
      text: '甜润的果香顺着门缝往外飘，抹在烤热的吐司上咬一口，酥脆与绵软交织，幸福感直接拉满。',
      choices: [
        { label: '趁热装进两只消毒小玻璃罐', apply: { food: 10, hygge: 32, san: 26 } },
        { label: '分一小罐挂在对门邻居门把上', apply: { food: 6, reputation: 22, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_th_mid_snow_courier', phase: 'mid', weight: 6, unique: true, genre: 'trade',
      title: '雪地越野队代捎来的远方干果包裹',
      text: '里面有新疆红枣、核桃仁和一小袋晒干的柠檬片，外层裹了三层防水膜，拆开时仿佛闻到了太阳的味道。',
      choices: [
        { label: '用多余备用零件结清代捎运费', apply: { cash: -120, food: 12, hygge: 28, san: 24 } },
        { label: '顺便请队员进门喝杯滚烫生姜茶', apply: { cash: -80, food: 10, reputation: 24, hygge: 30 } }
      ]
    },

    // === 深寒期：冰原回响与守望长灯（6 个）===
    {
      id: 'ev_th_deep_midnight_soup', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下四十度深夜那锅咕嘟作响的白萝卜排骨汤',
      text: '窗外是呼啸的冰原风声，屋里却热气蒸腾。撒上一小把葱花和白胡椒，连喝两碗后整个人轻盈得像泡在温泉里。',
      choices: [
        { label: '关小火慢慢享用这份极致反差', apply: { food: 8, hp: 12, hygge: 36, san: 30 } },
        { label: '留一保温桶放门边分享给值夜人', apply: { food: 4, reputation: 26, hygge: 32, san: 28 } }
      ]
    },
    {
      id: 'ev_th_deep_echo_signal', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '电波里传来的三声规律长短蜂鸣回响',
      text: '那正是邻城观测塔约定的平安暗号！你立刻回发两短一长，冰封的世界在这一刻重新连成了一张温热的网络。',
      choices: [
        { label: '记下电文频点并归档到核心日志', apply: { causeProgress: 9, san: 26, reputation: 14 } },
        { label: '把这个好消息广播给整栋楼邻居', apply: { causeProgress: 6, reputation: 28, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_th_deep_blanket_fort', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '用羽绒被和串灯搭起的迷你暖窝帐篷',
      text: '把读了一半的小说、热茶杯和暖手宝全搬进去，帐篷里的温度比房间还要高出两度，安全感爆棚。',
      choices: [
        { label: '窝在里面连看两章轻松奇幻故事', apply: { hygge: 36, san: 32, roomTemp: 1 } },
        { label: '舒舒服服睡满一整夜高质量好觉', apply: { hp: 14, hygge: 34, san: 30 } }
      ]
    },
    {
      id: 'ev_th_deep_spare_valve', phase: 'deep', weight: 6, unique: true, genre: 'survival',
      title: '极寒夜及时发现并紧固的阳台微渗管接头',
      text: '听到极轻微的咔哒声后你打着手电巡检一圈，果断缠上生料带与保温棉，成功把一场潜在爆管化解在萌芽里。',
      choices: [
        { label: '趁势把全屋关键阀门逐一复核', apply: { roomTemp: 3, hp: 8, san: 24 } },
        { label: '在管壁贴上醒目标签方便后续巡查', apply: { roomTemp: 2, battery: 6, san: 22 } }
      ]
    },
    {
      id: 'ev_th_deep_tea_swap', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '楼内暖灯互助群发起的云端茶话夜',
      text: '虽然各自待在安全屋里，大家却在群里晒出自己的热饮、毛毯和宠物睡姿，笑声隔着屏幕也暖得人心窝发烫。',
      choices: [
        { label: '晒出自己熬的红糖姜枣茶配小饼', apply: { reputation: 24, hygge: 34, san: 28 } },
        { label: '认真听大家聊天顺便记下实用点子', apply: { reputation: 18, causeProgress: 5, san: 26 } }
      ]
    },
    {
      id: 'ev_th_deep_star_compass', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '雪霁后透过气窗看到的极亮北极星',
      text: '云层难得裂开一道口子，星光清冽得像刚被洗过。你对照极北罗盘测算方位，确认高空冷涡正悄然偏移。',
      choices: [
        { label: '记录星位与温度走势推演回暖节点', apply: { causeProgress: 10, san: 28 } },
        { label: '静静许下心愿享受这片澄澈星空', apply: { hygge: 32, san: 32, causeProgress: 4 } }
      ]
    },

    // === 极寒期：四海暖灯与晨光终章（6 个）===
    {
      id: 'ev_th_extreme_dawn_kettle', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '破晓前极寒最深处沸腾的那壶清晨头茶',
      text: '第一缕金橘色天光刚染亮窗台上的薄冰，白茫茫的茶雾笔直升起。你微笑着捧起茶杯，知道最难的夜已经过去。',
      choices: [
        { label: '面向东方安静喝完这口暖茶', apply: { hygge: 40, san: 36, hp: 10 } },
        { label: '顺手把窗帘拉开让金光铺满地毯', apply: { hygge: 38, san: 34, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_th_extreme_beacon_chorus', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '整条街区屋顶同时亮起的晨光应答灯',
      text: '从东头到西头，一盏盏小太阳般的暖灯接连亮起，大家在用最温柔的方式告诉彼此：我们都平安撑过来啦！',
      choices: [
        { label: '把自家最亮的暖灯架在窗台挥三下', apply: { reputation: 34, hygge: 38, san: 34 } },
        { label: '用手机录下这幕珍贵的灯火重逢', apply: { reputation: 28, hygge: 36, san: 36, causeProgress: 5 } }
      ]
    },
    {
      id: 'ev_th_extreme_melt_icicle', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '屋檐第一颗冰凌滴落在窗沿的清脆响声',
      text: '咚的一声，像是春天轻轻敲响了门环。紧接着是第二声、第三声，冰封的世界正在悄悄松动呼吸。',
      choices: [
        { label: '打开一点小缝听那久违的融雪声', apply: { hygge: 38, san: 36 } },
        { label: '拿小碗接几滴干净融雪泡壶纪念茶', apply: { hygge: 42, san: 38 } }
      ]
    },
    {
      id: 'ev_th_extreme_final_ledger', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '厚厚手账里完好无损的最后一行温度曲线',
      text: '室外的极寒一次次刷新纪录，可你屋里的温度计却稳稳守在春天般舒适的区间，每一页记录都闪耀着从容与智慧。',
      choices: [
        { label: '郑重盖上专属暖屋守护小印章', apply: { reputation: 24, hygge: 36, san: 34, causeProgress: 6 } },
        { label: '整理好经验准备分享给更多幸存者', apply: { reputation: 32, causeProgress: 8, san: 32 } }
      ]
    },
    {
      id: 'ev_th_extreme_corridor_tea', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '久违推开单元门时的四海暖灯茶会',
      text: '邻里们端着各自珍藏的小零嘴和热茶围成一圈，互相拍着肩膀笑着感叹，这一场漫长的寒潮终究输给了人间温情。',
      choices: [
        { label: '献出最后两罐陈年老寿眉茶饼', apply: { food: -2, reputation: 36, hygge: 40, san: 36 } },
        { label: '端起热杯和大家齐声庆祝新晨光', apply: { reputation: 28, hygge: 38, san: 34 } }
      ]
    },
    {
      id: 'ev_th_extreme_spring_promise', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '把窗台小暖灯留给下一个崭新晴天',
      text: '天边的云散开成柔软的粉蓝色，风雪退向远山。你轻轻抚过温热的茶壶，心里装满了踏实、明亮与无限希望。',
      choices: [
        { label: '笑着迎接属于自己的温暖新纪元', apply: { hygge: 42, san: 38, hp: 12 } },
        { label: '把茶香与灯光留在记忆最闪亮处', apply: { hygge: 40, san: 40, reputation: 18 } }
      ]
    }
  ];

  HC3.EVENTS.push(...TEAHOUSE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
