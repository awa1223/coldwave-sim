// 《寒潮末日模拟器 v3.0》开局觉醒 + 途中因果觉醒 + 五轴分支进化 + 畸变代价
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // 4 种开局来源
  const ORIGINS = [
    { id: 'rebirth', name: '重生记忆回溯', weight: 35, scoreMult: 1.0, cashBonus: 18000, desc: '前世惨死于白眼狼之手，睁眼回到 Day -7，自带危机直觉与 2 处预警。', downside: '前 3 天易做噩梦扣少量理智。' },
    { id: 'heirloom', name: '祖传奇物提前激活', weight: 30, scoreMult: 1.0, cashBonus: 8000, desc: '随身旧怀表/玉扳指骤然发烫，极难被官方检测。', downside: '高阶觉醒需要定期喂养高价值物。' },
    { id: 'brain_mut', name: '突发性脑域异变', weight: 25, scoreMult: 1.0, cashBonus: 5000, desc: '极寒前兆地磁暴撕开脑域阈值，异能基础倍率 ×1.25。', downside: '热量消耗 +20%，易流鼻血引起注意。' },
    { id: 'mortal', name: '纯凡人硬核命格', weight: 8, scoreMult: 2.5, cashBonus: 0, desc: '无超自然外挂，纯靠现实算账与钢铁堡垒硬扛极寒！', downside: '无初始异能，但解锁黑金成就与 2.5x 分数倍率。' },
    { id: 'heavenly', name: '天胡双觉醒开局', weight: 2, scoreMult: 0.4, cashBonus: 60000, desc: '极低概率天命开局，直接自带筹备神技 + 巨额启动资金。', downside: '爽局专属，结算积分倍率锁定 0.4x。' }
  ];

  // 8 大开局专属异能（专为 Day -7 至 Day 0 筹备期爽感设计）
  const START_ABILITIES = {
    stasis_space: {
      id: 'stasis_space', name: '静滞裂隙 · 无尽静止空间', kind: 'start', load: 20, tierName: ['游离者', '囤仓神域', '微缩方舟'],
      desc: '物品收进去时间静止，热火锅放 50 天掏出来还冒白气；额外送 2×2 恒温安全保险箱！',
      prepBonus: '购买大宗热食与物资不再受物流拖延，全额保鲜。',
      branches: [
        { id: 'hoard', name: '囤货神域', axis: 'forge', desc: '空间与安全屋直连，永不腐败，主包额外扩 +2 行。' },
        { id: 'void_eat', name: '虚空吞噬', axis: 'blood', desc: '搜打撤遇敌可将杂物喷射破甲，战斗胜率 +25%。' },
        { id: 'blink', name: '空间折跃', axis: 'omen', desc: '无视锁门与负重惩罚，外勤一键脱离概率 +35%。' }
      ]
    },
    batch_store: {
      id: 'batch_store', name: '万物归宗 · 批量收纳场', kind: 'start', load: 20, tierName: ['收纳者', '扫街王', '折叠领主'],
      desc: '一键批量扫货搬空整排货架，购物与搬运效率翻倍，筹备期热度增长 -35%。',
      prepBonus: '零售与大宗定制单自动享受 8.5 折隐秘提货。',
      branches: [
        { id: 'hoard', name: '折叠巨仓', axis: 'forge', desc: '所有物品负重减半。' },
        { id: 'void_eat', name: '重压坠落', axis: 'blood', desc: '遇到强敌直接卸下重物压垮对方。' },
        { id: 'blink', name: '无痕扫楼', axis: 'omen', desc: '搜打撤开箱噪声减半。' }
      ]
    },
    finance_eye: {
      id: 'finance_eye', name: '先知金融眼 · 因果K线', kind: 'start', load: 15, tierName: ['短线客', '现金霸主', '市场幽灵'],
      desc: '看穿未来 72 小时涨跌曲线，筹备期每日可进行高胜率套现滚雪球，末日后转为黑市估价眼。',
      prepBonus: '开局套现额外 +40% 收益。',
      branches: [
        { id: 'hoard', name: '硬通货锚点', axis: 'mind', desc: '黑市交易与典当溢价 +35%。' },
        { id: 'void_eat', name: '风险对冲', axis: 'blood', desc: '遭遇战可花少量物资直接买命脱战。' },
        { id: 'blink', name: '黑天鹅雷达', axis: 'omen', desc: '广播假情报自动红字标出。' }
      ]
    },
    pawn_system: {
      id: 'pawn_system', name: '寒潮典当行 · 黑市积分系统', kind: 'start', load: 20, tierName: ['当铺客', '氪金大佬', '跨维商主'],
      desc: '法币归零后依然坚挺！随时把金银/大金/多余物资当成积分，反向兑换急诊柴油、抗生素与军用装备。',
      prepBonus: '初始自带 600 寒潮积分。',
      branches: [
        { id: 'hoard', name: '死当免息', axis: 'mind', desc: '物资回收积分 +40%。' },
        { id: 'void_eat', name: '急诊空投', axis: 'blood', desc: '外勤濒危时可直接用积分买烟雾与药。' },
        { id: 'blink', name: '跨界盲盒', axis: 'devour', desc: '每日可刷出稀有蓝图与畸变髓核。' }
      ]
    },
    blueprint_mind: {
      id: 'blueprint_mind', name: '工业图纸直觉 · 逆向蓝图', kind: 'start', load: 18, tierName: ['改装手', '总工程师', '赛博神匠'],
      desc: '所有安全屋升级与工作台制造材料损耗归零，升级造价降低 25%，拆解微波炉电路板爆率翻倍。',
      prepBonus: '无视施工队排期溢价。',
      branches: [
        { id: 'hoard', name: '无人穹顶', axis: 'forge', desc: '每日自动回复电力 +6 并小幅修门。' },
        { id: 'void_eat', name: '泰坦义体', axis: 'devour', desc: '免疫浅度冻伤，战斗伤害 +30%。' },
        { id: 'blink', name: '电子幽灵', axis: 'omen', desc: '无声破解电子门锁，无视监控盲区。' }
      ]
    },
    instant_anchor: {
      id: 'instant_anchor', name: '物质锚定 · 瞬间加固', kind: 'start', load: 18, tierName: ['加固者', '铁壁守望', '绝对堡垒'],
      desc: '手按门窗墙壁一秒完成防爆强化，安全屋基础气密与防破门额外 +35%，外观保持破烂不引眼红。',
      prepBonus: '门禁/墙体升级立刻少掉 15 热度。',
      branches: [
        { id: 'hoard', name: '绝热结晶', axis: 'forge', desc: '室内热流失再减 30%。' },
        { id: 'void_eat', name: '反震装甲', axis: 'blood', desc: '暴徒砸门直接反震受伤溃退。' },
        { id: 'blink', name: '瞬锚护盾', axis: 'omen', desc: '外勤遭遇首击伤害减半。' }
      ]
    },
    climate_prophet: {
      id: 'climate_prophet', name: '极寒倒计时 · 精准气候先知', kind: 'start', load: 15, tierName: ['观星人', '气象先知', '终局舵手'],
      desc: '精准看清未来 3 天降温曲线与极寒窗口，降低暴雪失温惩罚并提升所有情报可信度。',
      prepBonus: '开局直接知晓 1 条寒潮真相排雷线索。',
      branches: [
        { id: 'hoard', name: '避风窗口', axis: 'mind', desc: '搜打撤露天掉温 -30%。' },
        { id: 'void_eat', name: '天灾借势', axis: 'omen', desc: '暴风雪天行动噪声音量归零。' },
        { id: 'blink', name: '真相破译', axis: 'devour', desc: '真相线索获取进度 +40%。' }
      ]
    },
    holo_eye: {
      id: 'holo_eye', name: '全息命运瞳 · 隐藏事件透视', kind: 'start', load: 16, tierName: ['明眼人', '鉴宝师', '真理之瞳'],
      desc: '看穿陌生人恶意与暗格大金，业主群套情报与废墟开箱爆率大幅提升，自动标识假陷阱。',
      prepBonus: '筹备期零售与防卫陷阱购买自动避坑省钱 10%。',
      branches: [
        { id: 'hoard', name: '鉴宝神瞳', axis: 'mind', desc: '废墟大金刷新率 +35%。' },
        { id: 'void_eat', name: '弱点锁定', axis: 'blood', desc: '战术强攻伤害 +40%。' },
        { id: 'blink', name: '因果鉴渣', axis: 'omen', desc: '自动揭穿内奸与假求救情报。' }
      ]
    }
  };

  // 12 个途中因果觉醒异能（你受了什么苦，就长出什么疤！）
  const MID_ABILITIES = {
    snow_veil: { id: 'snow_veil', name: '雪雾隐匿', phase: 'early', trigger: '白毛风逃亡或低体温潜行', load: 24, desc: '风雪与白汽中存在感抹平，搜打撤潜行脱战率 +35%，噪声涨幅 -40%。', flaw: '在闷热封闭屋里略微压抑。' },
    echo_ear: { id: 'echo_ear', name: '听频窃影', phase: 'early', trigger: '停电黑暗独处听声', load: 24, desc: '隔墙声呐预判门外敲门与伏击，自动抓出内奸线索。', flaw: '惧怕高分贝巨响，容易失眠。' },
    ash_stomach: { id: 'ash_stomach', name: '灰烬胃袋', phase: 'early', trigger: '断粮饿到极点硬扛', load: 22, desc: '强酸反应炉，低质干粮不再触发嚼蜡掉 SAN，饱腹效率 +35%。', flaw: '味觉轻微异变。' },
    frost_armor: { id: 'frost_armor', name: '霜蚀骨甲', phase: 'deep', trigger: '破门重创濒死反杀', load: 30, desc: '体表凝结黑冰骨甲，近战强攻大幅减伤并反震冻碎敌方武器。', flaw: '过热环境略微降低舒适度。' },
    flesh_rebuild: { id: 'flesh_rebuild', name: '血肉重构', phase: 'deep', trigger: '高热感染无药硬扛', load: 32, desc: '耗食物瞬间修复断骨重伤，每日自然回血 +6。', flaw: '基础饥饿消耗微幅上升。' },
    berserk_over: { id: 'berserk_over', name: '狂暴过载', phase: 'deep', trigger: '遭背叛或强敌围攻', load: 30, desc: '扯断大脑安全阀，300% 爆发力碾压暴徒与兽王。', flaw: '使用后短暂疲惫掉体力。' },
    mirror_twin: { id: 'mirror_twin', name: '镜面替身', phase: 'deep', trigger: '高热或独处凝视霜窗', load: 28, desc: '从反光面剥离冷雾替身换位骗杀，翻车昏迷保住额外 2 格物资。', flaw: '理智波动略微放大。' },
    heat_siphon: { id: 'heat_siphon', name: '热能虹吸', phase: 'extreme', trigger: '零下极寒失温濒死', load: 34, desc: '强行抽干周围热源与敌人血液温度，自身掉温速度减半。', flaw: '需要控制安全屋余热，略微增加燃料耗损。' },
    time_gap: { id: 'time_gap', name: '时间夹缝', phase: 'extreme', trigger: '失温边缘濒临昏迷', load: 35, desc: '主观时间拉开 3 秒，躲避必杀一击与塌方陷阱，强撤等待减少 1 回合。', flaw: '每次强行发动扣少量生命与精神。' },
    dream_web: { id: 'dream_web', name: '梦境织网', phase: 'extreme', trigger: '长期幽闭产生幻听', load: 30, desc: '投射噩梦击溃敌方理智，暴徒围攻直接陷入内讧逃跑。', flaw: '做噩梦时 SAN 波动变大。' },
    aurora_pulse: { id: 'aurora_pulse', name: '极光共鸣', phase: 'night', trigger: '极光暴雪夜直视天空', load: 36, desc: '牵引高空电磁脉冲，一键瘫痪敌方装备与高科技封锁线。', flaw: '偶发导致家用小电器闪烁。' },
    cold_decree: { id: 'cold_decree', name: '寒潮律令', phase: 'night', trigger: '极端严寒拒绝屈服', load: 38, desc: '宣布自己就是冬天！领域内敌人瞬间冻僵，绝境清场团灭级杀招。', flaw: '自身体温基准永久偏低。' }
  };

  // 共振组合（开局 + 途中 1+1>10）
  const SYNERGIES = [
    { a: 'stasis_space', b: 'heat_siphon', name: '恒温死库', desc: '把外界吸来的热量锁进静止空间，随时甩出热浪反杀，负荷 -15%！' },
    { a: 'stasis_space', b: 'mirror_twin', name: '虚空镜像', desc: '翻车时连主包也额外保住一半物资，负荷 -12%！' },
    { a: 'holo_eye', b: 'echo_ear', name: '全频预判', desc: '隔墙提前 3 秒听到子弹击发，外勤遇伏率暴跌，负荷 -15%！' },
    { a: 'blueprint_mind', b: 'frost_armor', name: '玄铁冻骸', desc: '用工业装甲加固冰骨甲，攻防一体，负荷 -15%！' },
    { a: 'climate_prophet', b: 'cold_decree', name: '永夜天罚', desc: '极寒就是你的绝对主场，领域内暴击翻倍，负荷 -18%！' },
    { a: 'pawn_system', b: 'dream_web', name: '无形庄家', desc: '操纵全楼情绪拉高黑市溢价，低买高卖收益翻倍！' }
  ];

  // 双刃剑畸变词条（豪赌升阶抽取）
  const MUTATION_FLAWS = [
    { id: 'ice_blood', name: '冰血冷心', desc: '免疫浅度冻伤与恐惧崩溃；但情感类回 SAN 效果 -15%。' },
    { id: 'hunger_echo', name: '饥饿回响', desc: '战斗与搜刮收益 +20%；但每日饱腹消耗额外 +6。' },
    { id: 'aurora_whisper', name: '极光耳语', desc: '每日自动获得少量天气/真相线索；但偶发噩梦掉 4 SAN。' },
    { id: 'shadow_gaze', name: '黑影凝视', desc: '废墟高价值大金爆率 +25%；但噪声警觉涨幅略增 +15%。' }
  ];

  // 5 轴名称
  const AXES = {
    blood: { name: '燃血轴', desc: '濒危/低理智强行施法压榨' },
    devour: { name: '饕餮轴', desc: '吞噬微光畸变髓核/异常样本' },
    forge: { name: '工造轴', desc: '与安全屋高阶基建共振' },
    mind: { name: '心相轴', desc: '极致享受回 SAN / 守诺 / 断情' },
    omen: { name: '天兆轴', desc: '极寒暴雪/永夜极光外景突破' }
  };

  HC3.ORIGINS = ORIGINS;
  HC3.START_ABILITIES = START_ABILITIES;
  HC3.MID_ABILITIES = MID_ABILITIES;
  HC3.SYNERGIES = SYNERGIES;
  HC3.MUTATION_FLAWS = MUTATION_FLAWS;
  HC3.AXES = AXES;
})(typeof window !== 'undefined' ? window : globalThis);
