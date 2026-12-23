// 《寒潮末日模拟器 v23.5》30 个雪谷驿站、星穹守灯与冬日烟火事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const STATION_EVENTS = [
    // === 筹备期：驿站整装与星穹启灯（6 个）===
    {
      id: 'ev_st_prep_cedar_lamp', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '木作坊收工前赠出的松木小夜灯盒',
      text: '刨得细腻光滑的松木框里透出琥珀色柔光，一打开就有淡淡的林间松香，摆在床头连入睡都变得格外安稳。',
      choices: [
        { label: '摆在枕边当作每晚专属阅读灯', apply: { cash: -120, hygge: 26, san: 22 } },
        { label: '配两节高容量充电池双倍续航', apply: { cash: -180, battery: 10, hygge: 28, san: 22 } }
      ]
    },
    {
      id: 'ev_st_prep_oat_jar', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '粮油铺打包好的真空即食燕麦核桃桶',
      text: '冲一点热水就能变成浓稠香滑的暖胃早餐，耐放又抗饿，最适合极寒早晨赖在被窝里慢慢享用。',
      choices: [
        { label: '搬回三大桶码放在防潮货架上', apply: { cash: -170, food: 12, hygge: 22, san: 16 } },
        { label: '顺带称两袋葡萄干蜂蜜粉提味', apply: { cash: -220, food: 14, hygge: 28, san: 20 } }
      ]
    },
    {
      id: 'ev_st_prep_draft_pillow', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '缝纫店阿姨现做的加长砂砾挡风条',
      text: '塞进阳台和卧室门底刚好严丝合缝，软糯沉实不伤地板，哪怕夜里北风呼啸也一丝冷气都钻不进来。',
      choices: [
        { label: '全屋三扇主要门缝一次铺齐', apply: { cash: -140, roomTemp: 2, hygge: 22, san: 16 } },
        { label: '顺便把窗台小缝隙也用泡棉压牢', apply: { cash: -200, roomTemp: 3, hygge: 24, san: 18 } }
      ]
    },
    {
      id: 'ev_st_prep_star_chart', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '旧书市淘到的折叠防水冬季星图卷',
      text: '纸面涂了哑光防水膜，背面还印着北半球冬季冷涡常见移动路径，既能观星解闷又能辅助判断降温节奏。',
      choices: [
        { label: '展开压在书桌玻璃板下面随时查', apply: { cash: -110, causeProgress: 6, san: 18 } },
        { label: '配一支小手电留着晴夜阳台对照', apply: { cash: -150, causeProgress: 7, hygge: 20, san: 18 } }
      ]
    },
    {
      id: 'ev_st_prep_bamboo_steamer', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '五金杂货铺最后一叠双层小竹蒸笼',
      text: '寒冬里热气腾腾地蒸上两个小奶黄包或红薯，连带着满屋子雾气都会让人觉得生活踏实又治愈。',
      choices: [
        { label: '洗净晾干收进厨房高频操作格', apply: { cash: -130, food: 6, hygge: 26, san: 20 } },
        { label: '再带一包防粘硅油蒸笼纸备齐', apply: { cash: -160, food: 8, hygge: 28, san: 22 } }
      ]
    },
    {
      id: 'ev_st_prep_station_bell', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '社区驿站门廊挂起的邻里平安小铃铛',
      text: '物业大叔笑着说，以后大家出门拿快递或顺路帮带东西，摇一声铃铛就能打个招呼，彼此都多份照应。',
      choices: [
        { label: '主动留下自家应急工具借用清单', apply: { reputation: 20, san: 18, hygge: 16 } },
        { label: '把邻里联络表同步抄进随身手账', apply: { reputation: 14, causeProgress: 4, san: 16 } }
      ]
    },

    // === 初寒期：雪谷初静与灯影微暖（6 个）===
    {
      id: 'ev_st_early_hot_milk', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '初降霜那晚撒了肉桂粉的温热甜牛奶',
      text: '瓷杯烫手却刚好舒适，奶皮轻轻飘在表层。窗外的树梢已经挂起毛茸茸的白霜，安静得像童话小镇。',
      choices: [
        { label: '窝在沙发毛毯里一口口慢慢喝光', apply: { food: 4, hygge: 28, san: 24 } },
        { label: '喝完顺手把明天早上的热水壶灌满', apply: { hygge: 22, san: 20, battery: 6 } }
      ]
    },
    {
      id: 'ev_st_early_parcel_help', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '帮腿脚不便的楼下阿姨拎回防寒纸箱',
      text: '阿姨感激得不行，硬是塞给你一小袋自家晒的脆脆红薯干，笑着叮嘱你降温天千万别忘了多穿袜子。',
      choices: [
        { label: '笑着收下并约好下次下雪继续搭手', apply: { food: 6, reputation: 22, hygge: 26, san: 22 } },
        { label: '顺带帮她把门口防滑地毯铺整齐', apply: { reputation: 26, hp: 6, hygge: 22, san: 20 } }
      ]
    },
    {
      id: 'ev_st_early_thermo_check', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '给客厅和阳台双点温度计做同步校准',
      text: '两块显示屏并排一比，室内比室外稳稳高出一大截。你顺手记录下初始温差基线，心里踏实得不行。',
      choices: [
        { label: '把数据记入小本本方便追踪走势', apply: { causeProgress: 5, roomTemp: 1, san: 18 } },
        { label: '顺便把加湿小水碗放在暖风口旁', apply: { roomTemp: 1, hygge: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_st_early_wool_socks', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '在暖气旁烘得蓬松柔软的厚羊绒中筒袜',
      text: '刚套上脚那一刻仿佛踩进了晒透阳光的云朵里，整个人从脚底板到耳朵尖都跟着舒展起来。',
      choices: [
        { label: '顺便把两条备用毛巾也烘干叠好', apply: { hygge: 28, san: 24, hp: 6 } },
        { label: '美滋滋窝在椅上翻两页喜欢的画册', apply: { hygge: 30, san: 26 } }
      ]
    },
    {
      id: 'ev_st_early_barter_batteries', phase: 'early', weight: 6, unique: true, genre: 'trade',
      title: '驿站快递小哥拿两盒暖宝宝换保温贴膜',
      text: '小哥说骑车跑片区时膝盖容易凉，正好你有富余的隔热铝膜，两人痛快交换还互相说了句一路平安。',
      choices: [
        { label: '多送他一包即热姜茶当作冬日慰问', apply: { roomTemp: 1, reputation: 24, hygge: 26, san: 22 } },
        { label: '把换来的暖宝宝放进随身急救包', apply: { hp: 10, reputation: 16, hygge: 20 } }
      ]
    },
    {
      id: 'ev_st_early_clear_sky', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '冷锋过境前夜异常清透的青蓝色天幕',
      text: '空气干燥得几乎没有雾气，远山轮廓锋利如剪纸。你对照冬夜星图发现高空风向正在悄然逆转。',
      choices: [
        { label: '记录风向突变时间点与气压读数', apply: { causeProgress: 7, san: 18 } },
        { label: '安静看会儿星星顺便调整呼吸节奏', apply: { hygge: 24, san: 24, causeProgress: 4 } }
      ]
    },

    // === 中寒期：雪谷守驿与温暖互助（6 个）===
    {
      id: 'ev_st_mid_sweet_potato', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '小烤箱里滋滋冒糖油的流心红心红薯',
      text: '金黄滚烫的薯肉香气霸道地漫开，一勺舀下去烫嘴又香甜，简直是零下二十多度最顶级的治愈魔法。',
      choices: [
        { label: '趁热配一杯热绿茶解腻又舒心', apply: { food: 8, hygge: 32, san: 26 } },
        { label: '分半个装保温盒留给值班保安大叔', apply: { food: 4, reputation: 24, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_st_mid_relay_note', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '单元驿站信箱上贴满的暖心便签墙',
      text: '有分享省电妙招的，有互相借感冒药的，还有小朋友画的彩虹小太阳，冰冷的走廊瞬间变得像家一样暖。',
      choices: [
        { label: '贴上一张自家的隔热封窗小经验', apply: { reputation: 24, san: 24, hygge: 22 } },
        { label: '拍照留念把这份暖意记进手账本', apply: { reputation: 16, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_st_mid_beacon_blink', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '远方山脊气象塔闪烁的三长一短黄光',
      text: '那是寒潮来袭前约定好的自动巡检信号，代表高海拔站点仍在顽强运行并持续向城里回传天气数据。',
      choices: [
        { label: '用望远镜记录闪烁周期与方位角', apply: { causeProgress: 8, san: 22 } },
        { label: '在窗台也挥两下小暖灯遥相呼应', apply: { causeProgress: 5, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_st_mid_battery_warm', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '给备用电池组穿上定制保温棉外套',
      text: '低温下锂电池掉电飞快，你用多余的毛毡和泡沫给电池箱做了个小暖窝，实测续航时间一下子稳住了。',
      choices: [
        { label: '顺带把移动电源也全部充满编号', apply: { battery: 16, san: 20 } },
        { label: '把这个防寒小法子发进楼内群聊', apply: { battery: 12, reputation: 22, san: 20 } }
      ]
    },
    {
      id: 'ev_st_mid_snow_trade', phase: 'mid', weight: 6, unique: true, genre: 'trade',
      title: '雪地小车队带来的一箱耐储脆甜富士苹果',
      text: '苹果表面结着细细白霜，切开后清脆多汁，淡淡果香仿佛把久违的秋日阳光直接端进了客厅。',
      choices: [
        { label: '爽快买下十颗分装在阴凉储藏格', apply: { cash: -130, food: 12, hygge: 30, san: 24 } },
        { label: '选两颗最大最红的送给邻居小朋友', apply: { cash: -130, food: 10, reputation: 24, hygge: 28 } }
      ]
    },
    {
      id: 'ev_st_mid_vinyl_soft', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '收音机里飘出的温暖八十年代钢琴小曲',
      text: '轻柔的音符在暖黄灯光下缓缓流淌，外头雪片啪嗒啪嗒敲着玻璃，你难得放空思绪享受这段纯粹静谧。',
      choices: [
        { label: '泡杯花茶闭眼静听整首温柔曲子', apply: { hygge: 32, san: 28 } },
        { label: '跟着旋律顺手整理好客厅小茶几', apply: { hygge: 28, san: 26, roomTemp: 1 } }
      ]
    },

    // === 深寒期：星穹守灯与炉火长明（6 个）===
    {
      id: 'ev_st_deep_dumpling_night', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '深寒夜滚烫出锅的白菜猪肉手工水饺',
      text: '皮薄馅足，咬开还会飙出一小口鲜甜肉汁。窗外寒风凛冽，屋里却热气氤氲，这反差感爽得让人忍不住笑出声。',
      choices: [
        { label: '蘸点香醋辣油大快朵颐吃到微汗', apply: { food: 10, hp: 12, hygge: 36, san: 30 } },
        { label: '盛出一小碗热乎饺子汤慢慢暖胃', apply: { food: 8, hp: 10, hygge: 34, san: 28 } }
      ]
    },
    {
      id: 'ev_st_deep_star_bridge', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '极寒夜空难得显现的淡淡翡翠极光丝带',
      text: '宛如天空被谁轻轻挥洒了一笔荧光水彩，在深蓝星幕下缓缓摇曳。你屏住呼吸记录下罕见的地磁波动峰值。',
      choices: [
        { label: '对照星图推算磁层恢复正常窗口', apply: { causeProgress: 10, san: 28 } },
        { label: '静静欣赏这辈子难得一见的奇迹', apply: { hygge: 36, san: 34, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_st_deep_door_seal_upgrade', phase: 'deep', weight: 6, unique: true, genre: 'survival',
      title: '在阳台玻璃内侧加装的透明气泡隔热层',
      text: '喷点清水轻轻一贴就服服帖帖，阳光依然能透进来，冷辐射却被隔绝大半，客厅体感温度蹭蹭往上涨。',
      choices: [
        { label: '把书房朝北那扇小窗也顺手封好', apply: { roomTemp: 3, hp: 8, san: 24 } },
        { label: '把剩下的气泡膜剪裁留给对门邻居', apply: { roomTemp: 2, reputation: 26, hygge: 26, san: 24 } }
      ]
    },
    {
      id: 'ev_st_deep_group_wish', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '邻居们在群里接龙写下春暖后的第一顿饭',
      text: '火锅、烧烤、冰淇淋、街头小面一条条刷屏，大家都笑眯眯地畅想着未来，整栋楼的士气被点亮得暖洋洋。',
      choices: [
        { label: '认真写下最想吃的那家街角小店', apply: { reputation: 24, hygge: 34, san: 30 } },
        { label: '约定回暖后在楼下办场露天茶会', apply: { reputation: 30, hygge: 32, san: 28 } }
      ]
    },
    {
      id: 'ev_st_deep_wool_nest', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '被炉模式开启后的极致宅家充能之夜',
      text: '把加厚毛毯稳稳压在桌沿，下面放着低功率暖脚器，上面摆着橘子、热茶和笔记，惬意得像住在避世小驿站。',
      choices: [
        { label: '安心窝着写完本周的温暖小日记', apply: { hygge: 38, san: 34, causeProgress: 4 } },
        { label: '早早钻进暖和被窝深度恢复体力', apply: { hp: 16, hygge: 34, san: 30 } }
      ]
    },
    {
      id: 'ev_st_deep_radio_greeting', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '邻近雪谷驿站发来的跨区暖心问候电报',
      text: '电波简短而明亮：我们这边柴火充足、全员平安，愿所有守灯人都能安稳等到风雪退散的那一天。',
      choices: [
        { label: '回发一封平安短电并附上温度简报', apply: { causeProgress: 9, reputation: 20, san: 26 } },
        { label: '把这份好消息抄贴在楼道公告栏', apply: { reputation: 28, hygge: 30, san: 28 } }
      ]
    },

    // === 极寒期：晨光初融与守灯凯旋（6 个）===
    {
      id: 'ev_st_extreme_gold_frost', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '金红色朝阳融开窗花第一角时的温柔光线',
      text: '阳光穿透融了一半的冰晶，在木地板上投出彩虹般的小光斑。寒冬漫长，可温暖终究一步步走回来了。',
      choices: [
        { label: '坐在光斑里伸一个长长的舒服懒腰', apply: { hygge: 40, san: 38, hp: 10 } },
        { label: '泡一壶清香热茶敬这崭新的清晨', apply: { hygge: 42, san: 36, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_st_extreme_lantern_chain', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '整座社区窗台依次熄灭夜灯迎接真日光',
      text: '大家纷纷推开窗帘挥手微笑，那些陪伴了无数寒夜的小小灯火，终于圆满完成了它们的守望使命。',
      choices: [
        { label: '向楼下每一位微笑的邻居挥手致意', apply: { reputation: 34, hygge: 38, san: 36 } },
        { label: '慎重收好这盏立下大功的暖色夜灯', apply: { hygge: 40, san: 36, causeProgress: 5 } }
      ]
    },
    {
      id: 'ev_st_extreme_road_open', phase: 'extreme', weight: 6, unique: true, genre: 'survival',
      title: '雪谷主干道传来清脆有力的扫雪车笛声',
      text: '厚厚的冰壳被一寸寸推开，露出了久违的深灰柏油路面。物资通道全面恢复，春天的脚步已经清晰可闻。',
      choices: [
        { label: '把自家多余应急储备整理好备援', apply: { reputation: 30, hygge: 34, san: 34, hp: 10 } },
        { label: '在窗边笑着听那令人振奋的笛声', apply: { hygge: 38, san: 38 } }
      ]
    },
    {
      id: 'ev_st_extreme_journal_close', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '为整整一季的雪谷守灯手账画上圆满句点',
      text: '翻开每一页都是温差对比、热汤香气、星图轨迹和邻里善意。你稳稳当当地把凛冬过成了一段闪亮传奇。',
      choices: [
        { label: '在扉页签下日期与安全屋专属印记', apply: { reputation: 28, hygge: 38, san: 36, causeProgress: 6 } },
        { label: '将经验汇编成册留作长久珍藏', apply: { reputation: 34, causeProgress: 8, san: 34 } }
      ]
    },
    {
      id: 'ev_st_extreme_station_feast', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '雪谷驿站门口热闹开席的第一碗团圆甜粥',
      text: '大家排排坐晒着暖洋洋的太阳，喝着熬得稠糯香甜的桂圆红枣粥，笑声沿着整条街巷一直飘向远山。',
      choices: [
        { label: '端出自家最后那罐核桃苹果酱助兴', apply: { food: -2, reputation: 36, hygge: 40, san: 36 } },
        { label: '捧着热碗和所有人齐声庆祝凯旋', apply: { reputation: 30, hygge: 38, san: 36 } }
      ]
    },
    {
      id: 'ev_st_extreme_bright_horizon', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '站在晴朗阳台上远眺初融雪山的灿烂晨光',
      text: '空气清甜得让人想深深呼吸三大口，风里已经隐约带着松针和泥土苏醒的气息。新的四季，正张开怀抱等你。',
      choices: [
        { label: '带着满满笑意迈向温暖明亮的明天', apply: { hygge: 42, san: 40, hp: 12 } },
        { label: '铭记每一盏曾在黑夜为你亮起的灯', apply: { hygge: 40, san: 40, reputation: 20 } }
      ]
    }
  ];

  HC3.EVENTS.push(...STATION_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
