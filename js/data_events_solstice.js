// 《寒潮末日模拟器 v16.5》30 个寒潮余韵、长明暖灯与守望纪元事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const SOLSTICE_EVENTS = [
    // === 筹备期：暖灯序曲（6 个）===
    {
      id: 'ev_so_prep_wool_rug', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '家居仓甩卖的加厚几何羊毛地毯',
      text: '最后一卷三米宽的长绒地毯只卖平时三分之一的价格。铺在客厅中央后，光脚踩上去像陷进了晒满太阳的云朵。',
      choices: [
        { label: '立刻铺满核心活动区升温度', apply: { cash: -480, roomTemp: 2, hygge: 22, san: 14 } },
        { label: '剪裁一角垫在床边省下预算', apply: { cash: -260, roomTemp: 1, hygge: 14, san: 12 } }
      ]
    },
    {
      id: 'ev_so_prep_honey_jar', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '山货大叔带来的两罐结晶老蜂蜜',
      text: '天然成熟的洋槐蜜放几年都不坏，深寒夜里挖一勺冲温水，润喉又迅速补能。',
      choices: [
        { label: '两罐全收当安全屋冬季能量糖库', apply: { cash: -320, food: 12, hp: 8, hygge: 18 } },
        { label: '收一罐再搭几袋红枣干', apply: { cash: -220, food: 8, san: 16, hygge: 16 } }
      ]
    },
    {
      id: 'ev_so_prep_insul_board', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '装修队剩下的挤塑保温板边角料',
      text: '几块密度极高的蓝灰色保温板刚好能把阳台门和储藏柜背面彻底隔绝成恒温小舱。',
      choices: [
        { label: '搬回家把冷桥死角全部贴严', apply: { cash: -420, roomTemp: 2, battery: 6, san: 10 } },
        { label: '先补最透风的厨房外墙', apply: { cash: -240, roomTemp: 1, battery: 4, hp: 4 } }
      ]
    },
    {
      id: 'ev_so_prep_brass_bell', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '古玩摊淘到的清脆黄铜防盗门铃',
      text: '不需要电也不怕低温，只要门外有人轻碰门把就会发出一声短促悦耳的“叮”。',
      choices: [
        { label: '挂在内门把手上当纯机械预警', apply: { cash: -140, san: 14, causeProgress: 4, hygge: 8 } },
        { label: '顺带请摊主讲讲老式门栓保养术', apply: { cash: -180, san: 12, reputation: 6, hp: 4 } }
      ]
    },
    {
      id: 'ev_so_prep_radio_ant', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '业余无线电玩家转手的软磁天线',
      text: '接上这根细长软天线后，原本沙沙作响的短波频段一下子清晰了三倍，连远处山站的报时都听得真真切切。',
      choices: [
        { label: '果断入手提升真相破译效率', apply: { cash: -380, causeProgress: 10, san: 10, battery: 4 } },
        { label: '只拷贝一份应急频段对照表', apply: { causeProgress: 7, san: 8, hygge: 6 } }
      ]
    },
    {
      id: 'ev_so_prep_cocoa_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '进口超市临期打折的铁罐黑可可',
      text: '浓郁微苦的可可粉配上奶粉和热开水，能瞬间把零下四十度的黑夜变成冬日咖啡馆。',
      choices: [
        { label: '搬回两罐存进恒温储物格', apply: { cash: -260, items: ['cocoa'], hygge: 22, san: 18 } },
        { label: '先买一罐今晚试喝暖暖胃', apply: { cash: -140, hygge: 16, san: 14, hp: 4 } }
      ]
    },

    // === 初期：寒雾初起（6 个）===
    {
      id: 'ev_so_early_frost_pane', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '晨起时阳台玻璃上的金色冰霜',
      text: '微弱冬阳穿过冰霜把屋里照得暖洋洋的，你伸个懒腰发现室内湿度和温度都稳得出奇。',
      choices: [
        { label: '冲杯热蜂蜜水开启美好一天', apply: { hp: 8, san: 18, hygge: 20 } },
        { label: '顺手记录清晨室外与室内温差', apply: { causeProgress: 6, roomTemp: 1, san: 12 } }
      ]
    },
    {
      id: 'ev_so_early_group_warm', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '业主群里分享的窗帘夹层防风法',
      text: '有人灵机一动把闲置锡纸防潮垫夹在两层厚窗帘中间，实测一晚上能多锁住两度暖意。',
      choices: [
        { label: '照搬改良立刻给自家升级保温', apply: { roomTemp: 2, battery: 8, san: 12 } },
        { label: '回帖补充密封胶条技巧收获点赞', apply: { reputation: 10, san: 16, hygge: 12 } }
      ]
    },
    {
      id: 'ev_so_early_hall_footstep', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '半夜门外试探门锁的轻浮脚步声',
      text: '你的铜铃轻轻叮了一声，猫眼画面里两个小混混发现防爆门厚得离谱，骂骂咧咧灰溜溜撤走了。',
      choices: [
        { label: '稳坐屋里喝口热茶笑看小丑退场', apply: { san: 18, hygge: 18, reputation: 4 } },
        { label: '在群里匿名发个预警帮邻居留心', apply: { reputation: 10, neighborHate: -6, san: 14 } }
      ]
    },
    {
      id: 'ev_so_early_porridge', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '保温焖烧锅里熬透的小米红枣粥',
      text: '一掀盖热气扑面而来，绵密香甜的米油瞬间把冷空气隔绝在三米之外。',
      choices: [
        { label: '趁热喝完两大碗暖透全身', apply: { hp: 10, san: 18, hygge: 22 } },
        { label: '留半锅当深夜值守宵夜', apply: { food: 6, hp: 6, san: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_so_early_compass_spin', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '桌角老式指北针轻微偏转三度',
      text: '原本稳稳指北的红针在昨晚风雪最猛时悄悄偏了一下，似乎在呼应地磁环境的异常波动。',
      choices: [
        { label: '连续三天记录偏角寻找规律', apply: { causeProgress: 10, san: 8 } },
        { label: '收进铁盒避开干扰保持平常心', apply: { san: 16, hygge: 12, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_so_early_battery_warm', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '给备用电池穿上自制保温棉马甲',
      text: '低温会让电池容量大幅缩水，你给储能箱贴上一圈保温棉后，夜间放电稳定性明显提高了一截。',
      choices: [
        { label: '把所有电芯统一归入恒温区', apply: { battery: 12, roomTemp: 1, san: 10 } },
        { label: '顺带把充电线头也做好防折护套', apply: { battery: 8, hygge: 12, san: 10 } }
      ]
    },

    // === 中期：长明守夜（6 个）===
    {
      id: 'ev_so_mid_orange_tea', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '雪夜小锅现煮的冰糖雪梨陈皮饮',
      text: '干燥暖气屋里喝上一杯润润的清甜热饮，窗外白雪纷纷扬扬，简直是末日里的神仙日子。',
      choices: [
        { label: '边喝边补完一部离线治愈电影', apply: { san: 24, hygge: 26, hp: 6 } },
        { label: '装进小保温壶备着随时润嗓', apply: { hp: 8, san: 16, battery: 6, hygge: 16 } }
      ]
    },
    {
      id: 'ev_so_mid_circuit_box', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '无声换回一块成色崭新的旧电路板',
      text: '楼里一位做维修的老哥急需一口热粮，拿出一块防潮袋封好的完好电路板与你痛快置换。',
      choices: [
        { label: '稳妥收入仓库升级安全屋核心', apply: { items: ['pcb_board'], reputation: 8, san: 12 } },
        { label: '额外回赠一袋暖贴拉满口碑', apply: { items: ['pcb_board'], reputation: 12, san: 16, hygge: 10 } }
      ]
    },
    {
      id: 'ev_so_mid_ice_pillar', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '远处塔吊上垂下的十米晶莹冰帘',
      text: '冷阳光斜射穿过透明冰柱，在雪地上投出几道绚丽的彩虹色斑，连观测日记都忍不住多记了两行。',
      choices: [
        { label: '记录冰层折射特征补全真相图谱', apply: { causeProgress: 12, san: 10 } },
        { label: '纯粹欣赏这难得的极地奇景', apply: { san: 22, hygge: 22, hp: 4 } }
      ]
    },
    {
      id: 'ev_so_mid_quiet_cheer', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '业主群匿名投来的十个大拇指',
      text: '你随手发的防冻水管小贴士救了整整四户人家的洗漱管道，群里安静了一秒后刷起一排排真诚的感谢。',
      choices: [
        { label: '顺势发起互帮互助经验库', apply: { reputation: 16, san: 20, hygge: 18 } },
        { label: '保持低调回复一句“大家平安就好”', apply: { reputation: 12, san: 18, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_so_mid_trap_oil', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '门外伪装空屋贴纸戏耍了踩点者',
      text: '几个不怀好意的流窜者看到门上积满假灰与旧报纸，连敲都没敲就转身走了，连一点力气都不用费。',
      choices: [
        { label: '稳稳偷着乐再泡杯热可可庆祝', apply: { san: 20, hygge: 22, roomTemp: 1 } },
        { label: '顺手更新陷阱巡检记录保持警惕', apply: { san: 14, hp: 6, reputation: 4 } }
      ]
    },
    {
      id: 'ev_so_mid_nap_sun', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '午后斜照进沙发的二十分钟暖阳',
      text: '厚重云层破开小小一角，一束久违的淡金日光正好落在你的毛毯上，整个人都暖得像刚晒过的棉被。',
      choices: [
        { label: '闭眼打个踏实又解压的小盹', apply: { hp: 12, san: 24, hygge: 26 } },
        { label: '趁机晒一晒备用厚毛袜', apply: { roomTemp: 2, hygge: 20, san: 16 } }
      ]
    },

    // === 深寒期：冰封暖星（6 个）===
    {
      id: 'ev_so_deep_red_soup', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下五十二度夜里的番茄牛肉罐头锅',
      text: '浓稠酸甜的番茄汤咕嘟冒泡，几片午餐肉在锅里翻滚，整个安全屋的幸福指数瞬间拉到顶格。',
      choices: [
        { label: '慢慢享完这顿神仙级深夜暖锅', apply: { hp: 14, san: 26, hygge: 28, roomTemp: 2 } },
        { label: '省一半汤底明天早上继续下面条', apply: { food: 10, hp: 8, san: 18, hygge: 20 } }
      ]
    },
    {
      id: 'ev_so_deep_snow_crystal', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '窗外雪粒落下时带着微弱蓝白萤光',
      text: '只有在最深的极夜里才会出现的罕见折射，细碎冰尘在窗前静静悬停，仿佛时间都放慢了半拍。',
      choices: [
        { label: '认真采样记录异常低温光谱', apply: { causeProgress: 16, san: 10, mutation: 3 } },
        { label: '关灯披毯静静感受这份宁静奇迹', apply: { san: 26, hygge: 28, hp: 4 } }
      ]
    },
    {
      id: 'ev_so_deep_steel_lock', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '寒流极值夜的全屋密封满血通过测试',
      text: '外面风声像火车轰鸣，里面温度计却像被胶水粘住一样稳稳停在二十三度以上，你忍不住拍了拍防爆门。',
      choices: [
        { label: '给安全屋再做一次节能功率微调', apply: { battery: 12, roomTemp: 2, san: 14 } },
        { label: '把这套参数写进跨周目防寒手册', apply: { causeProgress: 10, san: 18, hygge: 16 } }
      ]
    },
    {
      id: 'ev_so_deep_warm_signal', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '楼上邻居用暖灯闪出“谢谢”摩斯码',
      text: '短暂的电力恢复间隙，对楼熟悉的窗口轻轻闪了两长一短。你笑着回闪一下，在黑夜里交换了最珍贵的默契。',
      choices: [
        { label: '约定每晚八点准时亮灯互报平安', apply: { reputation: 14, san: 24, hygge: 24 } },
        { label: '顺手把气象短波摘要发到群里', apply: { reputation: 16, causeProgress: 10, san: 18 } }
      ]
    },
    {
      id: 'ev_so_deep_frost_vein', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '掌心贴窗时感受到的奇异温热脉动',
      text: '原本应该冻手的双层玻璃内侧，竟然在你的指尖附近荡开了一圈若有若无的暖色涟漪。',
      choices: [
        { label: '顺势引导体内异能与寒潮共鸣', apply: { mutation: 6, bodyLoad: 4, causeProgress: 12, san: -2 } },
        { label: '收回手掌端起热茶保持人间清醒', apply: { san: 20, hygge: 20, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_so_deep_clean_filter', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '新风过滤棉清理后的清新暖空气',
      text: '花十分钟抖落细灰并换上干爽滤棉后，屋里的空气瞬间像雨后森林一样通透舒爽。',
      choices: [
        { label: '深呼吸享受满格氧感安全屋', apply: { hp: 12, san: 22, hygge: 22 } },
        { label: '顺带把备用滤芯整齐归档', apply: { battery: 8, roomTemp: 1, san: 16 } }
      ]
    },

    // === 极寒终局期：暖灯新章（6 个）===
    {
      id: 'ev_so_ext_sky_blue', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '阔别多日的湛蓝晴空重现窗外',
      text: '乌云彻底散去，明澈得像洗过一样的蓝天在头顶铺展开来，整座冰封城市在晨光下闪耀着钻石般的光泽。',
      choices: [
        { label: '冲杯热饮站在窗边深深呼气', apply: { san: 30, hygge: 32, hp: 12 } },
        { label: '第一时间拍图发群报喜鼓舞全楼', apply: { reputation: 18, san: 26, hygge: 24 } }
      ]
    },
    {
      id: 'ev_so_ext_ice_crack', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '主干道厚冰裂开的第一条融化缝隙',
      text: '阳光照暖路面后，远处的坚冰发出一声轻快脆响，昭示着长达数十天的极寒封锁正式开始瓦解。',
      choices: [
        { label: '记下解冻时点圆满收官观测日志', apply: { causeProgress: 20, san: 20, battery: 8 } },
        { label: '检查物资余量准备稳健迎接开春', apply: { food: 12, hp: 10, san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_so_ext_hearth_song', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '在安全屋里放完最后一首冬日黑胶',
      text: '熟悉的旋律在暖黄灯光下缓缓落幕，门外的世界正在苏醒，而你把自己稳稳地照顾到了最后一天。',
      choices: [
        { label: '举杯致敬一路冷静坚韧的自己', apply: { san: 32, hygge: 34, hp: 12 } },
        { label: '在日记末尾写下“春天见”', apply: { san: 30, hygge: 32, reputation: 12 } }
      ]
    },
    {
      id: 'ev_so_ext_mutual_smile', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '楼下广场出现第一批互致问候的邻里',
      text: '大家隔着雪道挥手喊话，有人提着保温壶，有人笑着拍肩。那盏熬过极夜的橙色暖灯，成了整栋楼最安心的坐标。',
      choices: [
        { label: '下楼打个招呼分享一份防寒经验', apply: { reputation: 18, san: 26, hygge: 26 } },
        { label: '留在窗口微笑挥手守望新生活', apply: { san: 28, hygge: 30, hp: 10 } }
      ]
    },
    {
      id: 'ev_so_ext_supply_surplus', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '通关前夕惊喜发现余粮充足如初',
      text: '仔细清点储物格时，你发现不仅没挨一天冻，罐头、电池和暖贴竟然还稳稳留着一大截富余。',
      choices: [
        { label: '把结余战果完整记入终局战报', apply: { food: 10, battery: 10, san: 24, hygge: 26 } },
        { label: '拿出两件热饮和邻居庆祝破冰', apply: { reputation: 18, san: 28, hygge: 28 } }
      ]
    },
    {
      id: 'ev_so_ext_lantern_legacy', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台暖灯成为新纪元的第一座地标',
      text: '寒冬退场，你的安全屋却依然散发着温柔而笃定的光芒。无论下一个风暴何时到来，你都早已准备好了。',
      choices: [
        { label: '圆满收官迎向温暖新纪元', apply: { san: 32, hygge: 36, hp: 14, roomTemp: 2 } },
        { label: '把这份从容带入下一段轮回', apply: { causeProgress: 16, san: 28, reputation: 14 } }
      ]
    }
  ];

  HC3.EVENTS.push(...SOLSTICE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
