// 《寒潮末日模拟器 v28.5》30 个霜穹日蚀、暖屋钟声与远洋来信事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const ECLIPSE_EVENTS = [
    // === 筹备期：日蚀前兆与暖屋筹算（6 个）===
    {
      id: 'ev_el_prep_sundial_card', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '天文馆闭馆前送出的便携纸质日晷折页',
      text: '折叠卡上印着本地冬至前后几周的日照弧线，馆员提醒说如果哪天中午天空发暗，别慌，先对照影长记下异常时刻。',
      choices: [
        { label: '夹进手札封面当作日照参考表', apply: { causeProgress: 6, san: 20, hygge: 18 } },
        { label: '贴在窗框边顺便标出今日午时', apply: { causeProgress: 5, roomTemp: 1, hygge: 22 } }
      ]
    },
    {
      id: 'ev_el_prep_linen_napkin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '旧布铺低价处理的加厚亚麻餐垫与杯垫',
      text: '织纹细密柔和，把滚烫的陶瓷茶杯放上去既不烫桌也不滑手，连一顿简单的速食早餐都像坐在暖融融的小馆子里。',
      choices: [
        { label: '挑一套浅米色铺在窗边小桌上', apply: { cash: -75, hygge: 28, san: 22 } },
        { label: '再多带两块垫在铸铁小炉旁隔热', apply: { cash: -95, roomTemp: 1, hygge: 30, san: 22 } }
      ]
    },
    {
      id: 'ev_el_prep_bell_chime', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '老街杂货铺角落里落灰的黄铜门铃',
      text: '轻拨一下发出清澈又柔和的叮当声，挂在入户门内侧既能在有人敲门时提醒，也能让安静的寒夜多一点踏实烟火气。',
      choices: [
        { label: '擦亮挂在入户门锁上方', apply: { cash: -85, reputation: 12, hygge: 24, san: 22 } },
        { label: '调小铃舌当作静音提醒器', apply: { cash: -85, roomTemp: 1, san: 24, hygge: 20 } }
      ]
    },
    {
      id: 'ev_el_prep_cocoa_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '进口超市临期打折的纯可可粉与棉花糖',
      text: '保质期还有整整两年，却被摆在五折货架上。热牛奶一冲就是绵密香浓的极寒神仙饮品，幸福值直接爆表。',
      choices: [
        { label: '一口气搬回三罐囤进干粮柜', apply: { cash: -140, food: 9, hygge: 32, san: 24 } },
        { label: '顺手再加两袋冻干草莓粒配饮', apply: { cash: -175, food: 11, hygge: 36, san: 26 } }
      ]
    },
    {
      id: 'ev_el_prep_foil_sheet', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '五金店余料区的加厚铝箔背胶反射膜',
      text: '贴在暖气片背后的墙面上能把原本散进砖墙的热量反射回屋里，花小钱办大事的典型暖屋黑科技。',
      choices: [
        { label: '把客厅暖气片后墙贴满一整层', apply: { cash: -95, roomTemp: 3, battery: 4, san: 18 } },
        { label: '顺带把卧室床头窗台下沿也贴好', apply: { cash: -125, roomTemp: 4, hygge: 24, san: 20 } }
      ]
    },
    {
      id: 'ev_el_prep_match_box', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '露营店送的防水长梗火柴金属密封筒',
      text: '哪怕空气潮湿结霜也能一划即燃，火苗稳得像一小朵橘色花瓣，给应急炉和蜂蜡烛多上一道稳稳的双保险。',
      choices: [
        { label: '收进玄关应急抽屉随时顺手取', apply: { cash: -70, battery: 5, san: 18, hygge: 18 } },
        { label: '顺便买两卷密封蜡烛放进同一盒', apply: { cash: -110, roomTemp: 1, hygge: 28, san: 22 } }
      ]
    },

    // === 初寒降临：日晕初现与暖屋钟鸣（6 个）===
    {
      id: 'ev_el_early_ice_halo', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '午后窗外悬起的一圈淡金色双层冰晕',
      text: '空气里的冰晶把弱小的冬日阳光折射成两道对称光环，整座城市突然像被放进了一颗巨大的水晶玻璃球。',
      choices: [
        { label: '对着纸质日晷记下光环出现角度', apply: { causeProgress: 8, san: 22, hygge: 22 } },
        { label: '隔着窗玻璃拍一张清冷绝美写真', apply: { reputation: 14, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_el_early_dumpling_pot', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '小煮锅里翻滚的三鲜冰花煎饺',
      text: '底面焦脆金黄，咬开是烫呼呼的鲜嫩汤汁。蘸一点点香醋配蒜泥，门外初寒卷雪也完全打扰不到这份满足感。',
      choices: [
        { label: '趁着锅底脆香一口气吃完', apply: { food: -1, hp: 10, hygge: 32, san: 24 } },
        { label: '多留四个用保温盒留给晚间加餐', apply: { food: 1, hygge: 26, san: 20 } }
      ]
    },
    {
      id: 'ev_el_early_bell_parcel', phase: 'early', weight: 6, unique: true, genre: 'social',
      title: '门铃轻响后放在地垫上的自热贴交换包',
      text: '楼下大姨悄悄放了四片暖宝宝和一张小纸条：多谢前几天提醒大家包水管，一点小心意天冷贴腰上。',
      choices: [
        { label: '笑着收下并回赠一袋红茶包', apply: { hp: 8, reputation: 20, hygge: 28, san: 24 } },
        { label: '在群里发一句温暖致谢拉近邻里', apply: { reputation: 24, hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_el_early_static_sweep', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '短波调频时扫过的一段重复摩尔斯节拍',
      text: '声音清脆而规律，像来自远海气象浮标的自动巡检报数。你把长短间隔抄在笔记本上，隐约拼出了一组坐标。',
      choices: [
        { label: '仔细对照海图标出浮标位置', apply: { causeProgress: 9, san: 18 } },
        { label: '把节拍录下来发给老李一起核对', apply: { causeProgress: 7, reputation: 16, san: 20 } }
      ]
    },
    {
      id: 'ev_el_early_steam_towel', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '热水蒸透后敷在眼周的暖烘烘棉毛巾',
      text: '淡淡热气瞬间融化了整天盯着屏幕和窗外风雪的疲惫，连呼吸都变得又深又绵长。',
      choices: [
        { label: '闭眼享受这安静的五分钟热敷', apply: { hp: 8, san: 28, hygge: 26 } },
        { label: '顺手把毛巾烘干明天还能接着用', apply: { battery: -1, hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_el_early_pipe_hum', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '深夜安静时暖气管道里细微的水流轻哼',
      text: '轻轻排掉一丁点集气阀里的空气后，整个屋子的散热片立刻均匀发烫，手掌贴上去暖得让人不想拿开。',
      choices: [
        { label: '给整组阀门做好微调保温记录', apply: { roomTemp: 3, battery: 4, san: 20 } },
        { label: '靠着发烫的暖气片听雪声发会儿呆', apply: { roomTemp: 2, hygge: 30, san: 24 } }
      ]
    },

    // === 秩序崩解：远洋信使与雪巷炉火（6 个）===
    {
      id: 'ev_el_mid_ship_letter', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '黑市书摊夹在旧航海杂志里的远洋来信',
      text: '信纸边缘泛着海盐潮气，字里行间记录着几个月前洋面水温骤降时的异常征兆，恰好补上了你推理链上的缺口。',
      choices: [
        { label: '买下杂志把信件原样归档分析', apply: { cash: -60, causeProgress: 12, san: 20 } },
        { label: '只抄录关键日期把书留给下一人', apply: { causeProgress: 9, reputation: 14, san: 22 } }
      ]
    },
    {
      id: 'ev_el_mid_roasted_chestnut', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '铁锅小火焖裂的香甜糖炒栗子',
      text: '金黄粉糯的栗肉冒着热气，剥一颗塞进嘴里满口暖甜，窗外风雪呼啸反而衬得屋里像一座移动的避风港。',
      choices: [
        { label: '边剥边追着旧电影音频慢悠悠吃', apply: { food: -1, hygge: 36, san: 26 } },
        { label: '把剥好的栗肉收进小罐留作宵夜', apply: { food: 1, hp: 6, hygge: 26 } }
      ]
    },
    {
      id: 'ev_el_mid_battery_trade', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '旧电池回收摊主高价收购闲置数据线',
      text: '没想到寒潮中期最紧俏的居然是完好的快充编织线，对方爽快掏出满电移动电源和一把现金跟你以物易物。',
      choices: [
        { label: '换取满电储备块扩充安全屋电力', apply: { battery: 14, cash: 100, san: 18 } },
        { label: '多收现金方便后续拍卖场扫货', apply: { battery: 6, cash: 220, reputation: 10 } }
      ]
    },
    {
      id: 'ev_el_mid_clock_chime', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '街区停电后老座钟准点敲响的八下低鸣',
      text: '浑厚的木质共鸣穿过结霜楼道，提醒大家就算电网安静了，时间依然稳稳向前走着。',
      choices: [
        { label: '借着座钟节奏顺手校准手表时间', apply: { san: 26, hygge: 26 } },
        { label: '点一盏小灯对着表盘静静许个愿', apply: { san: 28, hygge: 30 } }
      ]
    },
    {
      id: 'ev_el_mid_door_draft', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '夜间巡检门缝时发现的新增微弱冷风线',
      text: '用小纸条一试果然有丝丝气流钻进来，趁还没冻透迅速贴上备用的发泡棉胶条，室内温度瞬间稳住不动。',
      choices: [
        { label: '加贴双层密封条把漏风彻底堵死', apply: { roomTemp: 3, san: 20, hygge: 22 } },
        { label: '顺带检查一遍阳台的排水孔保温塞', apply: { roomTemp: 2, battery: 5, san: 22 } }
      ]
    },
    {
      id: 'ev_el_mid_watch_pass', phase: 'mid', weight: 6, unique: true, genre: 'suspense',
      title: '侦察员悄悄塞在窗台下的冻原安全通行徽',
      text: '一枚刻着微缩灯塔图案的旧铜牌，凭它能在霜港夜间交换站避开不少无谓盘查，还能多听两句新鲜情报。',
      choices: [
        { label: '妥善收进贴身口袋备作外勤护符', apply: { reputation: 22, causeProgress: 6, san: 20 } },
        { label: '顺带记下对方留下的暗语暗号', apply: { causeProgress: 10, cash: 90, san: 18 } }
      ]
    },

    // === 深寒长夜：霜穹日蚀与暖灯不灭（6 个）===
    {
      id: 'ev_el_deep_eclipse_noon', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '正午天色骤暗而成的铅紫色霜穹日蚀',
      text: '明明是正午十二点，整座冰封城市却沉入诡异静谧的暮色。你点亮窗边的黄铜油灯，琥珀光晕把黑夜稳稳挡在玻璃外。',
      choices: [
        { label: '静静记录天色由灰转紫的全过程', apply: { causeProgress: 12, san: 22, hygge: 24 } },
        { label: '拉上绒帘守着油灯给自己泡壶热茶', apply: { hygge: 36, san: 28 } }
      ]
    },
    {
      id: 'ev_el_deep_sesame_paste', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '小奶锅里搅得丝滑浓稠的黑芝麻糊',
      text: '焦香绵密又带着微甜，舀一勺吹凉慢咽，感觉胃里像点起了一座温暖的小篝火，连极夜寒意都退避三舍。',
      choices: [
        { label: '端回被窝边暖手边一口口喝完', apply: { food: -1, hp: 12, hygge: 36, san: 26 } },
        { label: '多留半碗配点碎核桃当明天早饭', apply: { food: 1, hp: 8, hygge: 28 } }
      ]
    },
    {
      id: 'ev_el_deep_wind_song', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '暴雪贴着窗缝吹出的低沉大提琴长音',
      text: '听习惯之后不再觉得吓人，反而像整座冬天都在隔着双层玻璃给你放舒缓白噪音。你裹紧毛毯舒舒服服伸了个懒腰。',
      choices: [
        { label: '闭目养神把疲惫彻底放空', apply: { hp: 10, san: 32, hygge: 30 } },
        { label: '在手札上写下今晚的小夜曲感想', apply: { san: 28, hygge: 32, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_el_deep_ember_check', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '夜深清炉灰时意外筛出的一捧耐燃炭块',
      text: '表面还泛着红亮余温，重新拨回进风口再添两片碎木，整只小炉子又能安静稳稳地多烧半个夜晚。',
      choices: [
        { label: '趁热把卧室温度再往上提两度', apply: { roomTemp: 3, battery: 6, hygge: 28 } },
        { label: '收进铁盒留到黎明最冷时段再用', apply: { roomTemp: 2, battery: 10, san: 20 } }
      ]
    },
    {
      id: 'ev_el_deep_star_log', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '电台老李转播的一份高空星光折射简报',
      text: '他笑着说这几天大气干冷透明得不像话，只要把星芒偏移值记下来，早晚能拼出这场寒潮真正的源头曲线。',
      choices: [
        { label: '把数据抄进坐标图与历史记录对比', apply: { causeProgress: 13, san: 22 } },
        { label: '回发一句早点休息注意保暖的祝福', apply: { reputation: 22, hygge: 28, san: 26 } }
      ]
    },
    {
      id: 'ev_el_deep_cat_nap', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '靠着暖垫打盹时梦到满街桂花香的午后',
      text: '醒来时油灯依旧温柔发亮，茶杯里还剩一点温热。原来只要把自己的小窝照顾好，冬天也可以过得这么安稳。',
      choices: [
        { label: '起身喝口温水记住这份好心情', apply: { hp: 8, san: 32, hygge: 34 } },
        { label: '在日记里写下醒来第一个小愿望', apply: { san: 30, hygge: 36 } }
      ]
    },

    // === 极寒终局：远洋回信与钟迎春光（6 个）===
    {
      id: 'ev_el_extreme_dawn_bell', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极寒峰顶清晨远程传来的港口钟声',
      text: '清越洪亮的铜钟声穿透薄霜雪雾，隔着好几个街区都能听得真真切切。全城守灯人都在用各自的方式迎接新一天。',
      choices: [
        { label: '轻拨门内黄铜小铃远程应和一声', apply: { reputation: 24, san: 34, hygge: 38 } },
        { label: '站在窗前安静数完最后一响钟鸣', apply: { san: 36, hygge: 36 } }
      ]
    },
    {
      id: 'ev_el_extreme_ocean_reply', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '远洋浮标终于发回的暖流回升确认码',
      text: '那一串平稳跳动的短波数值让你长长舒了一口气。冰冻海面下方的深层暖流正在悄悄苏醒，长夜就要翻页了。',
      choices: [
        { label: '郑重圈出日期完成最后一张图谱', apply: { causeProgress: 16, san: 34, hygge: 34 } },
        { label: '把好消息同步广播给附近频道', apply: { reputation: 28, san: 32, hygge: 36 } }
      ]
    },
    {
      id: 'ev_el_extreme_butter_toast', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极寒终局小炉烘出的蜂蜜焦糖厚切吐司',
      text: '外面依然冷得连呼气都能瞬间结霜，你的小窝里却飘满焦糖黄油香。咬下去酥软香甜，简直是满级人生胜利感。',
      choices: [
        { label: '配最后半罐热可可慢慢享用', apply: { food: -1, hp: 14, hygge: 42, san: 32 } },
        { label: '留两块当作通关那天的庆功早餐', apply: { food: 1, hygge: 36, san: 28 } }
      ]
    },
    {
      id: 'ev_el_extreme_sun_ribbon', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '冰雾散开后洒进窗台的第一缕橘粉晨光',
      text: '光束刚好落在你的茶杯边缘和旧手札上，冰霜一点点折射出彩虹碎光。这一刻所有的筹备和坚守都变得闪闪发光。',
      choices: [
        { label: '伸手接住窗台那道久违的暖光', apply: { hp: 12, san: 36, hygge: 40 } },
        { label: '翻开手札写下“春光已至”', apply: { causeProgress: 10, san: 34, hygge: 38 } }
      ]
    },
    {
      id: 'ev_el_extreme_seal_peak', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '终局最后一次稳温巡检创下最高反差纪录',
      text: '门外零下极寒，门内却像早春晴日一样舒爽宜人。看着稳如磐石的温度曲线，你忍不住替自己竖起大拇指。',
      choices: [
        { label: '把余热全部留给客厅享受终局', apply: { roomTemp: 3, battery: 8, hygge: 36 } },
        { label: '留一份备用蓄热块圆满收官', apply: { roomTemp: 2, battery: 12, hp: 10 } }
      ]
    },
    {
      id: 'ev_el_extreme_letter_fold', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '折好放进窗台铁盒里的下一季春游清单',
      text: '第一行写着“去老街吃一碗热腾腾的现煮面”，第二行写着“吹一吹不带冰碴子的海风”。窗外雪渐停，好日子就在前面。',
      choices: [
        { label: '合上铁盒微笑着等待结局黎明', apply: { san: 38, hygge: 42 } },
        { label: '再添一行“邀请老李和侦察员喝茶”', apply: { reputation: 20, san: 36, hygge: 40 } }
      ]
    }
  ];

  HC3.EVENTS.push(...ECLIPSE_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
