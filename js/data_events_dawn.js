// 《寒潮末日模拟器 v13.5》30 个破晓回响、暖炉互助与新纪元序曲事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const DAWN_EVENTS = [
    // === 筹备期：新纪元伏笔（6 个）===
    {
      id: 'ev_dw_prep_tea_barrel', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老茶庄清仓的岩茶与锡罐',
      text: '街角老茶庄准备关门歇业，掌柜把两罐防潮密封的大红袍和几袋陈皮按成本价转让。凛冬里能喝上一口滚烫茶汤，比什么都治愈。',
      choices: [
        { label: '整箱收下当安全屋冬季待客茶礼', apply: { cash: -480, hygge: 22, san: 18, roomTemp: 1 } },
        { label: '只挑一罐岩茶，省下现金囤燃料', apply: { cash: -220, hygge: 14, san: 12, battery: 4 } }
      ]
    },
    {
      id: 'ev_dw_prep_thermal_curtain', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '定做加厚磁吸门帘余料',
      text: '建材店老板刚给冷库裁完保温帘，多出两幅厚实的透明磁吸帘，挂在玄关内侧刚好能再挡一层穿堂寒风。',
      choices: [
        { label: '按成本价抱走并加装门框封边', apply: { cash: -550, roomTemp: 2, hygge: 15, battery: 5 } },
        { label: '顺手把门口旧地垫也换成隔寒绒垫', apply: { cash: -380, roomTemp: 1, san: 14, hp: 4 } }
      ]
    },
    {
      id: 'ev_dw_prep_weather_log', phase: 'prep', weight: 6, unique: true, genre: 'mystery',
      title: '退休气象员送来的纸质云图',
      text: '楼下爱下棋的老爷子搬走前，把一本记了三十年的气压手账塞给你，扉页红笔圈着几个异常降温的日期。',
      choices: [
        { label: '连夜抄录关键气压曲线', apply: { causeProgress: 8, san: 6, hygge: 8, flags: { dawn_weather_log: true } } },
        { label: '回赠一盒红茶并请教防潮经验', apply: { cash: -120, causeProgress: 5, san: 14, hygge: 14 } }
      ]
    },
    {
      id: 'ev_dw_prep_cast_pot', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '二手市集淘到一口厚底铸铁锅',
      text: '这口沉甸甸的老式铸铁锅蓄热极好，哪怕只用一点点余火，炖出来的土豆牛肉也能热乎到晚上。',
      choices: [
        { label: '开锅养油，当成安全屋核心厨具', apply: { cash: -360, food: 10, hygge: 20, san: 14 } },
        { label: '顺便买两包方便面今晚试锅', apply: { cash: -420, items: ['instant_noodle'], hygge: 18, hp: 5 } }
      ]
    },
    {
      id: 'ev_dw_prep_toolbox', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '物业师傅转让的应急维修箱',
      text: '箱子里整齐码着生料带、保温胶、冷焊胶和一套耐低温扳手，水管冻裂或门锁卡死时能省大命。',
      choices: [
        { label: '全套拿下并检查安全屋阀门', apply: { cash: -750, items: ['copper_coil'], roomTemp: 1, san: 10 } },
        { label: '只挑几卷耐寒密封胶和铜件', apply: { cash: -320, items: ['copper_coil'], hygge: 8 } }
      ]
    },
    {
      id: 'ev_dw_prep_seed_box', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '窗台水培生菜与芽苗菜套装',
      text: '园艺店小妹递来一盒快生芽苗菜种子，说只要有一小盏暖光灯和清水，七天就能剪出嫩绿的菜叶。',
      choices: [
        { label: '搬回家布置窗台微型绿洲', apply: { cash: -280, food: 8, san: 20, hygge: 22 } },
        { label: '多买两袋备用种子存进干燥箱', apply: { cash: -420, food: 14, san: 14, hygge: 16 } }
      ]
    },

    // === 初期：寒风初鸣（6 个）===
    {
      id: 'ev_dw_early_corridor_lamp', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '楼道感应灯突然闪出暖光',
      text: '整栋楼的公共照明早就暗了，今晚七层转角却亮起一盏电池感应小夜灯，是哪个热心住户偷偷贴的。',
      choices: [
        { label: '在灯下留一张报平安的便利贴', apply: { san: 16, hygge: 16, reputation: 6 } },
        { label: '趁着微光快速巡检一遍门锁陷阱', apply: { san: 10, hp: 4, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_dw_early_soup_trade', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '对门阿婆端来半碗姜枣红糖汤',
      text: '寒流头三天风声凄厉，门缝外却飘来一股熟悉的老姜香气。阿婆用保温杯隔着防盗门递了半碗过来。',
      choices: [
        { label: '回赠一盒可可粉和暖宝宝', apply: { san: 20, hygge: 24, roomTemp: 1, reputation: 8 } },
        { label: '道谢收下并记下这份暖意', apply: { hp: 8, san: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_dw_early_radio_piano', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '深夜短波里的无名钢琴曲',
      text: '调频转到 7.120 兆赫时，沙沙雪噪后面竟然传出一段温柔的旧唱片钢琴声，最后夹着一句模糊的坐标报数。',
      choices: [
        { label: '仔细抄下尾段坐标数字', apply: { causeProgress: 10, san: 8, mutation: 2 } },
        { label: '调小音量把钢琴曲当助眠背景音', apply: { san: 18, hygge: 20, hp: 4 } }
      ]
    },
    {
      id: 'ev_dw_early_pipe_hum', phase: 'early', weight: 6, unique: true, genre: 'survival',
      title: '暖气立管传来的低沉共振',
      text: '早停供的金属管道夜里忽然嗡嗡响了三声，紧接着楼上群里有人喊是不是市政管网在试压。',
      choices: [
        { label: '贴耳听诊确认管道没有冻裂', apply: { roomTemp: 1, san: 10, battery: 4 } },
        { label: '顺手记录下共振频次做真相线索', apply: { causeProgress: 7, san: 8 } }
      ]
    },
    {
      id: 'ev_dw_early_frozen_mail', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '门口信箱里的延迟快递单',
      text: '风雪把快递柜门冻住了，可一张纸质取件条还牢牢压在你的门垫下，里面是你寒潮前买的厚绒手套。',
      choices: [
        { label: '裹紧外套快去快回取出包裹', apply: { hp: 6, hygge: 16, roomTemp: 1, san: 10 } },
        { label: '在业主群里问问谁顺路能搭把手', apply: { reputation: 4, san: 12, food: 6 } }
      ]
    },
    {
      id: 'ev_dw_early_ice_flower', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '双层玻璃上开出的第一朵冰花',
      text: '窗外狂风卷雪，双层中空玻璃的边缘却结出了一片羽毛状冰晶。屋里暖黄台灯一照，竟然有点像童话里的教堂彩窗。',
      choices: [
        { label: '泡杯热饮静静赏雪拍照留念', apply: { san: 20, hygge: 22, roomTemp: 1 } },
        { label: '在窗角再加一条密封泡棉条', apply: { roomTemp: 2, battery: 6, hygge: 10 } }
      ]
    },

    // === 中期：群像微光（6 个）===
    {
      id: 'ev_dw_mid_battery_swap', phase: 'mid', weight: 6, unique: true, genre: 'social',
      title: '群里的静音电池互换局',
      text: '一位程序员业主想用多余的全新电路板换两块满电电芯，交易全程只在楼道无接触完成。',
      choices: [
        { label: '痛快交换补齐关键电子元件', apply: { battery: -6, items: ['pcb_board'], san: 10, reputation: 6 } },
        { label: '稳妥留电，顺手发一份省电攻略', apply: { battery: 6, reputation: 8, san: 12 } }
      ]
    },
    {
      id: 'ev_dw_mid_book_drift', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '楼道图书漂流角的旧科幻小说',
      text: '不知谁把纸箱改成的小书角里，多了一本泛黄的《极地科考手记》，页脚还写着上一位读者的暖心批注。',
      choices: [
        { label: '捧回炉边慢慢翻阅疗愈心情', apply: { san: 24, hygge: 22, causeProgress: 6 } },
        { label: '回放一本老菜谱共享给邻居', apply: { reputation: 10, san: 18, hygge: 16 } }
      ]
    },
    {
      id: 'ev_dw_mid_roof_flare', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '对面高楼顶层升起的暖橙信号',
      text: '连续三天阴云压顶后，对面写字楼楼顶突然闪了两下暖橙色手电摩尔斯码：有药、有灯、勿慌。',
      choices: [
        { label: '用营灯按相同节拍回应三下', apply: { san: 20, hygge: 18, reputation: 8, flags: { dawn_roof_ally: true } } },
        { label: '拿望远镜记下光源位置与高度', apply: { causeProgress: 10, san: 10, battery: 4 } }
      ]
    },
    {
      id: 'ev_dw_mid_snow_clear', phase: 'mid', weight: 6, unique: true, genre: 'survival',
      title: '安全屋排风口积雪轻度倒灌',
      text: '狂风把一层干雪吹进了阳台百叶缝隙，室内温度悄悄掉了半度，幸好你耳朵尖听出风声不对。',
      choices: [
        { label: '立刻清理百叶并加装防风挡板', apply: { roomTemp: 2, battery: 6, hp: -3, san: 8 } },
        { label: '顺手把干净积雪装桶融水备用', apply: { food: 10, water: 6, san: 10 } }
      ]
    },
    {
      id: 'ev_dw_mid_noodle_night', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '暴风夜的一锅加料辣味泡面',
      text: '零下三十度的黑夜里，锅盖一掀开，热气和香味瞬间填满整个安全屋。连窗外风声都像是自带配乐的白噪音。',
      choices: [
        { label: '加两片午餐肉舒舒服服吃个饱', apply: { hp: 10, san: 20, hygge: 26, roomTemp: 1 } },
        { label: '细嚼慢咽留一半明天继续热着吃', apply: { food: 8, hp: 6, san: 14, hygge: 16 } }
      ]
    },
    {
      id: 'ev_dw_mid_rumor_calm', phase: 'mid', weight: 6, unique: true, genre: 'slap',
      title: '群里传谣供暖彻底报废的慌乱夜',
      text: '一个平时爱抢物资的小号半夜连发十条惊悚语音，大家刚要炸锅，你冷静丢出一张室内实测温湿度曲线图。',
      choices: [
        { label: '用硬核数据稳住全场顺便涨威望', apply: { reputation: 12, san: 16, hygge: 14 } },
        { label: '悄悄屏蔽噪音去泡杯热可可', apply: { san: 18, hygge: 20, battery: 4 } }
      ]
    },

    // === 深寒期：炉火不灭（6 个）===
    {
      id: 'ev_dw_deep_aurora_glass', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '窗外罕见的翠绿极光带',
      text: '厚重雪云被高空寒流撕开一道缝，冰封城市的天空竟浮现出流动的淡绿极光，连屋里的指针仪表都跟着微微发颤。',
      choices: [
        { label: '记录地磁波动冲刺寒潮真相', apply: { causeProgress: 14, san: 12, mutation: 3 } },
        { label: '关灯披毯独占这五分钟绝景', apply: { san: 26, hygge: 26, hp: 4 } }
      ]
    },
    {
      id: 'ev_dw_deep_copper_repair', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '老式暖炉导热铜管微小渗气',
      text: '夜间巡检时闻到一丝金属热味，你顺着温度差异很快定位到接头松动，提前把隐患掐灭在萌芽里。',
      choices: [
        { label: '拆下接头重新缠绕密封并加固', apply: { roomTemp: 3, battery: 8, san: 12 } },
        { label: '切换备用电热模组保证今夜恒温', apply: { battery: -4, roomTemp: 2, hygge: 16 } }
      ]
    },
    {
      id: 'ev_dw_deep_hot_wine', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '零下五十度夜里的一杯热红酒',
      text: '把肉桂和橙皮屑丢进小奶锅慢煮三分钟，玻璃窗外是结冰的世界，掌心却暖得像握着一个小太阳。',
      choices: [
        { label: '微醺听完一整张离线爵士唱片', apply: { san: 26, hygge: 28, roomTemp: 1, hp: 4 } },
        { label: '喝半杯就早早裹进羊毛被养精蓄锐', apply: { hp: 10, san: 18, hygge: 20 } }
      ]
    },
    {
      id: 'ev_dw_deep_silent_bird', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '阳台空调外机上歇脚的小麻雀',
      text: '一只圆滚滚的麻雀躲在你的排风余温角里打盹，羽毛蓬得像颗小栗子，看到窗后的你也没吓飞。',
      choices: [
        { label: '在窗台缝里撒一点干面包屑', apply: { san: 22, hygge: 24, reputation: 4 } },
        { label: '调小室内灯避免惊扰这位小客人', apply: { san: 18, hygge: 18, battery: 4 } }
      ]
    },
    {
      id: 'ev_dw_deep_relay_note', phase: 'deep', weight: 6, unique: true, genre: 'social',
      title: '楼宇对讲机传来的联合报时声',
      text: '每晚八点，整栋楼还能通电的三户人家默契地用对讲机敲三下轻音，证明彼此都还在暖灯下平安守夜。',
      choices: [
        { label: '准时敲响回应并分享天气预报', apply: { san: 20, hygge: 20, reputation: 10 } },
        { label: '顺带交换一份剩余物资清单', apply: { food: 10, battery: 6, reputation: 6 } }
      ]
    },
    {
      id: 'ev_dw_deep_anomaly_pulse', phase: 'deep', weight: 6, unique: true, genre: 'anomaly',
      title: '指纹解锁面板上的霜花纹路',
      text: '指尖触到防爆门内侧金属的一瞬，一层细碎霜花竟顺着你的脉搏节奏悄悄融化成一条发微光的细线。',
      choices: [
        { label: '顺势感受体内的温度共鸣', apply: { mutation: 6, bodyLoad: 4, causeProgress: 10, san: -4 } },
        { label: '戴上隔热手套保持理智清明', apply: { san: 16, hygge: 14, roomTemp: 1 } }
      ]
    },

    // === 极寒终局期：破晓序曲（6 个）===
    {
      id: 'ev_dw_ext_first_thaw', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '屋檐冰棱滴下的第一声水响',
      text: '连续十几天死寂的冰封夜后，午后南向窗外竟然传出清脆的一声“滴答”，那是春天敲门的声音。',
      choices: [
        { label: '开一罐珍藏午餐肉提前庆祝破晓', apply: { san: 28, hygge: 30, hp: 10 } },
        { label: '把这声滴答录进终局观测日志', apply: { causeProgress: 16, san: 18, reputation: 8 } }
      ]
    },
    {
      id: 'ev_dw_ext_beacon_sync', phase: 'extreme', weight: 6, unique: true, genre: 'social',
      title: '全街区窗台同时亮起的暖灯阵',
      text: '不知道谁先在群里喊了一声“八点开灯”，整片楼群陆陆续续亮起数十盏或明或暗的暖黄窗口，像极地夜空里的星河。',
      choices: [
        { label: '把营灯调到最亮加入暖灯星河', apply: { san: 26, hygge: 28, reputation: 12 } },
        { label: '拍下窗外灯火存进跨周目编年史', apply: { san: 22, hygge: 22, causeProgress: 10 } }
      ]
    },
    {
      id: 'ev_dw_ext_seed_sprout', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '窗台水培盒钻出的嫩绿双叶',
      text: '门外零下五十五度，门内暖灯下的小水培盘里，两片脆生生的绿芽挺直了腰杆，比任何奖杯都耀眼。',
      choices: [
        { label: '细心喷点温水继续呵护新芽', apply: { san: 28, hygge: 30, hp: 8 } },
        { label: '给群里发张照片给大家鼓鼓劲', apply: { reputation: 12, san: 22, hygge: 20 } }
      ]
    },
    {
      id: 'ev_dw_ext_core_whisper', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '地脉深处传来的平稳回温频率',
      text: '你把茶杯放在钢板桌上，水面一圈圈规则的同心纹安静荡开，冰点背后的庞大循环似乎终于开始转向。',
      choices: [
        { label: '汇总全部线索完成最终模型', apply: { causeProgress: 18, san: 10, battery: 6 } },
        { label: '顺着波动微调室内恒温功率', apply: { roomTemp: 3, battery: 10, hygge: 18 } }
      ]
    },
    {
      id: 'ev_dw_ext_last_medkit', phase: 'extreme', weight: 6, unique: true, genre: 'survival',
      title: '极夜末段的低温巡护与体检',
      text: '最难熬的黎明前夕，你靠着整齐的应急药箱和稳定的作息，把体力和状态稳稳维持在全楼最高水准。',
      choices: [
        { label: '做一次全面保暖补给确保零闪失', apply: { hp: 16, san: 18, roomTemp: 2 } },
        { label: '把多余消毒棉片留给楼道互助箱', apply: { reputation: 14, san: 20, hygge: 18 } }
      ]
    },
    {
      id: 'ev_dw_ext_morning_coffee', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '破云晨光里的第一杯手冲热饮',
      text: '天边终于透出一道淡金色的线。你推开内层保温帘，坐在稳如磐石的暖屋里，慢慢品完这一杯属于幸存者的清晨。',
      choices: [
        { label: '把这一刻写进安全屋传奇扉页', apply: { san: 30, hygge: 32, hp: 10, roomTemp: 2 } },
        { label: '打开短波向新纪元广播一声早上好', apply: { reputation: 16, causeProgress: 12, san: 24 } }
      ]
    }
  ];

  HC3.EVENTS.push(...DAWN_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
