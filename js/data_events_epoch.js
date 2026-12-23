// 《寒潮末日模拟器 v20.5》30 个六百大关与极寒纪元典藏事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const EPOCH_EVENTS = [
    // === 筹备期：纪元启幕与远见布局（6 个）===
    {
      id: 'ev_ep_prep_time_capsule', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '给六十天后自己写下的暖灯明信片',
      text: '你把一张绘着雪夜小屋的明信片压进抽屉最底层，背面只写着一行字：无论外面多冷，别忘了给生活留一盏温暖的灯。',
      choices: [
        { label: '封进防潮铁盒附上一块牛奶糖', apply: { hygge: 26, san: 20, causeProgress: 4 } },
        { label: '顺手把应急联络表也贴在盒盖内侧', apply: { san: 16, reputation: 8, hp: 4 } }
      ]
    },
    {
      id: 'ev_ep_prep_solar_lantern', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '科考站退役的低温双模手摇充能灯',
      text: '既能太阳能慢充又能手摇应急，灯罩发出的不是刺眼白光，而是让人一瞬间放松下来的琥珀暖黄。',
      choices: [
        { label: '买下两盏一盏放客厅一盏随身', apply: { cash: -280, battery: 12, hygge: 22, san: 14 } },
        { label: '只留一盏省下预算加固窗膜', apply: { cash: -150, battery: 8, roomTemp: 1, san: 12 } }
      ]
    },
    {
      id: 'ev_ep_prep_honey_jar', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '蜂场老伯亲手灌装的深山百花厚蜜',
      text: '拧开盖子是清冽馥郁的花香，勺子挖起来拉出金色长丝。寒夜冲一杯温蜂蜜水，喉咙和心情都跟着润了起来。',
      choices: [
        { label: '抱回三大罐密封进安全屋美食角', apply: { cash: -260, food: 12, hygge: 26, hp: 6 } },
        { label: '带一罐顺便留两瓶维生素片', apply: { cash: -190, food: 6, hp: 10, san: 14 } }
      ]
    },
    {
      id: 'ev_ep_prep_wind_tape', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '制冷车间专用的耐极寒铝箔压敏胶带',
      text: '在零下六十度依然牢牢咬合金属与玻璃，拿来修补保温层接缝和密封通风口，结实得像焊上去一样。',
      choices: [
        { label: '囤下四卷顺手把水管接口缠两圈', apply: { cash: -170, roomTemp: 2, san: 12 } },
        { label: '分一卷给对门邻居换来口碑', apply: { cash: -170, roomTemp: 1, reputation: 14, san: 14 } }
      ]
    },
    {
      id: 'ev_ep_prep_climate_journal', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '旧书店淘到的百年区域极值气象年鉴',
      text: '泛黄的统计表里夹着一张铅笔批注的便签，标注了历史上几次反常骤冷前的气压跳水节奏，和今年惊人地相似。',
      choices: [
        { label: '逐页对照摘录异常拐点时间线', apply: { causeProgress: 12, san: 12, reputation: 6 } },
        { label: '带回去和邻居们科普降温预警', apply: { reputation: 14, causeProgress: 6, san: 12 } }
      ]
    },
    {
      id: 'ev_ep_prep_tea_cake', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '茶庄掌柜珍藏的陈皮老白茶小饼',
      text: '小巧的棉纸茶饼散发着温润柑香，越煮越甘甜。老板拍拍你肩膀说：冬天长，慢慢喝，总能喝到花开。',
      choices: [
        { label: '收下两饼放在床头最顺手的格子里', apply: { cash: -240, hygge: 28, san: 22 } },
        { label: '配一只耐热小玻璃壶更有仪式感', apply: { cash: -310, hygge: 32, san: 24, roomTemp: 1 } }
      ]
    },

    // === 初寒期：寒潮初临与秩序微光（6 个）===
    {
      id: 'ev_ep_early_frost_mirror', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '阳台上结出薄霜的小圆镜折射晨光',
      text: '一道清亮的冬日斜阳打在冰霜边缘，把整个客厅天花板映出淡淡的蓝金涟漪，屋里安静又充满生机。',
      choices: [
        { label: '趁光线好把被子翻个面晒足暖意', apply: { hygge: 26, roomTemp: 1, san: 20 } },
        { label: '在手账上记下今天日照角度变化', apply: { causeProgress: 8, san: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_ep_early_group_recipe', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '业主群里火起来的一锅焖保暖食谱',
      text: '大家都晒出自己省电又热乎的晚餐做法，土豆焖饭、番茄疙瘩汤、萝卜炖粉条，恐惧在热腾腾的分享里悄悄融化。',
      choices: [
        { label: '分享你的葱姜牛肉焖饭省火秘诀', apply: { reputation: 18, hygge: 22, san: 18 } },
        { label: '照着大家的做法试做一锅犒劳自己', apply: { food: -1, hygge: 26, hp: 8, san: 20 } }
      ]
    },
    {
      id: 'ev_ep_early_pipe_wrap', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '趁夜风未紧给入户水阀包上双层棉衣',
      text: '你仔细检查完最后一根管道接头，伸手摸了摸厚实的保温壳，心里的踏实感比开暖气还要实在。',
      choices: [
        { label: '连带把排水弯头也做好防冻标记', apply: { roomTemp: 1, hp: 6, san: 16 } },
        { label: '提醒楼下年轻租客也赶紧包一层', apply: { reputation: 16, san: 14, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_ep_early_vinyl_hum', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '老收音机里偶尔飘出的温柔钢琴老歌',
      text: '电台主持人声音温和又沉稳，放了一首舒缓的旧时代钢琴曲。窗外风声呼啸，屋内却像被一层柔光包裹。',
      choices: [
        { label: '泡杯热茶靠在沙发上听完一整首', apply: { hygge: 28, san: 24 } },
        { label: '把频道固定下来当日常背景音', apply: { hygge: 20, san: 18, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_ep_early_signal_flare', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '远山科研塔短暂亮起的淡蓝校准信标',
      text: '那道光柱只持续了短短十秒，却笔直清晰得不像普通灯光。你默默记下方位，知道远处依然有人在坚守。',
      choices: [
        { label: '记录时间方位纳入异常观测日志', apply: { causeProgress: 10, san: 14, reputation: 4 } },
        { label: '回闪三次手电灯表达善意回应', apply: { reputation: 12, san: 16, hygge: 14 } }
      ]
    },
    {
      id: 'ev_ep_early_tool_oil', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '给门锁铰链和工具箱滴上防冻润滑油',
      text: '咔哒一声顺滑无声，寒潮里哪怕是一把从不卡壳的好锁，都能在关键时刻省下大把力气和情绪。',
      choices: [
        { label: '全屋金属件逐一保养一遍', apply: { roomTemp: 1, san: 14, battery: 6 } },
        { label: '顺手把楼道消防门铰链也润了润', apply: { reputation: 16, san: 14, hp: 4 } }
      ]
    },

    // === 中寒期：六百回响与温差奇观（6 个）===
    {
      id: 'ev_ep_mid_steam_art', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '零下四十度窗外泼水瞬间化作的银雾弧',
      text: '你小心翼翼试了一小杯温水，瞬间在空中散成如梦如幻的冰晶光弧，转头缩回暖屋里的那一秒简直爽透了。',
      choices: [
        { label: '记下室外温度峰值并享受暖气对比', apply: { hygge: 30, san: 24, causeProgress: 6 } },
        { label: '赶紧关紧窗户锁住屋里的每一分热', apply: { roomTemp: 2, hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_ep_mid_book_swap', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '楼梯转角悄悄成形的迷你漂流书箱',
      text: '谁也想不到冰天雪地里，大家会用一本旧小说、一本菜谱和一本旅行画册，在彼此之间架起一座精神小暖桥。',
      choices: [
        { label: '放进一本温暖治愈的短篇故事集', apply: { reputation: 20, hygge: 24, san: 22 } },
        { label: '借走一本机械图鉴研究节能改装', apply: { battery: 10, causeProgress: 8, san: 14 } }
      ]
    },
    {
      id: 'ev_ep_mid_thermal_curtain', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '给客厅加装第二道可收放保温棉帘',
      text: '厚实的驼色门帘一拉上，屋子瞬间变成一座锁温小堡垒。体感温度蹭蹭上涨两度，连电费压力都小了不少。',
      choices: [
        { label: '严实固定导轨打造双层空气隔热', apply: { roomTemp: 3, hygge: 24, battery: 6 } },
        { label: '把裁下来的边角料做成坐垫套', apply: { roomTemp: 2, hygge: 28, san: 18 } }
      ]
    },
    {
      id: 'ev_ep_mid_dumpling_night', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '灯火温柔的夜晚包出满满一盘手工饺子',
      text: '白白胖胖的饺子在滚水里浮起来，蘸一点陈醋和香油咬下去，满口鲜香让人瞬间忘了窗外是冰封末世。',
      choices: [
        { label: '热腾腾吃光再用原汤暖胃', apply: { food: -2, hygge: 32, hp: 10, san: 24 } },
        { label: '装一盒放门外给独居老人加餐', apply: { food: -2, reputation: 22, hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_ep_mid_sky_ring', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '高空冰晶晕轮套住太阳的三层幻日环',
      text: '苍穹仿佛悬着一枚巨大而精密的银色日晷，两颗对称的小光斑静静守在太阳两侧，壮丽得让人移不开眼。',
      choices: [
        { label: '认真测算夹角补全气候档案图', apply: { causeProgress: 14, san: 18 } },
        { label: '喊邻居们隔着窗玻璃一起打卡奇观', apply: { reputation: 18, hygge: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_ep_mid_battery_swap', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '楼内互助群组织的闲置电源体检日',
      text: '你帮几户邻居测完了内阻和低温续航，挑出了鼓包隐患，又帮大家重新配平了备用电池组，信任感直线飙升。',
      choices: [
        { label: '收下大家谢礼的一小盒热腾腾点心', apply: { reputation: 22, hygge: 24, food: 4, san: 18 } },
        { label: '顺带交换回两节高容量工业电芯', apply: { reputation: 14, battery: 16, san: 14 } }
      ]
    },

    // === 深寒期：极夜守灯与人心共振（6 个）===
    {
      id: 'ev_ep_deep_epoch_candle', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '在最黑那一夜点燃的琥珀守夜蜡灯',
      text: '小小的火苗把墙壁映得像蜂蜜一样温暖，你捧着温热的瓷杯看着窗外飞雪，心里安稳得仿佛站在春天的门槛前。',
      choices: [
        { label: '静享这二十分钟不被打扰的暖意', apply: { hygge: 34, san: 30, roomTemp: 1 } },
        { label: '顺便把明天的工作台计划理清晰', apply: { hygge: 22, san: 20, causeProgress: 8, battery: 6 } }
      ]
    },
    {
      id: 'ev_ep_deep_all_call', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '短波里来自五十公里外的平安回音',
      text: '原以为整片荒原只有你们这几盏灯，没想到电台那头忽然传来轻快的口哨声和一句“我们这边也很暖，坚持住”。',
      choices: [
        { label: '约定每天晚上八点互相报一次平安', apply: { reputation: 26, hygge: 28, san: 26 } },
        { label: '交换两地的气温变化与风向曲线', apply: { causeProgress: 16, reputation: 18, san: 18 } }
      ]
    },
    {
      id: 'ev_ep_deep_copper_coil', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '把废旧散热铜片改造成被动回热鳍片',
      text: '一点小小的结构巧思，让炉子散失的余热多留住了三成，整个客厅的脚边终于再也没有一丝凉意。',
      choices: [
        { label: '牢牢固定并做好隔热防护边', apply: { roomTemp: 3, battery: 10, san: 18 } },
        { label: '画出简易草图发到互助频道共享', apply: { reputation: 22, roomTemp: 2, san: 16 } }
      ]
    },
    {
      id: 'ev_ep_deep_aurora_echo', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '极光波动与旧收音机旋律的同步共振',
      text: '每当窗外的绿光如水波般起伏，收音机底噪里就会滑出一段空灵轻柔的和声，仿佛整片天空正在轻轻呼吸。',
      choices: [
        { label: '录下频谱节奏完善隐藏成因拼图', apply: { causeProgress: 18, san: 18 } },
        { label: '关小音量把这段星光音乐留给心灵', apply: { hygge: 30, san: 28 } }
      ]
    },
    {
      id: 'ev_ep_deep_hot_milk_oat', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '深夜巡逻回来的一碗肉桂热牛奶燕麦',
      text: '软糯香甜的燕麦带着微微辛香，一口下去浑身的寒气瞬间散了个干净，脸颊也重新泛起暖融融的红晕。',
      choices: [
        { label: '慢慢吃完早点窝进软被子里休息', apply: { food: -1, hygge: 32, hp: 10, san: 26 } },
        { label: '再多煮半碗分给对讲机旁的值守', apply: { food: -2, reputation: 20, hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_ep_deep_ice_sculpture', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '阳台栏杆上大家隔空比拼的迷你雪团兽',
      text: '有人捏了一只圆滚滚的小雪猫，有人堆了一只戴瓶盖帽子的小企鹅，严酷的极夜突然变得可爱又充满烟火气。',
      choices: [
        { label: '给你的雪猫安上两粒亮晶晶纽扣眼', apply: { hygge: 28, reputation: 18, san: 24 } },
        { label: '在群里发起“最萌雪兽”暖心投票', apply: { reputation: 24, hygge: 24, san: 22 } }
      ]
    },

    // === 极寒期：六百纪元与破晓加冕（6 个）===
    {
      id: 'ev_ep_extreme_six_hundred', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '冰封长夜尽头亮起的第一盏破晓暖灯',
      text: '走过那么多风雪、抉择与守望，你在窗前轻轻呼出一口气，白雾散在逐渐回温的晨光里。这一整个纪元的故事，终于圆满落笔。',
      choices: [
        { label: '在手账扉页郑重签下自己的名字', apply: { hygge: 38, san: 34, reputation: 16 } },
        { label: '向所有并肩走过的伙伴致谢举杯', apply: { reputation: 30, hygge: 34, san: 30 } }
      ]
    },
    {
      id: 'ev_ep_extreme_epoch_data', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '最终拼合完成的寒潮纪元完整模型',
      text: '从筹备日的第一阵冷风到破晓的第一缕金光，所有孤立的线索终于连成闪耀的星链，照亮了灾难背后真正的答案。',
      choices: [
        { label: '立刻归档发布造福所有幸存聚落', apply: { causeProgress: 24, reputation: 28, san: 24 } },
        { label: '再做最后一遍严谨交叉校验', apply: { causeProgress: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_ep_extreme_warm_wind', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '久违地吹过窗台的一缕零下八度微风',
      text: '放在几个月前大概会让人直打哆嗦，可经历过零下七十度的洗礼后，这阵风竟温柔得让人想张开双臂拥抱春天。',
      choices: [
        { label: '把积灰的通风窗彻底敞开换气', apply: { hygge: 34, hp: 12, san: 30 } },
        { label: '泡一壶陈年白茶纪念这历史一刻', apply: { hygge: 36, san: 32, roomTemp: 1 } }
      ]
    },
    {
      id: 'ev_ep_extreme_square_bell', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '整片社区响起的庆祝回暖的敲锅交响',
      text: '先是三楼轻轻敲了两下铁盆，紧接着整栋楼、甚至对面小区的阳台上都响起了欢快的叮当声，笑声穿透了最后一层薄霜。',
      choices: [
        { label: '笑着拿起饭勺加入这场温暖交响', apply: { reputation: 32, hygge: 32, san: 30 } },
        { label: '打开屋顶暖灯为大家打响节拍', apply: { reputation: 28, battery: -4, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_ep_extreme_shield_rest', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '稳稳护住全屋六十天的核心设备功成身退',
      text: '你轻拍了一下那台从未掉过链子的暖炉外壳，又整整齐齐盘好备用铜线和工具。最好的守护，就是让人安心地迎接明天。',
      choices: [
        { label: '彻底除尘上油封存进光荣角', apply: { battery: 16, roomTemp: 2, hp: 10, san: 24 } },
        { label: '把富余工具整理成社区共享备箱', apply: { reputation: 28, hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_ep_extreme_new_spring', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '第一道金色阳光晒干窗台残雪的瞬间',
      text: '水珠在阳光下像碎钻一样闪烁，安全屋的暖黄灯光慢慢融进明亮的日光里。寒潮终究会退场，而温暖永远留在人间。',
      choices: [
        { label: '推开大门迎接万物复苏的新纪元', apply: { hygge: 40, san: 36, hp: 12, reputation: 16 } },
        { label: '回望一眼暖屋微笑着翻开下一页', apply: { hygge: 36, san: 34, causeProgress: 12 } }
      ]
    }
  ];

  HC3.EVENTS.push(...EPOCH_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
