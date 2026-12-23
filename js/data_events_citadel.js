// 《寒潮末日模拟器 v19.5》30 个铁壁堡垒、废土秩序与暖灯盟约事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const CITADEL_EVENTS = [
    // === 筹备期：铁壁雏形与物资防线（6 个）===
    {
      id: 'ev_ct_prep_bolt_lock', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金厂清仓的实心不锈钢插销排锁',
      text: '沉甸甸的一套加厚天地插销，装在入户门内侧后咔哒一声扣死，连楼道里最让人心烦的躁动似乎都被隔绝在门外。',
      choices: [
        { label: '立刻装上门框并测试防撬手感', apply: { cash: -240, san: 16, reputation: 6, roomTemp: 1 } },
        { label: '顺手把储藏柜也加一道暗扣', apply: { cash: -200, san: 12, hygge: 14 } }
      ]
    },
    {
      id: 'ev_ct_prep_walkie_set', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '户外俱乐部分拆转让的加密对讲机对组',
      text: '耐寒外壳配高增益短天线，断网断电后依然能在三公里内清晰通话，是建立楼内互助哨所的绝佳装备。',
      choices: [
        { label: '留一对自用并给可靠邻居分一台', apply: { cash: -340, reputation: 16, san: 14, causeProgress: 6 } },
        { label: '配好备用电池先调好私密频段', apply: { cash: -280, battery: 10, san: 14 } }
      ]
    },
    {
      id: 'ev_ct_prep_sandbags', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '建材站白送的防汛加厚编织沙袋',
      text: '装满干燥珍珠岩和细沙后往窗台和门底一码，既挡穿堂风又防破窗，冬天保暖夏天防水，实用度拉满。',
      choices: [
        { label: '搬回八条把阳台薄弱角全部筑实', apply: { roomTemp: 2, hp: 4, san: 12 } },
        { label: '在群里喊人一起分摊搬运攒人情', apply: { roomTemp: 1, reputation: 14, san: 12 } }
      ]
    },
    {
      id: 'ev_ct_prep_spice_rack', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老粮行打包的复合炖肉香料礼罐',
      text: '八角、桂皮、干姜、小茴香分格密封，哪怕只是一碗简单的土豆面片，丢进一小撮都能煮出让人幸福感爆棚的热气。',
      choices: [
        { label: '全部收进安全屋厨房第一格', apply: { cash: -140, hygge: 22, san: 18, food: 4 } },
        { label: '顺带称两斤粗盐以备长期腌渍', apply: { cash: -160, food: 8, hygge: 16, san: 12 } }
      ]
    },
    {
      id: 'ev_ct_prep_map_pin', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '标注了地下人防出口的老城区手绘图',
      text: '一位退休工程师把泛黄的施工副图递给你，红铅笔圈出的几个避风通道在极寒封城时或许比主干道靠谱得多。',
      choices: [
        { label: '细心临摹并核对最近两个出入口', apply: { causeProgress: 10, san: 14, reputation: 6 } },
        { label: '折好塞进随身应急包以防万一', apply: { causeProgress: 6, hp: 4, san: 12 } }
      ]
    },
    {
      id: 'ev_ct_prep_wool_socks', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '牧场直发的美利奴厚底登山羊毛袜',
      text: '摸上去厚实蓬松，排汗又锁温，寒潮来临后能有一双干爽暖和的袜子套在脚上，简直是最朴素的顶级享受。',
      choices: [
        { label: '囤够五双换洗安心过完整个冬天', apply: { cash: -210, hygge: 24, hp: 6, san: 16 } },
        { label: '带三双再添一副防滑冰爪鞋套', apply: { cash: -250, hp: 8, san: 14 } }
      ]
    },

    // === 初寒期：秩序立规与暖灯哨站（6 个）===
    {
      id: 'ev_ct_early_patrol_board', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '一楼大厅竖起的物资互换小黑板',
      text: '大家用粉笔工工整整写下“多余电池换退烧药”“帮忙修门锁换热姜茶”，零星的焦虑很快就变成了井然有序的合作。',
      choices: [
        { label: '写上安全屋富余的工具修补服务', apply: { reputation: 18, hygge: 16, san: 16 } },
        { label: '补一条防一氧化碳通风提醒标语', apply: { reputation: 14, san: 14, hp: 4 } }
      ]
    },
    {
      id: 'ev_ct_early_steel_therm', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '挂在防盗门外的耐寒水银对比温度计',
      text: '外头已经零下二十五度，你推开一条小缝看了一眼读数，立刻缩回暖烘烘的屋里，心里生出一种踏实又痛快的反差感。',
      choices: [
        { label: '每天早晚记录一次温差曲线', apply: { causeProgress: 8, hygge: 20, san: 16 } },
        { label: '拍照报备到业主群提醒加厚衣物', apply: { reputation: 14, hygge: 14, san: 14 } }
      ]
    },
    {
      id: 'ev_ct_early_guard_dog', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼下保安亭退休的大黄犬巡楼',
      text: '平时懒洋洋的老黄最近异常警觉，一听到陌生脚步声就在楼梯转角低吠两声，成了全楼最受欢迎的夜间哨兵。',
      choices: [
        { label: '煮两块无盐鸡胸肉悄悄犒劳它', apply: { food: -2, reputation: 16, hygge: 22, san: 18 } },
        { label: '给它的旧窝垫一层干燥保温泡沫', apply: { hygge: 18, reputation: 14, san: 16 } }
      ]
    },
    {
      id: 'ev_ct_early_hot_radish', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '阳台上趁霜降前收割的甜脆白萝卜',
      text: '切片放进清汤里滚出奶白汤色，撒点白胡椒喝下去，额头微微冒汗，连窗外的北风都顺耳了许多。',
      choices: [
        { label: '配着热馒头美美吃上一大碗', apply: { food: 4, hygge: 24, hp: 8, san: 18 } },
        { label: '腌一小坛爽口酸萝卜慢慢配粥', apply: { food: 6, hygge: 20, san: 16 } }
      ]
    },
    {
      id: 'ev_ct_early_drone_signal', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '低空掠过小区上空的白色气象巡检机',
      text: '旋翼切开冷空气发出低沉嗡鸣，机腹闪着规律的蓝绿信号灯，向西边城市中心飞去。',
      choices: [
        { label: '记下飞行方向与闪烁频率比对', apply: { causeProgress: 10, san: 12 } },
        { label: '趁机观察楼顶积雪承重情况', apply: { roomTemp: 1, reputation: 8, san: 12 } }
      ]
    },
    {
      id: 'ev_ct_early_tool_share', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '楼道公约建立后的公共工具借用格',
      text: '扳手、绝缘胶带、打气筒各自编号挂好，谁用完谁归位。秩序一旦立起来，每个人心里都松了一口气。',
      choices: [
        { label: '添置一把耐低温重型撬棍备急', apply: { cash: -160, reputation: 16, hp: 6, san: 14 } },
        { label: '画一张清晰的借用登记表贴墙上', apply: { reputation: 14, san: 14, hygge: 12 } }
      ]
    },

    // === 中寒期：堡垒巩固与暖流汇聚（6 个）===
    {
      id: 'ev_ct_mid_barricade_check', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '寒风最紧夜里的安全屋全屋气密巡检',
      text: '你打着手电沿门窗边缘一寸寸检查过去，所有胶条严丝合缝，室内外温差飙破五十度却依然滴水不漏。',
      choices: [
        { label: '给薄弱角落再补贴一道锡箔保温膜', apply: { roomTemp: 2, hygge: 22, san: 16 } },
        { label: '把检查清单整理成图文发群里共享', apply: { reputation: 18, roomTemp: 1, san: 14 } }
      ]
    },
    {
      id: 'ev_ct_mid_bunk_contract', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '三户核心邻居签署的凛冬守望盟约',
      text: '不需要什么华丽誓言，只是简简单单约定：有急难互响三声门铃，有热源轮流照看，谁也不能在寒夜里孤零零扛着。',
      choices: [
        { label: '担任联防协调人统筹值班表', apply: { reputation: 24, san: 18, hygge: 20 } },
        { label: '主动包下最冷的半夜无线电听守', apply: { reputation: 20, causeProgress: 8, san: 14 } }
      ]
    },
    {
      id: 'ev_ct_mid_cast_iron_pan', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '旧铸铁平底锅里煎出的焦香葱油饼',
      text: '面皮外脆里软，滋滋冒油的香味顺着门缝溜出去半米远。吃进嘴里的每一口都是扎扎实实的底气。',
      choices: [
        { label: '趁热配着小米粥慢慢享受一顿', apply: { food: -1, hygge: 28, hp: 8, san: 22 } },
        { label: '包两块塞进保温盒送给楼下值守', apply: { food: -2, reputation: 18, hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_ct_mid_relay_tower', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '天台旧卫星锅改造成的短波中继阵',
      text: '在老电工的指点下，你们用几根废铜管接出了意外清晰的中继信号，竟然第一次收到了邻市救援站的整点报时。',
      choices: [
        { label: '记录救援站公布的天气趋势数据', apply: { causeProgress: 14, san: 18, reputation: 8 } },
        { label: '优先用来确认失联亲友的安全消息', apply: { reputation: 20, hygge: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_ct_mid_ice_brick', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '阳台风口意外冻成的天然透明冰砖',
      text: '用纸箱接了干净的雪水在屋外一冻，转眼就结出方方正正的硬冰块，既能当备用净水库，也能垫高储物箱防潮。',
      choices: [
        { label: '整齐码进阳台角落标记好水源批次', apply: { food: 4, hp: 6, san: 14 } },
        { label: '切一小块放进热水壶做纯净水储备', apply: { hp: 6, hygge: 16, san: 14 } }
      ]
    },
    {
      id: 'ev_ct_mid_night_chess', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '煤油小暖炉旁的隔门残局对弈',
      text: '楼上大爷念一步坐标，你在屋里的小棋盘上落一子，你来我往笑声不断，把零下四十度的寂静赶得干干净净。',
      choices: [
        { label: '使一招稳健防守赢下这局好彩头', apply: { san: 24, hygge: 24, reputation: 12 } },
        { label: '故意留个妙手让大爷开心一整晚', apply: { reputation: 20, hygge: 26, san: 20 } }
      ]
    },

    // === 深寒期：铁壁长明与风雪试炼（6 个）===
    {
      id: 'ev_ct_deep_citadel_lamp', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '整栋楼唯一在零下六十度依然通亮的窗',
      text: '远处整片街区漆黑寂静，唯独你这一层的几扇窗透着柔和坚定的橘黄灯光，成了风雪夜里大家心照不宣的坐标。',
      choices: [
        { label: '在窗内挂起一盏省电暖灯当灯塔', apply: { reputation: 26, hygge: 28, san: 24 } },
        { label: '调暗亮度优先稳住核心取暖续航', apply: { battery: 12, roomTemp: 2, san: 16 } }
      ]
    },
    {
      id: 'ev_ct_deep_generator_tune', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '深夜微调静音发电支路消除杂音',
      text: '你垫了两层防震橡胶，又顺手把排气管导热重新包了一圈，机器声轻得像猫咪打呼噜，屋里还白赚了两度余热。',
      choices: [
        { label: '连带给储能电芯做一次均衡校准', apply: { battery: 18, roomTemp: 2, san: 18 } },
        { label: '记下调优参数分享给隔壁动力组', apply: { reputation: 22, battery: 10, san: 16 } }
      ]
    },
    {
      id: 'ev_ct_deep_snow_whisper', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '暴风雪间隙传来的奇异冰层共鸣',
      text: '远处江面或地壳深处传来一阵低沉悠长的回响，仿佛大地在冰被下轻轻翻身。罗盘指针也随之画了一道小圈。',
      choices: [
        { label: '立刻记录声波间隔并同步数据表', apply: { causeProgress: 16, san: 16 } },
        { label: '稳住情绪泡一杯热茶听它慢慢平息', apply: { san: 26, hygge: 24 } }
      ]
    },
    {
      id: 'ev_ct_deep_warm_blanket_fort', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '沙发上搭起的双层毛毯暖帐篷',
      text: '外头是呼啸的极寒狂风，帐篷里却挂着暖光串灯，铺着软乎乎的羊绒垫，安静得只听见热水壶微微哼歌。',
      choices: [
        { label: '钻进去盖好被子彻底放松半小时', apply: { hygge: 34, san: 28, hp: 8 } },
        { label: '在暖光下仔细清点下一周物资表', apply: { hygge: 22, san: 18, battery: 6, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_ct_deep_door_signal', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '深夜响起的约定三声友善敲门',
      text: '门外是值班回来的邻居，他隔着门缝递进来一小袋刚烘干的松果和一纸条：谢谢你的暖灯，今晚风没那么吓人了。',
      choices: [
        { label: '回赠一包暖贴与一句辛苦啦', apply: { reputation: 24, hygge: 26, san: 24 } },
        { label: '顺手把松果收进炉边当天然引火物', apply: { roomTemp: 2, hygge: 24, san: 18 } }
      ]
    },
    {
      id: 'ev_ct_deep_frost_crystal', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '阳台栏杆上凝结出的棱镜六角霜花',
      text: '手电光轻轻一照，冰晶竟然折射出细碎的彩虹光斑，散落在窗台漆黑的角落里，像冬天送来的一枚小勋章。',
      choices: [
        { label: '用本子素描下这份难得的霜色', apply: { hygge: 26, san: 26 } },
        { label: '检查一下栏杆焊缝确保寒脆安全', apply: { hp: 8, san: 16, roomTemp: 1 } }
      ]
    },

    // === 极寒期：盟约兑现与破冰新章（6 个）===
    {
      id: 'ev_ct_extreme_citadel_banner', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '风雪最猛那一夜的全楼齐声应答',
      text: '对讲机里一个个声音稳稳报出“三楼平安”“五楼有电”“七楼炉温正常”。原来一座真正的堡垒，从来不是冰冷的钢板，而是彼此守望的人心。',
      choices: [
        { label: '作为代表向大家送上稳稳的鼓励', apply: { reputation: 30, hygge: 28, san: 28 } },
        { label: '默默核对每层隐患确保一个不少', apply: { reputation: 26, hp: 10, san: 22 } }
      ]
    },
    {
      id: 'ev_ct_extreme_last_brew', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '零下七十五度绝境里煮开的陈年普洱',
      text: '红亮的茶汤在暖光下荡出温润的光泽，杯沿蒸腾的白雾很快消散在暖空气里。你端起杯子，心里静如深海、暖如初春。',
      choices: [
        { label: '慢慢品完这一杯犒赏坚持至今的自己', apply: { hygge: 36, san: 32, hp: 10 } },
        { label: '留半壶给明天破晓后的第一场重逢', apply: { hygge: 30, san: 28, reputation: 10 } }
      ]
    },
    {
      id: 'ev_ct_extreme_climate_key', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '解码完成的极寒拐点气象特征码',
      text: '连续数十天的温差曲线、地磁摆动与极光轨迹终于在手账最后一页严丝合缝地拼成闭环，最冷的谷底已经过去。',
      choices: [
        { label: '把完整拐点结论向全频道广播', apply: { causeProgress: 20, reputation: 26, san: 24 } },
        { label: '细心校对每一笔数据准备归档', apply: { causeProgress: 22, san: 22 } }
      ]
    },
    {
      id: 'ev_ct_extreme_core_overclock', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '守护核心暖源的最后一次平稳切换',
      text: '主备线路切换得丝滑无比，室内温度稳稳钉在二十一度。外面的风雪虽然疯狂咆哮，却再也撼动不了这方小小的天地。',
      choices: [
        { label: '开启节能稳态静待寒峰退潮', apply: { battery: 14, roomTemp: 3, san: 22 } },
        { label: '把余热管道再疏通一遍照顾隔壁', apply: { reputation: 24, roomTemp: 2, hygge: 26 } }
      ]
    },
    {
      id: 'ev_ct_extreme_golden_crack', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '厚重冰云背后裂开的一线灿烂金光',
      text: '那束光笔直地刺破漫长极夜，落在结霜的玻璃上，瞬间点燃了整片晶莹的世界。你笑着推开一条窗缝，久违的暖意扑面而来。',
      choices: [
        { label: '迎着金光深呼吸迎接全新的春天', apply: { hygge: 36, san: 32, hp: 12 } },
        { label: '把好消息传遍整座苏醒的楼宇', apply: { reputation: 28, hygge: 30, san: 28 } }
      ]
    },
    {
      id: 'ev_ct_extreme_hearth_oath', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '铁壁暖灯下的下一年冬至重聚之约',
      text: '大家站在渐渐融雪的走廊里相视而笑，约定以后每年最冷的那一天，都要重新点亮这盏暖灯，煮上一锅热腾腾的团圆饭。',
      choices: [
        { label: '欣然记下这个温暖的新传统', apply: { reputation: 26, hygge: 34, san: 30 } },
        { label: '擦亮手账盖上专属的破晓印章', apply: { hygge: 32, san: 28, causeProgress: 12 } }
      ]
    }
  ];

  HC3.EVENTS.push(...CITADEL_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
