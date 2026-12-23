// 《寒潮末日模拟器 v29.5》30 个暖屋长明、冰原星火与春潮前奏事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const SOLACE_EVENTS = [
    // === 筹备期：暖屋长明与备战小确幸（6 个）===
    {
      id: 'ev_sl_prep_brass_wick', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '老五金铺顺手囤下的双卷纯棉灯芯与密封煤油',
      text: '店主大爷提醒说再好的油灯也怕断芯，多备两卷放在防潮铁盒里，极夜里那一点琥珀光就能稳稳亮到开春。',
      choices: [
        { label: '连灯芯带备用玻璃罩一起收齐', apply: { cash: -95, roomTemp: 1, hygge: 28, san: 22 } },
        { label: '再多加一小桶精炼无味灯油', apply: { cash: -140, roomTemp: 2, battery: 6, hygge: 30 } }
      ]
    },
    {
      id: 'ev_sl_prep_dried_orange', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '果干店现烤的厚切冰糖香橙片礼罐',
      text: '拧开盖子就是清甜醒神的柑橘香气，泡在热水里或者丢进红茶壶，整间小屋瞬间有了冬日小茶馆的惬意味儿。',
      choices: [
        { label: '挑两大罐放进窗边茶盘旁', apply: { cash: -90, food: 5, hygge: 30, san: 24 } },
        { label: '多备一罐肉桂苹果片混着泡饮', apply: { cash: -120, food: 7, hygge: 34, san: 26 } }
      ]
    },
    {
      id: 'ev_sl_prep_door_latch', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '顺手加固的静音双舌黄铜防风插销',
      text: '咔嗒一声稳稳落槽，不仅门缝不再被北风吹得轻晃，连独自在家时的心理安全感都一下子拉满了。',
      choices: [
        { label: '仔细拧紧螺丝给入户门加装', apply: { cash: -110, roomTemp: 2, san: 24 } },
        { label: '连阳台内门也顺手配上一副', apply: { cash: -155, roomTemp: 3, san: 26, hygge: 20 } }
      ]
    },
    {
      id: 'ev_sl_prep_mint_plant', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '花市末尾抱回来的耐阴小盆薄荷与迷迭香',
      text: '摆在阳光最好的内窗台上，哪怕外面雪花飞舞，屋里还有一抹鲜活嫩绿陪伴着你，心情莫名踏实明亮。',
      choices: [
        { label: '擦净花盆稳稳摆在书桌一角', apply: { cash: -75, hygge: 32, san: 26 } },
        { label: '顺带带一袋轻便营养土备着换盆', apply: { cash: -95, food: 2, hygge: 34, san: 26 } }
      ]
    },
    {
      id: 'ev_sl_prep_map_tubes', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '书店特价处理的防水纸筒与全市地形折图',
      text: '上面清清楚楚标着地势高低、变电站和地下掩体分布，塞进抽屉里心里立刻有了一张清晰的底牌。',
      choices: [
        { label: '先用荧光笔圈出附近三处避风点', apply: { cash: -80, causeProgress: 7, san: 20 } },
        { label: '顺便买一套彩笔做颜色分级标注', apply: { cash: -100, causeProgress: 9, hygge: 20, san: 22 } }
      ]
    },
    {
      id: 'ev_sl_prep_down_quilt', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '家纺清仓淘到的高蓬松鹅绒加厚冬被',
      text: '轻轻一抖就鼓起来像一团温暖白云，钻进去三秒钟就暖透全身，让人忍不住期待雪夜赖床的幸福感。',
      choices: [
        { label: '立刻套上软糯磨毛被罩铺好床', apply: { cash: -240, roomTemp: 3, hp: 10, hygge: 38, san: 26 } },
        { label: '顺带再配一对法兰绒保暖枕套', apply: { cash: -280, roomTemp: 4, hp: 12, hygge: 42, san: 28 } }
      ]
    },

    // === 初寒降临：暖灯初照与冰原微光（6 个）===
    {
      id: 'ev_sl_early_first_frost_art', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '清晨玻璃角绽开的第一簇羽状冰窗花',
      text: '晶莹剔透的冰枝在晨光里折射出细碎蓝白光点，你端着热茶站在安全距离欣赏这份大自然限定画作。',
      choices: [
        { label: '把窗花轮廓临摹进暖冬手札', apply: { hygge: 30, san: 26 } },
        { label: '发到业主群和大家分享早安祝福', apply: { reputation: 18, hygge: 26, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_early_ramen_egg', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '小锅现煮的浓汤叉烧拉面配溏心蛋',
      text: '奶白高汤滚热飘香，撒一把葱花滴两滴麻油，吸溜一口热面条下去，浑身每个毛孔都舒坦得直叹气。',
      choices: [
        { label: '连汤带面痛痛快快吃得精光', apply: { food: -1, hp: 12, hygge: 34, san: 26 } },
        { label: '留半碗汤汁拌饭当作午后暖食', apply: { food: 1, hp: 6, hygge: 28 } }
      ]
    },
    {
      id: 'ev_sl_early_neighbor_bulb', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼下小哥拿备用暖白灯泡换你两节干电池',
      text: '两个人都刚好补上各自的小缺口，在楼梯口隔着口罩碰了碰拳头，说好有新气象消息彼此通个气。',
      choices: [
        { label: '爽快互换顺便加好对讲频点', apply: { battery: -1, reputation: 20, hygge: 24, san: 22 } },
        { label: '再附送一小包速溶姜茶表心意', apply: { food: -1, reputation: 26, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_early_barometer_dip', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '窗台小气压计指针悄然滑过寒潮红线',
      text: '金属表针发出极其细微的咔哒声，窗外云层正在无声压低。早做记录总比临头慌乱强上一百倍。',
      choices: [
        { label: '仔细抄下压降斜率推算峰值日', apply: { causeProgress: 9, san: 20 } },
        { label: '提前把窗缝和电源档位再检查一遍', apply: { roomTemp: 2, battery: 5, san: 22 } }
      ]
    },
    {
      id: 'ev_sl_early_foot_bath', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '睡前兑好艾草包的热水暖脚桶',
      text: '微烫的水流漫过脚踝，清冽草本香气直钻鼻尖，一天的紧绷感瞬间像融化的冰块一样悄无声息退散。',
      choices: [
        { label: '边泡脚边听十分钟舒缓纯音乐', apply: { hp: 10, san: 32, hygge: 32 } },
        { label: '顺手把擦脚毛巾烘在炉旁预热', apply: { hp: 8, hygge: 34, san: 28 } }
      ]
    },
    {
      id: 'ev_sl_early_battery_sync', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '整理收纳角时发现未拆封的高能快充块',
      text: '静静躺在绒布袋底部，电量指示灯竟然还满格亮着四颗暖黄小点，像在雪夜里冲你眨眼的小惊喜。',
      choices: [
        { label: '立刻并入主储电排插充实底气', apply: { battery: 12, san: 20, hygge: 20 } },
        { label: '独立贴标留作极寒停电专备电源', apply: { battery: 10, san: 24, causeProgress: 4 } }
      ]
    },

    // === 秩序崩解：冰原星火与守望相助（6 个）===
    {
      id: 'ev_sl_mid_star_spark', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '对面楼层窗台依次亮起的三盏守望橙灯',
      text: '暴雪把城市切成了无数孤岛，但那三束遥远却倔强的暖光默默告诉你，这片街区里依然有人认真生活着。',
      choices: [
        { label: '把自家油灯也挪到窗中央呼应', apply: { reputation: 22, hygge: 32, san: 28 } },
        { label: '记下亮灯楼层完善街区互助图', apply: { causeProgress: 8, reputation: 18, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_mid_corn_soup', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '小锅慢炖的奶油甜玉米土豆浓汤',
      text: '绵密土豆泥挂在勺边，咬到脆甜玉米粒那刻仿佛整个人瞬间瞬移回温暖舒适的秋天傍晚。',
      choices: [
        { label: '趁热配两片烤面包慢慢喝完', apply: { food: -1, hp: 12, hygge: 36, san: 26 } },
        { label: '装进焖烧杯留作明天早起暖胃汤', apply: { food: 1, hp: 8, hygge: 28 } }
      ]
    },
    {
      id: 'ev_sl_mid_relay_note', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '地下集市木箱夹层里遗落的旧气象手稿',
      text: '泛黄纸页用细钢笔标注着高空急流断层的数据模型，其中一段结论竟然和你的推理完美互证。',
      choices: [
        { label: '拍照备份带回工作台仔细推演', apply: { causeProgress: 13, san: 20 } },
        { label: '抄下关键公式后放回原处造福他人', apply: { causeProgress: 10, reputation: 18, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_mid_wrench_trade', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '摊主拿两块密封蓄热砖换你一把闲置活扳手',
      text: '加热后能缓慢释放整整六小时温和热量，塞进毛毯里暖被窝简直是无声又省电的极寒神器。',
      choices: [
        { label: '开心成交把蓄热砖放上炉边预热', apply: { roomTemp: 3, battery: 8, hygge: 30 } },
        { label: '顺带请教一下老式暖气管防冻窍门', apply: { roomTemp: 2, battery: 6, causeProgress: 5, san: 22 } }
      ]
    },
    {
      id: 'ev_sl_mid_scarf_mend', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '油灯下用毛线针仔细补好的格纹围巾小角',
      text: '一针一线稳稳当当收完线头，不仅暖和如新，连心底浮躁的小焦虑也跟着被缝得服服帖帖。',
      choices: [
        { label: '系在脖子上感受软乎乎的暖意', apply: { hp: 8, hygge: 32, san: 28 } },
        { label: '顺手把备用手套也检查缝补一遍', apply: { hp: 10, roomTemp: 1, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_mid_scout_tip', phase: 'mid', weight: 6, unique: true, genre: 'suspense',
      title: '雪夜侦察员隔着短波发来的近路捷径提示',
      text: '她说老百货南侧地下通道昨晚刚被清出一条避风窄道，比走主街省一半体力，还能避开不少冰柱隐患。',
      choices: [
        { label: '仔细标记在防水城市折图上', apply: { causeProgress: 8, reputation: 16, san: 22 } },
        { label: '回送一句谢意并报出自家安全状态', apply: { reputation: 22, hygge: 26, san: 24 } }
      ]
    },

    // === 深寒长夜：炉火不息与暖屋心安（6 个）===
    {
      id: 'ev_sl_deep_snow_silence', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '极夜风歇后仿佛按了静音键的雪原城市',
      text: '窗外厚厚的积雪吞掉了所有喧嚣，静得能听见炉火轻微的噼啪声和茶壶盖微微轻颤的节拍。',
      choices: [
        { label: '关掉多余灯源只留一盏油灯静坐', apply: { battery: 5, san: 34, hygge: 34 } },
        { label: '写下这段难得一见的静谧冬夜', apply: { san: 30, hygge: 34, causeProgress: 5 } }
      ]
    },
    {
      id: 'ev_sl_deep_baked_sweet_potato', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '炉边铝箔包着慢烘出糖油的蜜心红薯',
      text: '轻轻掰开滚烫金黄的薯肉，香甜焦糖气直冲鼻尖。窗外零下几十度，手里捧着热红薯简直开心到飞起。',
      choices: [
        { label: '哈着白气一口口吃掉香甜薯心', apply: { food: -1, hp: 14, hygge: 40, san: 28 } },
        { label: '先拿来暖手五分钟再慢慢品尝', apply: { food: -1, roomTemp: 1, hygge: 42, san: 30 } }
      ]
    },
    {
      id: 'ev_sl_deep_signal_sync', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '霜港电台深夜串起的三方联合气象校对',
      text: '港口灯塔、高地气象站和你的 1802 观察窗刚好组成一只稳定三角，最后一块关键数据拼图落位了。',
      choices: [
        { label: '将全部数据整合成最终结论曲线', apply: { causeProgress: 15, san: 26 } },
        { label: '向频道里所有守灯人致以敬意', apply: { reputation: 26, hygge: 30, san: 28 } }
      ]
    },
    {
      id: 'ev_sl_deep_insul_patch', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '趁室温稳定给墙角冷桥补上双层毛毡垫',
      text: '摸上去原本微凉的那块墙角彻底变得温润柔和，小窝的保温效率又往上轻轻跳了一小格。',
      choices: [
        { label: '顺带给储藏角也垫一层隔潮毡', apply: { roomTemp: 3, battery: 6, san: 22 } },
        { label: '把门后厚帘再拉严半寸锁住余温', apply: { roomTemp: 3, hygge: 30, san: 24 } }
      ]
    },
    {
      id: 'ev_sl_deep_old_music', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '旧 MP3 里偶然播到的轻快夏日海浪钢琴曲',
      text: '叮咚清亮的琴音仿佛带着微咸海风和阳光味道，你在暖融融的沙发上闭上眼，嘴角悄悄扬起笑意。',
      choices: [
        { label: '安静听完一整张治愈系专辑', apply: { san: 34, hygge: 36 } },
        { label: '顺手把这首曲子设为黎明闹铃', apply: { san: 32, hygge: 38 } }
      ]
    },
    {
      id: 'ev_sl_deep_mint_bud', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '内窗台小盆薄荷居然在寒夜冒出两片嫩芽',
      text: '娇嫩翠绿的新叶朝着油灯方向悄悄舒展开来，像是替这座冰封的城市提前递来了第一封春日请柬。',
      choices: [
        { label: '轻轻喷上一点温水细心照料', apply: { hp: 8, hygge: 40, san: 32 } },
        { label: '画进手札尾页标记为今日头号喜事', apply: { hygge: 38, san: 34, causeProgress: 4 } }
      ]
    },

    // === 极寒终局：春潮前奏与长夜破晓（6 个）===
    {
      id: 'ev_sl_extreme_gold_cloud', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '深蓝云幕裂口处涌出的一片耀眼金色朝霞',
      text: '久违的暖金光芒铺满整排积雪屋顶，连窗框上的厚冰都闪着晶莹剔透的蜜色光泽。寒潮终究走到了尽头。',
      choices: [
        { label: '拉开厚绒帘迎接满屋温柔晨光', apply: { hp: 12, san: 38, hygge: 42 } },
        { label: '捧着热茶静静看云层彻底放晴', apply: { san: 36, hygge: 40, causeProgress: 8 } }
      ]
    },
    {
      id: 'ev_sl_extreme_spring_tide', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '全球气象中继网恢复后发出的暖流解冻公告',
      text: '短暂杂音后响起清亮广播：赤道暖流已重新越过北纬线，气温将在数日内平稳回升。大家，我们撑过来了。',
      choices: [
        { label: '在观测图最后一行郑重画上句号', apply: { causeProgress: 16, san: 36, hygge: 36 } },
        { label: '把好消息转发进街区频道共同欢呼', apply: { reputation: 30, san: 34, hygge: 38 } }
      ]
    },
    {
      id: 'ev_sl_extreme_toast_feast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗边小桌摆开的通关早点：热可可与黄油厚吐司',
      text: '你终于不用再精打细算每一度电和每一口干粮，可以舒舒服服地给自己做一顿热气腾腾的丰盛早餐。',
      choices: [
        { label: '满怀仪式感地慢慢享用到最后一口', apply: { food: -1, hp: 16, hygge: 44, san: 34 } },
        { label: '再添一勺香橙果酱庆祝平安通关', apply: { food: 1, hp: 12, hygge: 42, san: 34 } }
      ]
    },
    {
      id: 'ev_sl_extreme_thaw_drip', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '屋檐下叮咚落下本季第一滴清脆融雪水珠',
      text: '那一记微小却无比清亮的滴答声，比任何交响乐都动听。你知道春天正踩着轻快的步子往这边赶来。',
      choices: [
        { label: '安静听着窗外越来越密的滴水声', apply: { san: 38, hygge: 42 } },
        { label: '在日历上郑重圈出“解冻第一日”', apply: { reputation: 18, san: 36, hygge: 40 } }
      ]
    },
    {
      id: 'ev_sl_extreme_warm_core', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '终局稳温核心最后一次满分巡检绿灯全亮',
      text: '从筹备第一天亲手封好门缝，到现在满屋恒温如春，这套亲手打磨出的暖屋堡垒完美交出满分答卷。',
      choices: [
        { label: '调至舒缓恒温档安心等待新篇章', apply: { roomTemp: 3, battery: 10, hygge: 38 } },
        { label: '将余电蓄满留给下一个春暖花开季', apply: { roomTemp: 2, battery: 14, hp: 10 } }
      ]
    },
    {
      id: 'ev_sl_extreme_lantern_rest', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '天光大亮时温柔熄灭的那盏功臣黄铜油灯',
      text: '它陪你熬过了整个零下极寒的长夜，玻璃罩上还留着淡淡余温。擦拭干净摆回窗台，等待下一个需要温暖的故事。',
      choices: [
        { label: '轻道一声辛苦了，微笑迎接朝阳', apply: { san: 40, hygge: 44 } },
        { label: '将油灯故事写进暖屋手札终章', apply: { causeProgress: 10, san: 38, hygge: 42 } }
      ]
    }
  ];

  HC3.EVENTS.push(...SOLACE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
