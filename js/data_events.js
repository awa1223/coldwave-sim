// 《寒潮末日模拟器 v3.0》全流派高张力事件库（筹备/囤货打脸/规则怪谈/硬核孤狼/领主争霸/公路远征/科幻阴谋/攻防反杀）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // genre: prep | slap | weird | hardcore | lord | road | scifi | neighbor | rival | pet
  // phase: prep | early | mid | deep | extreme | any
  const EVENTS = [
    // ================= 筹备期与打脸爽文 =================
    {
      id: 'ev_prep_sell_house', phase: 'prep', genre: 'prep', weight: 12, unique: true,
      title: '急售婚房与信用额度拉满',
      text: '睁眼回到寒潮降临前七天，未婚妻的闺蜜群还在吐槽你不肯加名。银行客户经理打来回访电话，中介也在催你降价出货。',
      choices: [
        { label: '八折急售婚房+套现所有信用卡', desc: '巨额现金到位，热度微升，后续再无牵挂。', apply: { cash: 95000, heat: 16, san: 10, hygge: 6, flag: 'house_sold' } },
        { label: '低价质押房产，暗中拆散资金流', desc: '现金略少但热度极低，更安全。', apply: { cash: 62000, heat: 5, san: 6, flag: 'stealth_cash' } },
        { label: '反套路拉岳家一起入局周转', desc: '狠辣回收现金，未来可能触发仇家找上门。', apply: { cash: 118000, heat: 24, san: 14, flag: 'relatives_burned' } }
      ]
    },
    {
      id: 'ev_prep_container', phase: 'prep', genre: 'prep', weight: 10, unique: true,
      title: '港航滞港冷藏集装箱截胡',
      text: '沿海深水港外风雪初现，一批 40 尺冷藏集装箱因原买家违约被滞留在堆场，里面塞满进口牛排、黄油与医药葡萄糖。',
      choices: [
        { label: '现汇砸单截胡整箱货', desc: '花钱买到顶配和牛与红酒，热度上升。', req: { cash: 12000 }, apply: { cash: -12000, items: ['wagyu', 'wagyu', 'red_wine', 'antibiotic'], heat: 10, san: 8 } },
        { label: '只捡漏冷库尾货与医疗箱', desc: '花小钱补短板，几乎不惹注意。', req: { cash: 3800 }, apply: { cash: -3800, items: ['pork_can', 'pork_can', 'ibuprofen', 'antibiotic'], heat: 2 } },
        { label: '暗度陈仓给原买家留个空壳', desc: '低价顺走高货且热度可控，但留下暗仇。', apply: { cash: -1500, items: ['wagyu', 'hotpot_base', 'cigarette'], heat: 8, flag: 'container_feud' } }
      ]
    },
    {
      id: 'ev_prep_fuel_truck', phase: 'prep', genre: 'prep', weight: 10, unique: true,
      title: '城郊抛锚油罐车截买',
      text: '大雪开始封路，一辆装满负五十号防冻柴油的油罐车停在国道辅路，司机急得直跺脚，两个物流老板也正往这赶。',
      choices: [
        { label: '现金+羽绒服买断整批油桶', desc: '一次囤足柴油与煤炭。', req: { cash: 4500 }, apply: { cash: -4500, items: ['diesel_can', 'diesel_can', 'diesel_can', 'coal_bag'], heat: 6 } },
        { label: '先送热饭交好司机换情报', desc: '省钱且拿到一枚隐藏线索碎片。', apply: { cash: -800, items: ['diesel_can', 'clue_fragment'], san: 6 } },
        { label: '放风让两家老板互咬自己撤走', desc: '零成本顺走小桶柴油与撬棍。', apply: { items: ['diesel_can', 'crowbar'], heat: 4 } }
      ]
    },
    {
      id: 'ev_prep_audit', phase: 'prep', genre: 'prep', weight: 9, minHeat: 35,
      title: '风控经理与消防突击回访',
      text: '连续大额采购触发了银行反诈与物业消防联动检查，两个人拿着平板站在楼道口敲门。',
      choices: [
        { label: '递上合规酒窖/冷库备案并塞烟', desc: '热度骤降，安全过关。', req: { cash: 2500 }, apply: { cash: -2500, heat: -28, san: 4 } },
        { label: '用静滞或改装话术糊弄过去', desc: '靠嘴皮子降热度，但略有精神消耗。', apply: { heat: -14, san: -6 } },
        { label: '闭门装外出连夜转移物资', desc: '损失部分现金但热度大降。', apply: { cash: -1200, heat: -22, energy: -15 } }
      ]
    },
    {
      id: 'ev_prep_wedding', phase: 'early', genre: 'slap', weight: 11, unique: true,
      title: '前任极寒婚宴路过名场面',
      text: '暴雪提前封城，前任和新欢的草坪婚礼帐篷被吹塌，香槟冻成冰坨。她穿着薄婚纱瑟瑟发抖拦在楼下。',
      choices: [
        { label: '摇下车窗缝丢出两根硬冰棍', desc: '爽感炸裂，理智与幸福感暴涨！', apply: { san: 24, hygge: 26, heat: 6, flag: 'ex_humiliated' } },
        { label: '按价售卖暖气车位收割富商宾客', desc: '顺手收割金条与硬通货。', apply: { cash: 18000, items: ['cigarette', 'red_wine'], san: 14 } },
        { label: '漠然驶过不露财', desc: '零风险极稳发育。', apply: { san: 6, heat: -4 } }
      ]
    },
    {
      id: 'ev_slap_ex_door', phase: 'early', genre: 'slap', weight: 12, unique: true,
      title: '前任全家连夜上门逼宫',
      text: '监控屏里挤满前任一家五口，岳母坐在门垫上拍腿撒泼：“以前是我们不懂事，门打开让我儿子进去暖和，复合还能谈！”',
      choices: [
        { label: '扩音器播录音+大屏投送热火锅画面', desc: '隔屏降维打脸，全屋舒坦到冒泡。', apply: { san: 22, hygge: 28, heat: 8, neighborHate: 12 } },
        { label: '门缝喷冰雾泼成滑冰场再关闸', desc: '当场吓跑一众人，震慑全楼。', apply: { san: 18, hygge: 16, energy: -8, doorArmor: 0, neighborHate: 5 } },
        { label: '静音看戏装不在家', desc: '稳如老狗，完全不拉仇恨。', apply: { san: 8, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_slap_moral', phase: 'mid', genre: 'slap', weight: 11, unique: true,
      title: '业主联署道德绑架分物资',
      text: '退休大妈和自封“志愿者队长”在群里接龙 @ 你，声称个人囤货太多属于发国难财，要求今晚每户分发五斤米。',
      choices: [
        { label: '甩伪造捐献回执反咬队长私吞', desc: '完美祸水东引，楼道直接上演狗咬狗！', apply: { san: 20, hygge: 18, neighborHate: -20, flag: 'captain_exposed' } },
        { label: '半夜给光头恶汉门缝塞纸条引内讧', desc: '损耗一点饼干，换取全楼混乱自保。', req: { item: 'biscuit' }, apply: { removeItem: 'biscuit', san: 16, neighborHate: -16, moleClue: 1 } },
        { label: '直接关群静音焊死门锁', desc: '无视噪音，安心享受室内温暖。', apply: { san: 8, hygge: 6, neighborHate: 6 } }
      ]
    },
    {
      id: 'ev_slap_fake_cop', phase: 'mid', genre: 'slap', weight: 10, unique: true,
      title: '假制服混混冒充紧急征用队',
      text: '三个套着旧保安服的混混举着喇叭砸门：“实名举报你非法囤积燃料，立刻开门接受检查！”背后跟着十几个准备趁火打劫的邻居。',
      choices: [
        { label: '启动门把脉冲电网+高清录像留证', desc: '第一个伸手的当场抽搐倒地，全楼鸦雀无声。', apply: { san: 22, hygge: 18, energy: -10, items: ['crowbar'], neighborHate: -15 } },
        { label: '放进玄关缓冲区反锁收缴工具', desc: '白捡工具和线索，顺带问出举报人。', apply: { items: ['bolt_cutter', 'clue_fragment'], moleClue: 1, san: 14, hp: -6 } },
        { label: '假装重度煤气中毒咳嗽吓跑众人', desc: '零消耗保全隐蔽性。', apply: { san: 6, neighborHate: -10 } }
      ]
    },
    {
      id: 'ev_slap_kneel_water', phase: 'deep', genre: 'slap', weight: 11, unique: true,
      title: '全楼跪求一口热水的天价交换',
      text: '断水断粮第八天，曾骂你最狠的富豪老板跪在猫眼外举起金表与翡翠，声音沙哑地哀求换半瓶矿泉水。',
      choices: [
        { label: '挂出硬通货价目表只收金药与零件', desc: '确立整栋楼最高交易规则。', req: { item: 'bottled_water' }, apply: { removeItem: 'bottled_water', cash: 16000, items: ['pcb_board', 'antibiotic'], san: 18, hygge: 16 } },
        { label: '只收编沉默靠谱的退伍焊工当外围', desc: '安全屋防御力提升，减少围城压力。', apply: { items: ['steel_plate'], neighborHate: -18, san: 16, faction: { hearth: 10 } } },
        { label: '关掉走廊灯光冷眼旁观', desc: '绝对隐秘，不惹多余麻烦。', apply: { san: 8, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_slap_live_stream', phase: 'mid', genre: 'slap', weight: 8, unique: true,
      title: '短暂卫星信号与仇人作秀直播',
      text: '临近基站恢复半小时信号，刷到前世仇人在五星级酒店开直播装慈善，炫耀手里仅剩的两盒午餐肉并讽刺你早冻死了。',
      choices: [
        { label: '小号连麦晒出 26℃ 室内与红油羊蝎子', desc: '对方直播间瞬间崩盘，爽感封神！', apply: { san: 28, hygge: 30, heat: 12, neighborHate: 8 } },
        { label: '放一张假军用仓库坐标诱敌冒雪送死', desc: '零风险除掉潜在强敌。', apply: { san: 18, flag: 'rival_baited' } },
        { label: '默默下载情报图不露面', desc: '稳赚一枚线索碎片。', apply: { items: ['clue_fragment'], san: 6 } }
      ]
    },
    {
      id: 'ev_slap_drone', phase: 'early', genre: 'slap', weight: 9, unique: true,
      title: '抗冻六旋翼快递无人机迫降露台',
      text: '一架满载应急药品的无人机被侧风吹偏，摔在你家阳台外沿。全楼十几个汉子红着眼冲向顶楼铁门。',
      choices: [
        { label: '抢先一步拽回无人机拆电池和药箱', desc: '到手抗生素与锂电池，体温微降。', apply: { items: ['antibiotic', 'battery', 'ibuprofen'], bodyTemp: -4, san: 14 } },
        { label: '掏空药品把追踪信标塞进楼霸通风口', desc: '祸水东引让恶霸背锅。', apply: { items: ['antibiotic'], neighborHate: -18, san: 16 } },
        { label: '按兵不动等外面抢完再捡漏残骸', desc: '安全拿到铜线圈。', apply: { items: ['copper_coil'], san: 4 } }
      ]
    },
    {
      id: 'ev_slap_decoy_house', phase: 'deep', genre: 'slap', weight: 8, unique: true,
      title: '空城计假死脱身戏码',
      text: '两股武装势力开始密谋联手强攻你的安全屋。你可以在外廊制造一场小型煤气爆燃假象，藏入暗层反看他们狗咬狗。',
      choices: [
        { label: '布置假人冻尸与废纸箱坐山观虎斗', desc: '敌人两败俱伤，大幅降低围城风险。', apply: { neighborHate: -30, san: 18, hygge: 16, energy: -10 } },
        { label: '趁两家倾巢而出反抄他们空虚仓库', desc: '收获重货但受点轻伤。', apply: { items: ['steel_plate', 'diesel_can', 'pork_can'], hp: -10, san: 16 } }
      ]
    },
    {
      id: 'ev_slap_poison_tea', phase: 'mid', genre: 'slap', weight: 8, unique: true,
      title: '“老实大爷”的热茶局',
      text: '楼下平时总对你鞠躬道谢的老大爷端来一杯热姜茶，但猫眼与直觉都盯住了他发抖的袖口，里面藏着工业安眠药粉。',
      choices: [
        { label: '笑眯眯推回去请他先喝第一口', desc: '当众露馅，揪出楼道内鬼线索。', apply: { moleClue: 1, san: 16, items: ['clue_fragment'] } },
        { label: '假装喝下晕倒关门瓮中捉鳖', desc: '缴获偷袭者物资，略掉血。', apply: { hp: -8, items: ['smoke_bomb', 'crowbar'], san: 18, moleClue: 1 } }
      ]
    },
    {
      id: 'ev_slap_strawberry', phase: 'deep', genre: 'slap', weight: 8, unique: true,
      title: '地下室补光灯第一茬反季草莓',
      text: '全城四十天没见过一点绿色，无数人牙龈出血。你的水培架上第一茬奶油草莓熟透，甜香差点漏进通风管。',
      choices: [
        { label: '锁死排风独享冰镇草莓与热茶', desc: '心理按摩核弹，SAN 与 Hygge 直接拉满。', apply: { san: 26, hygge: 32, hp: 8 } },
        { label: '限量拍卖几颗草莓换取顶级图纸零件', desc: '换回电路板与大笔现金。', apply: { cash: 22000, items: ['pcb_board'], san: 16 } }
      ]
    },
    {
      id: 'ev_slap_banknotes', phase: 'extreme', genre: 'slap', weight: 7, unique: true,
      title: '金融街精英用百万现金买半罐肉',
      text: '两个穿破西装的昔日投行主管抱着密码箱在门外发抖，骄傲地掏出十万红钞要买你一盒红烧肉罐头。',
      choices: [
        { label: '冷笑拒收纸币只换机械金表与药', desc: '彻底立住末日热量本位。', req: { item: 'pork_can' }, apply: { removeItem: 'pork_can', cash: 25000, items: ['antibiotic'], san: 18, hygge: 14 } },
        { label: '高价收废纸压成燃料砖暖手', desc: '笑看旧世界碎成煤灰。', apply: { items: ['coal_bag'], san: 14, hygge: 12 } }
      ]
    },

    // ================= 微奇异 / 都市怪谈 / 规则极寒 =================
    {
      id: 'ev_weird_dead_voice', phase: 'deep', genre: 'weird', weight: 10, unique: true,
      title: '门外响起已故之人的声音',
      text: '凌晨三点，零下五十二度。门外传来极熟悉的嗓音轻轻唤你的小名，声音温柔却没有任何呼气白雾。',
      choices: [
        { label: '捂住耳朵背对门默数六十秒不开锁', desc: '严守规则，理智微损但绝对安全。', apply: { san: -6, strange: 6 } },
        { label: '通过热成像猫眼死盯门外寻找破绽', desc: '获取异象样本与觉醒契机！', apply: { san: -14, bodyLoad: 12, strange: 12, items: ['clue_fragment'], awakenTrigger: 'echo_ear' } },
        { label: '直接打开门廊强力爆闪与警报器', desc: '未知存在被强光逼退，掉落奇异结晶。', apply: { energy: -10, items: ['amber_fossil'], san: -4, strange: 10 } }
      ]
    },
    {
      id: 'ev_weird_mirror', phase: 'mid', genre: 'weird', weight: 9, unique: true,
      title: '窗玻璃上的倒影慢了半拍',
      text: '你举起热可可走到窗前，玻璃里的倒影却比你慢了整整半秒才抬起手，而且嘴角多出了一丝你从未露出的微笑。',
      choices: [
        { label: '拉上双层遮光帘不再对视', desc: '稳住心神，轻微扣理智。', apply: { san: -5, hygge: 4 } },
        { label: '反向对倒影举杯敬它一口热饮', desc: '奇异共鸣！理智震荡但可能觉醒镜像双影。', apply: { san: -12, bodyLoad: 14, strange: 12, awakenTrigger: 'mirror_twin' } },
        { label: '拿胶带贴满窗面隔绝反光', desc: '物理驱邪，安稳睡一觉。', apply: { san: 6, strange: -2 } }
      ]
    },
    {
      id: 'ev_weird_red_snow', phase: 'deep', genre: 'weird', weight: 9, unique: true,
      title: '不能直视的赤雪与无声极光',
      text: '窗外雪片忽然变成铁锈般的暗红，天幕垂下一道不会发出任何声响的紫色极光。广播沙沙作响：“不要抬头数光带。”',
      choices: [
        { label: '严守广播警告拉帘关灯静音', desc: '平安度过赤雪之夜。', apply: { san: -4, strange: 6 } },
        { label: '戴护目镜隔缝采样赤雪并记录频段', desc: '收获异象核心与成因线索。', apply: { items: ['anomaly_core', 'clue_fragment'], bodyLoad: 16, san: -12, strange: 15, awakenTrigger: 'aurora_pulse' } },
        { label: '直视极光强行吞吐寒气', desc: '高风险高回报，异能共鸣大幅攀升！', apply: { san: -18, bodyLoad: 22, mutation: 18, strange: 18, awakenTrigger: 'cold_decree' } }
      ]
    },
    {
      id: 'ev_weird_three_knocks', phase: 'early', genre: 'weird', weight: 10,
      title: '敲三下门绝不能应声',
      text: '走廊灯明明早坏了，门板却传来极有节奏的“咚、咚、咚”。门铃记录里一片漆黑，只有温度传感器骤降了八度。',
      choices: [
        { label: '保持绝对沉默，直到脚印声散去', desc: '规矩正确，毫无损失。', apply: { san: -3, strange: 4 } },
        { label: '在门缝下塞出一张空白纸条试探', desc: '纸条退回时多出一串坐标线索。', apply: { items: ['clue_fragment'], san: -8, strange: 8 } },
        { label: '隔门冷哼一声骂走它', desc: '胆肥！可能反噬体温与理智。', apply: { bodyTemp: -6, san: -12, strange: 10 } }
      ]
    },
    {
      id: 'ev_weird_floor_40', phase: 'mid', genre: 'weird', weight: 8, unique: true,
      title: '永远停在零下 40 度的楼梯拐角',
      text: '你去楼道检查水表时，发现无论外面是零下二十还是零下六十，三楼半拐角永远精准停在零下 40 度，墙上凝着一层不会融化的白霜。',
      choices: [
        { label: '记下异常位置，当作天然冷冻柜藏肉', desc: '巧妙利用规则，省下大笔电力。', apply: { items: ['pork_can'], san: 6, strange: 6 } },
        { label: '刮取白霜样本拿回工作台化验', desc: '发现惊人的热力学反常线索。', apply: { items: ['clue_fragment', 'amber_fossil'], bodyLoad: 8, san: -6, strange: 10 } }
      ]
    },
    {
      id: 'ev_weird_radio_tomorrow', phase: 'deep', genre: 'weird', weight: 9, unique: true,
      title: '广播里播报着明天的自己',
      text: '深夜调频收音机突然自动跳频，里面传出的声音竟和你一模一样：“明天中午千万别走西侧暗门，也别信穿蓝棉袄的敲门人。”',
      choices: [
        { label: '把内容一字不差抄在笔记本里', desc: '精准避祸，获得强力预警线索。', apply: { items: ['clue_fragment'], san: -6, moleClue: 1, strange: 8 } },
        { label: '反向回拨电台尝试与“自己”对话', desc: '脑域震荡，开启梦网直觉觉醒契机！', apply: { san: -14, bodyLoad: 14, strange: 14, awakenTrigger: 'dream_web' } }
      ]
    },
    {
      id: 'ev_weird_fridge_meat', phase: 'mid', genre: 'weird', weight: 7, unique: true,
      title: '冰柜底层多出了一包陌生生肉',
      text: '清点物资时，你在冷藏柜最深处摸到一袋没有标签、仍在微微渗出温热的暗红肉块，但门锁整夜从未开过。',
      choices: [
        { label: '戴双层手套立刻封进铁桶丢出门外', desc: '保住底线与安全。', apply: { san: -8, strange: 4 } },
        { label: '冷静观察切下一小片在门外试探雪兽', desc: '意外引来一枚高价异兽琥珀。', apply: { items: ['amber_fossil'], san: -10, strange: 10 } }
      ]
    },
    {
      id: 'ev_weird_time_skip', phase: 'extreme', genre: 'weird', weight: 8, unique: true,
      title: '表盘倒跳三秒的静默冰点',
      text: '客厅挂钟突然停摆，水壶里沸腾的水珠悬停在半空整整三秒，随后轰然坠落，你的后背瞬间渗出冷汗。',
      choices: [
        { label: '顺着悬停感强行记忆时间缝隙', desc: '觉醒极稀有“滞时三秒”契机！', apply: { bodyLoad: 18, mutation: 10, san: -12, strange: 16, awakenTrigger: 'time_gap' } },
        { label: '闭眼深呼吸不去追问时间异象', desc: '守住人性边界，理智恢复。', apply: { san: 8, mutation: -6 } }
      ]
    },

    // ================= 纯写实硬核 / 孤狼冰原求生 =================
    {
      id: 'ev_hc_co_backdraft', phase: 'mid', genre: 'hardcore', weight: 10,
      title: '暴雪封堵烟囱引发一氧化碳倒灌',
      text: '半夜你被一阵沉闷的耳鸣与恶心惊醒，煤炉火焰泛出危险的淡蓝色，排烟口被厚重冰凌死死堵死！',
      choices: [
        { label: '强撑头晕开窗换气并冒雪捅开烟道', desc: '室温暴跌但保住性命。', apply: { hp: -6, bodyTemp: -10, roomTemp: -12, co: -45, energy: -12 } },
        { label: '立刻熄炉钻进双层睡袋扛过今晚', desc: '零CO风险，略微失温。', apply: { roomTemp: -14, bodyTemp: -8, co: -35, san: -6 } }
      ]
    },
    {
      id: 'ev_hc_pipe_burst', phase: 'early', genre: 'hardcore', weight: 10, unique: true,
      title: '水管冻爆险些淹没地下储藏室',
      text: '咔嚓一声脆响，走廊主水管冻裂，冰冷刺骨的水柱疯狂顺着门缝往储物区漫灌，一旦结冰整批纸箱都要报废。',
      choices: [
        { label: '冲进冰水里用撬棍和扳手死死关阀', desc: '湿冷刺骨但保住所有库存。', apply: { hp: -6, bodyTemp: -10, wet: 30, items: ['bottled_water'] } },
        { label: '架高核心物资顺势接住几桶冰水', desc: '损失一点体能但白捡大量水源。', apply: { items: ['water_jug'], energy: -14, san: 4 } }
      ]
    },
    {
      id: 'ev_hc_snow_blind', phase: 'deep', genre: 'hardcore', weight: 9,
      title: '强反光雪盲与指尖发木',
      text: '晴朗的极寒午后阳光刺得像刀片，短时出门铲雪回来后，双眼火辣灼痛流泪不止，无名指尖发白失去知觉。',
      choices: [
        { label: '用温毛巾冷敷护眼+厚涂冻伤膏', desc: '消耗药品迅速恢复健康。', req: { item: 'frost_cream' }, apply: { removeItem: 'frost_cream', hp: 10, bodyTemp: 6, san: 6 } },
        { label: '蒙黑布在暖屋闭目静养半天', desc: '省药但消耗时间与少量精力。', apply: { hp: -4, energy: -12, san: -4 } }
      ]
    },
    {
      id: 'ev_hc_roof_snow', phase: 'deep', genre: 'hardcore', weight: 8, unique: true,
      title: '屋顶积雪过重房梁发出呻吟',
      text: '连续三天暴雪后，头顶天花板掉下细碎白灰，钢架结构发出令人头皮发麻的金属拉伸声。',
      choices: [
        { label: '绑好安全绳上顶手工清雪减压', desc: '体能与体温损耗，但安全屋结构稳固。', apply: { bodyTemp: -12, energy: -18, san: 10, doorArmor: 0 } },
        { label: '用钢板和千斤顶从室内加固支撑', desc: '消耗钢板永久安心。', req: { item: 'steel_plate' }, apply: { removeItem: 'steel_plate', san: 14, hygge: 10 } }
      ]
    },
    {
      id: 'ev_hc_ice_lake', phase: 'mid', genre: 'hardcore', weight: 8, unique: true,
      title: '理性孤狼幸存者的短暂结伴',
      text: '废墟转角你撞见另一个同样裹得严严实实、克制冷静的独行客。双方谁都没举枪，只在背风墙根默默分了一口热水。',
      choices: [
        { label: '公平交换多余饼干换取关键零件', desc: '双赢！各取所需不留隐患。', req: { item: 'biscuit' }, apply: { removeItem: 'biscuit', items: ['copper_coil', 'clue_fragment'], san: 12 } },
        { label: '点头道别互不打听姓名与住址', desc: '成年人最克制的末日礼节，SAN 恢复。', apply: { san: 10, hygge: 6 } }
      ]
    },
    {
      id: 'ev_hc_fever_dream', phase: 'extreme', genre: 'hardcore', weight: 8,
      title: '旧伤复发与高热幻觉',
      text: '寒潮谷底夜里体温骤升，伤口滚烫抽痛，墙上壁纸的阴影似乎在呼吸起伏。必须立刻降温退烧。',
      choices: [
        { label: '果断吞下退烧药配热水发汗', desc: '最快最稳压回病情。', req: { item: 'ibuprofen' }, apply: { removeItem: 'ibuprofen', hp: 14, san: 8 } },
        { label: '咬牙冰袋物理降温硬扛过去', desc: '九死一生但淬炼出极强意志。', apply: { hp: -12, bodyTemp: -8, bodyLoad: 12, awakenTrigger: 'flesh_rebuild' } }
      ]
    },
    {
      id: 'ev_hc_scurvy', phase: 'deep', genre: 'hardcore', weight: 7, unique: true,
      title: '长期单调饮食引发牙龈出血',
      text: '连吃两周罐头与压缩饼干后，刷牙吐出一口暗红血沫，四肢沉重发乏，急需蔬菜与维生素。',
      choices: [
        { label: '开一包冻干蔬菜配热汤补足维C', desc: '立刻回血回理智。', req: { item: 'veg_pack' }, apply: { removeItem: 'veg_pack', hp: 12, san: 10 } },
        { label: '喝下热黑糖奶茶硬顶情绪低落', desc: '缓解心理压抑。', req: { item: 'hot_milktea' }, apply: { removeItem: 'hot_milktea', san: 18, hygge: 16 } },
        { label: '只能嚼几片维C泡腾片忍耐过去', desc: '略扣健康值。', apply: { hp: -8, san: -6 } }
      ]
    },

    // ================= 基建领主 / 避难所争霸 =================
    {
      id: 'ev_lord_refugee_gate', phase: 'mid', genre: 'lord', weight: 10, unique: true,
      title: '铁门前的老电工与高烧婴儿',
      text: '零下三十八度，防盗门外跪着三组人：紧攥铜钳的老电工夫妇、怀抱高烧婴儿的母亲、眼神躲闪的三个壮汉。',
      choices: [
        { label: '只隔门收下老电工给的电路图并赠一瓶水', desc: '实用主义，安全且得零件。', req: { item: 'bottled_water' }, apply: { removeItem: 'bottled_water', items: ['copper_coil', 'pcb_board'], faction: { shield: 8 }, san: 4 } },
        { label: '给母亲一粒退烧药结善缘', desc: '收获极高声望与隐藏密码便签！', req: { item: 'ibuprofen' }, apply: { removeItem: 'ibuprofen', items: ['clue_fragment'], faction: { hearth: 18 }, san: 14 } },
        { label: '全员拒收拉响警报震慑壮汉', desc: '零耗材，防范混混探子。', apply: { san: 4, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_lord_blackboard', phase: 'mid', genre: 'lord', weight: 9, unique: true,
      title: '黑板市集与掺水假酒精风波',
      text: '楼外临时搭建的易物摊前炸了锅，有人举着浑浊的“医用酒精”怒吼掺水，两边瞬间抽出磨尖钢筋。',
      choices: [
        { label: '出面验货并抽成场地燃料费', desc: '立规矩稳赚柴油与声望。', apply: { items: ['diesel_can'], cash: 5000, faction: { hearth: 12 }, san: 8 } },
        { label: '暗中查清货源顺藤摸瓜挖内鬼', desc: '拿到内鬼线索碎片。', apply: { moleClue: 1, items: ['clue_fragment'], san: 6 } }
      ]
    },
    {
      id: 'ev_lord_snow_cult', phase: 'deep', genre: 'lord', weight: 9, unique: true,
      title: '走廊里的赤足“寒冬先知”',
      text: '一个中年女人赤脚站在结霜地砖上高举冰十字架，号召大家把棉被煤块扔出窗外“献祭暴风雪”，二十多个疲惫老人居然跪成一片。',
      choices: [
        { label: '大屏曝光她袜子里藏着的热水袋', desc: '一秒拆穿神迹！人群瞬间清醒。', apply: { san: 18, hygge: 12, faction: { shield: 10 }, neighborHate: -12 } },
        { label: '收编她的公关嘴皮为我所用', desc: '借力收割物资供奉。', apply: { items: ['coal_bag', 'biscuit'], cash: 6000, mutation: 6 } }
      ]
    },
    {
      id: 'ev_lord_ceasefire', phase: 'deep', genre: 'lord', weight: 9, unique: true,
      title: '锦绣花园物业的停战草稿',
      text: '隔壁高档小区物业主任披着貂皮摇白毛巾走来，想用汽油换你的抗生素，但附带条款竟要求无偿开放西侧消防通道。',
      choices: [
        { label: '签字换油但在通道暗埋绊线警报', desc: '白嫖柴油且防偷袭。', req: { item: 'antibiotic' }, apply: { removeItem: 'antibiotic', items: ['diesel_can', 'diesel_can'], cash: 8000, faction: { wolf: 8 } } },
        { label: '拒签通行权强压汇率', desc: '气走对方但守住绝对防线。', apply: { san: 10, neighborHate: 10 } }
      ]
    },
    {
      id: 'ev_lord_fake_army', phase: 'extreme', genre: 'lord', weight: 9, unique: true,
      title: '穿着旧制服的装甲皮卡强征粮',
      text: '三辆焊满铲雪钢板的皮卡撞开路障，瘦高“代理处长”举着过期红头文件，命令四小时内交出四成口粮和发电机。',
      choices: [
        { label: '高处亮出防爆门与复合弩硬刚', desc: '对方忌惮减员被迫退走，士气爆表！', apply: { san: 20, faction: { shield: 15, wolf: -10 }, items: ['steel_plate'] } },
        { label: '交出几盒饼干敷衍并窃听对方频率', desc: '稳妥破局拿到成因线索。', req: { item: 'biscuit' }, apply: { removeItem: 'biscuit', items: ['clue_fragment'], moleClue: 1, san: 6 } }
      ]
    },
    {
      id: 'ev_lord_geothermal', phase: 'extreme', genre: 'lord', weight: 8, unique: true,
      title: '地下防空洞钻出滚烫地热蒸汽',
      text: '施工探测到异常高温带，刺鼻硫磺雾气涌出同时温度飙升到 62℃，既是毒气室，也是全城摆脱燃料依赖的唯一命脉！',
      choices: [
        { label: '消耗铜管加装冷凝阀强建地热支线', desc: '永久大幅提升室内保温与能源！', req: { item: 'copper_coil' }, apply: { removeItem: 'copper_coil', roomTemp: 15, energy: 25, hygge: 26, san: 20, faction: { hearth: 15 } } },
        { label: '果断封井保命避免毒气泄漏', desc: '安全第一，毫无损失。', apply: { san: 6 } }
      ]
    },

    // ================= 公路远征 / 移动房车 =================
    {
      id: 'ev_road_bridge', phase: 'mid', genre: 'road', weight: 9, unique: true,
      title: '结冰跨江大桥的冰层裂响',
      text: '你驾驶载具横穿封冻江面，车轮压过桥面缝隙时，脚下突然传来闷雷般的咔嚓裂响。',
      choices: [
        { label: '狠踩油门保持匀速一鼓作气冲过', desc: '惊险脱困，发现对岸补给包！', apply: { items: ['diesel_can', 'pork_can'], san: 10, hp: -4 } },
        { label: '卸掉部分废重轻装沿桥墩慢行', desc: '稳妥安全，零损伤。', apply: { energy: -10, san: 6 } }
      ]
    },
    {
      id: 'ev_road_highway_maze', phase: 'deep', genre: 'road', weight: 9, unique: true,
      title: '废弃高速上的连环车祸迷阵',
      text: '数十辆被大雪半埋的车辆横七竖八堵死高架桥，中间停着一辆车门半开的冷链面包车和一辆军绿色越野。',
      choices: [
        { label: '冒雪翻检军绿越野拿工具与燃料', desc: '收获硬核物资，体温略降。', apply: { items: ['bolt_cutter', 'diesel_can', 'flare'], bodyTemp: -6 } },
        { label: '钻进冷链车顺走未冻坏的罐头', desc: '补充食物与线索。', apply: { items: ['pork_can', 'veg_pack', 'clue_fragment'], bodyTemp: -4 } }
      ]
    },
    {
      id: 'ev_road_science_convoy', phase: 'deep', genre: 'road', weight: 8, unique: true,
      title: '抛锚在冰原上的科研车队',
      text: '三名穿橘色科考服的研究员围着冻死的履带车发抖，手里死死抱着一个贴满密封封条的银色黑匣子。',
      choices: [
        { label: '慷慨送出柴油换取核心黑匣子', desc: '大幅推进寒潮真相破译！', req: { item: 'diesel_can' }, apply: { removeItem: 'diesel_can', items: ['black_box', 'clue_fragment'], faction: { shield: 15 }, san: 14 } },
        { label: '给几块饼干抄走他们的气象日志', desc: '低成本获取线索。', req: { item: 'biscuit' }, apply: { removeItem: 'biscuit', items: ['clue_fragment'], san: 6 } },
        { label: '没带多余柴油，帮对方清了段积雪换点情报', apply: { san: 4, items: ['clue_fragment'] } }
    ]
    },
    {
      id: 'ev_road_avalanche', phase: 'extreme', genre: 'road', weight: 8, unique: true,
      title: '雪崩封路车内熬过 72 小时',
      text: '白墙般的雪崩轰然截断山道，车厢瞬间陷入幽暗寂静。你必须在有限电量下撑过三天等待风雪消停。',
      choices: [
        { label: '啃暖气热可可看下载好的老电影', desc: '外面地狱里面天堂，SAN 满格！', req: { item: 'cocoa' }, apply: { removeItem: 'cocoa', san: 24, hygge: 26, energy: -14 } },
        { label: '关灯省电缩进羽绒睡袋硬熬', desc: '消耗较少电量，略降体温。', apply: { bodyTemp: -8, energy: -6, san: -6 } }
      ]
    },

    // ================= 科幻灾变 / 气象阴谋 =================
    {
      id: 'ev_sci_station_log', phase: 'mid', genre: 'scifi', weight: 10, unique: true,
      title: '气象站里被篡改的原始日志',
      text: '你在旧终端的回收站翻到一份未删净的表格：寒潮前十四天，高层服务器就已经把城市预警阈值悄然调高了三十度。',
      choices: [
        { label: '拷贝进 U 盘留作真相铁证', desc: '破译进度大幅推进，获得碎片。', apply: { items: ['clue_fragment', 'clue_fragment'], faction: { shield: 10 }, san: 6 } },
        { label: '连线匿名广播把数据散播出去', desc: '全城势力震动，零度教与阵营洗牌。', apply: { faction: { wolf: -10, shield: 12, hearth: 10 }, strange: 6, san: 10 } }
      ]
    },
    {
      id: 'ev_sci_silver_team', phase: 'deep', genre: 'scifi', weight: 9, unique: true,
      title: '穿隔热银服的神秘清理队',
      text: '暴风雪里走过一列五人小队，穿着不沾雪花的镜面银色防护服，手持发射幽蓝光束的仪器静默扫过每一扇发光窗户。',
      choices: [
        { label: '立刻拉闸断电全屋进入死寂模式', desc: '成功躲过扫描，顺便记下行动频率。', apply: { energy: -8, roomTemp: -8, items: ['clue_fragment'], san: 6 } },
        { label: '用无线电反扫试图截获他们的暗号', desc: '高危收获！拿到神秘信物与线索。', apply: { items: ['warm_tube', 'clue_fragment'], heat: 16, san: -8, strange: 12 } }
      ]
    },
    {
      id: 'ev_sci_orbit_call', phase: 'extreme', genre: 'scifi', weight: 9, unique: true,
      title: '来自轨道空间站的最后通牒',
      text: '军用频段突然刺响：“地面幸存节点注意，天幕冷却循环已失控。若在七日内未能收集完整密钥并重启发射塔，地表将永久封冻。”',
      choices: [
        { label: '回复信号索取密钥方位与补偿物资', desc: '明确真相线终点，得到关键碎片！', apply: { items: ['clue_fragment', 'battery'], faction: { shield: 20 }, san: 12 } },
        { label: '切断电源骂一句关我屁事老子只管舒坦', desc: '坚定享受派路线，SAN 与幸福感拉满。', apply: { san: 20, hygge: 22 } }
      ]
    },
    {
      id: 'ev_sci_metal_wreck', phase: 'deep', genre: 'scifi', weight: 8, unique: true,
      title: '冰层里挖出违背年代的精密残骸',
      text: '冻土裂开的河床下露出一角哑光黑合金板，表面刻着绝对不属于当前文明的微米级散热阵列。',
      choices: [
        { label: '强拆下来当作终极散热/聚能组件', desc: '收获异象核心，体载微升。', apply: { items: ['anomaly_core', 'steel_plate'], bodyLoad: 12, strange: 12 } },
        { label: '拍照记录后用厚雪重新掩埋', desc: '安全拿到两条线索碎片。', apply: { items: ['clue_fragment'], san: 8 } }
      ]
    },

    // ================= 宿敌 / 拍卖 / 宠物 / 攻防 =================
    {
      id: 'ev_rival_mirror_fox', phase: 'mid', genre: 'rival', weight: 8, unique: true,
      title: '黑市宿敌“白狐”隔街试探',
      text: '一名裹着白狐裘的年轻女人站在路灯阴影里冲你微微举起一杯冒热气的咖啡：“你我都是醒着的人，要不要做笔不会亏本的买卖？”',
      choices: [
        { label: '互换多余线索并套取地下拍卖会暗号', desc: '解锁更多拍卖机会与碎片。', apply: { items: ['clue_fragment', 'hot_milktea'], san: 12, faction: { hearth: 8 } } },
        { label: '亮出硬实力逼她留下过路费', desc: '震慑对手收获硬通货。', apply: { cash: 12000, items: ['cigarette'], san: 10, neighborHate: 6 } }
      ]
    },
    {
      id: 'ev_rival_rebirth_check', phase: 'deep', genre: 'rival', weight: 8, unique: true,
      title: '疑似重生同行的暗语对质',
      text: '废墟加油站墙上写着一行只有极少数人懂的末世暗语。阴影里走出个青年，开口就报出了下一波超级磁暴的精确日期。',
      choices: [
        { label: '背对背公平交换稀缺药物与情报', desc: '双赢收获抗生素与碎片。', apply: { items: ['antibiotic', 'clue_fragment'], san: 12 } },
        { label: '故意报一个错一天的时间套出对方虚实', desc: '拆穿冒牌货反收一批柴油！', apply: { items: ['diesel_can', 'pork_can'], san: 18 } }
      ]
    },
    {
      id: 'ev_pet_adopt', phase: 'early', genre: 'pet', weight: 10, unique: true,
      title: '寒夜通风口旁的瘦弱小毛球',
      text: '大雪刚停，你在门廊角落听见微弱呜咽，一只冻得缩成团的流浪小猫/小狗正蹭着门缝逸出的丝丝暖意。',
      choices: [
        { label: '抱进屋吹干喂热肉汤正式收养', desc: '解锁宠物陪伴，持续回 SAN 与夜警预警！', apply: { adoptPet: true, san: 18, hygge: 20, items: ['clue_fragment'] } },
        { label: '隔门塞一块饼干让它自行离开', desc: '保留物资零负担。', apply: { san: 4 } }
      ]
    },
    {
      id: 'ev_pet_crystal', phase: 'deep', genre: 'pet', weight: 8, unique: true,
      title: '宠物吞食异象微晶后的二次进化',
      text: '你收养的小家伙突然竖起耳朵发出低鸣，瞳孔闪过淡淡琥珀色微光，竟精准指出了门外三十米外藏在雪堆里的暗桩！',
      choices: [
        { label: '喂它一份肉罐头稳固觉醒状态', desc: '宠物警戒与 SAN 回复大幅强化！', req: { item: 'pork_can' }, apply: { removeItem: 'pork_can', petEvolve: true, san: 20, hygge: 22, neighborHate: -10 } },
        { label: '温柔安抚记录异常波动', desc: '获知内鬼线索。', apply: { moleClue: 1, san: 10 } }
      ]
    },
    {
      id: 'ev_siege_smoke', phase: 'deep', genre: 'neighbor', weight: 9,
      title: '恶邻企图用湿柴浓烟倒灌通风口',
      text: '楼道监控闪红！几个蒙面家伙抱着湿棉被和硫磺柴正往你的新风进气口里硬塞浓烟，想逼你开窗呛出来。',
      choices: [
        { label: '切换内循环+反吹辣椒冰雾！', desc: '浓烟全灌回楼道，敌方哭爹喊娘溃逃。', apply: { energy: -10, co: -15, neighborHate: -18, san: 18, hygge: 16 } },
        { label: '默默开启防毒密封硬扛过去', desc: '安全但 CO 小幅升高。', apply: { co: 12, doorArmor: -6, san: -4 } }
      ]
    },
    {
      id: 'ev_siege_ram', phase: 'extreme', genre: 'neighbor', weight: 8,
      title: '黑帮抬来改装攻城撞木硬砸大门',
      text: '整层楼板都在震颤！五名壮汉扛着焊了钢角的撞木嘶吼着冲锋，防爆门上的警告灯疯狂闪烁。',
      choices: [
        { label: '触发门外油面+高压电门把连环陷阱！', desc: '电翻领头壮汉，白捡一地战利品。', apply: { energy: -16, doorArmor: -8, items: ['steel_plate', 'suture_kit', 'diesel_can'], san: 22, neighborHate: -25 } },
        { label: '引爆烟雾弹隔门冷箭/强音驱离', desc: '稳妥击退，略耗物资。', req: { item: 'smoke_bomb' }, apply: { removeItem: 'smoke_bomb', doorArmor: -4, san: 14, neighborHate: -15 } },
        { label: '全靠门体厚度硬扛消耗对方体力', desc: '门甲耐久受损，但保住人命。', apply: { doorArmor: -20, san: -8 } }
      ]
    },
    {
      id: 'ev_mid_awaken_crisis', phase: 'mid', genre: 'hardcore', weight: 9,
      title: '绝境高压下的脑域骤然沸腾',
      text: '持续低温与高强度算计把你的神经压到了极限，耳边骤然响起清脆的冰裂声，某种隐藏在血脉深处的反应正在苏醒。',
      choices: [
        { label: '顺应直觉引导这股寒流成形', desc: '触发途中因果觉醒！体载上升。', apply: { bodyLoad: 12, san: 6, awakenRandom: true } },
        { label: '用热可可强行镇静压制冲动', desc: '守住纯净人类底线，回大量理智。', apply: { san: 14, hygge: 10, mutation: -6 } }
      ]
    },
    {
      id: 'ev_auction_invite', phase: 'deep', genre: 'rival', weight: 9, unique: true,
      title: '地下防空洞蒙面拍卖会密函',
      text: '门缝里塞进一张带着火漆印的黑色纸片：今晚凌晨在废弃防空洞三号厅举行无声拍卖，只收黄金现金、肉罐头或香烟。',
      choices: [
        { label: '记下暗号，随时在“门外与业主群”前往拍卖', desc: '立即解锁地下黑市拍卖权限！', apply: { unlockAuction: true, san: 10, hygge: 6 } },
        { label: '谨慎起见先把信烧了暖手', desc: '绝不涉险，心态极稳。', apply: { san: 6 } }
      ]
    },
    {
      id: 'ev_mole_clue_found', phase: 'mid', genre: 'neighbor', weight: 9,
      title: '门廊传感器抓拍到可疑内鬼纸条',
      text: '你从门底暗格摸到一张揉皱的便签，上面用暗号写着你的作息时间与发电排烟规律，楼里绝对藏着吃里扒外的眼睛！',
      choices: [
        { label: '比对笔迹与监控，积累内鬼铁证', desc: '内鬼线索 +1，距离反向钓出黑手更近。', apply: { moleClue: 1, san: 8, items: ['clue_fragment'] } },
        { label: '故意贴一张假作息表反钓上钩', desc: '内鬼线索 +1 并降低敌意。', apply: { moleClue: 1, neighborHate: -10, san: 12 } }
      ]
    }
  ,
    {
      id: 'ev_vent_swarm',
      title: '排气口异响 · 寒潮异虫试探',
      phase: ['early', 'mid', 'deep'],
      unique: true,
      text: '深夜寂静中，客厅暖炉排气口深处突然传来密集的甲壳摩擦声！极寒地底渗出的耐寒异虫正沿着暖气管逆流试探。',
      choices: [
        {
          label: '检查排气口防护并封堵',
          desc: '排气口防护达 T2 以上可直接阻断并安心回血，否则将损失部分体力与理智。',
          apply: (s) => {
            const vl = (s.bunker && s.bunker.vent) || 0;
            if (vl >= 2) {
              s.san = Math.min(100, (s.san || 60) + 14);
              s.hygge = Math.min(100, (s.hygge || 40) + 12);
              return vl >= 3
                ? '高压电弧灭虫闸瞬间闪烁蓝白电光，钻近管口的异虫全数炭化！安全感拉满（理智 +14，惬意 +12）。'
                : '单向止回阀死死卡住管口，虫群刮挠一阵后退去（理智 +14，惬意 +12）。';
            }
            s.hp = Math.max(1, (s.hp || 80) - 10);
            s.san = Math.max(0, (s.san || 60) - 12);
            return '排气口防护不足，你用金属板与胶带拼命堵住风口，手背被划伤且惊魂未定（HP -10，理智 -12）。建议尽快升级排气口！';
          }
        },
        {
          label: '开强火炉熏退虫群（耗 1 燃料）',
          desc: '消耗燃料强行升温驱虫，略微提高室内温度。',
          apply: (s) => {
            if ((s.fuel || 0) >= 1) {
              s.fuel -= 1;
              s.roomTemp = (s.roomTemp || 14) + 2;
              s.san = Math.min(100, (s.san || 60) + 4);
              return '滚烫煤烟倒冲排风管，甲壳声迅速撤退，屋内也更暖了（燃料 -1，室温 +2℃）。';
            }
            s.san = Math.max(0, (s.san || 60) - 8);
            return '没有足够燃料强烧熏虫，只能熬夜守着风口（理智 -8）。';
          }
        }
      ]
    },
];

  // 5 阶段业主群经典聊天弹幕/剧场
  const GROUP_CHAT = {
    early: [
      { who: '302-王姐', msg: '物业怎么回事？暖气怎么突然不热了，我娃刚洗完澡啊！' },
      { who: '1104-林总', msg: '慌什么，不就是降温嘛，明天肯定恢复，别制造恐慌。' },
      { who: '501-赵哥', msg: '谁家有多余电热毯？我出五百块收一张！' },
      { who: '匿名业主', msg: '超市矿泉水都被抢光了，大家赶紧接水啊！' }
    ],
    mid: [
      { who: '302-王姐', msg: '@全体成员 我提议家里囤得多的主动捐出来，大家共渡难关！' },
      { who: '802-强哥', msg: '楼上有人窗户一点霜都没结，晚上还闻见炖肉味呢！' },
      { who: '1104-林总', msg: '我出两万块买一盒午餐肉，有人卖吗？' },
      { who: '匿名业主', msg: '刚才听见楼道有人撬电表箱，大家锁死门！' }
    ],
    deep: [
      { who: '501-赵哥', msg: '零下五十度了，燃气全冻死了，我把木椅子劈了烧火了...' },
      { who: '302-王姐', msg: '谁能借我半瓶水，我把传家金镯子押给你们行不行！' },
      { who: '匿名业主', msg: '别出门！昨晚西头走廊传来有人哭着喊我名字的声音！' },
      { who: '802-强哥', msg: '兄弟们别忍了，今晚一起想办法把那扇铁门弄开！' }
    ],
    extreme: [
      { who: '匿名业主', msg: '天上有紫色的光带...好冷，连手机电池一秒就掉一半。' },
      { who: '1104-林总', msg: '钞票真的没用了，烧起来还有毒味，谁有抗生素啊...' },
      { who: '501-赵哥', msg: '救命，我家排烟口被雪堵死了，头好晕...' }
    ]
  };

  HC3.EVENTS = EVENTS;
  HC3.GROUP_CHAT = GROUP_CHAT;
})(window);
