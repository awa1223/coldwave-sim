// 《寒潮末日模拟器 v25.5》30 个银霜集市、暖屋匠心与极昼长歌事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const MARKET_EVENTS = [
    // === 筹备期：银霜早市与匠心收纳（6 个）===
    {
      id: 'ev_mk_prep_spice_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老街香料铺配齐的暖冬五香炖料铁罐',
      text: '八角、桂皮、香叶和小茴香被封在密封罐里，店主笑着说冬天炖一锅热汤，整栋楼都能被那股幸福香气馋醒。',
      choices: [
        { label: '收下两罐摆在灶台顺手位置', apply: { cash: -110, food: 6, hygge: 26, san: 20 } },
        { label: '顺带称半斤花椒和冰糖备足', apply: { cash: -150, food: 8, hygge: 30, san: 22 } }
      ]
    },
    {
      id: 'ev_mk_prep_felt_slipper', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '早市手艺摊现缝的羊毛底防滑棉拖',
      text: '踩下去软绵绵又厚实，鞋底还缝了一层防滑纹路，早上从被窝里伸脚落地再也不会被冰凉地板激一激灵。',
      choices: [
        { label: '挑一双最厚实的暖米色款带回家', apply: { cash: -120, hp: 6, hygge: 28, san: 22 } },
        { label: '多备一双客用款随时方便邻居', apply: { cash: -180, reputation: 14, hygge: 28, san: 22 } }
      ]
    },
    {
      id: 'ev_mk_prep_label_roll', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '文具店清仓的防水手写物资标签卷',
      text: '给每罐米面、每箱电池和每盒药品标上日期与优先级，安全屋储藏角瞬间井井有条得像强迫症天堂。',
      choices: [
        { label: '花半小时把所有储物箱贴标归类', apply: { cash: -70, battery: 6, san: 20, hygge: 18 } },
        { label: '顺便绘制一张直观的平面库存卡', apply: { cash: -90, causeProgress: 4, san: 22, hygge: 20 } }
      ]
    },
    {
      id: 'ev_mk_prep_copper_scoop', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金早市捡漏的小号黄铜除霜刮铲',
      text: '厚实耐用还不伤玻璃涂层，遇到窗角薄霜轻轻一推就干干净净，比塑料铲子顺手十倍。',
      choices: [
        { label: '擦亮挂在阳台门把手旁备用', apply: { cash: -80, roomTemp: 2, san: 16 } },
        { label: '顺手把玻璃内框擦得透亮如新', apply: { cash: -80, roomTemp: 1, hygge: 24, san: 18 } }
      ]
    },
    {
      id: 'ev_mk_prep_snow_log', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '旧书摊夹着气象简报的硬壳观测日记',
      text: '前任主人留下的气温曲线字迹工整，最后一页还画着一枚小小的星辰符号，似乎在提示寒潮周期的隐藏规律。',
      choices: [
        { label: '带回家细细比对近十日降温斜率', apply: { cash: -120, causeProgress: 7, san: 18 } },
        { label: '直接接着空白页继续记录今冬变化', apply: { cash: -120, causeProgress: 6, hygge: 20, san: 20 } }
      ]
    },
    {
      id: 'ev_mk_prep_group_order', phase: 'prep', weight: 6, unique: true, genre: 'social',
      title: '社区团购发起的最后一批耐储土豆拼单',
      text: '邻里凑够整袋批发价，沙面黄心土豆个个饱满干净，放在阴凉纸箱里存到开春都没问题。',
      choices: [
        { label: '爽快拼半袋顺便帮大家核对账目', apply: { cash: -140, food: 12, reputation: 18, san: 16 } },
        { label: '主动借出小推车帮邻居送货上门', apply: { cash: -140, food: 10, reputation: 24, hygge: 20 } }
      ]
    },

    // === 初寒期：银霜轻覆与巧手护暖（6 个）===
    {
      id: 'ev_mk_early_pear_soup', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '空气干燥时慢炖出胶质的冰糖雪梨汤',
      text: '清甜润喉又解燥，热腾腾的果香散在客厅里，连吹进门缝的一点点凉意都显得格外清新好闻。',
      choices: [
        { label: '温热喝完一大碗舒舒服服窝沙发', apply: { food: 6, hp: 8, hygge: 28, san: 24 } },
        { label: '留一杯放保温杯里留作睡前润嗓', apply: { food: 4, hp: 10, hygge: 26, san: 24 } }
      ]
    },
    {
      id: 'ev_mk_early_door_hook', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '给玄关加装的免打孔防风外衣晾挂排钩',
      text: '外出沾了雪水的大衣和围巾一进门就能沥干，再也不会把湿气和寒意带进温暖的客厅里。',
      choices: [
        { label: '按使用频率整齐排好帽子与手套', apply: { roomTemp: 1, hygge: 24, san: 20 } },
        { label: '顺带在地上垫好速干吸水小地垫', apply: { roomTemp: 2, hygge: 24, san: 18 } }
      ]
    },
    {
      id: 'ev_mk_early_tea_gift', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '对门小年轻回赠的一小盒手冲挂耳咖啡',
      text: '纸盒上贴着一句可爱便签：谢谢你昨天帮忙收快递呀，早起降温的时候来一杯提神又暖手！',
      choices: [
        { label: '立刻冲一杯香喷喷的拿铁配早点', apply: { reputation: 18, hygge: 30, san: 26 } },
        { label: '在群里发个开心表情包互相道安', apply: { reputation: 24, hygge: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_mk_early_cheese_trade', phase: 'early', weight: 6, unique: true, genre: 'trade',
      title: '隔壁厨艺达人用自制蒜香黄油换电池',
      text: '黄油抹在烤脆的面包边上能香得人直眯眼，对方笑着说手里刚好余了两盒，换几节应急电池简直双赢。',
      choices: [
        { label: '痛快成交顺便多赠一包小苏打', apply: { battery: -3, food: 8, reputation: 22, hygge: 26 } },
        { label: '回家立刻烤两片热面包大快朵颐', apply: { battery: -3, food: 10, hygge: 30, san: 24 } }
      ]
    },
    {
      id: 'ev_mk_early_frost_pattern', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '阳台玻璃上异常规整的六边形冰晶阵列',
      text: '不同于寻常凌乱的霜花，这些冰晶像极了精密的微型蜂巢，你在观测日记里认真画下它们的几何夹角。',
      choices: [
        { label: '结合气压波动分析高空水汽来源', apply: { causeProgress: 7, san: 20 } },
        { label: '静静欣赏这份大自然的微型雕塑', apply: { hygge: 26, san: 24, causeProgress: 3 } }
      ]
    },
    {
      id: 'ev_mk_early_cable_tidy', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '重新规整客厅取暖器与照明线缆走位',
      text: '去掉多余缠绕，垫高插排远离地面潮气，用电器运行安静又安全，心里踏实得像加装了一道隐形盾牌。',
      choices: [
        { label: '逐一测温确保所有接口清爽不发烫', apply: { battery: 10, hp: 6, san: 20 } },
        { label: '顺便把应急小夜灯摆到顺手触达处', apply: { battery: 8, hygge: 24, san: 20 } }
      ]
    },

    // === 中寒期：集市余温与匠心造物（6 个）===
    {
      id: 'ev_mk_mid_radish_cake', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '平底锅煎出金黄脆边的腊味白萝卜糕',
      text: '外表酥脆咔嚓响，里面绵软清甜带着腊肉焦香。窗外雪花漫天飞舞，屋内这口热乎滋味简直无敌。',
      choices: [
        { label: '配一碟辣酱热茶享受慢节奏午餐', apply: { food: 10, hp: 10, hygge: 34, san: 28 } },
        { label: '多煎两块用油纸包好送给楼下保安', apply: { food: 6, reputation: 26, hygge: 30, san: 26 } }
      ]
    },
    {
      id: 'ev_mk_mid_craft_lantern', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '用废弃玻璃罐与铝箔改制的聚光小暖灯',
      text: '小小的 LED 灯珠经过弧面反光后亮度直接翻倍，耗电却只有原先一半，既省能源又温柔护眼。',
      choices: [
        { label: '多做两盏摆在玄关与卫生间转角', apply: { battery: 14, hygge: 26, san: 22 } },
        { label: '把制作步骤画成草图发给邻里群', apply: { battery: 10, reputation: 26, hygge: 24, san: 22 } }
      ]
    },
    {
      id: 'ev_mk_mid_snow_market', phase: 'mid', weight: 6, unique: true, genre: 'trade',
      title: '小区连廊周末开张的半小时静音易物角',
      text: '大家不喊价不争抢，轻轻放下自己富余的小物件，换走刚好急需的物资，氛围温柔得像雪夜童话市集。',
      choices: [
        { label: '用富余零钱换回一批耐放黑豆核桃', apply: { cash: -130, food: 12, reputation: 20, hygge: 28 } },
        { label: '拿多余暖贴换来一本厚厚的旅行画册', apply: { reputation: 22, hygge: 34, san: 30 } }
      ]
    },
    {
      id: 'ev_mk_mid_radio_chorus', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '午后收音机点播台念出本楼邻居的祝福',
      text: '电波里突然响起熟悉的小区名，主持人笑着读出大家相互鼓励的留言，窗外的寒风似乎在这一秒柔和下来。',
      choices: [
        { label: '立刻在业主群里截图报喜一起欢呼', apply: { reputation: 28, hygge: 32, san: 28 } },
        { label: '安静微笑把这句温暖祝福记进日记', apply: { hygge: 34, san: 32, reputation: 16 } }
      ]
    },
    {
      id: 'ev_mk_mid_compass_drift', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '桌面小罗盘在暴雪前夜出现的轻微偏摆',
      text: '指针稳定地偏向东侧两度又缓缓回正，你结合气象简报推测高空电磁扰动正与寒潮主槽产生微妙共振。',
      choices: [
        { label: '详细记录偏摆幅度与精确时间戳', apply: { causeProgress: 9, san: 24 } },
        { label: '顺手把电子设备放回金属防扰盒', apply: { causeProgress: 6, battery: 10, san: 22 } }
      ]
    },
    {
      id: 'ev_mk_mid_scarf_mending', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '在台灯暖圈下细细缝好松线羊绒围巾',
      text: '一针一线稳稳当当，窗外寒气厚重，屋里却安静而治愈。修好的围巾软乎乎贴着脖颈，满心都是踏实。',
      choices: [
        { label: '收好针线顺便煮一小杯热桂圆茶', apply: { hygge: 34, san: 30, hp: 6 } },
        { label: '把衣柜里冬季小配件顺手叠整齐', apply: { hygge: 30, san: 28, roomTemp: 1 } }
      ]
    },

    // === 深寒期：极昼长歌与守望相伴（6 个）===
    {
      id: 'ev_mk_deep_congee_pot', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '深寒清晨咕嘟熬成绵密金汤的小米南瓜粥',
      text: '勺子一舀拉出温润柔滑的金色弧度，热气扑在脸上暖烘烘的，整个人仿佛被柔软阳光从里到外抱了个满怀。',
      choices: [
        { label: '搭配脆脆小咸菜慢吞吞享用早餐', apply: { food: 10, hp: 14, hygge: 36, san: 32 } },
        { label: '分一小碗装进保温杯随时暖口暖胃', apply: { food: 8, hp: 12, hygge: 36, san: 30 } }
      ]
    },
    {
      id: 'ev_mk_deep_thermal_curtain', phase: 'deep', weight: 6, unique: true, genre: 'survival',
      title: '深寒峰值夜给北窗加挂的临时隔热毡布',
      text: '双层防线立竿见影，用手背贴近窗沿几乎感受不到冷空气回流，室温稳稳锁在让人想穿薄毛衣的舒适区间。',
      choices: [
        { label: '趁势检查客厅踢脚线缝隙是否严实', apply: { roomTemp: 3, hp: 10, san: 26 } },
        { label: '把多余毛毡卷收妥留给下轮排查', apply: { roomTemp: 2, battery: 8, san: 24 } }
      ]
    },
    {
      id: 'ev_mk_deep_song_share', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '楼内互助群发起的暖心纯音乐歌单共享',
      text: '木吉他、八音盒和雨夜钢琴一首接一首，大家隔着厚厚门窗共享同一种安静力量，焦虑早已被悄悄融化。',
      choices: [
        { label: '推荐一首自己最爱的温柔轻音乐', apply: { reputation: 28, hygge: 36, san: 32 } },
        { label: '闭上眼睛跟着舒缓旋律深度放松', apply: { hygge: 38, san: 34, hp: 8 } }
      ]
    },
    {
      id: 'ev_mk_deep_star_pulse', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '极寒晴夜观测到的一次干净清爽流星雨',
      text: '银白光弧划破墨蓝天幕，在冰封的群山上方悄然消散。你记录下大气透明度的剧烈回升，这是好兆头。',
      choices: [
        { label: '把亮度与落向记进极寒核心档案', apply: { causeProgress: 10, san: 30 } },
        { label: '微笑着对着流星许下平安春暖心愿', apply: { hygge: 38, san: 36, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_mk_deep_cookie_jar', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '铁罐最底角藏着的一小盒黄油曲奇饼干',
      text: '酥松香甜的味道瞬间勾起所有晴朗秋日的记忆，配一口微苦热红茶，幸福感轻而易举就溢满了整间屋子。',
      choices: [
        { label: '悠闲品尝三块当作深寒夜专属奖励', apply: { food: 6, hygge: 38, san: 34 } },
        { label: '小心封好打算等到天晴那天再分享', apply: { food: 4, reputation: 18, hygge: 34, san: 32 } }
      ]
    },
    {
      id: 'ev_mk_deep_neighbor_knock', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '门口响起三声轻柔约定暗号与热豆浆声',
      text: '邻居小声喊了一句早上好，等你开门时地上已放着两杯热腾腾的现磨豆浆，冒着白雾仿佛一朵暖融融的小云。',
      choices: [
        { label: '回赠一小袋脆红薯干表达满满心意', apply: { food: 6, reputation: 30, hygge: 36, san: 32 } },
        { label: '趁热一口喝光从嗓子暖到脚尖', apply: { food: 8, hp: 10, hygge: 38, san: 32 } }
      ]
    },

    // === 极寒期：极昼长歌与盛大迎春（6 个）===
    {
      id: 'ev_mk_extreme_sun_patch', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '久违的灿烂正午阳光铺满整张木质餐桌',
      text: '灰白厚云彻底退散，金色光束把水杯照得晶莹剔透。你把双手伸进暖光里晒了好久，眉眼弯得像初升新月。',
      choices: [
        { label: '安静泡壶清茶沐浴在满屋暖阳里', apply: { hygge: 42, san: 40, hp: 12 } },
        { label: '顺手把冬日厚被抱到阳光下晒蓬松', apply: { hygge: 40, san: 38, roomTemp: 2 } }
      ]
    },
    {
      id: 'ev_mk_extreme_square_fair', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '小区广场融雪后重启的第一场邻里小市集',
      text: '大家把各自珍藏的果酱、茶包、手工围巾和绿植摆满长桌，彼此拥抱欢笑，寒冬的隔阂在阳光下彻底消散。',
      choices: [
        { label: '热情分享自家熬制的暖冬五香炖料', apply: { reputation: 38, hygge: 40, san: 38 } },
        { label: '逛完整圈收获满满笑声与春日祝福', apply: { reputation: 32, hygge: 42, san: 38 } }
      ]
    },
    {
      id: 'ev_mk_extreme_clear_signal', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '全频段广播恢复后传来的欢快春分序曲',
      text: '再也没有断断续续的电流沙声，清亮温暖的旋律像一股泉水流淌过整座城市，宣告着极寒时代正式翻篇。',
      choices: [
        { label: '把收音机音量调大让客厅充满生机', apply: { hygge: 42, san: 40, causeProgress: 6 } },
        { label: '在观测日记最后一页郑重盖上晴印', apply: { reputation: 28, causeProgress: 8, san: 38 } }
      ]
    },
    {
      id: 'ev_mk_extreme_ice_bridge', phase: 'extreme', weight: 6, unique: true, genre: 'survival',
      title: '社区志愿者齐心协力清空最后一段冰坡',
      text: '铁锹清脆作响，阳光照在每个人额头晶亮的汗珠上。打通的那一刻，大伙儿击掌大笑，畅快得无以复加。',
      choices: [
        { label: '递上热腾腾的姜茶帮大伙儿解乏', apply: { reputation: 36, hp: 10, hygge: 38, san: 36 } },
        { label: '一同把警示牌收好迎接畅通新路', apply: { reputation: 34, hygge: 38, san: 36 } }
      ]
    },
    {
      id: 'ev_mk_extreme_balcony_bloom', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台薄荷抽出饱满新枝迎接第一阵暖风',
      text: '翠绿的叶片在清澈日光下微微发光，散发出清爽宜人的生命香气，仿佛亲口说着：欢迎回到温暖人间！',
      choices: [
        { label: '轻轻剪下两枝插在透明小玻璃瓶里', apply: { hygge: 44, san: 40 } },
        { label: '笑着给窗外晴朗天空拍一张大合影', apply: { hygge: 42, san: 42, reputation: 18 } }
      ]
    },
    {
      id: 'ev_mk_extreme_long_song', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极昼长歌尾声里那一盏永远温热的回家灯',
      text: '无论曾走过多少漫长风雪，这间亲手守护的小小暖屋永远亮着柔光。你微笑着合上手账，心头满是欢喜与从容。',
      choices: [
        { label: '满怀期待迎接灿烂明亮的新篇章', apply: { hygge: 44, san: 42, hp: 12 } },
        { label: '把所有闪亮时光珍藏成永恒勋章', apply: { hygge: 42, san: 42, reputation: 22 } }
      ]
    }
  ];

  HC3.EVENTS.push(...MARKET_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
