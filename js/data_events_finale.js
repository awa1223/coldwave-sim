// 《寒潮末日模拟器 v9.5》30 个多周目既视感、群像终章与极寒余韵事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const FINALE_EVENTS = [
    // === 筹备期：多周目既视感与未卜先知（6 个）===
    {
      id: 'ev_fn_prep_dejavu_clock', phase: 'prep', weight: 6, unique: true, genre: 'weird',
      title: '凌晨三点的既视感闹钟',
      text: '你从梦里惊醒时，窗外还在下微凉的秋雨，可你清楚记得未来六十天玻璃上霜花的走向。手腕莫名发烫，仿佛上一段轮回的记忆正在轻轻提醒你先做什么。',
      choices: [
        { label: '立刻记下关键物资清单并核对门窗尺寸', apply: { causeProgress: 4, san: 14, energy: 10 } },
        { label: '先去楼下把最后两袋煤和罐头搬回来', apply: { items: ['coal_bag', 'pork_can'], hygge: 12 } }
      ]
    },
    {
      id: 'ev_fn_prep_bakery_closing', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '转角面包房的最后一批欧包',
      text: '老板夫妻打算回南方老家过冬，门口挂出买一送三的牌子。黄油和烤麦子的香气飘出很远，像在给这座即将冰封的城市道别。',
      choices: [
        { label: '全部包圆回家分装真空袋冷冻保存', apply: { cash: -500, food: 26, hygge: 18, san: 12 } },
        { label: '买两袋热乎的当夜宵并送老板一句一路平安', apply: { food: 12, san: 16, hygge: 16 } }
      ]
    },
    {
      id: 'ev_fn_prep_hardware_secret', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金店地下室的库存密封胶',
      text: '老五金店清仓时，店主悄悄打开地下室，里面码着整箱工业级耐低温发泡胶与镀锌钢条，零下六十度都不会脆裂。',
      choices: [
        { label: '咬牙收走强化门窗气密线', apply: { cash: -1800, items: ['steel_plate'], doorArmor: 20, roomTemp: 1 } },
        { label: '顺带捡些铜线和扳手充实工作台', apply: { cash: -700, items: ['copper_coil'], energy: 8 } }
      ]
    },
    {
      id: 'ev_fn_prep_old_photo', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '阳台花盆底下的旧钥匙',
      text: '整理阳台准备封窗时，你在多肉花盆下摸出一把标着顶楼水箱间的小钥匙。当年装修师傅留的备用件，这下成了整栋楼最隐秘的后手。',
      choices: [
        { label: '偷偷去确认水箱阀门并藏好钥匙', apply: { water: 24, san: 14, hygge: 10 } },
        { label: '记在防身笔记本里留作应急撤离点', apply: { causeProgress: 3, san: 12, moleClue: 1 } }
      ]
    },
    {
      id: 'ev_fn_prep_tea_master', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '茶庄老伯的陈年普洱与炭炉',
      text: '老伯听说你想买耐放的热饮，笑眯眯打包了两饼熟普和一套精致小泥炉，说寒夜里烧一壶热茶，比什么镇静剂都管用。',
      choices: [
        { label: '高价请走全套茶具当作门内仪式感', apply: { cash: -900, items: ['cocoa'], hygge: 22, san: 18 } },
        { label: '蹭一杯热茶顺便请教防潮存粮诀窍', apply: { san: 14, food: 10, hygge: 12 } }
      ]
    },
    {
      id: 'ev_fn_prep_stray_parcel', phase: 'prep', weight: 5, unique: true, genre: 'social',
      title: '驿站无人认领的加急冷链箱',
      text: '快递站即将关门，站长拜托你帮忙处理一箱联系不上收件人的高端食材，再不拿明天就化在货架上了。',
      choices: [
        { label: '按成本价接手，雪花和牛直接进冰柜', apply: { cash: -1200, items: ['wagyu', 'hotpot_base'], hygge: 20 } },
        { label: '拍照发业主群做个顺水人情降低戒心', apply: { neighborHate: -10, san: 12, hygge: 10 } }
      ]
    },

    // === 初寒期：停电初夜与群像众生相（6 个）===
    {
      id: 'ev_fn_early_stair_candle', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼道拐角的一排小蜡烛',
      text: '停电第二晚，不知哪户年轻租客在消防门边点了几根防风小蜡烛，还贴了张写着小心结冰的纸条。混乱里总算还剩一点人味。',
      choices: [
        { label: '透过猫眼默默欣赏并留一包饼干在门口', apply: { san: 18, hygge: 14, neighborHate: -8 } },
        { label: '保持警惕只观察楼道阴影是否有人偷窥', apply: { moleClue: 1, san: 10 } }
      ]
    },
    {
      id: 'ev_fn_early_phone_signal', phase: 'early', weight: 6, unique: true, genre: 'truth',
      title: '信号塔断电前的最后一条群发',
      text: '凌晨四点，手机屏幕突然闪亮，收到一条没有署名的气象内网截屏：赤道洋流与平流层温差出现异常折线，降温远没有到头。',
      choices: [
        { label: '立刻截屏存档并交叉比对既有线索', apply: { causeProgress: 6, items: ['clue_fragment'], san: 8 } },
        { label: '关掉飞行模式外的所有耗电功能安心睡觉', apply: { battery: 8, san: 12, hygge: 10 } }
      ]
    },
    {
      id: 'ev_fn_early_window_frost', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '窗花第一次爬满整块玻璃',
      text: '清晨醒来，外层真空玻璃上开出了一片像蕨类植物一样的银白霜花。屋里暖风呼呼吹着，你光脚踩在毛毯上端起热水杯，反差感拉满。',
      choices: [
        { label: '拍照留作个人极寒编年史第一页', apply: { hygge: 22, san: 16, roomTemp: 1 } },
        { label: '顺手检查窗框密封条把微弱漏风补严', apply: { doorArmor: 10, roomTemp: 2, san: 10 } }
      ]
    },
    {
      id: 'ev_fn_early_group_quiz', phase: 'early', weight: 5, unique: true, genre: 'slap',
      title: '业主群里的伪专家科普翻车',
      text: '八楼那位平时爱装懂的男邻居在群里吹牛说家里只要点十根蜡烛就能升到二十度，结果两分钟后就被物业电工当场晒出缺氧警示图。',
      choices: [
        { label: '默默截图当笑料，顺手给家里通风换气', apply: { san: 16, hygge: 16, co: -10 } },
        { label: '匿名提醒群友小心一氧化碳顺便刷好感', apply: { neighborHate: -10, san: 14, hygge: 10 } }
      ]
    },
    {
      id: 'ev_fn_early_snow_tea', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '接第一捧无尘新雪煮清茶',
      text: '暴雪下了整夜，阳台高处落了一层松软洁白的新雪。你戴着手套舀了一小碗放进壶里，看着雪花在炉火上化成清亮水珠。',
      choices: [
        { label: '慢煮一壶雪水热茶配小饼干', apply: { water: 16, hygge: 20, san: 14 } },
        { label: '留心雪水里有没有异常金属或火山灰颗粒', apply: { causeProgress: 5, san: 10 } }
      ]
    },
    {
      id: 'ev_fn_early_knock_wrong', phase: 'early', weight: 5, unique: true, genre: 'social',
      title: '敲错门后的尴尬对视',
      text: '一个裹成球的大叔在猫眼外猛敲三下喊老王借电，结果抬头看清门牌号后脸色一僵，捂着嘴飞快缩回楼梯间。',
      choices: [
        { label: '不动声色记住他的羽绒服颜色', apply: { moleClue: 1, san: 10 } },
        { label: '敲两下防爆门提醒他离远点', apply: { neighborHate: -4, san: 14, hygge: 8 } }
      ]
    },

    // === 中寒期：势力角力、黑市暗涌与工坊高光（6 个）===
    {
      id: 'ev_fn_mid_radio_song', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '短波频道里的午夜点歌台',
      text: '调频旋钮轻轻一拨，刺啦声里居然飘出一段温柔的吉他弹唱，主播声音沙哑却笑着说：只要还有一台收音机亮着，这城就没冻死。',
      choices: [
        { label: '开一罐可可跟着旋律把室内灯光调暖', apply: { san: 22, hygge: 22 } },
        { label: '记录播音频率与背景杂音推算信号塔方位', apply: { causeProgress: 6, san: 12 } }
      ]
    },
    {
      id: 'ev_fn_mid_auction_whisper', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '黑市拍卖群里的神秘匿名竞价',
      text: '你在蒙面拍卖群里随意报了个试探价，平时最嚣张的倒爷居然立刻私聊求你别抬价，甚至主动塞过来两枚铜线圈当作让利封口费。',
      choices: [
        { label: '笑纳封口费并把拍卖情报牢记于心', apply: { items: ['copper_coil'], cash: 1200, san: 16, hygge: 12 } },
        { label: '保持神秘高冷人设震慑全群', apply: { neighborHate: -6, san: 18, hygge: 14 } }
      ]
    },
    {
      id: 'ev_fn_mid_hearth_drop', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '暖炉互助社的夜间互换哨',
      text: '互助社的小姑娘冒雪在单元门外留下一个防水袋，里面是几枚用报纸包得严严实实的电池与手写致谢卡，希望换点富余干粮。',
      choices: [
        { label: '回放两盒罐头结下牢靠信誉', apply: { items: ['battery'], food: -10, san: 16, hygge: 16 } },
        { label: '收下电池并留一张安全路线提示条', apply: { items: ['battery'], causeProgress: 3, san: 12 } }
      ]
    },
    {
      id: 'ev_fn_mid_wolf_bluff', phase: 'mid', weight: 5, unique: true, genre: 'slap',
      title: '灰狼掠夺团的假停电广播',
      text: '楼道广播喇叭突然被人接通，里头传出嘶吼威胁大家交出物资保平安。你通过监控一眼看出对方脚底打滑、手电筒都快没电了。',
      choices: [
        { label: '远程闪两下强光警报把他们吓得连滚带爬', apply: { neighborHate: -12, san: 20, hygge: 16 } },
        { label: '静静记录对方口音与装备作为反击线索', apply: { moleClue: 1, san: 12 } }
      ]
    },
    {
      id: 'ev_fn_mid_craft_flow', phase: 'mid', weight: 5, unique: true, genre: 'cozy',
      title: '暖光工作台上的心流之夜',
      text: '屋外狂风呜咽，屋里只有电烙铁轻轻嘶鸣与水壶将开的咕嘟声。你把零散配件整理得井井有条，突然觉得这种秩序感格外治愈。',
      choices: [
        { label: '顺手维护全屋线路与门锁润滑', apply: { doorArmor: 16, battery: 8, san: 16, hygge: 14 } },
        { label: '整理一份精简物资账本提升效率', apply: { energy: 14, san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_fn_mid_ice_sculpture', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '楼下广场的诡异倒影冰柱',
      text: '从高处望下去，喷泉冻成了一座高达六米的晶莹冰塔，午后微弱的日光穿过它时，居然在积雪上投出七道整齐平行的高光条纹。',
      choices: [
        { label: '用望远镜细看折射角记录大气颗粒数据', apply: { causeProgress: 7, san: 10 } },
        { label: '拉上厚窗帘回到暖烘烘的客厅看电影', apply: { hygge: 20, san: 16 } }
      ]
    },

    // === 深寒期：极端天象、萌宠传奇与异能共鸣（6 个）===
    {
      id: 'ev_fn_deep_aurora_dome', phase: 'deep', weight: 6, unique: true, genre: 'weird',
      title: '覆盖半座城的碧绿极光穹顶',
      text: '零下四十五度的无云夜空突然被整片碧绿与紫红交织的极光点亮，寂静得连风声都像停住了。这一刻的壮丽几乎让人忘了寒冷。',
      choices: [
        { label: '静静注视十分钟感受灵魂共振', apply: { san: 24, hygge: 22, causeProgress: 4 } },
        { label: '记录地磁暴峰值校验气象模型', apply: { causeProgress: 9, items: ['clue_fragment'] } }
      ]
    },
    {
      id: 'ev_fn_deep_pet_lullaby', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '极夜里紧贴暖炉的呼噜声',
      text: '窗外冰雹砸在装甲卷帘上啪啪作响，屋里却只有炉火的橘光和毛孩子平稳沉甸甸的呼吸。你轻轻盖上羊毛毯，觉得人间依然值得。',
      choices: [
        { label: '靠着毛孩子打个最踏实的盹', apply: { san: 22, hygge: 24, hp: 10, energy: 12 } },
        { label: '给它煮一小碗温热肉汤当夜宵', apply: { food: -4, hygge: 26, san: 18 } }
      ]
    },
    {
      id: 'ev_fn_deep_rival_letter', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '门缝里塞进来的宿敌和解信',
      text: '曾经屡次算计你的对头居然在门外放了一小块备用电路板，纸条上字迹潦草：算我服了，这栋楼里只有你的灯一直亮着。',
      choices: [
        { label: '收下电路板并记住他的态度转变', apply: { items: ['pcb_board'], neighborHate: -16, san: 18, hygge: 14 } },
        { label: '保持零距离戒备只收材料不给回应', apply: { items: ['pcb_board'], san: 12 } }
      ]
    },
    {
      id: 'ev_fn_deep_zero_signal', phase: 'deep', weight: 5, unique: true, genre: 'truth',
      title: '零度观测会丢来的加密底片',
      text: '一段夹在旧报纸里的微型胶片被风吹进通风口预留槽，冲洗影子后是一串经纬度坐标，恰好指向你一直追查的寒潮核心。',
      choices: [
        { label: '连夜比对档案大幅推进真相', apply: { causeProgress: 11, san: 10 } },
        { label: '锁进保险箱留待黎明后再行揭露', apply: { hygge: 14, san: 16, causeProgress: 5 } }
      ]
    },
    {
      id: 'ev_fn_deep_frozen_rain', phase: 'deep', weight: 5, unique: true, genre: 'weird',
      title: '玻璃窗外悬停的静止冰珠',
      text: '一阵奇怪的静风掠过楼宇，几颗本该坠落的冰珠居然在窗沿外停顿了一秒才哗啦摔碎。你的异能脉络跟着轻轻震颤了一下。',
      choices: [
        { label: '顺势感知异能频率稳固纯净轴', apply: { san: 18, causeProgress: 5, hygge: 12 } },
        { label: '拉拢狂暴寒意强化自身抗性', apply: { mutation: 6, hp: 12, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_fn_deep_hotpot_feast', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '极夜中段的一人份满汉火锅',
      text: '外面零下五十度连铁勺都能粘皮，你却在恒温客厅里支起小铜锅，红油翻滚着嫩牛肉、冻豆腐与最后一包新鲜菜叶。',
      choices: [
        { label: '慢慢涮完这顿神仙晚饭幸福感爆表', apply: { food: 24, hygge: 30, san: 22, roomTemp: 2 } },
        { label: '拍一张冒热气特写狠狠破防业主群', apply: { neighborHate: 8, san: 24, hygge: 26 } }
      ]
    },

    // === 终局期：黎明前奏与群像收束（6 个）===
    {
      id: 'ev_fn_ext_first_melt', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '南向屋檐滴下的第一颗水珠',
      text: '正午微弱的光束扫过防弹玻璃，你突然听见窗外一声极轻的嗒。那是一滴在零下世界里憋了几十天的融水，正宣告冬天终究会输。',
      choices: [
        { label: '站在窗前安静享受这声春天的预告', apply: { san: 26, hygge: 26, causeProgress: 5 } },
        { label: '记录日照回暖速率补完观测日志', apply: { causeProgress: 10, san: 16 } }
      ]
    },
    {
      id: 'ev_fn_ext_bunker_toast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '安全屋里的最后一杯陈酿',
      text: '你望了一眼陪伴自己熬过整个冰河世纪的防爆门、储能墙和暖光台灯，默默倒满一杯红酒，向那个七天前果断行动的自己致敬。',
      choices: [
        { label: '一饮而尽迎接属于你的终局篇章', apply: { san: 28, hygge: 28, hp: 10 } },
        { label: '小酌半杯保持清醒随时应对最终变数', apply: { san: 20, energy: 15, battery: 8 } }
      ]
    },
    {
      id: 'ev_fn_ext_city_beacon', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '远方山巅亮起的孤灯信号',
      text: '极寒终局的夜空尽头，气象观测站顶峰突然亮起三长两短的强光摩尔斯信号。城市并没有死透，真正的破局时刻近在眼前。',
      choices: [
        { label: '破译信号坐标直逼最终真相', apply: { causeProgress: 14, san: 18 } },
        { label: '用手电回闪三下向远方幸存者致意', apply: { san: 22, hygge: 20, neighborHate: -10 } }
      ]
    },
    {
      id: 'ev_fn_ext_group_silence', phase: 'extreme', weight: 5, unique: true, genre: 'social',
      title: '业主群里最后一次整齐报平安',
      text: '曾经每天吵得不可开交的业主群，在熬到终局这一天忽然变得格外安静，随后一条接一条弹出简短的还在，像一场无声的幸存者点名。',
      choices: [
        { label: '也敲下一句暖烘烘的黎明见', apply: { neighborHate: -18, san: 22, hygge: 20 } },
        { label: '默默截屏保存这段难忘的末日群像', apply: { san: 18, hygge: 16 } }
      ]
    },
    {
      id: 'ev_fn_ext_echo_mirror', phase: 'extreme', weight: 5, unique: true, genre: 'weird',
      title: '防爆门金属表面浮现的旧日倒影',
      text: '当你擦拭猫眼内侧时，拉丝钢板上闪过一瞬间另一个版本的你，有的穿着研究员白大褂，有的披着冰晶披风，都在对你微微点头。',
      choices: [
        { label: '微笑回应所有走过的平行轨迹', apply: { san: 24, causeProgress: 8, hygge: 18 } },
        { label: '凝聚全部信念踏向眼前的真实世界', apply: { hp: 14, san: 20, hygge: 14 } }
      ]
    },
    {
      id: 'ev_fn_ext_spring_breeze', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '通风口飘进的一缕湿润微风',
      text: '温度计终于第一次爬回了零度线附近，换气扇带进来的空气不再割脸，反而夹着泥土解冻前那种熟悉而踏实的凉意。',
      choices: [
        { label: '深深吸一口气准备推开防爆门看春天', apply: { san: 26, hygge: 26, hp: 12 } },
        { label: '把最后一份热可可留给这难忘的终章', apply: { hygge: 30, san: 22 } }
      ]
    }
  ];

  HC3.EVENTS.push(...FINALE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
