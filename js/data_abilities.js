// 《寒潮末日模拟器 v32.51》统一双池异能表（功能类 5 + 战斗类 6：攻击 3 / 防御 3）+ 4 阶成神进化
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  // 5 种开局来源（取消开局必送异能，普通人与概率初醒并存）
  const ORIGINS = [
    { id: 'rebirth', name: '重生记忆', weight: 35, scoreMult: 1.0, cashBonus: 5000, awakenChance: 0.55, desc: '前世死于白眼狼之手，带着危机直觉回到寒潮前。有概率在开局觉醒异能。', downside: '初期易做噩梦扣少量理智。' },
    { id: 'heirloom', name: '家传旧物', weight: 30, scoreMult: 1.0, cashBonus: 2500, awakenChance: 0.65, desc: '随身旧怀表或玉扳指骤然发烫，极难被检测。较高概率在开局初醒。', downside: '高阶突破需要喂养高价值物资或结晶。' },
    { id: 'brain_mut', name: '突发异变', weight: 25, scoreMult: 1.0, cashBonus: 1500, awakenChance: 0.72, desc: '极寒前兆地磁暴撕开脑域阈值，修炼效率更快。高概率在开局初醒。', downside: '热量消耗略增，易引起注意。' },
    { id: 'mortal', name: '普通人（无异能）', weight: 8, scoreMult: 2.5, cashBonus: 0, awakenChance: 0.0, desc: '开局无超自然外挂，纯靠现实算账与堡垒硬扛！中后期仍享有 100% 保底觉醒机会，也可冲凡人奇迹结局。', downside: '开局零异能，但结算倍率 2.5x。' },
    { id: 'heavenly', name: '幸运双觉醒', weight: 2, scoreMult: 0.4, cashBonus: 18000, awakenChance: 1.0, desc: '极低概率天命开局，直接带满 2 个异能与巨额启动资金。', downside: '爽局专属，结算积分倍率锁定 0.4x。' }
  ];

  // 统一 11 条核心异能（不再区分开局池/途中池，按「功能类 / 战斗类」划分）
  const ABILITIES = {
    // ===== 功能类（5 条） =====
    stasis_space: {
      id: 'stasis_space', name: '时停空间', category: 'func', role: 'func', kind: 'func', load: 18,
      godTitle: '时间之神',
      tierName: ['小静库', '局部静止', '时空断层', '时间之神'],
      desc: '空间不大（标准 6×5 随身静库），但物品放进去时间静止，热食放 50 天掏出来还冒白气，永不腐败、不怕冻坏。',
      prepBonus: '所有易腐与怕冻物资全额保鲜。',
      skills: [
        { lv: 1, name: '小静库', desc: '背包时间静止，怕冻物资免疫冻伤与腐败。' },
        { lv: 2, name: '局部静止', desc: '减缓自身失温与流血恶化，外勤电池消耗降低。' },
        { lv: 3, name: '时空断层', desc: '外勤遇敌可强行冻结行动并大幅提高撤离成功率。' },
        { lv: 4, name: '时间之神', desc: '拨慢寒潮末日时钟，在永冬中锁住永恒黄金一瞬。' }
      ],
      branches: [
        { id: 'hoard', name: '永恒保鲜', axis: 'forge', desc: '静库保鲜强化，药品与食物效果小幅提升。' },
        { id: 'blink', name: '时空撤离', axis: 'omen', desc: '外勤撤离成功率大幅提高，并减少负重拖累。' }
      ]
    },
    batch_store: {
      id: 'batch_store', name: '无限空间', category: 'func', role: 'func', kind: 'func', load: 20,
      godTitle: '空间之神',
      tierName: ['大储仓', '空间折叠', '空间切割', '空间之神'],
      desc: '空间超大（主包直接额外扩 +3 行至 6×8），所有物品负重减半，扫货批量搬空整排货架！注意内部时间照常流逝。',
      prepBonus: '零售与大宗定制单自动享受 8.5 折隐秘提货。',
      skills: [
        { lv: 1, name: '大储仓', desc: '主包扩容 +3 行，全部物品负重减半，购物 8.5 折。' },
        { lv: 2, name: '空间折叠', desc: '仓库与随身空间协同加速，外出探索可带回更多物资。' },
        { lv: 3, name: '空间切割', desc: '战斗中放逐杂物或强敌，危急时刻强行挪移脱战。' },
        { lv: 4, name: '空间之神', desc: '自成体内世界，把整座安全屋与小队收进方舟神国。' }
      ],
      branches: [
        { id: 'hoard', name: '折叠巨仓', axis: 'forge', desc: '进一步稳固大容积与低负重搬运效率。' },
        { id: 'blink', name: '裂隙挪移', axis: 'omen', desc: '外勤开箱噪声降低，遇到死局可尝试强行脱身。' }
      ]
    },
    finance_eye: {
      id: 'finance_eye', name: '预知系', category: 'func', role: 'func', kind: 'func', load: 16,
      godTitle: '全知之神',
      tierName: ['风险预感', '因果先见', '命运推演', '全知之神'],
      desc: '合并行情预感与先知洞察：每日在手机「极寒证券」提供 1 次风险洞察，并提前看清降温曲线、假陷阱与内奸线索。',
      prepBonus: '开局赠送基础股票持仓，并提升情报可信度与避坑省钱 10%。',
      skills: [
        { lv: 1, name: '风险预感', desc: '解锁股市风险洞察，提前感知降温与假利好。' },
        { lv: 2, name: '因果先见', desc: '提前看穿突发危机与内奸伪装，废墟大金爆率提升。' },
        { lv: 3, name: '命运推演', desc: '外勤与关键抉择前大幅降低遇伏与踩雷概率。' },
        { lv: 4, name: '全知之神', desc: '世界化为透明棋盘，万物走势尽在掌握之中。' }
      ],
      branches: [
        { id: 'hoard', name: '趋势推演', axis: 'mind', desc: '股市洞察偏向涨跌趋势，外勤大金刷新率提升。' },
        { id: 'blink', name: '避祸预警', axis: 'omen', desc: '股市洞察偏向停牌与风险，自动识别内奸与陷阱。' }
      ]
    },
    pawn_system: {
      id: 'pawn_system', name: '物资回收', category: 'func', role: 'func', kind: 'func', load: 18,
      godTitle: '交易之神',
      tierName: ['废品变现', '等价交换', '概念典当', '交易之神'],
      desc: '法币贬值后依然坚挺！可在背包里随时把多余物资一键回收成寒潮积分，反向兑换急诊柴油、药品与稀缺装备。',
      prepBonus: '初始自带 600 寒潮积分。',
      skills: [
        { lv: 1, name: '废品变现', desc: '背包内支持一键回收物资为积分，反兑基础补给。' },
        { lv: 2, name: '等价交换', desc: '回收折算率提升，可兑换稀有材料与能源。' },
        { lv: 3, name: '概念典当', desc: '外勤濒危时可直接耗费积分强换急救与脱身道具。' },
        { lv: 4, name: '交易之神', desc: '执掌废土法则市场，万物皆可标价重铸。' }
      ],
      branches: [
        { id: 'hoard', name: '回收加价', axis: 'mind', desc: '背包物资回收积分额外 +40%。' },
        { id: 'void_eat', name: '应急直兑', axis: 'blood', desc: '外勤危急时可随时兑换烟雾与医疗品。' }
      ]
    },
    blueprint_mind: {
      id: 'blueprint_mind', name: '工程强化', category: 'func', role: 'func', kind: 'func', load: 18,
      godTitle: '工匠之神',
      tierName: ['巧手加固', '机械共鸣', '移动堡垒', '工匠之神'],
      desc: '合并工程改装直觉与快速加固：安全屋升级造价降低 25%、材料损耗大幅下降，门窗防爆与基础保温显著增强。',
      prepBonus: '门禁与墙体施工更隐蔽，少掉热度。',
      skills: [
        { lv: 1, name: '巧手加固', desc: '升级造价 -25%，安全屋防破门与保温强化。' },
        { lv: 2, name: '机械共鸣', desc: '每日自动微幅回电修门，拆解电路板爆率提升。' },
        { lv: 3, name: '移动堡垒', desc: '室内热流失大幅下降，暴徒砸门反震受伤。' },
        { lv: 4, name: '工匠之神', desc: '一念铸就钢铁方舟城，硬扛永夜重启工业文明。' }
      ],
      branches: [
        { id: 'hoard', name: '自动维护', axis: 'forge', desc: '每日自动回复电力 +6 并小幅修补门甲。' },
        { id: 'void_eat', name: '防砸反击', axis: 'blood', desc: '外勤与守家反伤增强，降低首击伤害。' }
      ]
    },

    // ===== 战斗类 · 攻击型（3 条） =====
    fire_art: {
      id: 'fire_art', name: '火系', category: 'combat', role: 'atk', kind: 'combat', load: 24,
      godTitle: '炎日之神',
      tierName: ['烈焰掌', '火球爆燃', '焚天火域', '炎日之神'],
      desc: '攻击型异能：极寒世界里的移动火炉，兼具融雪供暖与高爆发灼烧能力，克制虫潮与变异兽。',
      prepBonus: '生火与融雪耗时减少，室内不易失温。',
      skills: [
        { lv: 1, name: '烈焰掌', desc: '近身灼烧打击，顺带无成本辅助取暖融雪。' },
        { lv: 2, name: '火球爆燃', desc: '高伤范围爆燃，强力克制兽群与虫潮。' },
        { lv: 3, name: '焚天火域', desc: '领域内持续灼烧敌人并驱散暴雪失温。' },
        { lv: 4, name: '炎日之神', desc: '化身人造太阳，强行驱散一方极寒。' }
      ],
      branches: [
        { id: 'void_eat', name: '烈焰爆发', axis: 'blood', desc: '外勤强攻伤害大幅提升。' },
        { id: 'hoard', name: '恒温余烬', axis: 'forge', desc: '降低自身失温速度并节约取暖燃料。' }
      ]
    },
    ice_art: {
      id: 'ice_art', name: '冰系', category: 'combat', role: 'atk', kind: 'combat', load: 24,
      godTitle: '凛冬之神',
      tierName: ['寒冰锥', '冰封禁锢', '永冬领域', '凛冬之神'],
      desc: '攻击型异能：气温越低战斗力越强，主打远程穿刺、冻结控场与极端严寒主场压制。',
      prepBonus: '天生抗寒，室外低温掉温速度减缓。',
      skills: [
        { lv: 1, name: '寒冰锥', desc: '远程穿刺打击并减速敌人。' },
        { lv: 2, name: '冰封禁锢', desc: '冻结目标行动，创造绝佳输出或撤离窗口。' },
        { lv: 3, name: '永冬领域', desc: '零下环境中伤害暴增，大范围团控清场。' },
        { lv: 4, name: '凛冬之神', desc: '执掌绝对零度，整场寒潮为你臣服。' }
      ],
      branches: [
        { id: 'void_eat', name: '绝对冻杀', axis: 'blood', desc: '零下气温下攻击爆发额外提升。' },
        { id: 'hoard', name: '寒躯适应', axis: 'omen', desc: '大幅免疫浅度冻伤，掉温减半。' }
      ]
    },
    thunder_art: {
      id: 'thunder_art', name: '雷系', category: 'combat', role: 'atk', kind: 'combat', load: 26,
      godTitle: '雷霆之神',
      tierName: ['电弧击', '连锁雷暴', '天罚电磁', '雷霆之神'],
      desc: '攻击型异能：高命中破甲并能瘫痪电子装备，停电时还可临时充能救急。',
      prepBonus: '电力恢复速度略微提升。',
      skills: [
        { lv: 1, name: '电弧击', desc: '高命中单点打击，并可临时给小设备应急供电。' },
        { lv: 2, name: '连锁雷暴', desc: '跳跃打击多敌，打断敌人动作与火力。' },
        { lv: 3, name: '天罚电磁', desc: '大范围破甲并瘫痪敌方电子装备与封锁线。' },
        { lv: 4, name: '雷霆之神', desc: '重铸电力天网，一击荡平废土强敌。' }
      ],
      branches: [
        { id: 'void_eat', name: '高压破甲', axis: 'blood', desc: '对重甲暴徒与机械单位伤害显著提升。' },
        { id: 'hoard', name: '生物蓄电', axis: 'forge', desc: '每日可为安全屋电池补充少量应急电量。' }
      ]
    },

    // ===== 战斗类 · 防御型（3 条，为组队系统铺路） =====
    rock_art: {
      id: 'rock_art', name: '岩系', category: 'combat', role: 'def', kind: 'combat', load: 24,
      godTitle: '大地之神',
      tierName: ['石肤', '岩墙护盾', '山岳壁垒', '大地之神'],
      desc: '防御型异能：极硬的前排坦克路线，受击固定减伤并能替队友或安全屋硬扛重击砸门。',
      prepBonus: '身体抗打击能力增强，近战擦伤大幅减少。',
      skills: [
        { lv: 1, name: '石肤', desc: '受击固定减伤，免疫浅层擦伤。' },
        { lv: 2, name: '岩墙护盾', desc: '替自己或队友挡下致命重击与砸门冲击。' },
        { lv: 3, name: '山岳壁垒', desc: '群体高额护盾并反震近战敌人。' },
        { lv: 4, name: '大地之神', desc: '脚踏之处即成不倒巨城，万物难摧。' }
      ],
      branches: [
        { id: 'hoard', name: '不动如山', axis: 'forge', desc: '护甲与门甲协同增强，大幅减少受击掉血。' },
        { id: 'void_eat', name: '震荡反击', axis: 'blood', desc: '近战受击时反震敌人并提高击退率。' }
      ]
    },
    shield_art: {
      id: 'shield_art', name: '光盾系', category: 'combat', role: 'def', kind: 'combat', load: 24,
      godTitle: '守望之神',
      tierName: ['折光罩', '绝对屏障', '穹顶结界', '守望之神'],
      desc: '防御型异能：纯粹能量力场，主打抵挡流弹、掩护全队撤离与覆盖整个安全屋的绝对结界。',
      prepBonus: '外勤遭遇首击伤害大幅削减。',
      skills: [
        { lv: 1, name: '折光罩', desc: '抵挡远程流弹与伏击首击，降低暴露噪声。' },
        { lv: 2, name: '绝对屏障', desc: '强行弹开暴徒与爆炸冲击，掩护全队撤离。' },
        { lv: 3, name: '穹顶结界', desc: '庇护整个安全屋或小队，极寒与强敌难越。' },
        { lv: 4, name: '守望之神', desc: '撑起覆盖全城的绝对神圣庇护所。' }
      ],
      branches: [
        { id: 'hoard', name: '静默力场', axis: 'omen', desc: '折光罩附带降噪与隐蔽效果。' },
        { id: 'blink', name: '掩护撤离', axis: 'mind', desc: '掩护脱战成功率提升，减少外勤翻车损失。' }
      ]
    },
    wood_art: {
      id: 'wood_art', name: '木系', category: 'combat', role: 'def', kind: 'combat', load: 22,
      godTitle: '生命之神',
      tierName: ['生机愈合', '藤蔓缠绕', '春回秘境', '生命之神'],
      desc: '防御/续航型异能：治疗外伤与冻伤、改善劣食耐受并提升回血效率，未来组队绝对抢手的奶妈位。',
      prepBonus: '进食干粮不易掉 SAN，饱腹效率提升。',
      skills: [
        { lv: 1, name: '生机愈合', desc: '温和修复外伤与冻伤，吃干粮不掉 SAN 且饱腹更高。' },
        { lv: 2, name: '藤蔓缠绕', desc: '控住敌方行动，同时持续恢复自身或队友生命。' },
        { lv: 3, name: '春回秘境', desc: '高阶群体回血解毒，甚至能在室内催生作物。' },
        { lv: 4, name: '生命之神', desc: '在冻土上强行唤醒四季绿洲与无尽生机。' }
      ],
      branches: [
        { id: 'hoard', name: '生机长青', axis: 'mind', desc: '每日自然回血增加，劣质饮食转化效率更高。' },
        { id: 'void_eat', name: '荆棘缚敌', axis: 'devour', desc: '外勤战斗兼顾控制与续航回复。' }
      ]
    }
  };

  // 旧存档 ID 兼容映射（保证老存档读进来不报错、平滑迁到新 11 条）
  const LEGACY_ABILITY_MAP = {
    instant_anchor: 'blueprint_mind',
    climate_prophet: 'finance_eye',
    holo_eye: 'finance_eye',
    snow_veil: 'shield_art',
    echo_ear: 'shield_art',
    ash_stomach: 'wood_art',
    flesh_rebuild: 'wood_art',
    frost_armor: 'rock_art',
    berserk_over: 'fire_art',
    mirror_twin: 'stasis_space',
    time_gap: 'stasis_space',
    heat_siphon: 'ice_art',
    cold_decree: 'ice_art',
    aurora_pulse: 'thunder_art',
    dream_web: 'finance_eye'
  };

  // 兼容旧代码引用的 START_ABILITIES / MID_ABILITIES
  const START_ABILITIES = {
    stasis_space: ABILITIES.stasis_space,
    batch_store: ABILITIES.batch_store,
    finance_eye: ABILITIES.finance_eye,
    pawn_system: ABILITIES.pawn_system,
    blueprint_mind: ABILITIES.blueprint_mind
  };
  const MID_ABILITIES = {
    fire_art: ABILITIES.fire_art,
    ice_art: ABILITIES.ice_art,
    thunder_art: ABILITIES.thunder_art,
    rock_art: ABILITIES.rock_art,
    shield_art: ABILITIES.shield_art,
    wood_art: ABILITIES.wood_art
  };

  // 双异能共振（一局最多 2 个异能，精选高辨识度组合）
  const SYNERGIES = [
    { a: 'stasis_space', b: 'ice_art', name: '绝对静止', desc: '寒冰与时停共振，失温与战斗控场大幅增强，负荷 -15%！' },
    { a: 'batch_store', b: 'finance_eye', name: '全知方舟', desc: '算无遗策的大仓库主，搜刮大金与空间减重协同强化，负荷 -12%！' },
    { a: 'batch_store', b: 'wood_art', name: '移动绿洲', desc: '空间与生机共振，食物保鲜续航与自然回血全面提升，负荷 -15%！' },
    { a: 'fire_art', b: 'rock_art', name: '熔岩要塞', desc: '攻守兼备的移动太阳堡垒，取暖与破门防御双强，负荷 -15%！' },
    { a: 'thunder_art', b: 'blueprint_mind', name: '电磁工坊', desc: '电力与工业共振，安全屋供电续航与破甲伤害大幅提高，负荷 -15%！' },
    { a: 'pawn_system', b: 'finance_eye', name: '幕后庄家', desc: '预知走势低买高卖，物资回收积分额外提升！' }
  ];

  // 双刃剑畸变词条（强行冲关失败时抽取）
  const MUTATION_FLAWS = [
    { id: 'ice_blood', name: '冰血冷心', desc: '免疫浅度冻伤与恐惧崩溃；但情感类回 SAN 效果 -15%。' },
    { id: 'hunger_echo', name: '饥饿回响', desc: '战斗与搜刮收益 +20%；但每日饱腹消耗额外 +6。' },
    { id: 'aurora_whisper', name: '极光耳语', desc: '每日自动获得少量天气/真相线索；但偶发噩梦掉 4 SAN。' },
    { id: 'shadow_gaze', name: '黑影凝视', desc: '废墟高价值大金爆率 +25%；但噪声警觉涨幅略增 +15%。' }
  ];

  const AXES = {
    blood: { name: '燃血轴', desc: '濒危/低理智强行施法压榨' },
    devour: { name: '饕餮轴', desc: '吞噬异象结晶/异常样本' },
    forge: { name: '工造轴', desc: '与安全屋高阶基建共振' },
    mind: { name: '心相轴', desc: '静坐调息/高理智心境突破' },
    omen: { name: '天兆轴', desc: '极寒暴雪/永冬之夜突破' }
  };

  HC3.ORIGINS = ORIGINS;
  HC3.ABILITIES = ABILITIES;
  HC3.LEGACY_ABILITY_MAP = LEGACY_ABILITY_MAP;
  HC3.START_ABILITIES = START_ABILITIES;
  HC3.MID_ABILITIES = MID_ABILITIES;
  HC3.SYNERGIES = SYNERGIES;
  HC3.MUTATION_FLAWS = MUTATION_FLAWS;
  HC3.AXES = AXES;
})(typeof window !== 'undefined' ? window : globalThis);
