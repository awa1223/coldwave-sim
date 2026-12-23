// 《寒潮末日模拟器 v17.5》30 个五百篇里程碑、传奇安全屋与破晓群像事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const MILESTONE_EVENTS = [
    // === 筹备期：里程碑筑基（6 个）===
    {
      id: 'ev_ms_prep_ledger', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '精装硬壳的极寒生存筹备手账',
      text: '你把所有物资清单、线路图和保暖参数工工整整誊写进一本防水手账里，翻开的第一页写着：稳住节奏，先过好每一天。',
      choices: [
        { label: '按优先级勾选第一批核心物资', apply: { cash: -200, roomTemp: 1, san: 16, causeProgress: 6 } },
        { label: '留出空白页准备记录温暖小确幸', apply: { san: 20, hygge: 22 } }
      ]
    },
    {
      id: 'ev_ms_prep_quilt', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老棉花店现弹的十斤重手工棉被',
      text: '铺子里的阿姨刚弹好最后一床松软新棉胎，隔着棉布都闻得到晒足太阳的干燥暖香。',
      choices: [
        { label: '连夜搬回安全屋铺上主卧大床', apply: { cash: -460, roomTemp: 2, hygge: 24, san: 16 } },
        { label: '再搭一床小抱被铺在沙发角落', apply: { cash: -580, roomTemp: 2, hygge: 28, hp: 6 } }
      ]
    },
    {
      id: 'ev_ms_prep_backup_fuse', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '电工行清仓的耐低温保险丝套装',
      text: '小小一盒各规格保险管和绝缘套管，平时不起眼，可在骤冷用电高峰夜里能稳稳护住整套供电系统。',
      choices: [
        { label: '全部配齐并在配电盒外贴好标签', apply: { cash: -180, battery: 10, san: 12 } },
        { label: '顺手把铜线接头也加固一遍', apply: { cash: -260, items: ['copper_coil'], battery: 8 } }
      ]
    },
    {
      id: 'ev_ms_prep_cookie_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '烘焙坊清货的黄油曲奇铁皮盒',
      text: '密封严实的蓝色圆铁盒里塞满酥脆曲奇，吃完了空盒还能拿来收纳零件和电池。',
      choices: [
        { label: '抱回两盒当漫长极夜的解压零食', apply: { cash: -240, food: 10, hygge: 22, san: 18 } },
        { label: '买一盒省下预算多备点药箱用品', apply: { cash: -120, food: 6, san: 12, hp: 4 } }
      ]
    },
    {
      id: 'ev_ms_prep_weather_vane', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '阳台栏杆加装的简易风速转杯',
      text: '你自己动手装了一只轻巧的金属测风杯，屋里隔着玻璃就能一眼读出外面风力变化。',
      choices: [
        { label: '接入观测表记录异常寒潮前兆', apply: { causeProgress: 10, san: 10, reputation: 4 } },
        { label: '顺带检查外窗护栏螺栓是否紧固', apply: { roomTemp: 1, san: 12, hp: 4 } }
      ]
    },
    {
      id: 'ev_ms_prep_hotpot_base', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '川渝小馆秘制的真空牛油火锅底料',
      text: '老板笑着塞给你三块香得直钻鼻孔的手工底料，说寒冬里煮上一锅，浑身上下都能暖出汗来。',
      choices: [
        { label: '三块全收封存进安全屋宝藏格', apply: { cash: -220, food: 8, hygge: 26, san: 20 } },
        { label: '带一块清汤的换换口味更舒心', apply: { cash: -180, hygge: 22, san: 18, hp: 4 } }
      ]
    },

    // === 初期：稳健开篇（6 个）===
    {
      id: 'ev_ms_early_mug_warm', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '捧在掌心里刚好的温热陶瓷杯',
      text: '外头雪片密密麻麻往下砸，你窝在灯下喝一口热茶，突然觉得提前准备的每一分钱都花在了刀刃上。',
      choices: [
        { label: '给自己一个满分的松弛下午', apply: { san: 20, hygge: 24, hp: 4 } },
        { label: '顺便把明日饮水提前过滤烧开', apply: { food: 6, battery: 6, san: 14 } }
      ]
    },
    {
      id: 'ev_ms_early_group_map', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '业主群接力绘出的楼道避风地图',
      text: '热心住户们你一言我一语标出哪扇消防门漏风、哪段楼梯结了暗冰，整栋楼的秩序悄悄稳了起来。',
      choices: [
        { label: '补上自家楼层的温差实测数据', apply: { reputation: 12, san: 16, causeProgress: 6 } },
        { label: '安静收藏地图做好出入防滑准备', apply: { hp: 6, san: 12, neighborHate: -4 } }
      ]
    },
    {
      id: 'ev_ms_early_seal_check', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '用点燃小香薰做全屋气密检测',
      text: '烟缕笔直上升纹丝不偏，证明你的门窗密封已经达到堡垒级水准，一丝多余冷风都钻不进来。',
      choices: [
        { label: '给窗角再添一层防凝露海绵条', apply: { roomTemp: 2, battery: 8, san: 12 } },
        { label: '直接切到静音省电恒温档享福', apply: { battery: 12, hygge: 16, san: 14 } }
      ]
    },
    {
      id: 'ev_ms_early_smart_plug', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '隔壁吐槽电表跳闸你却灯火通明',
      text: '群里一片哀嚎家里空调一开就跳闸，只有你早早配了独立储能与低功耗暖垫，稳稳吃着热乎晚饭。',
      choices: [
        { label: '低调发条分时用电小科普涨口碑', apply: { reputation: 12, san: 18, hygge: 14 } },
        { label: '关掉群消息专心听老歌泡脚', apply: { san: 20, hygge: 22, hp: 4 } }
      ]
    },
    {
      id: 'ev_ms_early_ice_ring', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '水桶结冰面时浮出的奇特六角环',
      text: '放在阳台收集融雪的桶表面冻出了规整得不像天然形成的六角花纹，似乎暗合着外界冷锋的异常节律。',
      choices: [
        { label: '拍照留证并记录当晚气温斜率', apply: { causeProgress: 10, san: 8, mutation: 2 } },
        { label: '把冰面敲开融成干净生活用水', apply: { food: 6, hp: 6, san: 12 } }
      ]
    },
    {
      id: 'ev_ms_early_warm_pajama', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '提前烘暖的厚实珊瑚绒家居服',
      text: '穿上的一瞬间仿佛被一只温暖的大猫轻轻抱住，连窗外凛冽的北风声都变得遥远又温柔。',
      choices: [
        { label: '惬意享受属于安全屋的冬日慢时光', apply: { san: 20, hygge: 26, roomTemp: 1 } },
        { label: '顺手把备用的睡衣也装进真空袋', apply: { hygge: 18, san: 14, battery: 4 } }
      ]
    },

    // === 中期：炉火传奇（6 个）===
    {
      id: 'ev_ms_mid_canned_feast', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '中期纪念夜的安全屋三菜一汤',
      text: '红烧肉罐头、清炒芽苗菜、热玉米汤外加一碟腌萝卜，在这个家家户户啃干粮的夜晚显得格外豪华。',
      choices: [
        { label: '认真摆盘拍照留作跨周目高光纪念', apply: { san: 26, hygge: 28, hp: 10 } },
        { label: '留一份明天热一热继续开心吃', apply: { food: 10, hp: 8, san: 18, hygge: 20 } }
      ]
    },
    {
      id: 'ev_ms_mid_spare_plate', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '闲置仓库换回一块厚实冷轧钢板',
      text: '你帮楼下装修工友解决了一盒急救绷带，对方爽快把藏着的备用防护钢板让给了你。',
      choices: [
        { label: '收入安全屋仓库继续加固防线', apply: { items: ['steel_plate'], reputation: 8, san: 12 } },
        { label: '当场请教钢板拼接隔音窍门', apply: { items: ['steel_plate'], roomTemp: 1, san: 14 } }
      ]
    },
    {
      id: 'ev_ms_mid_radio_chord', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '短波杂音里清晰可辨的三短三长',
      text: '原本以为只剩自己的黑夜里，遥远的北方高地台站忽然发来一段稳定的测试波，似乎在呼唤有数据的观测者。',
      choices: [
        { label: '破译电码补齐寒潮成因关键链', apply: { causeProgress: 14, san: 10 } },
        { label: '静静记录频段不贸然暴露位置', apply: { causeProgress: 8, san: 16, hygge: 10 } }
      ]
    },
    {
      id: 'ev_ms_mid_group_thanks', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '大家把你的攻略置顶成了群公告',
      text: '从门缝密封到电池保温，你分享的干货救了好几户怕冷的老人和小孩，整个楼层的气氛肉眼可见地变暖了。',
      choices: [
        { label: '继续补充冬季防火与防一氧化碳贴士', apply: { reputation: 18, san: 22, neighborHate: -8 } },
        { label: '微笑收下好意专注过好自己的日子', apply: { reputation: 12, san: 20, hygge: 18 } }
      ]
    },
    {
      id: 'ev_ms_mid_scam_mirror', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '冒牌物资贩子被你一句细节问哑火',
      text: '群里突然混进来一个卖高价“进口燃油暖器”的骗子，你随口问了句低温凝点和防倾倒认证，对方立刻退群跑路了。',
      choices: [
        { label: '发段简明防骗提醒顺手赚波威望', apply: { reputation: 16, san: 20, hygge: 14 } },
        { label: '记个心眼加强黑市交易核验', apply: { san: 16, causeProgress: 6, hygge: 10 } }
      ]
    },
    {
      id: 'ev_ms_mid_warm_lamp', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '雨雪隔绝在外的橙黄阅读角落',
      text: '一盏低瓦数暖色台灯、一张绒毯和一本翻旧了的冒险小说，让这间小屋成了整座冰城里最舒服的港湾。',
      choices: [
        { label: '沉下心读完两章享受久违宁静', apply: { san: 26, hygge: 26, hp: 6 } },
        { label: '合上书本提前养精蓄锐准备下半程', apply: { hp: 10, san: 18, battery: 6 } }
      ]
    },

    // === 深寒期：百炼暖屋（6 个）===
    {
      id: 'ev_ms_deep_peak_tea', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '最低温记录夜里的一壶桂花红茶',
      text: '室外传感器跳出了本轮最冷的数字，而你的小茶壶刚好沸腾，清甜桂花香在恒温空气里慢慢散开。',
      choices: [
        { label: '对着窗外暴雪轻轻碰杯庆祝', apply: { san: 28, hygge: 30, roomTemp: 2 } },
        { label: '把这组极值温差载入传奇档案', apply: { causeProgress: 12, san: 20, hygge: 22 } }
      ]
    },
    {
      id: 'ev_ms_deep_pet_nap', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '安全屋里发出满足呼噜声的小家伙',
      text: '哪怕你今天没出门搜刮，只要摸摸暖乎乎的小生命，屋里紧绷的末日氛围就瞬间化成了软绵绵的幸福。',
      choices: [
        { label: '一起窝在厚毯子上美美打个盹', apply: { hp: 12, san: 26, hygge: 28 } },
        { label: '顺手把客厅暖垫往内挪半米', apply: { roomTemp: 2, hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_ms_deep_ice_pulse', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '冰封夜空中悄然划过的银色流星',
      text: '极寒的澄净夜空里拖出一道细长冷焰，那一瞬你似乎听见体内深处的某种潜能轻轻叩响了门扉。',
      choices: [
        { label: '凝神捕捉这缕罕见的异象回响', apply: { mutation: 6, bodyLoad: 4, causeProgress: 14, san: -2 } },
        { label: '合掌默默许愿早日迎来春暖花开', apply: { san: 24, hygge: 24, hp: 6 } }
      ]
    },
    {
      id: 'ev_ms_deep_bunker_hum', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '五线设备低噪音协同运转的安心感',
      text: '你巡检完门禁、墙体、电力、供暖和生活区，每一个读数都稳稳落在绿色理想区间里。',
      choices: [
        { label: '精调能耗曲线继续延长巅峰续航', apply: { battery: 14, roomTemp: 2, san: 16 } },
        { label: '拍下仪表盘全绿状态留作纪念', apply: { san: 22, hygge: 22, reputation: 6 } }
      ]
    },
    {
      id: 'ev_ms_deep_relay_cheer', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '三栋楼联合点亮的极夜心形灯阵',
      text: '没有人提前彩排，大家却默契地在深寒最黑的夜里同时亮起窗灯，像一整片永不熄灭的温暖星群。',
      choices: [
        { label: '拉满暖灯亮度加入这场浪漫守望', apply: { reputation: 16, san: 28, hygge: 28 } },
        { label: '在日记里画下今晚每一扇亮灯的窗', apply: { san: 24, hygge: 24, causeProgress: 10 } }
      ]
    },
    {
      id: 'ev_ms_deep_archive_clue', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '旧笔记本夹页里拼齐的最后一组坐标',
      text: '把这几十天的气温谷底、极光频次和短波报时连成一线后，那道困扰许久的寒潮谜题终于露出了清晰轮廓。',
      choices: [
        { label: '全速演算冲刺真相破冰终局', apply: { causeProgress: 20, san: 16 } },
        { label: '稳妥备份一份数据再继续守夜', apply: { causeProgress: 14, san: 20, hygge: 16 } }
      ]
    },

    // === 极寒终局期：五百加冕（6 个）===
    {
      id: 'ev_ms_ext_golden_dawn', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '第 500 篇传奇之外的金色破晓',
      text: '云海翻涌散去，漫天金光倾泻在干净的白雪之上。你站在稳如磐石的钢铁安全屋里，迎来了最骄傲的一次日出。',
      choices: [
        { label: '举起热饮敬这趟圆满的末日旅程', apply: { san: 34, hygge: 36, hp: 14 } },
        { label: '打开全楼广播送上第一句早安', apply: { reputation: 20, san: 28, causeProgress: 14 } }
      ]
    },
    {
      id: 'ev_ms_ext_thaw_river', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '城区南河冰面响起的解冻脆鸣',
      text: '像一串被风拨动的巨大冰铃，冰层裂开的清脆声浪远远传开，整个世界终于从漫长冬眠里睁开了眼睛。',
      choices: [
        { label: '将这声脆响录进终局观测典藏', apply: { causeProgress: 20, san: 22, battery: 8 } },
        { label: '安心整理行李准备迎向春天', apply: { food: 12, hp: 12, san: 24, hygge: 24 } }
      ]
    },
    {
      id: 'ev_ms_ext_hall_toast', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '全楼邻居隔窗举杯的温暖默契',
      text: '没有人提起过去的慌乱与争吵，此刻每张脸上的笑容都像雪后阳光一样干净而明亮。',
      choices: [
        { label: '约定解冻第一周就在楼下煮大锅汤', apply: { reputation: 20, san: 28, hygge: 30 } },
        { label: '微笑挥手把这段记忆珍藏在心底', apply: { san: 28, hygge: 28, hp: 10 } }
      ]
    },
    {
      id: 'ev_ms_ext_bunker_crown', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '给安全屋门框贴上新的年份小铭牌',
      text: '风雪再大也没能撼动你半分，这扇门不仅挡住了零下六十度的寒冬，更守住了你一整颗从容温暖的心。',
      choices: [
        { label: '刻下属于自己的暖灯纪念编号', apply: { roomTemp: 2, hygge: 30, san: 28, reputation: 12 } },
        { label: '做一次收官清点完美封存装备', apply: { battery: 12, food: 12, san: 24 } }
      ]
    },
    {
      id: 'ev_ms_ext_spring_sprout', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '墙角融雪泥土里钻出的倔强小芽',
      text: '你从望远镜里清楚看见楼下花坛边露出了一抹鲜嫩新绿，比任何金银珠宝都更让人热泪盈眶。',
      choices: [
        { label: '在日记本上画下这片新生绿意', apply: { san: 32, hygge: 34, hp: 10 } },
        { label: '把好消息传遍业主群共享喜悦', apply: { reputation: 20, san: 26, hygge: 26 } }
      ]
    },
    {
      id: 'ev_ms_ext_eternal_warmth', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '写在五百篇里程碑末尾的温柔寄语',
      text: '极寒终会退场，黑夜终会破晓。只要心里那盏暖灯不灭，每一次轮回都能把日子过成闪闪发光的诗。',
      choices: [
        { label: '满格幸福迎向下一个传奇赛季', apply: { san: 36, hygge: 38, hp: 16, roomTemp: 2 } },
        { label: '带上回响与回忆奔赴新的黎明', apply: { causeProgress: 18, san: 30, reputation: 16 } }
      ]
    }
  ];

  HC3.EVENTS.push(...MILESTONE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
