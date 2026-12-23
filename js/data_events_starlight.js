// 《寒潮末日模拟器 v14.5》30 个极夜灯海、星轨观测与冬至温暖事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const STARLIGHT_EVENTS = [
    // === 筹备期：星轨前奏（6 个）===
    {
      id: 'ev_sl_prep_telescope', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '天文社学弟低价转让双筒镜',
      text: '学校提前放假，学弟把一台镀膜极好的高倍防水双筒望远镜甩卖给你。极夜里看清对面楼动静和天象变化都很靠谱。',
      choices: [
        { label: '果断收下并做好防雾密封', apply: { cash: -420, causeProgress: 8, san: 12, reputation: 4 } },
        { label: '顺带把防潮干燥剂袋也打包', apply: { cash: -500, causeProgress: 10, battery: 4, hygge: 8 } }
      ]
    },
    {
      id: 'ev_sl_prep_thermal_socks', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '登山店清仓的美利奴羊毛长袜',
      text: '货架角落躺着最后六双原价百元的厚底羊毛袜，掌柜痛快打了对折。末日里脚底暖和，心就稳了一半。',
      choices: [
        { label: '六双全包每天都能换干爽厚袜', apply: { cash: -300, hygge: 20, san: 14, hp: 6 } },
        { label: '挑三双留足现金补电池', apply: { cash: -160, hygge: 12, san: 10, battery: 6 } }
      ]
    },
    {
      id: 'ev_sl_prep_spice_box', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '卤味摊老板转让的密封香料礼盒',
      text: '八角、桂皮、香叶、干辣椒和花椒装得满满当当。有了这盒香料，哪怕清水煮罐头也能香到让整层楼咽口水。',
      choices: [
        { label: '收下打造安全屋私房暖锅厨房', apply: { cash: -240, hygge: 22, san: 18, food: 6 } },
        { label: '分一小包给常帮手的邻居结个善缘', apply: { cash: -240, reputation: 8, san: 16, hygge: 14 } }
      ]
    },
    {
      id: 'ev_sl_prep_foam_mat', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '露营基地撤场的铝膜防潮垫',
      text: '厚达一厘米的加宽蛋巢防潮垫，铺在地板上直接把冰冷瓷砖和床垫彻底隔开。',
      choices: [
        { label: '买三张把客厅和卧室全铺严实', apply: { cash: -480, roomTemp: 2, hygge: 16, san: 10 } },
        { label: '只铺床底顺便加固窗框边缘', apply: { cash: -260, roomTemp: 1, battery: 5, hp: 4 } }
      ]
    },
    {
      id: 'ev_sl_prep_vinyl_disc', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '旧书店角落的冬天主题黑胶碟',
      text: '老板笑着说这碟放起来沙沙作响，特别像壁炉里柴火在轻轻爆裂，很适合下雪天发呆。',
      choices: [
        { label: '抱回家给长夜配一份温柔白噪音', apply: { cash: -180, san: 22, hygge: 24 } },
        { label: '多淘一张钢琴合集备用疗愈', apply: { cash: -320, san: 28, hygge: 26 } }
      ]
    },
    {
      id: 'ev_sl_prep_volt_meter', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '电工大叔转让的数字万用表',
      text: '有了这台耐寒指针清晰的小仪表，家里每块电池余量、每条电路健康度都能一目了然。',
      choices: [
        { label: '拿下并逐一检测备用电源', apply: { cash: -360, battery: 12, causeProgress: 6, san: 8 } },
        { label: '请教几招防短路接线窍门', apply: { cash: -280, battery: 8, roomTemp: 1, reputation: 4 } }
      ]
    },

    // === 初期：霜夜星火（6 个）===
    {
      id: 'ev_sl_early_window_therm', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '窗框内侧多了一道结霜预警线',
      text: '一夜大风过后，你一眼发现北窗左下角结出了一条比别处更厚的白霜，恰好提前揪出了微小漏风点。',
      choices: [
        { label: '立刻用保温胶带和发泡条封死', apply: { roomTemp: 2, battery: 6, san: 10 } },
        { label: '顺手把全屋门窗密封条重检一遍', apply: { roomTemp: 2, hygge: 14, san: 12 } }
      ]
    },
    {
      id: 'ev_sl_early_hot_oatmeal', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '清晨一碗滚烫的牛奶可可燕麦',
      text: '外头寒风卷着冰碴啪啪敲窗，你端着冒热气的大碗窝在暖绒沙发里，感觉幸福感瞬间爆棚。',
      choices: [
        { label: '慢悠悠吃完再开启今日筹备', apply: { hp: 8, san: 18, hygge: 22 } },
        { label: '多泡一小杯留到下午看雪喝', apply: { san: 14, hygge: 18, food: 6 } }
      ]
    },
    {
      id: 'ev_sl_early_star_map', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '澄澈寒夜里异常明亮的猎户座',
      text: '城市灯光全熄后，夜空竟然亮得出奇。你在阳台隔着玻璃观察星轨，隐约觉得几颗亮星之间多了一道微弱光带。',
      choices: [
        { label: '画下异常星位记进真相档案', apply: { causeProgress: 10, san: 8, mutation: 2 } },
        { label: '静静欣赏难得一见的星空夜景', apply: { san: 20, hygge: 20, hp: 4 } }
      ]
    },
    {
      id: 'ev_sl_early_group_recipe', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '业主群热议的省电焖饭神招',
      text: '楼里一位宝妈分享了用保温壶加厚毛巾焖熟大米粥的小妙招，一晚上几乎不耗电就能喝上热粥。',
      choices: [
        { label: '点赞收藏并补充自己的保温经验', apply: { reputation: 8, battery: 8, san: 14 } },
        { label: '当场用安全屋材料实测改良版', apply: { food: 8, battery: 10, hygge: 14 } }
      ]
    },
    {
      id: 'ev_sl_early_door_sticker', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '门外有人试图塞进试探小卡片',
      text: '午后猫眼里闪过一个陌生人影，悄悄往门缝塞了一张写着“收二手暖炉”的油印小纸片，眼神却直往门锁上瞟。',
      choices: [
        { label: '假装空屋不动声色暗中加固门防', apply: { san: 10, roomTemp: 1, causeProgress: 5 } },
        { label: '在群里曝光特征提醒全楼防踩点', apply: { reputation: 10, san: 12, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_sl_early_snow_light', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '厚雪反射进屋里的柔和蓝白微光',
      text: '午夜不需要开主灯，窗外积雪反射的淡淡星光铺满客厅地板，屋角的小夜灯一闪一闪像在守夜。',
      choices: [
        { label: '趁着静谧早早休息养足精神', apply: { hp: 10, san: 18, battery: 6 } },
        { label: '翻一翻手账规划下一周物资节奏', apply: { causeProgress: 6, san: 14, hygge: 14 } }
      ]
    },

    // === 中期：冬至灯海（6 个）===
    {
      id: 'ev_sl_mid_dumpling_night', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '冬至夜安全屋里的一盘热饺子',
      text: '翻出冻得硬邦邦的最后一袋速冻水饺，滚水下锅三起三落，蘸上香醋辣油那一口直接香到心里去。',
      choices: [
        { label: '放着老歌慢慢吃完一整盘', apply: { hp: 12, san: 24, hygge: 28, roomTemp: 1 } },
        { label: '留几颗在保温盒里明天继续香', apply: { food: 8, hp: 8, san: 16, hygge: 18 } }
      ]
    },
    {
      id: 'ev_sl_mid_relay_battery', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '顶楼业余电台请求借用一块满电',
      text: '负责每天转播气象公告的老哥发消息说电台备用电源见底了，只求借一点点电撑完今晚的气压播报。',
      choices: [
        { label: '爽快分出一点电量力挺信息灯塔', apply: { battery: -5, reputation: 14, causeProgress: 12, san: 16 } },
        { label: '稳妥保留核心电力但转发旧日志', apply: { reputation: 6, causeProgress: 6, battery: 4 } }
      ]
    },
    {
      id: 'ev_sl_mid_frost_art', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '玻璃冰晶拼出的奇妙松林图案',
      text: '室内恒温与室外骤冷交界处，窗面上居然长出了一整片像水墨松林一样的冰晶纹，怎么看都像件艺术品。',
      choices: [
        { label: '泡杯热茶当免费艺术展看半小时', apply: { san: 22, hygge: 24, roomTemp: 1 } },
        { label: '拍照发到群里给焦虑的大家喘口气', apply: { reputation: 10, san: 18, hygge: 16 } }
      ]
    },
    {
      id: 'ev_sl_mid_ice_bridge', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '街心花园结出的奇异螺旋冰柱',
      text: '你用望远镜扫过街面时，发现喷泉冻结出的冰柱竟呈规则螺旋上升，角度和你的气温日志惊人吻合。',
      choices: [
        { label: '记录下螺旋角度补充进真相线索', apply: { causeProgress: 14, san: 8, mutation: 3 } },
        { label: '记个心眼加强门窗防寒巡检', apply: { roomTemp: 2, san: 12, hp: 4 } }
      ]
    },
    {
      id: 'ev_sl_mid_warm_bottle', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '旧热水袋配自制针织毛衣外套',
      text: '翻箱倒柜找到一只完好的厚胶热水袋，再套上干净毛线套塞进被窝脚头，一夜到天亮都暖融融的。',
      choices: [
        { label: '推广成每晚睡前固定暖被仪式', apply: { roomTemp: 2, hygge: 24, san: 18 } },
        { label: '省下部分电暖功率换更高续航', apply: { battery: 10, hygge: 16, san: 12 } }
      ]
    },
    {
      id: 'ev_sl_mid_night_watch', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '楼下小偷被防滑冰面直接滑倒',
      text: '半夜两个鬼祟身影想摸到单元门撬锁，结果踩中门口冻成镜面的暗冰，当场摔了个大马趴狼狈逃跑。',
      choices: [
        { label: '在群里幽默播报提醒大家防滑防盗', apply: { reputation: 12, san: 18, hygge: 14 } },
        { label: '安静记下时间点加强夜间警戒', apply: { san: 12, roomTemp: 1, hp: 4 } }
      ]
    },

    // === 深寒期：星光守望（6 个）===
    {
      id: 'ev_sl_deep_lantern_row', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '对楼阳台亮起的一排彩色小串灯',
      text: '最难熬的深寒夜里，对面三户人家默契地挂起电池暖黄串灯，在零下五十度的风雪里闪着倔强的微光。',
      choices: [
        { label: '挂上自己的暖灯一起点亮夜空', apply: { san: 24, hygge: 26, reputation: 10 } },
        { label: '默默举杯致敬这群清醒的幸存者', apply: { san: 22, hygge: 24, hp: 6 } }
      ]
    },
    {
      id: 'ev_sl_deep_static_spark', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '指尖在毛毯上划出的淡紫电弧',
      text: '极干冷的深寒夜里，静电比平时强了十倍，指尖划过绒毯的瞬间竟拉出一串清晰的淡紫光点，让你莫名觉得体内热流涌动。',
      choices: [
        { label: '仔细捕捉这丝奇异能量脉动', apply: { mutation: 6, bodyLoad: 4, causeProgress: 12, san: -3 } },
        { label: '加湿毛巾放暖气旁保持清爽安全', apply: { san: 18, hygge: 18, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_sl_deep_ginger_tea', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '炉边慢煮的一壶陈皮红糖老姜茶',
      text: '深寒期空气冷得像刀片，屋里却弥漫着甜辣辛香的热气。一口喝下去从喉咙一路暖到指尖。',
      choices: [
        { label: '配着饼干享受极寒里的贵宾待遇', apply: { hp: 10, san: 24, hygge: 26, roomTemp: 2 } },
        { label: '灌进保温壶存着明天随时润喉', apply: { hp: 8, san: 18, battery: 6, hygge: 16 } }
      ]
    },
    {
      id: 'ev_sl_deep_cable_check', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '严寒考验下的电源线柔韧度体检',
      text: '你拿着手电顺着储能箱线路查了一遍，提前把一根略微发硬的旧线换成了耐寒硅胶线，安全系数再上一层楼。',
      choices: [
        { label: '完成全屋电路换新与负荷优化', apply: { battery: 12, roomTemp: 2, san: 12 } },
        { label: '顺手把备用电池按电量排好队', apply: { battery: 10, hygge: 12, san: 10 } }
      ]
    },
    {
      id: 'ev_sl_deep_moon_halo', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '满月周围套着的巨大双重冰晕',
      text: '冷月当空，高空冰晶折射出一圈清亮而规整的双层光环，全城像被扣在了一只巨大的水晶玻璃罩里。',
      choices: [
        { label: '测算冰晕折射角补齐真相拼图', apply: { causeProgress: 16, san: 10 } },
        { label: '关灯披毯安静许下开春小愿望', apply: { san: 26, hygge: 28, hp: 4 } }
      ]
    },
    {
      id: 'ev_sl_deep_silent_chat', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '凌晨一点群里的互报平安接龙',
      text: '没有争吵没有索取，大家只是悄悄接龙写下“三单元暖着”“六层平安”，简简单单四个字却比黄金还沉。',
      choices: [
        { label: '稳稳接上“暖灯在，一切安好”', apply: { reputation: 12, san: 22, hygge: 22 } },
        { label: '顺带附上一条明日降温预警', apply: { reputation: 14, causeProgress: 8, san: 16 } }
      ]
    },

    // === 极寒终局期：星轨黎明（6 个）===
    {
      id: 'ev_sl_ext_gold_ridge', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '远山雪线泛出的第一抹玫瑰金',
      text: '天际厚云终于裂开宽宽一道口子，玫瑰金色的晨光第一次温柔地洒在冰封的城市屋顶上。',
      choices: [
        { label: '冲杯热可可迎接这迟来的日出', apply: { san: 30, hygge: 32, hp: 10 } },
        { label: '第一时间向全楼播报天色转暖', apply: { reputation: 16, san: 24, causeProgress: 12 } }
      ]
    },
    {
      id: 'ev_sl_ext_therm_turn', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '室外温度计首次停住下跌的清晨',
      text: '你盯着窗外探头看了整整三分钟，那道一路往下的蓝色折线终于彻底走平，并悄悄向上翘起了一度。',
      choices: [
        { label: '导出完整曲线锁定寒潮终局数据', apply: { causeProgress: 18, san: 18, battery: 6 } },
        { label: '在墙上用红笔画下这个历史节点', apply: { san: 26, hygge: 26, reputation: 10 } }
      ]
    },
    {
      id: 'ev_sl_ext_pantry_feast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极夜收官日的安全屋暖炉小宴',
      text: '你把最珍藏的罐头、红酒和热汤摆满小餐桌，门外寒霜正在退场，门内炉火依然明亮如初。',
      choices: [
        { label: '犒劳一路稳扎稳打的自己', apply: { hp: 16, san: 30, hygge: 34, roomTemp: 2 } },
        { label: '顺手清点结余物资准备迎接春天', apply: { food: 12, battery: 10, san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_sl_ext_clean_snow', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '趁着回暖晴日提前加固排水槽',
      text: '大降温后紧接着往往是融雪渗水。你未雨绸缪提前清理了窗台冰沿，把下一个隐患也悄悄化解。',
      choices: [
        { label: '做好融雪防水准备稳赢开春', apply: { roomTemp: 2, battery: 8, san: 16, reputation: 6 } },
        { label: '顺手帮对门提醒一句融冰注意', apply: { reputation: 14, san: 20, hygge: 18 } }
      ]
    },
    {
      id: 'ev_sl_ext_dawn_radio', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '全城应急频段重新恢复清晰信号',
      text: '沙沙电流声散去后，广播员微带哽咽却清晰无比的声音响彻房间：“各社区请注意，强寒潮核心已过境。”',
      choices: [
        { label: '静静听完广播长长舒了一口气', apply: { san: 28, hygge: 30, hp: 10 } },
        { label: '把这段信号记进跨周目传奇档案', apply: { causeProgress: 14, reputation: 14, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_ext_new_epoch', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '写在安全屋日志最后一页的日期',
      text: '你合上那本记满温差、菜单、星轨与邻居笑话的厚日志，窗外冰棱晶莹闪亮，新纪元的风已经轻轻吹起。',
      choices: [
        { label: '珍藏这本日志迎接暖灯新生活', apply: { san: 32, hygge: 34, hp: 12, roomTemp: 2 } },
        { label: '整理一份极寒生存经验分享全城', apply: { reputation: 18, causeProgress: 14, san: 26 } }
      ]
    }
  ];

  HC3.EVENTS.push(...STARLIGHT_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
