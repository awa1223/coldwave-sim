// 《寒潮末日模拟器 v11.5》30 个多结局彩蛋、冷门支线与温暖奇遇事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const EASTER_EVENTS = [
    // === 筹备期：彩蛋与冷门筹备（6 个）===
    {
      id: 'ev_ea_prep_cat_cafe', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '猫咖店长临撤离前送的猫抓板暖垫',
      text: '路过准备停业的转角猫咖，店长看你备了不少过冬物资，笑眯眯塞给你一块插电恒温宠物垫和两罐冻干肉粒，说天冷毛孩子也怕脚凉。',
      choices: [
        { label: '收进仓库提升全屋治愈温度', apply: { hygge: 20, san: 16, roomTemp: 1 } },
        { label: '分出一份冻干做门前诱宠小彩蛋', apply: { san: 14, hygge: 18, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_ea_prep_vinyl_box', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '二手唱片摊底箱里的复古黑胶',
      text: '你在旧货市场角落捡漏到一箱八十年代爵士与雨声白噪音唱片，卖家还白送了一套手摇唱针备份，末日夜里绝对是无价之宝。',
      choices: [
        { label: '整箱抱回家打造极寒爵士客厅', apply: { cash: -450, hygge: 22, san: 18 } },
        { label: '顺便淘本收音机修理手册备着', apply: { causeProgress: 3, san: 14, energy: 8 } }
      ]
    },
    {
      id: 'ev_ea_prep_thermal_mug', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '户外店断码的钛合金保温壶',
      text: '户外用品店最后一排货架落满灰，角落躺着一只标称保热四十八小时的军规钛壶，店员图省事直接打三折甩卖。',
      choices: [
        { label: '立刻入手，外勤搜刮随时有热水', apply: { cash: -380, hygge: 14, hp: 6, water: 12 } },
        { label: '顺手把货架上的防风打火石扫空', apply: { cash: -300, items: ['heat_pad'], energy: 8 } }
      ]
    },
    {
      id: 'ev_ea_prep_old_watch', phase: 'prep', weight: 5, unique: true, genre: 'weird',
      title: '修表铺老匠人送的机械抗磁表',
      text: '他说自己年轻时在科考站待过，磁暴来临时所有智能表都会变砖，只有这枚手拧发条的机械表还能陪你数清黎明前每一秒。',
      choices: [
        { label: '郑重戴上表链记住极寒倒计时', apply: { causeProgress: 4, san: 16, hygge: 10 } },
        { label: '顺手帮忙搬箱子换些密封零件', apply: { items: ['copper_coil'], san: 12, energy: 6 } }
      ]
    },
    {
      id: 'ev_ea_prep_dumpling_aunt', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '楼下东北阿姨分装的手工酸菜饺',
      text: '阿姨看你一个人在家忙前忙后，热心塞了一大袋冻得结结实实的饺子，笑着说：真要降温，吃口热饺子心里就不慌。',
      choices: [
        { label: '道谢收下并回礼一盒精品茶叶', apply: { food: 22, hygge: 22, neighborHate: -12, san: 16 } },
        { label: '留着零下三十度夜里发图破防全楼', apply: { food: 18, hygge: 18, san: 14 } }
      ]
    },
    {
      id: 'ev_ea_prep_seed_pack', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '花鸟市场清仓的水培芽苗菜盒',
      text: '一盒带着全光谱小 LED 的迷你水培箱，只需要一点水和电，七天就能冒出嫩绿的小豆苗，冰封世界里的第一抹绿色。',
      choices: [
        { label: '摆在窗台角落打造微型绿洲', apply: { cash: -420, hygge: 20, san: 18, food: 8 } },
        { label: '先收进仓库等停电后再启用', apply: { cash: -350, hygge: 14, san: 12, water: 8 } }
      ]
    },

    // === 初寒期：彩蛋与冷门支线（6 个）===
    {
      id: 'ev_ea_early_pigeon_post', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '阳台上躲风的一只灰色信鸽',
      text: '一只脚环上写着编号的灰鸽扑棱棱撞在你的玻璃窗外，羽毛结满白霜，却执着地盯着屋里暖黄的灯光。',
      choices: [
        { label: '塞一点饼干碎放进窗外小盒里', apply: { san: 18, hygge: 18, causeProgress: 4 } },
        { label: '记下脚环编号查查是不是观测站信鸽', apply: { causeProgress: 6, san: 10 } }
      ]
    },
    {
      id: 'ev_ea_early_elevator_note', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '停摆电梯里贴着的搞笑告示',
      text: '不知哪位乐观派在电梯门上贴了张 A4 纸：本楼已升级为极地攀登体验馆，下楼倒垃圾赠送免费冻伤皮肤。',
      choices: [
        { label: '拍下来发群里瞬间冲淡恐慌情绪', apply: { neighborHate: -10, san: 20, hygge: 16 } },
        { label: '憋笑回到暖屋泡杯可可看雪', apply: { san: 16, hygge: 18 } }
      ]
    },
    {
      id: 'ev_ea_early_static_hair', phase: 'early', weight: 5, unique: true, genre: 'weird',
      title: '毛衣脱下来炸出的蓝紫静电花',
      text: '干燥冷风让室内外电位差急剧升高，关灯脱外套时噼里啪啦闪起一串蓝光，连空气里都飘着淡淡臭氧味。',
      choices: [
        { label: '顺势打开加湿模式提升舒适度', apply: { hygge: 18, san: 14, roomTemp: 1 } },
        { label: '留意这股异常静电是不是磁暴前兆', apply: { causeProgress: 5, san: 10 } }
      ]
    },
    {
      id: 'ev_ea_early_milk_box', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '门外牛奶箱里冻成冰淇淋的酸奶',
      text: '最后一单未取消的低温配送安静躺在保温箱里，拿进屋时已经冻成绵密细腻的天然冰酪，挖一勺居然好吃得离谱。',
      choices: [
        { label: '开着暖气挖冰酪反差爽感爆表', apply: { hygge: 26, san: 20, food: 10 } },
        { label: '放在窗边冷藏柜留着慢慢享用', apply: { food: 14, hygge: 16, san: 12 } }
      ]
    },
    {
      id: 'ev_ea_early_plumber_tip', phase: 'early', weight: 5, unique: true, genre: 'prep',
      title: '水管爆裂前的一声细微金属脆响',
      text: '凌晨你隐约听见阳台主管道发出一声咔哒，立刻起来排查并把室内分支总阀关紧泄压，躲过了一整场水漫金山。',
      choices: [
        { label: '松一口气把存水桶检查得严严实实', apply: { water: 18, san: 16, doorArmor: 8 } },
        { label: '顺手把漏风阀门套上厚保温棉', apply: { roomTemp: 2, hygge: 14, san: 12 } }
      ]
    },
    {
      id: 'ev_ea_early_shadow_cat', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '监控里蹲在防爆门前烘暖气的小橘',
      text: '你家门缝微弱的暖流吸引来一只圆滚滚的流浪橘猫，它端端正正把爪子揣进肚子，背影写满了这就是我家。',
      choices: [
        { label: '放一小碟温水在门垫角落', apply: { san: 20, hygge: 20, neighborHate: -6 } },
        { label: '隔着屏幕云吸猫瞬间回血', apply: { san: 18, hygge: 18 } }
      ]
    },

    // === 中寒期：彩蛋与冷门支线（6 个）===
    {
      id: 'ev_ea_mid_arcade_tape', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '旧抽屉里翻出的复古掌机卡带',
      text: '翻找备用电池时，你摸出了一台尘封多年的黑白掌机，装上五号电池居然滴的一声亮起屏幕，清脆的八位音瞬间带你回到童年。',
      choices: [
        { label: '窝在毯子里连闯十关忘却极寒', apply: { san: 24, hygge: 22, energy: 8 } },
        { label: '玩两局见好就收继续整理物资', apply: { san: 16, hygge: 16, energy: 10 } }
      ]
    },
    {
      id: 'ev_ea_mid_fake_santa', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '穿红羽绒服冒充物业敲门的诈骗犯',
      text: '猫眼外站着个油嘴滑舌的小子，声称免费上门检测供暖需要进屋拍两张照片，结果被你通过语音直接报出他的真实楼层号。',
      choices: [
        { label: '当场拆穿并录屏丢进业主群公开处刑', apply: { neighborHate: -14, moleClue: 1, san: 22, hygge: 14 } },
        { label: '直接无视顺手把陷阱检查一遍', apply: { doorArmor: 12, san: 14 } }
      ]
    },
    {
      id: 'ev_ea_mid_chess_radio', phase: 'mid', weight: 5, unique: true, genre: 'social',
      title: '短波频道里的隔空盲棋对弈',
      text: '一位自称退休高工的大爷每天下午两点在固定频段报出一招象棋步法，你抱着好玩的心态回了三步，竟成了极夜里的默契搭子。',
      choices: [
        { label: '认真复盘走出一手妙招赢得满屏赞叹', apply: { san: 22, hygge: 20, causeProgress: 4 } },
        { label: '边喝热茶边陪大爷唠家常', apply: { san: 20, hygge: 22 } }
      ]
    },
    {
      id: 'ev_ea_mid_frost_art', phase: 'mid', weight: 5, unique: true, genre: 'weird',
      title: '三层玻璃夹缝里长出的对称羽翼冰纹',
      text: '午后斜阳照过窗面，霜花不偏不倚拼出一对展开的双翼形状，在光影里透着淡淡靛蓝，美得像刻意雕琢的护符。',
      choices: [
        { label: '静静注视感受内心罕见的安宁', apply: { san: 22, hygge: 20 } },
        { label: '用放大镜比对冰晶结构寻找成因端倪', apply: { causeProgress: 7, san: 10 } }
      ]
    },
    {
      id: 'ev_ea_mid_battery_gem', phase: 'mid', weight: 5, unique: true, genre: 'prep',
      title: '旧收纳箱夹层里遗忘的全新锂电池',
      text: '大扫除整理安全屋时，你在最底层的鞋盒里摸出两枚当初随手塞进去的全新高容量电芯，简直像末日里的中奖刮刮乐。',
      choices: [
        { label: '立刻接入储能墙稳稳续命', apply: { battery: 18, san: 18, hygge: 14 } },
        { label: '收进工作台当做应急交换硬通货', apply: { items: ['battery'], san: 14 } }
      ]
    },
    {
      id: 'ev_ea_mid_warm_story', phase: 'mid', weight: 5, unique: true, genre: 'cozy',
      title: '在热气腾腾的澡盆里复盘人生清单',
      text: '门外零下四十度风声呼啸，你把水温调到刚刚好的四十二度，看着镜面蒙上白雾，第一次觉得当年那些没完没了的加班不值一提。',
      choices: [
        { label: '彻底放松享受这方绝对私密的港湾', apply: { hygge: 28, san: 24, hp: 6 } },
        { label: '顺手把明天的搜刮路线在脑海里过一遍', apply: { energy: 14, san: 16, hygge: 14 } }
      ]
    },

    // === 深寒期：彩蛋与冷门支线（6 个）===
    {
      id: 'ev_ea_deep_comet_tail', phase: 'deep', weight: 6, unique: true, genre: 'weird',
      title: '深蓝夜幕里悄然划过的翡翠星痕',
      text: '极寒长夜的零点，一颗冰蓝色流星无声拖着长尾横穿整片天穹，把连绵积雪映得如同童话里的水晶海。',
      choices: [
        { label: '闭上眼睛许下一个春天再见的愿望', apply: { san: 26, hygge: 26 } },
        { label: '记录轨迹仰角比对深空观测记录', apply: { causeProgress: 10, san: 14 } }
      ]
    },
    {
      id: 'ev_ea_deep_secret_wine', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '床底暗格里尘封三年的生日红酒',
      text: '本来打算留到升职那天开瓶，没想到竟然在零下五十度的极夜里派上了用场。木塞啵的一声拔开，果香瞬间填满安全屋。',
      choices: [
        { label: '配两块煎牛排上演极寒烛光晚餐', apply: { hygge: 30, san: 24, food: 12 } },
        { label: '小酌一口留在玻璃杯里慢慢回温', apply: { hygge: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_ea_deep_silent_bird', phase: 'deep', weight: 5, unique: true, genre: 'weird',
      title: '雪原上整齐排列的神秘环形脚印',
      text: '望远镜扫过无人小区中庭，积雪上居然印出一串完美闭环的几何纹路，风吹半小时依然清晰如初。',
      choices: [
        { label: '将异常图形绘入真相调查档案', apply: { causeProgress: 9, items: ['clue_fragment'] } },
        { label: '拉严窗帘专心守护门内暖光', apply: { san: 20, hygge: 18 } }
      ]
    },
    {
      id: 'ev_ea_deep_echo_song', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '离线歌单随机播到最喜欢的夏日老歌',
      text: '前奏里熟悉的蝉鸣和海浪声响起来那一秒，仿佛窗外那片白茫茫的死寂冰原瞬间褪去了獠牙。',
      choices: [
        { label: '开着暖灯轻轻跟着哼完一整首', apply: { san: 26, hygge: 26, energy: 10 } },
        { label: '把这首歌置顶当作终局凯旋BGM', apply: { san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_ea_deep_auction_gift', phase: 'deep', weight: 5, unique: true, genre: 'slap',
      title: '蒙面主办方偷偷退还的竞价保证金',
      text: '系统结算时你意外发现账户多出一笔退款，附言只有简短四个字：强者免税。看来你在黑市的名号已经彻底打响。',
      choices: [
        { label: '心安理得收进小金库', apply: { cash: 1600, san: 18, hygge: 16 } },
        { label: '顺手把口碑再拉高一个台阶', apply: { neighborHate: -10, san: 20, hygge: 14 } }
      ]
    },
    {
      id: 'ev_ea_deep_bunker_echo', phase: 'deep', weight: 5, unique: true, genre: 'weird',
      title: '墙体保温层里传来的熟悉敲击节拍',
      text: '三短一长，三短一长，恰好是你以前心情好时敲桌子的节奏。一瞬间的恍惚过后，你笑着意识到那是自己活下去的决心在回响。',
      choices: [
        { label: '稳住心神把理智锚点钉得更牢', apply: { san: 24, hygge: 18, hp: 8 } },
        { label: '借着异象灵感推演高阶异能共振', apply: { mutation: 6, hp: 12, causeProgress: 6 } }
      ]
    },

    // === 终局期：多结局彩蛋收束（6 个）===
    {
      id: 'ev_ea_ext_coffee_sunrise', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '解冻清晨的第一杯手冲浅烘咖啡',
      text: '阳光终于把客厅地毯晒出了久违的微温，研磨豆子的香气在屋里缓缓散开。你忽然觉得，这场寒潮打不败一个懂得好好生活的人。',
      choices: [
        { label: '举杯向全新的春天说一声早安', apply: { hygge: 30, san: 28, hp: 10 } },
        { label: '拍下热气升腾的瞬间归档传奇战报', apply: { san: 24, hygge: 26, causeProgress: 5 } }
      ]
    },
    {
      id: 'ev_ea_ext_new_sprout', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台水培盒里冒出的嫩绿新芽',
      text: '在漫长暗蓝色的尽头，那抹几乎脆弱却无比倔强的嫩绿色悄悄顶开了种皮，像整座城市递给你的第一张春日门票。',
      choices: [
        { label: '细心补上两滴清水迎接生命复苏', apply: { san: 28, hygge: 30, hp: 12 } },
        { label: '把这抹新绿记录进新纪元植物日志', apply: { causeProgress: 10, san: 20, hygge: 20 } }
      ]
    },
    {
      id: 'ev_ea_ext_clean_air', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '高空尘埃散尽后的第一片澄澈蔚蓝',
      text: '厚重灰暗的云层终于裂开巨大天窗，久违的深蓝色天空倾泻下来，仿佛连呼吸里的每一粒冰渣都被洗得干干净净。',
      choices: [
        { label: '补充最终气象实证为真理加冕', apply: { causeProgress: 14, san: 22 } },
        { label: '闭眼沐浴阳光感受人间重回正轨', apply: { san: 26, hygge: 26 } }
      ]
    },
    {
      id: 'ev_ea_ext_neighbor_wave', phase: 'extreme', weight: 5, unique: true, genre: 'social',
      title: '对面楼阳台上挥舞的红围巾',
      text: '隔着半条融雪的街道，对面那户素不相识的幸存者推开窗，用力朝你挥了挥一条鲜红围巾。无需多言，熬过来本身就是奇迹。',
      choices: [
        { label: '站在灯火通明的窗前用力挥手回应', apply: { san: 26, hygge: 26, neighborHate: -18 } },
        { label: '微笑着点头致意收拾行装迎接明天', apply: { san: 22, hygge: 22, energy: 14 } }
      ]
    },
    {
      id: 'ev_ea_ext_secret_card', phase: 'extreme', weight: 5, unique: true, genre: 'weird',
      title: '存档夹缝里闪过的一张金色纪念卡',
      text: '一道温柔的光晕掠过视网膜，仿佛系统本身也在为你长达三百多幕的冰火传奇悄悄鼓掌：这一段冬日旅途，你走得漂亮极了。',
      choices: [
        { label: '带着全部荣光迈向最终结局', apply: { san: 30, hygge: 30, hp: 12, causeProgress: 6 } },
        { label: '将这份回响折好存进下一轮梦境', apply: { san: 26, hygge: 28, energy: 16 } }
      ]
    },
    {
      id: 'ev_ea_ext_final_smile', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '关上暖炉前最后一次轻抚防爆门',
      text: '这座冰封世界里最温柔的铁盒陪你挡住了风暴、恶邻与绝望。现在，终于轮到你轻轻拉开门栓，走进有阳光的风里了。',
      choices: [
        { label: '带着满腔暖意迎接黎明', apply: { san: 30, hygge: 30, hp: 14 } },
        { label: '再留一盏小夜灯纪念这场胜利', apply: { hygge: 30, san: 26, causeProgress: 5 } }
      ]
    }
  ];

  HC3.EVENTS.push(...EASTER_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
