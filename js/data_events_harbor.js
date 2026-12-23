// 《寒潮末日模拟器 v26.5》30 个霜港电台、暖屋手札与星潮归帆事件库
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});
  HC3.EVENTS = HC3.EVENTS || [];

  const HARBOR_EVENTS = [
    // === 筹备期：霜港电台与暖屋备货（6 个）===
    {
      id: 'ev_hb_prep_shortwave', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '旧货摊淘到的手摇双波段霜港短波收音机',
      text: '旋钮转动时带着清脆的阻尼感，既能收听城市气象台最后一批播报，也能在停电后手摇一分钟听半小时轻音乐。',
      choices: [
        { label: '收进背包并配两节备用锂电池', apply: { cash: -140, battery: 8, san: 22, hygge: 20 } },
        { label: '顺带把天气频道贴纸标在机身侧面', apply: { cash: -150, causeProgress: 5, san: 24, hygge: 20 } }
      ]
    },
    {
      id: 'ev_hb_prep_cedar_sachet', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '手作店最后一盒雪松与橙皮香薰挂包',
      text: '撕开外包装就是清爽干燥的木质橘香，挂在衣柜和玄关里，连冬日厚羽绒服都像晒足了午后阳光。',
      choices: [
        { label: '在客厅和卧室各挂一枚', apply: { cash: -85, hygge: 30, san: 24 } },
        { label: '留一枚在玄关顺便送邻居体验', apply: { cash: -95, reputation: 14, hygge: 26, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_prep_butter_tin', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '烘焙坊清仓的密封黄油曲奇铁盒礼装',
      text: '铁盒密封严实，保质期长到离谱。开盖一股浓郁奶香扑面而来，配热可可简直是冬夜里最稳的小确幸。',
      choices: [
        { label: '整盒囤进防潮零食柜最顶层', apply: { cash: -130, food: 8, hygge: 28, san: 22 } },
        { label: '多买一盒黑巧海盐味留给极寒夜', apply: { cash: -180, food: 12, hygge: 34, san: 24 } }
      ]
    },
    {
      id: 'ev_hb_prep_door_sweep', phase: 'prep', weight: 6, unique: true, genre: 'prep',
      title: '建材城加厚硅胶门底防风密封挡条',
      text: '背胶一撕就能稳稳贴合入户门底缝，门外刮再大的北风，门内地板上连一丝凉意都钻不进来。',
      choices: [
        { label: '仔细量好尺寸给入户门贴严实', apply: { cash: -90, roomTemp: 3, san: 18 } },
        { label: '把阳台推拉门轨道也顺手封一道', apply: { cash: -140, roomTemp: 4, hygge: 22, san: 18 } }
      ]
    },
    {
      id: 'ev_hb_prep_journal_kit', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '文创铺的厚页布面暖屋手札与钢笔套装',
      text: '米黄护眼纸写起字来顺滑不洇墨，用来记每日温差、存粮和窗外雪景，哪怕长夜漫漫也过得很有仪式感。',
      choices: [
        { label: '在扉页写下“1802 暖冬日记”', apply: { cash: -100, san: 26, hygge: 24 } },
        { label: '另附一张气温变化手绘坐标页', apply: { cash: -110, causeProgress: 4, san: 24, hygge: 22 } }
      ]
    },
    {
      id: 'ev_hb_prep_thermal_curtain', phase: 'prep', weight: 6, unique: true, genre: 'cozy',
      title: '家纺店打折的加厚植绒隔热双层窗帘',
      text: '拉上窗帘那刻屋里瞬间安静又暖和，暖黄灯光打在绒面上，像把整个房间裹进了柔软的大毛毯。',
      choices: [
        { label: '立刻挂上客厅落地窗锁住暖气', apply: { cash: -190, roomTemp: 4, hygge: 32, san: 22 } },
        { label: '顺带把卧室窗也换成同色系绒帘', apply: { cash: -240, roomTemp: 5, hygge: 36, san: 26 } }
      ]
    },

    // === 初寒降临：邻里频道与初雪暖灯（6 个）===
    {
      id: 'ev_hb_early_harbor_cast', phase: 'early', weight: 6, unique: true, genre: 'mystery',
      title: '霜港业余电台首次播出的暖心报时信号',
      text: '电流沙沙声后传来一位温柔男声：“今晚港区外风大，大家关好窗、喝口热水，只要灯还在亮着，这座城就没睡。”',
      choices: [
        { label: '调准频率把这段信号记进手札', apply: { causeProgress: 6, san: 24, hygge: 20 } },
        { label: '按频道暗号回发一句平安短波', apply: { battery: -2, reputation: 18, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_early_soup_flask', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '焖烧杯里刚焖透的番茄牛腩浓汤',
      text: '窗外雪粒子噼啪打在玻璃上，拧开杯盖那一瞬间酸甜肉香直冲天花板，配两片烤吐司幸福感直接拉满。',
      choices: [
        { label: '窝在沙发里慢慢喝完一整杯', apply: { food: -1, hp: 10, hygge: 30, san: 24 } },
        { label: '顺手拍张热气腾腾的照片发群里', apply: { food: -1, hygge: 26, san: 20, reputation: 8 } }
      ]
    },
    {
      id: 'ev_hb_early_wool_socks', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '翻箱倒柜找出的高支美利奴厚羊毛袜',
      text: '全新未拆封，软糯厚实还不扎皮肤，套上脚的瞬间连指尖都暖烘烘的，完全忘了外面已经零下二十度。',
      choices: [
        { label: '换上新袜子在屋里舒坦散步', apply: { hp: 8, roomTemp: 1, hygge: 26, san: 20 } },
        { label: '放在烘干袋里再烘暖两分钟', apply: { battery: -1, hygge: 32, san: 24 } }
      ]
    },
    {
      id: 'ev_hb_early_window_robin', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '窗台避风角停驻躲雪的小肥啾',
      text: '一只圆滚滚的麻雀缩在双层玻璃外的遮雨棚下抖雪，歪着小脑袋隔着窗看你屋里亮晶晶的暖黄灯带。',
      choices: [
        { label: '在窗外角放一小撮碎面包屑', apply: { food: -1, hygge: 32, san: 26, reputation: 10 } },
        { label: '画一张小肥啾速写贴在手札上', apply: { hygge: 28, san: 24 } }
      ]
    },
    {
      id: 'ev_hb_early_grid_check', phase: 'early', weight: 6, unique: true, genre: 'prep',
      title: '楼道电表箱旁发现的松动保温胶套',
      text: '检修时瞥见公共管线井边缘有条旧密封条翘了边，及时压紧顺便缠上一圈铝箔胶带，能少掉不少散热损耗。',
      choices: [
        { label: '顺手把接口严严实实封好', apply: { roomTemp: 2, reputation: 16, san: 18 } },
        { label: '顺便拍照发业主群提醒大家自检', apply: { reputation: 20, causeProgress: 4, san: 18 } }
      ]
    },
    {
      id: 'ev_hb_early_tea_blend', phase: 'early', weight: 6, unique: true, genre: 'cozy',
      title: '自己调配的陈皮桂花红茶拼配罐',
      text: '老陈皮的回甘遇上干桂花的清甜，热开水一冲满屋飘香，捧在手心里连呼出的白气都带着甜味。',
      choices: [
        { label: '先焖五分钟再细细品第一泡', apply: { hygge: 30, san: 26 } },
        { label: '分装两小袋挂在门口交换篮', apply: { reputation: 16, cash: 80, hygge: 22 } }
      ]
    },

    // === 秩序崩解：黑市信物与暖屋坚守（6 个）===
    {
      id: 'ev_hb_mid_relay_tape', phase: 'mid', weight: 6, unique: true, genre: 'mystery',
      title: '交换角里无人认领的加密磁带盒',
      text: '盒盖贴着一张霜港气象站的旧标签，背面用圆珠笔写着一串经纬度和一句简短提示：别信第一份停电公告。',
      choices: [
        { label: '带回安全屋用收音机仔细解码', apply: { causeProgress: 10, san: 16, battery: -2 } },
        { label: '先备份记录再交给电台老李核验', apply: { causeProgress: 8, reputation: 18, san: 18 } }
      ]
    },
    {
      id: 'ev_hb_mid_canned_peach', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '深夜盘点时从角落翻出的冰糖黄桃罐头',
      text: '玻璃罐澄亮透光，大块果肉沉浸在清甜糖水里。在人人紧绷的极寒中期，这一口冰甜治愈力堪比满级药水。',
      choices: [
        { label: '舀两勺配温开水慢慢解馋', apply: { food: -1, hp: 10, hygge: 34, san: 26 } },
        { label: '把糖水留着煮明天早上的热燕麦', apply: { food: 1, hygge: 28, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_mid_barter_lamp', phase: 'mid', weight: 6, unique: true, genre: 'prep',
      title: '黑市摊主拿两桶柴油换一只磁吸充电营灯',
      text: '对方手头油多得用不完，却急缺一盏不刺眼又省电的阅读灯。你多余的营灯正好派上大用场。',
      choices: [
        { label: '爽快成交把燃料收进储油角', apply: { battery: 12, cash: 160, reputation: 12 } },
        { label: '顺带多问一条近期物资车路线', apply: { battery: 8, causeProgress: 6, cash: 120 } }
      ]
    },
    {
      id: 'ev_hb_mid_shadow_note', phase: 'mid', weight: 6, unique: true, genre: 'suspense',
      title: '门缝里塞进来的无署名霜港通行草图',
      text: '纸上是工整铅笔绘出的老街防风暗廊，标明了三处避风口与一处早已废弃的太阳能路灯蓄电箱位置。',
      choices: [
        { label: '收进手札并核对小区周边地形', apply: { causeProgress: 8, battery: 6, san: 16 } },
        { label: '谨慎加固门锁再默默记住路线', apply: { roomTemp: 1, causeProgress: 6, san: 20 } }
      ]
    },
    {
      id: 'ev_hb_mid_bread_crust', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '平底锅小火煎出的蒜香黄油脆吐司边',
      text: '滋啦一声黄油化开，金黄酥脆的边缘撒一点点盐花，咔嚓咬下去那一刻，外面风雪再大都跟我没关系。',
      choices: [
        { label: '配一杯热红茶在桌前惬意享用', apply: { food: -1, hygge: 32, san: 24 } },
        { label: '多煎一份留给明天巡逻前垫肚子', apply: { food: 1, hp: 6, hygge: 24 } }
      ]
    },
    {
      id: 'ev_hb_mid_radio_song', phase: 'mid', weight: 6, unique: true, genre: 'cozy',
      title: '霜港电台深夜点播的旧日港口民谣',
      text: '吉他弦声穿过零下五十度的风雪，唱的是夏日傍晚海面上的橘色落日。你靠在暖垫上听完一整首，呼吸都轻快起来。',
      choices: [
        { label: '跟着旋律轻轻哼完副歌', apply: { san: 30, hygge: 28 } },
        { label: '在手札上写下今晚听到的歌词', apply: { san: 26, hygge: 24, causeProgress: 4 } }
      ]
    },

    // === 深寒长夜：极夜回响与暖炉守望（6 个）===
    {
      id: 'ev_hb_deep_ice_harp', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '阳台风铃结霜后奏出的清脆冰琴声',
      text: '极夜的风轻拂过挂着细长冰凌的铜管风铃，叮咚声清冽悦耳，像有一位隐形乐手在窗外给你演奏冬日小夜曲。',
      choices: [
        { label: '坐在暖帘后安静听上五分钟', apply: { san: 30, hygge: 30 } },
        { label: '用旧手机录下这段独一无二的雪声', apply: { san: 24, hygge: 28, causeProgress: 4 } }
      ]
    },
    {
      id: 'ev_hb_deep_harbor_beacon', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '极夜天际线闪现的三短三长橙色信标光',
      text: '那是霜港灯塔重新启用备用储能池的信号。间隔整齐的光束穿透黑沉云层，证明城里仍有不少人守着火种。',
      choices: [
        { label: '用手电筒朝同方向回闪三下致意', apply: { battery: -2, reputation: 22, san: 26, hygge: 24 } },
        { label: '记录闪烁周期推算对方储能余量', apply: { causeProgress: 10, san: 20 } }
      ]
    },
    {
      id: 'ev_hb_deep_ginger_broth', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '小砂锅文火熬出的老姜红糖核桃暖汤',
      text: '微辣的姜香、温润的红糖和酥软核桃仁融成一碗深琥珀色暖汤，喝下去从喉咙一路暖到脚趾尖。',
      choices: [
        { label: '趁热小口喝完再裹上毛毯休息', apply: { food: -1, hp: 14, roomTemp: 1, hygge: 34, san: 26 } },
        { label: '多留半碗装进保温壶随时暖手', apply: { hp: 8, hygge: 30, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_deep_seal_upgrade', phase: 'deep', weight: 6, unique: true, genre: 'prep',
      title: '趁风势稍歇给窗缝补上的双层羊毛毡条',
      text: '极夜最冷的一周终于被你硬生生抗成了恒温温室。指尖扫过窗框，连一点渗风的嘶嘶声都消失得干干净净。',
      choices: [
        { label: '顺带把排风口挡片调至微循环档', apply: { roomTemp: 3, battery: 4, hygge: 24 } },
        { label: '给整面玻璃再贴一层防雾保湿膜', apply: { roomTemp: 2, hygge: 30, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_deep_old_atlas', phase: 'deep', weight: 6, unique: true, genre: 'mystery',
      title: '书架夹层翻出的老版北太平洋寒流海图',
      text: '泛黄纸页上用红笔圈出的几处海温异常点，竟和这几天霜港电台报出的气压低谷位置完全重合。',
      choices: [
        { label: '把两条曲线叠在一起做个比对', apply: { causeProgress: 12, san: 20 } },
        { label: '拍照留档并把重点标在墙壁白板上', apply: { causeProgress: 9, hygge: 18, san: 22 } }
      ]
    },
    {
      id: 'ev_hb_deep_candle_story', phase: 'deep', weight: 6, unique: true, genre: 'cozy',
      title: '极夜小憩时在蜂蜡烛光下读完的一篇旧游记',
      text: '纸上写着海边集市清晨的咸风和现烤鱼饼，你在暖融融的被窝里读着读着，嘴角不知不觉扬了起来。',
      choices: [
        { label: '折好书角准备明天继续看下一章', apply: { san: 30, hygge: 32 } },
        { label: '在空白页尾写下对春天的第一句愿望', apply: { san: 28, hygge: 34, causeProgress: 4 } }
      ]
    },

    // === 极寒终局：星潮归帆与春晓来信（6 个）===
    {
      id: 'ev_hb_extreme_star_tide', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '极寒峰顶夜空中缓缓流动的星潮银带',
      text: '云层难得裂开一条辽阔缝隙，银河与淡蓝极光交织着悬在冰封城市上方。你站在暖透的窗前端着热饮，像在包厢里看宇宙演出。',
      choices: [
        { label: '靠着暖气片把整片星潮记在心里', apply: { san: 36, hygge: 38 } },
        { label: '在手札最后一页画下这片星空', apply: { san: 32, hygge: 36, causeProgress: 8 } }
      ]
    },
    {
      id: 'ev_hb_extreme_final_call', phase: 'extreme', weight: 6, unique: true, genre: 'mystery',
      title: '霜港电台传来的第一条冰层松动预报',
      text: '短波里终于不再是警报音，播音员带着压不住的笑意宣布：高空暖脊正在缓慢南移，最冷的那一关马上就要翻篇了。',
      choices: [
        { label: '激动地划掉倒计时日历上的一格', apply: { causeProgress: 14, san: 32, hygge: 32 } },
        { label: '通过频道向全城守灯人报一声平安', apply: { reputation: 26, san: 30, hygge: 30 } }
      ]
    },
    {
      id: 'ev_hb_extreme_oven_apples', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '小电炉烘出的肉桂蜂蜜焦糖苹果片',
      text: '果香混着肉桂甜意填满整间屋子，窗外还是零下八十度的极寒终局，你却在 25℃ 的小窝里嚼着热乎乎的苹果干笑出声。',
      choices: [
        { label: '配一杯热可可享受到最后一片', apply: { food: -1, hp: 14, hygge: 40, san: 30 } },
        { label: '留几片夹进明天早晨的燕麦粥里', apply: { food: 1, hygge: 34, san: 26 } }
      ]
    },
    {
      id: 'ev_hb_extreme_harbor_sail', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '晨雾尽头隐约亮起的破冰船归航探照灯',
      text: '雪原远处升起一束笔直温暖的白光，缓缓划开厚重霜幕。你忽然真切感觉到，漫长寒潮终究只是一段将被写进故事的冬天。',
      choices: [
        { label: '给窗台小灯也调到最亮的迎晨档', apply: { battery: -2, reputation: 22, hygge: 36, san: 32 } },
        { label: '在日记里郑重写下“归帆已见”', apply: { causeProgress: 10, hygge: 34, san: 32 } }
      ]
    },
    {
      id: 'ev_hb_extreme_core_sync', phase: 'extreme', weight: 6, unique: true, genre: 'prep',
      title: '终局微调暖屋核心时多榨出的一成余热',
      text: '经过整整一个月的打磨，你的暖屋循环系统已经运转得像精密瑞士表。轻轻拨动一次阀门，温度又稳稳多锁了两度。',
      choices: [
        { label: '把余热全部导给客厅保持极致舒适', apply: { roomTemp: 3, battery: 6, hygge: 34 } },
        { label: '分出一部分储备成应急蓄热块', apply: { roomTemp: 2, battery: 10, hp: 10 } }
      ]
    },
    {
      id: 'ev_hb_extreme_spring_bookmark', phase: 'extreme', weight: 6, unique: true, genre: 'cozy',
      title: '压在手札最后一页的干枯迎春花书签',
      text: '那是寒潮来前你在路边捡到夹进去的，如今花瓣依旧嫩黄发亮。你轻抚着书签微笑着想：很快就能出门再看一遍真正的春风了。',
      choices: [
        { label: '合上手札等待黎明彻底亮起', apply: { san: 36, hygge: 40 } },
        { label: '在书签背面写下新的下一程心愿', apply: { san: 34, hygge: 38, reputation: 14 } }
      ]
    }
  ];

  HC3.EVENTS.push(...HARBOR_EVENTS);
})(typeof window !== 'undefined' ? window : globalThis);
