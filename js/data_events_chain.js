// 《寒潮末日模拟器 v4.5》32 个多流派连锁旗标与五轴异能进化剧情库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const CHAIN_EVENTS = [
    // === 1. 重生打脸与因果清算连锁 ===
    {
      id: 'ev_c_ex_revenge', phase: 'mid', weight: 7, unique: true, genre: 'slap',
      title: '雪夜门禁：昔日讨债亲戚的哭嚎',
      text: '防爆门监控里，那个寒潮前嘲笑你囤货傻逼的亲戚正抱着发霉饼干袋在楼道发抖，疯狂拍打 1802 门板喊你开门讲亲情。',
      choices: [
        { label: '隔门外放老式涮羊肉沸腾音频，反手静音拉黑', apply: { san: 18, hygge: 22, neighborHate: 8, groupFlex: 1, flag: 'ex_family_shattered' } },
        { label: '甩出一盒过期罐头换他手里的铜线圈与情报', apply: { san: 10, items: ['copper_coil', 'clue_fragment'], flag: 'ex_family_traded' } },
        { label: '全程冷眼不开门，默默记下他身后的跟班', apply: { san: 12, moleClue: 1, flag: 'ex_family_watched' } }
      ]
    },
    {
      id: 'ev_c_container_feud', phase: 'mid', weight: 7, unique: true, genre: 'slap',
      title: '冷链集装箱旧账：谁动了你的货',
      text: '货运站的旧相识通过短波偷偷告诉你，当初试图截胡你那批大宗和牛与罐头的黄牛头子，如今正躲在地下车库冻得啃皮带。',
      choices: [
        { label: '带保温食盒走一趟，当面炫完热汤收编他手下', apply: { san: 20, hygge: 16, faction: { hearth: 15 }, items: ['wagyu'], flag: 'container_boss_owned' } },
        { label: '匿名把坐标挂进黑市换走一批工业电池', apply: { san: 14, items: ['battery', 'steel_plate'], flag: 'container_bounty' } },
        { label: '留一线生路，让他以后专门替你跑腿盯梢', apply: { moleClue: 1, faction: { shield: 8 }, cash: 2500, flag: 'container_informant' } }
      ]
    },
    {
      id: 'ev_c_captain_exposed', phase: 'deep', weight: 7, unique: true, genre: 'slap',
      title: '业委会队长翻车夜',
      text: '曾经高喊统一分配物资的队长被监控拍到偷偷往地下室搬运私藏柴油与香烟。群里瞬间安静得连呼吸都能听见。',
      choices: [
        { label: '甩出高清截图全楼直播，彻底粉碎他的权威', apply: { san: 24, hygge: 20, neighborHate: -22, groupFlex: 1, faction: { hearth: 20 }, flag: 'captain_fallen' } },
        { label: '私下拿截图敲诈，逼他交出所有门禁钥匙与pcb板', apply: { cash: 4200, items: ['pcb_board', 'keycard'], san: 14, flag: 'captain_extorted' } },
        { label: '默许他自乱阵脚，借机顺走他的备用储水桶', apply: { water: 28, food: 18, san: 10, flag: 'captain_looted' } }
      ]
    },
    {
      id: 'ev_c_rival_baited', phase: 'deep', weight: 8, unique: true, genre: 'slap',
      title: '反杀局：假灯诱敌空屋戏码',
      text: '门外热成像捕捉到宿敌踩点小队沿着走廊摸来。你提前在隔壁空屋布置了假炉火和旧棉服模特，只等他们往口袋里钻。',
      choices: [
        { label: '遥控爆闪警笛加滚油陷阱，一锅端走装备', apply: { san: 22, hygge: 18, items: ['steel_plate', 'diesel_can'], cash: 3600, flag: 'rival_angered' } },
        { label: '放出假情报引他们去撞铁盾残部巡逻队', apply: { faction: { shield: 18 }, neighborHate: -15, san: 16, flag: 'rival_framed' } },
        { label: '静默记录他们的对讲机频段，留作长期筹码', apply: { moleClue: 1, items: ['clue_fragment'], san: 12, flag: 'rival_tracked' } }
      ]
    },
    {
      id: 'ev_c_mole_sting', phase: 'deep', weight: 7, unique: true, genre: 'slap',
      title: '收网行动：双面电表钓鱼',
      text: '你故意在深夜把阳台暖灯调亮三分钟，同时盯着楼道暗格。不到十秒，一只戴着露指手套的手就伸向了你的电表箱。',
      choices: [
        { label: '立刻通电警报抓个正着，全楼广播点名', apply: { moleClue: 2, neighborHate: -20, san: 20, hygge: 14, flag: 'mole_caught' } },
        { label: '往他口袋里塞枚假芯片，反钓幕后上线', apply: { items: ['black_box', 'clue_fragment'], san: 16, flag: 'mole_double_agent' } },
        { label: '录下铁证后关门泡茶，坐看他们狗咬狗', apply: { hygge: 18, san: 12, moleClue: 1, flag: 'mole_exposed_quiet' } }
      ]
    },
    {
      id: 'ev_c_group_worship', phase: 'extreme', weight: 7, unique: true, genre: 'slap',
      title: '业主群反转：全楼排队求租保温角',
      text: '极寒进入最残酷阶段，曾经骂你自私的人如今排着队发语音求你卖半碗热水，甚至有人开价两张金卡只求靠你家外墙蹲一宿。',
      choices: [
        { label: '立下铁律：用铜线、电池和实证线索明码标价', apply: { cash: 6500, items: ['copper_coil', 'clue_fragment'], faction: { hearth: 12 }, san: 18, flag: 'bunker_king' } },
        { label: '仅对外放行老实邻居，建立自己的楼道护卫队', apply: { faction: { hearth: 24, shield: 12 }, neighborHate: -25, san: 22, flag: 'floor_union' } },
        { label: '冷漠闭麦继续涮火锅，享受极致的独狼清静', apply: { hygge: 28, san: 20, neighborHate: 5, flag: 'solitary_god' } }
      ]
    },

    // === 2. 极寒生存与日常治愈反差 ===
    {
      id: 'ev_c_bath_blizzard', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '白毛风拍窗时的泡泡浴',
      text: '室外风速飙到十一级，冰碴子抽打防弹卷帘噼啪作响。你把水温调到 42℃，蒸汽漫过暖光灯带，仿佛身处另一颗星球。',
      choices: [
        { label: '顺手开瓶红酒配离线老电影，拉满度假感', apply: { hygge: 26, san: 22, bodyTemp: 0.8, wet: -50, flag: 'bath_ritual' } },
        { label: '拍张水雾照片发匿名动态，气哭潜在偷窥者', apply: { hygge: 20, san: 18, groupFlex: 1, neighborHate: 6 } },
        { label: '省电快洗，把热水余温拿来烘暖羊毛袜', apply: { battery: 6, san: 14, bodyTemp: 0.6 } }
      ]
    },
    {
      id: 'ev_c_greenhouse_sprout', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '微菜园的第一抹嫩绿',
      text: '全城连一片活着的树叶都找不到了，你阳台的补光水培箱里却静静抽出两片翠绿的小油菜嫩芽，沾着细碎水珠。',
      choices: [
        { label: '晚上直接剪下来下进羊肉火锅，鲜掉眉毛', apply: { food: 18, hygge: 24, san: 20, bodyTemp: 0.5 } },
        { label: '留种扩繁，把阳台打造成小型生态舱', apply: { hygge: 22, san: 18, items: ['veg_pack'], flag: 'eco_pioneer' } },
        { label: '切一片嫩叶给萌宠加餐，共享这份生机', apply: { san: 24, hygge: 20, petEvolve: true } }
      ]
    },
    {
      id: 'ev_c_radio_concert', phase: 'deep', weight: 5, unique: true, genre: 'cozy',
      title: '深夜短波里的无名钢琴曲',
      text: '零下六十度的死寂频率里，突然飘出一阵断断续续却异常温柔的肖邦夜曲，弹琴人似乎也在某间温暖的地下室里守着灯。',
      choices: [
        { label: '回一段敲击摩斯密码的掌声，隔空干杯', apply: { san: 24, hygge: 20, faction: { hearth: 10 }, flag: 'radio_friend' } },
        { label: '顺着信号强弱测算方位，记下隐藏安全点', apply: { items: ['clue_fragment'], san: 12, flag: 'radio_triangulated' } },
        { label: '泡杯热可可闭眼听完整首，彻底放空', apply: { hygge: 26, san: 22, energy: 15 } }
      ]
    },
    {
      id: 'ev_c_coffee_roast', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '停电夜的手磨咖啡香',
      text: '你拆开真空锡箔袋，焦糖与坚果香气瞬间塞满整间安全屋。门缝外的空气估计冷得能冻碎石头，而你手里正握着滚烫白瓷杯。',
      choices: [
        { label: '顺手烤两片厚切吐司，把早餐吃出仪式感', apply: { food: 12, hygge: 20, san: 16, energy: 12 } },
        { label: '留半杯倒进保温壶，准备给下次外勤续命', apply: { items: ['cocoa'], san: 12, bodyTemp: 0.4 } },
        { label: '录下倒咖啡的白噪音存进离线硬盘循环放', apply: { hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_c_aurora_window', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极光压城：冰面上的翡翠瀑布',
      text: '地磁暴掀起的极光竟然低垂到高楼天台上方，绿紫相间的绸带把整座冰封城市照得像一座沉默的水晶宫殿。',
      choices: [
        { label: '架起手机延时摄影，把这绝景封存为纪念', apply: { san: 25, hygge: 25, flag: 'aurora_witness' } },
        { label: '趁磁暴掩护溜出短波暗码联络神秘买家', apply: { unlockAuction: true, cash: 4000, san: 12 } },
        { label: '把暖气调高两度，靠着落地窗看完整场天象', apply: { hygge: 28, bodyTemp: 0.6, san: 20 } }
      ]
    },
    {
      id: 'ev_c_snow_sculpture', phase: 'early', weight: 5, unique: true, genre: 'cozy',
      title: '阳台冰雕小卫士',
      text: '风雪暂歇的午后，你发现窗台外侧厚厚的积雪竟然被吹成了一只蹲坐的小猫轮廓，耳朵尖还泛着夕阳余晖。',
      choices: [
        { label: '给它扣个废旧毛线帽，当成屋外的吉祥物', apply: { san: 16, hygge: 16, adoptPet: true } },
        { label: '挖下干净雪块滤水存进储水桶', apply: { water: 26, san: 8 } },
        { label: '趁光线好排查一圈密封条漏不漏风', apply: { roomTemp: 2, san: 10 } }
      ]
    },

    // === 3. 萌宠进化与温暖羁绊 ===
    {
      id: 'ev_c_pet_key_fetch', phase: 'mid', weight: 6, unique: true, genre: 'pet',
      title: '毛孩子叼回来的黄铜钥匙',
      text: '你的伙伴用湿漉漉的鼻子蹭开你的拖鞋，吐出一枚沾满霜雪的黄铜钥匙，上面刻着地下配电间暗格的编号。',
      choices: [
        { label: '趁夜顺着暗格摸进去，搬走尘封的应急物资', apply: { items: ['battery', 'copper_coil', 'clue_fragment'], san: 16, adoptPet: true, flag: 'pet_treasure' } },
        { label: '立刻奖励半块煎牛肉，夸它是全楼最聪明小宝贝', apply: { petEvolve: true, hygge: 22, san: 24, adoptPet: true } },
        { label: '先擦干净藏起来，等极寒后期再安全启封', apply: { cash: 3200, san: 14, adoptPet: true } }
      ]
    },
    {
      id: 'ev_c_pet_warn_raid', phase: 'deep', weight: 7, unique: true, genre: 'pet',
      title: '午夜低吼：提前十分钟的警报',
      text: '还没等监控发出震动，小家伙突然全身毛发炸起，死死盯着通风管道与大门猫眼。果然，几道鬼祟身影正拿着撬棍靠近。',
      choices: [
        { label: '抢先开启门外高压陷阱，打他们个措手不及', apply: { neighborHate: -18, san: 20, hygge: 14, items: ['pork_can'], flag: 'pet_guard_win' } },
        { label: '全屋熄灯制造空屋假象，冷眼看他们扑空内讧', apply: { neighborHate: -12, san: 16, moleClue: 1 } },
        { label: '让觉醒的伙伴低吼震慑，直接吓瘫领头的', apply: { petEvolve: true, san: 24, faction: { hearth: 10 }, neighborHate: -20 } }
      ]
    },
    {
      id: 'ev_c_pet_frost_coat', phase: 'extreme', weight: 6, unique: true, genre: 'pet',
      title: '极寒灵光：绒毛里的微弱暖意',
      text: '零下六十五度的夜里，你伸手抚摸睡在脚边的毛孩子，却惊讶地发现它周身竟散发出像热水袋一样恒定的微温与淡淡星光。',
      choices: [
        { label: '喂它一枚异常髓核试探共鸣，完成终极进化', apply: { petEvolve: true, mutation: 8, san: 18, hygge: 24, awakenRandom: true } },
        { label: '温柔给它盖好厚绒毯，只愿彼此平平安安', apply: { hygge: 28, san: 24, bodyTemp: 0.7 } },
        { label: '记下这异常生理反应，作为破译寒潮的活体样本', apply: { items: ['clue_fragment'], san: 12, flag: 'pet_anomaly_note' } }
      ]
    },

    // === 4. 五轴异能纯净与畸变分支 ===
    {
      id: 'ev_c_ab_frost_pure', phase: 'mid', weight: 6, unique: true, genre: 'anomaly',
      title: '凝霜冥想：掌控寒冷而非恐惧它',
      text: '窗玻璃上的冰花突然顺着你的呼吸排布出完美的几何六边形。你第一次感觉到，刺骨的低温竟然像一只温顺的猎犬。',
      choices: [
        { label: '走纯净掌控路线，用精神锁住室温平衡', apply: { san: 18, roomTemp: 3, bodyLoad: 6, awakenRandom: true, flag: 'axis_pure_frost' } },
        { label: '强行吞噬寒气加速进化，哪怕指尖短暂青紫', apply: { mutation: 18, bodyLoad: 14, san: -6, items: ['anomaly_core'], flag: 'axis_distort_frost' } },
        { label: '收束力量喝口热茶，保持人类应有的节奏', apply: { hygge: 18, san: 16 } }
      ]
    },
    {
      id: 'ev_c_ab_time_echo', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '静滞回响：冻结三秒的茶雾',
      text: '你打了个响指，空中飘散的红茶热气竟然违背物理规律般静止了整整三秒，连门外坠落的冰锥都悬在半空。',
      choices: [
        { label: '将这三秒用来精细修复电路板与储能墙', apply: { battery: 22, items: ['pcb_board'], san: 14, flag: 'time_crafter' } },
        { label: '强行拓展时滞领域，承受耳鸣与畸变风险', apply: { mutation: 20, san: -8, awakenRandom: true, items: ['anomaly_core'] } },
        { label: '只拿来留住滚烫红酒最香醇的那一瞬', apply: { hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_c_ab_glutton_core', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '饕餮低语：吞噬异象的冲动',
      text: '桌面上的异常结晶正随着你的心跳发出微弱共振，脑海深处响起一个诱人的声音：只要吞下它，连零下八十度也伤不了你分毫。',
      choices: [
        { label: '狠心直接吸收，向永夜新神之路迈进', apply: { mutation: 24, bodyLoad: 18, san: -10, hp: 15, bodyTemp: 1.0, flag: 'glutton_pact' } },
        { label: '封存进铅盒送给零度观测会换取高额秘宝', apply: { faction: { zero: 22 }, cash: 5500, items: ['black_box'], san: 12 } },
        { label: '用理性死死压制渴望，扔进工作台当燃料', apply: { battery: 28, san: 18, hygge: 10 } }
      ]
    },
    {
      id: 'ev_c_ab_sense_net', phase: 'mid', weight: 6, unique: true, genre: 'anomaly',
      title: '回声共鸣：听见整栋楼的心跳',
      text: '闭上眼后，你的听觉顺着金属暖气管迅速蔓延：十七楼的争吵、十三楼的哭泣、地下室某个急促的敲击摩斯码全部清晰无比。',
      choices: [
        { label: '精准锁定内鬼房间与暗藏的无线电中继', apply: { moleClue: 2, san: 14, items: ['clue_fragment'] } },
        { label: '屏蔽杂音只保留门外十米警戒圈，安心睡觉', apply: { hygge: 20, san: 20, energy: 15 } },
        { label: '逆向追踪地下室的异常低频信号源', apply: { items: ['anomaly_core'], mutation: 10, san: 6 } }
      ]
    },
    {
      id: 'ev_c_ab_mutation_mirror', phase: 'extreme', weight: 6, unique: true, genre: 'anomaly',
      title: '镜中霜纹：你还是原来的你吗',
      text: '洗完澡擦干雾气，镜子里你的瞳孔边缘竟然泛着淡淡的冰蓝色环纹。每一次呼吸，嘴角吐出的白雾都带着微弱荧光。',
      choices: [
        { label: '坦然拥抱蜕变，将这份力量作为新纪元加冕', apply: { mutation: 22, san: 10, awakenRandom: true, flag: 'embrace_new_self' } },
        { label: '用热毛巾敷脸并大口吃热食，锚定人性温度', apply: { mutation: -8, hygge: 22, san: 24, bodyTemp: 0.7 } },
        { label: '记下身体变化参数，寄希望于彻底破译真相', apply: { items: ['clue_fragment', 'black_box'], san: 12 } }
      ]
    },

    // === 5. 真相线、黑市拍卖与势力终局博弈 ===
    {
      id: 'ev_c_auction_vip', phase: 'mid', weight: 7, unique: true, genre: 'faction',
      title: '漆黑信封：地下蒙面拍卖会密函',
      text: '一份用火漆封印的黑色邀请函被人从门缝塞了进来，上面写着今晚子时地铁废弃站台的加密口令，附带一行小字：仅收硬通货。',
      choices: [
        { label: '果断收下密函，立刻解锁地下拍卖会席位', apply: { unlockAuction: true, san: 14, cash: 2200, flag: 'auction_vip' } },
        { label: '顺藤摸瓜查清送信人属于哪股势力', apply: { faction: { zero: 12 }, items: ['clue_fragment'], unlockAuction: true, san: 12 } },
        { label: '假装没看见，偷偷留着口令以防不时之需', apply: { unlockAuction: true, san: 10, neighborHate: -6 } }
      ]
    },
    {
      id: 'ev_c_faction_shield_deal', phase: 'deep', weight: 6, unique: true, genre: 'faction',
      title: '铁盾残部的深夜求援信标',
      text: '穿破旧军大衣的联络员敲响门禁，表示他们正在重建全城唯一的广播基站，急需一批能源或医疗支持，承诺给予最高级别庇护。',
      choices: [
        { label: '慷慨资助一批补给，稳固铁盾残部话语权', apply: { faction: { shield: 26 }, san: 16, items: ['clue_fragment'], flag: 'shield_ally' } },
        { label: '提出对等交易，换走他们的防爆钢板与地图', apply: { items: ['steel_plate', 'pcb_board'], faction: { shield: 12 }, san: 12 } },
        { label: '婉拒结盟但赠送两句诚恳的情报提醒', apply: { faction: { shield: 8, hearth: 10 }, hygge: 14 } }
      ]
    },
    {
      id: 'ev_c_faction_hearth_fest', phase: 'deep', weight: 6, unique: true, genre: 'faction',
      title: '暖炉互助社的地下篝火集市',
      text: '互助社悄悄在防空洞里办了一场只维持两小时的暖光集市，大家戴着厚围巾交换罐头、毛线与旧书，竟久违地响起笑声。',
      choices: [
        { label: '带一壶滚烫奶茶去撑场子，收获全街区声望', apply: { faction: { hearth: 28 }, neighborHate: -18, san: 22, hygge: 20, flag: 'hearth_hero' } },
        { label: '趁机低调扫货一批稀缺工业材料', apply: { items: ['copper_coil', 'battery'], cash: -1200, san: 12 } },
        { label: '站在人群外默默听大家聊天，补充情报后离开', apply: { moleClue: 1, san: 14, hygge: 14 } }
      ]
    },
    {
      id: 'ev_c_faction_zero_riddle', phase: 'extreme', weight: 7, unique: true, genre: 'truth',
      title: '零度观测会的终极命题',
      text: '戴银色面罩的观测员没有敲门，只通过你的对讲机留下一句话：人类之所以冷，是因为忘记了太阳并不是唯一的开关。',
      choices: [
        { label: '与对方展开暗号对谈，强行套出核心黑匣子', apply: { items: ['black_box', 'clue_fragment'], faction: { zero: 20 }, san: 14, flag: 'zero_decoded' } },
        { label: '直接反问对方为何操控极寒，触发对峙警示', apply: { mutation: 12, items: ['anomaly_core'], san: 8, flag: 'zero_defied' } },
        { label: '切断通讯并加固屏蔽层，绝不沦为别人棋子', apply: { san: 20, hygge: 16, doorArmor: 20 } }
      ]
    },
    {
      id: 'ev_c_truth_blackbox_dec', phase: 'extreme', weight: 8, unique: true, genre: 'truth',
      title: '破译高潮：冰封前七十二小时录音',
      text: '当最后一段磁带噪点褪去，里面清晰传出气象总署急促的警报声与倒计时。寒潮并非单纯的天灾，而是一场被掩盖的失控连锁。',
      choices: [
        { label: '全力交叉比对现有线索，冲刺真相最终定性', apply: { items: ['black_box'], san: 20, hygge: 14, flag: 'truth_near' } },
        { label: '将备份加密上传至残存短波网络警醒幸存者', apply: { faction: { hearth: 22, shield: 15 }, san: 24, flag: 'truth_broadcast' } },
        { label: '锁进保险柜作为绝版筹码，先顾好自己一亩三分地', apply: { cash: 6000, hygge: 22, san: 18 } }
      ]
    },

    // === 6. 高压心理压迫、近失与逆转奇遇 ===
    {
      id: 'ev_c_storm_blackout', phase: 'extreme', weight: 6, unique: true, genre: 'survival',
      title: '绝对零度寒峰：停电倒计时',
      text: '地磁暴引发的静电风暴击中了楼顶光伏板，室内照明骤然闪烁两下，墙上的电子温度计跳出刺眼的红字预警。',
      choices: [
        { label: '冷静切换备用储能回路，保住地暖与冷藏', apply: { battery: 12, roomTemp: 3, san: 16, hygge: 12 } },
        { label: '果断点燃蜡烛与便携炉，把温暖守在床边', apply: { co: 10, bodyTemp: 0.6, san: 12, hygge: 14 } },
        { label: '强行顶住寒意检查配电箱，意外发现备用电容', apply: { items: ['pcb_board', 'copper_coil'], battery: 18, bodyTemp: -0.5, san: 10 } }
      ]
    },
    {
      id: 'ev_c_corpse_clue_map', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '雪坑里的旧登山日志',
      text: '你在窗外排水沟边捡到一本冻得硬邦邦的防水日记，最后一页用红笔圈出了地铁站与观测站之间最安全的隐蔽撤离通道。',
      choices: [
        { label: '认真誊录撤离坐标，为下次外出探索上双保险', apply: { items: ['clue_fragment', 'smoke_bomb'], san: 14, flag: 'secret_route' } },
        { label: '按日记线索挖出藏在雪砖后的急救包', apply: { items: ['antibiotic', 'heat_pad'], hp: 10, san: 12 } },
        { label: '合上日记默默致敬，把勇气留给自己', apply: { san: 18, hygge: 10 } }
      ]
    },
    {
      id: 'ev_c_neighbor_peace_offer', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '防爆门外的沉默致歉信',
      text: '曾经跟风在群里阴阳怪气的楼下大爷，颤颤巍巍在门缝塞进两包保存完好的紫菜和一张歪歪扭扭的道歉字条。',
      choices: [
        { label: '回送一包暖宝宝与半盒饼干，收获忠诚眼线', apply: { neighborHate: -20, moleClue: 1, san: 18, hygge: 16, flag: 'peace_made' } },
        { label: '收下物资但保持距离，末日里仁慈要留底线', apply: { food: 12, san: 12, neighborHate: -8 } },
        { label: '顺势托他帮忙盯住三楼那几户的动静', apply: { moleClue: 2, faction: { hearth: 10 }, san: 14 } }
      ]
    },
    {
      id: 'ev_c_whisper_ceiling', phase: 'extreme', weight: 5, unique: true, genre: 'anomaly',
      title: '天花板里的极夜低语',
      text: '凌晨三点，寂静得连心跳都像鼓点。头顶的水管忽然传出若有若无的喃喃低语，声音听起来像极了你自己的嗓音。',
      choices: [
        { label: '立刻戴上降噪耳机放最欢快的老歌冲散诡异', apply: { san: 14, hygge: 16, battery: -3 } },
        { label: '闭眼倾听低语里的数字坐标，赌一把大机缘', apply: { san: -10, mutation: 12, items: ['black_box'] } },
        { label: '猛砸两下暖气管把声音震散，怒骂极寒滚蛋', apply: { san: 8, energy: -6, hygge: 10 } }
      ]
    },
    {
      id: 'ev_c_bulk_secret_bonus', phase: 'early', weight: 6, unique: true, genre: 'slap',
      title: '老字号老板的临别彩蛋',
      text: '极寒前最后一个傍晚，你常去定制热食的老板悄悄发来语音，说关门前多给你塞了两份压箱底秘制红烧肉和一罐热辣油。',
      choices: [
        { label: '厚厚包个红包谢过老板，好运与善意双向奔赴', apply: { items: ['pork_can', 'hotpot_base'], san: 18, hygge: 22, flag: 'chef_blessed' } },
        { label: '顺手把老板的真空封口机和备用燃气买走', apply: { items: ['copper_coil', 'pork_can'], san: 14, cash: -1200 } },
        { label: '拍张热气腾腾的合照发个朋友圈告别旧日', apply: { san: 20, hygge: 20 } }
      ]
    },
    {
      id: 'ev_c_dawn_crack', phase: 'extreme', weight: 6, unique: true, genre: 'truth',
      title: '冰原尽头的第一道金线',
      text: '持续太久的极夜终于出现了一丝肉眼可见的淡金微光。温度计虽然依旧停留在零下六十度，但你知道，最漫长的黑暗已经过去一半。',
      choices: [
        { label: '煮一壶热奶茶面对东方静坐，迎接新生', apply: { san: 26, hygge: 28, bodyTemp: 0.6 } },
        { label: '记录日出夹角推算寒潮拐点，直冲真相', apply: { items: ['clue_fragment'], san: 18, flag: 'dawn_measured' } },
        { label: '趁光线回暖加固大门与陷阱，稳坐钓鱼台', apply: { doorArmor: 25, faction: { hearth: 12 }, san: 18 } }
      ]
    }
  ];

  HC3.EVENTS.push(...CHAIN_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
