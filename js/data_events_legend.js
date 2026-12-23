// 《寒潮末日模拟器 v8.5》30 个极寒传奇、暗线奇遇与温暖黎明事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const LEGEND_EVENTS = [
    // === 筹备与初寒传奇（8 个）===
    {
      id: 'ev_l_prep_bookstore', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '旧书店老板赠送的离线百科硬盘',
      text: '路过准备关门的旧书店，老板听说你要宅家过冬，神秘兮兮塞给你一块拷满植物图鉴、机械维修与百部经典电影的移动硬盘。',
      choices: [
        { label: '痛快买下当作漫长极夜的精神粮仓', apply: { cash: -800, hygge: 20, san: 16, items: ['clue_fragment'] } },
        { label: '顺便淘两本手绘生存急救笔记', apply: { san: 14, hygge: 14, energy: 10 } }
      ]
    },
    {
      id: 'ev_l_prep_generator_deal', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '露营俱乐部转让静音逆变器',
      text: '一群原打算去川西自驾的露营爱好者临时取消行程，低价甩卖全套保温睡袋、卡式炉和铜芯逆变线。',
      choices: [
        { label: '整套打包拿回安全屋升级应急能力', apply: { cash: -2800, items: ['copper_coil', 'diesel_can'], roomTemp: 2, san: 12 } },
        { label: '只收最实用的保暖用品留足机动资金', apply: { cash: -900, items: ['heat_pad'], hygge: 12, san: 10 } }
      ]
    },
    {
      id: 'ev_l_prep_neighbor_hint', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '物业老电工临退休前的善意提醒',
      text: '在楼下抽烟的老电工看你忙进忙出搬保温棉，压低声音说了句：真要降温，三楼西侧那户最近总在偷接公共线，你多防一手。',
      choices: [
        { label: '递上一包好烟记下关键内鬼情报', apply: { moleClue: 1, san: 12, items: ['copper_coil'] } },
        { label: '点头道谢，回屋把入户总闸加装独立锁', apply: { doorArmor: 15, san: 12 } }
      ]
    },
    {
      id: 'ev_l_prep_spices', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '川渝老街的现炒手工牛油底料',
      text: '隔着半条街都能闻到花椒、八角与牛油滚沸的灵魂香气。老板娘见你一次订十盒，笑着多塞了两罐秘制蘸酱。',
      choices: [
        { label: '抱回家封箱，极夜发图破防专用武器', apply: { items: ['hotpot_base', 'pork_can'], hygge: 20, san: 16, cash: -600 } },
        { label: '当晚先试涮一锅犒劳筹备辛苦的自己', apply: { food: 22, hygge: 22, san: 16 } }
      ]
    },
    {
      id: 'ev_l_early_glass_frost', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '第一朵窗花绽放的仪式夜',
      text: '晨光透过双层玻璃，外缘结出了一片银色蕨叶般的霜花。群里已经一片鬼哭狼嚎，而你正光着脚踩在恒温地垫上伸懒腰。',
      choices: [
        { label: '煮杯热咖啡对着霜花拍张氛围照', apply: { hygge: 20, san: 16, bodyTemp: 0.4 } },
        { label: '趁清晨气温低检查全部门缝密封', apply: { roomTemp: 2, san: 12 } }
      ]
    },
    {
      id: 'ev_l_early_stray_flock', phase: 'early', weight: 5, unique: true, genre: 'pet',
      title: '雪夜屋檐下避寒的猫头鹰',
      text: '一只圆滚滚的雪白小猫头鹰悄无声息落在你阳台栏杆上，金黄瞳孔好奇地盯着屋里柔和的暖灯。',
      choices: [
        { label: '安静隔窗看它歇脚，不去打扰这份灵气', apply: { san: 18, hygge: 18 } },
        { label: '顺手记录它停留时的风速与异常磁场', apply: { items: ['clue_fragment'], san: 12 } }
      ]
    },
    {
      id: 'ev_l_early_hot_spring_news', phase: 'early', weight: 6, unique: true, genre: 'truth',
      title: '旧城地热管道的神秘异常报告',
      text: '你在整理旧报纸夹层时翻出一张五年前的城市地下管网简图，上面用铅笔圈着老地铁站下方一处未公开的深层热源井。',
      choices: [
        { label: '收入真相档案作为日后外出探索线索', apply: { causeProgress: 10, items: ['clue_fragment'], san: 12 } },
        { label: '顺手比对自家楼栋的地下排水走向', apply: { roomTemp: 2, water: 16, san: 12 } }
      ]
    },
    {
      id: 'ev_l_early_quiet_stock', phase: 'early', weight: 6, unique: true, genre: 'survival',
      title: '趁混乱落幕清点隐蔽储物暗格',
      text: '当所有人忙着抢购泡面时，你已经锁好门把所有应急电源、医疗和干粮按温区与保质期整齐归类，内心涌出前所未有的踏实。',
      choices: [
        { label: '启动智能保温盘点，提升全屋掌控感', apply: { san: 18, hygge: 18, energy: 12 } },
        { label: '留出多余饼干随时准备群聊快闪换物', apply: { items: ['biscuit', 'pork_can'], san: 12 } }
      ]
    },

    // === 中期奇遇与硬核博弈（10 个）===
    {
      id: 'ev_l_mid_subway_shelter', phase: 'mid', weight: 6, unique: true, genre: 'faction',
      title: '断电地铁二号线里的无灯集市',
      text: '传言地下三十米的换乘站已经变成避寒交易角，人们打着微弱手电低声交换柴油、电池与绝密情报。',
      choices: [
        { label: '托中间人低价扫回一批电路板与电池', apply: { items: ['pcb_board', 'battery'], cash: -1600, san: 14 } },
        { label: '仅交换黑市通行密函不轻易露面', apply: { unlockAuction: true, san: 14, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_l_mid_rival_truce', phase: 'mid', weight: 6, unique: true, genre: 'rival',
      title: '短波里的意外停火提议',
      text: '一名沙哑的男声在公共频道喊话，声称极寒太猛大家内耗没意义，提议互不打扰并各交换一条安全撤离路线的坐标。',
      choices: [
        { label: '谨慎互换次要情报，借机套出真相碎片', apply: { items: ['clue_fragment', 'smoke_bomb'], san: 14, faction: { hearth: 10 } } },
        { label: '冷笑拒绝并立刻更换通讯频段', apply: { san: 16, doorArmor: 15, hygge: 12 } }
      ]
    },
    {
      id: 'ev_l_mid_gourmet_stew', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '铸铁锅慢炖：番茄牛腩的极致幸福',
      text: '三个小时的小火咕嘟，番茄彻底融成酸甜浓稠的红汤，牛腩筷子一戳就化。门外是零下四十度风雪，门内是人间绝味。',
      choices: [
        { label: '拌两碗白米饭连汤干个精光', apply: { food: 26, hygge: 28, san: 24, bodyTemp: 0.8 } },
        { label: '发张热气腾腾的特写给群聊添点乐子', apply: { groupFlex: 1, hygge: 22, san: 20, neighborHate: 8 } }
      ]
    },
    {
      id: 'ev_l_mid_frozen_drone_box', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '天台空投箱里的遗落测温仪',
      text: '一阵狂风吹散积雪后，你从阳台上方发现一只带着降落伞布的轻型科研箱，外壳印着气象研究院模糊的印章。',
      choices: [
        { label: '拆开提取高价值黑匣子与线索碎片', apply: { items: ['black_box', 'clue_fragment'], causeProgress: 12, san: 16 } },
        { label: '顺手拆卸里面的保温棉加强门窗', apply: { roomTemp: 3, battery: 12, san: 14 } }
      ]
    },
    {
      id: 'ev_l_mid_group_ballot', phase: 'mid', weight: 6, unique: true, genre: 'lord',
      title: '楼道群投票：谁当冬季总协调人',
      text: '原本吵成一团的邻居忽然发起匿名投票，大家希望选出一个最冷静靠谱的人负责夜巡排班与换物公证。',
      choices: [
        { label: '低调挂名协调人，牢牢掌握信息流', apply: { faction: { hearth: 20 }, neighborHate: -18, moleClue: 1, san: 18 } },
        { label: '果断弃权推辞，守好自己清静的小天堂', apply: { hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_l_mid_pet_pillow', phase: 'mid', weight: 5, unique: true, genre: 'pet',
      title: '冰夜暖手宝：毛孩子的肚子温度',
      text: '打盹醒来时，小家伙已经不知什么时候团成一团紧贴在你的手腕旁，细微均匀的呼噜声仿佛全宇宙最治愈的节拍器。',
      choices: [
        { label: '悄悄给它盖上羊毛小方巾一起再睡会儿', apply: { hygge: 26, san: 24, energy: 15, adoptPet: true } },
        { label: '顺手喂一颗冻干奖励它陪伴度冬', apply: { hygge: 24, san: 24, petEvolve: true, adoptPet: true } }
      ]
    },
    {
      id: 'ev_l_mid_copper_salvage', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '废旧空调外机里的隐藏宝藏',
      text: '趁着风雪暂歇的午后，你拆解了一台报废的室外机，竟然收获了品相极佳的紫铜盘管与完整散热扇。',
      choices: [
        { label: '立刻收入工作台备作升级硬核材料', apply: { items: ['copper_coil', 'pcb_board'], san: 14 } },
        { label: '改装成室内循环热风小导流器', apply: { roomTemp: 3, battery: 10, san: 16 } }
      ]
    },
    {
      id: 'ev_l_mid_weird_clock', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '停摆挂钟在零点自行倒转三格',
      text: '墙上那只早已抠掉电池的石英钟，忽然在零点发出清脆的“咔嗒”声，秒针诡异地逆时针退了整整三秒。',
      choices: [
        { label: '冷静记录时刻，或许与寒潮磁场异常有关', apply: { causeProgress: 10, items: ['clue_fragment'], san: 10 } },
        { label: '感知到微弱奇异波动，吸收淬炼体能', apply: { mutation: 12, items: ['anomaly_core'], san: -6 } }
      ]
    },
    {
      id: 'ev_l_mid_auction_whisper', phase: 'mid', weight: 6, unique: true, genre: 'faction',
      title: '蒙面拍卖会场的神秘暗号',
      text: '在黑市频道潜水时，一位老手私聊你：只要能拿出够硬的信誉，下一场将开放只有老主顾才能看到的异常核心专场。',
      choices: [
        { label: '亮出硬通货实力直接锁定 VIP 席位', apply: { unlockAuction: true, cash: 2500, san: 16 } },
        { label: '套取老手背后的势力情报留作后手', apply: { unlockAuction: true, moleClue: 1, san: 14 } }
      ]
    },
    {
      id: 'ev_l_mid_tea_steam', phase: 'mid', weight: 5, unique: true, genre: 'cozy',
      title: '铁壶煮雪水：一缕清香漫过寒夜',
      text: '过滤沉淀好的干净雪水在铸铁壶里轻响，扔进几片陈皮与老白茶，满室都是令人安心的木质甜香。',
      choices: [
        { label: '捧着茶杯靠在沙发看窗外雪落无声', apply: { hygge: 26, san: 24, water: 10, bodyTemp: 0.6 } },
        { label: '拍张水雾照片存作自己的末日纪念册', apply: { hygge: 22, san: 20 } }
      ]
    },

    // === 深寒与黎明终章传奇（12 个）===
    {
      id: 'ev_l_deep_fortress_pride', phase: 'deep', weight: 6, unique: true, genre: 'lord',
      title: '钢铁门楣上的静默威严',
      text: '路过 18 楼的拾荒者只看了一眼那道厚重冰冷的合金门与闪着红光的监控探头，便识趣地吞了口唾沫掉头就走。',
      choices: [
        { label: '这份绝对安全感让人只想开瓶好酒', apply: { hygge: 26, san: 24, neighborHate: -14 } },
        { label: '趁机把外围陷阱再检查优化一遍', apply: { doorArmor: 20, san: 18 } }
      ]
    },
    {
      id: 'ev_l_deep_ab_crystal_bloom', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '窗棱冰晶里自行凝聚的星屑髓核',
      text: '零下五十八度的极夜里，阳台外侧竟然凝结出一颗散发着幽蓝微光的天然结晶，仿佛这片冻土专门献给觉醒者的礼物。',
      choices: [
        { label: '小心收入囊中留作纯净进化核心', apply: { items: ['anomaly_core'], san: 16, awakenRandom: true } },
        { label: '直接吸收微弱冷光强化体魄抗寒', apply: { mutation: 18, bodyTemp: 0.9, hp: 12, san: -6 } }
      ]
    },
    {
      id: 'ev_l_deep_old_vinyl_party', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '一个人的地下舞厅：霓虹暖灯夜',
      text: '你把智能灯带调成复古琥珀色，放着轻快的老歌在温暖客厅里活动筋骨。末日夺走了一切喧嚣，却夺不走你好好生活的权利。',
      choices: [
        { label: '尽情放松甩掉一切焦虑与压抑', apply: { hygge: 28, san: 26, energy: 15 } },
        { label: '顺便做组核心训练保持绝佳状态', apply: { hp: 10, bodyTemp: 0.6, san: 20, hygge: 20 } }
      ]
    },
    {
      id: 'ev_l_deep_mole_final_clue', phase: 'deep', weight: 6, unique: true, genre: 'slap',
      title: '鞋印密码：楼道灰尘里暴露的叛徒',
      text: '你在走廊撒的那层薄薄面粉终于立了大功！一串清晰的登山靴鞋印直通对面楼梯间，再也藏不住那个偷偷报信的家伙。',
      choices: [
        { label: '拍照实锤掌握清洗内鬼主动权', apply: { moleClue: 2, neighborHate: -16, san: 20, hygge: 14 } },
        { label: '不动声色继续放饵钓出更深层线索', apply: { items: ['clue_fragment'], moleClue: 1, san: 16 } }
      ]
    },
    {
      id: 'ev_l_deep_snow_lighthouse', phase: 'deep', weight: 6, unique: true, genre: 'truth',
      title: '极夜对流层闪过的银色轨迹',
      text: '云层偶尔裂开的缝隙里，你用望远镜捕捉到一道笔直划过夜空的银色反光。那绝不是流星，而像是仍在轨道运转的人造阵列。',
      choices: [
        { label: '记录轨迹倾角并入终极真相报告', apply: { causeProgress: 16, items: ['clue_fragment'], san: 18 } },
        { label: '向零度观测会频段发送试探问询', apply: { faction: { zero: 16 }, items: ['black_box'], san: 14 } }
      ]
    },
    {
      id: 'ev_l_deep_secret_pantry', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '整理仓库时翻出的惊喜年货箱',
      text: '你在角落最里层发现了一只当初忘拆封的红色礼盒，里面整整齐齐码着坚果、黑巧克力与两听没过期的桂花乌龙。',
      choices: [
        { label: '立刻拆开巧克力配热茶庆祝好运', apply: { food: 18, hygge: 26, san: 24, energy: 12 } },
        { label: '留着当极寒终夜的压轴彩蛋', apply: { items: ['cocoa', 'biscuit'], hygge: 20, san: 18 } }
      ]
    },
    {
      id: 'ev_l_ext_dawn_choir', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '破晓前来自全城的微弱回电',
      text: '曾经沉默死寂的公共频道里，不知谁先敲响了三声摩斯码“我在”。随后一个又一个信号从冰封城市四面八方依次亮起。',
      choices: [
        { label: '敲下“1802 守灯待春”，点燃彼此希望', apply: { faction: { hearth: 24, shield: 14 }, san: 28, hygge: 26 } },
        { label: '记录活跃信号分布完善末日档案', apply: { causeProgress: 18, san: 22, hygge: 20 } }
      ]
    },
    {
      id: 'ev_l_ext_ultimate_contrast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '冰火传奇：零下七十度 vs 短袖冰淇淋',
      text: '你看着电子屏上室外触目惊心的深蓝数字，默默拧高半度地暖，穿着短袖挖了一大勺冷藏柜里最后一口香草冰淇淋。',
      choices: [
        { label: '把这场反差盛宴拉到极致！', apply: { hygge: 34, san: 28, bodyTemp: 0.4 } },
        { label: '笑着喝口热可可平衡一下冰火两重天', apply: { hygge: 30, san: 26, bodyTemp: 0.8 } }
      ]
    },
    {
      id: 'ev_l_ext_bunker_memory', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '墙上日历划掉的第三十余个红叉',
      text: '你拿起红笔轻轻划掉今天的日期，整整一个月的冰封长夜就这样被你稳稳踩在了脚下。每一个细节准备，都换来了今天的从容。',
      choices: [
        { label: '致敬自己的冷静、远见与热爱生活', apply: { san: 28, hygge: 28, causeProgress: 10 } },
        { label: '再加固一次防爆门迎接最终结算', apply: { doorArmor: 25, san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_l_ext_rival_salute', phase: 'extreme', weight: 6, unique: true, genre: 'rival',
      title: '旧敌留下的无声敬意',
      text: '曾经试图窥伺你家门的独狼在最后离开这片街区前，悄悄在楼梯口放下了一盒未拆封的电池，附纸条一句：算你狠，活下去。',
      choices: [
        { label: '收下这份对手的认可并强化储能', apply: { battery: 26, items: ['battery'], san: 22, hygge: 20 } },
        { label: '顺手把纸条夹进档案当作传奇勋章', apply: { san: 24, hygge: 24 } }
      ]
    },
    {
      id: 'ev_l_ext_truth_horizon', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '冰原尽头浮现的真实轮廓',
      text: '所有分散在风雪里的碎片、黑匣子与异常记录终于拼成了一幅清晰拼图。不管这场极寒源自何处，你都已经摸到了掀开帷幕的手柄。',
      choices: [
        { label: '一口气锁定终极定性，直冲真相结局', apply: { causeProgress: 26, san: 24, hygge: 18 } },
        { label: '把答案先封存进心底，先享受眼前温暖', apply: { hygge: 28, san: 26, causeProgress: 14 } }
      ]
    },
    {
      id: 'ev_l_ext_final_warm_hug', phase: 'extreme', weight: 6, unique: true, genre: 'pet',
      title: '黎明前的最后一缕炉火与呼噜声',
      text: '壁炉余烬轻噼啪响，外头的极夜悄然褪成温和的靛蓝。你轻轻抱住熟睡的小家伙，知道无论迎来哪一种结局，这一冬都无比圆满。',
      choices: [
        { label: '微笑着迎向即将升起的太阳', apply: { hygge: 32, san: 30, bodyTemp: 0.8 } },
        { label: '静静再守一会儿这方永恒暖光', apply: { hygge: 30, san: 28 } }
      ]
    }
  ];

  HC3.EVENTS.push(...LEGEND_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
