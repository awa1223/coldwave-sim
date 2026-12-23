// 《寒潮末日模拟器 v15.5》30 个霜华归春、邻里微光与新生活序章事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const THAW_EVENTS = [
    // === 筹备期：暖屋筑基（6 个）===
    {
      id: 'ev_th_prep_seal_strip', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金店特价加厚硅胶门缝条',
      text: '店主临关门前把最后一箱高弹耐寒密封条按进价清给你，贴完之后整间屋子关门都像冰箱一样严实静音。',
      choices: [
        { label: '全屋门窗统统补齐双道密封', apply: { cash: -340, roomTemp: 2, hygge: 14, san: 10 } },
        { label: '先封主力卧室门框省下零钱', apply: { cash: -180, roomTemp: 1, battery: 4, san: 8 } }
      ]
    },
    {
      id: 'ev_th_prep_thermos_set', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老式玻璃内胆大容量暖水瓶',
      text: '供销社风格的双层镀银大暖瓶，烧开一壶水能稳稳保温四十八小时，停电夜里随时都能泡上热饮。',
      choices: [
        { label: '抱回两只组成全天候热水站', apply: { cash: -280, hygge: 20, san: 14, battery: 6 } },
        { label: '配一只顺带买几袋姜枣茶包', apply: { cash: -240, hygge: 18, san: 16, hp: 4 } }
      ]
    },
    {
      id: 'ev_th_prep_manual_mill', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '咖啡角转让的手摇豆磨与滤纸',
      text: '街角小店歇业转让，这台静音手摇磨豆机不需要一滴电，磨粉时咔哒咔哒的声响像最治愈的时钟。',
      choices: [
        { label: '连同半袋深烘豆一起搬回家', apply: { cash: -360, san: 24, hygge: 24 } },
        { label: '只要手摇磨和密封罐控制预算', apply: { cash: -200, san: 16, hygge: 16 } }
      ]
    },
    {
      id: 'ev_th_prep_old_map', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '书报亭清理出的城建地下管网图',
      text: '一张泛黄的城区热力与防空洞分布折页压在报纸最底层，上面标着几处平日里极少有人留意的恒温点位。',
      choices: [
        { label: '仔细折好编号收录进档案袋', apply: { cash: -120, causeProgress: 10, san: 8, reputation: 4 } },
        { label: '顺手拍下关键坐标省去保管麻烦', apply: { causeProgress: 7, san: 10, hygge: 6 } }
      ]
    },
    {
      id: 'ev_th_prep_first_aid', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '社区药店补货前的冻伤膏余盒',
      text: '你在货架最里侧翻到几支未拆封的强效防冻裂护手霜和医用暖贴，保质期长、体积小，塞背包毫不占地方。',
      choices: [
        { label: '稳妥配齐基础外伤与防冻包', apply: { cash: -320, items: ['suture_kit'], hp: 8, san: 10 } },
        { label: '买几片暖贴随时贴在靴底护脚', apply: { cash: -180, roomTemp: 1, hygge: 16, hp: 5 } }
      ]
    },
    {
      id: 'ev_th_prep_slippers', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '家居店断码加厚羊羔绒拖鞋',
      text: '厚底防滑、内里毛茸茸得像踩在两团小云朵上。哪怕外面风雪再狂，回家换上这双拖鞋瞬间放松下来。',
      choices: [
        { label: '买一双给自己再留一双备用干鞋', apply: { cash: -220, hygge: 22, san: 16 } },
        { label: '挑最耐脏的深棕色省心实用', apply: { cash: -120, hygge: 16, san: 12 } }
      ]
    },

    // === 初期：霜华初凝（6 个）===
    {
      id: 'ev_th_early_frost_breath', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '玻璃内外两个世界的温度反差',
      text: '凌晨三点你起身喝水，手背贴近窗户边缘时明显感受到刺骨冷意，退后半步却立刻回到二十多度的柔和暖风里。',
      choices: [
        { label: '把沙发往室内挪半步更惬意', apply: { roomTemp: 1, hygge: 18, san: 16 } },
        { label: '记下温差曲线当安全屋验收报告', apply: { causeProgress: 6, san: 12, reputation: 4 } }
      ]
    },
    {
      id: 'ev_th_early_stair_salt', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '一楼单元口多了一袋除冰粗盐',
      text: '谁也说不清是哪户邻居深夜提下去的，但清晨结成冰板的台阶总算有了能落脚的防滑通道。',
      choices: [
        { label: '在业主群里带头夸赞这波暖心操作', apply: { reputation: 10, san: 14, neighborHate: -5 } },
        { label: '顺手把自家多余的旧纸壳垫在门前', apply: { reputation: 8, san: 12, hp: 4 } }
      ]
    },
    {
      id: 'ev_th_early_corn_soup', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '晚餐一锅香甜浓郁的玉米浓汤',
      text: '罐装甜玉米加一点奶粉和热水慢慢搅匀，热气糊住眼镜片的一瞬间，所有的末日焦虑都散了大半。',
      choices: [
        { label: '慢悠悠配着苏打饼干喝个痛快', apply: { hp: 8, san: 18, hygge: 22 } },
        { label: '分半杯装进保温杯明天早上喝', apply: { food: 6, san: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_th_early_power_dip', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '电网波动时的毫秒级稳压切换',
      text: '窗外整片小区路灯闪了两下骤然熄灭，你屋里的应急储能箱却只发出了一声轻巧的“咔嗒”，台灯丝毫没暗。',
      choices: [
        { label: '顺势检查一遍稳压模块温度', apply: { battery: 8, roomTemp: 1, san: 12 } },
        { label: '降低非必要待机功耗拉长续航', apply: { battery: 12, hygge: 8, san: 10 } }
      ]
    },
    {
      id: 'ev_th_early_cloud_band', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '低空平流层划过的笔直银白云带',
      text: '寒风吹散雾霾后，头顶高空出现一条久久不散的规整云痕，和普通风雪云层走势完全不同。',
      choices: [
        { label: '用望远镜跟测方位记下时间点', apply: { causeProgress: 10, san: 8 } },
        { label: '拉上遮光厚帘安心守好一亩三分地', apply: { roomTemp: 1, san: 14, hygge: 14 } }
      ]
    },
    {
      id: 'ev_th_early_neighbor_thank', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '曾经嘴硬的邻居私聊来讨省电技巧',
      text: '降温前嘲笑你过度囤货的那户人家，现在客客气气发来私信，问你家用的是哪款门缝保温条。',
      choices: [
        { label: '大方甩过去一段实用清单涨波口碑', apply: { reputation: 12, san: 18, hygge: 12 } },
        { label: '礼貌回复几个关键字留足边界感', apply: { san: 16, hygge: 16, neighborHate: -4 } }
      ]
    },

    // === 中期：炉火相伴（6 个）===
    {
      id: 'ev_th_mid_stove_glow', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '炉旁烘烤橘皮散发的清甜香气',
      text: '把吃完的橘子皮整齐码在暖炉边缘烘干，清冽又带点甜意的果香立刻驱散了长时间封闭室内的沉闷。',
      choices: [
        { label: '深呼吸窝在毯子里听老电影原声', apply: { san: 24, hygge: 26, hp: 4 } },
        { label: '收进小布袋当天然防潮香包', apply: { san: 18, hygge: 20, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_th_mid_supply_ledger', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '盘点半程物资时的踏实安全感',
      text: '你把安全屋里的罐头、电池、药箱和零件按保质期重新排了一遍，整整齐齐的阵列看得强迫症极度舒适。',
      choices: [
        { label: '优化收纳腾出更多恒温黄金格', apply: { food: 8, battery: 6, san: 14, hygge: 16 } },
        { label: '算准余粮节奏制定稳健下半场计划', apply: { causeProgress: 8, san: 16, hygge: 14 } }
      ]
    },
    {
      id: 'ev_th_mid_quiet_trade', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '五楼程序员发来的无声换粮暗号',
      text: '他愿用一小卷保存完好的紫铜导热丝，换取两份能直接冲泡的热饮粉包，约定各放在楼道窗台隔空完成。',
      choices: [
        { label: '痛快成交补齐热工坊核心耗材', apply: { items: ['copper_coil'], reputation: 8, san: 12 } },
        { label: '多附一片暖贴留个靠谱长期联系', apply: { items: ['copper_coil'], reputation: 12, san: 16, hygge: 10 } }
      ]
    },
    {
      id: 'ev_th_mid_ice_echo', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '午夜风雪停歇三秒时的城市回响',
      text: '呼啸了一整周的狂风竟然毫无征兆地静止了短短三秒，整座冰封城市寂静得能听见远处冰层微微开裂的清响。',
      choices: [
        { label: '迅速记录气压骤降波谷数据', apply: { causeProgress: 12, san: 8, mutation: 2 } },
        { label: '趁着无风立刻检查门外陷阱状态', apply: { hp: 4, roomTemp: 1, san: 14 } }
      ]
    },
    {
      id: 'ev_th_mid_clean_sheet', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '用暖风烘得蓬松柔软的干爽被褥',
      text: '哪怕外面天寒地冻，钻进被窝时迎面扑来的暖意和干燥织物触感，依然能让人瞬间卸下所有防备。',
      choices: [
        { label: '美美睡个自然醒的满格充电觉', apply: { hp: 14, san: 24, hygge: 26 } },
        { label: '顺手把外套内胆也烘得暖乎乎的', apply: { roomTemp: 2, hygge: 18, san: 16 } }
      ]
    },
    {
      id: 'ev_th_mid_fake_notice', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '群里突然冒出的假冒物业收粮通知',
      text: '一条连公章都歪歪扭扭的转发图片试图哄骗住户把余粮搬到楼下集合，你一眼就看出字体边缘有拙劣拼贴痕迹。',
      choices: [
        { label: '直接放原图对比戳穿钓鱼骗局', apply: { reputation: 16, san: 18, neighborHate: -6 } },
        { label: '冷静提醒熟人别轻易开门核实', apply: { reputation: 10, san: 14, hygge: 10 } }
      ]
    },

    // === 深寒期：暗夜长灯（6 个）===
    {
      id: 'ev_th_deep_cocoa_foam', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下五十度夜里的一杯棉花糖可可',
      text: '深寒压得城市鸦雀无声，你的小奶锅里却咕嘟咕嘟冒着香浓可可泡泡，温热杯壁把掌心捂得发红。',
      choices: [
        { label: '捧着热杯看窗外雪粒打转', apply: { san: 26, hygge: 28, roomTemp: 1, hp: 6 } },
        { label: '顺带把明日早饭也提前备好', apply: { food: 8, san: 18, hygge: 20 } }
      ]
    },
    {
      id: 'ev_th_deep_alloy_shine', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '深寒考验下稳如泰山的合金门栓',
      text: '楼道里其他旧门锁纷纷冻脆卡死，你的加厚门栓每次推拉依然发出一声厚实沉稳的金属咬合音。',
      choices: [
        { label: '给锁舌涂一点耐低温润滑脂保养', apply: { roomTemp: 2, battery: 8, san: 14 } },
        { label: '顺手把防爆猫眼外侧薄霜擦净', apply: { causeProgress: 8, san: 14, hygge: 12 } }
      ]
    },
    {
      id: 'ev_th_deep_frost_song', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '深寒极静夜里听见的细微冰晶琴音',
      text: '玻璃外每一片霜花似乎都在跟着你的呼吸轻颤，像是整片寒潮在用一种安静而古老的频率与你对话。',
      choices: [
        { label: '闭眼倾听捕捉这份奇异共鸣', apply: { mutation: 6, bodyLoad: 4, causeProgress: 12, san: -2 } },
        { label: '戴上降噪耳机切回温柔老爵士', apply: { san: 22, hygge: 22 } }
      ]
    },
    {
      id: 'ev_th_deep_shared_news', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '楼内互助表上多了一条暖心留言',
      text: '“虽然冷得吓人，但每天看见七层那抹稳稳的橙灯，心里就踏实。”陌生邻居留下的这一行字让你忍不住笑了。',
      choices: [
        { label: '在群里回一句“大家一起熬过冬天”', apply: { reputation: 14, san: 24, hygge: 24 } },
        { label: '继续稳守安全屋当好楼内定海神针', apply: { san: 20, hygge: 20, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_th_deep_solar_note', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '短波频道里闪过的气象台解密简报',
      text: '短暂清晰了十秒的信号里提到高空悬浮尘埃正在加速沉降，回暖窗口比所有人预想的都要更近了。',
      choices: [
        { label: '把沉降速率记进最终推演档案', apply: { causeProgress: 16, san: 14 } },
        { label: '立刻在群里分享这个振奋人心的消息', apply: { reputation: 14, san: 22, hygge: 18 } }
      ]
    },
    {
      id: 'ev_th_deep_hot_footbath', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '睡前十五分钟的恒温热水泡脚',
      text: '寒气退散得干干净净，额头微微渗出一点舒服的薄汗，整个人像是从冰封世界短暂穿越回了温泉旅馆。',
      choices: [
        { label: '泡完直接裹上厚绒被安然入睡', apply: { hp: 14, san: 26, hygge: 28, roomTemp: 1 } },
        { label: '顺手把温水倒进暖水袋继续保暖', apply: { battery: 8, hygge: 20, san: 18 } }
      ]
    },

    // === 极寒终局期：春风敲门（6 个）===
    {
      id: 'ev_th_ext_melt_drop', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台外沿化开的第一道细小水线',
      text: '阳光穿透薄云洒在积雪上，檐角晶莹的冰棱终于缓缓化出一条明亮的水丝，清澈得像春天的第一行诗。',
      choices: [
        { label: '倒一杯温水靠在窗边静静微笑', apply: { san: 30, hygge: 32, hp: 10 } },
        { label: '记下融雪时分画上寒潮曲线终点', apply: { causeProgress: 18, san: 22, reputation: 10 } }
      ]
    },
    {
      id: 'ev_th_ext_bunker_cheers', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '暖炉安全屋的圆满收官清点',
      text: '门外冰雪消融，屋里灯火暖亮、物资整洁、状态满格。你靠自己的准备与冷静把一场末日过成了稳稳的传奇。',
      choices: [
        { label: '开一罐珍藏热饮庆祝圆满通关', apply: { hp: 16, san: 30, hygge: 34, roomTemp: 2 } },
        { label: '给安全屋拍下最后一张纪念全景', apply: { san: 26, hygge: 28, reputation: 12 } }
      ]
    },
    {
      id: 'ev_th_ext_street_wave', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '对楼阳台伸出来的第一只挥手掌',
      text: '久违的晴朗上午，对面窗帘缓缓拉开，包裹严实的邻居朝你用力挥了挥手，你也微笑着举起手里的保温杯回应。',
      choices: [
        { label: '约定解冻后在楼下办场热汤小聚', apply: { reputation: 18, san: 26, hygge: 28 } },
        { label: '在群里发起开春互助接龙', apply: { reputation: 16, san: 22, food: 10 } }
      ]
    },
    {
      id: 'ev_th_ext_green_leaf', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '水培盘里迎着阳光舒展的新绿',
      text: '微弱但真实的晨光斜斜落在嫩芽叶尖上，那抹久违的翠绿把整间钢铁安全屋都点亮成了温柔的花房。',
      choices: [
        { label: '细心照料这抹属于春天的信号', apply: { san: 30, hygge: 32, hp: 8 } },
        { label: '发张照片给全楼传递解冻希望', apply: { reputation: 16, san: 24, hygge: 22 } }
      ]
    },
    {
      id: 'ev_th_ext_core_archive', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '终局时刻封存的极寒观测全卷',
      text: '从筹备期第一笔采购到破晓第一缕微光，你的记录厚得像一本沉甸甸的历史书，每一页都写满清醒与温度。',
      choices: [
        { label: '把观测数据归档留给下一段旅程', apply: { causeProgress: 20, san: 20, battery: 8 } },
        { label: '在封底写下一句“暖灯不灭”', apply: { san: 28, hygge: 30, reputation: 10 } }
      ]
    },
    {
      id: 'ev_th_ext_warm_wind', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '推开气密门迎面吹来的微暖春风',
      text: '这是几十天来第一次不带冰刀锋芒的风。你深吸一口清冽而充满希望的空气，知道最漫长的寒冬终于翻篇了。',
      choices: [
        { label: '昂首迎接崭新的破晓纪元', apply: { san: 32, hygge: 34, hp: 14, roomTemp: 2 } },
        { label: '转身再看一眼暖意满满的安全屋', apply: { san: 30, hygge: 36, reputation: 12 } }
      ]
    }
  ];

  HC3.EVENTS.push(...THAW_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
