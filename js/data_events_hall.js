// 《寒潮末日模拟器 v7.5》30 个极寒群像、群聊博弈、异能巅峰与温暖终局事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const HALL_EVENTS = [
    // === 筹备与初寒群像（8 个）===
    {
      id: 'ev_h_prep_pharmacy', phase: 'prep', weight: 7, unique: true, genre: 'prep',
      title: '老药房临夜清仓的应急药箱',
      text: '街角连锁药房的店员正把最后一箱感冒药、止痛片和碘伏搬上货架，旁边还压着几盒无人问津的医用缝合包。',
      choices: [
        { label: '打包买走整组抗菌药与急救包', apply: { cash: -2400, items: ['antibiotic', 'suture_kit'], san: 10 } },
        { label: '只捡实用布洛芬与冻疮膏留足现金', apply: { items: ['ibuprofen', 'frost_cream'], cash: -600, san: 8 } }
      ]
    },
    {
      id: 'ev_h_prep_bakery', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '烘焙坊关门前的一炉热黄油可颂',
      text: '隔着玻璃都能闻到奶香与焦糖的暖意。老板笑叹明天要是真下大雪就没法开炉了，问你要不要顺走最后两袋真空面点。',
      choices: [
        { label: '全买下冻起来当极寒下午茶神器', apply: { items: ['cocoa', 'biscuit'], hygge: 18, san: 14, cash: -500 } },
        { label: '当场啃完一只热可颂补充体力', apply: { food: 18, hygge: 16, energy: 12, san: 12 } }
      ]
    },
    {
      id: 'ev_h_prep_group_mock', phase: 'prep', weight: 6, unique: true, genre: 'slap',
      title: '业主群早期的群嘲名场面',
      text: '你叫来的防水隔热材料刚搬进电梯，群里就有几个嘴碎的开始阴阳怪气：花几万块装防爆门，真以为世界末日要来啦？',
      choices: [
        { label: '截屏留档不回嘴，坐等七天后狠狠打脸', apply: { san: 16, hygge: 12, neighborHate: -6 } },
        { label: '淡定回一句“怕吵，装个静音门”，反手潜水', apply: { san: 14, neighborHate: -10 } }
      ]
    },
    {
      id: 'ev_h_prep_powerbank', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '数码城老板抵债的户外储能电源',
      text: '二手市场里一位急着买机票跑路的老板甩出一台全新户外电源箱和一卷粗铜线，只要现场转账立刻提走。',
      choices: [
        { label: '果断截胡提升电力容错', apply: { cash: -3500, items: ['battery', 'copper_coil'], battery: 15, san: 12 } },
        { label: '讲价只收铜线圈留着改电路', apply: { cash: -900, items: ['copper_coil'], san: 8 } }
      ]
    },
    {
      id: 'ev_h_early_elevator', phase: 'early', weight: 6, unique: true, genre: 'survival',
      title: '停电前最后一趟载重电梯',
      text: '楼道灯光开始忽明忽暗，物业发紧急通知十分钟后停运电梯。你刚好手里还有两箱搬到一楼大厅的重物资。',
      choices: [
        { label: '咬牙抢在断电前一口气运上 18 楼', apply: { energy: -10, items: ['diesel_can', 'pork_can'], san: 14 } },
        { label: '拆开挑最关键的轻装上楼安全优先', apply: { items: ['bottled_water', 'battery'], san: 10 } }
      ]
    },
    {
      id: 'ev_h_early_soup', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '初雪第一夜的姜丝红糖热汤',
      text: '窗外雪粒子开始敲打铝塑窗框，整栋楼第一批抱怨暖气不够热的语音已经在群里刷屏。你端着滚烫姜汤笑出了声。',
      choices: [
        { label: '慢悠悠吹凉喝完，身心彻底暖透', apply: { bodyTemp: 0.7, hygge: 20, san: 16, water: 12 } },
        { label: '顺手把窗户密封条再压紧一圈', apply: { roomTemp: 2, hygge: 14, san: 12 } }
      ]
    },
    {
      id: 'ev_h_early_pigeon', phase: 'early', weight: 5, unique: true, genre: 'pet',
      title: '窗台上躲雪的灰羽小信鸽',
      text: '一只脚环刻着编号的鸽子哆哆嗦嗦缩在你的空调外机罩底下，看起来已经飞不动了。',
      choices: [
        { label: '给它撒点碎饼干与温水歇口气', apply: { san: 18, hygge: 16, items: ['clue_fragment'] } },
        { label: '记下脚环号码后轻轻护送进纸箱暂避', apply: { san: 14, adoptPet: true, hygge: 14 } }
      ]
    },
    {
      id: 'ev_h_early_water_leak', phase: 'early', weight: 6, unique: true, genre: 'survival',
      title: '楼上冻裂的暖气渗水',
      text: '天花板角落渗出几滴冰水，幸好你的电路线路早已走高架空。如果处理及时，还能避免潮气蔓延。',
      choices: [
        { label: '用防水胶布与保温棉迅速封堵', apply: { roomTemp: 2, wet: -25, san: 14 } },
        { label: '顺手拿盆接住沉降过滤备用水', apply: { water: 24, wet: -10, san: 10 } }
      ]
    },

    // === 中期博弈与群聊戏码（8 个）===
    {
      id: 'ev_h_mid_fake_rescue', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '业主群假救援队骗开门戏码',
      text: '不知谁用小号发通知，说今晚社区派人挨家免费送热饭，要求大家先打开防盗门亮灯登记。老实人差点信了。',
      choices: [
        { label: '直接甩出物业停摆实锤拆穿骗局', apply: { neighborHate: -18, moleClue: 1, san: 20, faction: { hearth: 14 } } },
        { label: '冷眼关灯挂好陷阱，看谁敢来敲 1802', apply: { san: 14, hygge: 12, items: ['smoke_bomb'] } }
      ]
    },
    {
      id: 'ev_h_mid_barter_fair', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '泡泡私聊以物易物高峰',
      text: '纸币在楼里已经开始贬值，有人拿着崭新的降噪耳机与铜线四处求换半包方便面。',
      choices: [
        { label: '用多余饼干换走稀缺铜线与情报', apply: { items: ['copper_coil', 'clue_fragment'], food: -6, san: 14 } },
        { label: '婉拒交易，提醒对方别随便暴露住址', apply: { faction: { hearth: 12 }, neighborHate: -10, san: 12 } }
      ]
    },
    {
      id: 'ev_h_mid_cat_keyboard', phase: 'mid', weight: 5, unique: true, genre: 'pet',
      title: '毛孩子踩键盘误发语音吓呆恶邻',
      text: '你的宠物半夜跳上平板，不小心把一段低沉呼噜声外加一声清脆猫叫发进了业主群。一群冻懵的邻居居然以为你在养猛兽。',
      choices: [
        { label: '干脆不撤回，顺势立稳神秘大佬人设', apply: { neighborHate: -16, hygge: 20, san: 18, adoptPet: true } },
        { label: '抱起来揉揉肚皮笑着补个表情包', apply: { hygge: 22, san: 20, adoptPet: true } }
      ]
    },
    {
      id: 'ev_h_mid_thermal_curtain', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '三层遮光绒帘的幸福结界',
      text: '拉上新换的加厚保暖帘瞬间，房间光线温柔得像黄昏电影院。你把脚踩在羊绒垫上，差点忘了外头是零下四十度。',
      choices: [
        { label: '窝进沙发连刷两部经典科幻片', apply: { hygge: 24, san: 20, energy: 10 } },
        { label: '顺便测量门窗温差记录隔热效果', apply: { roomTemp: 3, san: 14 } }
      ]
    },
    {
      id: 'ev_h_mid_radio_news', phase: 'mid', weight: 6, unique: true, genre: 'truth',
      title: '短波杂音里的断续气象通告',
      text: '凌晨三点的自动气象频段忽然清晰了十秒，播报员念出了一串反常的平流层冷却指数，随即再次陷入沙沙雪花声。',
      choices: [
        { label: '飞速记下指数对比本地气温曲线', apply: { causeProgress: 12, items: ['clue_fragment'], san: 14 } },
        { label: '调整天线方向尝试锁定发射塔方位', apply: { items: ['pcb_board'], san: 10, battery: -4 } }
      ]
    },
    {
      id: 'ev_h_mid_scam_seller', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '黑市倒爷卖注水柴油反被你识破',
      text: '楼道暗处兜售柴油的家伙刚掀开盖子，你凭气味和透明度一眼看穿里面兑了半桶脏雪水，还想讹你双倍高价。',
      choices: [
        { label: '冷笑点破配方逼他低价交出真货赔罪', apply: { items: ['diesel_can', 'pork_can'], san: 20, hygge: 14 } },
        { label: '记下他的口音和货源通知黑市熟人拉黑', apply: { cash: 2200, moleClue: 1, san: 16 } }
      ]
    },
    {
      id: 'ev_h_mid_power_spike', phase: 'mid', weight: 5, unique: true, genre: 'survival',
      title: '静电地磁暴引起的电压浪涌',
      text: '空气里的干燥静电让毛衣啪啪作响，储电墙面板闪过一瞬警示黄光。你第一时间拔掉了非必要插头。',
      choices: [
        { label: '冷静切换到稳压保护模式并检修电路', apply: { battery: 12, items: ['copper_coil'], san: 14 } },
        { label: '趁机把旧电池放电重启激活残余容量', apply: { battery: 20, san: 10 } }
      ]
    },
    {
      id: 'ev_h_mid_snow_mirror', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '玻璃冰棱折射出的倒置街景',
      text: '罕见的冷空气逆温层在天边制造出了海市蜃楼，冰封的高架桥竟然倒映在低垂灰云上，宛如一座颠倒的亡城。',
      choices: [
        { label: '拍下奇观存入观测日志推进真相', apply: { causeProgress: 10, items: ['clue_fragment'], san: 12 } },
        { label: '盯着倒影发了会呆，心中莫名平静', apply: { hygge: 18, san: 16 } }
      ]
    },

    // === 深寒与极夜巅峰（14 个）===
    {
      id: 'ev_h_deep_ice_cave', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '安全屋变成冰河中的灯塔',
      text: '偶尔拉开一小条帘缝往外看，整个街区黑压压一片，唯有你家窗框内壁锁住的那一丝暖意让人觉得人间值得。',
      choices: [
        { label: '立刻拉严帘子煮一壶桂圆红枣茶', apply: { hygge: 26, san: 22, bodyTemp: 0.7 } },
        { label: '静静写下今日温度与补给盘点', apply: { san: 18, hygge: 16, energy: 10 } }
      ]
    },
    {
      id: 'ev_h_deep_auction_rumor', phase: 'deep', weight: 6, unique: true, genre: 'faction',
      title: '地下拍卖群的午夜神秘拍品预告',
      text: '加密频道里突然放出风声：今晚将有一件据称能无视极寒的异常玻璃管压轴登场，各路隐藏大佬已经开始暗中筹款。',
      choices: [
        { label: '提前解锁并锁定黑市竞拍席位', apply: { unlockAuction: true, cash: 2800, san: 14 } },
        { label: '先套一套白狐马甲的底价情报再出手', apply: { unlockAuction: true, moleClue: 1, san: 16 } }
      ]
    },
    {
      id: 'ev_h_deep_ramen_night', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下五十五度的深夜拉面仪式',
      text: '一块午餐肉、一颗糖心蛋、一把脱水葱花，滚沸的面汤把眼镜片瞬间熏出一层白雾。这一刻连星级米其林也比不上。',
      choices: [
        { label: '连汤带面吃得一滴不剩', apply: { food: 22, water: 16, hygge: 26, san: 22, bodyTemp: 0.8 } },
        { label: '故意留两片午餐肉加餐喂给萌宠', apply: { hygge: 24, san: 24, adoptPet: true } }
      ]
    },
    {
      id: 'ev_h_deep_rival_note', phase: 'deep', weight: 6, unique: true, genre: 'rival',
      title: '门禁信箱里的挑衅扑克牌',
      text: '不知谁趁着监控盲区在信箱里塞进一张黑桃 A，背面用红笔写着一行歪字：冬天还长，1802 守得住吗。',
      choices: [
        { label: '当场在背面回个笑脸贴到楼道公告栏', apply: { san: 20, hygge: 16, neighborHate: -10, flag: 'rival_angered' } },
        { label: '悄悄加固陷阱并升级防爆门警报', apply: { doorArmor: 25, san: 16, items: ['smoke_bomb'] } }
      ]
    },
    {
      id: 'ev_h_deep_zen_warm', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '冰火两重天的冥想共振',
      text: '当你把注意力从窗外啸叫的白毛风收回体内丹田，一阵奇妙的温热竟顺着脊椎缓缓升起，体能与精神同时变得通透无比。',
      choices: [
        { label: '稳步导引纯净路线，零副作用提升', apply: { san: 22, hygge: 20, bodyTemp: 0.9, awakenRandom: true } },
        { label: '放开边界吞噬外溢寒意冲刺极限', apply: { mutation: 16, bodyLoad: 12, san: -6, items: ['anomaly_core'] } }
      ]
    },
    {
      id: 'ev_h_deep_group_regret', phase: 'deep', weight: 6, unique: true, genre: 'slap',
      title: '业主群深夜集体忏悔录',
      text: '半夜三点群里没人骂街了，全是曾经嘲笑你囤货的人在悄悄发感叹：早知道当初哪怕听他一句，现在也不至于啃冷牙膏。',
      choices: [
        { label: '淡定潜水喝红酒，享受迟来的顶级爽感', apply: { san: 24, hygge: 24, groupFlex: 1 } },
        { label: '顺势放出明码标价的物资互换规则', apply: { cash: 4200, faction: { hearth: 14 }, san: 18 } }
      ]
    },
    {
      id: 'ev_h_deep_tool_fix', phase: 'deep', weight: 5, unique: true, genre: 'survival',
      title: '工作台深夜修补：旧工具焕发新生',
      text: '趁着炉火安静，你把卷刃的撬棍重新打磨上油，又顺手紧固了所有手电与对讲机的电池触点。',
      choices: [
        { label: '顺手打造出一份高纯电池补给', apply: { battery: 18, items: ['crowbar'], san: 14 } },
        { label: '检查门外所有陷阱连线状态', apply: { doorArmor: 20, san: 16 } }
      ]
    },
    {
      id: 'ev_h_ext_silent_world', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极致静默：连风都冻住的清晨',
      text: '极寒峰值到来时，风反而停了。整个天地像一块巨大的蓝白水晶，而你坐在 25℃ 的屋里看着热气腾腾的早餐发呆。',
      choices: [
        { label: '把幸福感拉满，写下一句“我赢了冬天”', apply: { hygge: 32, san: 26, bodyTemp: 0.6 } },
        { label: '趁风平浪静整理一份完整观测记录', apply: { causeProgress: 14, san: 20 } }
      ]
    },
    {
      id: 'ev_h_ext_echo_city', phase: 'extreme', weight: 6, unique: true, genre: 'weird',
      title: '冰层传导的远方钟声',
      text: '深夜里，脚下的钢筋水泥居然隐隐传来十二声沉闷悠远的古钟敲击声。城里早没了敲钟人，或许那是风雪给坚持者的礼赞。',
      choices: [
        { label: '记下频率波动纳入真相档案', apply: { causeProgress: 12, san: 16, items: ['clue_fragment'] } },
        { label: '泡杯热奶茶静静听完这十二声回响', apply: { hygge: 26, san: 24 } }
      ]
    },
    {
      id: 'ev_h_ext_faction_summit', phase: 'extreme', weight: 6, unique: true, genre: 'lord',
      title: '四方势力短波圆桌夜谈',
      text: '铁盾、暖炉、黑市行商甚至零度观测会的神秘频段竟然罕见地汇聚在了同一频道，而所有人都默契地首先询问了 1802 的意见。',
      choices: [
        { label: '力挺互助与秩序，赢得全城敬畏', apply: { faction: { hearth: 22, shield: 22 }, san: 24, hygge: 18 } },
        { label: '只谈实际交易，敲下一笔丰厚筹码', apply: { cash: 6500, items: ['black_box'], san: 20 } }
      ]
    },
    {
      id: 'ev_h_ext_pet_dream', phase: 'extreme', weight: 5, unique: true, genre: 'pet',
      title: '炉火旁揣着小爪子打呼噜的梦',
      text: '你的毛孩子把下巴搁在暖融融的地毯上，小耳朵一抖一抖，似乎正在梦见阳光普照的草坪与吃不完的小鱼干。',
      choices: [
        { label: '温柔摸摸头，发誓带它一起看到春天', apply: { hygge: 30, san: 28, petEvolve: true } },
        { label: '给它拉好小毯子继续守着夜灯', apply: { hygge: 26, san: 24, bodyTemp: 0.5 } }
      ]
    },
    {
      id: 'ev_h_ext_ab_zenith', phase: 'extreme', weight: 6, unique: true, genre: 'anomaly',
      title: '五轴共振：超越凡躯的冰穹视野',
      text: '你的所有异能似乎在这一刻产生了短暂的完美共振，室内的空气温度、电能流向乃至窗外每一朵雪花的轨迹都尽在掌控。',
      choices: [
        { label: '收束力量稳住人性，开启纯净巅峰', apply: { san: 24, hygge: 24, battery: 20, roomTemp: 3 } },
        { label: '彻底释放共振迎接永夜新神蜕变', apply: { mutation: 24, awakenRandom: true, san: -8, items: ['anomaly_core'] } }
      ]
    },
    {
      id: 'ev_h_ext_last_auction', phase: 'extreme', weight: 6, unique: true, genre: 'faction',
      title: '极夜闭幕前最后一场秘密拍卖',
      text: '地下防空洞发出全季最后一次拍卖广播，宣称所有压轴底牌今晚全部清仓，只留给真正笑到最后的幸存者。',
      choices: [
        { label: '入场横扫稀缺真相与生存硬货', apply: { unlockAuction: true, items: ['black_box', 'warm_tube'], cash: -1800, san: 22 } },
        { label: '把富余情报挂牌变现满载而归', apply: { cash: 7200, hygge: 20, san: 20 } }
      ]
    },
    {
      id: 'ev_h_ext_spring_promise', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '冰棱滴下的第一颗透明水珠',
      text: '午后太阳掠过南窗边缘的瞬间，外侧防弹卷帘上一根小冰棱终于颤巍巍地滴下了一颗晶莹水珠。虽然寒夜未尽，但春天已在敲门。',
      choices: [
        { label: '笑着泡好双份热饮，迎接属于你的结局', apply: { hygge: 32, san: 28, causeProgress: 10, bodyTemp: 0.6 } },
        { label: '记下这珍贵一瞬，继续稳守温暖堡垒', apply: { hygge: 26, san: 24, doorArmor: 20 } }
      ]
    }
  ];

  HC3.EVENTS.push(...HALL_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
