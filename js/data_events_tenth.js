// 《寒潮末日模拟器 v10.5》30 个十阶典藏纪念、市井烟火与极光传奇事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const TENTH_EVENTS = [
    // === 筹备期：十阶典藏筹备（6 个）===
    {
      id: 'ev_t10_prep_noodle_shop', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老巷子兰拉馆的临行大锅汤',
      text: '店主听说你要居家熬过寒冬，临关门前塞给你一大包秘制牛肉辣油和两袋筋道干挂面，说半夜煮一碗连寒风都不敢敲门。',
      choices: [
        { label: '痛快收下并留一份厚道餐费', apply: { cash: -400, food: 22, hygge: 20, san: 14 } },
        { label: '当场喝完热汤元气满满回去干活', apply: { food: 16, energy: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_t10_prep_power_bank', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '数码城清仓的户外移动电源',
      text: '老板急着退租转手一台磷酸铁锂大容量户外电源，成色几乎全新，还附带一块折叠太阳能充电板。',
      choices: [
        { label: '果断搬回安全屋扩充离网底牌', apply: { cash: -2400, battery: 22, items: ['battery'], san: 12 } },
        { label: '只收太阳能板省下现金抄底粮油', apply: { cash: -700, battery: 10, items: ['pork_can'] } }
      ]
    },
    {
      id: 'ev_t10_prep_curtain_shop', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '窗帘店最后三卷加厚铝箔棉',
      text: '街角小店准备拉闸走人，角落堆着三卷本打算发往北方的双层加厚遮光保温帘，防风隔热一流。',
      choices: [
        { label: '全部打包封死客厅与卧室窗户', apply: { cash: -1200, roomTemp: 2, doorArmor: 12, hygge: 14 } },
        { label: '顺带捡走厚地毯提升光脚幸福感', apply: { cash: -500, hygge: 20, san: 12 } }
      ]
    },
    {
      id: 'ev_t10_prep_library_map', phase: 'prep', weight: 5, unique: true, genre: 'truth',
      title: '旧档案馆流出的地下管网图纸',
      text: '整理旧书摊时你翻出一张泛黄的城市供热与防空通道缩印图，上面用红笔标出了几处至今未封死的维修井口。',
      choices: [
        { label: '细心折叠收进随身防水袋', apply: { causeProgress: 5, items: ['clue_fragment'], san: 10 } },
        { label: '拍照记下几个关键撤离坐标', apply: { causeProgress: 3, energy: 10, san: 12 } }
      ]
    },
    {
      id: 'ev_t10_prep_spice_box', phase: 'prep', weight: 5, unique: true, genre: 'cozy',
      title: '干货铺老板娘的暖身姜枣茶包',
      text: '老熟人见你提着大包小包，笑呵呵塞了两罐手炒黑糖姜枣茶，叮嘱天冷一定要把脚和胃捂暖。',
      choices: [
        { label: '开心道谢并多买两袋红枣桂圆', apply: { cash: -350, hygge: 18, san: 16, hp: 6 } },
        { label: '泡上一杯边喝边复盘安全屋死角', apply: { san: 14, energy: 10, doorArmor: 8 } }
      ]
    },
    {
      id: 'ev_t10_prep_tool_chest', phase: 'prep', weight: 5, unique: true, genre: 'prep',
      title: '维修师傅转让的全套精钢套筒',
      text: '对街汽修铺准备北迁，店主看你眼神利落，低价转让了一箱几乎全新的棘轮扳手与铜焊丝。',
      choices: [
        { label: '抱回家扩充暖光工作台战力', apply: { cash: -950, items: ['copper_coil'], energy: 8, san: 12 } },
        { label: '顺便讨教几招极寒防冻保养秘诀', apply: { doorArmor: 10, san: 14, hygge: 10 } }
      ]
    },

    // === 初寒期：十阶初寒见闻（6 个）===
    {
      id: 'ev_t10_early_icicle_row', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '阳台外齐刷刷挂满的水晶冰棱',
      text: '降温第三天，清晨的淡金日光穿透屋檐冰棱，在你家温暖的木地板上投出一排晃动的彩虹光斑。',
      choices: [
        { label: '煮杯热咖啡对着彩虹慢条斯理发呆', apply: { hygge: 22, san: 18 } },
        { label: '顺手敲掉隐患大冰柱防止砸坏窗沿', apply: { doorArmor: 10, water: 12, san: 10 } }
      ]
    },
    {
      id: 'ev_t10_early_hall_footsteps', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '深夜消防通道里的轻缓脚步声',
      text: '猫眼画面显示有人裹着军大衣悄悄贴在每家门缝边听动静，经过你家时却因为双层隔音棉什么都没听到，只能摇摇头走开。',
      choices: [
        { label: '暗自得意安全屋静音拉满', apply: { neighborHate: -6, san: 18, hygge: 16 } },
        { label: '记下鞋印与身形线索以防后患', apply: { moleClue: 1, san: 10 } }
      ]
    },
    {
      id: 'ev_t10_early_group_barter', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '业主群里第一次高溢价求购暖宝宝',
      text: '平时嫌弃囤货狂的几户邻居突然集体在群里哀嚎脚趾冻紫，愿意用高价收购一片普通暖贴。',
      choices: [
        { label: '稳坐钓鱼台继续低调蓄力', apply: { san: 16, hygge: 18 } },
        { label: '匿名换来一笔意外小金库', apply: { cash: 1100, san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_t10_early_wind_howl', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '防爆门外的白毛风交响曲',
      text: '夜风裹着雪粒在楼宇缝隙里呜咽，听起来像千军万马路过，而你窝在恒温被窝里刚把一部经典喜剧看到笑出声。',
      choices: [
        { label: '把音量调高两格彻底隔绝末日', apply: { hygge: 24, san: 18 } },
        { label: '借着风声检查一遍排烟口与CO指数', apply: { co: -12, san: 12, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_t10_early_frozen_lock', phase: 'early', weight: 5, unique: true, genre: 'prep',
      title: '楼下单元门锁被水汽冻成铁坨',
      text: '整栋楼的租客都在群里骂街出不去，你却早早在自己门锁涂了耐寒硅脂，顺滑得像丝绸一样。',
      choices: [
        { label: '心里暗爽并顺手加固门栓', apply: { doorArmor: 14, san: 14, hygge: 14 } },
        { label: '在群里匿名发个热吹风除冰小妙招', apply: { neighborHate: -10, san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_t10_early_cloud_band', phase: 'early', weight: 5, unique: true, genre: 'truth',
      title: '天边划过的一道 铅笔般细长的反常云带',
      text: '日落前的西天拉出一条笔直得不像自然形成的苍白长云，从地平线一路劈到头顶，久久不散。',
      choices: [
        { label: '认真测绘方向并记录到线索本', apply: { causeProgress: 6, san: 10 } },
        { label: '拉上窗帘别给自己徒增焦虑', apply: { san: 16, hygge: 14 } }
      ]
    },

    // === 中寒期：十阶博弈与微光（6 个）===
    {
      id: 'ev_t10_mid_warm_soup_flex', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '保温杯里的滚烫番茄牛腩汤',
      text: '你在群里只发了半张不露脸的桌面角，红彤彤的牛肉汤还冒着细白热气，十秒内刷出九十九条破防语音。',
      choices: [
        { label: '心满意足关屏喝汤', apply: { hygge: 26, san: 22, neighborHate: 6 } },
        { label: '补一句都是存货别问了瞬间潜水', apply: { hygge: 20, san: 18, neighborHate: -4 } }
      ]
    },
    {
      id: 'ev_t10_mid_craft_spare', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '拆解旧微波炉淘出完好磁控与铜线',
      text: '你在暖光工作台上耐心拧开最后颗螺丝，里头居然还藏着一卷成色极佳的粗铜线圈与绝缘垫片。',
      choices: [
        { label: '立刻归入工作台库存备用', apply: { items: ['copper_coil'], energy: 6, san: 14 } },
        { label: '顺便修复备用小电暖器提升室温', apply: { roomTemp: 2, hygge: 16, san: 12 } }
      ]
    },
    {
      id: 'ev_t10_mid_quiet_trade', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '猫眼外的无声纸条换物',
      text: '楼上医生太太在门垫下放了两盒消炎药和一张手写纸条：不要敲门，若有半袋米请放在门边，祝平安。',
      choices: [
        { label: '换走急救药品并多留一包暖贴', apply: { items: ['antibiotic'], food: -6, san: 18, hygge: 16 } },
        { label: '按等量交换保持冷静界限', apply: { items: ['ibuprofen'], san: 12, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_t10_mid_relay_note', phase: 'mid', weight: 5, unique: true, genre: 'truth',
      title: '短波频道里重复念出的数字密码',
      text: '每隔整点，冷冷的电子合成女声就会念出四组经纬数字，结尾夹着极轻的冰裂回响，听着让人脊背发凉。',
      choices: [
        { label: '抄录比对推进寒潮核心坐标', apply: { causeProgress: 8, items: ['clue_fragment'], san: 8 } },
        { label: '调回音乐频段守护屋里宁静', apply: { san: 18, hygge: 16 } }
      ]
    },
    {
      id: 'ev_t10_mid_trap_spark', phase: 'mid', weight: 5, unique: true, genre: 'slap',
      title: '防盗门外偷摸踩点者被声光吓飞',
      text: '半夜刚有手伸向猫眼，你预设的感应小爆闪啪地亮起，监控里那人连摔两个跟头，鞋都掉了一只。',
      choices: [
        { label: '笑着把录像剪进个人战绩集', apply: { san: 20, hygge: 18, neighborHate: -10 } },
        { label: '顺势排查同楼层其他可疑动静', apply: { moleClue: 1, san: 12 } }
      ]
    },
    {
      id: 'ev_t10_mid_book_night', phase: 'mid', weight: 5, unique: true, genre: 'cozy',
      title: '暖黄台灯下的极寒读书夜',
      text: '窗外是零下三十八度的无声荒原，你盖着烘暖的羊绒毯翻阅纸质小说，茶杯里热气袅袅，时间慢得像融化的蜂蜜。',
      choices: [
        { label: '一口气读完三章治愈度拉满', apply: { san: 24, hygge: 24, energy: 10 } },
        { label: '顺便记下书里的生存冷知识', apply: { causeProgress: 4, san: 14, hygge: 14 } }
      ]
    },

    // === 深寒期：十阶极寒高光（6 个）===
    {
      id: 'ev_t10_deep_star_ring', phase: 'deep', weight: 6, unique: true, genre: 'weird',
      title: '极夜正上方浮现的冰晶双晕',
      text: '子夜抬头看去，暗蓝天幕上悬着一圈清冽透亮的月晕，仿佛整座城市被罩进了一枚巨大无比的水晶八音盒。',
      choices: [
        { label: '用观测笔记录折射角推进真相', apply: { causeProgress: 10, san: 14 } },
        { label: '静静欣赏这一生难见一次的奇景', apply: { san: 24, hygge: 22 } }
      ]
    },
    {
      id: 'ev_t10_deep_bunker_tea', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下五十度夜里的红泥小炉煮酒',
      text: '你切了几片橙子和肉桂丢进小壶里慢温，满屋子都是甜暖的果香，隔着三层真空玻璃嘲笑外面的冰河世纪。',
      choices: [
        { label: '微醺享受这方人间天堂', apply: { hygge: 30, san: 24, roomTemp: 1 } },
        { label: '顺手把剩余燃料整理得井井有条', apply: { battery: 10, hygge: 16, san: 14 } }
      ]
    },
    {
      id: 'ev_t10_deep_pet_halo', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '毛孩子踩着暖灯带巡逻全屋',
      text: '它沿着踢脚线的暖黄灯带认真绕了安全屋一圈，确认门窗都严丝合缝后，才满意地跳上沙发挨着你团成毛球。',
      choices: [
        { label: '用力rua一把头顶给足满分奖励', apply: { san: 24, hygge: 26, hp: 8 } },
        { label: '给它添一小碗温热肉末拌粮', apply: { food: -4, san: 20, hygge: 28 } }
      ]
    },
    {
      id: 'ev_t10_deep_black_market_vip', phase: 'deep', weight: 5, unique: true, genre: 'slap',
      title: '地下拍卖行寄来的黑金 VIP 邀请函',
      text: '因为你多次在竞价中豪气出手且从不违约，蒙面主办方破例为你免除下次竞拍手续费，还附赠一份密封档案。',
      choices: [
        { label: '收下现金回扣并翻阅核心线索', apply: { cash: 1800, causeProgress: 6, san: 18 } },
        { label: '在群里保持深不可测的低调大佬风范', apply: { neighborHate: -10, san: 20, hygge: 14 } }
      ]
    },
    {
      id: 'ev_t10_deep_ability_hum', phase: 'deep', weight: 5, unique: true, genre: 'weird',
      title: '地脉低鸣与掌心微光同频',
      text: '寒潮最冷的那一小时，你忽然感觉到掌心有一股温润电流与窗外暴雪的频率奇妙咬合，仿佛整座冰城都在向你低头。',
      choices: [
        { label: '沉稳引导能量巩固精神防线', apply: { san: 22, hp: 10, causeProgress: 6 } },
        { label: '大胆接纳异象冲击更高进化阈值', apply: { mutation: 8, hp: 14, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_t10_deep_quiet_ally', phase: 'deep', weight: 5, unique: true, genre: 'social',
      title: '铁盾巡逻队在楼下亮起致敬信号',
      text: '两道雪地车强光在街角晃了两下，车长用对讲机简短说了句：这片街区最稳的灯塔就是你这栋，有事随时喊我们。',
      choices: [
        { label: '回闪两下确认守望互助默契', apply: { neighborHate: -14, san: 22, hygge: 18 } },
        { label: '记下他们的巡逻时间方便外出搜刮', apply: { energy: 14, causeProgress: 4, san: 14 } }
      ]
    },

    // === 终局期：十阶纪念收官（6 个）===
    {
      id: 'ev_t10_ext_golden_horizon', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '地平线上铺开的金橘色晨曦',
      text: '熬过了漫长的冰蓝极夜，东边云层终于被烧出一条厚实的金线。你站在窗前深吸一口暖气，觉得自己赢麻了。',
      choices: [
        { label: '用镜头定格这束属于生还者的光', apply: { san: 28, hygge: 28, hp: 10 } },
        { label: '立刻补完最后一组太阳辐射读数', apply: { causeProgress: 12, san: 18 } }
      ]
    },
    {
      id: 'ev_t10_ext_chronicle_page', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '翻满一整本的寒潮生存日记',
      text: '从七天前的手忙脚乱到如今的泰然自若，每一页都写满了热量、勇气与智慧。你轻轻合上封皮，嘴角扬起骄傲的弧度。',
      choices: [
        { label: '为这本传奇手记盖上温暖印章', apply: { hygge: 30, san: 24, causeProgress: 6 } },
        { label: '再添一页留给即将到来的春天', apply: { san: 22, energy: 16, hygge: 22 } }
      ]
    },
    {
      id: 'ev_t10_ext_last_beacon', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '观测站发出的全频段解码通知',
      text: '收音机里清晰传出人类气象团队恢复通联的声音，他们正在全城征集第一手异常低温记录，你的手稿正是关键拼图。',
      choices: [
        { label: '整理核心数据准备公之于众', apply: { causeProgress: 15, san: 20 } },
        { label: '先确认周边安全再决定何时发声', apply: { san: 18, hygge: 18, battery: 8 } }
      ]
    },
    {
      id: 'ev_t10_ext_door_badge', phase: 'extreme', weight: 5, unique: true, genre: 'social',
      title: '门廊上多出来的一枚木刻小暖炉',
      text: '解冻前夕，不知哪位熬过寒冬的邻居偷偷在你门把手上挂了一枚手刻的小木牌，上面歪歪扭扭刻着：谢谢你的光。',
      choices: [
        { label: '珍藏进安全屋荣誉展示架', apply: { san: 26, hygge: 28, neighborHate: -16 } },
        { label: '微笑着回放两颗糖果当作礼物', apply: { san: 24, hygge: 24, neighborHate: -20 } }
      ]
    },
    {
      id: 'ev_t10_ext_melt_brook', phase: 'extreme', weight: 5, unique: true, genre: 'cozy',
      title: '街道排水沟里久违的潺潺融雪声',
      text: '白昼里冰壳开始发出清脆的噼啪裂响，融化的雪水顺着石阶往下流淌，听起来比世界上任何一首交响乐都动听。',
      choices: [
        { label: '煮一壶庆祝胜利的滚烫花茶', apply: { hygge: 30, san: 26 } },
        { label: '检查外部载具准备迎接春日远行', apply: { energy: 18, san: 20, doorArmor: 10 } }
      ]
    },
    {
      id: 'ev_t10_ext_ten_milestone', phase: 'extreme', weight: 5, unique: true, genre: 'weird',
      title: '平行回响汇聚的十阶纪念之刻',
      text: '风雪退去的刹那，你耳畔仿佛响起无数个平行轮回里的掌声与欢呼。无论走向哪一种结局，这一程都足够闪耀。',
      choices: [
        { label: '带着全部勇气踏入最终黎明', apply: { san: 30, hygge: 30, hp: 14, causeProgress: 8 } },
        { label: '记下这束回响留给下一段传奇', apply: { san: 26, hygge: 26, energy: 16 } }
      ]
    }
  ];

  HC3.EVENTS.push(...TENTH_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
