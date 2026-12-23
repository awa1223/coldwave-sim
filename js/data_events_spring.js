// 《寒潮末日模拟器 v24.5》30 个冰原春信、炉火诗行与暖屋归巢事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const SPRING_EVENTS = [
    // === 筹备期：春信预备与暖巢筑基（6 个）===
    {
      id: 'ev_sp_prep_seed_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '园艺店角落赠出的耐寒薄荷与小葱种子铁盒',
      text: '老板笑着说，哪怕外面天寒地冻，只要窗台还留着一盆阳光暖土，掐两片嫩叶放进热汤里就能立刻唤醒春天。',
      choices: [
        { label: '摆在朝南飘窗配好小喷壶与育苗土', apply: { cash: -90, hygge: 28, san: 22 } },
        { label: '再顺手拎一盏迷你全光谱补光灯', apply: { cash: -170, hygge: 32, san: 24, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_sp_prep_linen_curtain', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '布庄尾货里淘到的双层夹棉亚麻窗帘',
      text: '外层遮光挡冷辐射，内层柔和暖白透出温馨质感。挂上客厅那一刻，整个安全屋的安心感直接拉高一档。',
      choices: [
        { label: '亲手量好尺寸给主卧和客厅都挂上', apply: { cash: -180, roomTemp: 2, hygge: 26, san: 18 } },
        { label: '顺带缝两个小抱枕套凑成同色系', apply: { cash: -230, roomTemp: 2, hygge: 32, san: 22 } }
      ]
    },
    {
      id: 'ev_sp_prep_sesame_paste', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老磨坊现炒现装的黑芝麻核桃暖身糊',
      text: '掀开盖子就是扑鼻的坚果焙香，舀两大勺冲开滚水，顺滑绵密又顶饱，寒夜里喝一碗浑身都暖洋洋的。',
      choices: [
        { label: '抱回三罐排进厨房最顺手的格层', apply: { cash: -160, food: 10, hygge: 26, san: 20 } },
        { label: '留一罐打算送给常照看楼道的门卫', apply: { cash: -160, food: 6, reputation: 18, hygge: 24 } }
      ]
    },
    {
      id: 'ev_sp_prep_barometer_dial', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '旧表店修好的黄铜机械气压指针盘',
      text: '不用耗电，靠着空气压强微小的呼吸轻轻摆动。提前半天就能预判寒流锋面是否即将压境，实用又优雅。',
      choices: [
        { label: '挂在玄关进门处每日顺手看一眼', apply: { cash: -150, causeProgress: 6, san: 18 } },
        { label: '顺便校准表针零点并记录初始读数', apply: { cash: -180, causeProgress: 7, roomTemp: 1, san: 18 } }
      ]
    },
    {
      id: 'ev_sp_prep_hotwater_bottle', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '针织铺配好的毛线外套加厚热水袋',
      text: '外层套着软乎乎的麻花针织套，晚上塞进被窝脚边能持续发热一整夜，既省电又让人睡得像小猫一样香甜。',
      choices: [
        { label: '一次备两只一个暖脚一个暖手', apply: { cash: -110, hp: 8, hygge: 26, san: 20 } },
        { label: '顺手把客厅备用毛毯也晒松收好', apply: { cash: -110, roomTemp: 1, hygge: 28, san: 20 } }
      ]
    },
    {
      id: 'ev_sp_prep_stair_chalk', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '楼道转角新贴的互助暖心公告板',
      text: '大家把闲置工具、多余药材和会修家电的门牌号都整齐列上去，小小的公寓楼忽然有了同舟共济的默契。',
      choices: [
        { label: '大方写上自己可出借的手摇电源', apply: { reputation: 20, san: 18, hygge: 16 } },
        { label: '帮着把字迹模糊的小卡片重新誊写', apply: { reputation: 24, san: 20, causeProgress: 3 } }
      ]
    },

    // === 初寒期：初雪诗行与窗前嫩芽（6 个）===
    {
      id: 'ev_sp_early_sprout_peek', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '南窗育苗盆里悄悄探头的第一对嫩叶',
      text: '外面刚刚飘起细碎雪花，窗台里的小绿芽却顶着一颗晶莹水珠拼命舒展，让人看了打心底冒出甜丝丝的欢喜。',
      choices: [
        { label: '轻轻喷点温水雾并挪向最暖光区', apply: { hygge: 30, san: 26 } },
        { label: '拍张特写照片存作寒潮里的希望', apply: { hygge: 26, san: 26, reputation: 10 } }
      ]
    },
    {
      id: 'ev_sp_early_citrus_peel', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '暖气片上晾成微卷金边的陈年橘子皮',
      text: '整间屋子都浮动着清爽温柔的柑橘精油香，泡茶时扔进一小片，连呼出的白气都似乎带着淡淡阳光甜味。',
      choices: [
        { label: '收进干燥玻璃罐留作冬日茶底', apply: { food: 4, hygge: 28, san: 24 } },
        { label: '顺手抓一小把现煮一壶暖胃红茶', apply: { hygge: 30, san: 26, hp: 6 } }
      ]
    },
    {
      id: 'ev_sp_early_neighbor_umbrella', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '风雪渐起时帮晚归邻居留亮的那盏楼道灯',
      text: '你听到楼下急促的脚步声便提前推开门递上干毛巾，对方眼眶微微发红，连声说有这样的邻居真是修来的福气。',
      choices: [
        { label: '笑着招呼进屋暖两分钟喝口热茶', apply: { reputation: 26, hygge: 28, san: 24 } },
        { label: '顺手塞给他两片随身暖贴防着凉', apply: { reputation: 22, hp: 4, hygge: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_sp_early_pipe_wrap', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '趁白天微暖给厨房冷水管裹满保温套',
      text: '咔哒几下扣好卡箍，再在外层缠紧防水胶带，哪怕寒潮进一步加码也能稳稳护住全屋日常用水命脉。',
      choices: [
        { label: '顺带把阳台地漏也盖上防风小盖', apply: { roomTemp: 2, hp: 8, san: 20 } },
        { label: '顺手检查并紧固龙头防渗垫圈', apply: { roomTemp: 1, battery: 6, san: 20 } }
      ]
    },
    {
      id: 'ev_sp_early_wind_chime', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '气压指针盘骤降前夜飘来的远山松涛声',
      text: '空气仿佛在一瞬间安静下来，紧接着高空风声掠过城市屋脊。你立刻对照数据标记好本轮寒峰抵达时间。',
      choices: [
        { label: '将气压变化曲线认真记进观察本', apply: { causeProgress: 7, san: 18 } },
        { label: '提前把全屋窗户锁扣再复查一遍', apply: { causeProgress: 5, roomTemp: 1, san: 20 } }
      ]
    },
    {
      id: 'ev_sp_early_honey_barter', phase: 'early', weight: 6, unique: true, genre: 'trade',
      title: '对门烘焙师拿两块热司康换一小勺酵母',
      text: '刚出炉的黄油司康酥得掉渣，屋里瞬间被麦香填满，两人隔着门框笑着交换彼此的冬日小确幸。',
      choices: [
        { label: '欣然成交并约定下次一起试烤小饼', apply: { food: 8, reputation: 22, hygge: 28, san: 24 } },
        { label: '趁热配着橘皮红茶当丰盛下午茶', apply: { food: 6, hygge: 30, san: 26 } }
      ]
    },

    // === 中寒期：炉火诗行与暖屋群像（6 个）===
    {
      id: 'ev_sp_mid_noodle_pot', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '寒风最劲的傍晚那锅金黄番茄鸡蛋热汤面',
      text: '煎蛋边缘焦脆吸饱酸甜汤汁，撒上两片刚剪的自家小葱叶。捧起海碗连汤带面吃完，额头立刻冒出细细暖汗。',
      choices: [
        { label: '窝在桌前慢悠悠把暖汤喝到一滴不剩', apply: { food: 10, hp: 10, hygge: 34, san: 28 } },
        { label: '拍照发进群里瞬间收获一片馋哭点赞', apply: { food: 8, reputation: 22, hygge: 32, san: 26 } }
      ]
    },
    {
      id: 'ev_sp_mid_poem_relay', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '业主群深夜发起的暖屋打油诗接龙大会',
      text: '平时严肃的程序员和医生都变身幽默诗人，一句句押韵又逗趣的小诗把沉闷的极寒夜晚点亮得像节日夜市。',
      choices: [
        { label: '认真凑出两句赞美自家暖灯的俏皮话', apply: { reputation: 26, hygge: 30, san: 28 } },
        { label: '笑着刷完整晚接龙并收藏最逗句子', apply: { reputation: 18, hygge: 32, san: 30 } }
      ]
    },
    {
      id: 'ev_sp_mid_frost_halo', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '雪霁正午窗外挂着的一轮璀璨冰晶日晕',
      text: '高空冰晶把阳光折射出两道对称的彩虹幻日，壮美又神秘。你趁着难得的天象精准记下大气尘埃散射角。',
      choices: [
        { label: '结合星图与气温曲线测算后续走势', apply: { causeProgress: 9, san: 24 } },
        { label: '在窗前安静欣赏这幅天空艺术品', apply: { hygge: 30, san: 28, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_sp_mid_power_bank', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '整理出一套全自动低功耗照明供电方案',
      text: '通过合理分配串灯亮度与充电时段，你的蓄电损耗直接下降一大截，哪怕连续停电也能保持室内明亮温馨。',
      choices: [
        { label: '把这套省电参数贴在配电盒门内侧', apply: { battery: 16, san: 22 } },
        { label: '顺便把做法简明整理发给整栋楼', apply: { battery: 12, reputation: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_sp_mid_dried_mango', phase: 'mid', weight: 6, unique: true, genre: 'trade',
      title: '雪地补给小摊捎来的两袋金黄厚切芒果干',
      text: '撕开封口仿佛一阵热带海风拂面而来，酸甜韧软的果香让人瞬间忘记窗外零下三十度的冰封世界。',
      choices: [
        { label: '用富余现金果断收下留作心情甜点', apply: { cash: -120, food: 8, hygge: 32, san: 28 } },
        { label: '分一小袋给楼下独自守店的保安', apply: { cash: -120, food: 4, reputation: 26, hygge: 30 } }
      ]
    },
    {
      id: 'ev_sp_mid_candle_shadow', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '暖光灯影在白墙上摇曳出的温柔树枝剪影',
      text: '窗台小薄荷被灯光拉得修长安静，像一幅会呼吸的水墨画。你靠在软垫上放慢心跳，享受难得的宁静。',
      choices: [
        { label: '关掉手机安静发呆放空十五分钟', apply: { hygge: 34, san: 30 } },
        { label: '顺手给这盆小薄荷轻轻松土添水', apply: { hygge: 32, san: 28, hp: 6 } }
      ]
    },

    // === 深寒期：冰原春信与温暖长明（6 个）===
    {
      id: 'ev_sp_deep_wonton_steam', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '深寒夜滚烫紫菜虾皮小馄饨升起的白雾',
      text: '薄如蝉翼的面皮裹着鲜嫩肉馅，滴两滴香油瞬间满屋飘香。窗外风声如涛，屋里却温柔得像春天的小馆子。',
      choices: [
        { label: '一勺一勺吹凉慢慢吃完整大碗', apply: { food: 10, hp: 12, hygge: 38, san: 32 } },
        { label: '先喝两口滚烫紫菜汤暖透心窝', apply: { food: 8, hp: 10, hygge: 36, san: 30 } }
      ]
    },
    {
      id: 'ev_sp_deep_spring_radio', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '远方气象广播传来的第一条降温拐点预报',
      text: '播音员的声音难得带着轻快笑意：冷涡中心已开始向高纬退缩，持续数周的极限寒压即将迎来第一道松动缝隙！',
      choices: [
        { label: '立刻记下关键日期核对自家气压表', apply: { causeProgress: 10, san: 30 } },
        { label: '把这个振奋消息转发给全楼邻居', apply: { causeProgress: 6, reputation: 30, hygge: 32, san: 28 } }
      ]
    },
    {
      id: 'ev_sp_deep_quilted_corner', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '铺上双重毛绒地垫后的赤脚暖烘烘小角落',
      text: '把靠垫、厚毯、热茶壶和小书架全聚在一平米内，不管外面冷到什么地步，这个小宇宙永远恒温又明亮。',
      choices: [
        { label: '窝在角落安心补一场沉沉的美觉', apply: { hp: 16, hygge: 36, san: 32 } },
        { label: '捧着热可可把积攒的手账一次写完', apply: { hygge: 38, san: 34, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_sp_deep_vent_check', phase: 'deep', weight: 6, unique: true, genre: 'survival',
      title: '深寒夜例行巡查排除阳台的微弱结霜隐患',
      text: '趁霜层还薄及时刮净擦干并补上一条吸水棉布，避免凝水结冰顶开密封胶，安全屋防线依旧牢不可破。',
      choices: [
        { label: '顺势把全屋门窗胶条细细过一遍', apply: { roomTemp: 3, hp: 8, san: 24 } },
        { label: '记录本次除霜周期留作长期经验', apply: { roomTemp: 2, battery: 6, san: 24 } }
      ]
    },
    {
      id: 'ev_sp_deep_lantern_photo', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '夜里整栋楼不约而同亮起窗台暖灯的大合照',
      text: '从对面天台望过来，十几扇窗格齐齐闪烁着橘黄色的柔光，像漆黑大海上一座永不沉没的温暖灯塔群。',
      choices: [
        { label: '把自家小夜灯调至最柔和温暖一档', apply: { reputation: 28, hygge: 36, san: 32 } },
        { label: '把这张珍贵的光海截图设为手机壁纸', apply: { reputation: 22, hygge: 38, san: 34 } }
      ]
    },
    {
      id: 'ev_sp_deep_clear_aurora', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '冰原夜空尽头掠过的那一抹柔粉曙光云带',
      text: '云层不再厚重如铁，天际边透出一线极轻盈的粉紫色光彩，那是大自然悄悄寄来的第一封无声春信。',
      choices: [
        { label: '静静注视天际记下光带消散方位', apply: { causeProgress: 9, san: 30 } },
        { label: '笑着在心里默数即将到来的晴天', apply: { hygge: 36, san: 34, causeProgress: 4 } }
      ]
    },

    // === 极寒期：暖屋归巢与新岁晴光（6 个）===
    {
      id: 'ev_sp_extreme_first_breeze', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '推开一条小窗缝涌进来的微凉清甜春风',
      text: '这一次的风不再像刀子一样刮脸，而是带着雪融后泥土和松针的清香，轻轻拂过你那盆已经抽高的小薄荷。',
      choices: [
        { label: '深呼吸三口把这份清新装满肺腑', apply: { hygge: 40, san: 38, hp: 12 } },
        { label: '摘两片嫩薄荷叶泡杯庆功热茶', apply: { hygge: 42, san: 38, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_sp_extreme_rooftop_cheer', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '太阳跃出雪山脊线时整栋楼的欢呼回响',
      text: '不知谁先在阳台喊了一句天晴啦，紧接着上下十几层纷纷推窗挥手，久违的温暖笑声在冰川上空久久回荡。',
      choices: [
        { label: '挥着温暖毛巾大声回应大家的好消息', apply: { reputation: 36, hygge: 40, san: 36 } },
        { label: '静静微笑把这一幕刻进心底深处', apply: { reputation: 28, hygge: 42, san: 38 } }
      ]
    },
    {
      id: 'ev_sp_extreme_melting_stream', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '楼下花坛积雪边淌出的第一股细碎春水声',
      text: '叮咚叮咚，像有人轻轻拨动了冰晶琴弦。冬天的厚壳正在一片片褪去，生机正顺着阳光重新铺满大地。',
      choices: [
        { label: '靠着阳台上晒会儿久违的真太阳', apply: { hygge: 42, san: 40, hp: 10 } },
        { label: '顺手把冬日厚毯抱出来透透暖风', apply: { hygge: 40, san: 38, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_sp_extreme_chronicle_seal', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '把七百余篇风雪见闻整齐收束进终章档案',
      text: '从筹备期的精打细算，到极寒夜的守望相助，每一页都写满了你的从容与智慧。这本暖屋传奇终于圆满合卷。',
      choices: [
        { label: '郑重盖上冰原春信与暖屋守护印章', apply: { reputation: 30, hygge: 40, san: 38, causeProgress: 6 } },
        { label: '将避寒心法整理好分享给整座社区', apply: { reputation: 36, causeProgress: 8, san: 36 } }
      ]
    },
    {
      id: 'ev_sp_extreme_spring_tea', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '社区小花园融雪后摆开的第一桌迎春茶席',
      text: '阳光暖烘烘地洒在每个人发梢，大家笑着举起茶杯，感谢那些风雪里从未熄灭过的善意、勇气与灯火。',
      choices: [
        { label: '端出自家珍藏的桂花酒酿与大家同欢', apply: { food: -2, reputation: 38, hygge: 42, san: 38 } },
        { label: '捧着热茶笑着倾听每个人的劫后重逢', apply: { reputation: 32, hygge: 40, san: 38 } }
      ]
    },
    {
      id: 'ev_sp_extreme_new_horizon', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '暖屋归巢之后迎来的第一轮万里晴空',
      text: '雪山泛着耀眼金光，微风吹动窗边新绿。你带着满心温暖与笃定，轻轻翻开了属于崭新季节的第一页。',
      choices: [
        { label: '微笑着拥抱阳光灿烂的新生活', apply: { hygge: 44, san: 40, hp: 12 } },
        { label: '把所有温柔回忆珍藏为永恒微光', apply: { hygge: 42, san: 42, reputation: 22 } }
      ]
    }
  ];

  HC3.EVENTS.push(...SPRING_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
