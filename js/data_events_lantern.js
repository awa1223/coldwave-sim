// 《寒潮末日模拟器 v21.5》30 个冬夜灯市、雪原信物与人间烟火事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const LANTERN_EVENTS = [
    // === 筹备期：灯市余温与烟火筹备（6 个）===
    {
      id: 'ev_ln_prep_paper_lantern', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老街灯笼铺收摊前留下的小橘灯串',
      text: '店主奶奶把最后两串暖色LED小灯笼塞进你袋子，笑着说：挂在窗边呀，夜里看着心情都能亮堂几分。',
      choices: [
        { label: '沿着客厅书架温柔缠上一圈', apply: { cash: -80, hygge: 26, san: 20 } },
        { label: '一串挂阳台一串挂床头双倍治愈', apply: { cash: -140, hygge: 30, san: 22, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_ln_prep_dried_persimmon', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '农贸早市挂着白霜的农家溏心柿饼',
      text: '甜软得像冬日的蜜糖，塞进密封罐放阴凉处能保存很久，闲来啃一块满嘴都是阳光晒透的甜香。',
      choices: [
        { label: '拎回两大盒当极夜能量小零嘴', apply: { cash: -180, food: 10, hygge: 24, san: 18 } },
        { label: '留一盒分给常来帮忙的邻居', apply: { cash: -180, food: 6, reputation: 14, hygge: 20 } }
      ]
    },
    {
      id: 'ev_ln_prep_gloves_liner', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '劳保店特价清出的摇粒绒内胆手套',
      text: '套在防水外手套里面轻薄又锁温，拆修零件或搬运物资时指尖再也不会冻得发木。',
      choices: [
        { label: '一次备齐三双放在玄关顺手处', apply: { cash: -130, hp: 6, roomTemp: 1, san: 14 } },
        { label: '顺手把门口防滑地垫也换厚款', apply: { cash: -210, hp: 8, hygge: 18, san: 12 } }
      ]
    },
    {
      id: 'ev_ln_prep_rice_wine', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '巷尾阿姨自酿的桂花甜酒酿瓷坛',
      text: '掀开棉布就飘出一阵清甜的酒曲与桂花香，寒夜里打颗蛋花煮一碗热酒酿，从舌尖一路暖到脚底。',
      choices: [
        { label: '端回一坛小心翼翼放在恒温角', apply: { cash: -150, food: 6, hygge: 28, san: 22 } },
        { label: '顺带称两袋糯米圆子配成绝配', apply: { cash: -210, food: 10, hygge: 32, san: 24 } }
      ]
    },
    {
      id: 'ev_ln_prep_spare_crank', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金旧货箱里翻出的黄铜手摇发电器',
      text: '虽然个头不大，但摇上几分钟就能稳稳点亮小夜灯和应急收音机，完全不挑气温，可靠得令人心安。',
      choices: [
        { label: '仔细擦拭上油收入核心工具格', apply: { cash: -190, battery: 14, san: 14 } },
        { label: '测试完顺手整理好所有充电线束', apply: { cash: -190, battery: 10, hygge: 16, san: 14 } }
      ]
    },
    {
      id: 'ev_ln_prep_neighbor_card', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '物业门口贴满的邻里互助联系方式卡',
      text: '大家把各自擅长的手艺写在小卡片上：修电路、包扎伤口、做热汤、看宠物，小小的社区瞬间多了份底气。',
      choices: [
        { label: '认真填上自己的名字与可用工具', apply: { reputation: 18, san: 16, hygge: 14 } },
        { label: '拍下照片备份到纸质手账里备用', apply: { reputation: 12, san: 14, causeProgress: 4 } }
      ]
    },

    // === 初寒期：初灯相伴与暖意初生（6 个）===
    {
      id: 'ev_ln_early_snow_tea', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '初雪飘落那晚的第一壶陈皮红茶',
      text: '茶汤橙红透亮，暖香在屋子里轻轻散开。窗外的路灯把雪花照得像慢动作飞舞的星星。',
      choices: [
        { label: '坐窗边静静看完这半小时初雪', apply: { hygge: 26, san: 24 } },
        { label: '顺手把门口除雪铲挪到顺手位置', apply: { hygge: 18, san: 16, hp: 6 } }
      ]
    },
    {
      id: 'ev_ln_early_door_note', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '门把手上挂着的一小袋热乎烤栗子',
      text: '纸袋里还留着微弱余温，附着一张笑脸便签：刚才烤多了，分你一半，降温注意添衣。',
      choices: [
        { label: '在群里发声感谢并回赠两包暖贴', apply: { reputation: 18, hygge: 24, san: 20, food: 4 } },
        { label: '趁热剥开慢慢吃享受这份善意', apply: { food: 6, hygge: 28, san: 22 } }
      ]
    },
    {
      id: 'ev_ln_early_draft_test', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '点燃小香棒排查窗角最后一丝冷风',
      text: '细细的白烟刚飘到右上角就微微晃动，你立刻补上一小段密封泥，整个房间的暖意瞬间稳得像恒温箱。',
      choices: [
        { label: '顺藤摸瓜把所有插座孔也加防风盖', apply: { roomTemp: 2, hygge: 20, san: 14 } },
        { label: '把这招小技巧分享给楼内邻居', apply: { reputation: 16, roomTemp: 1, san: 14 } }
      ]
    },
    {
      id: 'ev_ln_early_cat_nap', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '电热垫上蜷成标准圆饼的打盹时光',
      text: '哪怕外面寒风呼呼刮过阳台，屋里的温度计却稳稳停在舒适区。你裹着软毛毯闭眼小憩，呼吸均匀又轻快。',
      choices: [
        { label: '踏踏实实补个二十分钟午觉', apply: { hp: 10, hygge: 28, san: 24 } },
        { label: '伸个懒腰起来整理物资储藏格', apply: { hygge: 20, san: 18, battery: 6 } }
      ]
    },
    {
      id: 'ev_ln_early_hall_lamp', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼梯间声控灯罢工后的暖光接力',
      text: '天黑得越来越早，楼道里一片漆黑。几户人家默契地在自己门外挂了一盏小功率感应灯，一路亮到一楼大厅。',
      choices: [
        { label: '挂出你的备用小灯点亮转角台阶', apply: { battery: -4, reputation: 22, hygge: 22, san: 18 } },
        { label: '把灯壳擦干净确保光线洒得更远', apply: { reputation: 16, hygge: 18, san: 16 } }
      ]
    },
    {
      id: 'ev_ln_early_frost_poem', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '旧杂志夹层里掉落的一张手写雪夜短句',
      text: '纸条背面写着“冰封千丈处，总有未冷之泉”，字迹清秀有力，让人忍不住对严寒背后的真相多了一丝好奇。',
      choices: [
        { label: '小心夹进手账当作精神书签', apply: { hygge: 20, san: 22, causeProgress: 4 } },
        { label: '核对杂志出版年份找找周边线索', apply: { causeProgress: 8, san: 14 } }
      ]
    },

    // === 中寒期：灯火成链与雪夜小市（6 个）===
    {
      id: 'ev_ln_mid_balcony_market', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '用晾衣绳和小竹篮搭起的隔空换物篮',
      text: '不想顶着刺骨北风出门，楼上楼下居然用一根结实的棉绳玩起了无接触互换：下去两包挂面，上来一罐自制辣椒酱。',
      choices: [
        { label: '放进两颗橙子换回一扎干香菇', apply: { food: 6, reputation: 20, hygge: 26, san: 22 } },
        { label: '主动帮忙加固滑轮让大家都省力', apply: { reputation: 24, hygge: 20, san: 18 } }
      ]
    },
    {
      id: 'ev_ln_mid_hot_tangerine', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '炉边烤得微微焦香的清甜小砂糖橘',
      text: '果皮一烤热就渗出清爽的柑橘精油，剥开吃进嘴里温润甘甜，整个客厅都像被搬进了暖洋洋的秋末午后。',
      choices: [
        { label: '连烤三个配着热水慢悠悠吃完', apply: { food: -1, hygge: 30, hp: 8, san: 24 } },
        { label: '留两个放桌上当天然香氛小摆件', apply: { hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_ln_mid_lantern_riddle', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '对讲机里临时开场的冬夜猜灯谜擂台',
      text: '平时安静的公共频道今晚格外热闹，大家你出题我抢答，笑声穿过电流沙沙声，让漫长的寒夜一下子短了一半。',
      choices: [
        { label: '抢答一题关于星星和暖灯的谜语', apply: { reputation: 20, hygge: 26, san: 24 } },
        { label: '自己也出一道轻松生活小谜语', apply: { reputation: 22, hygge: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_ln_mid_heat_pack_trick', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '把半温的暖宝宝放进鞋垫里续命半天',
      text: '你意外发现密封回温后还能再发几个小时柔热，放在储物箱旁边刚好帮精密电池多扛了一轮低温考验。',
      choices: [
        { label: '把这套省耗法用在本局核心设备上', apply: { battery: 12, roomTemp: 1, san: 16 } },
        { label: '整理成两句话小贴士发给邻居们', apply: { reputation: 18, battery: 8, san: 16 } }
      ]
    },
    {
      id: 'ev_ln_mid_snow_lantern', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '窗台上用冰碗点亮的一枚晶莹冰灯',
      text: '把水桶冻出薄薄的冰壳后倒扣出来，中间放一枚小电子蜡烛，淡蓝冰壁透出柔和金光，美得像童话里的小城堡。',
      choices: [
        { label: '静静欣赏这冰火相映的绝美画面', apply: { hygge: 32, san: 26 } },
        { label: '拍进手账记忆卡纪念第无数个暖夜', apply: { hygge: 28, san: 24, reputation: 6 } }
      ]
    },
    {
      id: 'ev_ln_mid_radio_weather', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '短波里夹杂着民间气象站的手报数据',
      text: '一位不知名爱好者坚持每天报出气压、云层和风向变化，朴素而认真的声音给了你不少可靠的参考依据。',
      choices: [
        { label: '细心抄录进温差对比表里核验', apply: { causeProgress: 10, san: 16 } },
        { label: '在频道里发出一声简洁的收到致谢', apply: { reputation: 18, san: 18, hygge: 16 } }
      ]
    },

    // === 深寒期：深雪信物与心火不灭（6 个）===
    {
      id: 'ev_ln_deep_keepsake_scarf', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '翻出箱底那条带着阳光记忆的旧格纹围巾',
      text: '轻轻绕在脖子上，柔软的羊毛摩擦着下巴，仿佛一瞬间回到了那个微风拂面、街头飘着烤红薯香气的平凡傍晚。',
      choices: [
        { label: '裹着它泡一杯热腾腾的姜茶发呆', apply: { hygge: 34, san: 28, roomTemp: 1 } },
        { label: '叠整齐放在床头当安心小靠枕', apply: { hygge: 28, hp: 8, san: 24 } }
      ]
    },
    {
      id: 'ev_ln_deep_warm_soup_pot', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '零下六十度夜里的全楼“云端干杯”仪式',
      text: '大家约好晚上九点同时端起手里的热开水、姜汤或红茶，在群里发出一句“干杯，我们都好好的”，暖意瞬间刷屏。',
      choices: [
        { label: '举起热茶诚挚祝愿大家平安迎春', apply: { reputation: 26, hygge: 30, san: 26 } },
        { label: '默默喝完顺手巡检一遍门窗锁扣', apply: { hp: 8, san: 20, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_ln_deep_silent_repair', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '用铜丝和耐寒胶巧修老旧插排开关',
      text: '指尖稳稳拧紧最后一颗小螺丝，指示灯重新亮起温柔的暗橙色。亲手修好一件小东西的成就感，比什么都治愈。',
      choices: [
        { label: '加装一道过载保护确保绝对安心', apply: { battery: 14, roomTemp: 2, san: 18 } },
        { label: '把检修心得写进本子方便日后查阅', apply: { battery: 10, san: 18, reputation: 10 } }
      ]
    },
    {
      id: 'ev_ln_deep_crystal_mist', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '月光穿透极寒冰雾洒下的淡银光柱',
      text: '空气中漂浮的细小冰晶把月色拉成一道道笔直的银线，安静得仿佛整个宇宙都屏住了呼吸。',
      choices: [
        { label: '凝神观察光柱偏折记录光学变化', apply: { causeProgress: 12, san: 18 } },
        { label: '拉拢窗帘带着满满宁静安心入睡', apply: { hygge: 30, san: 28, hp: 6 } }
      ]
    },
    {
      id: 'ev_ln_deep_sweet_porridge', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '熬得稠稠绵绵的红枣小米暖胃粥',
      text: '掀开锅盖的那一秒，柔和的米香混着枣甜扑面而来。一碗下肚，连手心脚背都泛起舒舒服服的温热。',
      choices: [
        { label: '慢慢吹凉喝得一滴不剩', apply: { food: -1, hygge: 34, hp: 10, san: 26 } },
        { label: '多留一小碗放保温桶半夜加餐', apply: { hygge: 28, hp: 8, san: 22 } }
      ]
    },
    {
      id: 'ev_ln_deep_trust_badge', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '邻居孩子隔门塞进来的蜡笔小太阳画',
      text: '皱巴巴的白纸上画着一颗笑眯眯的红太阳和一栋亮着黄灯的小楼，下面歪歪扭扭写着“谢谢你”。',
      choices: [
        { label: '小心翼翼贴在墙面最温暖的位置', apply: { hygge: 36, san: 30, reputation: 18 } },
        { label: '回折一只纸星星隔门悄悄送回去', apply: { reputation: 26, hygge: 30, san: 26 } }
      ]
    },

    // === 极寒期：灯市重开与春风有信（6 个）===
    {
      id: 'ev_ln_extreme_lantern_row', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '破晓前各家阳台齐刷刷挂出的小红灯',
      text: '不知是谁先带了个头，短短十分钟里，整栋楼的窗台次第亮起温暖的红点，像一艘驶出冰海的希望方舟。',
      choices: [
        { label: '挂出你的琥珀小灯加入这片灯海', apply: { reputation: 30, hygge: 34, san: 30 } },
        { label: '在窗前安静挥手致意每一位邻居', apply: { reputation: 26, hygge: 30, san: 28 } }
      ]
    },
    {
      id: 'ev_ln_extreme_melt_stream', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '阳台排水槽里淌出的第一缕细小春水',
      text: '阳光照在晶莹的水线上闪闪发光，叮叮咚咚敲出久违的轻快节奏。最艰难的日子，真的已经被你踩在脚下了。',
      choices: [
        { label: '微笑着听完这首来自春天的序曲', apply: { hygge: 36, san: 32, hp: 10 } },
        { label: '顺手疏通排水口迎接大面积融雪', apply: { hp: 12, roomTemp: 1, san: 24, reputation: 8 } }
      ]
    },
    {
      id: 'ev_ln_extreme_first_walk', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '披着金色晨光在走廊深吸的第一口清气',
      text: '风已经不再像刀子一样刮脸，而是带着雪融后特有的清冽与干净。邻居们笑着互相打招呼，仿佛重获新生。',
      choices: [
        { label: '伸展双臂好好拥抱这束久违阳光', apply: { hygge: 38, hp: 12, san: 32 } },
        { label: '和大家约好一起清理楼下积雪小路', apply: { reputation: 30, hp: 10, san: 28 } }
      ]
    },
    {
      id: 'ev_ln_extreme_warm_stove_bye', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '给陪伴全程的保暖小炉擦亮最后一寸灰',
      text: '炉身渐渐凉下来，屋里却依然被阳光烘得暖洋洋的。你把所有备件整齐归盒，给下一个冬天留足了从容。',
      choices: [
        { label: '妥善封存并记下下次保养日期', apply: { battery: 14, roomTemp: 2, hp: 10, san: 24 } },
        { label: '把富余燃料送给更需要的楼层', apply: { reputation: 30, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_ln_extreme_tea_reunion', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '阳光铺满楼梯口时的第一壶重逢甜茶',
      text: '没有繁文缛节，大家捧着各自的保温杯靠在栏杆边，笑着复盘那些曾经吓坏大家的寒夜糗事，满屋都是暖融融的人间烟火。',
      choices: [
        { label: '拿出最后的桂花酒酿和大家分享', apply: { food: -2, reputation: 32, hygge: 36, san: 32 } },
        { label: '安静听着大家的笑声心里无比满足', apply: { reputation: 24, hygge: 34, san: 30 } }
      ]
    },
    {
      id: 'ev_ln_extreme_dawn_stamp', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '手账最后一页落下的温暖晴天印记',
      text: '你轻轻画上一枚圆滚滚的小太阳，合上这本写满风雪与暖灯的厚厚手账。寒潮终将远去，而你始终闪闪发光。',
      choices: [
        { label: '把这份经历珍藏进心底最柔软处', apply: { hygge: 40, san: 36, reputation: 14 } },
        { label: '笑着望向窗外迎接崭新的每一天', apply: { hygge: 38, san: 34, hp: 12 } }
      ]
    }
  ];

  HC3.EVENTS.push(...LANTERN_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
