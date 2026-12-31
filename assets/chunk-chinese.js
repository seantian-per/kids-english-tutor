/* Kids English AI Tutor — 语文 Chinese column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){
  TEXTBOOK.chinese = {
      book:"人教版（统编）语文",
      grades:{
        1:[
          {sem:"上册", units:[
            {title:"我上学了", sub:"我是中国人、我爱我们的祖国、我是小学生、我爱学语文", ico:"🎒",
             lessons:["zh-g1a-zhongguoren", "zh-g1a-zuguo", "zh-g1a-xiaoxuesheng", "zh-g1a-aixueyuwen"]},
            {title:"第一单元 · 识字", sub:"天地人、金木水火土、口耳目手足、日月山川、语文园地一、快乐读书吧", ico:"🌞",
             lessons:["zh-char-tiandi", "zh-char-jinmu", "zh-char-kouermu", "zh-g1a-riyueshanchuan", "zh-g1a-yuandi1", "zh-g1a-dushuba"]},
            {title:"第二单元 · 汉语拼音", sub:"a o e、i u ü、b p m f、d t n l、语文园地二", ico:"🔤",
             lessons:["zh-g1a-py-aoe", "zh-g1a-py-iuyu", "zh-g1a-py-bpmf", "zh-g1a-py-dtnl", "zh-g1a-yuandi2"]},
            {title:"第三单元 · 汉语拼音", sub:"g k h、j q x、z c s、zh ch sh r、y w、语文园地三", ico:"🔤",
             lessons:["zh-g1a-py-gkh", "zh-g1a-py-jqx", "zh-g1a-py-zcs", "zh-g1a-py-zhchshr", "zh-g1a-py-yw", "zh-g1a-yuandi3"]},
            {title:"第四单元 · 汉语拼音", sub:"ai ei ui、ao ou iu、ie üe er、an en in un ün、ang eng ing ong、语文园地四", ico:"🔤",
             lessons:["zh-g1a-py-aieiui", "zh-g1a-py-aoouiu", "zh-g1a-py-ieueer", "zh-g1a-py-anenin", "zh-g1a-py-angengingong", "zh-g1a-yuandi4"]},
            {title:"第五单元 · 阅读", sub:"秋天、江南、雪地里的小画家、四季、语文园地五", ico:"🍂",
             lessons:["zh-text-qiutian", "zh-poem-jiangnan", "zh-text-xuedi", "zh-text-siji", "zh-g1a-yuandi5"]},
            {title:"第六单元 · 识字", sub:"对韵歌、日月明、小书包、升国旗、语文园地六", ico:"☁️",
             lessons:["zh-g1a-duiyunge", "zh-g1a-riyueming", "zh-text-xiaoshubao", "zh-text-shengguoqi", "zh-g1a-yuandi6"]},
            {title:"第七单元 · 阅读", sub:"小小的船、影子、两件宝、语文园地七", ico:"🌙",
             lessons:["zh-text-xiaochuan", "zh-text-yingzi", "zh-g1a-liangjianbao", "zh-g1a-yuandi7"]},
            {title:"第八单元 · 阅读", sub:"比尾巴、乌鸦喝水、雨点儿、语文园地八", ico:"🐒",
             lessons:["zh-text-biweiba", "zh-text-wuya", "zh-g1a-yudianer", "zh-g1a-yuandi8"]} ]},
          {sem:"下册", units:[
            {title:"第一单元 · 识字", sub:"春夏秋冬、姓氏歌、小青蛙、猜字谜", ico:"🍂",
             lessons:["zh-char-seasons", "zh-char-surnames", "zh-char-qing", "zh-char-caizimi"]},
            {title:"第二单元 · 课文", sub:"春晓、小池、四个太阳、我多想去看看", ico:"🌸",
             lessons:["zh-poem-chunxiao", "zh-poem-xiaochi", "zh-text-sun", "zh-text-woxiang", "zh-text-yigejie"]},
            {title:"第三单元 · 识字", sub:"动物儿歌、操场上、学校生活", ico:"🏫",
             lessons:["zh-char-insects", "zh-char-caochang", "zh-char-school", "zh-char-actions"]},
            {title:"第四单元 · 课文", sub:"小公鸡和鸭子、树和喜鹊、夜色", ico:"🐓",
             lessons:["zh-text-gongji", "zh-text-shu", "zh-poem-jingye", "zh-text-zenmedo", "zh-text-yese"]},
            {title:"第五单元 · 课文", sub:"端午粽、彩虹、文具的家、一分钟", ico:"🍙",
             lessons:["zh-text-duanwuzong", "zh-text-caihong", "zh-text-wenju", "zh-text-yifenzhong"]},
            {title:"第六单元 · 课文", sub:"小猴子下山、棉花姑娘、咕咚", ico:"🐒",
             lessons:["zh-text-xiaohouzi", "zh-text-mianhua", "zh-text-gudong", "zh-text-xiaobihu"]},
            {title:"第七单元 · 语文园地", sub:"食物、交通、画鸡、池上、口语交际", ico:"🖼️",
             lessons:["zh-char-food", "zh-char-traffic", "zh-poem-huaji", "zh-poem-chishang", "zh-talk-life", "zh-talk-dadianhua"]}]}],
        2:[
          {sem:"上册", units:[
            {title:"第一单元 · 课文", sub:"小蝌蚪找妈妈、植物妈妈有办法", ico:"🐸",
             lessons:["zh-text-kedou", "zh-text-woshishenme", "zh-text-zhiwu", "zh-poem-lushan", "zh-poem-deng"]},
            {title:"第二单元 · 识字", sub:"场景歌、树之歌、拍手歌、田家四季歌", ico:"🌳",
             lessons:["zh-char-changjing", "zh-char-trees", "zh-char-paishouge", "zh-char-tianjia"]},
            {title:"第三单元 · 课文", sub:"曹冲称象、玲玲的画、一封信、妈妈睡了", ico:"🐘",
             lessons:["zh-text-caochong", "zh-text-lingling", "zh-text-yifengxin", "zh-text-mamashuile"]},
            {title:"第四单元 · 课文", sub:"黄山奇石、日月潭、葡萄沟", ico:"⛰️",
             lessons:["zh-text-huangshan", "zh-text-riyuetan", "zh-text-putaogou", "zh-poem-xunyinzhe", "zh-poem-yeju"]},
            {title:"第五单元 · 课文", sub:"坐井观天、寒号鸟、我要的是葫芦", ico:"🐦",
             lessons:["zh-text-zuojing", "zh-text-hanniao", "zh-text-hulu", "zh-poem-chile", "zh-poem-meihua"]},
            {title:"第六单元 · 课文", sub:"难忘的泼水节、狐假虎威、纸船和风筝", ico:"💦",
             lessons:["zh-text-poshuijie", "zh-text-hujiahuwei", "zh-text-zhichuan", "zh-text-fengwawa", "zh-poem-minnong"]},
            {title:"第七单元 · 语文园地", sub:"天气、反义词、口语交际·做手工", ico:"↔️",
             lessons:["zh-char-weather", "zh-char-fanyici", "zh-talk-zuoshougong"]}]},
          {sem:"下册", units:[
            {title:"第一单元 · 课文", sub:"村居、咏柳、找春天、开满鲜花的小路", ico:"🪁",
             lessons:["zh-poem-cunju", "zh-poem-yongliu", "zh-text-zhaochuntian", "zh-text-xianhuaxiaolu", "zh-text-zhishu"]},
            {title:"第二单元 · 课文", sub:"雷锋叔叔你在哪里、千人糕、一匹出色的马", ico:"❤️",
             lessons:["zh-text-leifeng", "zh-text-gao", "zh-text-yipima", "zh-poem-zengwanglun"]},
            {title:"第三单元 · 识字", sub:"神州大地、传统节日、贝的故事、中国美食", ico:"🏮",
             lessons:["zh-char-homeland", "zh-char-festival", "zh-char-bei", "zh-char-meishi"]},
            {title:"第四单元 · 课文", sub:"彩色的梦、沙滩上的童话、雾在哪里", ico:"🌈",
             lessons:["zh-text-caisede", "zh-text-shatan", "zh-text-xiaochongzi", "zh-text-wu"]},
            {title:"第五单元 · 寓言与故事", sub:"亡羊补牢、揠苗助长、小马过河", ico:"🐑",
             lessons:["zh-text-wangyang", "zh-text-yamiaozhuzhang", "zh-text-xiaoma"]},
            {title:"第六单元 · 课文", sub:"雷雨、太空生活趣事多、大象的耳朵", ico:"⛈️",
             lessons:["zh-text-leiyu", "zh-text-taikong", "zh-text-daxiang", "zh-text-zhizhukaidian", "zh-text-qingwamaiditang"]},
            {title:"第七单元 · 古诗与语文园地", sub:"绝句、望天门山、羿射九日、偏旁部首", ico:"📜",
             lessons:["zh-poem-jueju", "zh-poem-caosong", "zh-poem-xihu", "zh-poem-tianmen", "zh-text-yisherijiu", "zh-char-bushou", "zh-talk-tushuguan"]}]}]}};

  TEXTBOOK.chinese.grades[3] = [{"sem":"上册","units":[{"title":"第一单元","sub":"大青树下的小学、花的学校、不懂就要问","ico":"🌳","lessons":["zh-g3a-01","zh-g3a-02","zh-g3a-03","zh-g3a-04"]},{"title":"第二单元","sub":"铺满金色巴掌的水泥道、秋天的雨、听听秋的声音","ico":"🍂","lessons":["zh-g3a-05","zh-g3a-06","zh-g3a-07","zh-g3a-08"]},{"title":"第三单元","sub":"卖火柴的小女孩、那一定会很好、在牛肚子里旅行","ico":"🕯️","lessons":["zh-g3a-09","zh-g3a-10","zh-g3a-11"]},{"title":"第四单元","sub":"一块奶酪、总也倒不了的老屋、胡萝卜先生的长胡子","ico":"🧀","lessons":["zh-g3a-12","zh-g3a-13","zh-g3a-14","zh-g3a-15"]},{"title":"第五单元","sub":"夜书所见、搭船的鸟、金色的草地","ico":"🍂","lessons":["zh-g3a-16","zh-g3a-17","zh-g3a-18"]},{"title":"第六单元","sub":"富饶的西沙群岛、海滨小城、美丽的小兴安岭","ico":"🏝️","lessons":["zh-g3a-19","zh-g3a-20","zh-g3a-21","zh-g3a-22"]},{"title":"第七单元","sub":"大自然的声音、父亲、树林和鸟、口语交际·我的暑假生活","ico":"🎵","lessons":["zh-g3a-23","zh-g3a-24","zh-g3a-25"]},{"title":"第八单元","sub":"语文园地·词语积累、习作·猜猜他是谁、语文园地·日积月累","ico":"🧺","lessons":["zh-g3a-26","zh-g3a-27","zh-g3a-28"]}]},{"sem":"下册","units":[{"title":"第一单元","sub":"绝句、燕子、荷花","ico":"🐦","lessons":["zh-g3b-01","zh-g3b-02","zh-g3b-03","zh-g3b-04"]},{"title":"第二单元","sub":"守株待兔、陶罐和铁罐、鹿角和鹿腿","ico":"🐰","lessons":["zh-g3b-05","zh-g3b-06","zh-g3b-07","zh-g3b-08"]},{"title":"第三单元","sub":"池子与河流、元日、纸的发明","ico":"🏞️","lessons":["zh-g3b-09","zh-g3b-10","zh-g3b-11"]},{"title":"第四单元","sub":"赵州桥、一幅名扬中外的画、花钟","ico":"🌉","lessons":["zh-g3b-12","zh-g3b-13","zh-g3b-14","zh-g3b-15"]},{"title":"第五单元","sub":"小虾、三衢道中、小真的长头发","ico":"🦐","lessons":["zh-g3b-16","zh-g3b-17","zh-g3b-18"]},{"title":"第六单元","sub":"我变成了一棵树、童年的水墨画、剃头大师","ico":"🌳","lessons":["zh-g3b-19","zh-g3b-20","zh-g3b-21","zh-g3b-22"]},{"title":"第七单元","sub":"我不能失信、方帽子店、习作·我的植物朋友","ico":"🤝","lessons":["zh-g3b-23","zh-g3b-24","zh-g3b-25"]},{"title":"第八单元","sub":"语文园地·词句段运用、口语交际·春游去哪儿玩、语文园地·日积月累","ico":"🧺","lessons":["zh-g3b-26","zh-g3b-27","zh-g3b-28"]}]}];
  TEXTBOOK.chinese.grades[4] = [{"sem":"上册","units":[{"title":"第一单元","sub":"观潮、走月亮、现代诗二首","ico":"🌊","lessons":["zh-g4a-01","zh-g4a-02","zh-g4a-03","zh-g4a-04"]},{"title":"第二单元","sub":"暮江吟、一个豆荚里的五粒豆、蝙蝠和雷达","ico":"🌇","lessons":["zh-g4a-05","zh-g4a-06","zh-g4a-07","zh-g4a-08"]},{"title":"第三单元","sub":"蝴蝶的家、题西林壁、爬山虎的脚","ico":"🦋","lessons":["zh-g4a-09","zh-g4a-10","zh-g4a-11","zh-g4a-12"]},{"title":"第四单元","sub":"盘古开天地、精卫填海、普罗米修斯","ico":"🌍","lessons":["zh-g4a-13","zh-g4a-14","zh-g4a-15","zh-g4a-16"]},{"title":"第五单元","sub":"雪梅、麻雀、爬天都峰","ico":"❄️","lessons":["zh-g4a-17","zh-g4a-18","zh-g4a-19","zh-g4a-20"]},{"title":"第六单元","sub":"一只窝囊的大老虎、陀螺、出塞","ico":"🐯","lessons":["zh-g4a-21","zh-g4a-22","zh-g4a-23","zh-g4a-24"]},{"title":"第七单元","sub":"王戎不取道旁李、西门豹治邺、口语交际·我们与环境","ico":"🍑","lessons":["zh-g4a-25","zh-g4a-26","zh-g4a-27"]},{"title":"第八单元","sub":"语文园地·词句段运用、习作·推荐一个好地方、语文园地·日积月累","ico":"🧺","lessons":["zh-g4a-28","zh-g4a-29","zh-g4a-30"]}]},{"sem":"下册","units":[{"title":"第一单元","sub":"四时田园杂兴、乡下人家、天窗","ico":"🌾","lessons":["zh-g4b-01","zh-g4b-02","zh-g4b-03","zh-g4b-04"]},{"title":"第二单元","sub":"琥珀、飞向蓝天的恐龙、纳米技术就在我们身边","ico":"🪨","lessons":["zh-g4b-05","zh-g4b-06","zh-g4b-07","zh-g4b-08"]},{"title":"第三单元","sub":"宿新市徐公店、短诗三首、绿","ico":"🦋","lessons":["zh-g4b-09","zh-g4b-10","zh-g4b-11","zh-g4b-12"]},{"title":"第四单元","sub":"在天晴了的时候、猫、母鸡","ico":"☀️","lessons":["zh-g4b-13","zh-g4b-14","zh-g4b-15","zh-g4b-16"]},{"title":"第五单元","sub":"清平乐·村居、海上日出、记金华的双龙洞","ico":"🏡","lessons":["zh-g4b-17","zh-g4b-18","zh-g4b-19","zh-g4b-20"]},{"title":"第六单元","sub":"铁杵成针、小英雄雨来、我们家的男子汉","ico":"🪡","lessons":["zh-g4b-21","zh-g4b-22","zh-g4b-23","zh-g4b-24"]},{"title":"第七单元","sub":"芙蓉楼送辛渐、黄继光、挑山工","ico":"🌧️","lessons":["zh-g4b-25","zh-g4b-26","zh-g4b-27","zh-g4b-28"]},{"title":"第八单元","sub":"口语交际·转述、语文园地·词句段运用、习作·我的动物朋友","ico":"🗣️","lessons":["zh-g4b-29","zh-g4b-30","zh-g4b-31","zh-g4b-32"]}]}];
  TEXTBOOK.chinese.grades[5] = [{"sem":"上册","units":[{"title":"第一单元","sub":"1 桂花雨、2 落花生、3* 珍珠鸟、口语交际·制定班级公约、习作·我的心爱之物、语文园地","ico":"🌼","lessons":["zh-g5a-03","zh-g5a-02","zh-g5a-04","zh-g5a-27","zh-g5a-xinaizhiwu","zh-g5a-yuandi1"]},{"title":"第二单元 · 阅读策略单元","sub":"4 冀中的地道战、5 将相和、6 什么比猎豹的速度更快、7 “诺曼底号”遇难记、习作·“漫画”老师、语文园地","ico":"🚀","lessons":["zh-g5a-09","zh-g5a-07","zh-g5a-08","zh-g5a-nuomandi","zh-g5a-manhualaoshi","zh-g5a-yuandi2"]},{"title":"第三单元","sub":"8 猎人海力布、9 牛郎织女（一）、10* 牛郎织女（二）、口语交际·讲民间故事、习作·故事新编、语文园地、快乐读书吧·从前有座山","ico":"🌌","lessons":["zh-g5a-hailibu","zh-g5a-niulang1","zh-g5a-niulang2","zh-g5a-jiangushi","zh-g5a-gushixinbian","zh-g5a-yuandi3","zh-g5a-kuailedushu"]},{"title":"第四单元","sub":"11 古诗三首（示儿、题临安邸、己亥杂诗）、12 少年中国说（节选）、13 圆明园的毁灭、14* 梅兰芳蓄须明志、习作·二十年后的家乡、语文园地","ico":"🇨🇳","lessons":["zh-g5a-05","zh-g5a-10","zh-g5a-16","zh-g5a-11","zh-g5a-12","zh-g5a-meilanfang","zh-g5a-ershinian","zh-g5a-yuandi4"]},{"title":"第五单元 · 习作单元","sub":"15 太阳、16 金字塔、习作·介绍一种事物、例文·鲸、例文·风向袋的制作","ico":"☀️","lessons":["zh-g5a-14","zh-g5a-jinzita","zh-g5a-29","zh-g5a-jing","zh-g5a-fengxiangdai"]},{"title":"第六单元","sub":"17 慈母情深、18 父爱之舟、19* 航天员写给孩子的信、口语交际·父母之爱、习作·我想对您说、语文园地","ico":"💛","lessons":["zh-g5a-17","zh-g5a-18","zh-g5a-hangtian","zh-g5a-fumuzhiai","zh-g5a-xiangdui","zh-g5a-yuandi6"]},{"title":"第七单元","sub":"20 古诗三首（山居秋暝、枫桥夜泊、早春呈水部张十八员外）、21 第一场雪、22 白鹭、习作·我最喜爱的季节、语文园地","ico":"❄️","lessons":["zh-g5a-20","zh-g5a-fengqiao","zh-g5a-zaochun","zh-g5a-xue","zh-g5a-01","zh-g5a-jijie","zh-g5a-yuandi7"]},{"title":"第八单元","sub":"23 古人谈读书、24 忆读书、25* 走遍天下书为侣、习作·推荐一本书、语文园地","ico":"📚","lessons":["zh-g5a-24","zh-g5a-25","zh-g5a-zhoubian","zh-g5a-tuijianshu","zh-g5a-yuandi8"]}]},{"sem":"下册","units":[{"title":"第一单元","sub":"四时田园杂兴、祖父的园子、月是故乡明","ico":"🌾","lessons":["zh-g5b-01","zh-g5b-02","zh-g5b-03"]},{"title":"第二单元","sub":"梅花魂、草船借箭、景阳冈","ico":"🌸","lessons":["zh-g5b-04","zh-g5b-05","zh-g5b-06","zh-g5b-07"]},{"title":"第三单元","sub":"红楼春趣、稚子弄冰、青山处处埋忠骨","ico":"🪁","lessons":["zh-g5b-08","zh-g5b-09","zh-g5b-10"]},{"title":"第四单元","sub":"军神、清贫、人物描写一组","ico":"🎖️","lessons":["zh-g5b-11","zh-g5b-12","zh-g5b-13","zh-g5b-14"]},{"title":"第五单元","sub":"自相矛盾、田忌赛马、跳水","ico":"🛡️","lessons":["zh-g5b-15","zh-g5b-16","zh-g5b-17"]},{"title":"第六单元","sub":"村晚、威尼斯的小艇、牧场之国","ico":"🌇","lessons":["zh-g5b-18","zh-g5b-19","zh-g5b-20","zh-g5b-21"]},{"title":"第七单元","sub":"手指、童年的发现、口语交际·怎么表演课本剧","ico":"🖐️","lessons":["zh-g5b-22","zh-g5b-23","zh-g5b-24"]},{"title":"第八单元","sub":"语文园地·词句段运用、习作·他____了、语文园地·日积月累","ico":"🧺","lessons":["zh-g5b-25","zh-g5b-26","zh-g5b-27"]}]}];
  TEXTBOOK.chinese.grades[6] = [{"sem":"上册","units":[{"title":"第一单元","sub":"草原、丁香结、宿建德江","ico":"🐎","lessons":["zh-g6a-01","zh-g6a-02","zh-g6a-03","zh-g6a-04"]},{"title":"第二单元","sub":"七律·长征、狼牙山五壮士、开国大典","ico":"🇨🇳","lessons":["zh-g6a-05","zh-g6a-06","zh-g6a-07","zh-g6a-08"]},{"title":"第三单元","sub":"六月二十七日望湖楼醉书、竹节人、宇宙生命之谜","ico":"🌧️","lessons":["zh-g6a-09","zh-g6a-10","zh-g6a-11","zh-g6a-12"]},{"title":"第四单元","sub":"桥、穷人、在柏林","ico":"🌉","lessons":["zh-g6a-13","zh-g6a-14","zh-g6a-15","zh-g6a-16"]},{"title":"第五单元","sub":"伯牙鼓琴、书戴嵩画牛、少年闰土","ico":"🎵","lessons":["zh-g6a-17","zh-g6a-18","zh-g6a-19"]},{"title":"第六单元","sub":"好的故事、我的伯父鲁迅先生、有的人","ico":"🌊","lessons":["zh-g6a-20","zh-g6a-21","zh-g6a-22","zh-g6a-23"]},{"title":"第七单元","sub":"月光曲、京剧趣谈、口语交际·演讲","ico":"🎹","lessons":["zh-g6a-24","zh-g6a-25","zh-g6a-26"]},{"title":"第八单元","sub":"语文园地·词句段运用、习作·多彩的活动、语文园地·日积月累","ico":"🧺","lessons":["zh-g6a-27","zh-g6a-28","zh-g6a-29"]}]},{"sem":"下册","units":[{"title":"第一单元","sub":"北京的春节、腊八粥、寒食","ico":"🧧","lessons":["zh-g6b-01","zh-g6b-02","zh-g6b-03"]},{"title":"第二单元","sub":"藏戏、鲁滨逊漂流记、骑鹅旅行记","ico":"🎭","lessons":["zh-g6b-04","zh-g6b-05","zh-g6b-06"]},{"title":"第三单元","sub":"汤姆·索亚历险记、匆匆、那个星期天","ico":"🗺️","lessons":["zh-g6b-07","zh-g6b-08","zh-g6b-09"]},{"title":"第四单元","sub":"马诗、十六年前的回忆、董存瑞舍生炸暗堡","ico":"🐎","lessons":["zh-g6b-10","zh-g6b-11","zh-g6b-12"]},{"title":"第五单元","sub":"为人民服务、金色的鱼钩、石灰吟","ico":"🇨🇳","lessons":["zh-g6b-13","zh-g6b-14","zh-g6b-15"]},{"title":"第六单元","sub":"学弈、两小儿辩日、真理诞生于一百个问号之后","ico":"♟️","lessons":["zh-g6b-16","zh-g6b-17","zh-g6b-18","zh-g6b-19"]},{"title":"第七单元","sub":"竹石、他们那时候多有趣啊、口语交际·同读一本书","ico":"🎋","lessons":["zh-g6b-20","zh-g6b-21","zh-g6b-22"]},{"title":"第八单元","sub":"语文园地·词句段运用、习作·让真情自然流露、语文园地·日积月累","ico":"🧺","lessons":["zh-g6b-23","zh-g6b-24","zh-g6b-25"]}]}];

  /* ---------- Chinese module （语文） ----------
     拼音 (initials / finals / whole syllables), 识字 (characters
     with pinyin, word formation and sentence reading checked
     leniently by ASR), 古诗 (short well-known poems, line by
     line listen and recite) and 看图说话 (picture prompts,
     speak a sentence, always encouraged). Every topic starts
     with a from-zero explanation. Difficulty scales content and
     stars (Easy x1/3, Default x1, Hard x2) like the others. */
  var PINYIN_INITIALS = [
    {p:"b", c:"爸", word:"爸爸", pic:"👨", alias:["波"]},
    {p:"p", c:"苹", word:"苹果", pic:"🍎", alias:["坡"]},
    {p:"m", c:"妈", word:"妈妈", pic:"👩", alias:["摸"]},
    {p:"f", c:"飞", word:"飞机", pic:"✈️", alias:["佛"]},
    {p:"d", c:"大", word:"大象", pic:"🐘", alias:["得"]},
    {p:"t", c:"兔", word:"兔子", pic:"🐰", alias:["特"]},
    {p:"n", c:"牛", word:"牛奶", pic:"🥛", alias:["讷"]},
    {p:"l", c:"老", word:"老虎", pic:"🐯", alias:["勒"]},
    {p:"g", c:"鸽", word:"鸽子", pic:"🕊️", alias:["哥"]},
    {p:"k", c:"孔", word:"孔雀", pic:"🦚", alias:["科"]},
    {p:"h", c:"猴", word:"猴子", pic:"🐵", alias:["喝"]},
    {p:"j", c:"鸡", word:"公鸡", pic:"🐔", alias:["鸡", "机"]},
    {p:"q", c:"气", word:"气球", pic:"🎈", alias:["七", "气"]},
    {p:"x", c:"西", word:"西瓜", pic:"🍉", alias:["西", "稀"]},
    {p:"zh", c:"蜘", word:"蜘蛛", pic:"🕷️", alias:["知", "蜘"]},
    {p:"ch", c:"茶", word:"喝茶", pic:"🍵", alias:["吃", "茶"]},
    {p:"sh", c:"狮", word:"狮子", pic:"🦁", alias:["诗", "狮"]},
    {p:"r", c:"日", word:"日出", pic:"☀️", alias:["日"]},
    {p:"z", c:"字", word:"写字", pic:"✏️", alias:["资", "字"]},
    {p:"c", c:"草", word:"小草", pic:"🌿", alias:["雌", "草"]},
    {p:"s", c:"伞", word:"雨伞", pic:"☂️", alias:["思", "伞"]},
    {p:"y", c:"鱼", word:"小鱼", pic:"🐟", alias:["衣", "鱼"]},
    {p:"w", c:"娃", word:"娃娃", pic:"🧸", alias:["乌", "娃"]}
  ];
  var PINYIN_FINALS = [
    {p:"a", c:"阿", word:"阿姨", pic:"👩", alias:["啊", "阿"]},
    {p:"o", c:"喔", word:"公鸡喔喔叫", pic:"🐔", alias:["喔", "哦"]},
    {p:"e", c:"鹅", word:"白鹅", pic:"🦢", alias:["鹅", "饿"]},
    {p:"i", c:"衣", word:"衣服", pic:"👕", alias:["衣", "一"]},
    {p:"u", c:"乌", word:"乌鸦", pic:"🐦", alias:["乌", "屋"]},
    {p:"ü", c:"鱼", word:"小鱼", pic:"🐟", alias:["鱼", "玉"]},
    {p:"ai", c:"爱", word:"爱心", pic:"❤️", alias:["爱", "哎"]},
    {p:"ei", c:"杯", word:"杯子", pic:"🥛", alias:["杯", "诶"]},
    {p:"ui", c:"水", word:"喝水", pic:"💧", alias:["水", "威"]},
    {p:"ao", c:"猫", word:"小猫", pic:"🐱", alias:["猫", "熬"]},
    {p:"ou", c:"狗", word:"小狗", pic:"🐶", alias:["狗", "欧"]},
    {p:"iu", c:"牛", word:"小牛", pic:"🐮", alias:["牛", "优"]},
    {p:"ie", c:"叶", word:"叶子", pic:"🍃", alias:["叶", "耶"]},
    {p:"üe", c:"月", word:"月亮", pic:"🌙", alias:["月", "约"]},
    {p:"er", c:"耳", word:"耳朵", pic:"👂", alias:["耳", "二"]},
    {p:"an", c:"山", word:"大山", pic:"⛰️", alias:["山", "安"]},
    {p:"en", c:"门", word:"大门", pic:"🚪", alias:["门", "恩"]},
    {p:"in", c:"心", word:"爱心", pic:"💖", alias:["心", "音"]},
    {p:"un", c:"春", word:"春天", pic:"🌸", alias:["春", "温"]},
    {p:"ün", c:"云", word:"白云", pic:"☁️", alias:["云", "军"]},
    {p:"ang", c:"羊", word:"山羊", pic:"🐐", alias:["羊", "昂"]},
    {p:"eng", c:"灯", word:"台灯", pic:"💡", alias:["灯", "风"]},
    {p:"ing", c:"星", word:"星星", pic:"⭐", alias:["星", "鹰"]},
    {p:"ong", c:"龙", word:"小龙", pic:"🐲", alias:["龙", "红"]}
  ];
  var PINYIN_WHOLE = [
    {p:"zhi", c:"蜘", word:"蜘蛛", pic:"🕷️"}, {p:"chi", c:"吃", word:"吃瓜", pic:"🍉"},
    {p:"shi", c:"狮", word:"狮子", pic:"🦁"}, {p:"ri", c:"日", word:"日出", pic:"☀️"},
    {p:"zi", c:"字", word:"写字", pic:"✏️"}, {p:"ci", c:"词", word:"词语", pic:"📖"},
    {p:"si", c:"丝", word:"蚕丝", pic:"🐛"}, {p:"yi", c:"衣", word:"衣服", pic:"👕"},
    {p:"wu", c:"乌", word:"乌鸦", pic:"🐦"}, {p:"yu", c:"鱼", word:"小鱼", pic:"🐟"},
    {p:"ye", c:"叶", word:"叶子", pic:"🍃"}, {p:"yue", c:"月", word:"月亮", pic:"🌙"},
    {p:"yuan", c:"圆", word:"圆圈", pic:"⭕"}, {p:"yin", c:"音", word:"音乐", pic:"🎵"},
    {p:"yun", c:"云", word:"白云", pic:"☁️"}, {p:"ying", c:"鹰", word:"老鹰", pic:"🦅"}
  ];
  var PINYIN_SIMILAR = {
    b:["d", "p", "q"], d:["b", "p", "q"], p:["b", "d", "q"],
    q:["p", "b", "j"], m:["n", "w"], n:["m", "l"], f:["t", "h"],
    t:["f", "d"], l:["n", "i"], g:["k", "q"], k:["g", "h"],
    h:["k", "n"], j:["q", "x"], x:["j", "q"], zh:["z", "ch"],
    ch:["c", "zh"], sh:["s", "ch"], r:["l", "y"], z:["zh", "c"],
    c:["ch", "z"], s:["sh", "c"], y:["w", "i"], w:["y", "u"],
    ai:["ei", "ao"], ei:["ai", "ie"], ao:["ou", "ai"], ou:["ao", "iu"],
    iu:["ui", "ou"], ui:["iu", "ei"], ie:["ei", "üe"], üe:["ie", "üe"],
    an:["ang", "en"], ang:["an", "eng"], en:["eng", "an"],
    eng:["en", "ang"], in:["ing", "en"], ing:["in", "eng"],
    ong:["eng", "ang"], a:["o", "e"], o:["a", "e"], e:["a", "o"],
    i:["ü", "u"], u:["ü", "i"], ü:["u", "i"], er:["e", "r"],
    un:["ün", "en"], ün:["un", "in"]
  };
  pinyinChoices = function pinyinChoices(list, item, diff){
    var all = list.map(function(x){ return x.p; });
    var distract = [];
    if(diff !== "easy" && PINYIN_SIMILAR[item.p])
      distract = PINYIN_SIMILAR[item.p].filter(function(p){
        return all.indexOf(p) > -1 && p !== item.p;
      });
    var rest = shuffle(all.filter(function(p){
      return p !== item.p && distract.indexOf(p) < 0;
    }));
    while(distract.length < 3 && rest.length) distract.push(rest.shift());
    return shuffle([item.p].concat(distract.slice(0, 3)));
  };

  buildPinyinItems = function buildPinyinItems(list, kind, diff){
    var items = [], used = {}, tries = 0;
    while(items.length < 10 && tries < 200){
      tries++;
      var item = pickOne(list);
      if(used[item.p]) continue;
      used[item.p] = 1;
      var firstChar = item.word.charAt(0);
      var aliases = {};
      list.forEach(function(x){
        aliases[x.p] = [x.p].concat(x.alias || []);
      });
      if(kind === "whole"){
        if(diff === "easy" || Math.random() < 0.5){
          var others = shuffle(list.filter(function(x){
            return x.p !== item.p;
          })).slice(0, 3);
          var wordAliases = {};
          list.forEach(function(x){ wordAliases[x.word] = [x.word]; });
          items.push({kind:"choice",
            text:item.p + " 读作哪个词？",
            bigText:item.p, pic:item.pic,
            answer:item.word,
            choices:shuffle([item.word].concat(
              others.map(function(x){ return x.word; }))),
            voiceAliases:wordAliases,
            speak:item.p + "，读作哪个词？点一个答案，或者说出来！",
            explain:[item.p + "是整体认读音节，要一下子读出来",
              item.p + " 读作“" + item.word + "”"]});
        }else{
          items.push({kind:"choice",
            text:"“" + item.word + "”的“" + (item.c || firstChar)
              + "”，拼音是哪个？",
            pic:diff === "hard" ? "" : item.pic,
            answer:item.p,
            choices:pinyinChoices(list, item, diff),
            voiceAliases:aliases,
            speak:item.word + "的" + (item.c || firstChar)
              + "，拼音是哪个？点一个答案，或者说出来！",
            explain:["“" + item.word + "”的拼音是 " + item.p,
              item.p + "是整体认读音节"]});
        }
      }else{
        var what = kind === "initial" ? "声母" : "韵母";
        items.push({kind:"choice",
          text:"“" + item.word + "”的“" + (item.c || firstChar)
            + "”，" + what + "是哪个？",
          pic:diff === "hard" ? "" : item.pic,
          answer:item.p,
          choices:pinyinChoices(list, item, diff),
          voiceAliases:aliases,
          speak:item.word + "的" + (item.c || firstChar) + "，"
            + what + "是哪个？点一个答案，或者说出来！",
          explain:["“" + (item.c || firstChar) + "”的" + what
            + "是 " + item.p,
            kind === "initial"
              ? "声母在音节的最前面，读得轻而短"
              : "韵母在声母的后面，读得响而长"]});
      }
    }
    return items;
  };


  /* 声调： four tones on the same syllable */
  var TONE_SETS = [
    {base:"ma", tones:[
      {s:"mā", word:"妈妈", pic:"👩"}, {s:"má", word:"麻花", pic:"🥨"},
      {s:"mǎ", word:"小马", pic:"🐴"}, {s:"mà", word:"骂人", pic:"😠"}]},
    {base:"ba", tones:[
      {s:"bā", word:"八个", pic:"8️⃣"}, {s:"bá", word:"拔萝卜", pic:"🥕"},
      {s:"bǎ", word:"一把伞", pic:"☂️"}, {s:"bà", word:"爸爸", pic:"👨"}]},
    {base:"yi", tones:[
      {s:"yī", word:"衣服", pic:"👕"}, {s:"yí", word:"阿姨", pic:"👩"},
      {s:"yǐ", word:"椅子", pic:"🪑"}, {s:"yì", word:"意思", pic:"💡"}]},
    {base:"da", tones:[
      {s:"dā", word:"搭积木", pic:"🧱"}, {s:"dá", word:"回答", pic:"🙋"},
      {s:"dǎ", word:"打鼓", pic:"🥁"}, {s:"dà", word:"大象", pic:"🐘"}]},
    {base:"chi", tones:[
      {s:"chī", word:"吃饭", pic:"🍚"}, {s:"chí", word:"池塘", pic:"🪷"},
      {s:"chǐ", word:"尺子", pic:"📏"}, {s:"chì", word:"翅膀", pic:"🪽"}]}
  ];
  var TONE_NAMES = ["第一声", "第二声", "第三声", "第四声"];
  var TONE_MARKS = ["ˉ", "ˊ", "ˇ", "ˋ"];
  buildToneItems = function buildToneItems(diff){
    var items = [], tries = 0;
    var aliases = {};
    TONE_NAMES.forEach(function(name, i){
      aliases[name] = [name, (i + 1) + "声",
        ["一声", "二声", "三声", "四声"][i]];
    });
    while(items.length < 10 && tries < 200){
      tries++;
      var set = pickOne(TONE_SETS);
      var toneIdx = ri(0, 3);
      var item = set.tones[toneIdx];
      var type = pickOne(diff === "easy"
        ? ["whichTone", "sylWord"]
        : ["whichTone", "findTone", "sylWord"]);
      if(type === "whichTone"){
        items.push({kind:"choice",
          text:"“" + item.word + "”的拼音 " + item.s
            + " 是第几声？",
          bigText:item.s, pic:diff === "hard" ? "" : item.pic,
          answer:TONE_NAMES[toneIdx],
          choices:TONE_NAMES.slice(),
          voiceAliases:aliases,
          speak:item.word + "，" + item.s + "，是第几声？"
            + "点一个，或者说出来！",
          hint:"看看声调符号的样子：" + TONE_MARKS.join(" "),
          explain:[item.s + " 的声调符号是 " + TONE_MARKS[toneIdx],
            item.s + " 是" + TONE_NAMES[toneIdx]]});
      }else if(type === "findTone"){
        items.push({kind:"choice",
          text:"哪个音节是" + TONE_NAMES[toneIdx] + "？",
          pic:diff === "hard" ? "" : item.pic,
          answer:item.s,
          choices:shuffle(set.tones.map(function(t){ return t.s; })),
          speak:"哪个音节是" + TONE_NAMES[toneIdx]
            + "？点一个，或者说出来！",
          hint:TONE_NAMES[toneIdx] + "的符号是 "
            + TONE_MARKS[toneIdx],
          explain:[item.s + " 是" + TONE_NAMES[toneIdx]
            + "，读作“" + item.word + "”"]});
      }else{
        items.push({kind:"choice",
          text:item.s + " 读作哪个词？",
          bigText:item.s, pic:diff === "hard" ? "" : item.pic,
          answer:item.word,
          choices:shuffle(set.tones.map(function(t){
            return t.word;
          })),
          speak:item.s + "，读作哪个词？点一个，或者说出来！",
          hint:"先读声母韵母，再加上声调",
          explain:[item.s + " 是" + TONE_NAMES[toneIdx],
            item.s + " 读作“" + item.word + "”"]});
      }
    }
    return items;
  };

  /* 拼读练习： initial + final + tone -> syllable -> character */
  var BLEND_SYLLABLES = [
    {syl:"bà", initial:"b", final:"a", tone:4, c:"爸", word:"爸爸", pic:"👨"},
    {syl:"mā", initial:"m", final:"a", tone:1, c:"妈", word:"妈妈", pic:"👩"},
    {syl:"mǎ", initial:"m", final:"a", tone:3, c:"马", word:"小马", pic:"🐴"},
    {syl:"huā", initial:"h", final:"ua", tone:1, c:"花", word:"小花", pic:"🌸"},
    {syl:"yú", initial:"y", final:"u", tone:2, c:"鱼", word:"小鱼", pic:"🐟"},
    {syl:"niǎo", initial:"n", final:"iao", tone:3, c:"鸟", word:"小鸟", pic:"🐦"},
    {syl:"shū", initial:"sh", final:"u", tone:1, c:"书", word:"看书", pic:"📖"},
    {syl:"bǐ", initial:"b", final:"i", tone:3, c:"笔", word:"铅笔", pic:"✏️"},
    {syl:"mén", initial:"m", final:"en", tone:2, c:"门", word:"大门", pic:"🚪"},
    {syl:"yuè", initial:"y", final:"ue", tone:4, c:"月", word:"月亮", pic:"🌙"},
    {syl:"rì", initial:"r", final:"i", tone:4, c:"日", word:"日出", pic:"🌅"},
    {syl:"shān", initial:"sh", final:"an", tone:1, c:"山", word:"大山", pic:"⛰️"},
    {syl:"shuǐ", initial:"sh", final:"ui", tone:3, c:"水", word:"喝水", pic:"💧"},
    {syl:"huǒ", initial:"h", final:"uo", tone:3, c:"火", word:"火苗", pic:"🔥"},
    {syl:"mù", initial:"m", final:"u", tone:4, c:"木", word:"木头", pic:"🪵"},
    {syl:"tián", initial:"t", final:"ian", tone:2, c:"田", word:"田地", pic:"🌾"},
    {syl:"rén", initial:"r", final:"en", tone:2, c:"人", word:"大人", pic:"🧑"},
    {syl:"kǒu", initial:"k", final:"ou", tone:3, c:"口", word:"口渴", pic:"👄"},
    {syl:"shǒu", initial:"sh", final:"ou", tone:3, c:"手", word:"小手", pic:"✋"},
    {syl:"tóu", initial:"t", final:"ou", tone:2, c:"头", word:"头发", pic:"💇"},
    {syl:"gǒu", initial:"g", final:"ou", tone:3, c:"狗", word:"小狗", pic:"🐶"},
    {syl:"māo", initial:"m", final:"ao", tone:1, c:"猫", word:"小猫", pic:"🐱"},
    {syl:"chuāng", initial:"ch", final:"uang", tone:1, c:"窗", word:"窗户", pic:"🪟"},
    {syl:"zhuō", initial:"zh", final:"uo", tone:1, c:"桌", word:"桌子", pic:"🪑"},
    {syl:"yǐ", initial:"y", final:"i", tone:3, c:"椅", word:"椅子", pic:"💺"}
  ];
  var TONE_VOWELS = {
    a:["ā", "á", "ǎ", "à"], o:["ō", "ó", "ǒ", "ò"],
    e:["ē", "é", "ě", "è"], i:["ī", "í", "ǐ", "ì"],
    u:["ū", "ú", "ǔ", "ù"], "ü":["ǖ", "ǘ", "ǚ", "ǜ"]};
  toneVariants = function toneVariants(item){
    /* the four tones of this syllable, for distractors */
    var plain = item.initial + item.final;
    var vowelAt = -1, order = ["a", "o", "e"];
    for(var i = 0; i < order.length && vowelAt < 0; i++)
      vowelAt = plain.indexOf(order[i]);
    if(vowelAt < 0){
      for(var j = plain.length - 1; j >= 0; j--){
        if("iuü".indexOf(plain.charAt(j)) > -1){ vowelAt = j; break; }
      }
    }
    if(vowelAt < 0) return [item.syl];
    var vowel = plain.charAt(vowelAt);
    return [1, 2, 3, 4].map(function(t){
      return plain.slice(0, vowelAt)
        + TONE_VOWELS[vowel][t - 1] + plain.slice(vowelAt + 1);
    });
  };

  buildBlendItems = function buildBlendItems(diff){
    var items = [], used = {}, tries = 0;
    while(items.length < 10 && tries < 300){
      tries++;
      var item = pickOne(BLEND_SYLLABLES);
      var type = pickOne(diff === "easy"
        ? ["sylChar", "sylChar", "wordSyl"]
        : ["sylChar", "wordSyl", "blend"]);
      var key = item.syl + type;
      if(used[key]) continue;
      used[key] = 1;
      if(type === "sylChar"){
        var others = shuffle(BLEND_SYLLABLES.filter(function(x){
          return x.c !== item.c && x.syl !== item.syl;
        })).slice(0, 3);
        var aliases = {};
        BLEND_SYLLABLES.forEach(function(x){
          aliases[x.c] = [x.c, x.word];
        });
        items.push({kind:"choice",
          text:item.syl + " 读作哪个字？",
          bigText:item.syl, pic:diff === "hard" ? "" : item.pic,
          answer:item.c,
          choices:shuffle([item.c].concat(
            others.map(function(x){ return x.c; }))),
          voiceAliases:aliases,
          speak:item.syl + "，读作哪个字？点一个，或者说出来！",
          hint:"声母" + item.initial + "，韵母" + item.final
            + "，拼一拼再加声调",
          explain:[item.initial + " 和 " + item.final + " 拼成 "
              + item.syl,
            item.syl + " 是“" + item.word + "”的“" + item.c + "”"]});
      }else if(type === "wordSyl"){
        items.push({kind:"choice",
          text:"“" + item.word + "”的“" + item.c
            + "”，拼音是哪个？",
          pic:diff === "hard" ? "" : item.pic,
          answer:item.syl,
          choices:shuffle(toneVariants(item)),
          speak:item.word + "的" + item.c
            + "，拼音是哪个？点一个，或者说出来！",
          hint:"想一想“" + item.c + "”是第几声",
          explain:["“" + item.c + "”的拼音是 " + item.syl,
            "声母" + item.initial + "，韵母" + item.final + "，"
            + TONE_NAMES[item.tone - 1]]});
      }else{
        items.push({kind:"choice",
          text:item.initial + " 和 " + item.final
            + " 拼在一起，再加" + TONE_NAMES[item.tone - 1]
            + "，是哪个音节？",
          pic:diff === "hard" ? "" : item.pic,
          answer:item.syl,
          choices:shuffle(toneVariants(item)),
          speak:item.initial + "和" + item.final + "拼在一起，再加"
            + TONE_NAMES[item.tone - 1]
            + "，是哪个音节？点一个，或者说出来！",
          hint:"先拼声母和韵母，最后加声调符号",
          explain:[item.initial + "+" + item.final + "，加"
              + TONE_NAMES[item.tone - 1] + "就是 " + item.syl,
            item.syl + " 读作“" + item.word + "”"]});
      }
    }
    return items;
  };


  var CHAR_LESSONS = [
    {id:"zh-char-nature", title:"识字·大自然", ico:"🌞",
     sub:"日月山水，认识自然", chars:[
      {c:"日", py:"rì", word:"日出", pic:"🌅", sentence:"太阳从东方升起。"},
      {c:"月", py:"yuè", word:"月亮", pic:"🌙", sentence:"月亮弯弯的。"},
      {c:"山", py:"shān", word:"大山", pic:"⛰️", sentence:"山上有大树。"},
      {c:"水", py:"shuǐ", word:"喝水", pic:"💧", sentence:"我爱喝水。"},
      {c:"火", py:"huǒ", word:"火苗", pic:"🔥", sentence:"火苗红红的。"},
      {c:"木", py:"mù", word:"木头", pic:"🪵", sentence:"木头可以做桌子。"},
      {c:"石", py:"shí", word:"石头", pic:"🪨", sentence:"石头硬硬的。"},
      {c:"田", py:"tián", word:"田地", pic:"🌾", sentence:"田里有禾苗。"}]},
    {id:"zh-char-family", title:"识字·家人和身体", ico:"👨‍👩‍👧",
     sub:"爸爸妈妈，手和口", chars:[
      {c:"人", py:"rén", word:"大人", pic:"🧑", sentence:"大人和小孩。"},
      {c:"口", py:"kǒu", word:"口渴", pic:"👄", sentence:"我口渴了。"},
      {c:"手", py:"shǒu", word:"小手", pic:"✋", sentence:"我有一双小手。"},
      {c:"耳", py:"ěr", word:"耳朵", pic:"👂", sentence:"耳朵能听声音。"},
      {c:"目", py:"mù", word:"目光", pic:"👀", sentence:"眼睛也叫目。"},
      {c:"头", py:"tóu", word:"头发", pic:"💇", sentence:"头发长长的。"},
      {c:"爸", py:"bà", word:"爸爸", pic:"👨", sentence:"爸爸陪我玩。"},
      {c:"妈", py:"mā", word:"妈妈", pic:"👩", sentence:"妈妈抱抱我。"}]},
    {id:"zh-char-animals", title:"识字·小动物", ico:"🐶",
     sub:"马牛羊，鸟鱼虫", chars:[
      {c:"马", py:"mǎ", word:"小马", pic:"🐴", sentence:"小马跑得快。"},
      {c:"牛", py:"niú", word:"奶牛", pic:"🐮", sentence:"奶牛吃青草。"},
      {c:"羊", py:"yáng", word:"山羊", pic:"🐐", sentence:"山羊有胡子。"},
      {c:"鸟", py:"niǎo", word:"小鸟", pic:"🐦", sentence:"小鸟会唱歌。"},
      {c:"鱼", py:"yú", word:"小鱼", pic:"🐟", sentence:"小鱼在水里游。"},
      {c:"虫", py:"chóng", word:"小虫", pic:"🐛", sentence:"小虫爬呀爬。"},
      {c:"猫", py:"māo", word:"小猫", pic:"🐱", sentence:"小猫爱吃鱼。"},
      {c:"狗", py:"gǒu", word:"小狗", pic:"🐶", sentence:"小狗摇尾巴。"}]},
    {id:"zh-char-life", title:"识字·学习用品", ico:"📖",
     sub:"书本笔纸，门窗桌椅", chars:[
      {c:"书", py:"shū", word:"看书", pic:"📖", sentence:"我爱看书。"},
      {c:"本", py:"běn", word:"本子", pic:"📓", sentence:"本子上写字。"},
      {c:"笔", py:"bǐ", word:"铅笔", pic:"✏️", sentence:"铅笔尖尖的。"},
      {c:"纸", py:"zhǐ", word:"白纸", pic:"📄", sentence:"白纸上画画。"},
      {c:"门", py:"mén", word:"大门", pic:"🚪", sentence:"大门打开了。"},
      {c:"窗", py:"chuāng", word:"窗户", pic:"🪟", sentence:"窗户亮亮的。"},
      {c:"桌", py:"zhuō", word:"桌子", pic:"🪑", sentence:"桌子上有书。"},
      {c:"椅", py:"yǐ", word:"椅子", pic:"💺", sentence:"椅子坐一坐。"}]},
    {id:"zh-char-tiandi", title:"天地人", ico:"🌍",
     sub:"天地人，你我他上下", chars:[
      {c:"天", py:"tiān", word:"天空", pic:"☁️", sentence:"蓝蓝的天空真好看。"},
      {c:"地", py:"dì", word:"土地", pic:"🌱", sentence:"土地里长出小苗。"},
      {c:"人", py:"rén", word:"大人", pic:"🧑", sentence:"大人和小孩一起玩。"},
      {c:"你", py:"nǐ", word:"你好", pic:"👋", sentence:"你好，我是Sunny。"},
      {c:"我", py:"wǒ", word:"我们", pic:"🙋", sentence:"我们一起学汉字。"},
      {c:"他", py:"tā", word:"他们", pic:"👦", sentence:"他是我的好朋友。"},
      {c:"上", py:"shàng", word:"上面", pic:"⬆️", sentence:"小鸟在树上面。"},
      {c:"下", py:"xià", word:"下面", pic:"⬇️", sentence:"小猫在桌子下面。"}]},
    {id:"zh-char-numbers", title:"识字·一二三四五", ico:"🔢",
     sub:"数字宝宝", chars:[
      {c:"一", py:"yī", word:"一个", pic:"1️⃣", sentence:"我有一个苹果。"},
      {c:"二", py:"èr", word:"二月", pic:"2️⃣", sentence:"二月有春节。"},
      {c:"三", py:"sān", word:"三人", pic:"3️⃣", sentence:"三个小朋友一起玩。"},
      {c:"四", py:"sì", word:"四季", pic:"4️⃣", sentence:"一年有四季。"},
      {c:"五", py:"wǔ", word:"五星", pic:"5️⃣", sentence:"五星红旗飘呀飘。"},
      {c:"六", py:"liù", word:"六月", pic:"6️⃣", sentence:"六月是夏天。"},
      {c:"七", py:"qī", word:"七天", pic:"7️⃣", sentence:"一星期有七天。"},
      {c:"八", py:"bā", word:"八月", pic:"8️⃣", sentence:"八月十五是中秋。"},
      {c:"九", py:"jiǔ", word:"九月", pic:"9️⃣", sentence:"九月开学啦。"},
      {c:"十", py:"shí", word:"十个", pic:"🔟", sentence:"我有十个手指。"}]},
    {id:"zh-char-seasons", title:"识字·春夏秋冬", ico:"🍂",
     sub:"四季和风雪花草", chars:[
      {c:"春", py:"chūn", word:"春天", pic:"🌸", sentence:"春天花儿开。"},
      {c:"夏", py:"xià", word:"夏天", pic:"☀️", sentence:"夏天真热呀。"},
      {c:"秋", py:"qiū", word:"秋天", pic:"🍂", sentence:"秋天叶子黄了。"},
      {c:"冬", py:"dōng", word:"冬天", pic:"❄️", sentence:"冬天会下雪。"},
      {c:"风", py:"fēng", word:"大风", pic:"💨", sentence:"风把树叶吹跑了。"},
      {c:"雪", py:"xuě", word:"雪花", pic:"❄️", sentence:"雪花白白的。"},
      {c:"花", py:"huā", word:"小花", pic:"🌸", sentence:"小花真漂亮。"},
      {c:"草", py:"cǎo", word:"小草", pic:"🌿", sentence:"小草绿绿的。"}]},
    {id:"zh-char-surnames", title:"识字·姓氏歌", ico:"👨‍👩‍👧",
     sub:"你姓什么", chars:[
      {c:"姓", py:"xìng", word:"姓名", pic:"🏷️", sentence:"你姓什么？"},
      {c:"氏", py:"shì", word:"姓氏", pic:"📛", sentence:"中国人有姓氏。"},
      {c:"李", py:"lǐ", word:"李子", pic:"🟣", sentence:"李子酸酸甜甜。"},
      {c:"张", py:"zhāng", word:"张开", pic:"👐", sentence:"张开小手。"},
      {c:"王", py:"wáng", word:"国王", pic:"👑", sentence:"国王戴着皇冠。"},
      {c:"刘", py:"liú", word:"刘海", pic:"💇", sentence:"她的刘海真好看。"},
      {c:"陈", py:"chén", word:"陈列", pic:"🗄️", sentence:"书架上陈列着图书。"},
      {c:"杨", py:"yáng", word:"杨树", pic:"🌳", sentence:"杨树长得高高的。"}]},
    {id:"zh-char-qing", title:"识字·小青蛙", ico:"🐸",
     sub:"青字家族", chars:[
      {c:"青", py:"qīng", word:"青草", pic:"🌿", sentence:"青草绿油油。"},
      {c:"清", py:"qīng", word:"清水", pic:"💧", sentence:"清水真干净。"},
      {c:"晴", py:"qíng", word:"晴天", pic:"☀️", sentence:"今天是晴天。"},
      {c:"情", py:"qíng", word:"心情", pic:"😊", sentence:"我的心情真好。"},
      {c:"请", py:"qǐng", word:"请坐", pic:"🪑", sentence:"请坐，喝杯水。"},
      {c:"睛", py:"jīng", word:"眼睛", pic:"👀", sentence:"眼睛亮亮的。"},
      {c:"蜻", py:"qīng", word:"蜻蜓", pic:"🪰", sentence:"蜻蜓飞来飞去。"},
      {c:"静", py:"jìng", word:"安静", pic:"🤫", sentence:"教室里很安静。"}]},
    {id:"zh-char-insects", title:"识字·动物儿歌", ico:"🦋",
     sub:"虫字旁的小动物", chars:[
      {c:"蜻", py:"qīng", word:"蜻蜓", pic:"🪰", sentence:"蜻蜓有大眼睛。"},
      {c:"蜓", py:"tíng", word:"蜻蜓", pic:"🌿", sentence:"蜻蜓停在荷叶上。"},
      {c:"蝴", py:"hú", word:"蝴蝶", pic:"🦋", sentence:"蝴蝶在花丛中飞。"},
      {c:"蝶", py:"dié", word:"蝴蝶", pic:"🌸", sentence:"蝴蝶的翅膀真美。"},
      {c:"蚂", py:"mǎ", word:"蚂蚁", pic:"🐜", sentence:"蚂蚁搬食物。"},
      {c:"蚁", py:"yǐ", word:"蚂蚁", pic:"🍬", sentence:"蚂蚁力气大。"},
      {c:"蜘", py:"zhī", word:"蜘蛛", pic:"🕷️", sentence:"蜘蛛会织网。"},
      {c:"蛛", py:"zhū", word:"蜘蛛", pic:"🕸️", sentence:"蜘蛛网亮晶晶。"}]},
    {id:"zh-char-colors", title:"识字·颜色", ico:"🎨",
     sub:"红黄蓝绿真好看", chars:[
      {c:"红", py:"hóng", word:"红色", pic:"🔴", sentence:"红色的苹果。"},
      {c:"黄", py:"huáng", word:"黄色", pic:"🟡", sentence:"黄色的香蕉。"},
      {c:"蓝", py:"lán", word:"蓝色", pic:"🔵", sentence:"蓝色的天空。"},
      {c:"绿", py:"lǜ", word:"绿色", pic:"🟢", sentence:"绿色的草地。"},
      {c:"白", py:"bái", word:"白色", pic:"⚪", sentence:"白色的雪花。"},
      {c:"黑", py:"hēi", word:"黑色", pic:"⚫", sentence:"黑色的头发。"},
      {c:"紫", py:"zǐ", word:"紫色", pic:"🟣", sentence:"紫色的葡萄。"},
      {c:"粉", py:"fěn", word:"粉色", pic:"🌸", sentence:"粉色的桃花。"}]},
    {id:"zh-char-school", title:"识字·学校生活", ico:"🏫",
     sub:"老师同学和课堂", chars:[
      {c:"校", py:"xiào", word:"学校", pic:"🏫", sentence:"学校里有操场。"},
      {c:"师", py:"shī", word:"老师", pic:"👩‍🏫", sentence:"老师教我们读书。"},
      {c:"同", py:"tóng", word:"同学", pic:"🧒", sentence:"同学一起玩。"},
      {c:"学", py:"xué", word:"学习", pic:"📚", sentence:"学习使人进步。"},
      {c:"课", py:"kè", word:"上课", pic:"🔔", sentence:"上课要认真听。"},
      {c:"堂", py:"táng", word:"课堂", pic:"🏫", sentence:"课堂上很安静。"},
      {c:"读", py:"dú", word:"读书", pic:"📖", sentence:"我爱读书。"},
      {c:"写", py:"xiě", word:"写字", pic:"✏️", sentence:"写字要坐端正。"}]},
    {id:"zh-char-actions", title:"识字·动作", ico:"🏃",
     sub:"走跑跳，听说笑", chars:[
      {c:"走", py:"zǒu", word:"走路", pic:"🚶", sentence:"慢慢走路。"},
      {c:"跑", py:"pǎo", word:"跑步", pic:"🏃", sentence:"跑步身体好。"},
      {c:"跳", py:"tiào", word:"跳高", pic:"🤸", sentence:"小兔跳得高。"},
      {c:"笑", py:"xiào", word:"大笑", pic:"😄", sentence:"大家哈哈大笑。"},
      {c:"哭", py:"kū", word:"哭泣", pic:"😢", sentence:"不要哭，笑一笑。"},
      {c:"看", py:"kàn", word:"看书", pic:"👀", sentence:"看书长知识。"},
      {c:"听", py:"tīng", word:"听歌", pic:"👂", sentence:"听歌真开心。"},
      {c:"说", py:"shuō", word:"说话", pic:"💬", sentence:"说话要清楚。"}]},
    {id:"zh-char-food", title:"识字·食物", ico:"🍚",
     sub:"米饭面条和水果", chars:[
      {c:"米", py:"mǐ", word:"大米", pic:"🌾", sentence:"大米白白的。"},
      {c:"饭", py:"fàn", word:"米饭", pic:"🍚", sentence:"米饭香喷喷。"},
      {c:"面", py:"miàn", word:"面条", pic:"🍜", sentence:"面条长长的。"},
      {c:"菜", py:"cài", word:"青菜", pic:"🥬", sentence:"青菜绿油油。"},
      {c:"果", py:"guǒ", word:"水果", pic:"🍎", sentence:"水果甜甜的。"},
      {c:"瓜", py:"guā", word:"西瓜", pic:"🍉", sentence:"西瓜大大的。"},
      {c:"豆", py:"dòu", word:"豆子", pic:"🫘", sentence:"豆子圆圆的。"},
      {c:"奶", py:"nǎi", word:"牛奶", pic:"🥛", sentence:"牛奶营养好。"}]},
    {id:"zh-char-weather", title:"识字·天气", ico:"🌦️",
     sub:"阴晴雨雪", chars:[
      {c:"阴", py:"yīn", word:"阴天", pic:"☁️", sentence:"阴天没有太阳。"},
      {c:"雨", py:"yǔ", word:"下雨", pic:"🌧️", sentence:"下雨要打伞。"},
      {c:"云", py:"yún", word:"白云", pic:"☁️", sentence:"白云飘呀飘。"},
      {c:"雷", py:"léi", word:"打雷", pic:"⚡", sentence:"打雷轰隆隆。"},
      {c:"电", py:"diàn", word:"闪电", pic:"🌩️", sentence:"闪电亮亮的。"},
      {c:"雾", py:"wù", word:"大雾", pic:"🌫️", sentence:"大雾看不清路。"},
      {c:"虹", py:"hóng", word:"彩虹", pic:"🌈", sentence:"雨后有彩虹。"},
      {c:"霜", py:"shuāng", word:"白霜", pic:"❄️", sentence:"早上草上有白霜。"}]},
    {id:"zh-char-traffic", title:"识字·交通工具", ico:"🚗",
     sub:"车船飞机", chars:[
      {c:"车", py:"chē", word:"汽车", pic:"🚗", sentence:"汽车跑得快。"},
      {c:"船", py:"chuán", word:"小船", pic:"⛵", sentence:"小船在水里游。"},
      {c:"飞", py:"fēi", word:"飞机", pic:"✈️", sentence:"飞机飞上天。"},
      {c:"机", py:"jī", word:"机器", pic:"🤖", sentence:"机器帮人干活。"},
      {c:"路", py:"lù", word:"马路", pic:"🛣️", sentence:"过马路看红绿灯。"},
      {c:"桥", py:"qiáo", word:"大桥", pic:"🌉", sentence:"大桥长长的。"},
      {c:"站", py:"zhàn", word:"车站", pic:"🚏", sentence:"车站里等车。"},
      {c:"票", py:"piào", word:"车票", pic:"🎫", sentence:"上车要买票。"}]},
    {id:"zh-char-trees", title:"识字·树和花", ico:"🌳",
     sub:"杨柳松柏，梅竹桂花", chars:[
      {c:"杨", py:"yáng", word:"杨树", pic:"🌳", sentence:"杨树高高的。"},
      {c:"柳", py:"liǔ", word:"柳树", pic:"🌿", sentence:"柳树的枝条长长的。"},
      {c:"松", py:"sōng", word:"松树", pic:"🌲", sentence:"松树冬天也是绿的。"},
      {c:"柏", py:"bǎi", word:"柏树", pic:"🌲", sentence:"柏树叶子细细的。"},
      {c:"枫", py:"fēng", word:"枫叶", pic:"🍁", sentence:"秋天枫叶变红了。"},
      {c:"桂", py:"guì", word:"桂花", pic:"🌼", sentence:"桂花香香的。"},
      {c:"梅", py:"méi", word:"梅花", pic:"🌸", sentence:"梅花在冬天开放。"},
      {c:"竹", py:"zhú", word:"竹子", pic:"🎋", sentence:"熊猫爱吃竹子。"}]},
    {id:"zh-char-homeland", title:"识字·神州大地", ico:"🏮",
     sub:"长江黄河，长城大桥", chars:[
      {c:"神", py:"shén", word:"神州", pic:"🌏", sentence:"神州大地真美丽。"},
      {c:"州", py:"zhōu", word:"神州", pic:"🗺️", sentence:"我们住在神州大地上。"},
      {c:"华", py:"huá", word:"中华", pic:"🇨🇳", sentence:"中华是我家。"},
      {c:"岛", py:"dǎo", word:"小岛", pic:"🏝️", sentence:"小岛在海中间。"},
      {c:"江", py:"jiāng", word:"长江", pic:"🌊", sentence:"长江长长的。"},
      {c:"河", py:"hé", word:"黄河", pic:"🏞️", sentence:"黄河水黄黄的。"},
      {c:"城", py:"chéng", word:"长城", pic:"🧱", sentence:"长城像一条长龙。"},
      {c:"桥", py:"qiáo", word:"大桥", pic:"🌉", sentence:"大桥跨过大江。"}]},
    {id:"zh-char-festival", title:"识字·传统节日", ico:"🏮",
     sub:"春节花灯，中秋月饼", chars:[
      {c:"节", py:"jié", word:"节日", pic:"🎉", sentence:"节日真热闹。"},
      {c:"春", py:"chūn", word:"春节", pic:"🧧", sentence:"春节穿新衣服。"},
      {c:"灯", py:"dēng", word:"花灯", pic:"🏮", sentence:"花灯亮亮的。"},
      {c:"团", py:"tuán", word:"团圆", pic:"👨‍👩‍👧", sentence:"一家人团团圆圆。"},
      {c:"圆", py:"yuán", word:"月圆", pic:"🌕", sentence:"中秋的月亮圆圆的。"},
      {c:"秋", py:"qiū", word:"中秋", pic:"🥮", sentence:"中秋节吃月饼。"},
      {c:"粽", py:"zòng", word:"粽子", pic:"🍙", sentence:"端午节吃粽子。"},
      {c:"饼", py:"bǐng", word:"月饼", pic:"🥮", sentence:"月饼甜甜的。"}]},
    {id:"zh-char-meishi", title:"识字·中国美食", ico:"🥟",
     sub:"米饭面条，饺子包子", chars:[
      {c:"美", py:"měi", word:"美食", pic:"🍽️", sentence:"中国美食真好吃。"},
      {c:"食", py:"shí", word:"食物", pic:"🍚", sentence:"食物要慢慢吃。"},
      {c:"饭", py:"fàn", word:"米饭", pic:"🍚", sentence:"米饭香香的。"},
      {c:"面", py:"miàn", word:"面条", pic:"🍜", sentence:"面条长长的。"},
      {c:"饺", py:"jiǎo", word:"饺子", pic:"🥟", sentence:"饺子像小船。"},
      {c:"包", py:"bāo", word:"包子", pic:"🥟", sentence:"包子软软的。"},
      {c:"汤", py:"tāng", word:"热汤", pic:"🍲", sentence:"热汤暖暖的。"},
      {c:"茶", py:"chá", word:"喝茶", pic:"🍵", sentence:"爷爷爱喝茶。"}]},
    {id:"zh-char-jinmu", title:"金木水火土", ico:"🌍",
     sub:"金木水火土，大自然的宝贝", chars:[
      {c:"金", py:"jīn", word:"金子", pic:"🥇", sentence:"金子亮闪闪。"},
      {c:"木", py:"mù", word:"木头", pic:"🪵", sentence:"木头可以做桌子。"},
      {c:"水", py:"shuǐ", word:"喝水", pic:"💧", sentence:"我们每天喝水。"},
      {c:"火", py:"huǒ", word:"火苗", pic:"🔥", sentence:"火苗跳呀跳。"},
      {c:"土", py:"tǔ", word:"泥土", pic:"🟤", sentence:"种子种在泥土里。"},
      {c:"石", py:"shí", word:"石头", pic:"🪨", sentence:"石头硬硬的。"},
      {c:"田", py:"tián", word:"田地", pic:"🌾", sentence:"田地里长着稻子。"},
      {c:"禾", py:"hé", word:"禾苗", pic:"🌱", sentence:"禾苗绿油油。"}]},
    {id:"zh-char-kouermu", title:"口耳目手足", ico:"👀",
     sub:"口耳目手足，我们的身体", chars:[
      {c:"口", py:"kǒu", word:"口水", pic:"👄", sentence:"口用来吃饭说话。"},
      {c:"耳", py:"ěr", word:"耳朵", pic:"👂", sentence:"耳朵听声音。"},
      {c:"目", py:"mù", word:"目光", pic:"👀", sentence:"目就是眼睛。"},
      {c:"手", py:"shǒu", word:"小手", pic:"✋", sentence:"小手会写字。"},
      {c:"足", py:"zú", word:"足球", pic:"⚽", sentence:"足就是脚。"},
      {c:"头", py:"tóu", word:"头发", pic:"💇", sentence:"头发长长的。"},
      {c:"牙", py:"yá", word:"牙齿", pic:"🦷", sentence:"牙齿白白的。"},
      {c:"舌", py:"shé", word:"舌头", pic:"👅", sentence:"舌头尝味道。"}]},
    {id:"zh-char-liangci", title:"语文园地·量词", ico:"🧺",
     sub:"一个、一只、一条、一头", chars:[
      {c:"个", py:"gè", word:"一个", pic:"🍎", sentence:"一个苹果。"},
      {c:"只", py:"zhī", word:"一只", pic:"🐦", sentence:"一只小鸟。"},
      {c:"条", py:"tiáo", word:"一条", pic:"🐟", sentence:"一条小鱼。"},
      {c:"头", py:"tóu", word:"一头", pic:"🐮", sentence:"一头黄牛。"},
      {c:"匹", py:"pǐ", word:"一匹", pic:"🐴", sentence:"一匹小马。"},
      {c:"本", py:"běn", word:"一本", pic:"📖", sentence:"一本书。"},
      {c:"张", py:"zhāng", word:"一张", pic:"🖼️", sentence:"一张图画。"},
      {c:"把", py:"bǎ", word:"一把", pic:"☂️", sentence:"一把雨伞。"}]},
    {id:"zh-char-caizimi", title:"识字·猜字谜", ico:"🧩",
     sub:"左边绿，右边红，猜一猜", chars:[
      {c:"谜", py:"mí", word:"字谜", pic:"🧩", sentence:"字谜真有趣。"},
      {c:"字", py:"zì", word:"汉字", pic:"🀄", sentence:"汉字真好看。"},
      {c:"左", py:"zuǒ", word:"左边", pic:"⬅️", sentence:"左边是小手。"},
      {c:"右", py:"yòu", word:"右边", pic:"➡️", sentence:"右边也是小手。"},
      {c:"红", py:"hóng", word:"红色", pic:"🔴", sentence:"红色像太阳。"},
      {c:"绿", py:"lǜ", word:"绿色", pic:"🟢", sentence:"绿色像小草。"},
      {c:"时", py:"shí", word:"时间", pic:"🕐", sentence:"时间过得真快。"},
      {c:"动", py:"dòng", word:"运动", pic:"🏃", sentence:"运动身体好。"}]},
    {id:"zh-char-caochang", title:"识字·操场上", ico:"🏃",
     sub:"操场上跑一跑，跳一跳", chars:[
      {c:"操", py:"cāo", word:"操场", pic:"🏟️", sentence:"操场真大。"},
      {c:"场", py:"chǎng", word:"广场", pic:"🏙️", sentence:"广场上人很多。"},
      {c:"跑", py:"pǎo", word:"跑步", pic:"🏃", sentence:"跑步身体好。"},
      {c:"跳", py:"tiào", word:"跳高", pic:"🤸", sentence:"小兔跳得高。"},
      {c:"踢", py:"tī", word:"踢球", pic:"⚽", sentence:"我们一起踢球。"},
      {c:"铃", py:"líng", word:"铃声", pic:"🔔", sentence:"铃声响了，上课啦。"},
      {c:"闹", py:"nào", word:"热闹", pic:"🎉", sentence:"节日真热闹。"},
      {c:"锻", py:"duàn", word:"锻炼", pic:"💪", sentence:"锻炼身体好。"}]},
    {id:"zh-char-changjing", title:"识字·场景歌", ico:"🏖️",
     sub:"海鸥沙滩，军舰帆船", chars:[
      {c:"景", py:"jǐng", word:"风景", pic:"🏞️", sentence:"风景真美丽。"},
      {c:"滩", py:"tān", word:"沙滩", pic:"🏖️", sentence:"沙滩软软的。"},
      {c:"舰", py:"jiàn", word:"军舰", pic:"🚢", sentence:"军舰真威武。"},
      {c:"帆", py:"fān", word:"帆船", pic:"⛵", sentence:"帆船在海上。"},
      {c:"稻", py:"dào", word:"稻子", pic:"🌾", sentence:"稻子金黄金黄的。"},
      {c:"园", py:"yuán", word:"花园", pic:"🌻", sentence:"花园里花真多。"},
      {c:"孔", py:"kǒng", word:"孔雀", pic:"🦚", sentence:"孔雀开屏了。"},
      {c:"翠", py:"cuì", word:"翠绿", pic:"🌿", sentence:"竹子翠绿翠绿的。"}]},
    {id:"zh-char-paishouge", title:"识字·拍手歌", ico:"👏",
     sub:"你拍一，我拍一，保护动物", chars:[
      {c:"拍", py:"pāi", word:"拍手", pic:"👏", sentence:"大家一起拍手。"},
      {c:"世", py:"shì", word:"世界", pic:"🌍", sentence:"世界真大。"},
      {c:"朋", py:"péng", word:"朋友", pic:"🧑‍🤝‍🧑", sentence:"朋友一起玩。"},
      {c:"保", py:"bǎo", word:"保护", pic:"🛡️", sentence:"保护小动物。"},
      {c:"护", py:"hù", word:"爱护", pic:"💚", sentence:"爱护花草树木。"},
      {c:"熊", py:"xióng", word:"熊猫", pic:"🐼", sentence:"熊猫爱吃竹子。"},
      {c:"猫", py:"māo", word:"小猫", pic:"🐱", sentence:"小猫喵喵叫。"},
      {c:"鹰", py:"yīng", word:"老鹰", pic:"🦅", sentence:"老鹰飞得高。"}]},
    {id:"zh-char-tianjia", title:"识字·田家四季歌", ico:"🌾",
     sub:"春播种，夏插秧，秋收割", chars:[
      {c:"农", py:"nóng", word:"农民", pic:"👨‍🌾", sentence:"农民伯伯种田。"},
      {c:"播", py:"bō", word:"播种", pic:"🌱", sentence:"春天播种。"},
      {c:"种", py:"zhǒng", word:"种子", pic:"🌰", sentence:"种子发芽了。"},
      {c:"插", py:"chā", word:"插秧", pic:"🌾", sentence:"夏天插秧。"},
      {c:"秧", py:"yāng", word:"秧苗", pic:"🌿", sentence:"秧苗绿绿的。"},
      {c:"耕", py:"gēng", word:"耕地", pic:"🚜", sentence:"春天耕地。"},
      {c:"蚕", py:"cán", word:"蚕宝宝", pic:"🐛", sentence:"蚕宝宝吃桑叶。"},
      {c:"桑", py:"sāng", word:"桑叶", pic:"🍃", sentence:"桑叶绿绿的。"}]},
    {id:"zh-char-fanyici", title:"语文园地·反义词", ico:"↔️",
     sub:"高和低，长和短，粗和细", chars:[
      {c:"高", py:"gāo", word:"高山", pic:"⛰️", sentence:"高山真高。"},
      {c:"低", py:"dī", word:"低头", pic:"🙇", sentence:"低头看书。"},
      {c:"粗", py:"cū", word:"粗细", pic:"🌳", sentence:"大树粗粗的。"},
      {c:"细", py:"xì", word:"细线", pic:"🧵", sentence:"细线长长的。"},
      {c:"胖", py:"pàng", word:"胖胖", pic:"🐷", sentence:"小猪胖胖的。"},
      {c:"瘦", py:"shòu", word:"瘦瘦", pic:"🐒", sentence:"猴子瘦瘦的。"},
      {c:"忙", py:"máng", word:"忙碌", pic:"🐝", sentence:"蜜蜂真忙碌。"},
      {c:"闲", py:"xián", word:"休闲", pic:"🌳", sentence:"周末真休闲。"}]},
    {id:"zh-char-bei", title:"识字·贝的故事", ico:"🐚",
     sub:"贝壳、甲骨和钱币的故事", chars:[
      {c:"贝", py:"bèi", word:"贝壳", pic:"🐚", sentence:"贝壳真漂亮。"},
      {c:"壳", py:"ké", word:"外壳", pic:"🥚", sentence:"鸡蛋有外壳。"},
      {c:"甲", py:"jiǎ", word:"甲骨", pic:"🦴", sentence:"甲骨上刻着字。"},
      {c:"骨", py:"gǔ", word:"骨头", pic:"🦴", sentence:"小狗爱啃骨头。"},
      {c:"钱", py:"qián", word:"钱币", pic:"🪙", sentence:"钱币圆圆的。"},
      {c:"币", py:"bì", word:"硬币", pic:"🪙", sentence:"硬币亮亮的。"},
      {c:"珍", py:"zhēn", word:"珍贵", pic:"💎", sentence:"贝壳很珍贵。"},
      {c:"贵", py:"guì", word:"宝贵", pic:"⏰", sentence:"时间很宝贵。"}]},
    {id:"zh-char-bushou", title:"语文园地·偏旁部首", ico:"🔤",
     sub:"偏旁部首，查字典的好帮手", chars:[
      {c:"偏", py:"piān", word:"偏旁", pic:"🀄", sentence:"汉字有偏旁。"},
      {c:"旁", py:"páng", word:"旁边", pic:"🌳", sentence:"大树旁边有花。"},
      {c:"部", py:"bù", word:"部首", pic:"📖", sentence:"部首帮我们查字。"},
      {c:"首", py:"shǒu", word:"首先", pic:"☝️", sentence:"首先洗手。"},
      {c:"查", py:"chá", word:"查字典", pic:"🔍", sentence:"查字典认生字。"},
      {c:"典", py:"diǎn", word:"字典", pic:"📕", sentence:"字典是好老师。"},
      {c:"笔", py:"bǐ", word:"笔画", pic:"✏️", sentence:"笔画要写对。"},
      {c:"画", py:"huà", word:"画画", pic:"🎨", sentence:"我爱画画。"}]}
  ];
  /* ---------- Chinese error-prone traps （语文易错题） ----------
     形近字 / 同音字 / 多音字 / 量词 / 反义近义 / 词语搭配 /
     句子排序 / 标点 / 把字句被字句 / 扩句缩句 / 修辞 / 关联词 /
     阅读理解, layered by grade band (1-2 / 3-4 / 5-6). Hard
     draws more from the top band and the trickiest types. Every
     item names its 易错点; wrong answers go to the mistake book. */
  var ZH_TRAPS = [
    /* ---- band 1: grades 1-2 ---- */
    {b:1,t:"形近字",q:"“未来”的“未”，中间一笔是？",a:"竖",
     w:["横","撇","捺"],why:"“未”上横短下横长，笔顺是横、横、竖、撇、捺；“末”是上横长下横短。未/末别混。"},
    {b:1,t:"形近字",q:"树梢的末端叫“树__”。",a:"末",
     w:["未","木","本"],why:"“末”表示末端、最后；“未”表示还没有。"},
    {b:1,t:"形近字",q:"“自己”的“己”，最后一笔是？",a:"竖弯钩",
     w:["横折","竖提","撇"],why:"“己”笔顺是横折、横、竖弯钩。己/已/巳：己的口开着，已的口半开，巳的口全闭。"},
    {b:1,t:"形近字",q:"“已经”的“已”，中间的口是半开还是全闭？",a:"半开",
     w:["全闭","完全打开","没有口"],why:"己的口开着，已的口半开，巳的口全闭。"},
    {b:1,t:"形近字",q:"“太阳”的“日”，里面有几横？",a:"一横",
     w:["两横","没有横","三横"],why:"日里面一横，目里面两横，日/目别混。"},
    {b:1,t:"形近字",q:"“眼”字的偏旁是什么？",a:"目",
     w:["日","田","月"],why:"“眼”是目字旁，目就是眼睛；别写成日字旁。"},
    {b:1,t:"形近字",q:"“出入”的“入”，第一笔是？",a:"撇",
     w:["捺","横","竖"],why:"“入”先撇后捺，捺更长；“人”也先撇后捺，撇更长。人/入别混。"},
    {b:1,t:"形近字",q:"“今天”的“天”，比“大”多一笔是？",a:"横",
     w:["竖","撇","点"],why:"天=大+一横在上面；太=大+一点在下面。"},
    {b:1,t:"同音字",q:"我__教室里读书。",a:"在",
     w:["再","才","菜"],why:"“在”表示位置；“再”表示又一次。在/再别混。"},
    {b:1,t:"同音字",q:"请你__说一遍。",a:"再",
     w:["在","才","材"],why:"“再”表示又一次、重复；“在”表示位置。"},
    {b:1,t:"同音字",q:"美丽__花朵开了。",a:"的",
     w:["地","得","了"],why:"名词前面用“的”：美丽的花朵。"},
    {b:1,t:"同音字",q:"他高兴__笑了。",a:"地",
     w:["的","得","了"],why:"动词前面用“地”：高兴地笑。"},
    {b:1,t:"同音字",q:"他跑__真快！",a:"得",
     w:["的","地","了"],why:"动词后面补充说明用“得”：跑得真快。"},
    {b:1,t:"同音字",q:"我__作业写完了。",a:"把",
     w:["吧","爸","巴"],why:"“把”是介词；“吧”是语气词，放在句尾。"},
    {b:1,t:"量词",q:"一__小鱼在水里游。",a:"条",
     w:["匹","本","头"],why:"鱼用“条”：一条鱼。"},
    {b:1,t:"量词",q:"一__大象在散步。",a:"头",
     w:["条","匹","本"],why:"大象、牛用“头”；马用“匹”。"},
    {b:1,t:"量词",q:"一__马在草原上跑。",a:"匹",
     w:["头","条","个"],why:"马的量词是“匹”：一匹马。"},
    {b:1,t:"量词",q:"一__书放在桌子上。",a:"本",
     w:["张","条","支"],why:"书用“本”；纸用“张”；笔用“支”。"},
    {b:1,t:"量词",q:"一__白纸。",a:"张",
     w:["本","条","支"],why:"平平的东西用“张”：一张纸、一张桌子。"},
    {b:1,t:"量词",q:"一__铅笔。",a:"支",
     w:["张","本","条"],why:"笔用“支”：一支铅笔。"},
    {b:1,t:"反义词",q:"“大”的反义词是？",a:"小",
     w:["多","高","长"],why:"大↔小，多↔少，高↔矮，长↔短。"},
    {b:1,t:"反义词",q:"“上”的反义词是？",a:"下",
     w:["左","前","里"],why:"上↔下，左↔右，前↔后，里↔外。"},
    {b:1,t:"反义词",q:"“哭”的反义词是？",a:"笑",
     w:["喊","叫","说"],why:"哭↔笑，是一对反义词。"},
    {b:1,t:"近义词",q:"“高兴”的近义词是？",a:"快乐",
     w:["难过","生气","害怕"],why:"高兴和快乐意思相近；难过是反义词。"},
    {b:1,t:"词语搭配",q:"__足球",a:"踢",
     w:["打","拍","扔"],why:"足球用脚踢；篮球用手打、拍。"},
    {b:1,t:"词语搭配",q:"__篮球比赛",a:"打",
     w:["踢","吹","画"],why:"篮球比赛用“打”；足球用脚踢。"},
    {b:1,t:"词语搭配",q:"早上起床要__牙",a:"刷",
     w:["踢","拍","扔"],why:"牙齿用刷子刷：刷牙。"},
    {b:1,t:"多音字",q:"“长大”的“长”读？",a:"zhǎng",
     w:["cháng","zhàng","chǎng"],why:"长大读zhǎng，长短读cháng。"},
    {b:1,t:"多音字",q:"“长短”的“长”读？",a:"cháng",
     w:["zhǎng","zhàng","chǎng"],why:"长短读cháng，长大读zhǎng。"},
    {b:1,t:"多音字",q:"“音乐”的“乐”读？",a:"yuè",
     w:["lè","yào","yuē"],why:"音乐读yuè，快乐读lè。"},
    {b:1,t:"标点",q:"你叫什么名字__",a:"？",
     w:["。","！","，"],why:"问句结尾用问号？。"},
    {b:1,t:"标点",q:"太好了，我得第一名了__",a:"！",
     w:["，","？","、"],why:"高兴、感叹的句子结尾用感叹号！。"},
    {b:1,t:"句子排序",q:"把句子排好：①我去上学 ②我起床了 ③我吃早饭。正确顺序是？",
     a:"②③①",w:["①②③","②①③","③②①"],
     why:"先起床，再吃早饭，最后去上学，按时间顺序排。"},
    {b:1,t:"阅读理解",q:"小猫在花园里追蝴蝶，蝴蝶飞走了，小猫只好回家。小猫在追什么？",
     a:"蝴蝶",w:["小鸟","蜜蜂","小狗"],
     why:"读短文找答案：小猫追的是蝴蝶。"},
    {b:1,t:"阅读理解",q:"下雨了，小明撑起伞，慢慢走回家。为什么撑伞？",
     a:"因为下雨了",w:["因为天晴了","因为刮风了","因为下雪了"],
     why:"原因在第一句：下雨了。"},

    /* ---- band 2: grades 3-4 ---- */
    {b:2,t:"形近字",q:"天气太__热了，要多喝水。",a:"燥",
     w:["躁","噪","澡"],why:"干燥的燥是火字旁；急躁的躁是足字旁；噪音的噪是口字旁。"},
    {b:2,t:"形近字",q:"他脾气很急__。",a:"躁",
     w:["燥","噪","澡"],why:"急躁的躁是足字旁，心急得跺脚。"},
    {b:2,t:"形近字",q:"教室里不能大声喧__。",a:"哗",
     w:["华","花","化"],why:"喧哗的哗是口字旁，和声音有关。"},
    {b:2,t:"形近字",q:"请你__别一下这两个字。",a:"辨",
     w:["辩","辫","瓣"],why:"辨别用中间是点的辨；争辩的辩中间是言；辫子是绞丝旁。"},
    {b:2,t:"形近字",q:"她扎着一条小__子。",a:"辫",
     w:["辨","辩","瓣"],why:"辫子是绞丝旁；花瓣是瓜字旁的瓣。"},
    {b:2,t:"形近字",q:"花__飘落下来。",a:"瓣",
     w:["辨","辩","辫"],why:"花瓣的瓣是瓜字旁。"},
    {b:2,t:"形近字",q:"夜幕降临的“幕”，下面是？",a:"巾",
     w:["土","小","大"],why:"幕是巾字底；墓是土字底；慕是小字底。"},
    {b:2,t:"同音字",q:"他坐__椅子上看书。",a:"在",
     w:["再","才","菜"],why:"表示位置用“在”；“再”是又一次。"},
    {b:2,t:"同音字",q:"这件衣服是妈妈__我买的。",a:"给",
     w:["跟","更","根"],why:"“给”表示给予；“跟”表示跟随。"},
    {b:2,t:"同音字",q:"他__上帽子出门了。",a:"戴",
     w:["带","代","待"],why:"戴帽子、戴眼镜用“戴”；带东西用“带”。"},
    {b:2,t:"同音字",q:"出门别忘了__水杯。",a:"带",
     w:["戴","代","待"],why:"携带东西用“带”；穿戴用“戴”。"},
    {b:2,t:"同音字",q:"他认真__习写字。",a:"练",
     w:["炼","链","恋"],why:"练习的练是绞丝旁；锻炼的炼是火字旁。"},
    {b:2,t:"同音字",q:"每天__炼身体。",a:"锻",
     w:["段","断","缎"],why:"锻炼的锻是金字旁；一段的段是殳字旁。"},
    {b:2,t:"同音字",q:"他做__认真极了。",a:"得",
     w:["的","地","了"],why:"动词后补充程度用“得”：做得认真。"},
    {b:2,t:"同音字",q:"他认真__做作业。",a:"地",
     w:["的","得","了"],why:"动词前用“地”：认真地做。"},
    {b:2,t:"多音字",q:"“银行”的“行”读？",a:"háng",
     w:["xíng","hàng","xìng"],why:"银行、行列读háng；行走、行不行读xíng。"},
    {b:2,t:"多音字",q:"“行走”的“行”读？",a:"xíng",
     w:["háng","hàng","xìng"],why:"行走读xíng；银行读háng。"},
    {b:2,t:"多音字",q:"“重要”的“重”读？",a:"zhòng",
     w:["chóng","zhōng","chòng"],why:"重要、重量读zhòng；重复读chóng。"},
    {b:2,t:"多音字",q:"“重复”的“重”读？",a:"chóng",
     w:["zhòng","zhōng","chòng"],why:"重复、重新读chóng；重要读zhòng。"},
    {b:2,t:"多音字",q:"“头发”的“发”读？",a:"fà",
     w:["fā","fǎ","fá"],why:"头发读fà；发现、出发读fā。"},
    {b:2,t:"多音字",q:"“发现”的“发”读？",a:"fā",
     w:["fà","fǎ","fá"],why:"发现读fā；头发读fà。"},
    {b:2,t:"多音字",q:"“空地”的“空”读？",a:"kòng",
     w:["kōng","kǒng","gōng"],why:"空地、空缺读kòng；天空、空心读kōng。"},
    {b:2,t:"量词",q:"一__清泉从山上流下来。",a:"股",
     w:["根","片","本"],why:"泉水、清风用“股”：一股清泉。"},
    {b:2,t:"量词",q:"一__明月挂在天上。",a:"轮",
     w:["条","片","颗"],why:"月亮用“轮”：一轮明月；星星用“颗”。"},
    {b:2,t:"量词",q:"一__星星在闪烁。",a:"颗",
     w:["轮","片","条"],why:"星星用“颗”：一颗星星。"},
    {b:2,t:"反义词",q:"“清楚”的反义词是？",a:"模糊",
     w:["明白","清晰","明亮"],why:"清楚↔模糊；明白、清晰是近义词。"},
    {b:2,t:"反义词",q:"“增加”的反义词是？",a:"减少",
     w:["增多","添加","扩大"],why:"增加↔减少。"},
    {b:2,t:"近义词",q:"“立刻”的近义词是？",a:"马上",
     w:["以后","慢慢","刚才"],why:"立刻和马上意思相近。"},
    {b:2,t:"近义词",q:"“著名”的近义词是？",a:"有名",
     w:["普通","陌生","安静"],why:"著名和有名意思相近。"},
    {b:2,t:"词语搭配",q:"__生活条件",a:"改善",
     w:["改正","承担","扩大"],why:"改善条件、提高水平、增强体质，搭配要固定。"},
    {b:2,t:"词语搭配",q:"__学习成绩",a:"提高",
     w:["扩大","承担","改正"],why:"提高成绩；改善条件；增强体质。"},
    {b:2,t:"词语搭配",q:"__身体素质",a:"增强",
     w:["承担","扩大","改正"],why:"增强体质/素质；提高水平。"},
    {b:2,t:"词语搭配",q:"__错误",a:"改正",
     w:["改善","提高","增强"],why:"改正错误是固定搭配。"},
    {b:2,t:"标点",q:"妈妈说__“快去洗手。”",a:"：",
     w:["；","。","、"],why:"说话前提示语后用冒号，再加引号。"},
    {b:2,t:"标点",q:"我喜欢苹果__香蕉和西瓜。",a:"、",
     w:["，","。","；"],why:"并列词语之间用顿号、。"},
    {b:2,t:"标点",q:"“你真棒__”老师笑着说。",a:"！",
     w:["。","？","，"],why:"夸奖感叹用感叹号，在引号里面。"},
    {b:2,t:"把被句",q:"“小明把窗户打开了”改成被字句是？",
     a:"窗户被小明打开了",w:["窗户把小明打开了","小明被窗户打开了","窗户打开了小明"],
     why:"把字句改被字句：宾语提前，“把”换“被”，主语放“被”后。"},
    {b:2,t:"把被句",q:"“风把树叶吹落了”改成被字句是？",
     a:"树叶被风吹落了",w:["树叶把风吹落了","风被树叶吹落了","吹落了树叶被风"],
     why:"谁被怎么样：树叶被风吹落了。"},
    {b:2,t:"把被句",q:"“作业被我写完了”改成把字句是？",
     a:"我把作业写完了",w:["作业把我写完了","我被作业写完了","写完了我把作业"],
     why:"被字句改把字句：“被”后的人提前做主语。"},
    {b:2,t:"扩句",q:"“小鸟飞”扩句最恰当的是？",
     a:"可爱的小鸟在天空中自由地飞",
     w:["小鸟飞飞飞","小鸟在飞","飞的小鸟飞"],
     why:"扩句要加修饰词：什么样的小鸟、在哪里、怎样地飞。"},
    {b:2,t:"缩句",q:"“可爱的小鸟在天空中自由地飞”缩句是？",
     a:"小鸟飞",w:["可爱的小鸟飞","小鸟自由地飞","小鸟在天空中飞"],
     why:"缩句去掉修饰词，只留主干：谁做什么。"},
    {b:2,t:"缩句",q:"“妈妈在厨房里认真地做饭”缩句是？",
     a:"妈妈做饭",w:["妈妈认真地做饭","妈妈在厨房里做饭","认真地做饭"],
     why:"缩句留主干：妈妈做饭。"},
    {b:2,t:"修辞",q:"“弯弯的月亮像一条小船”用了什么修辞？",
     a:"比喻",w:["夸张","排比","反问"],
     why:"把月亮比作小船，有“像”，是比喻。"},
    {b:2,t:"修辞",q:"“小草悄悄地从土里探出头来”用了什么修辞？",
     a:"拟人",w:["比喻","夸张","设问"],
     why:"把小草当人写，“探出头”是人的动作，是拟人。"},
    {b:2,t:"修辞",q:"“教室里安静得连针掉在地上都能听见”用了什么修辞？",
     a:"夸张",w:["比喻","拟人","排比"],
     why:"故意夸大安静的程度，是夸张。"},
    {b:2,t:"句子排序",q:"排一排：①小蝌蚪长出了后腿 ②小蝌蚪变成了青蛙 ③小蝌蚪长出了前腿。正确顺序是？",
     a:"①③②",w:["①②③","③①②","②①③"],
     why:"先长后腿，再长前腿，最后变成青蛙。"},
    {b:2,t:"阅读理解",q:"小蚂蚁搬不动大米粒，就喊来伙伴一起搬，终于搬回了家。这个故事告诉我们？",
     a:"团结力量大",w:["蚂蚁力气大","大米很好吃","一个人最厉害"],
     why:"大家一起帮忙才成功，说明团结力量大。"},
    {b:2,t:"阅读理解",q:"春雨过后，竹笋从土里钻出来，越长越高。竹笋是什么时候钻出来的？",
     a:"春雨过后",w:["冬天","秋天","夏天"],
     why:"答案在第一句：春雨过后。"},
    {b:2,t:"古诗理解",q:"“欲穷千里目，更上一层楼”告诉我们？",
     a:"站得高才能看得远",w:["楼越高越好玩","眼睛要多休息","爬楼梯很累"],
     why:"想看得更远，就要站得更高。"},
    {b:2,t:"古诗理解",q:"“谁知盘中餐，粒粒皆辛苦”提醒我们？",
     a:"珍惜粮食",w:["多吃饭","饭要做得好吃","农民很辛苦不用管"],
     why:"每一粒米都来之不易，要珍惜粮食。"},

    /* ---- band 3: grades 5-6 ---- */
    {b:3,t:"形近字",q:"他__得了比赛的胜利。",a:"赢",
     w:["羸","嬴","亡"],why:"赢得的赢下边是贝；羸弱的羸下边是羊。"},
    {b:3,t:"形近字",q:"这本书是我的珍__。",a:"藏",
     w:["臧","脏","庄"],why:"收藏、珍藏的藏是草字头。"},
    {b:3,t:"形近字",q:"他__然接受了任务。",a:"欣",
     w:["掀","砍","吹"],why:"欣然的欣是斤字旁；掀开的掀是提手旁。"},
    {b:3,t:"同音字",q:"__使下雨，我们也要去。",a:"即",
     w:["既","记","计"],why:"即使的即；既然的既。即使表假设，既然表已成事实。"},
    {b:3,t:"同音字",q:"__然来了，就好好玩。",a:"既",
     w:["即","记","计"],why:"既然的既；即使的即。"},
    {b:3,t:"同音字",q:"冰雪__化了。",a:"融",
     w:["熔","溶","容"],why:"融化用融；熔化指金属；溶解指溶于水。"},
    {b:3,t:"同音字",q:"钢铁在高温下__化了。",a:"熔",
     w:["融","溶","容"],why:"金属熔化用火字旁的熔。"},
    {b:3,t:"同音字",q:"盐__解在水里了。",a:"溶",
     w:["融","熔","容"],why:"溶解在液体里用三点水的溶。"},
    {b:3,t:"多音字",q:"“记载”的“载”读？",a:"zǎi",
     w:["zài","zhǎi","zhài"],why:"记载、三年五载读zǎi；载重、装载读zài。"},
    {b:3,t:"多音字",q:"“载重”的“载”读？",a:"zài",
     w:["zǎi","zhǎi","zhài"],why:"载重读zài；记载读zǎi。"},
    {b:3,t:"多音字",q:"“薄荷”的“薄”读？",a:"bò",
     w:["báo","bó","pò"],why:"薄荷读bò；薄纸读báo；薄弱读bó。"},
    {b:3,t:"多音字",q:"“冠军”的“冠”读？",a:"guàn",
     w:["guān","guǎn","guǎng"],why:"冠军读guàn；衣冠、冠心病读guān。"},
    {b:3,t:"多音字",q:"“蒙古”的“蒙”读？",a:"měng",
     w:["mēng","méng","mèng"],why:"蒙古读měng；蒙骗读mēng；启蒙读méng。"},
    {b:3,t:"量词",q:"一__弯月挂在树梢。",a:"钩",
     w:["颗","个","片"],why:"弯月用“钩”：一钩弯月；圆月用“轮”。"},
    {b:3,t:"量词",q:"一__清风吹过湖面。",a:"阵",
     w:["根","条","片"],why:"风、雨用“阵”：一阵清风。"},
    {b:3,t:"反义词",q:"“谦虚”的反义词是？",a:"骄傲",
     w:["虚心","礼貌","诚实"],why:"谦虚↔骄傲；虚心是近义词。"},
    {b:3,t:"近义词",q:"“凝视”的近义词是？",a:"注视",
     w:["忽视","扫视","闭眼"],why:"凝视和注视都指认真地看。"},
    {b:3,t:"词语搭配",q:"__责任",a:"承担",
     w:["改善","提高","增强"],why:"承担责任是固定搭配。"},
    {b:3,t:"词语搭配",q:"__困难",a:"克服",
     w:["克制","改善","提高"],why:"克服困难；战胜敌人。"},
    {b:3,t:"关联词",q:"__下雨，__我们还是去爬山了。",a:"虽然……但是",
     w:["因为……所以","如果……就","不但……而且"],
     why:"前后意思转折，用虽然……但是。"},
    {b:3,t:"关联词",q:"__努力学习，__能取得好成绩。",a:"只有……才",
     w:["不但……而且","虽然……但是","因为……所以"],
     why:"唯一条件用只有……才；只要……就表示条件不唯一。"},
    {b:3,t:"关联词",q:"他__会唱歌，__会跳舞。",a:"不但……而且",
     w:["虽然……但是","如果……就","因为……所以"],
     why:"递进关系用不但……而且。"},
    {b:3,t:"标点",q:"他想了想__决定明天再去。",a:"，",
     w:["；","：","、"],why:"一句话中间停顿用逗号；分号用于并列分句。"},
    {b:3,t:"标点",q:"书包里有铅笔__橡皮和尺子。",a:"、",
     w:["，","。","；"],why:"并列的词语之间用顿号、。"},
    {b:3,t:"标点",q:"“这真是一本好书__”他感叹道。",a:"！",
     w:["。","？","，"],why:"感叹语气用感叹号。"},
    {b:3,t:"把被句",q:"“同学们把教室打扫得干干净净”改成被字句是？",
     a:"教室被同学们打扫得干干净净",
     w:["教室把同学们打扫得干干净净","同学们被教室打扫得干干净净","打扫得干干净净被同学们把教室"],
     why:"宾语教室提前，“把”换“被”，补语保留。"},
    {b:3,t:"扩句",q:"“他读书”扩句最恰当的是？",
     a:"他每天晚上在灯下认真地读书",
     w:["他读书读书","他读一本读书","读书的他读书"],
     why:"扩句加时间、地点、怎样地，主干不变。"},
    {b:3,t:"缩句",q:"“他每天晚上在灯下认真地读书”缩句是？",
     a:"他读书",w:["他认真地读书","他晚上读书","他在灯下读书"],
     why:"缩句只留主干：他读书。"},
    {b:3,t:"修辞",q:"“难道我们能忘记老师的教诲吗？”用了什么修辞？",
     a:"反问",w:["设问","排比","夸张"],
     why:"用疑问的语气表达肯定意思，是反问。"},
    {b:3,t:"修辞",q:"“什么是幸福？幸福就是一家人团聚。”用了什么修辞？",
     a:"设问",w:["反问","夸张","比喻"],
     why:"自问自答，是设问。"},
    {b:3,t:"修辞",q:"“春风像母亲的手抚摸着我们”用了什么修辞？",
     a:"比喻",w:["反问","夸张","排比"],
     why:"把春风比作母亲的手，有“像”，是比喻。"},
    {b:3,t:"修辞",q:"“花儿在风中跳舞，鸟儿在枝头唱歌”用了什么修辞？",
     a:"拟人",w:["比喻","反问","夸张"],
     why:"花儿跳舞、鸟儿唱歌，把物当人写，是拟人。"},
    {b:3,t:"句子排序",q:"排一排：①雨停了，天边出现彩虹 ②乌云密布 ③大雨倾盆而下。正确顺序是？",
     a:"②③①",w:["①②③","②①③","③②①"],
     why:"先乌云，再下雨，最后雨停出彩虹。"},
    {b:3,t:"阅读理解",q:"老农把种子撒在地里，每天浇水除草。秋天，田里一片金黄。老农秋天收获了什么？",
     a:"金黄的庄稼",w:["种子","雨水","杂草"],
     why:"田里一片金黄，收获的是庄稼。"},
    {b:3,t:"阅读理解",q:"小溪绕过石头，穿过树林，流向大海。它一路上遇到了什么？",
     a:"石头和树林",w:["大山和村庄","桥梁和船","鱼和虾"],
     why:"文中写了绕过石头、穿过树林。"},
    {b:3,t:"古诗理解",q:"“春风又绿江南岸”中“绿”字好在哪里？",
     a:"写出了春风吹绿大地的生机",
     w:["只是说颜色是绿的","说明江南很远","表示风很大"],
     why:"“绿”把春风写活了，写出生机勃勃。"},
    {b:3,t:"古诗理解",q:"“举头望明月，低头思故乡”表达了诗人什么感情？",
     a:"思念家乡",w:["喜欢月亮","睡不着觉","想去旅行"],
     why:"望月思乡，是思念家乡的感情。"}
  ];
  zhTrapBand = function zhTrapBand(grade){
    return grade <= 2 ? 1 : grade <= 4 ? 2 : 3;
  };

  zhGradeOf = function zhGradeOf(lesson){
    var id = (lesson && lesson.id) || "";
    var m = /-g(\d)/.exec(id);
    if(m) return parseInt(m[1], 10);
    var sub = (lesson && lesson.sub) || "";
    var names = ["一", "二", "三", "四", "五", "六"];
    for(var i = 0; i < names.length; i++)
      if(sub.indexOf(names[i] + "年级") > -1) return i + 1;
    return 2;
  };

  genZhTrapQ = function genZhTrapQ(grade, diff, used){
    var band = zhTrapBand(grade);
    var maxBand = diff === "easy" ? Math.min(band, 2) : band;
    var pool = ZH_TRAPS.filter(function(x){
      return x.b <= maxBand && !(used && used[x.q]);
    });
    if(!pool.length) pool = ZH_TRAPS.filter(function(x){
      return x.b <= maxBand;
    });
    /* Hard leans on the top band and the trickiest types */
    var weighted = [];
    pool.forEach(function(x){
      var w = 1;
      if(x.b === band) w += 2;
      if(diff === "hard" && ["形近字", "同音字", "多音字", "把被句",
          "修辞", "关联词"].indexOf(x.t) > -1) w += 2;
      if(diff === "easy" && ["量词", "反义词", "近义词",
          "词语搭配"].indexOf(x.t) > -1) w += 2;
      for(var i = 0; i < w; i++) weighted.push(x);
    });
    var it = pickOne(weighted);
    if(used) used[it.q] = 1;
    var aliases = {};
    [it.a].concat(it.w).forEach(function(c){ aliases[c] = [c]; });
    return {kind:"choice",
      text:it.q, pic:it.pic || "🎯", answer:it.a,
      choices:shuffle([it.a].concat(it.w.slice(0, 3))),
      voiceAliases:aliases,
      speak:it.q + "点一个答案！",
      hint:"想一想：" + it.t + "这类题最容易错在哪？",
      trap:it.why,
      explain:["⚠️ 易错点（" + it.t + "）：" + it.why,
        "正确答案是“" + it.a + "”"]};
  };

  buildZhTrapItems = function buildZhTrapItems(grade, diff, count){
    var items = [], used = {};
    while(items.length < count)
      items.push(genZhTrapQ(grade, diff, used));
    return items;
  };


  buildCharItems = function buildCharItems(lesson, diff){
    var chars = lesson.chars;
    var items = chars.map(function(ch){
      if(diff === "easy"){
        var others = shuffle(chars.filter(function(x){
          return x.c !== ch.c && x.py !== ch.py;
        })).slice(0, 3);
        var aliases = {};
        chars.forEach(function(x){ aliases[x.c] = [x.c, x.word]; });
        return {kind:"choice",
          text:"哪个字是“" + ch.word + "”的“" + ch.c + "”？",
          pic:ch.pic, answer:ch.c,
          choices:shuffle([ch.c].concat(
            others.map(function(x){ return x.c; }))),
          voiceAliases:aliases,
          speak:ch.word + "。哪个字读" + ch.py
            + "？点一个，或者说出来！",
          explain:["“" + ch.word + "”的“" + ch.c + "”读 " + ch.py,
            "组词：" + ch.word + "。造句：" + ch.sentence]};
      }
      return {kind:"read",
        pic:ch.pic, bigText:ch.c,
        subText:diff === "hard" ? ch.word : ch.py + " · " + ch.word,
        text:ch.sentence,
        speak:"这个字读" + ch.py + "，" + ch.c + "。组词：" + ch.word
          + "。跟我读：" + ch.sentence + "现在你读一遍！",
        helpSpeak:"再听一遍：" + ch.sentence + "。你来读一遍！",
        checkText:function(transcript){
          var t = stripPunct(transcript);
          if(t.indexOf(ch.c) > -1 || t.indexOf(ch.word) > -1)
            return true;
          var sent = stripPunct(ch.sentence), hit = 0;
          for(var i = 0; i < sent.length; i++)
            if(t.indexOf(sent.charAt(i)) > -1) hit++;
          return hit >= (diff === "hard" ? 3 : 2);
        },
        praiseText:"读得真好！"};
    });
    /* two review questions: hear the word, pick the character */
    var review = shuffle(chars).slice(0, 2).map(function(ch){
      var others = shuffle(chars.filter(function(x){
        return x.c !== ch.c && x.py !== ch.py;
      })).slice(0, 3);
      var aliases = {};
      chars.forEach(function(x){ aliases[x.c] = [x.c, x.word]; });
      return {kind:"choice",
        text:"哪个字读“" + ch.py + "”？",
        pic:"👂", answer:ch.c,
        choices:shuffle([ch.c].concat(
          others.map(function(x){ return x.c; }))),
        voiceAliases:aliases,
        speak:"听一听：" + ch.word + "。哪个字读" + ch.py
          + "？点一个，或者说出来！",
        explain:["“" + ch.c + "”读 " + ch.py + "，组词：" + ch.word]};
    });
    var trapCount = diff === "hard" ? 2 : 1;
    var traps = buildZhTrapItems(zhGradeOf(lesson), diff, trapCount);
    return items.concat(review.slice(0, 2 - trapCount), traps);
  };

  charTeachSlides = function charTeachSlides(lesson){
    var first = lesson.chars[0];
    return [
      teachSlide("🔤", "什么是汉字？",
        "汉字是我们写字用的符号。每个汉字都有自己的读音和意思。比如“" + first.c + "”，读 " + first.py + "。"),
      teachSlide(first.pic, "拼音来帮忙",
        "不认识的字，可以看上面的拼音。" + first.py + "，" + first.c + "。组词：" + first.word + "。"),
      teachSlide("💬", "读一读句子",
        "字能组成词，词能组成句子。比如：" + first.sentence + "听Sunny读，再大声跟读。"),
      teachSlide("⭐", "轮到你啦",
        "大声读出来，Sunny会认真听。读对了有星星哦！")];
  };


  var POEMS = [
    {id:"zh-poem-e", title:"古诗·咏鹅", ico:"🦢", sub:"骆宾王《咏鹅》",
     name:"咏鹅", author:"骆宾王", pic:"🦢",
     lines:["鹅鹅鹅", "曲项向天歌", "白毛浮绿水", "红掌拨清波"],
     meaning:"白鹅在水里游泳，红红的脚掌拨着清清的水。"},
    {id:"zh-poem-jingye", title:"古诗·静夜思", ico:"🌙",
     sub:"李白《静夜思》", name:"静夜思", author:"李白", pic:"🌙",
     lines:["床前明月光", "疑是地上霜", "举头望明月", "低头思故乡"],
     meaning:"夜里看到明亮的月光，想起了自己的家乡。"},
    {id:"zh-poem-chunxiao", title:"古诗·春晓", ico:"🌸",
     sub:"孟浩然《春晓》", name:"春晓", author:"孟浩然", pic:"🌸",
     lines:["春眠不觉晓", "处处闻啼鸟", "夜来风雨声", "花落知多少"],
     meaning:"春天睡醒，听见小鸟叫，地上落了许多花瓣。"},
    {id:"zh-poem-minnong", title:"古诗·悯农", ico:"🌾",
     sub:"李绅《悯农》", name:"悯农", author:"李绅", pic:"🌾",
     lines:["锄禾日当午", "汗滴禾下土", "谁知盘中餐", "粒粒皆辛苦"],
     meaning:"米饭来得不容易，每一粒都要珍惜。"},
    {id:"zh-poem-deng", title:"古诗·登鹳雀楼", ico:"🏯",
     sub:"王之涣《登鹳雀楼》", name:"登鹳雀楼", author:"王之涣",
     pic:"🏯",
     lines:["白日依山尽", "黄河入海流", "欲穷千里目", "更上一层楼"],
     meaning:"站得高，才能看得更远。"},
    {id:"zh-poem-xiaochi", title:"古诗·小池", ico:"🪷",
     sub:"杨万里《小池》", name:"小池", author:"杨万里", pic:"🪷",
     lines:["泉眼无声惜细流", "树阴照水爱晴柔", "小荷才露尖尖角",
       "早有蜻蜓立上头"],
     meaning:"小池塘边荷叶刚长出来，蜻蜓站在上面。"},
    {id:"zh-poem-jiangnan", title:"江南", ico:"🪷",
     sub:"汉乐府《江南》", name:"江南", author:"汉乐府", pic:"🪷",
     lines:["江南可采莲", "莲叶何田田", "鱼戏莲叶间",
       "鱼戏莲叶东", "鱼戏莲叶西", "鱼戏莲叶南", "鱼戏莲叶北"],
     meaning:"江南的莲叶又大又绿，小鱼在莲叶间游来游去。"},
    {id:"zh-poem-hua", title:"古诗·画", ico:"🖼️",
     sub:"王维《画》", name:"画", author:"王维", pic:"🖼️",
     lines:["远看山有色", "近听水无声", "春去花还在", "人来鸟不惊"],
     meaning:"这是一幅画：山有颜色，水没有声音，花不会凋谢，鸟不会飞走。"},
    {id:"zh-poem-langyue", title:"古诗·古朗月行", ico:"🌕",
     sub:"李白《古朗月行》", name:"古朗月行", author:"李白", pic:"🌕",
     lines:["小时不识月", "呼作白玉盘", "又疑瑶台镜", "飞在青云端"],
     meaning:"小时候不认识月亮，把它叫作白玉盘，又以为是天上的镜子。"},
    {id:"zh-poem-feng", title:"古诗·风", ico:"💨",
     sub:"李峤《风》", name:"风", author:"李峤", pic:"💨",
     lines:["解落三秋叶", "能开二月花", "过江千尺浪", "入竹万竿斜"],
     meaning:"风能吹落秋天的叶子，吹开春天的花，吹起江上的浪，吹斜竹林。"},
    {id:"zh-poem-zengwanglun", title:"古诗·赠汪伦", ico:"⛵",
     sub:"李白《赠汪伦》", name:"赠汪伦", author:"李白", pic:"⛵",
     lines:["李白乘舟将欲行", "忽闻岸上踏歌声",
       "桃花潭水深千尺", "不及汪伦送我情"],
     meaning:"桃花潭的水再深，也比不上好朋友汪伦送我的情谊深。"},
    {id:"zh-poem-xunyinzhe", title:"古诗·寻隐者不遇", ico:"🌲",
     sub:"贾岛《寻隐者不遇》", name:"寻隐者不遇", author:"贾岛",
     pic:"🌲",
     lines:["松下问童子", "言师采药去", "只在此山中", "云深不知处"],
     meaning:"去山里找一位老师傅，他采药去了，山里云雾深，不知道在哪里。"},
    {id:"zh-poem-chishang", title:"古诗·池上", ico:"🛶",
     sub:"白居易《池上》", name:"池上", author:"白居易", pic:"🛶",
     lines:["小娃撑小艇", "偷采白莲回", "不解藏踪迹", "浮萍一道开"],
     meaning:"小娃娃撑着小船偷采白莲，浮萍被划开一道，留下了痕迹。"},
    {id:"zh-poem-huaji", title:"古诗·画鸡", ico:"🐓",
     sub:"唐寅《画鸡》", name:"画鸡", author:"唐寅", pic:"🐓",
     lines:["头上红冠不用裁", "满身雪白走将来",
       "平生不敢轻言语", "一叫千门万户开"],
     meaning:"大公鸡头上有红冠，浑身雪白，一叫大家都起床了。"},
    {id:"zh-poem-meihua", title:"古诗·梅花", ico:"🌸",
     sub:"王安石《梅花》", name:"梅花", author:"王安石", pic:"🌸",
     lines:["墙角数枝梅", "凌寒独自开", "遥知不是雪", "为有暗香来"],
     meaning:"墙角的梅花在寒冷中独自开放，远远就闻到它的香味。"},
    {id:"zh-poem-yeju", title:"古诗·夜宿山寺", ico:"🏯",
     sub:"李白《夜宿山寺》", name:"夜宿山寺", author:"李白", pic:"🏯",
     lines:["危楼高百尺", "手可摘星辰", "不敢高声语", "恐惊天上人"],
     meaning:"山上的楼真高，好像伸手就能摘到星星，不敢大声说话，怕惊动天上的人。"},
    {id:"zh-poem-chile", title:"古诗·敕勒歌", ico:"🐄",
     sub:"北朝民歌《敕勒歌》", name:"敕勒歌", author:"北朝民歌",
     pic:"🐄",
     lines:["敕勒川", "阴山下", "天似穹庐", "笼盖四野",
       "天苍苍", "野茫茫", "风吹草低见牛羊"],
     meaning:"草原辽阔，天空像大帐篷，风吹草低，能看见牛羊。"},
    {id:"zh-poem-lushan", title:"古诗·望庐山瀑布", ico:"💦",
     sub:"李白《望庐山瀑布》", name:"望庐山瀑布", author:"李白",
     pic:"💦",
     lines:["日照香炉生紫烟", "遥看瀑布挂前川",
       "飞流直下三千尺", "疑是银河落九天"],
     meaning:"瀑布从高高的山上飞流直下，像银河从天上落下来。"},
    {id:"zh-poem-jueju", title:"古诗·绝句", ico:"🐦",
     sub:"杜甫《绝句》", name:"绝句", author:"杜甫", pic:"🐦",
     lines:["两个黄鹂鸣翠柳", "一行白鹭上青天",
       "窗含西岭千秋雪", "门泊东吴万里船"],
     meaning:"黄鹂在柳树上唱歌，白鹭飞上蓝天，窗外有雪山和远行的船。"},
    {id:"zh-poem-caosong", title:"古诗·赋得古原草送别", ico:"🌿",
     sub:"白居易《赋得古原草送别》", name:"赋得古原草送别",
     author:"白居易", pic:"🌿",
     lines:["离离原上草", "一岁一枯荣", "野火烧不尽", "春风吹又生"],
     meaning:"原野上的草年年枯了又绿，野火烧不尽，春风一吹又长出来。"},
    {id:"zh-poem-xihu", title:"古诗·晓出净慈寺送林子方", ico:"🪷",
     sub:"杨万里《晓出净慈寺送林子方》",
     name:"晓出净慈寺送林子方", author:"杨万里", pic:"🪷",
     lines:["毕竟西湖六月中", "风光不与四时同",
       "接天莲叶无穷碧", "映日荷花别样红"],
     meaning:"六月的西湖，莲叶连到天边，荷花在阳光下格外红。"},
    {id:"zh-poem-cunju", title:"古诗·村居", ico:"🪁",
     sub:"高鼎《村居》", name:"村居", author:"高鼎", pic:"🪁",
     lines:["草长莺飞二月天", "拂堤杨柳醉春烟",
       "儿童散学归来早", "忙趁东风放纸鸢"],
     meaning:"春天草长莺飞，孩子们放学回来，趁着东风放风筝。"},
    {id:"zh-poem-yongliu", title:"古诗·咏柳", ico:"🌿",
     sub:"贺知章《咏柳》", name:"咏柳", author:"贺知章", pic:"🌿",
     lines:["碧玉妆成一树高", "万条垂下绿丝绦",
       "不知细叶谁裁出", "二月春风似剪刀"],
     meaning:"柳树像碧玉装扮的，细细的柳叶是二月的春风剪出来的。"},
    {id:"zh-poem-tianmen", title:"古诗·望天门山", ico:"⛰️",
     sub:"李白《望天门山》", name:"望天门山", author:"李白", pic:"⛰️",
     lines:["天门中断楚江开", "碧水东流至此回",
       "两岸青山相对出", "孤帆一片日边来"],
     meaning:"长江冲开天门山，两岸青山相对，一只小船从太阳边驶来。"}
  ];
  poemFillItem = function poemFillItem(poem, lineIdx){
    var line = poem.lines[lineIdx];
    var pos = ri(0, line.length - 1);
    var answer = line.charAt(pos);
    var shown = line.slice(0, pos) + "□" + line.slice(pos + 1);
    var pool = [];
    poem.lines.join("").split("").forEach(function(ch){
      if(ch !== answer && pool.indexOf(ch) < 0) pool.push(ch);
    });
    ["山", "水", "花", "月", "风", "云"].forEach(function(ch){
      if(ch !== answer && pool.indexOf(ch) < 0) pool.push(ch);
    });
    var aliases = {};
    aliases[answer] = [answer];
    return {kind:"choice",
      text:"“" + shown + "”方框里是哪个字？",
      bigText:shown, pic:poem.pic, answer:answer,
      choices:shuffle([answer].concat(shuffle(pool).slice(0, 3))),
      voiceAliases:aliases,
      speak:"这一句是：" + line + "。方框里是哪个字？点一个，或者说出来！",
      explain:["这一句是“" + line + "”",
        "方框里是“" + answer + "”字"]};
  };

  poemReciteItem = function poemReciteItem(poem, lineIdx, diff){
    var line = poem.lines[lineIdx];
    var hard = diff === "hard";
    return {kind:"read",
      pic:poem.pic,
      bigText:hard ? line.slice(0, 2) + "…" : line,
      subText:"《" + poem.name + "》第" + (lineIdx + 1) + "句",
      text:hard ? "想一想，背出这一句！" : "跟Sunny读，再自己读一遍！",
      speak:hard
        ? "你来背《" + poem.name + "》第" + (lineIdx + 1)
          + "句，开头是" + line.slice(0, 2) + "。"
        : "跟我读：" + line + "。现在你读一遍！",
      helpSpeak:"听好啦：" + line + "。你来读一遍！",
      checkText:function(transcript){
        var t = stripPunct(transcript), hit = 0;
        for(var i = 0; i < line.length; i++)
          if(t.indexOf(line.charAt(i)) > -1) hit++;
        return hit >= Math.ceil(line.length * (hard ? 0.7 : 0.55));
      },
      praiseText:"背得真好！"};
  };

  buildPoemItems = function buildPoemItems(poem, diff){
    var items = [];
    var others = POEMS.filter(function(p){ return p.id !== poem.id; });
    if(diff === "easy"){
      poem.lines.slice(0, 4).forEach(function(line, i){
        items.push(poemFillItem(poem, i));
      });
      for(var i = 0; i < 3; i++){
        (function(idx){
          items.push({kind:"choice",
            text:"“" + poem.lines[idx] + "”的下一句是？",
            pic:poem.pic, answer:poem.lines[idx + 1],
            choices:shuffle(poem.lines.filter(function(l, li){
              return poem.lines.indexOf(l) === li; })),
            speak:poem.lines[idx] + "，下一句是？点一个，或者说出来！",
            explain:["“" + poem.lines[idx] + "”的下一句是“"
              + poem.lines[idx + 1] + "”"]});
        })(i);
      }
      items.push({kind:"choice",
        text:"这首诗的第一句是？", pic:poem.pic,
        answer:poem.lines[0],
        choices:shuffle(poem.lines.filter(function(l, li){
          return poem.lines.indexOf(l) === li; })),
        speak:"这首诗的第一句是？点一个，或者说出来！",
        explain:["第一句是“" + poem.lines[0] + "”"]});
    }else{
      poem.lines.forEach(function(line, i){
        items.push(poemReciteItem(poem, i, diff));
      });
      var fillCount = diff === "hard" ? 3 : 4;
      for(var f = 0; f < fillCount; f++)
        items.push(poemFillItem(poem, f % poem.lines.length));
      if(diff === "hard"){
        items.push({kind:"read",
          pic:poem.pic, bigText:"《" + poem.name + "》",
          subText:poem.author,
          text:"把整首诗背一遍！",
          speak:"现在把《" + poem.name + "》整首背一遍，慢慢来！",
          helpSpeak:"听Sunny读一遍：" + poem.lines.join("。")
            + "。你再背一遍！",
          checkText:function(transcript){
            var t = stripPunct(transcript);
            var all = poem.lines.join(""), hit = 0;
            for(var i = 0; i < all.length; i++)
              if(t.indexOf(all.charAt(i)) > -1) hit++;
            return hit >= Math.ceil(all.length * 0.5);
          },
          praiseText:"整首都会背啦，太厉害了！"});
      }
    }
    var otherAuthors = [];
    others.forEach(function(p){
      if(p.author !== poem.author
          && otherAuthors.indexOf(p.author) < 0)
        otherAuthors.push(p.author);
    });
    items.push({kind:"choice",
      text:"《" + poem.name + "》是谁写的？", pic:"✍️",
      answer:poem.author,
      choices:shuffle([poem.author].concat(
        shuffle(otherAuthors).slice(0, 3))),
      speak:"《" + poem.name + "》是谁写的？点一个，或者说出来！",
      explain:["《" + poem.name + "》是" + poem.author + "写的"]});
    var otherNames = [];
    others.forEach(function(p){
      if(p.name !== poem.name
          && otherNames.indexOf(p.name) < 0)
        otherNames.push(p.name);
    });
    items.push({kind:"choice",
      text:"这首诗的名字是？", pic:poem.pic,
      answer:poem.name,
      choices:shuffle([poem.name].concat(
        shuffle(otherNames).slice(0, 3))),
      speak:"这首诗的名字是？点一个答案！",
      explain:["这首诗叫《" + poem.name + "》", poem.meaning]});
    /* 古诗理解： what the poem is about, not just reciting it —
       distractors are other poems' meanings */
    var meaningPool = [];
    others.forEach(function(p){
      if(p.meaning && p.meaning !== poem.meaning
          && meaningPool.indexOf(p.meaning) < 0)
        meaningPool.push(p.meaning);
    });
    items.push({kind:"choice",
      text:"《" + poem.name + "》主要写了什么？", pic:"💭",
      answer:poem.meaning,
      choices:shuffle([poem.meaning].concat(
        shuffle(meaningPool).slice(0, 3))),
      speak:"想一想，这首诗主要写了什么？点一个答案！",
      hint:"想想诗里写了什么景物、什么心情",
      trap:"古诗不光要会背，还要懂意思：写了什么、表达什么心情。",
      explain:["⚠️ 易错点：古诗要懂意思，不能只背不理解。",
        "《" + poem.name + "》写的是：" + poem.meaning]});
    /* keep 10: the meaning question replaces a fill-in slot */
    if(items.length > 10){
      var drop = items.length - 3;
      for(var di = items.length - 3; di >= 0; di--){
        if(items[di].text && items[di].text.indexOf("方框") > -1){
          drop = di; break;
        }
      }
      items.splice(drop, 1);
    }
    return items.slice(0, 10);
  };

  poemTeachSlides = function poemTeachSlides(poem){
    return [
      teachSlide("📜", "什么是古诗？",
        "古诗是很久以前的人写的诗，句子短短的，读起来很有节奏。"),
      teachSlide(poem.pic, "《" + poem.name + "》",
        "这首诗是" + poem.author + "写的。" + poem.meaning),
      teachSlide("👂", "先听一遍",
        poem.lines.join("。") + "。",
        "听Sunny读一遍：" + poem.lines.join("。") + "。"),
      teachSlide("⭐", "轮到你啦",
        "一句一句跟读，慢慢就能背下来啦！")];
  };


  /* 课文 (grade 1-2 textbook titles/themes): 生字词 + original
     retelling sentences + comprehension questions. The retelling
     is written for this app, not the textbook passage. */
  var TEXT_LESSONS = [
    {id:"zh-text-qiutian", title:"秋天", ico:"🍂",
     sub:"一年级上册", name:"秋天", pic:"🍂",
     words:[{w:"秋天", py:"qiū tiān"}, {w:"树叶", py:"shù yè"},
       {w:"凉快", py:"liáng kuai"}, {w:"大雁", py:"dà yàn"},
       {w:"飞走", py:"fēi zǒu"}],
     retell:["秋天来了，天气凉快了。",
       "树叶变黄了，一片一片落下来。",
       "大雁排着队，飞到南方去了。"],
     quiz:[
       {q:"课文里，秋天树叶变成什么颜色？", answer:"黄色",
        choices:["黄色", "绿色", "红色", "蓝色"]},
       {q:"大雁秋天飞到哪里去？", answer:"南方",
        choices:["南方", "北方", "东方", "西方"]}]},
    {id:"zh-text-xiaochuan", title:"小小的船", ico:"🌙",
     sub:"一年级上册", name:"小小的船", pic:"🌙",
     words:[{w:"小船", py:"xiǎo chuán"}, {w:"月亮", py:"yuè liang"},
       {w:"星星", py:"xīng xing"}, {w:"闪闪", py:"shǎn shǎn"},
       {w:"蓝天", py:"lán tiān"}],
     retell:["弯弯的月亮像一条小船。",
       "我坐在小船里，看见闪闪的星星。",
       "蓝蓝的天空真美呀。"],
     quiz:[
       {q:"弯弯的月亮像什么？", answer:"小船",
        choices:["小船", "汽车", "房子", "皮球"]},
       {q:"天上有什么在闪？", answer:"星星",
        choices:["星星", "太阳", "白云", "小鸟"]}]},
    {id:"zh-text-siji", title:"四季", ico:"🌸",
     sub:"一年级上册", name:"四季", pic:"🌸",
     words:[{w:"春天", py:"chūn tiān"}, {w:"夏天", py:"xià tiān"},
       {w:"秋天", py:"qiū tiān"}, {w:"冬天", py:"dōng tiān"},
       {w:"草芽", py:"cǎo yá"}],
     retell:["春天草芽尖尖，夏天荷叶圆圆。",
       "秋天谷穗弯弯，冬天雪人胖胖。",
       "一年有四个季节，我都喜欢。"],
     quiz:[
       {q:"课文里，夏天什么圆圆的？", answer:"荷叶",
        choices:["荷叶", "草芽", "谷穗", "雪人"]},
       {q:"冬天可以堆什么？", answer:"雪人",
        choices:["雪人", "沙堡", "积木", "城堡"]}]},
    {id:"zh-text-yingzi", title:"影子", ico:"👥",
     sub:"一年级上册", name:"影子", pic:"👥",
     words:[{w:"影子", py:"yǐng zi"}, {w:"前面", py:"qián miàn"},
       {w:"后面", py:"hòu miàn"}, {w:"朋友", py:"péng you"},
       {w:"跟着", py:"gēn zhe"}],
     retell:["影子一会儿在前面，一会儿在后面。",
       "影子常常跟着我，就像我的好朋友。",
       "太阳出来，影子就出来陪我玩。"],
     quiz:[
       {q:"影子像我的什么？", answer:"好朋友",
        choices:["好朋友", "小狗", "书包", "帽子"]},
       {q:"什么时候能看到影子？", answer:"有太阳的时候",
        choices:["有太阳的时候", "下雨的时候",
          "睡觉的时候", "半夜的时候"]}]},
    {id:"zh-text-biweiba", title:"比尾巴", ico:"🐒",
     sub:"一年级上册", name:"比尾巴", pic:"🐒",
     words:[{w:"尾巴", py:"wěi ba"}, {w:"长长", py:"cháng cháng"},
       {w:"短短", py:"duǎn duǎn"}, {w:"孔雀", py:"kǒng què"},
       {w:"兔子", py:"tù zi"}],
     retell:["猴子的尾巴长，兔子的尾巴短。",
       "松鼠的尾巴像一把伞。",
       "孔雀的尾巴最好看。"],
     quiz:[
       {q:"谁的尾巴最长？", answer:"猴子",
        choices:["猴子", "兔子", "松鼠", "孔雀"]},
       {q:"课文里，谁的尾巴最好看？", answer:"孔雀",
        choices:["孔雀", "猴子", "兔子", "松鼠"]}]},
    {id:"zh-text-wuya", title:"乌鸦喝水", ico:"🐦‍⬛",
     sub:"一年级上册", name:"乌鸦喝水", pic:"🐦‍⬛",
     words:[{w:"乌鸦", py:"wū yā"}, {w:"喝水", py:"hē shuǐ"},
       {w:"石子", py:"shí zi"}, {w:"瓶子", py:"píng zi"},
       {w:"办法", py:"bàn fǎ"}],
     retell:["乌鸦口渴了，找到一个瓶子，可是水太少，喝不着。",
       "它把小石子一颗一颗放进瓶子里，水慢慢升高了。",
       "乌鸦终于喝到水啦。"],
     quiz:[
       {q:"乌鸦把什么放进瓶子里？", answer:"小石子",
        choices:["小石子", "树叶", "沙子", "木头"]},
       {q:"乌鸦为什么喝不到水？", answer:"瓶子里的水太少",
        choices:["瓶子里的水太少", "瓶子太大了",
          "乌鸦不渴了", "水太烫了"]}]},
    {id:"zh-text-xuedi", title:"雪地里的小画家", ico:"❄️",
     sub:"一年级上册", name:"雪地里的小画家", pic:"❄️",
     words:[{w:"雪地", py:"xuě dì"}, {w:"画家", py:"huà jiā"},
       {w:"竹叶", py:"zhú yè"}, {w:"梅花", py:"méi huā"},
       {w:"脚印", py:"jiǎo yìn"}],
     retell:["下雪啦，小动物们在雪地里画画。",
       "小鸡画竹叶，小狗画梅花，小鸭画枫叶，小马画月牙。",
       "青蛙在洞里睡觉，没有参加。"],
     quiz:[
       {q:"谁在雪地里画了竹叶？", answer:"小鸡",
        choices:["小鸡", "小狗", "小鸭", "小马"]},
       {q:"谁没有参加画画？", answer:"青蛙",
        choices:["青蛙", "小鸡", "小狗", "小马"]}]},
    {id:"zh-text-kedou", title:"课文·小蝌蚪找妈妈", ico:"🐸",
     sub:"二年级上册", name:"小蝌蚪找妈妈", pic:"🐸",
     words:[{w:"蝌蚪", py:"kē dǒu"}, {w:"妈妈", py:"mā ma"},
       {w:"青蛙", py:"qīng wā"}, {w:"池塘", py:"chí táng"},
       {w:"尾巴", py:"wěi ba"}],
     retell:["小蝌蚪在池塘里游来游去找妈妈。",
       "它先长出后腿，再长出前腿，尾巴慢慢变短。",
       "最后小蝌蚪变成了小青蛙，找到了妈妈。"],
     quiz:[
       {q:"小蝌蚪的妈妈是谁？", answer:"青蛙",
        choices:["青蛙", "鸭子", "乌龟", "金鱼"]},
       {q:"小蝌蚪先长出什么？", answer:"后腿",
        choices:["后腿", "前腿", "翅膀", "耳朵"]}]},
    {id:"zh-text-woshishenme", title:"课文·我是什么", ico:"💧",
     sub:"二年级上册", name:"我是什么", pic:"💧",
     words:[{w:"太阳", py:"tài yáng"}, {w:"白云", py:"bái yún"},
       {w:"下雨", py:"xià yǔ"}, {w:"下雪", py:"xià xuě"},
       {w:"冰雹", py:"bīng báo"}],
     retell:["我是水。太阳一晒，我变成汽升到天上，变成云。",
       "云里的小水滴落下来，就是雨。",
       "冬天，我还会变成雪和冰雹。"],
     quiz:[
       {q:"水被太阳晒了，会变成什么？", answer:"汽",
        choices:["汽", "冰", "雪", "雾"]},
       {q:"云里的小水滴落下来是什么？", answer:"雨",
        choices:["雨", "雪", "冰雹", "露珠"]}]},
    {id:"zh-text-caochong", title:"课文·曹冲称象", ico:"🐘",
     sub:"二年级上册", name:"曹冲称象", pic:"🐘",
     words:[{w:"大象", py:"dà xiàng"}, {w:"石头", py:"shí tou"},
       {w:"大船", py:"dà chuán"}, {w:"办法", py:"bàn fǎ"},
       {w:"聪明", py:"cōng ming"}],
     retell:["有人送来一头大象，大家想知道它有多重。",
       "曹冲让大象站到船上，在船边画一个记号，再往船上装石头。",
       "称一称石头有多重，就知道大象有多重了。"],
     quiz:[
       {q:"曹冲用什么称大象？", answer:"船和石头",
        choices:["船和石头", "大秤", "绳子", "尺子"]},
       {q:"曹冲是个怎样的孩子？", answer:"聪明",
        choices:["聪明", "懒惰", "胆小", "马虎"]}]},
    {id:"zh-text-zuojing", title:"课文·坐井观天", ico:"🐸",
     sub:"二年级上册", name:"坐井观天", pic:"🐸",
     words:[{w:"水井", py:"shuǐ jǐng"}, {w:"青蛙", py:"qīng wā"},
       {w:"小鸟", py:"xiǎo niǎo"}, {w:"天空", py:"tiān kōng"},
       {w:"井口", py:"jǐng kǒu"}],
     retell:["青蛙坐在井里，看见的天只有井口那么大。",
       "小鸟告诉它，天无边无际，大得很。",
       "青蛙不相信，还以为小鸟在说大话。"],
     quiz:[
       {q:"青蛙看见的天有多大？", answer:"井口那么大",
        choices:["井口那么大", "无边无际", "像大海一样", "看不见"]},
       {q:"谁告诉青蛙天很大？", answer:"小鸟",
        choices:["小鸟", "小鱼", "乌龟", "蝴蝶"]}]},
    {id:"zh-text-hanniao", title:"课文·寒号鸟", ico:"🐦",
     sub:"二年级上册", name:"寒号鸟", pic:"🐦",
     words:[{w:"冬天", py:"dōng tiān"}, {w:"做窝", py:"zuò wō"},
       {w:"寒冷", py:"hán lěng"}, {w:"喜鹊", py:"xǐ què"},
       {w:"懒惰", py:"lǎn duò"}],
     retell:["喜鹊忙着做窝，寒号鸟却整天玩。",
       "冬天来了，北风呼呼地吹，寒号鸟冻得直发抖。",
       "它后悔没有早点做窝。"],
     quiz:[
       {q:"谁忙着做窝？", answer:"喜鹊",
        choices:["喜鹊", "寒号鸟", "麻雀", "燕子"]},
       {q:"寒号鸟为什么冻得发抖？", answer:"它没有做窝",
        choices:["它没有做窝", "它生病了", "它太小了", "它没吃饱"]}]},
    {id:"zh-text-wu", title:"课文·雾在哪里", ico:"🌫️",
     sub:"二年级下册", name:"雾在哪里", pic:"🌫️",
     words:[{w:"大雾", py:"dà wù"}, {w:"大海", py:"dà hǎi"},
       {w:"城市", py:"chéng shì"}, {w:"街道", py:"jiē dào"},
       {w:"消失", py:"xiāo shī"}],
     retell:["雾是个淘气的孩子。",
       "它把大海藏起来，把城市藏起来，还把街道和房子都藏起来。",
       "太阳出来了，雾慢慢散开，什么都看得见了。"],
     quiz:[
       {q:"谁把城市藏起来了？", answer:"雾",
        choices:["雾", "风", "雨", "雪"]},
       {q:"雾什么时候散开？", answer:"太阳出来的时候",
        choices:["太阳出来的时候", "晚上的时候",
          "下雨的时候", "刮风的时候"]}]},
    {id:"zh-text-huangshan", title:"课文·黄山奇石", ico:"⛰️",
     sub:"二年级上册", name:"黄山奇石", pic:"⛰️",
     words:[{w:"黄山", py:"Huáng shān"}, {w:"奇石", py:"qí shí"},
       {w:"仙桃", py:"xiān táo"}, {w:"猴子", py:"hóu zi"},
       {w:"风景", py:"fēng jǐng"}],
     retell:["黄山风景秀丽，有许多奇形怪状的石头。",
       "有的石头像仙桃，有的像猴子望着云海。",
       "人们给这些石头起了有趣的名字。"],
     quiz:[
       {q:"黄山的石头有什么特点？", answer:"奇形怪状",
        choices:["奇形怪状", "圆圆的", "小小的", "软软的"]},
       {q:"有的石头像什么？", answer:"仙桃",
        choices:["仙桃", "西瓜", "苹果", "香蕉"]}]},
    {id:"zh-text-sun", title:"课文·四个太阳", ico:"☀️",
     sub:"一年级下册", name:"四个太阳", pic:"☀️",
     words:[{w:"太阳", py:"tài yáng"}, {w:"夏天", py:"xià tiān"},
       {w:"冬天", py:"dōng tiān"}, {w:"温暖", py:"wēn nuǎn"},
       {w:"金黄", py:"jīn huáng"}],
     retell:["我画了四个太阳，送给四个季节。",
       "绿绿的太阳送给夏天，红红的太阳送给冬天。",
       "金黄的太阳送给秋天，彩色的太阳送给春天。"],
     quiz:[
       {q:"我画了几个太阳？", answer:"四个",
        choices:["四个", "三个", "五个", "一个"]},
       {q:"红红的太阳送给哪个季节？", answer:"冬天",
        choices:["冬天", "夏天", "春天", "秋天"]}]},
    {id:"zh-text-gongji", title:"课文·小公鸡和小鸭子", ico:"🐓",
     sub:"一年级下册", name:"小公鸡和小鸭子", pic:"🐓",
     words:[{w:"公鸡", py:"gōng jī"}, {w:"鸭子", py:"yā zi"},
       {w:"虫子", py:"chóng zi"}, {w:"河里", py:"hé lǐ"},
       {w:"朋友", py:"péng you"}],
     retell:["小公鸡和小鸭子一起去玩。",
       "小公鸡捉虫子给小鸭子吃，小鸭子在河里游泳。",
       "小公鸡掉进水里，小鸭子把他救了上来。"],
     quiz:[
       {q:"谁捉虫子给小鸭子吃？", answer:"小公鸡",
        choices:["小公鸡", "小鸭子", "小猫", "小狗"]},
       {q:"小公鸡掉进水里，谁救了他？", answer:"小鸭子",
        choices:["小鸭子", "小公鸡", "大象", "小鸟"]}]},
    {id:"zh-text-shu", title:"课文·树和喜鹊", ico:"🌳",
     sub:"一年级下册", name:"树和喜鹊", pic:"🌳",
     words:[{w:"喜鹊", py:"xǐ què"}, {w:"孤单", py:"gū dān"},
       {w:"邻居", py:"lín jū"}, {w:"快乐", py:"kuài lè"},
       {w:"大树", py:"dà shù"}],
     retell:["从前，只有一棵树和一只喜鹊，他们都很孤单。",
       "后来种了好多好多树，喜鹊也有了邻居。",
       "树和喜鹊都有了朋友，每天都很快乐。"],
     quiz:[
       {q:"从前树和喜鹊为什么孤单？", answer:"只有他们自己",
        choices:["只有他们自己", "天太冷了",
          "没有吃的", "下雨了"]},
       {q:"后来他们为什么快乐？", answer:"有了朋友",
        choices:["有了朋友", "有吃的了",
          "天晴了", "长大了"]}]},
    {id:"zh-text-zhaochuntian", title:"课文·找春天", ico:"🌱",
     sub:"二年级下册", name:"找春天", pic:"🌱",
     words:[{w:"春天", py:"chūn tiān"}, {w:"小草", py:"xiǎo cǎo"},
       {w:"野花", py:"yě huā"}, {w:"嫩芽", py:"nèn yá"},
       {w:"溪水", py:"xī shuǐ"}],
     retell:["春天来了，我们去找春天。",
       "小草从土里探出头，野花一朵两朵开了。",
       "小溪叮叮咚咚，春天就在我们身边。"],
     quiz:[
       {q:"小草从哪里探出头？", answer:"土里",
        choices:["土里", "水里", "树上", "天上"]},
       {q:"春天野花怎么样？", answer:"开了",
        choices:["开了", "落了", "睡了", "藏起来了"]}]},
    {id:"zh-text-gao", title:"课文·千人糕", ico:"🍰",
     sub:"二年级下册", name:"千人糕", pic:"🍰",
     words:[{w:"米糕", py:"mǐ gāo"}, {w:"大米", py:"dà mǐ"},
       {w:"农民", py:"nóng mín"}, {w:"劳动", py:"láo dòng"},
       {w:"珍惜", py:"zhēn xī"}],
     retell:["爸爸说，这块米糕叫千人糕。",
       "大米是农民种的，糖是工人做的，要经过很多人的劳动。",
       "一块小小的糕，来得不容易，我们要珍惜。"],
     quiz:[
       {q:"米糕为什么叫千人糕？", answer:"经过很多人的劳动",
        choices:["经过很多人的劳动", "有一千块糕",
          "一千个人吃", "糕很大"]},
       {q:"大米是谁种的？", answer:"农民",
        choices:["农民", "工人", "老师", "医生"]}]},
    {id:"zh-text-daxiaoduoshao", title:"课文·大小多少", ico:"🐂",
     sub:"一年级上册", name:"大小多少", pic:"🐂",
     words:[{w:"大小", py:"dà xiǎo"}, {w:"多少", py:"duō shǎo"}, {w:"黄牛", py:"huáng niú"}, {w:"小猫", py:"xiǎo māo"}, {w:"鸭子", py:"yā zi"}],
     retell:["一个大，一个小，一头黄牛一只猫。",
       "一边多，一边少，一群鸭子一只鸟。",
       "大小多少要分清，数一数就知道。"],
     quiz:[
       {q:"一头黄牛和一只猫，谁大？", answer:"黄牛",
        choices:["黄牛", "小猫", "鸭子", "小鸟"]},
       {q:"一群鸭子和一只鸟，谁多？", answer:"鸭子",
        choices:["鸭子", "小鸟", "黄牛", "小猫"]}]},
    {id:"zh-text-xiaoshubao", title:"小书包", ico:"🎒",
     sub:"一年级上册", name:"小书包", pic:"🎒",
     words:[{w:"书包", py:"shū bāo"}, {w:"铅笔", py:"qiān bǐ"}, {w:"尺子", py:"chǐ zi"}, {w:"作业", py:"zuò yè"}, {w:"课本", py:"kè běn"}],
     retell:["我的小书包，宝贝真不少。",
       "铅笔尺子作业本，样样都放好。",
       "上课静悄悄，下课不乱跑。"],
     quiz:[
       {q:"小书包里有什么？", answer:"铅笔",
        choices:["铅笔", "玩具", "零食", "小狗"]},
       {q:"上课的时候要怎么样？", answer:"静悄悄",
        choices:["静悄悄", "大声喊", "跑来跑去", "睡觉"]}]},
    {id:"zh-text-shengguoqi", title:"升国旗", ico:"🇨🇳",
     sub:"一年级上册", name:"升国旗", pic:"🇨🇳",
     words:[{w:"国旗", py:"guó qí"}, {w:"五星", py:"wǔ xīng"}, {w:"红旗", py:"hóng qí"}, {w:"敬礼", py:"jìng lǐ"}, {w:"祖国", py:"zǔ guó"}],
     retell:["五星红旗是我们的国旗。",
       "升国旗的时候，我们立正敬礼。",
       "望着国旗，心里真自豪。"],
     quiz:[
       {q:"我们的国旗叫什么？", answer:"五星红旗",
        choices:["五星红旗", "小红旗", "彩旗", "队旗"]},
       {q:"升国旗时我们要怎么样？", answer:"立正敬礼",
        choices:["立正敬礼", "跑来跑去", "大声说话", "吃东西"]}]},
    {id:"zh-text-qingwaxieshi", title:"课文·青蛙写诗", ico:"🐸",
     sub:"一年级上册", name:"青蛙写诗", pic:"🐸",
     words:[{w:"青蛙", py:"qīng wā"}, {w:"写诗", py:"xiě shī"}, {w:"雨点", py:"yǔ diǎn"}, {w:"荷叶", py:"hé yè"}, {w:"水泡", py:"shuǐ pào"}],
     retell:["下雨了，青蛙说要写诗。",
       "小蝌蚪当逗号，水泡泡当句号。",
       "一串水珠是省略号，青蛙的诗写成了。"],
     quiz:[
       {q:"青蛙写诗时，谁当逗号？", answer:"小蝌蚪",
        choices:["小蝌蚪", "小鱼", "荷叶", "雨点"]},
       {q:"什么当句号？", answer:"水泡泡",
        choices:["水泡泡", "水珠", "荷叶", "青蛙"]}]},
    {id:"zh-text-woxiang", title:"课文·我多想去看看", ico:"🚄",
     sub:"一年级下册", name:"我多想去看看", pic:"🚄",
     words:[{w:"看看", py:"kàn kan"}, {w:"北京", py:"běi jīng"}, {w:"天安门", py:"tiān ān mén"}, {w:"广场", py:"guǎng chǎng"}, {w:"升旗", py:"shēng qí"}],
     retell:["妈妈告诉我，北京有天安门。",
       "广场上的升旗仪式非常壮观。",
       "我多想去看看，我多想去看看。"],
     quiz:[
       {q:"天安门在哪里？", answer:"北京",
        choices:["北京", "上海", "广州", "西安"]},
       {q:"广场上有什么仪式？", answer:"升旗仪式",
        choices:["升旗仪式", "开学仪式", "毕业仪式", "生日会"]}]},
    {id:"zh-text-yigejie", title:"课文·一个接一个", ico:"🌙",
     sub:"一年级下册", name:"一个接一个", pic:"🌙",
     words:[{w:"月夜", py:"yuè yè"}, {w:"踩影子", py:"cǎi yǐng zi"}, {w:"做梦", py:"zuò mèng"}, {w:"伙伴", py:"huǒ bàn"}, {w:"开心", py:"kāi xīn"}],
     retell:["月夜里踩影子，真好玩。",
       "正玩得开心，妈妈喊我睡觉。",
       "不过睡着了，可以做各种各样的梦。"],
     quiz:[
       {q:"月夜里小朋友在玩什么？", answer:"踩影子",
        choices:["踩影子", "捉迷藏", "跳绳", "踢球"]},
       {q:"睡着了可以做什么？", answer:"做梦",
        choices:["做梦", "踩影子", "上学", "吃饭"]}]},
    {id:"zh-text-zenmedo", title:"课文·怎么都快乐", ico:"🎈",
     sub:"一年级下册", name:"怎么都快乐", pic:"🎈",
     words:[{w:"快乐", py:"kuài lè"}, {w:"独自", py:"dú zì"}, {w:"折船", py:"zhé chuán"}, {w:"跳绳", py:"tiào shéng"}, {w:"讲故事", py:"jiǎng gù shi"}],
     retell:["一个人玩，折船折马真快乐。",
       "两个人玩，跳绳踢球真快乐。",
       "三个人四个人，人越多越快乐。"],
     quiz:[
       {q:"课文里，一个人玩时做什么？", answer:"折船",
        choices:["折船", "跳绳", "踢球", "拔河"]},
       {q:"课文里，人越多越怎么样？", answer:"更快乐",
        choices:["更快乐", "不开心", "很吵", "想睡觉"]}]},
    {id:"zh-text-yese", title:"课文·夜色", ico:"🌌",
     sub:"一年级下册", name:"夜色", pic:"🌌",
     words:[{w:"夜色", py:"yè sè"}, {w:"胆子", py:"dǎn zi"}, {w:"勇敢", py:"yǒng gǎn"}, {w:"窗外", py:"chuāng wài"}, {w:"微笑", py:"wēi xiào"}],
     retell:["我从前胆子很小，天一黑就不敢往外瞧。",
       "爸爸晚上偏要拉我去散步。",
       "原来花草都像白天一样微笑，夜晚也像白天一样可爱。"],
     quiz:[
       {q:"我从前胆子怎么样？", answer:"很小",
        choices:["很小", "很大", "勇敢", "不怕黑"]},
       {q:"爸爸晚上带我做什么？", answer:"散步",
        choices:["散步", "睡觉", "看电视", "写作业"]}]},
    {id:"zh-text-duanwuzong", title:"课文·端午粽", ico:"🍙",
     sub:"一年级下册", name:"端午粽", pic:"🍙",
     words:[{w:"端午", py:"duān wǔ"}, {w:"粽子", py:"zòng zi"}, {w:"糯米", py:"nuò mǐ"}, {w:"红枣", py:"hóng zǎo"}, {w:"粽叶", py:"zòng yè"}],
     retell:["端午节，外婆包粽子。",
       "粽子是用青青的粽叶包的，里面有糯米和红枣。",
       "剥开粽叶，咬一口，又黏又甜。"],
     quiz:[
       {q:"谁包粽子？", answer:"外婆",
        choices:["外婆", "妈妈", "爸爸", "老师"]},
       {q:"粽子里面有什么？", answer:"糯米和红枣",
        choices:["糯米和红枣", "巧克力", "苹果", "面条"]}]},
    {id:"zh-text-caihong", title:"课文·彩虹", ico:"🌈",
     sub:"一年级下册", name:"彩虹", pic:"🌈",
     words:[{w:"彩虹", py:"cǎi hóng"}, {w:"水壶", py:"shuǐ hú"}, {w:"浇花", py:"jiāo huā"}, {w:"裙子", py:"qún zi"}, {w:"镜子", py:"jìng zi"}],
     retell:["雨停了，天上有一座美丽的桥。",
       "我想拿着水壶去浇花，让花儿更美。",
       "我想把彩虹做成裙子，送给妈妈。"],
     quiz:[
       {q:"雨停了天上有什么？", answer:"彩虹",
        choices:["彩虹", "太阳", "月亮", "星星"]},
       {q:"我想把彩虹做成什么送给妈妈？", answer:"裙子",
        choices:["裙子", "帽子", "鞋子", "书包"]}]},
    {id:"zh-text-wenju", title:"课文·文具的家", ico:"✏️",
     sub:"一年级下册", name:"文具的家", pic:"✏️",
     words:[{w:"文具", py:"wén jù"}, {w:"铅笔盒", py:"qiān bǐ hé"}, {w:"书包", py:"shū bāo"}, {w:"橡皮", py:"xiàng pí"}, {w:"回家", py:"huí jiā"}],
     retell:["贝贝的铅笔总是丢。",
       "妈妈说，铅笔盒是文具的家。",
       "贝贝每天把文具放回家，再也不丢了。"],
     quiz:[
       {q:"文具的家是什么？", answer:"铅笔盒",
        choices:["铅笔盒", "书包", "抽屉", "口袋"]},
       {q:"贝贝后来还丢文具吗？", answer:"不丢了",
        choices:["不丢了", "天天丢", "丢得更多", "不知道"]}]},
    {id:"zh-text-yifenzhong", title:"课文·一分钟", ico:"⏰",
     sub:"一年级下册", name:"一分钟", pic:"⏰",
     words:[{w:"分钟", py:"fēn zhōng"}, {w:"闹钟", py:"nào zhōng"}, {w:"迟到", py:"chí dào"}, {w:"红灯", py:"hóng dēng"}, {w:"后悔", py:"hòu huǐ"}],
     retell:["元元多睡了一分钟，起床晚了。",
       "路上遇到红灯，又等了好久。",
       "他迟到了，心里很后悔：一分钟也很重要。"],
     quiz:[
       {q:"元元为什么迟到？", answer:"多睡了一分钟",
        choices:["多睡了一分钟", "生病了", "下雨了", "迷路了"]},
       {q:"元元迟到后明白了什么？", answer:"一分钟也很重要",
        choices:["一分钟也很重要", "多睡一会儿没关系",
          "红灯不用等", "迟到不要紧"]}]},
    {id:"zh-text-xiaohouzi", title:"课文·小猴子下山", ico:"🐒",
     sub:"一年级下册", name:"小猴子下山", pic:"🐒",
     words:[{w:"猴子", py:"hóu zi"}, {w:"玉米", py:"yù mǐ"}, {w:"桃子", py:"táo zi"}, {w:"西瓜", py:"xī guā"}, {w:"兔子", py:"tù zi"}],
     retell:["小猴子下山，看见玉米就掰玉米。",
       "看见桃子扔了玉米，看见西瓜扔了桃子。",
       "最后追兔子，什么也没有了。"],
     quiz:[
       {q:"小猴子最后得到了什么？", answer:"什么也没有",
        choices:["什么也没有", "玉米", "桃子", "西瓜"]},
       {q:"小猴子为什么什么也没得到？", answer:"见一个扔一个",
        choices:["见一个扔一个", "跑得慢", "肚子饿", "下雨了"]}]},
    {id:"zh-text-mianhua", title:"课文·棉花姑娘", ico:"☁️",
     sub:"一年级下册", name:"棉花姑娘", pic:"☁️",
     words:[{w:"棉花", py:"mián hua"}, {w:"姑娘", py:"gū niang"}, {w:"燕子", py:"yàn zi"}, {w:"啄木鸟", py:"zhuó mù niǎo"}, {w:"七星瓢虫", py:"qī xīng piáo chóng"}],
     retell:["棉花姑娘生病了，叶子上有蚜虫。",
       "燕子、啄木鸟都帮不了忙。",
       "七星瓢虫吃掉了蚜虫，棉花姑娘笑了。"],
     quiz:[
       {q:"谁治好了棉花姑娘的病？", answer:"七星瓢虫",
        choices:["七星瓢虫", "燕子", "啄木鸟", "青蛙"]},
       {q:"棉花姑娘叶子上有什么？", answer:"蚜虫",
        choices:["蚜虫", "蝴蝶", "蜜蜂", "蚂蚁"]}]},
    {id:"zh-text-gudong", title:"课文·咕咚", ico:"🐰",
     sub:"一年级下册", name:"咕咚", pic:"🐰",
     words:[{w:"木瓜", py:"mù guā"}, {w:"湖里", py:"hú lǐ"}, {w:"兔子", py:"tù zi"}, {w:"野牛", py:"yě niú"}, {w:"大象", py:"dà xiàng"}],
     retell:["木瓜掉进湖里，咕咚一声。",
       "小兔子吓得跑，大家跟着跑。",
       "野牛问清了才知道，咕咚只是木瓜掉水的声音。"],
     quiz:[
       {q:"咕咚是什么声音？", answer:"木瓜掉进湖里的声音",
        choices:["木瓜掉进湖里的声音", "怪兽的叫声", "打雷声", "敲门声"]},
       {q:"遇到事情应该怎么样？", answer:"问清楚再说",
        choices:["问清楚再说", "跟着跑", "大声喊", "躲起来"]}]},
    {id:"zh-text-xiaobihu", title:"课文·小壁虎借尾巴", ico:"🦎",
     sub:"一年级下册", name:"小壁虎借尾巴", pic:"🦎",
     words:[{w:"壁虎", py:"bì hǔ"}, {w:"尾巴", py:"wěi ba"}, {w:"小鱼", py:"xiǎo yú"}, {w:"老牛", py:"lǎo niú"}, {w:"燕子", py:"yàn zi"}],
     retell:["小壁虎的尾巴断了，想借一条尾巴。",
       "小鱼、老牛、燕子的尾巴都有用，不能借。",
       "回家一看，自己长出了一条新尾巴。"],
     quiz:[
       {q:"小壁虎向谁借尾巴？", answer:"小鱼老牛燕子",
        choices:["小鱼老牛燕子", "小狗", "小猫", "青蛙"]},
       {q:"最后小壁虎的尾巴怎么样了？", answer:"自己长出来了",
        choices:["自己长出来了", "借到了", "没有了", "变短了"]}]},
    {id:"zh-text-zhiwu", title:"课文·植物妈妈有办法", ico:"🌱",
     sub:"二年级上册", name:"植物妈妈有办法", pic:"🌱",
     words:[{w:"植物", py:"zhí wù"}, {w:"蒲公英", py:"pú gōng yīng"}, {w:"苍耳", py:"cāng ěr"}, {w:"豌豆", py:"wān dòu"}, {w:"旅行", py:"lǚ xíng"}],
     retell:["蒲公英妈妈准备了降落伞，风一吹孩子就出发。",
       "苍耳妈妈让孩子挂在动物身上去旅行。",
       "豌豆妈妈晒太阳，豆荚炸开孩子蹦出去。"],
     quiz:[
       {q:"蒲公英靠什么旅行？", answer:"风",
        choices:["风", "水", "动物", "太阳"]},
       {q:"苍耳靠什么旅行？", answer:"挂在动物身上",
        choices:["挂在动物身上", "风吹", "水流", "自己走"]}]},
    {id:"zh-text-lingling", title:"课文·玲玲的画", ico:"🎨",
     sub:"二年级上册", name:"玲玲的画", pic:"🎨",
     words:[{w:"玲玲", py:"líng ling"}, {w:"画画", py:"huà huà"}, {w:"弄脏", py:"nòng zāng"}, {w:"小狗", py:"xiǎo gǒu"}, {w:"满意", py:"mǎn yì"}],
     retell:["玲玲画了一幅画，准备参加评奖。",
       "不小心，画被弄脏了，她哭了起来。",
       "爸爸让她在脏的地方画一只小狗，画更好看了。"],
     quiz:[
       {q:"玲玲的画怎么了？", answer:"被弄脏了",
        choices:["被弄脏了", "丢了", "被撕了", "画完了"]},
       {q:"爸爸让玲玲在脏的地方画什么？", answer:"小狗",
        choices:["小狗", "小猫", "花", "太阳"]}]},
    {id:"zh-text-yifengxin", title:"课文·一封信", ico:"✉️",
     sub:"二年级上册", name:"一封信", pic:"✉️",
     words:[{w:"一封信", py:"yī fēng xìn"}, {w:"爸爸", py:"bà ba"}, {w:"台灯", py:"tái dēng"}, {w:"太阳", py:"tài yáng"}, {w:"快乐", py:"kuài lè"}],
     retell:["露西给爸爸写信，一开始写了很多不开心的事。",
       "妈妈让她想想开心的事。",
       "露西重新写，信里满是快乐。"],
     quiz:[
       {q:"露西给谁写信？", answer:"爸爸",
        choices:["爸爸", "妈妈", "老师", "朋友"]},
       {q:"第二封信里写了什么？", answer:"开心的事",
        choices:["开心的事", "不开心的事", "作业", "天气"]}]},
    {id:"zh-text-mamashuile", title:"课文·妈妈睡了", ico:"🌙",
     sub:"二年级上册", name:"妈妈睡了", pic:"🌙",
     words:[{w:"妈妈", py:"mā ma"}, {w:"睡了", py:"shuì le"}, {w:"眼睛", py:"yǎn jing"}, {w:"头发", py:"tóu fa"}, {w:"呼吸", py:"hū xī"}],
     retell:["妈妈哄我午睡，自己先睡着了。",
       "睡梦中的妈妈真美丽，眼睛闭着，头发散着。",
       "妈妈累了，我要轻轻的，不吵醒她。"],
     quiz:[
       {q:"谁先睡着了？", answer:"妈妈",
        choices:["妈妈", "我", "爸爸", "小狗"]},
       {q:"妈妈为什么睡着了？", answer:"累了",
        choices:["累了", "生病了", "无聊", "天黑了"]}]},
    {id:"zh-text-riyuetan", title:"课文·日月潭", ico:"🏞️",
     sub:"二年级上册", name:"日月潭", pic:"🏞️",
     words:[{w:"日月潭", py:"rì yuè tán"}, {w:"台湾", py:"tái wān"}, {w:"湖水", py:"hú shuǐ"}, {w:"小岛", py:"xiǎo dǎo"}, {w:"风光", py:"fēng guāng"}],
     retell:["日月潭在台湾省，是个美丽的湖。",
       "湖中间有个小岛，把湖分成两半。",
       "北边像太阳叫日潭，南边像月亮叫月潭。"],
     quiz:[
       {q:"日月潭在哪里？", answer:"台湾省",
        choices:["台湾省", "上海", "北京", "杭州"]},
       {q:"湖中间有什么？", answer:"小岛",
        choices:["小岛", "大桥", "房子", "大船"]}]},
    {id:"zh-text-putaogou", title:"课文·葡萄沟", ico:"🍇",
     sub:"二年级上册", name:"葡萄沟", pic:"🍇",
     words:[{w:"葡萄", py:"pú tao"}, {w:"新疆", py:"xīn jiāng"}, {w:"梯田", py:"tī tián"}, {w:"葡萄干", py:"pú tao gān"}, {w:"老乡", py:"lǎo xiāng"}],
     retell:["葡萄沟在新疆，盛产葡萄。",
       "山坡上搭着架子，葡萄像凉棚。",
       "老乡热情好客，葡萄干又香又甜。"],
     quiz:[
       {q:"葡萄沟在哪里？", answer:"新疆",
        choices:["新疆", "台湾", "上海", "四川"]},
       {q:"葡萄沟盛产什么？", answer:"葡萄",
        choices:["葡萄", "苹果", "西瓜", "香蕉"]}]},
    {id:"zh-text-hulu", title:"课文·我要的是葫芦", ico:"🎃",
     sub:"二年级上册", name:"我要的是葫芦", pic:"🎃",
     words:[{w:"葫芦", py:"hú lu"}, {w:"叶子", py:"yè zi"}, {w:"蚜虫", py:"yá chóng"}, {w:"邻居", py:"lín jū"}, {w:"枯萎", py:"kū wěi"}],
     retell:["一个人种了一棵葫芦，长得很好。",
       "叶子上生了蚜虫，他却不管。",
       "最后叶子枯了，小葫芦也落了。"],
     quiz:[
       {q:"葫芦叶子上生了什么？", answer:"蚜虫",
        choices:["蚜虫", "蝴蝶", "蜜蜂", "小鸟"]},
       {q:"最后小葫芦怎么样了？", answer:"落了",
        choices:["落了", "长大了", "变红了", "被摘了"]}]},
    {id:"zh-text-poshuijie", title:"课文·难忘的泼水节", ico:"💦",
     sub:"二年级上册", name:"难忘的泼水节", pic:"💦",
     words:[{w:"泼水节", py:"pō shuǐ jié"}, {w:"傣族", py:"dǎi zú"}, {w:"幸福", py:"xìng fú"}, {w:"祝福", py:"zhù fú"}, {w:"难忘", py:"nán wàng"}],
     retell:["泼水节是傣族人民的节日。",
       "人们互相泼水，表示祝福。",
       "周总理和傣族人民一起过泼水节，真难忘。"],
     quiz:[
       {q:"泼水节是哪个民族的节日？", answer:"傣族",
        choices:["傣族", "汉族", "蒙古族", "藏族"]},
       {q:"泼水表示什么？", answer:"祝福",
        choices:["祝福", "生气", "洗澡", "下雨"]}]},
    {id:"zh-text-hujiahuwei", title:"课文·狐假虎威", ico:"🦊",
     sub:"二年级上册", name:"狐假虎威", pic:"🦊",
     words:[{w:"狐狸", py:"hú li"}, {w:"老虎", py:"lǎo hǔ"}, {w:"威风", py:"wēi fēng"}, {w:"害怕", py:"hài pà"}, {w:"借", py:"jiè"}],
     retell:["老虎抓住了狐狸，狐狸说自己是天帝派来的。",
       "老虎半信半疑，跟着狐狸走。",
       "百兽看见老虎都跑了，老虎还以为怕的是狐狸。"],
     quiz:[
       {q:"百兽其实怕的是谁？", answer:"老虎",
        choices:["老虎", "狐狸", "天帝", "狮子"]},
       {q:"狐狸借了谁的威风？", answer:"老虎",
        choices:["老虎", "狮子", "大象", "天帝"]}]},
    {id:"zh-text-zhichuan", title:"课文·纸船和风筝", ico:"⛵",
     sub:"二年级上册", name:"纸船和风筝", pic:"⛵",
     words:[{w:"纸船", py:"zhǐ chuán"}, {w:"风筝", py:"fēng zheng"}, {w:"松鼠", py:"sōng shǔ"}, {w:"小熊", py:"xiǎo xióng"}, {w:"朋友", py:"péng you"}],
     retell:["松鼠住在山顶，小熊住在山脚。",
       "松鼠放纸船，小熊放风筝，他们成了朋友。",
       "吵架后又和好，友谊更深了。"],
     quiz:[
       {q:"松鼠和小熊怎么交朋友？", answer:"纸船和风筝",
        choices:["纸船和风筝", "打电话", "写信", "见面"]},
       {q:"吵架后他们怎么样了？", answer:"和好了",
        choices:["和好了", "不理了", "搬家了", "生气了"]}]},
    {id:"zh-text-fengwawa", title:"课文·风娃娃", ico:"💨",
     sub:"二年级上册", name:"风娃娃", pic:"💨",
     words:[{w:"风娃娃", py:"fēng wá wa"}, {w:"风车", py:"fēng chē"}, {w:"秧苗", py:"yāng miáo"}, {w:"帮忙", py:"bāng máng"}, {w:"责怪", py:"zé guài"}],
     retell:["风娃娃来到田野，吹动风车抽水。",
       "他又吹大船，船跑得飞快。",
       "可是他吹跑了风筝、吹倒了小树，人们责怪他。"],
     quiz:[
       {q:"风娃娃帮了什么忙？", answer:"吹风车抽水",
        choices:["吹风车抽水", "下雨", "种田", "做饭"]},
       {q:"人们为什么责怪风娃娃？", answer:"做好事要用对力气",
        choices:["做好事要用对力气", "他太懒", "他不帮忙", "他跑了"]}]},
    {id:"zh-text-xianhuaxiaolu", title:"课文·开满鲜花的小路", ico:"🌸",
     sub:"二年级下册", name:"开满鲜花的小路", pic:"🌸",
     words:[{w:"鲜花", py:"xiān huā"}, {w:"小路", py:"xiǎo lù"}, {w:"邮递员", py:"yóu dì yuán"}, {w:"包裹", py:"bāo guǒ"}, {w:"花籽", py:"huā zǐ"}],
     retell:["鼹鼠收到一个包裹，里面是花籽。",
       "他走过小路，花籽漏了一路。",
       "春天到了，小路开满了鲜花，真美。"],
     quiz:[
       {q:"包裹里是什么？", answer:"花籽",
        choices:["花籽", "糖果", "玩具", "书"]},
       {q:"小路为什么开满鲜花？", answer:"花籽漏了一路",
        choices:["花籽漏了一路", "有人种花", "下雨了", "风吹的"]}]},
    {id:"zh-text-zhishu", title:"课文·邓小平爷爷植树", ico:"🌳",
     sub:"二年级下册", name:"邓小平爷爷植树", pic:"🌳",
     words:[{w:"植树", py:"zhí shù"}, {w:"爷爷", py:"yé ye"}, {w:"柏树", py:"bǎi shù"}, {w:"仔细", py:"zǐ xì"}, {w:"风景", py:"fēng jǐng"}],
     retell:["邓小平爷爷来到天坛公园植树。",
       "他仔细地把柏树苗栽进坑里。",
       "小树栽好了，成了公园里美丽的风景。"],
     quiz:[
       {q:"邓爷爷种了什么树？", answer:"柏树",
        choices:["柏树", "松树", "柳树", "桃树"]},
       {q:"邓爷爷植树时怎么样？", answer:"很仔细",
        choices:["很仔细", "很随便", "很快", "很累"]}]},
    {id:"zh-text-leifeng", title:"课文·雷锋叔叔你在哪里", ico:"❤️",
     sub:"二年级下册", name:"雷锋叔叔你在哪里", pic:"❤️",
     words:[{w:"雷锋", py:"léi fēng"}, {w:"叔叔", py:"shū shu"}, {w:"小溪", py:"xiǎo xī"}, {w:"小路", py:"xiǎo lù"}, {w:"足迹", py:"zú jì"}],
     retell:["沿着长长的小溪，寻找雷锋的足迹。",
       "他抱过迷路的孩子，背过年迈的大娘。",
       "哪里需要献出爱心，雷锋叔叔就出现在哪里。"],
     quiz:[
       {q:"雷锋叔叔帮助过谁？", answer:"迷路的孩子",
        choices:["迷路的孩子", "小狗", "小鸟", "大树"]},
       {q:"我们要向雷锋叔叔学习什么？", answer:"献出爱心",
        choices:["献出爱心", "跑步", "唱歌", "画画"]}]},
    {id:"zh-text-yipima", title:"课文·一匹出色的马", ico:"🐴",
     sub:"二年级下册", name:"一匹出色的马", pic:"🐴",
     words:[{w:"出色", py:"chū sè"}, {w:"妹妹", py:"mèi mei"}, {w:"柳条", py:"liǔ tiáo"}, {w:"波纹", py:"bō wén"}, {w:"郊外", py:"jiāo wài"}],
     retell:["一家人去郊外散步，妹妹累了要抱。",
       "爸爸拾起一根柳条当马。",
       "妹妹骑着柳条马，飞快地跑回家。"],
     quiz:[
       {q:"一匹出色的马是什么？", answer:"柳条",
        choices:["柳条", "真马", "木马", "玩具马"]},
       {q:"妹妹为什么要抱？", answer:"累了",
        choices:["累了", "困了", "饿了", "害怕"]}]},
    {id:"zh-text-caisede", title:"课文·彩色的梦", ico:"🌈",
     sub:"二年级下册", name:"彩色的梦", pic:"🌈",
     words:[{w:"彩色", py:"cǎi sè"}, {w:"铅笔", py:"qiān bǐ"}, {w:"草坪", py:"cǎo píng"}, {w:"野花", py:"yě huā"}, {w:"蓝天", py:"lán tiān"}],
     retell:["我有一大把彩色的梦。",
       "脚尖滑过的地方，大块的草坪绿了。",
       "大朵的野花红了，大片的天空蓝了。"],
     quiz:[
       {q:"彩色的梦是什么？", answer:"彩色铅笔",
        choices:["彩色铅笔", "彩虹", "气球", "糖果"]},
       {q:"脚尖滑过，草坪变成什么颜色？", answer:"绿色",
        choices:["绿色", "红色", "蓝色", "黄色"]}]},
    {id:"zh-text-shatan", title:"课文·沙滩上的童话", ico:"🏖️",
     sub:"二年级下册", name:"沙滩上的童话", pic:"🏖️",
     words:[{w:"沙滩", py:"shā tān"}, {w:"童话", py:"tóng huà"}, {w:"城堡", py:"chéng bǎo"}, {w:"魔王", py:"mó wáng"}, {w:"公主", py:"gōng zhǔ"}],
     retell:["我们在沙滩上垒城堡，编童话。",
       "城堡里住着公主，被魔王抢走了。",
       "我们挖地道救公主，快乐极了。"],
     quiz:[
       {q:"我们在沙滩上做什么？", answer:"垒城堡编童话",
        choices:["垒城堡编童话", "游泳", "钓鱼", "睡觉"]},
       {q:"谁被魔王抢走了？", answer:"公主",
        choices:["公主", "王子", "国王", "小猫"]}]},
    {id:"zh-text-xiaochongzi", title:"课文·我是一只小虫子", ico:"🐛",
     sub:"二年级下册", name:"我是一只小虫子", pic:"🐛",
     words:[{w:"虫子", py:"chóng zi"}, {w:"屁股", py:"pì gu"}, {w:"摇篮", py:"yáo lán"}, {w:"伙伴", py:"huǒ bàn"}, {w:"快乐", py:"kuài lè"}],
     retell:["当一只小虫子，一点儿都不好。",
       "屁股被苍耳刺痛，早上被鸟儿吃掉。",
       "不过也有快乐的时候，和伙伴在草叶上玩。"],
     quiz:[
       {q:"当小虫子有什么不好？", answer:"会被鸟儿吃掉",
        choices:["会被鸟儿吃掉", "太累", "太饿", "太冷"]},
       {q:"小虫子快乐的时候做什么？", answer:"和伙伴玩",
        choices:["和伙伴玩", "睡觉", "吃东西", "躲起来"]}]},
    {id:"zh-text-wangyang", title:"课文·亡羊补牢", ico:"🐑",
     sub:"二年级下册", name:"亡羊补牢", pic:"🐑",
     words:[{w:"羊圈", py:"yáng juàn"}, {w:"窟窿", py:"kū long"}, {w:"邻居", py:"lín jū"}, {w:"后悔", py:"hòu huǐ"}, {w:"补牢", py:"bǔ láo"}],
     retell:["羊圈破了个窟窿，狼叼走了一只羊。",
       "邻居劝他补好，他不听。",
       "第二天又丢一只，他赶紧补好，再也没丢过。"],
     quiz:[
       {q:"羊为什么丢了？", answer:"羊圈有窟窿",
        choices:["羊圈有窟窿", "羊跑了", "门没关", "下雨了"]},
       {q:"这个故事告诉我们什么？", answer:"错了及时改正",
        choices:["错了及时改正", "不要养羊", "狼很坏", "邻居不好"]}]},
    {id:"zh-text-yamiaozhuzhang", title:"课文·揠苗助长", ico:"🌱",
     sub:"二年级下册", name:"揠苗助长", pic:"🌱",
     words:[{w:"禾苗", py:"hé miáo"}, {w:"农夫", py:"nóng fū"}, {w:"焦急", py:"jiāo jí"}, {w:"枯死", py:"kū sǐ"}, {w:"力气", py:"lì qi"}],
     retell:["农夫巴望禾苗长得快些，天天去看。",
       "他把禾苗一棵一棵往高里拔。",
       "第二天禾苗全都枯死了。"],
     quiz:[
       {q:"农夫做了什么？", answer:"把禾苗拔高",
        choices:["把禾苗拔高", "浇水", "施肥", "除草"]},
       {q:"禾苗最后怎么样了？", answer:"枯死了",
        choices:["枯死了", "长高了", "结果了", "开花了"]}]},
    {id:"zh-text-xiaoma", title:"课文·小马过河", ico:"🐴",
     sub:"二年级下册", name:"小马过河", pic:"🐴",
     words:[{w:"小马", py:"xiǎo mǎ"}, {w:"河水", py:"hé shuǐ"}, {w:"老牛", py:"lǎo niú"}, {w:"松鼠", py:"sōng shǔ"}, {w:"试一试", py:"shì yī shì"}],
     retell:["小马要过河，老牛说水很浅。",
       "松鼠说水很深，会淹死。",
       "小马自己试一试，水不深也不浅，正好过河。"],
     quiz:[
       {q:"老牛说河水怎么样？", answer:"很浅",
        choices:["很浅", "很深", "很急", "很冷"]},
       {q:"这个故事告诉我们什么？", answer:"自己试一试",
        choices:["自己试一试", "听别人的", "不要过河", "跑得快"]}]},
    {id:"zh-text-leiyu", title:"课文·雷雨", ico:"⛈️",
     sub:"二年级下册", name:"雷雨", pic:"⛈️",
     words:[{w:"雷雨", py:"léi yǔ"}, {w:"乌云", py:"wū yún"}, {w:"闪电", py:"shǎn diàn"}, {w:"蜘蛛", py:"zhī zhū"}, {w:"彩虹", py:"cǎi hóng"}],
     retell:["满天的乌云，黑沉沉地压下来。",
       "闪电亮了，雷声响了，雨下起来了。",
       "雨停了，太阳出来了，彩虹挂在天空。"],
     quiz:[
       {q:"雷雨前天空怎么样？", answer:"乌云密布",
        choices:["乌云密布", "晴空万里", "星星很多", "月亮很圆"]},
       {q:"雨停后天上有什么？", answer:"彩虹",
        choices:["彩虹", "乌云", "闪电", "雪花"]}]},
    {id:"zh-text-taikong", title:"课文·太空生活趣事多", ico:"🚀",
     sub:"二年级下册", name:"太空生活趣事多", pic:"🚀",
     words:[{w:"太空", py:"tài kōng"}, {w:"宇宙飞船", py:"yǔ zhòu fēi chuán"}, {w:"睡觉", py:"shuì jiào"}, {w:"喝水", py:"hē shuǐ"}, {w:"走路", py:"zǒu lù"}],
     retell:["在太空睡觉，要钻进睡袋里。",
       "喝水要用吸管，不然水会飘走。",
       "走路要穿带钩子的鞋子，不然会飘起来。"],
     quiz:[
       {q:"在太空怎么睡觉？", answer:"钻进睡袋",
        choices:["钻进睡袋", "躺床上", "站着睡", "坐着睡"]},
       {q:"在太空喝水为什么要用吸管？", answer:"水会飘走",
        choices:["水会飘走", "水太热", "杯子太小", "没有水"]}]},
    {id:"zh-text-daxiang", title:"课文·大象的耳朵", ico:"🐘",
     sub:"二年级下册", name:"大象的耳朵", pic:"🐘",
     words:[{w:"大象", py:"dà xiàng"}, {w:"耳朵", py:"ěr duo"}, {w:"耷拉", py:"dā la"}, {w:"扇子", py:"shàn zi"}, {w:"虫子", py:"chóng zi"}],
     retell:["大象的耳朵是耷拉着的。",
       "小兔子、小羊都说他的耳朵有毛病。",
       "大象把耳朵撑起来，虫子飞进耳朵里，他才知道耷拉着有好处。"],
     quiz:[
       {q:"大象的耳朵是什么样的？", answer:"耷拉着",
        choices:["耷拉着", "竖着", "圆圆的", "小小的"]},
       {q:"耳朵耷拉着有什么好处？", answer:"挡住虫子",
        choices:["挡住虫子", "好看", "听得清", "扇风"]}]},
    {id:"zh-text-zhizhukaidian", title:"课文·蜘蛛开店", ico:"🕷️",
     sub:"二年级下册", name:"蜘蛛开店", pic:"🕷️",
     words:[{w:"蜘蛛", py:"zhī zhū"}, {w:"开店", py:"kāi diàn"}, {w:"口罩", py:"kǒu zhào"}, {w:"围巾", py:"wéi jīn"}, {w:"袜子", py:"wà zi"}],
     retell:["蜘蛛开了一家编织店，卖口罩。",
       "来了河马，嘴巴大，织了一天。",
       "改卖围巾来了长颈鹿，改卖袜子来了蜈蚣。"],
     quiz:[
       {q:"蜘蛛开店卖什么？", answer:"编织品",
        choices:["编织品", "水果", "玩具", "书"]},
       {q:"谁来买袜子？", answer:"蜈蚣",
        choices:["蜈蚣", "河马", "长颈鹿", "小兔"]}]},
    {id:"zh-text-qingwamaiditang", title:"课文·青蛙卖泥塘", ico:"🐸",
     sub:"二年级下册", name:"青蛙卖泥塘", pic:"🐸",
     words:[{w:"青蛙", py:"qīng wā"}, {w:"泥塘", py:"ní táng"}, {w:"吆喝", py:"yāo he"}, {w:"花草", py:"huā cǎo"}, {w:"道路", py:"dào lù"}],
     retell:["青蛙想卖掉烂泥塘，搬到城里去。",
       "老牛说泥塘边没有草，野鸭说水太少。",
       "青蛙种花修路，泥塘变美了，他不想卖了。"],
     quiz:[
       {q:"青蛙为什么想卖泥塘？", answer:"想搬到城里",
        choices:["想搬到城里", "泥塘太小", "没有朋友", "太吵了"]},
       {q:"最后青蛙还卖泥塘吗？", answer:"不卖了",
        choices:["不卖了", "卖了", "送人了", "不知道"]}]},
    {id:"zh-text-yisherijiu", title:"课文·羿射九日", ico:"🏹",
     sub:"二年级下册", name:"羿射九日", pic:"🏹",
     words:[{w:"羿", py:"yì"}, {w:"太阳", py:"tài yáng"}, {w:"弓箭", py:"gōng jiàn"}, {w:"神箭手", py:"shén jiàn shǒu"}, {w:"大地", py:"dà dì"}],
     retell:["天上有十个太阳，大地被烤得焦焦的。",
       "羿是神箭手，他射下了九个太阳。",
       "留下一个太阳，大地恢复了生机。"],
     quiz:[
       {q:"天上原来有几个太阳？", answer:"十个",
        choices:["十个", "一个", "九个", "两个"]},
       {q:"羿射下了几个太阳？", answer:"九个",
        choices:["九个", "十个", "一个", "八个"]}]}
  ];
  buildTextItems = function buildTextItems(lesson, diff){
    var items = [];
    /* error-prone traps take some word slots: Easy/Default 1,
       Hard 2, layered by the lesson's grade */
    var trapCount = diff === "hard" ? 2 : 1;
    var wordCount = Math.max(2, lesson.words.length - trapCount
      - (diff === "easy" ? 0 : 0));
    lesson.words.slice(0, wordCount).forEach(function(word, i){
      var others = shuffle(lesson.words.filter(function(x){
        return x.w !== word.w && x.py !== word.py;
      })).slice(0, 3);
      if(diff === "hard" || (diff === "default" && i % 2 === 1)){
        items.push({kind:"choice",
          text:"“" + word.w + "”的拼音是哪个？",
          pic:diff === "hard" ? "" : lesson.pic,
          answer:word.py,
          choices:shuffle([word.py].concat(
            others.map(function(x){ return x.py; }))),
          speak:word.w + "的拼音是哪个？点一个，或者说出来！",
          hint:"慢慢拼一拼每个字的拼音",
          explain:["“" + word.w + "”读 " + word.py]});
      }else{
        var aliases = {};
        lesson.words.forEach(function(x){ aliases[x.w] = [x.w]; });
        items.push({kind:"choice",
          text:word.py + " 是哪个词？",
          bigText:word.py, pic:lesson.pic,
          answer:word.w,
          choices:shuffle([word.w].concat(
            others.map(function(x){ return x.w; }))),
          voiceAliases:aliases,
          speak:word.py + "，是哪个词？点一个，或者说出来！",
          hint:"先拼拼音，再想想课文里的词",
          explain:[word.py + " 是“" + word.w + "”"]});
      }
    });
    lesson.quiz.forEach(function(q){
      var aliases = {};
      var qChoices = q.choices.slice();
      if(q.q.indexOf("生字词") > -1){
        /* “哪个词是这一课的生字词” must have exactly one lesson
           word among the choices — a second one （星星/园子 in two
           lessons) made two answers correct */
        var lessonWords = lesson.words.map(function(x){ return x.w; });
        qChoices = qChoices.filter(function(c){
          return c === q.answer || lessonWords.indexOf(c) < 0;
        });
        ["太阳", "学校", "朋友", "老师", "雪花"].forEach(function(c){
          if(qChoices.length < 4 && qChoices.indexOf(c) < 0
              && lessonWords.indexOf(c) < 0) qChoices.push(c);
        });
      }
      qChoices.forEach(function(c){ aliases[c] = [c]; });
      items.push({kind:"choice",
        text:q.q, pic:lesson.pic, answer:q.answer,
        choices:shuffle(qChoices),
        voiceAliases:aliases,
        speak:q.q + "点一个，或者说出来！",
        hint:"想一想课文《" + lesson.name + "》讲了什么",
        explain:["答案是“" + q.answer + "”",
          "课文讲的是：" + lesson.retell.join("")]});
    });
    items = items.concat(
      buildZhTrapItems(zhGradeOf(lesson), diff, trapCount));
    var retellCount = diff === "easy" ? 2 : lesson.retell.length;
    lesson.retell.slice(0, retellCount).forEach(function(sentence){
      items.push({kind:"read",
        pic:lesson.pic, bigText:sentence,
        subText:"《" + lesson.name + "》复述",
        text:"跟Sunny读，再自己读一遍！",
        speak:"跟我读：" + sentence + "现在你读一遍！",
        helpSpeak:"再听一遍：" + sentence + "你来读一遍！",
        checkText:function(transcript){
          var t = stripPunct(transcript);
          var sent = stripPunct(sentence), hit = 0;
          for(var i = 0; i < sent.length; i++)
            if(t.indexOf(sent.charAt(i)) > -1) hit++;
          return hit >= Math.ceil(sent.length * 0.5);
        },
        praiseText:"读得真好！"});
    });
    return items.slice(0, 10);
  };

  textTeachSlides = function textTeachSlides(lesson){
    return [
      teachSlide(lesson.pic, "课文《" + lesson.name + "》",
        "这篇课文讲的是：" + lesson.retell.join(""),
        "我们来学课文《" + lesson.name + "》。" + lesson.retell.join("")),
      teachSlide("🔤", "生字词",
        "先认一认这些词：" + lesson.words.map(function(w){
          return w.w + "（" + w.py + "）";
        }).join("、") + "。",
        "生字词有：" + lesson.words.map(function(w){
          return w.w;
        }).join("、") + "。"),
      teachSlide("💬", "读一读，说一说",
        "听Sunny读复述的句子，再大声跟读。读完还要回答小问题哦！"),
      teachSlide("⭐", "轮到你啦",
        "点一个答案，或者大声读出来！")];
  };


  var TALK_LESSONS = [
    {id:"zh-talk-animals", title:"看图说话·小动物", ico:"🐰",
     sub:"谁在哪里做什么", scenes:[
      {pic:"🐰🌻☀️", model:"小兔子在花园里闻花香。"},
      {pic:"🐱🧶🏠", model:"小猫在家里玩毛线球。"},
      {pic:"🐶⚽🌳", model:"小狗在树下追皮球。"},
      {pic:"🐦🌳🎵", model:"小鸟在树上唱歌。"},
      {pic:"🐟💧🌿", model:"小鱼在水里游泳。"},
      {pic:"🦋🌸☀️", model:"蝴蝶在花丛中飞舞。"},
      {pic:"🐼🎋😋", model:"熊猫在吃竹子。"},
      {pic:"🐘💦🌈", model:"大象在喷水玩。"}]},
    {id:"zh-talk-life", title:"看图说话·生活", ico:"🏫",
     sub:"把看到的说成一句话", scenes:[
      {pic:"🏫🎒🧒", model:"小朋友背着书包去上学。"},
      {pic:"🍎🧺👧", model:"小女孩提着篮子摘苹果。"},
      {pic:"🚲🌳☀️", model:"小男孩在公园里骑自行车。"},
      {pic:"📖🛋️👦", model:"小男孩坐在沙发上看书。"},
      {pic:"🎨🖌️👧", model:"小女孩在画一幅画。"},
      {pic:"⚽🏃🧒", model:"小朋友们在操场上踢足球。"},
      {pic:"🍰🎂🎉", model:"大家一起过生日吃蛋糕。"},
      {pic:"🌧️☂️🧒", model:"小朋友撑着伞在雨中走。"}]},
    {id:"zh-talk-xuexiao", title:"口语交际·我爱上学", ico:"🏫",
     sub:"说一说学校里的快乐事", scenes:[
      {pic:"🏫🎒🧒", model:"我背着书包去上学。"},
      {pic:"📖👩‍🏫🧒", model:"老师教我们读书。"},
      {pic:"⚽🏃🧒", model:"我们在操场上踢足球。"},
      {pic:"🎨🖌️👧", model:"我画了一幅美丽的画。"},
      {pic:"🎵🧒🧒", model:"我们一起唱歌。"},
      {pic:"🍱🥢🧒", model:"中午在学校吃午饭。"},
      {pic:"📚👦👧", model:"我和同学一起看书。"},
      {pic:"🌳🦋🧒", model:"校园里有大树和花。"}]},
    {id:"zh-talk-dadianhua", title:"口语交际·打电话", ico:"📞",
     sub:"打电话时先说你好，我是谁", scenes:[
      {pic:"📞👧", model:"你好，我是小红。"},
      {pic:"📞👦", model:"你好，请问小明在家吗？"},
      {pic:"🎂🎉👧", model:"我想请你来参加我的生日会。"},
      {pic:"📚✏️👦", model:"请问今天的作业是什么？"},
      {pic:"🏫👩‍🏫📞", model:"老师好，我今天生病了。"},
      {pic:"🌧️☂️👧", model:"下雨了，我们明天再去公园吧。"},
      {pic:"👵📞❤️", model:"奶奶，我想您了。"},
      {pic:"👋📞😊", model:"再见，明天见！"}]},
    {id:"zh-talk-zuoshougong", title:"口语交际·做手工", ico:"✂️",
     sub:"说一说你做手工的步骤", scenes:[
      {pic:"✂️📄👧", model:"我用剪刀剪纸。"},
      {pic:"🎨🖌️🧒", model:"我给图画涂颜色。"},
      {pic:"🧩🧒😊", model:"我拼好了一幅拼图。"},
      {pic:"🏺👐👦", model:"我用泥巴捏了一个小碗。"},
      {pic:"🪁🧵🧒", model:"我做了一个风筝。"},
      {pic:"🎁🎀👧", model:"我包装了一个礼物。"},
      {pic:"🧱🏠🧒", model:"我用积木搭了一座房子。"},
      {pic:"🌸📄👧", model:"我折了一朵纸花。"}]},
    {id:"zh-talk-tushuguan", title:"口语交际·图书借阅公约", ico:"📚",
     sub:"借书要爱护，按时还", scenes:[
      {pic:"📚🧒", model:"我在图书馆借了一本书。"},
      {pic:"🤫📖👧", model:"图书馆里要安静。"},
      {pic:"👐📕🧒", model:"看书时要爱护书本。"},
      {pic:"📅📚👦", model:"借的书要按时还。"},
      {pic:"🔖📖👧", model:"我用书签记住页码。"},
      {pic:"🧼🙌📚", model:"看书前先洗手。"},
      {pic:"📚👩‍🏫🧒", model:"找不到书可以问老师。"},
      {pic:"😊📖🧒", model:"读书真快乐。"}]}
  ];
  buildTalkItems = function buildTalkItems(lesson, diff){
    return lesson.scenes.map(function(scene){
      var question = diff === "easy"
        ? "图上有什么？用一句话说一说。"
        : diff === "hard"
          ? "说两句话：先说图上有什么，再说它在做什么。"
          : "谁在哪里做什么？说一句完整的话。";
      return {kind:"speak",
        pic:scene.pic, text:question,
        starter:diff === "easy" ? "图上有……" : "",
        speak:"看这幅图。" + question,
        minChars:diff === "easy" ? 3 : diff === "hard" ? 10 : 6,
        model:scene.model};
    });
  };

  talkTeachSlides = function talkTeachSlides(lesson){
    var first = lesson.scenes[0];
    return [
      teachSlide("👀", "什么是看图说话？",
        "看一幅图，把看到的说成一句话。先看图上有什么，再看在哪里，最后看在做什么。"),
      teachSlide(first.pic, "举个例子",
        "这幅图可以这样说：" + first.model),
      teachSlide("💬", "说完整的话",
        "谁 + 在哪里 + 做什么，就是一句完整的话。说得越多越好！"),
      teachSlide("⭐", "轮到你啦",
        "大声说出来，Sunny会认真听。说得好有星星哦！")];
  };



  /* ---------- grades 3-6 Chinese （人教版统编语文） ----------
     Per semester 25-32 lessons: 课文 (original retelling + 生字词，
     never textbook text), 古诗文 (public-domain poems), 口语交际/
     习作 and 语文园地. Same lesson shapes as grades 1-2, so pinyin
     ruby, voices, stars and difficulty all work unchanged. */
  var ZH36_TEXT = [{"id":"zh-g3a-01","title":"课文·大青树下的小学","ico":"🌳","sub":"三年级上册","name":"大青树下的小学","pic":"🌳","words":[{"w":"小学","py":"xiǎo xué"},{"w":"教室","py":"jiào shì"},{"w":"同学","py":"tóng xué"},{"w":"老师","py":"lǎo shī"},{"w":"读书","py":"dú shū"}],"retell":["山坡上有一所小学，孩子们在教室里读书。","下课了，大家在大青树下玩耍。","这所学校充满了欢声笑语。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小学","choices":["小学","花朵","问题","水泥"]},{"q":"这一课的名字是？","answer":"大青树下的小学","choices":["大青树下的小学","花的学校","不懂就要问","铺满金色巴掌的水泥道"]}]},{"id":"zh-g3a-02","title":"课文·花的学校","ico":"🌸","sub":"三年级上册","name":"花的学校","pic":"🌸","words":[{"w":"花朵","py":"huā duǒ"},{"w":"学校","py":"xué xiào"},{"w":"雨点","py":"yǔ diǎn"},{"w":"跳舞","py":"tiào wǔ"},{"w":"清香","py":"qīng xiāng"}],"retell":["下雨的时候，花朵们在绿草地上跳舞。","它们像一群孩子，在花的学校里上学。","雨停了，花儿散发出清香。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"花朵","choices":["花朵","小学","问题","水泥"]},{"q":"这一课的名字是？","answer":"花的学校","choices":["花的学校","大青树下的小学","不懂就要问","铺满金色巴掌的水泥道"]}]},{"id":"zh-g3a-03","title":"课文·不懂就要问","ico":"🙋","sub":"三年级上册","name":"不懂就要问","pic":"🙋","words":[{"w":"问题","py":"wèn tí"},{"w":"老师","py":"lǎo shī"},{"w":"认真","py":"rèn zhēn"},{"w":"学习","py":"xué xí"},{"w":"勇敢","py":"yǒng gǎn"}],"retell":["小时候读书，遇到不懂的问题就要勇敢地问。","问清楚了，才能真正学到知识。","不懂装懂，只会让问题越来越多。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"问题","choices":["问题","小学","花朵","水泥"]},{"q":"这一课的名字是？","answer":"不懂就要问","choices":["不懂就要问","大青树下的小学","花的学校","铺满金色巴掌的水泥道"]}]},{"id":"zh-g3a-05","title":"课文·铺满金色巴掌的水泥道","ico":"🍂","sub":"三年级上册","name":"铺满金色巴掌的水泥道","pic":"🍂","words":[{"w":"水泥","py":"shuǐ ní"},{"w":"落叶","py":"luò yè"},{"w":"金色","py":"jīn sè"},{"w":"街道","py":"jiē dào"},{"w":"秋天","py":"qiū tiān"}],"retell":["秋天的街道上铺满了金黄的落叶。","落叶像一个个小巴掌，印在水泥道上。","走在这样的路上，心里暖暖的。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"水泥","choices":["水泥","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"铺满金色巴掌的水泥道","choices":["铺满金色巴掌的水泥道","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-06","title":"课文·秋天的雨","ico":"🌧️","sub":"三年级上册","name":"秋天的雨","pic":"🌧️","words":[{"w":"秋雨","py":"qiū yǔ"},{"w":"颜色","py":"yán sè"},{"w":"果实","py":"guǒ shí"},{"w":"丰收","py":"fēng shōu"},{"w":"清凉","py":"qīng liáng"}],"retell":["秋天的雨带来清凉，也带来丰收。","果实成熟了，田野变成了金黄色。","秋雨里藏着好闻的气味。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"秋雨","choices":["秋雨","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"秋天的雨","choices":["秋天的雨","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-07","title":"课文·听听秋的声音","ico":"👂","sub":"三年级上册","name":"听听秋的声音","pic":"👂","words":[{"w":"声音","py":"shēng yīn"},{"w":"落叶","py":"luò yè"},{"w":"大雁","py":"dà yàn"},{"w":"蟋蟀","py":"xī shuài"},{"w":"秋风","py":"qiū fēng"}],"retell":["秋天有许多好听的声音。","落叶沙沙响，大雁在天上鸣叫。","蟋蟀在草丛里唱歌，秋风轻轻吹过。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"声音","choices":["声音","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"听听秋的声音","choices":["听听秋的声音","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-09","title":"课文·卖火柴的小女孩","ico":"🕯️","sub":"三年级上册","name":"卖火柴的小女孩","pic":"🕯️","words":[{"w":"火柴","py":"huǒ chái"},{"w":"女孩","py":"nǚ hái"},{"w":"寒冷","py":"hán lěng"},{"w":"奶奶","py":"nǎi nai"},{"w":"梦想","py":"mèng xiǎng"}],"retell":["寒冷的夜里，小女孩一根一根擦燃火柴。","火光里，她看见了温暖和奶奶。","这个故事让人心疼，也让人珍惜幸福。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"火柴","choices":["火柴","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"卖火柴的小女孩","choices":["卖火柴的小女孩","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-10","title":"课文·那一定会很好","ico":"🌱","sub":"三年级上册","name":"那一定会很好","pic":"🌱","words":[{"w":"种子","py":"zhǒng zi"},{"w":"大树","py":"dà shù"},{"w":"椅子","py":"yǐ zi"},{"w":"木地板","py":"mù dì bǎn"},{"w":"愿望","py":"yuàn wàng"}],"retell":["一粒种子想长成大树，那一定会很好。","后来它变成了椅子，又变成了木地板。","每一次变化，它都觉得很快乐。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"种子","choices":["种子","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"那一定会很好","choices":["那一定会很好","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-11","title":"课文·在牛肚子里旅行","ico":"🐄","sub":"三年级上册","name":"在牛肚子里旅行","pic":"🐄","words":[{"w":"旅行","py":"lǚ xíng"},{"w":"蟋蟀","py":"xī shuài"},{"w":"朋友","py":"péng you"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"帮忙","py":"bāng máng"}],"retell":["小蟋蟀不小心被牛吃进了肚子里。","它的朋友想办法救它出来。","遇到危险时，朋友的帮助很重要。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"旅行","choices":["旅行","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"在牛肚子里旅行","choices":["在牛肚子里旅行","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-12","title":"课文·一块奶酪","ico":"🧀","sub":"三年级上册","name":"一块奶酪","pic":"🧀","words":[{"w":"奶酪","py":"nǎi lào"},{"w":"蚂蚁","py":"mǎ yǐ"},{"w":"队长","py":"duì zhǎng"},{"w":"公平","py":"gōng píng"},{"w":"纪律","py":"jì lǜ"}],"retell":["蚂蚁们搬运一块奶酪，队长带头遵守纪律。","大家一起努力，把奶酪搬回了洞里。","公平和团结让事情做得更好。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"奶酪","choices":["奶酪","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"一块奶酪","choices":["一块奶酪","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-13","title":"课文·总也倒不了的老屋","ico":"🏠","sub":"三年级上册","name":"总也倒不了的老屋","pic":"🏠","words":[{"w":"老屋","py":"lǎo wū"},{"w":"小猫","py":"xiǎo māo"},{"w":"母鸡","py":"mǔ jī"},{"w":"蜘蛛","py":"zhī zhū"},{"w":"善良","py":"shàn liáng"}],"retell":["老屋很老了，却总也倒不了。","小猫、母鸡和蜘蛛都来请它帮忙。","老屋善良地答应了每一个请求。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"老屋","choices":["老屋","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"总也倒不了的老屋","choices":["总也倒不了的老屋","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-14","title":"课文·胡萝卜先生的长胡子","ico":"🥕","sub":"三年级上册","name":"胡萝卜先生的长胡子","pic":"🥕","words":[{"w":"胡萝卜","py":"hú luó bo"},{"w":"胡子","py":"hú zi"},{"w":"风筝","py":"fēng zheng"},{"w":"帮忙","py":"bāng máng"},{"w":"快乐","py":"kuài lè"}],"retell":["胡萝卜先生的胡子长得特别长。","小男孩用他的胡子做了风筝线。","长胡子还帮了许多人，大家都很快乐。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"胡萝卜","choices":["胡萝卜","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"胡萝卜先生的长胡子","choices":["胡萝卜先生的长胡子","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-15","title":"课文·小狗学叫","ico":"🐶","sub":"三年级上册","name":"小狗学叫","pic":"🐶","words":[{"w":"小狗","py":"xiǎo gǒu"},{"w":"学习","py":"xué xí"},{"w":"叫声","py":"jiào shēng"},{"w":"朋友","py":"péng you"},{"w":"自己","py":"zì jǐ"}],"retell":["小狗想学别的动物的叫声。","它学来学去，却忘了自己的叫声。","做自己，才是最自然的。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小狗","choices":["小狗","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"小狗学叫","choices":["小狗学叫","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-17","title":"课文·搭船的鸟","ico":"🐦","sub":"三年级上册","name":"搭船的鸟","pic":"🐦","words":[{"w":"小鸟","py":"xiǎo niǎo"},{"w":"渔船","py":"yú chuán"},{"w":"雨点","py":"yǔ diǎn"},{"w":"羽毛","py":"yǔ máo"},{"w":"观察","py":"guān chá"}],"retell":["下雨了，一只小鸟搭上了渔船。","它站在船头，羽毛五颜六色。","仔细观察，就能发现有趣的事情。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小鸟","choices":["小鸟","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"搭船的鸟","choices":["搭船的鸟","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-18","title":"课文·金色的草地","ico":"🌼","sub":"三年级上册","name":"金色的草地","pic":"🌼","words":[{"w":"草地","py":"cǎo dì"},{"w":"蒲公英","py":"pú gōng yīng"},{"w":"金色","py":"jīn sè"},{"w":"观察","py":"guān chá"},{"w":"发现","py":"fā xiàn"}],"retell":["草地上开满了蒲公英花。","早上花瓣张开，草地是金色的。","仔细观察，就能发现花开花合的秘密。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"草地","choices":["草地","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"金色的草地","choices":["金色的草地","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-19","title":"课文·富饶的西沙群岛","ico":"🏝️","sub":"三年级上册","name":"富饶的西沙群岛","pic":"🏝️","words":[{"w":"海岛","py":"hǎi dǎo"},{"w":"珊瑚","py":"shān hú"},{"w":"海龟","py":"hǎi guī"},{"w":"贝壳","py":"bèi ké"},{"w":"美丽","py":"měi lì"}],"retell":["西沙群岛的海水五光十色。","海底有珊瑚、海龟和各种各样的鱼。","岛上还有许多美丽的贝壳。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"海岛","choices":["海岛","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"富饶的西沙群岛","choices":["富饶的西沙群岛","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-20","title":"课文·海滨小城","ico":"🏖️","sub":"三年级上册","name":"海滨小城","pic":"🏖️","words":[{"w":"海滨","py":"hǎi bīn"},{"w":"小城","py":"xiǎo chéng"},{"w":"沙滩","py":"shā tān"},{"w":"贝壳","py":"bèi ké"},{"w":"整洁","py":"zhěng jié"}],"retell":["海滨小城靠着大海，沙滩上满是贝壳。","城里的街道干净整洁。","这是一座美丽又安静的小城。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"海滨","choices":["海滨","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"海滨小城","choices":["海滨小城","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-21","title":"课文·美丽的小兴安岭","ico":"🌲","sub":"三年级上册","name":"美丽的小兴安岭","pic":"🌲","words":[{"w":"森林","py":"sēn lín"},{"w":"松树","py":"sōng shù"},{"w":"雪花","py":"xuě huā"},{"w":"宝库","py":"bǎo kù"},{"w":"四季","py":"sì jì"}],"retell":["小兴安岭一年四季都很美丽。","春天树木发芽，夏天枝叶茂密。","秋天果实成熟，冬天雪花飞舞。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"森林","choices":["森林","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"美丽的小兴安岭","choices":["美丽的小兴安岭","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-23","title":"课文·大自然的声音","ico":"🎵","sub":"三年级上册","name":"大自然的声音","pic":"🎵","words":[{"w":"大自然","py":"dà zì rán"},{"w":"风声","py":"fēng shēng"},{"w":"水声","py":"shuǐ shēng"},{"w":"动物","py":"dòng wù"},{"w":"音乐","py":"yīn yuè"}],"retell":["大自然有许多美妙的声音。","风吹树叶，水流小溪，动物鸣叫。","这些声音像一首动听的乐曲。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"大自然","choices":["大自然","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"大自然的声音","choices":["大自然的声音","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-24","title":"课文·父亲、树林和鸟","ico":"🌳","sub":"三年级上册","name":"父亲、树林和鸟","pic":"🌳","words":[{"w":"父亲","py":"fù qīn"},{"w":"树林","py":"shù lín"},{"w":"小鸟","py":"xiǎo niǎo"},{"w":"气味","py":"qì wèi"},{"w":"爱护","py":"ài hù"}],"retell":["父亲最喜欢树林和鸟。","他能闻出鸟的气味，听出鸟的声音。","我们要爱护树林，保护小鸟。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"父亲","choices":["父亲","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"父亲、树林和鸟","choices":["父亲、树林和鸟","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-26","title":"语文园地·词语积累","ico":"🧺","sub":"三年级上册","name":"语文园地·词语积累","pic":"🧺","words":[{"w":"词语","py":"cí yǔ"},{"w":"积累","py":"jī lěi"},{"w":"句子","py":"jù zi"},{"w":"朗读","py":"lǎng dú"},{"w":"书写","py":"shū xiě"}],"retell":["语文园地里有许多好词语。","把词语读一读、记一记，写话时就能用上。","每天积累一点点，语文会越来越好。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词语","choices":["词语","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"语文园地·词语积累","choices":["语文园地·词语积累","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3a-28","title":"语文园地·日积月累","ico":"📜","sub":"三年级上册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"朗读","py":"lǎng dú"},{"w":"背诵","py":"bèi sòng"},{"w":"坚持","py":"jiān chí"}],"retell":["日积月累里有许多好句子。","每天读一读、背一背，记在心里。","坚持积累，知识会越来越多。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","小学","花朵","问题"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","大青树下的小学","花的学校","不懂就要问"]}]},{"id":"zh-g3b-02","title":"课文·燕子","ico":"🐦","sub":"三年级下册","name":"燕子","pic":"🐦","words":[{"w":"燕子","py":"yàn zi"},{"w":"春天","py":"chūn tiān"},{"w":"翅膀","py":"chì bǎng"},{"w":"柳树","py":"liǔ shù"},{"w":"飞行","py":"fēi xíng"}],"retell":["春天来了，燕子从南方飞回来。","它的羽毛乌黑，翅膀轻快。","燕子在柳树间飞来飞去。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"燕子","choices":["燕子","荷花","昆虫","农夫"]},{"q":"这一课的名字是？","answer":"燕子","choices":["燕子","荷花","昆虫备忘录","守株待兔"]}]},{"id":"zh-g3b-03","title":"课文·荷花","ico":"🪷","sub":"三年级下册","name":"荷花","pic":"🪷","words":[{"w":"荷花","py":"hé huā"},{"w":"荷叶","py":"hé yè"},{"w":"清香","py":"qīng xiāng"},{"w":"池塘","py":"chí táng"},{"w":"美丽","py":"měi lì"}],"retell":["池塘里的荷花开了，散发出清香。","荷叶挨挨挤挤，像一个个大圆盘。","看着荷花，人也好像变成了荷花。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"荷花","choices":["荷花","燕子","昆虫","农夫"]},{"q":"这一课的名字是？","answer":"荷花","choices":["荷花","燕子","昆虫备忘录","守株待兔"]}]},{"id":"zh-g3b-04","title":"课文·昆虫备忘录","ico":"🦋","sub":"三年级下册","name":"昆虫备忘录","pic":"🦋","words":[{"w":"昆虫","py":"kūn chóng"},{"w":"蜻蜓","py":"qīng tíng"},{"w":"瓢虫","py":"piáo chóng"},{"w":"观察","py":"guān chá"},{"w":"记录","py":"jì lù"}],"retell":["昆虫的世界很有趣。","蜻蜓、瓢虫各有各的特点。","把观察到的记下来，就是备忘录。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"昆虫","choices":["昆虫","燕子","荷花","农夫"]},{"q":"这一课的名字是？","answer":"昆虫备忘录","choices":["昆虫备忘录","燕子","荷花","守株待兔"]}]},{"id":"zh-g3b-05","title":"课文·守株待兔","ico":"🐰","sub":"三年级下册","name":"守株待兔","pic":"🐰","words":[{"w":"农夫","py":"nóng fū"},{"w":"兔子","py":"tù zi"},{"w":"树桩","py":"shù zhuāng"},{"w":"等待","py":"děng dài"},{"w":"努力","py":"nǔ lì"}],"retell":["农夫捡到一只撞死的兔子，就天天守在树桩旁。","可是再也没有兔子撞过来。","不努力，只想等好运气是不行的。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"农夫","choices":["农夫","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"守株待兔","choices":["守株待兔","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-06","title":"课文·陶罐和铁罐","ico":"🏺","sub":"三年级下册","name":"陶罐和铁罐","pic":"🏺","words":[{"w":"陶罐","py":"táo guàn"},{"w":"铁罐","py":"tiě guàn"},{"w":"谦虚","py":"qiān xū"},{"w":"骄傲","py":"jiāo ào"},{"w":"朋友","py":"péng you"}],"retell":["铁罐看不起陶罐，总是嘲笑它。","许多年后，陶罐成了宝贝，铁罐却锈坏了。","每个人都有长处，不能骄傲。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"陶罐","choices":["陶罐","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"陶罐和铁罐","choices":["陶罐和铁罐","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-07","title":"课文·鹿角和鹿腿","ico":"🦌","sub":"三年级下册","name":"鹿角和鹿腿","pic":"🦌","words":[{"w":"小鹿","py":"xiǎo lù"},{"w":"鹿角","py":"lù jiǎo"},{"w":"鹿腿","py":"lù tuǐ"},{"w":"池塘","py":"chí táng"},{"w":"狮子","py":"shī zi"}],"retell":["小鹿喜欢自己美丽的角，不喜欢细细的腿。","狮子追来时，腿帮它逃跑，角却被树枝挂住。","有用的东西不一定好看。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小鹿","choices":["小鹿","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"鹿角和鹿腿","choices":["鹿角和鹿腿","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-09","title":"课文·池子与河流","ico":"🏞️","sub":"三年级下册","name":"池子与河流","pic":"🏞️","words":[{"w":"池子","py":"chí zi"},{"w":"河流","py":"hé liú"},{"w":"安逸","py":"ān yì"},{"w":"奔流","py":"bēn liú"},{"w":"生命","py":"shēng mìng"}],"retell":["池子喜欢安逸的生活，河流却不停奔流。","河流说，生命在于运动。","只有不断前进，才能保持活力。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"池子","choices":["池子","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"池子与河流","choices":["池子与河流","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-11","title":"课文·纸的发明","ico":"📄","sub":"三年级下册","name":"纸的发明","pic":"📄","words":[{"w":"造纸","py":"zào zhǐ"},{"w":"蔡伦","py":"cài lún"},{"w":"发明","py":"fā míng"},{"w":"古代","py":"gǔ dài"},{"w":"方便","py":"fāng biàn"}],"retell":["古代的人在竹片和布上写字，很不方便。","蔡伦改进了造纸的方法。","纸的发明让读书写字容易多了。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"造纸","choices":["造纸","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"纸的发明","choices":["纸的发明","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-12","title":"课文·赵州桥","ico":"🌉","sub":"三年级下册","name":"赵州桥","pic":"🌉","words":[{"w":"石桥","py":"shí qiáo"},{"w":"坚固","py":"jiān gù"},{"w":"美观","py":"měi guān"},{"w":"设计","py":"shè jì"},{"w":"智慧","py":"zhì huì"}],"retell":["赵州桥是一座古老的石桥。","它设计巧妙，又坚固又美观。","这座桥显示了古代劳动人民的智慧。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"石桥","choices":["石桥","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"赵州桥","choices":["赵州桥","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-13","title":"课文·一幅名扬中外的画","ico":"🖼️","sub":"三年级下册","name":"一幅名扬中外的画","pic":"🖼️","words":[{"w":"名画","py":"míng huà"},{"w":"街道","py":"jiē dào"},{"w":"热闹","py":"rè nao"},{"w":"古代","py":"gǔ dài"},{"w":"人物","py":"rén wù"}],"retell":["有一幅古代的画，画的是热闹的街道。","画里有许多人物和店铺。","这幅画在全世界都很有名。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"名画","choices":["名画","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"一幅名扬中外的画","choices":["一幅名扬中外的画","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-14","title":"课文·花钟","ico":"🌸","sub":"三年级下册","name":"花钟","pic":"🌸","words":[{"w":"花朵","py":"huā duǒ"},{"w":"开放","py":"kāi fàng"},{"w":"时间","py":"shí jiān"},{"w":"观察","py":"guān chá"},{"w":"秘密","py":"mì mì"}],"retell":["不同的花在不同的时间开放。","把花种在一起，就能做成花钟。","仔细观察，能发现大自然的秘密。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"花朵","choices":["花朵","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"花钟","choices":["花钟","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-15","title":"课文·蜜蜂","ico":"🐝","sub":"三年级下册","name":"蜜蜂","pic":"🐝","words":[{"w":"蜜蜂","py":"mì fēng"},{"w":"花园","py":"huā yuán"},{"w":"试验","py":"shì yàn"},{"w":"方向","py":"fāng xiàng"},{"w":"本领","py":"běn lǐng"}],"retell":["蜜蜂采蜜后能自己飞回家。","做个试验，就能验证它的本领。","蜜蜂认路的本领真了不起。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"蜜蜂","choices":["蜜蜂","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"蜜蜂","choices":["蜜蜂","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-16","title":"课文·小虾","ico":"🦐","sub":"三年级下册","name":"小虾","pic":"🦐","words":[{"w":"小虾","py":"xiǎo xiā"},{"w":"缸里","py":"gāng lǐ"},{"w":"胡须","py":"hú xū"},{"w":"跳动","py":"tiào dòng"},{"w":"有趣","py":"yǒu qù"}],"retell":["缸里的小虾很有趣。","它长着长长的胡须，游来游去。","小虾吃东西的时候，样子真可爱。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小虾","choices":["小虾","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"小虾","choices":["小虾","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-18","title":"课文·小真的长头发","ico":"💇","sub":"三年级下册","name":"小真的长头发","pic":"💇","words":[{"w":"头发","py":"tóu fa"},{"w":"想象","py":"xiǎng xiàng"},{"w":"钓鱼","py":"diào yú"},{"w":"被子","py":"bèi zi"},{"w":"快乐","py":"kuài lè"}],"retell":["小真想象自己有一头很长的头发。","长头发能钓鱼，能当被子。","想象让生活变得有趣。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"头发","choices":["头发","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"小真的长头发","choices":["小真的长头发","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-19","title":"课文·我变成了一棵树","ico":"🌳","sub":"三年级下册","name":"我变成了一棵树","pic":"🌳","words":[{"w":"大树","py":"dà shù"},{"w":"树枝","py":"shù zhī"},{"w":"鸟窝","py":"niǎo wō"},{"w":"妈妈","py":"mā ma"},{"w":"想象","py":"xiǎng xiàng"}],"retell":["我想象自己变成了一棵树。","树枝上长满叶子，还有小鸟做窝。","妈妈在树下叫我回家吃饭。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"大树","choices":["大树","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"我变成了一棵树","choices":["我变成了一棵树","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-20","title":"课文·童年的水墨画","ico":"🎨","sub":"三年级下册","name":"童年的水墨画","pic":"🎨","words":[{"w":"童年","py":"tóng nián"},{"w":"溪边","py":"xī biān"},{"w":"江上","py":"jiāng shàng"},{"w":"林中","py":"lín zhōng"},{"w":"快乐","py":"kuài lè"}],"retell":["童年像一幅水墨画。","孩子们在溪边钓鱼，在江上玩耍。","林中采蘑菇，快乐又自由。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"童年","choices":["童年","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"童年的水墨画","choices":["童年的水墨画","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-21","title":"课文·剃头大师","ico":"💈","sub":"三年级下册","name":"剃头大师","pic":"💈","words":[{"w":"理发","py":"lǐ fà"},{"w":"表弟","py":"biǎo dì"},{"w":"头发","py":"tóu fa"},{"w":"胆小","py":"dǎn xiǎo"},{"w":"有趣","py":"yǒu qù"}],"retell":["表弟怕去理发店，我来给他剃头。","剪来剪去，头发变得乱七八糟。","这件事想起来真有趣。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"理发","choices":["理发","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"剃头大师","choices":["剃头大师","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-22","title":"课文·肥皂泡","ico":"🫧","sub":"三年级下册","name":"肥皂泡","pic":"🫧","words":[{"w":"肥皂","py":"féi zào"},{"w":"泡泡","py":"pào pào"},{"w":"五颜六色","py":"wǔ yán liù sè"},{"w":"梦想","py":"mèng xiǎng"},{"w":"飞翔","py":"fēi xiáng"}],"retell":["肥皂泡轻轻的，带着五颜六色的光。","泡泡飞上天空，带着美好的梦想。","吹泡泡是童年快乐的游戏。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"肥皂","choices":["肥皂","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"肥皂泡","choices":["肥皂泡","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-23","title":"课文·我不能失信","ico":"🤝","sub":"三年级下册","name":"我不能失信","pic":"🤝","words":[{"w":"诚信","py":"chéng xìn"},{"w":"朋友","py":"péng you"},{"w":"约定","py":"yuē dìng"},{"w":"等待","py":"děng dài"},{"w":"守信","py":"shǒu xìn"}],"retell":["答应朋友的事，就一定要做到。","守信用的人，大家都愿意和他做朋友。","诚信比什么都重要。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"诚信","choices":["诚信","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"我不能失信","choices":["我不能失信","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-24","title":"课文·方帽子店","ico":"🎩","sub":"三年级下册","name":"方帽子店","pic":"🎩","words":[{"w":"帽子","py":"mào zi"},{"w":"方方","py":"fāng fāng"},{"w":"圆圆","py":"yuán yuán"},{"w":"改变","py":"gǎi biàn"},{"w":"舒服","py":"shū fu"}],"retell":["方帽子店只卖方帽子，可是戴着不舒服。","孩子们做出了圆帽子，大家都喜欢。","敢于改变，才能做出更好的东西。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"帽子","choices":["帽子","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"方帽子店","choices":["方帽子店","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-26","title":"语文园地·词句段运用","ico":"🧺","sub":"三年级下册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"运用","py":"yùn yòng"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们怎样运用词句。","读一读好句子，再仿照着写一写。","多练习，写话就会越来越生动。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g3b-28","title":"语文园地·日积月累","ico":"📜","sub":"三年级下册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"古诗","py":"gǔ shī"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有古诗和名言。","读懂意思，再背下来。","写话的时候，可以把它们用上。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","燕子","荷花","昆虫"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","燕子","荷花","昆虫备忘录"]}]},{"id":"zh-g4a-01","title":"课文·观潮","ico":"🌊","sub":"四年级上册","name":"观潮","pic":"🌊","words":[{"w":"钱塘江","py":"qián táng jiāng"},{"w":"潮水","py":"cháo shuǐ"},{"w":"壮观","py":"zhuàng guān"},{"w":"浪花","py":"làng huā"},{"w":"声音","py":"shēng yīn"}],"retell":["钱塘江的大潮非常壮观。","潮水像一堵墙，轰隆隆地涌过来。","观看大潮的人们惊叹不已。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"钱塘江","choices":["钱塘江","月亮","秋天","星星"]},{"q":"这一课的名字是？","answer":"观潮","choices":["观潮","走月亮","现代诗二首","繁星"]}]},{"id":"zh-g4a-02","title":"课文·走月亮","ico":"🌙","sub":"四年级上册","name":"走月亮","pic":"🌙","words":[{"w":"月亮","py":"yuè liang"},{"w":"小路","py":"xiǎo lù"},{"w":"田野","py":"tián yě"},{"w":"星星","py":"xīng xing"},{"w":"妈妈","py":"mā ma"}],"retell":["我和妈妈在月光下的小路上散步。","田野、溪水都洒满了月光。","走月亮是一件幸福的事。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"月亮","choices":["月亮","钱塘江","秋天","太阳"]},{"q":"这一课的名字是？","answer":"走月亮","choices":["走月亮","观潮","现代诗二首","繁星"]}]},{"id":"zh-g4a-03","title":"课文·现代诗二首","ico":"🍂","sub":"四年级上册","name":"现代诗二首","pic":"🍂","words":[{"w":"秋天","py":"qiū tiān"},{"w":"江边","py":"jiāng biān"},{"w":"花牛","py":"huā niú"},{"w":"草地","py":"cǎo dì"},{"w":"诗歌","py":"shī gē"}],"retell":["秋天的江边，芦苇轻轻摇摆。","花牛在草地上悠闲地吃草。","诗歌用短短的句子画出美丽的画面。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"秋天","choices":["秋天","钱塘江","月亮","星星"]},{"q":"这一课的名字是？","answer":"现代诗二首","choices":["现代诗二首","观潮","走月亮","繁星"]}]},{"id":"zh-g4a-04","title":"课文·繁星","ico":"⭐","sub":"四年级上册","name":"繁星","pic":"⭐","words":[{"w":"星星","py":"xīng xing"},{"w":"夜空","py":"yè kōng"},{"w":"大海","py":"dà hǎi"},{"w":"船上","py":"chuán shàng"},{"w":"明亮","py":"míng liàng"}],"retell":["夜空里繁星闪烁。","在海上看星星，星星又多又亮。","星星像小眼睛，一眨一眨的。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"星星","choices":["星星","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"繁星","choices":["繁星","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-06","title":"课文·一个豆荚里的五粒豆","ico":"🫘","sub":"四年级上册","name":"一个豆荚里的五粒豆","pic":"🫘","words":[{"w":"豆荚","py":"dòu jiá"},{"w":"豌豆","py":"wān dòu"},{"w":"窗台","py":"chuāng tái"},{"w":"小女孩","py":"xiǎo nǚ hái"},{"w":"希望","py":"xī wàng"}],"retell":["五粒豌豆飞向不同的地方。","一粒落在窗台上，长出了绿芽。","绿芽给了生病的小女孩希望。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"豆荚","choices":["豆荚","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"一个豆荚里的五粒豆","choices":["一个豆荚里的五粒豆","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-07","title":"课文·蝙蝠和雷达","ico":"🦇","sub":"四年级上册","name":"蝙蝠和雷达","pic":"🦇","words":[{"w":"蝙蝠","py":"biān fú"},{"w":"雷达","py":"léi dá"},{"w":"科学家","py":"kē xué jiā"},{"w":"实验","py":"shí yàn"},{"w":"发明","py":"fā míng"}],"retell":["蝙蝠靠超声波在夜里飞行。","科学家从中得到启发，发明了雷达。","大自然是人类的好老师。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"蝙蝠","choices":["蝙蝠","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"蝙蝠和雷达","choices":["蝙蝠和雷达","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-08","title":"课文·呼风唤雨的世纪","ico":"💡","sub":"四年级上册","name":"呼风唤雨的世纪","pic":"💡","words":[{"w":"科学","py":"kē xué"},{"w":"发明","py":"fā míng"},{"w":"电话","py":"diàn huà"},{"w":"飞机","py":"fēi jī"},{"w":"变化","py":"biàn huà"}],"retell":["一百年来，科学改变了我们的生活。","电话、飞机、电脑走进了千家万户。","科学让人类能呼风唤雨。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"科学","choices":["科学","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"呼风唤雨的世纪","choices":["呼风唤雨的世纪","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-09","title":"课文·蝴蝶的家","ico":"🦋","sub":"四年级上册","name":"蝴蝶的家","pic":"🦋","words":[{"w":"蝴蝶","py":"hú dié"},{"w":"下雨","py":"xià yǔ"},{"w":"花朵","py":"huā duǒ"},{"w":"躲藏","py":"duǒ cáng"},{"w":"担心","py":"dān xīn"}],"retell":["下雨了，蝴蝶的家在哪里呢？","它可能躲在花朵下、树叶间。","小作者一直为蝴蝶担心。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"蝴蝶","choices":["蝴蝶","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"蝴蝶的家","choices":["蝴蝶的家","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-11","title":"课文·爬山虎的脚","ico":"🌿","sub":"四年级上册","name":"爬山虎的脚","pic":"🌿","words":[{"w":"爬山虎","py":"pá shān hǔ"},{"w":"叶子","py":"yè zi"},{"w":"墙上","py":"qiáng shàng"},{"w":"观察","py":"guān chá"},{"w":"仔细","py":"zǐ xì"}],"retell":["爬山虎的脚长在茎上，像小吸盘。","它一步一步往上爬，铺满墙面。","仔细观察，才能发现它的秘密。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"爬山虎","choices":["爬山虎","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"爬山虎的脚","choices":["爬山虎的脚","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-12","title":"课文·蟋蟀的住宅","ico":"🦗","sub":"四年级上册","name":"蟋蟀的住宅","pic":"🦗","words":[{"w":"蟋蟀","py":"xī shuài"},{"w":"住宅","py":"zhù zhái"},{"w":"洞穴","py":"dòng xué"},{"w":"修建","py":"xiū jiàn"},{"w":"勤劳","py":"qín láo"}],"retell":["蟋蟀的住宅是它自己修建的。","洞口有平台，里面干净舒服。","蟋蟀是个勤劳的建筑师。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"蟋蟀","choices":["蟋蟀","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"蟋蟀的住宅","choices":["蟋蟀的住宅","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-13","title":"课文·盘古开天地","ico":"🌍","sub":"四年级上册","name":"盘古开天地","pic":"🌍","words":[{"w":"盘古","py":"pán gǔ"},{"w":"天地","py":"tiān dì"},{"w":"巨人","py":"jù rén"},{"w":"创造","py":"chuàng zào"},{"w":"神话","py":"shén huà"}],"retell":["盘古用斧头劈开了天地。","他的身体变成了山川河流。","这个神话讲述了世界的来历。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"盘古","choices":["盘古","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"盘古开天地","choices":["盘古开天地","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-14","title":"课文·精卫填海","ico":"🐦","sub":"四年级上册","name":"精卫填海","pic":"🐦","words":[{"w":"精卫","py":"jīng wèi"},{"w":"大海","py":"dà hǎi"},{"w":"石子","py":"shí zi"},{"w":"坚持","py":"jiān chí"},{"w":"神话","py":"shén huà"}],"retell":["精卫鸟每天衔着石子去填大海。","它坚持不懈，从不放弃。","这个故事告诉我们要有毅力。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"精卫","choices":["精卫","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"精卫填海","choices":["精卫填海","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-15","title":"课文·普罗米修斯","ico":"🔥","sub":"四年级上册","name":"普罗米修斯","pic":"🔥","words":[{"w":"火种","py":"huǒ zhǒng"},{"w":"人类","py":"rén lèi"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"惩罚","py":"chéng fá"},{"w":"英雄","py":"yīng xióng"}],"retell":["普罗米修斯把火种带给了人类。","他因此受到严厉的惩罚，却从不后悔。","他是勇敢无私的英雄。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"火种","choices":["火种","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"普罗米修斯","choices":["普罗米修斯","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-16","title":"课文·女娲补天","ico":"🌈","sub":"四年级上册","name":"女娲补天","pic":"🌈","words":[{"w":"女娲","py":"nǚ wā"},{"w":"天空","py":"tiān kōng"},{"w":"五彩石","py":"wǔ cǎi shí"},{"w":"补天","py":"bǔ tiān"},{"w":"神话","py":"shén huà"}],"retell":["天破了一个大洞，洪水淹没大地。","女娲炼五彩石把天补好。","人们又过上了安宁的生活。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"女娲","choices":["女娲","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"女娲补天","choices":["女娲补天","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-18","title":"课文·麻雀","ico":"🐦","sub":"四年级上册","name":"麻雀","pic":"🐦","words":[{"w":"麻雀","py":"má què"},{"w":"猎狗","py":"liè gǒu"},{"w":"老麻雀","py":"lǎo má què"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"母爱","py":"mǔ ài"}],"retell":["小麻雀从窝里掉下来，猎狗扑了过去。","老麻雀奋不顾身地保护孩子。","母爱的力量让人感动。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"麻雀","choices":["麻雀","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"麻雀","choices":["麻雀","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-19","title":"课文·爬天都峰","ico":"⛰️","sub":"四年级上册","name":"爬天都峰","pic":"⛰️","words":[{"w":"天都峰","py":"tiān dū fēng"},{"w":"爬山","py":"pá shān"},{"w":"老爷爷","py":"lǎo yé ye"},{"w":"互相","py":"hù xiāng"},{"w":"鼓励","py":"gǔ lì"}],"retell":["我和老爷爷一起爬天都峰。","山又高又陡，我们互相鼓励。","最后，我们都爬上了峰顶。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"天都峰","choices":["天都峰","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"爬天都峰","choices":["爬天都峰","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-20","title":"课文·牛和鹅","ico":"🐂","sub":"四年级上册","name":"牛和鹅","pic":"🐂","words":[{"w":"水牛","py":"shuǐ niú"},{"w":"白鹅","py":"bái é"},{"w":"害怕","py":"hài pà"},{"w":"欺负","py":"qī fu"},{"w":"勇敢","py":"yǒng gǎn"}],"retell":["小时候，我怕鹅，不怕牛。","后来我明白，鹅并不可怕。","看待事物不能只凭印象。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"水牛","choices":["水牛","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"牛和鹅","choices":["牛和鹅","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-21","title":"课文·一只窝囊的大老虎","ico":"🐯","sub":"四年级上册","name":"一只窝囊的大老虎","pic":"🐯","words":[{"w":"表演","py":"biǎo yǎn"},{"w":"老虎","py":"lǎo hǔ"},{"w":"紧张","py":"jǐn zhāng"},{"w":"同学","py":"tóng xué"},{"w":"回忆","py":"huí yì"}],"retell":["我在班会上表演老虎，却演得很窝囊。","同学们都笑了，我心里很难过。","这件事成了难忘的回忆。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"表演","choices":["表演","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"一只窝囊的大老虎","choices":["一只窝囊的大老虎","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-22","title":"课文·陀螺","ico":"🪀","sub":"四年级上册","name":"陀螺","pic":"🪀","words":[{"w":"陀螺","py":"tuó luó"},{"w":"旋转","py":"xuán zhuǎn"},{"w":"比赛","py":"bǐ sài"},{"w":"快乐","py":"kuài lè"},{"w":"童年","py":"tóng nián"}],"retell":["陀螺是我童年最喜欢的玩具。","它旋转起来，又快又稳。","抽陀螺的快乐让人难忘。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"陀螺","choices":["陀螺","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"陀螺","choices":["陀螺","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-24","title":"课文·为中华之崛起而读书","ico":"📚","sub":"四年级上册","name":"为中华之崛起而读书","pic":"📚","words":[{"w":"读书","py":"dú shū"},{"w":"中华","py":"zhōng huá"},{"w":"崛起","py":"jué qǐ"},{"w":"志向","py":"zhì xiàng"},{"w":"努力","py":"nǔ lì"}],"retell":["少年周恩来立志为中华之崛起而读书。","读书要有远大的目标。","我们也要努力学习，报效祖国。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"读书","choices":["读书","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"为中华之崛起而读书","choices":["为中华之崛起而读书","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-25","title":"课文·王戎不取道旁李","ico":"🍑","sub":"四年级上册","name":"王戎不取道旁李","pic":"🍑","words":[{"w":"李子","py":"lǐ zi"},{"w":"路边","py":"lù biān"},{"w":"观察","py":"guān chá"},{"w":"聪明","py":"cōng ming"},{"w":"思考","py":"sī kǎo"}],"retell":["路边的李树结满李子，王戎却不去摘。","他想：李子长在路边没人摘，一定是苦的。","善于观察思考，才能得出结论。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"李子","choices":["李子","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"王戎不取道旁李","choices":["王戎不取道旁李","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-26","title":"课文·西门豹治邺","ico":"🏞️","sub":"四年级上册","name":"西门豹治邺","pic":"🏞️","words":[{"w":"西门豹","py":"xī mén bào"},{"w":"河伯","py":"hé bó"},{"w":"巫婆","py":"wū pó"},{"w":"灌溉","py":"guàn gài"},{"w":"百姓","py":"bǎi xìng"}],"retell":["西门豹揭穿了巫婆骗人的把戏。","他带领百姓开凿水渠，灌溉田地。","邺县从此年年丰收。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"西门豹","choices":["西门豹","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"西门豹治邺","choices":["西门豹治邺","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-28","title":"语文园地·词句段运用","ico":"🧺","sub":"四年级上册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"修辞","py":"xiū cí"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们品味词句。","好的修辞能让句子更生动。","仿照着写一写，进步会更快。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4a-30","title":"语文园地·日积月累","ico":"📜","sub":"四年级上册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"理解","py":"lǐ jiě"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有许多名言。","理解意思，再背下来。","写作文时用上，会增色不少。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","钱塘江","月亮","秋天"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","观潮","走月亮","现代诗二首"]}]},{"id":"zh-g4b-02","title":"课文·乡下人家","ico":"🏡","sub":"四年级下册","name":"乡下人家","pic":"🏡","words":[{"w":"乡下","py":"xiāng xià"},{"w":"瓜架","py":"guā jià"},{"w":"鸡鸭","py":"jī yā"},{"w":"小河","py":"xiǎo hé"},{"w":"独特","py":"dú tè"}],"retell":["乡下人家屋前有瓜架，屋后有竹林。","鸡鸭在院子里散步，小河静静流淌。","乡下生活独特又迷人。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"乡下","choices":["乡下","天窗","桃花","琥珀"]},{"q":"这一课的名字是？","answer":"乡下人家","choices":["乡下人家","天窗","三月桃花水","琥珀"]}]},{"id":"zh-g4b-03","title":"课文·天窗","ico":"🪟","sub":"四年级下册","name":"天窗","pic":"🪟","words":[{"w":"天窗","py":"tiān chuāng"},{"w":"星星","py":"xīng xing"},{"w":"想象","py":"xiǎng xiàng"},{"w":"雨点","py":"yǔ diǎn"},{"w":"快乐","py":"kuài lè"}],"retell":["乡下的房子屋顶开着天窗。","透过天窗能看见星星和云彩。","天窗是孩子们想象的乐园。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"天窗","choices":["天窗","乡下","桃花","琥珀"]},{"q":"这一课的名字是？","answer":"天窗","choices":["天窗","乡下人家","三月桃花水","琥珀"]}]},{"id":"zh-g4b-04","title":"课文·三月桃花水","ico":"🌸","sub":"四年级下册","name":"三月桃花水","pic":"🌸","words":[{"w":"桃花","py":"táo huā"},{"w":"春水","py":"chūn shuǐ"},{"w":"铃铛","py":"líng dang"},{"w":"琴弦","py":"qín xián"},{"w":"春天","py":"chūn tiān"}],"retell":["三月的桃花水清澈明亮。","它像铃铛，像琴弦，唱着春天的歌。","桃花水滋润着大地。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"桃花","choices":["桃花","乡下","天窗","琥珀"]},{"q":"这一课的名字是？","answer":"三月桃花水","choices":["三月桃花水","乡下人家","天窗","琥珀"]}]},{"id":"zh-g4b-05","title":"课文·琥珀","ico":"🪨","sub":"四年级下册","name":"琥珀","pic":"🪨","words":[{"w":"琥珀","py":"hǔ pò"},{"w":"松脂","py":"sōng zhī"},{"w":"蜘蛛","py":"zhī zhū"},{"w":"苍蝇","py":"cāng ying"},{"w":"化石","py":"huà shí"}],"retell":["松脂滴下来，包住了蜘蛛和苍蝇。","经过漫长的岁月，它变成了琥珀。","琥珀里藏着远古的故事。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"琥珀","choices":["琥珀","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"琥珀","choices":["琥珀","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-06","title":"课文·飞向蓝天的恐龙","ico":"🦕","sub":"四年级下册","name":"飞向蓝天的恐龙","pic":"🦕","words":[{"w":"恐龙","py":"kǒng lóng"},{"w":"羽毛","py":"yǔ máo"},{"w":"鸟类","py":"niǎo lèi"},{"w":"演化","py":"yǎn huà"},{"w":"科学","py":"kē xué"}],"retell":["恐龙的一支长出了羽毛。","它们慢慢演化成了鸟类。","科学家从化石中发现了这个秘密。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"恐龙","choices":["恐龙","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"飞向蓝天的恐龙","choices":["飞向蓝天的恐龙","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-07","title":"课文·纳米技术就在我们身边","ico":"🔬","sub":"四年级下册","name":"纳米技术就在我们身边","pic":"🔬","words":[{"w":"纳米","py":"nà mǐ"},{"w":"技术","py":"jì shù"},{"w":"材料","py":"cái liào"},{"w":"生活","py":"shēng huó"},{"w":"科学","py":"kē xué"}],"retell":["纳米技术离我们并不遥远。","它让材料更结实、更轻便。","科学正在改变我们的生活。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"纳米","choices":["纳米","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"纳米技术就在我们身边","choices":["纳米技术就在我们身边","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-08","title":"课文·千年梦圆在今朝","ico":"🚀","sub":"四年级下册","name":"千年梦圆在今朝","pic":"🚀","words":[{"w":"飞天","py":"fēi tiān"},{"w":"梦想","py":"mèng xiǎng"},{"w":"航天","py":"háng tiān"},{"w":"火箭","py":"huǒ jiàn"},{"w":"祖国","py":"zǔ guó"}],"retell":["千百年来，人们梦想飞上天空。","今天，中国的航天员飞上了太空。","千年梦想终于实现了。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"飞天","choices":["飞天","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"千年梦圆在今朝","choices":["千年梦圆在今朝","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-10","title":"课文·短诗三首","ico":"🌊","sub":"四年级下册","name":"短诗三首","pic":"🌊","words":[{"w":"大海","py":"dà hǎi"},{"w":"星星","py":"xīng xing"},{"w":"妈妈","py":"mā ma"},{"w":"诗歌","py":"shī gē"},{"w":"情感","py":"qíng gǎn"}],"retell":["短诗用简单的句子表达情感。","大海、星星都藏着对妈妈的爱。","读诗能让我们感受语言的美。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"大海","choices":["大海","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"短诗三首","choices":["短诗三首","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-11","title":"课文·绿","ico":"🟢","sub":"四年级下册","name":"绿","pic":"🟢","words":[{"w":"绿色","py":"lǜ sè"},{"w":"春风","py":"chūn fēng"},{"w":"草地","py":"cǎo dì"},{"w":"树叶","py":"shù yè"},{"w":"生机","py":"shēng jī"}],"retell":["春天到处都是绿的。","风是绿的，雨是绿的，草地也是绿的。","绿色代表着生机和希望。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"绿色","choices":["绿色","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"绿","choices":["绿","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-12","title":"课文·白桦","ico":"🌳","sub":"四年级下册","name":"白桦","pic":"🌳","words":[{"w":"白桦","py":"bái huà"},{"w":"雪花","py":"xuě huā"},{"w":"树枝","py":"shù zhī"},{"w":"洁白","py":"jié bái"},{"w":"冬天","py":"dōng tiān"}],"retell":["白桦树披着雪花，像一位少女。","它的树枝洁白，姿态优美。","冬天的白桦林静谧美丽。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"白桦","choices":["白桦","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"白桦","choices":["白桦","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-13","title":"课文·在天晴了的时候","ico":"☀️","sub":"四年级下册","name":"在天晴了的时候","pic":"☀️","words":[{"w":"天晴","py":"tiān qíng"},{"w":"小径","py":"xiǎo jìng"},{"w":"泥土","py":"ní tǔ"},{"w":"花朵","py":"huā duǒ"},{"w":"清新","py":"qīng xīn"}],"retell":["雨停了，天晴了。","走在小径上，泥土散发清香。","花朵带着水珠，格外清新。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"天晴","choices":["天晴","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"在天晴了的时候","choices":["在天晴了的时候","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-14","title":"课文·猫","ico":"🐱","sub":"四年级下册","name":"猫","pic":"🐱","words":[{"w":"小猫","py":"xiǎo māo"},{"w":"性格","py":"xìng gé"},{"w":"贪玩","py":"tān wán"},{"w":"温柔","py":"wēn róu"},{"w":"可爱","py":"kě ài"}],"retell":["猫的性格实在有些古怪。","它既贪玩又尽职，既温柔又可爱。","小猫满月时更让人喜爱。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"小猫","choices":["小猫","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"猫","choices":["猫","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-15","title":"课文·母鸡","ico":"🐔","sub":"四年级下册","name":"母鸡","pic":"🐔","words":[{"w":"母鸡","py":"mǔ jī"},{"w":"鸡雏","py":"jī chú"},{"w":"负责","py":"fù zé"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"母爱","py":"mǔ ài"}],"retell":["母鸡为了保护鸡雏，变得勇敢。","它负责、慈爱、勇敢、辛苦。","母爱的伟大让人敬佩。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"母鸡","choices":["母鸡","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"母鸡","choices":["母鸡","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-16","title":"课文·白鹅","ico":"🦢","sub":"四年级下册","name":"白鹅","pic":"🦢","words":[{"w":"白鹅","py":"bái é"},{"w":"高傲","py":"gāo ào"},{"w":"叫声","py":"jiào shēng"},{"w":"步态","py":"bù tài"},{"w":"有趣","py":"yǒu qù"}],"retell":["白鹅的姿态很高傲。","它叫声严厉，步态从容。","这只鹅让人觉得有趣。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"白鹅","choices":["白鹅","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"白鹅","choices":["白鹅","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-18","title":"课文·海上日出","ico":"🌅","sub":"四年级下册","name":"海上日出","pic":"🌅","words":[{"w":"日出","py":"rì chū"},{"w":"大海","py":"dà hǎi"},{"w":"太阳","py":"tài yáng"},{"w":"光芒","py":"guāng máng"},{"w":"壮观","py":"zhuàng guān"}],"retell":["海上日出非常壮观。","太阳从海平面慢慢升起来。","金光洒满海面，美极了。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"日出","choices":["日出","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"海上日出","choices":["海上日出","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-19","title":"课文·记金华的双龙洞","ico":"🕳️","sub":"四年级下册","name":"记金华的双龙洞","pic":"🕳️","words":[{"w":"溶洞","py":"róng dòng"},{"w":"石钟乳","py":"shí zhōng rǔ"},{"w":"小船","py":"xiǎo chuán"},{"w":"泉水","py":"quán shuǐ"},{"w":"奇观","py":"qí guān"}],"retell":["双龙洞里的石钟乳千姿百态。","乘小船进洞，别有一番趣味。","大自然的鬼斧神工令人惊叹。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"溶洞","choices":["溶洞","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"记金华的双龙洞","choices":["记金华的双龙洞","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-20","title":"课文·囊萤夜读","ico":"🪲","sub":"四年级下册","name":"囊萤夜读","pic":"🪲","words":[{"w":"萤火虫","py":"yíng huǒ chóng"},{"w":"读书","py":"dú shū"},{"w":"勤奋","py":"qín fèn"},{"w":"夜晚","py":"yè wǎn"},{"w":"坚持","py":"jiān chí"}],"retell":["古人用萤火虫的光来读书。","他勤奋好学，坚持不懈。","我们要学习这种刻苦的精神。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"萤火虫","choices":["萤火虫","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"囊萤夜读","choices":["囊萤夜读","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-21","title":"课文·铁杵成针","ico":"🪡","sub":"四年级下册","name":"铁杵成针","pic":"🪡","words":[{"w":"铁杵","py":"tiě chǔ"},{"w":"磨针","py":"mó zhēn"},{"w":"坚持","py":"jiān chí"},{"w":"老婆婆","py":"lǎo pó po"},{"w":"毅力","py":"yì lì"}],"retell":["老婆婆把铁杵磨成细针。","只要功夫深，铁杵磨成针。","做事有毅力，就能成功。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"铁杵","choices":["铁杵","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"铁杵成针","choices":["铁杵成针","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-22","title":"课文·小英雄雨来","ico":"🌊","sub":"四年级下册","name":"小英雄雨来","pic":"🌊","words":[{"w":"雨来","py":"yǔ lái"},{"w":"游泳","py":"yóu yǒng"},{"w":"敌人","py":"dí rén"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"英雄","py":"yīng xióng"}],"retell":["雨来游泳本领高强。","面对敌人，他勇敢机智。","他是小英雄，保护了交通员。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"雨来","choices":["雨来","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"小英雄雨来","choices":["小英雄雨来","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-23","title":"课文·我们家的男子汉","ico":"👦","sub":"四年级下册","name":"我们家的男子汉","pic":"👦","words":[{"w":"男子汉","py":"nán zǐ hàn"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"独立","py":"dú lì"},{"w":"成长","py":"chéng zhǎng"},{"w":"弟弟","py":"dì di"}],"retell":["弟弟慢慢长大了。","他变得勇敢、独立。","他是我们家的男子汉。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"男子汉","choices":["男子汉","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"我们家的男子汉","choices":["我们家的男子汉","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-24","title":"课文·芦花鞋","ico":"👟","sub":"四年级下册","name":"芦花鞋","pic":"👟","words":[{"w":"芦花","py":"lú huā"},{"w":"鞋子","py":"xié zi"},{"w":"雪地","py":"xuě dì"},{"w":"温暖","py":"wēn nuǎn"},{"w":"善良","py":"shàn liáng"}],"retell":["青铜编了芦花鞋去卖。","雪地里，他把鞋给了需要的人。","善良的心比鞋子更温暖。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"芦花","choices":["芦花","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"芦花鞋","choices":["芦花鞋","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-26","title":"课文·黄继光","ico":"🎖️","sub":"四年级下册","name":"黄继光","pic":"🎖️","words":[{"w":"英雄","py":"yīng xióng"},{"w":"战场","py":"zhàn chǎng"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"牺牲","py":"xī shēng"},{"w":"祖国","py":"zǔ guó"}],"retell":["黄继光在战场上英勇战斗。","他用身体堵住敌人的枪口。","他的牺牲换来了胜利。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"英雄","choices":["英雄","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"黄继光","choices":["黄继光","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-27","title":"课文·挑山工","ico":"⛰️","sub":"四年级下册","name":"挑山工","pic":"⛰️","words":[{"w":"挑山工","py":"tiāo shān gōng"},{"w":"泰山","py":"tài shān"},{"w":"坚持","py":"jiān chí"},{"w":"汗水","py":"hàn shuǐ"},{"w":"毅力","py":"yì lì"}],"retell":["挑山工一步一步登上泰山。","他们走得慢，却从不停下。","坚持不懈就能到达山顶。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"挑山工","choices":["挑山工","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"挑山工","choices":["挑山工","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-28","title":"课文·宝葫芦的秘密","ico":"🎃","sub":"四年级下册","name":"宝葫芦的秘密","pic":"🎃","words":[{"w":"宝葫芦","py":"bǎo hú lu"},{"w":"愿望","py":"yuàn wàng"},{"w":"秘密","py":"mì mì"},{"w":"奶奶","py":"nǎi nai"},{"w":"故事","py":"gù shi"}],"retell":["奶奶讲了一个宝葫芦的故事。","宝葫芦能实现各种愿望。","可是靠宝贝不如靠自己的努力。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"宝葫芦","choices":["宝葫芦","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"宝葫芦的秘密","choices":["宝葫芦的秘密","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-30","title":"语文园地·词句段运用","ico":"🧺","sub":"四年级下册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"描写","py":"miáo xiě"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们怎样描写。","抓住特点，写得具体生动。","多读多练，写作会进步。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g4b-32","title":"语文园地·日积月累","ico":"📜","sub":"四年级下册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"理解","py":"lǐ jiě"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有许多好句子。","理解意思，再背下来。","平时多运用，记得更牢。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","乡下","天窗","桃花"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","乡下人家","天窗","三月桃花水"]}]},{"id":"zh-g5b-02","title":"课文·祖父的园子","ico":"🌻","sub":"五年级下册","name":"祖父的园子","pic":"🌻","words":[{"w":"园子","py":"yuán zi"},{"w":"祖父","py":"zǔ fù"},{"w":"自由","py":"zì yóu"},{"w":"花草","py":"huā cǎo"},{"w":"童年","py":"tóng nián"}],"retell":["祖父的园子里什么都有。","我在园子里自由快乐地玩耍。","园子是童年最美好的回忆。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"园子","choices":["园子","月亮","梅花","诸葛亮"]},{"q":"这一课的名字是？","answer":"祖父的园子","choices":["祖父的园子","月是故乡明","梅花魂","草船借箭"]}]},{"id":"zh-g5b-03","title":"课文·月是故乡明","ico":"🌙","sub":"五年级下册","name":"月是故乡明","pic":"🌙","words":[{"w":"月亮","py":"yuè liang"},{"w":"故乡","py":"gù xiāng"},{"w":"思念","py":"sī niàn"},{"w":"童年","py":"tóng nián"},{"w":"回忆","py":"huí yì"}],"retell":["故乡的月亮最明亮。","月亮勾起对故乡的思念。","童年在故乡的时光难忘。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"月亮","choices":["月亮","园子","梅花","诸葛亮"]},{"q":"这一课的名字是？","answer":"月是故乡明","choices":["月是故乡明","祖父的园子","梅花魂","草船借箭"]}]},{"id":"zh-g5b-04","title":"课文·梅花魂","ico":"🌸","sub":"五年级下册","name":"梅花魂","pic":"🌸","words":[{"w":"梅花","py":"méi huā"},{"w":"外祖父","py":"wài zǔ fù"},{"w":"思乡","py":"sī xiāng"},{"w":"品格","py":"pǐn gé"},{"w":"祖国","py":"zǔ guó"}],"retell":["外祖父最爱梅花。","梅花不畏严寒，品格高洁。","梅花寄托着对祖国的思念。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"梅花","choices":["梅花","园子","月亮","诸葛亮"]},{"q":"这一课的名字是？","answer":"梅花魂","choices":["梅花魂","祖父的园子","月是故乡明","草船借箭"]}]},{"id":"zh-g5b-05","title":"课文·草船借箭","ico":"⛵","sub":"五年级下册","name":"草船借箭","pic":"⛵","words":[{"w":"诸葛亮","py":"zhū gě liàng"},{"w":"草船","py":"cǎo chuán"},{"w":"借箭","py":"jiè jiàn"},{"w":"智慧","py":"zhì huì"},{"w":"大雾","py":"dà wù"}],"retell":["诸葛亮用草船向曹操借箭。","大雾中，草船满载箭支而归。","诸葛亮的智慧令人佩服。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"诸葛亮","choices":["诸葛亮","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"草船借箭","choices":["草船借箭","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-06","title":"课文·景阳冈","ico":"🐯","sub":"五年级下册","name":"景阳冈","pic":"🐯","words":[{"w":"武松","py":"wǔ sōng"},{"w":"老虎","py":"lǎo hǔ"},{"w":"山冈","py":"shān gāng"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"打虎","py":"dǎ hǔ"}],"retell":["武松在景阳冈遇到了老虎。","他勇敢地和老虎搏斗。","武松打虎的故事家喻户晓。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"武松","choices":["武松","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"景阳冈","choices":["景阳冈","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-07","title":"课文·猴王出世","ico":"🐒","sub":"五年级下册","name":"猴王出世","pic":"🐒","words":[{"w":"石猴","py":"shí hóu"},{"w":"花果山","py":"huā guǒ shān"},{"w":"水帘洞","py":"shuǐ lián dòng"},{"w":"猴王","py":"hóu wáng"},{"w":"勇敢","py":"yǒng gǎn"}],"retell":["石猴发现了水帘洞。","众猴拜它为王。","猴王出世，开启了传奇故事。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"石猴","choices":["石猴","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"猴王出世","choices":["猴王出世","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-08","title":"课文·红楼春趣","ico":"🪁","sub":"五年级下册","name":"红楼春趣","pic":"🪁","words":[{"w":"风筝","py":"fēng zheng"},{"w":"春天","py":"chūn tiān"},{"w":"园子","py":"yuán zi"},{"w":"欢笑","py":"huān xiào"},{"w":"游戏","py":"yóu xì"}],"retell":["春天里，大家在园子里放风筝。","风筝飞上天空，欢声笑语。","春天的游戏充满乐趣。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"风筝","choices":["风筝","雪花","月亮","梅花"]},{"q":"这一课的名字是？","answer":"红楼春趣","choices":["红楼春趣","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-10","title":"课文·青山处处埋忠骨","ico":"🇨🇳","sub":"五年级下册","name":"青山处处埋忠骨","pic":"🇨🇳","words":[{"w":"毛主席","py":"máo zhǔ xí"},{"w":"儿子","py":"ér zi"},{"w":"朝鲜","py":"cháo xiǎn"},{"w":"牺牲","py":"xī shēng"},{"w":"胸怀","py":"xiōng huái"}],"retell":["毛主席的儿子牺牲在朝鲜战场。","主席强忍悲痛，决定让儿子葬在朝鲜。","伟人的胸怀令人敬佩。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"毛主席","choices":["毛主席","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"青山处处埋忠骨","choices":["青山处处埋忠骨","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-11","title":"课文·军神","ico":"🎖️","sub":"五年级下册","name":"军神","pic":"🎖️","words":[{"w":"刘伯承","py":"liú bó chéng"},{"w":"手术","py":"shǒu shù"},{"w":"坚强","py":"jiān qiáng"},{"w":"意志","py":"yì zhì"},{"w":"军神","py":"jūn shén"}],"retell":["刘伯承做眼部手术时拒绝麻醉。","他意志坚强，忍受剧痛。","医生称他为军神。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"刘伯承","choices":["刘伯承","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"军神","choices":["军神","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-12","title":"课文·清贫","ico":"🌱","sub":"五年级下册","name":"清贫","pic":"🌱","words":[{"w":"方志敏","py":"fāng zhì mǐn"},{"w":"清贫","py":"qīng pín"},{"w":"廉洁","py":"lián jié"},{"w":"信仰","py":"xìn yǎng"},{"w":"品格","py":"pǐn gé"}],"retell":["方志敏一生清贫廉洁。","他把钱都用在革命事业上。","清贫的品格令人敬仰。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"方志敏","choices":["方志敏","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"清贫","choices":["清贫","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-13","title":"课文·人物描写一组","ico":"✍️","sub":"五年级下册","name":"人物描写一组","pic":"✍️","words":[{"w":"人物","py":"rén wù"},{"w":"描写","py":"miáo xiě"},{"w":"动作","py":"dòng zuò"},{"w":"神态","py":"shén tài"},{"w":"性格","py":"xìng gé"}],"retell":["描写人物要抓住特点。","动作、语言、神态都能表现性格。","生动的描写让人物活起来。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"人物","choices":["人物","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"人物描写一组","choices":["人物描写一组","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-14","title":"课文·刷子李","ico":"🖌️","sub":"五年级下册","name":"刷子李","pic":"🖌️","words":[{"w":"刷子李","py":"shuā zi lǐ"},{"w":"粉刷","py":"fěn shuā"},{"w":"本领","py":"běn lǐng"},{"w":"规矩","py":"guī ju"},{"w":"技艺","py":"jì yì"}],"retell":["刷子李刷墙本领高强。","他刷过的墙平整光滑，不掉一点浆。","高超的技艺来自刻苦练习。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"刷子李","choices":["刷子李","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"刷子李","choices":["刷子李","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-15","title":"课文·自相矛盾","ico":"🛡️","sub":"五年级下册","name":"自相矛盾","pic":"🛡️","words":[{"w":"盾牌","py":"dùn pái"},{"w":"长矛","py":"cháng máo"},{"w":"夸口","py":"kuā kǒu"},{"w":"矛盾","py":"máo dùn"},{"w":"道理","py":"dào lǐ"}],"retell":["卖矛和盾的人夸口说都最厉害。","用他的矛刺他的盾，结果自相矛盾。","说话做事要前后一致。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"盾牌","choices":["盾牌","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"自相矛盾","choices":["自相矛盾","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-16","title":"课文·田忌赛马","ico":"🐴","sub":"五年级下册","name":"田忌赛马","pic":"🐴","words":[{"w":"赛马","py":"sài mǎ"},{"w":"田忌","py":"tián jì"},{"w":"孙膑","py":"sūn bìn"},{"w":"策略","py":"cè lüè"},{"w":"智慧","py":"zhì huì"}],"retell":["田忌赛马总是输。","孙膑调整马的出场顺序，赢得了比赛。","善于谋划，才能取胜。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"赛马","choices":["赛马","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"田忌赛马","choices":["田忌赛马","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-17","title":"课文·跳水","ico":"🚢","sub":"五年级下册","name":"跳水","pic":"🚢","words":[{"w":"船长","py":"chuán zhǎng"},{"w":"孩子","py":"hái zi"},{"w":"桅杆","py":"wéi gān"},{"w":"机智","py":"jī zhì"},{"w":"危险","py":"wēi xiǎn"}],"retell":["孩子爬上桅杆，处境危险。","船长机智地命令他跳水。","冷静果断救了孩子的命。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"船长","choices":["船长","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"跳水","choices":["跳水","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-19","title":"课文·威尼斯的小艇","ico":"🛶","sub":"五年级下册","name":"威尼斯的小艇","pic":"🛶","words":[{"w":"威尼斯","py":"wēi ní sī"},{"w":"小艇","py":"xiǎo tǐng"},{"w":"河道","py":"hé dào"},{"w":"船夫","py":"chuán fū"},{"w":"夜晚","py":"yè wǎn"}],"retell":["威尼斯是水上城市。","小艇是主要的交通工具。","夜晚的威尼斯安静美丽。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"威尼斯","choices":["威尼斯","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"威尼斯的小艇","choices":["威尼斯的小艇","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-20","title":"课文·牧场之国","ico":"🐄","sub":"五年级下册","name":"牧场之国","pic":"🐄","words":[{"w":"牧场","py":"mù chǎng"},{"w":"奶牛","py":"nǎi niú"},{"w":"草原","py":"cǎo yuán"},{"w":"宁静","py":"níng jìng"},{"w":"荷兰","py":"hé lán"}],"retell":["荷兰是牧场之国。","奶牛在草原上悠闲吃草。","牧场的宁静让人心旷神怡。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"牧场","choices":["牧场","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"牧场之国","choices":["牧场之国","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-21","title":"课文·金字塔","ico":"🔺","sub":"五年级下册","name":"金字塔","pic":"🔺","words":[{"w":"金字塔","py":"jīn zì tǎ"},{"w":"埃及","py":"āi jí"},{"w":"古老","py":"gǔ lǎo"},{"w":"建筑","py":"jiàn zhù"},{"w":"奇迹","py":"qí jì"}],"retell":["金字塔是古埃及的建筑。","它高大雄伟，历经千年。","金字塔是世界建筑的奇迹。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"金字塔","choices":["金字塔","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"金字塔","choices":["金字塔","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-22","title":"课文·手指","ico":"🖐️","sub":"五年级下册","name":"手指","pic":"🖐️","words":[{"w":"手指","py":"shǒu zhǐ"},{"w":"团结","py":"tuán jié"},{"w":"合作","py":"hé zuò"},{"w":"本领","py":"běn lǐng"},{"w":"道理","py":"dào lǐ"}],"retell":["五根手指各有长短。","团结合作，才能做成大事。","手指的故事告诉我们团结的重要。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"手指","choices":["手指","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"手指","choices":["手指","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-23","title":"课文·童年的发现","ico":"🔭","sub":"五年级下册","name":"童年的发现","pic":"🔭","words":[{"w":"发现","py":"fā xiàn"},{"w":"胚胎","py":"pēi tāi"},{"w":"想象","py":"xiǎng xiàng"},{"w":"童年","py":"tóng nián"},{"w":"探索","py":"tàn suǒ"}],"retell":["童年时我发现了胚胎发育的规律。","大胆想象，勇于探索。","发现的快乐让人难忘。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"发现","choices":["发现","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"童年的发现","choices":["童年的发现","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-25","title":"语文园地·词句段运用","ico":"🧺","sub":"五年级下册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"描写","py":"miáo xiě"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们描写人物。","抓住动作和语言，人物更生动。","多读多写，进步更快。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g5b-27","title":"语文园地·日积月累","ico":"📜","sub":"五年级下册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"理解","py":"lǐ jiě"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有许多好句子。","理解意思，再背下来。","写作文时恰当运用。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","园子","月亮","梅花"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","祖父的园子","月是故乡明","梅花魂"]}]},{"id":"zh-g6a-01","title":"课文·草原","ico":"🐎","sub":"六年级上册","name":"草原","pic":"🐎","words":[{"w":"草原","py":"cǎo yuán"},{"w":"蒙古","py":"měng gǔ"},{"w":"羊群","py":"yáng qún"},{"w":"热情","py":"rè qíng"},{"w":"风景","py":"fēng jǐng"}],"retell":["草原一碧千里，羊群像白云。","蒙古族同胞热情好客。","草原的风景美不胜收。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"草原","choices":["草原","丁香","花朵","长征"]},{"q":"这一课的名字是？","answer":"草原","choices":["草原","丁香结","花之歌","七律·长征"]}]},{"id":"zh-g6a-02","title":"课文·丁香结","ico":"🌸","sub":"六年级上册","name":"丁香结","pic":"🌸","words":[{"w":"丁香","py":"dīng xiāng"},{"w":"花苞","py":"huā bāo"},{"w":"忧愁","py":"yōu chóu"},{"w":"人生","py":"rén shēng"},{"w":"感悟","py":"gǎn wù"}],"retell":["丁香花苞像一个个小结。","人生也有解不开的结。","看开一些，生活会更美好。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"丁香","choices":["丁香","草原","花朵","长征"]},{"q":"这一课的名字是？","answer":"丁香结","choices":["丁香结","草原","花之歌","七律·长征"]}]},{"id":"zh-g6a-04","title":"课文·花之歌","ico":"🌼","sub":"六年级上册","name":"花之歌","pic":"🌼","words":[{"w":"花朵","py":"huā duǒ"},{"w":"大自然","py":"dà zì rán"},{"w":"星星","py":"xīng xing"},{"w":"梦想","py":"mèng xiǎng"},{"w":"诗歌","py":"shī gē"}],"retell":["花是大自然的话语。","花儿向着星星和阳光开放。","诗歌赞美花的美丽与梦想。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"花朵","choices":["花朵","草原","丁香","长征"]},{"q":"这一课的名字是？","answer":"花之歌","choices":["花之歌","草原","丁香结","七律·长征"]}]},{"id":"zh-g6a-05","title":"课文·七律·长征","ico":"🇨🇳","sub":"六年级上册","name":"七律·长征","pic":"🇨🇳","words":[{"w":"长征","py":"cháng zhēng"},{"w":"红军","py":"hóng jūn"},{"w":"雪山","py":"xuě shān"},{"w":"草地","py":"cǎo dì"},{"w":"胜利","py":"shèng lì"}],"retell":["红军长征历经千难万险。","翻雪山，过草地，终于胜利。","长征精神永远激励我们。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"长征","choices":["长征","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"七律·长征","choices":["七律·长征","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-06","title":"课文·狼牙山五壮士","ico":"🎖️","sub":"六年级上册","name":"狼牙山五壮士","pic":"🎖️","words":[{"w":"壮士","py":"zhuàng shì"},{"w":"敌人","py":"dí rén"},{"w":"悬崖","py":"xuán yá"},{"w":"牺牲","py":"xī shēng"},{"w":"英雄","py":"yīng xióng"}],"retell":["五位壮士把敌人引上狼牙山。","他们英勇战斗，跳下悬崖。","壮士们的牺牲换来了胜利。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"壮士","choices":["壮士","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"狼牙山五壮士","choices":["狼牙山五壮士","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-07","title":"课文·开国大典","ico":"🇨🇳","sub":"六年级上册","name":"开国大典","pic":"🇨🇳","words":[{"w":"开国","py":"kāi guó"},{"w":"典礼","py":"diǎn lǐ"},{"w":"天安门","py":"tiān ān mén"},{"w":"国旗","py":"guó qí"},{"w":"欢呼","py":"huān hū"}],"retell":["开国大典在天安门广场举行。","五星红旗升起，人们欢呼雀跃。","新中国从此站起来了。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"开国","choices":["开国","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"开国大典","choices":["开国大典","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-08","title":"课文·灯光","ico":"💡","sub":"六年级上册","name":"灯光","pic":"💡","words":[{"w":"灯光","py":"dēng guāng"},{"w":"战场","py":"zhàn chǎng"},{"w":"牺牲","py":"xī shēng"},{"w":"幸福","py":"xìng fú"},{"w":"铭记","py":"míng jì"}],"retell":["战场上，战士为了灯光而牺牲。","今天的幸福生活来之不易。","我们要铭记先烈的付出。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"灯光","choices":["灯光","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"灯光","choices":["灯光","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-10","title":"课文·竹节人","ico":"🎋","sub":"六年级上册","name":"竹节人","pic":"🎋","words":[{"w":"竹节人","py":"zhú jié rén"},{"w":"玩具","py":"wán jù"},{"w":"童年","py":"tóng nián"},{"w":"老师","py":"lǎo shī"},{"w":"快乐","py":"kuài lè"}],"retell":["竹节人是童年的玩具。","我们做竹节人，斗竹节人。","小小的玩具带来大大的快乐。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"竹节人","choices":["竹节人","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"竹节人","choices":["竹节人","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-11","title":"课文·宇宙生命之谜","ico":"🌌","sub":"六年级上册","name":"宇宙生命之谜","pic":"🌌","words":[{"w":"宇宙","py":"yǔ zhòu"},{"w":"生命","py":"shēng mìng"},{"w":"地球","py":"dì qiú"},{"w":"探索","py":"tàn suǒ"},{"w":"科学","py":"kē xué"}],"retell":["宇宙中还有其他生命吗？","科学家不断探索这个谜。","地球是目前已知的生命家园。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"宇宙","choices":["宇宙","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"宇宙生命之谜","choices":["宇宙生命之谜","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-12","title":"课文·故宫博物院","ico":"🏯","sub":"六年级上册","name":"故宫博物院","pic":"🏯","words":[{"w":"故宫","py":"gù gōng"},{"w":"宫殿","py":"gōng diàn"},{"w":"建筑","py":"jiàn zhù"},{"w":"历史","py":"lì shǐ"},{"w":"文化","py":"wén huà"}],"retell":["故宫是明清两代的皇宫。","它建筑宏伟，文物众多。","故宫是中华文化的瑰宝。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"故宫","choices":["故宫","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"故宫博物院","choices":["故宫博物院","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-13","title":"课文·桥","ico":"🌉","sub":"六年级上册","name":"桥","pic":"🌉","words":[{"w":"老汉","py":"lǎo hàn"},{"w":"洪水","py":"hóng shuǐ"},{"w":"木桥","py":"mù qiáo"},{"w":"牺牲","py":"xī shēng"},{"w":"党员","py":"dǎng yuán"}],"retell":["洪水来了，老汉指挥村民过桥。","他把生的希望留给别人。","老汉是真正的共产党员。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"老汉","choices":["老汉","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"桥","choices":["桥","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-14","title":"课文·穷人","ico":"🏠","sub":"六年级上册","name":"穷人","pic":"🏠","words":[{"w":"渔夫","py":"yú fū"},{"w":"桑娜","py":"sāng nà"},{"w":"孤儿","py":"gū ér"},{"w":"善良","py":"shàn liáng"},{"w":"贫穷","py":"pín qióng"}],"retell":["渔夫和桑娜收养了邻居的孤儿。","他们虽然贫穷，却心地善良。","善良比财富更珍贵。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"渔夫","choices":["渔夫","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"穷人","choices":["穷人","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-15","title":"课文·在柏林","ico":"🚂","sub":"六年级上册","name":"在柏林","pic":"🚂","words":[{"w":"火车","py":"huǒ chē"},{"w":"老人","py":"lǎo rén"},{"w":"战争","py":"zhàn zhēng"},{"w":"儿子","py":"ér zi"},{"w":"悲伤","py":"bēi shāng"}],"retell":["火车上，一对老人神情悲伤。","他们的儿子都死在战场上。","战争给人们带来无尽痛苦。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"火车","choices":["火车","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"在柏林","choices":["在柏林","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-17","title":"课文·伯牙鼓琴","ico":"🎵","sub":"六年级上册","name":"伯牙鼓琴","pic":"🎵","words":[{"w":"伯牙","py":"bó yá"},{"w":"子期","py":"zǐ qī"},{"w":"知音","py":"zhī yīn"},{"w":"琴声","py":"qín shēng"},{"w":"友谊","py":"yǒu yì"}],"retell":["伯牙弹琴，子期能听懂他的心声。","子期去世后，伯牙不再弹琴。","知音难觅，友谊珍贵。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"伯牙","choices":["伯牙","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"伯牙鼓琴","choices":["伯牙鼓琴","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-18","title":"课文·书戴嵩画牛","ico":"🐂","sub":"六年级上册","name":"书戴嵩画牛","pic":"🐂","words":[{"w":"牧童","py":"mù tóng"},{"w":"画牛","py":"huà niú"},{"w":"尾巴","py":"wěi ba"},{"w":"观察","py":"guān chá"},{"w":"真实","py":"zhēn shí"}],"retell":["牧童指出画中牛尾巴的错误。","斗牛时牛尾巴是夹着的。","观察生活，才能画得真实。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"牧童","choices":["牧童","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"书戴嵩画牛","choices":["书戴嵩画牛","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-19","title":"课文·少年闰土","ico":"🌙","sub":"六年级上册","name":"少年闰土","pic":"🌙","words":[{"w":"闰土","py":"rùn tǔ"},{"w":"西瓜","py":"xī guā"},{"w":"猹","py":"chá"},{"w":"月亮","py":"yuè liang"},{"w":"朋友","py":"péng you"}],"retell":["少年闰土在瓜地里刺猹。","他见多识广，活泼勇敢。","闰土是我童年的好朋友。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"闰土","choices":["闰土","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"少年闰土","choices":["少年闰土","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-20","title":"课文·好的故事","ico":"🌊","sub":"六年级上册","name":"好的故事","pic":"🌊","words":[{"w":"梦境","py":"mèng jìng"},{"w":"小船","py":"xiǎo chuán"},{"w":"山水","py":"shān shuǐ"},{"w":"美好","py":"měi hǎo"},{"w":"向往","py":"xiàng wǎng"}],"retell":["梦里乘着小船，山水如画。","好的故事寄托着美好的向往。","梦醒后，依然回味无穷。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"梦境","choices":["梦境","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"好的故事","choices":["好的故事","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-21","title":"课文·我的伯父鲁迅先生","ico":"✍️","sub":"六年级上册","name":"我的伯父鲁迅先生","pic":"✍️","words":[{"w":"鲁迅","py":"lǔ xùn"},{"w":"伯父","py":"bó fù"},{"w":"救助","py":"jiù zhù"},{"w":"车夫","py":"chē fū"},{"w":"敬爱","py":"jìng ài"}],"retell":["伯父鲁迅先生关心他人。","他救助受伤的车夫。","他为自己想得少，为别人想得多。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"鲁迅","choices":["鲁迅","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"我的伯父鲁迅先生","choices":["我的伯父鲁迅先生","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-22","title":"课文·有的人","ico":"🌱","sub":"六年级上册","name":"有的人","pic":"🌱","words":[{"w":"鲁迅","py":"lǔ xùn"},{"w":"人民","py":"rén mín"},{"w":"奉献","py":"fèng xiàn"},{"w":"纪念","py":"jì niàn"},{"w":"品格","py":"pǐn gé"}],"retell":["有的人活着，人民却死了。","有的人死了，他还活着。","为人民奉献的人永远被纪念。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"鲁迅","choices":["鲁迅","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"有的人","choices":["有的人","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-24","title":"课文·月光曲","ico":"🎹","sub":"六年级上册","name":"月光曲","pic":"🎹","words":[{"w":"贝多芬","py":"bèi duō fēn"},{"w":"月光","py":"yuè guāng"},{"w":"钢琴","py":"gāng qín"},{"w":"盲姑娘","py":"máng gū niang"},{"w":"音乐","py":"yīn yuè"}],"retell":["贝多芬为盲姑娘弹奏钢琴。","月光曲如月光洒满大地。","音乐能温暖人心。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"贝多芬","choices":["贝多芬","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"月光曲","choices":["月光曲","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-25","title":"课文·京剧趣谈","ico":"🎭","sub":"六年级上册","name":"京剧趣谈","pic":"🎭","words":[{"w":"京剧","py":"jīng jù"},{"w":"脸谱","py":"liǎn pǔ"},{"w":"马鞭","py":"mǎ biān"},{"w":"舞台","py":"wǔ tái"},{"w":"艺术","py":"yì shù"}],"retell":["京剧是中国的国粹。","脸谱、马鞭都有讲究。","京剧艺术趣味无穷。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"京剧","choices":["京剧","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"京剧趣谈","choices":["京剧趣谈","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-27","title":"语文园地·词句段运用","ico":"🧺","sub":"六年级上册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"修辞","py":"xiū cí"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们品味语言。","好的修辞让表达更生动。","多读多写，语言会更优美。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","草原","丁香结","花之歌"]}]},{"id":"zh-g6a-29","title":"语文园地·日积月累","ico":"📜","sub":"六年级上册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"理解","py":"lǐ jiě"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有许多好句子。","理解意思，再背下来。","写作文时恰当运用。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","草原","丁香","花朵"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","草原","丁香结","花之歌"]}]},{"id":"zh-g6b-01","title":"课文·北京的春节","ico":"🧧","sub":"六年级下册","name":"北京的春节","pic":"🧧","words":[{"w":"春节","py":"chūn jié"},{"w":"腊八","py":"là bā"},{"w":"鞭炮","py":"biān pào"},{"w":"庙会","py":"miào huì"},{"w":"热闹","py":"rè nao"}],"retell":["北京的春节从腊八开始热闹起来。","除夕吃团圆饭，放鞭炮。","春节是中华民族最重要的节日。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"春节","choices":["春节","腊八粥","藏戏","荒岛"]},{"q":"这一课的名字是？","answer":"北京的春节","choices":["北京的春节","腊八粥","藏戏","鲁滨逊漂流记"]}]},{"id":"zh-g6b-02","title":"课文·腊八粥","ico":"🍲","sub":"六年级下册","name":"腊八粥","pic":"🍲","words":[{"w":"腊八粥","py":"là bā zhōu"},{"w":"八儿","py":"bā ér"},{"w":"等待","py":"děng dài"},{"w":"香甜","py":"xiāng tián"},{"w":"童年","py":"tóng nián"}],"retell":["八儿等着吃腊八粥。","粥熬得香甜软糯。","腊八粥里有童年的味道。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"腊八粥","choices":["腊八粥","春节","藏戏","荒岛"]},{"q":"这一课的名字是？","answer":"腊八粥","choices":["腊八粥","北京的春节","藏戏","鲁滨逊漂流记"]}]},{"id":"zh-g6b-04","title":"课文·藏戏","ico":"🎭","sub":"六年级下册","name":"藏戏","pic":"🎭","words":[{"w":"藏戏","py":"zàng xì"},{"w":"面具","py":"miàn jù"},{"w":"唐东杰布","py":"táng dōng jié bù"},{"w":"传承","py":"chuán chéng"},{"w":"艺术","py":"yì shù"}],"retell":["藏戏戴着面具表演。","唐东杰布开创了藏戏。","藏戏是民族艺术的瑰宝。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"藏戏","choices":["藏戏","春节","腊八粥","荒岛"]},{"q":"这一课的名字是？","answer":"藏戏","choices":["藏戏","北京的春节","腊八粥","鲁滨逊漂流记"]}]},{"id":"zh-g6b-05","title":"课文·鲁滨逊漂流记","ico":"🏝️","sub":"六年级下册","name":"鲁滨逊漂流记","pic":"🏝️","words":[{"w":"荒岛","py":"huāng dǎo"},{"w":"生存","py":"shēng cún"},{"w":"勇气","py":"yǒng qì"},{"w":"坚持","py":"jiān chí"},{"w":"智慧","py":"zhì huì"}],"retell":["鲁滨逊漂流到荒岛上。","他靠智慧和勇气生存下来。","坚持不懈，终能获救。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"荒岛","choices":["荒岛","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"鲁滨逊漂流记","choices":["鲁滨逊漂流记","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-06","title":"课文·骑鹅旅行记","ico":"🪿","sub":"六年级下册","name":"骑鹅旅行记","pic":"🪿","words":[{"w":"尼尔斯","py":"ní ěr sī"},{"w":"大鹅","py":"dà é"},{"w":"旅行","py":"lǚ xíng"},{"w":"成长","py":"chéng zhǎng"},{"w":"善良","py":"shàn liáng"}],"retell":["尼尔斯骑着大鹅去旅行。","旅途中他学会了善良和勇敢。","旅行让他成长。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"尼尔斯","choices":["尼尔斯","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"骑鹅旅行记","choices":["骑鹅旅行记","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-07","title":"课文·汤姆·索亚历险记","ico":"🗺️","sub":"六年级下册","name":"汤姆·索亚历险记","pic":"🗺️","words":[{"w":"汤姆","py":"tāng mǔ"},{"w":"历险","py":"lì xiǎn"},{"w":"山洞","py":"shān dòng"},{"w":"勇敢","py":"yǒng gǎn"},{"w":"机智","py":"jī zhì"}],"retell":["汤姆在山洞里历险。","他勇敢机智，找到了出路。","历险故事惊险有趣。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"汤姆","choices":["汤姆","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"汤姆·索亚历险记","choices":["汤姆·索亚历险记","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-08","title":"课文·匆匆","ico":"⏰","sub":"六年级下册","name":"匆匆","pic":"⏰","words":[{"w":"时间","py":"shí jiān"},{"w":"匆匆","py":"cōng cōng"},{"w":"珍惜","py":"zhēn xī"},{"w":"日子","py":"rì zi"},{"w":"感悟","py":"gǎn wù"}],"retell":["时间匆匆流逝。","日子一去不复返。","我们要珍惜每一天。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"时间","choices":["时间","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"匆匆","choices":["匆匆","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-09","title":"课文·那个星期天","ico":"🌞","sub":"六年级下册","name":"那个星期天","pic":"🌞","words":[{"w":"星期天","py":"xīng qī tiān"},{"w":"母亲","py":"mǔ qīn"},{"w":"等待","py":"děng dài"},{"w":"失望","py":"shī wàng"},{"w":"成长","py":"chéng zhǎng"}],"retell":["那个星期天，我盼着母亲带我出去。","等了一天，却没能成行。","失望中，我慢慢长大。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"星期天","choices":["星期天","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"那个星期天","choices":["那个星期天","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-11","title":"课文·十六年前的回忆","ico":"📖","sub":"六年级下册","name":"十六年前的回忆","pic":"📖","words":[{"w":"李大钊","py":"lǐ dà zhāo"},{"w":"父亲","py":"fù qīn"},{"w":"敌人","py":"dí rén"},{"w":"坚贞","py":"jiān zhēn"},{"w":"回忆","py":"huí yì"}],"retell":["李大钊被敌人逮捕，坚贞不屈。","女儿回忆起十六年前的往事。","革命先烈的精神永存。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"李大钊","choices":["李大钊","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"十六年前的回忆","choices":["十六年前的回忆","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-12","title":"课文·董存瑞舍生炸暗堡","ico":"🎖️","sub":"六年级下册","name":"董存瑞舍生炸暗堡","pic":"🎖️","words":[{"w":"董存瑞","py":"dǒng cún ruì"},{"w":"暗堡","py":"àn bǎo"},{"w":"炸药包","py":"zhà yào bāo"},{"w":"牺牲","py":"xī shēng"},{"w":"英雄","py":"yīng xióng"}],"retell":["董存瑞手托炸药包，炸毁暗堡。","他用生命换来了胜利。","英雄的事迹永远被铭记。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"董存瑞","choices":["董存瑞","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"董存瑞舍生炸暗堡","choices":["董存瑞舍生炸暗堡","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-13","title":"课文·为人民服务","ico":"🇨🇳","sub":"六年级下册","name":"为人民服务","pic":"🇨🇳","words":[{"w":"人民","py":"rén mín"},{"w":"服务","py":"fú wù"},{"w":"意义","py":"yì yì"},{"w":"团结","py":"tuán jié"},{"w":"奋斗","py":"fèn dòu"}],"retell":["为人民服务是我们的宗旨。","人固有一死，或重于泰山。","我们要全心全意为人民服务。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"人民","choices":["人民","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"为人民服务","choices":["为人民服务","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-14","title":"课文·金色的鱼钩","ico":"🎣","sub":"六年级下册","name":"金色的鱼钩","pic":"🎣","words":[{"w":"老班长","py":"lǎo bān zhǎng"},{"w":"鱼钩","py":"yú gōu"},{"w":"草地","py":"cǎo dì"},{"w":"牺牲","py":"xī shēng"},{"w":"铭记","py":"míng jì"}],"retell":["老班长在草地上钓鱼给战士吃。","他自己却饿得牺牲了。","金色的鱼钩闪耀着光芒。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"老班长","choices":["老班长","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"金色的鱼钩","choices":["金色的鱼钩","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-16","title":"课文·学弈","ico":"♟️","sub":"六年级下册","name":"学弈","pic":"♟️","words":[{"w":"下棋","py":"xià qí"},{"w":"专心","py":"zhuān xīn"},{"w":"学习","py":"xué xí"},{"w":"态度","py":"tài dù"},{"w":"道理","py":"dào lǐ"}],"retell":["两个人学下棋，一个专心，一个分心。","学习态度决定学习效果。","专心致志才能学好。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"下棋","choices":["下棋","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"学弈","choices":["学弈","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-17","title":"课文·两小儿辩日","ico":"☀️","sub":"六年级下册","name":"两小儿辩日","pic":"☀️","words":[{"w":"太阳","py":"tài yáng"},{"w":"辩论","py":"biàn lùn"},{"w":"孔子","py":"kǒng zǐ"},{"w":"观察","py":"guān chá"},{"w":"思考","py":"sī kǎo"}],"retell":["两个孩子争论太阳远近。","孔子也不能判断谁对谁错。","善于观察思考，敢于质疑。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"太阳","choices":["太阳","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"两小儿辩日","choices":["两小儿辩日","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-18","title":"课文·真理诞生于一百个问号之后","ico":"❓","sub":"六年级下册","name":"真理诞生于一百个问号之后","pic":"❓","words":[{"w":"真理","py":"zhēn lǐ"},{"w":"问号","py":"wèn hào"},{"w":"发现","py":"fā xiàn"},{"w":"探索","py":"tàn suǒ"},{"w":"科学","py":"kē xué"}],"retell":["真理诞生于一百个问号之后。","善于提问，勇于探索。","科学发现来自细心观察。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"真理","choices":["真理","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"真理诞生于一百个问号之后","choices":["真理诞生于一百个问号之后","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-19","title":"课文·表里的生物","ico":"⌚","sub":"六年级下册","name":"表里的生物","pic":"⌚","words":[{"w":"手表","py":"shǒu biǎo"},{"w":"声音","py":"shēng yīn"},{"w":"好奇","py":"hào qí"},{"w":"探索","py":"tàn suǒ"},{"w":"童年","py":"tóng nián"}],"retell":["小时候以为表里有个生物。","打开表，才发现是齿轮在响。","好奇心引领我们探索世界。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"手表","choices":["手表","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"表里的生物","choices":["表里的生物","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-21","title":"课文·他们那时候多有趣啊","ico":"📚","sub":"六年级下册","name":"他们那时候多有趣啊","pic":"📚","words":[{"w":"未来","py":"wèi lái"},{"w":"学校","py":"xué xiào"},{"w":"机器人","py":"jī qì rén"},{"w":"读书","py":"dú shū"},{"w":"想象","py":"xiǎng xiàng"}],"retell":["未来的孩子想象过去的学校。","那时候大家一起上课，多有趣啊。","想象让未来充满可能。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"未来","choices":["未来","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"他们那时候多有趣啊","choices":["他们那时候多有趣啊","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-23","title":"语文园地·词句段运用","ico":"🧺","sub":"六年级下册","name":"语文园地·词句段运用","pic":"🧺","words":[{"w":"词句","py":"cí jù"},{"w":"段落","py":"duàn luò"},{"w":"修辞","py":"xiū cí"},{"w":"仿写","py":"fǎng xiě"},{"w":"积累","py":"jī lěi"}],"retell":["语文园地教我们品味语言。","好的修辞让表达更生动。","多读多写，语言会更优美。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"词句","choices":["词句","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"语文园地·词句段运用","choices":["语文园地·词句段运用","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g6b-25","title":"语文园地·日积月累","ico":"📜","sub":"六年级下册","name":"语文园地·日积月累","pic":"📜","words":[{"w":"积累","py":"jī lěi"},{"w":"名言","py":"míng yán"},{"w":"背诵","py":"bèi sòng"},{"w":"理解","py":"lǐ jiě"},{"w":"运用","py":"yùn yòng"}],"retell":["日积月累里有许多好句子。","理解意思，再背下来。","写作文时恰当运用。"],"quiz":[{"q":"哪个词是这一课的生字词？","answer":"积累","choices":["积累","春节","腊八粥","藏戏"]},{"q":"这一课的名字是？","answer":"语文园地·日积月累","choices":["语文园地·日积月累","北京的春节","腊八粥","藏戏"]}]},{"id":"zh-g5a-03","title":"1 桂花雨","ico":"🌼","sub":"五年级上册 · 第一单元","name":"桂花雨","pic":"🌼","words":[{"w":"桂花","py":"guì huā"},{"w":"香气","py":"xiāng qì"},{"w":"摇落","py":"yáo luò"},{"w":"故乡","py":"gù xiāng"},{"w":"思念","py":"sī niàn"}],"retell":["秋天桂花开放，香气飘满整个院子。","孩子们摇动桂花树，花瓣像雨点一样落下。","长大以后，桂花香常让人想起故乡。"],"quiz":[{"q":"“桂花雨”指的是什么？","answer":"桂花像雨一样落下","choices":["桂花像雨一样落下","下了一场大雨","桂花树被雨冲倒","雨里有桂花糕"]},{"q":"这篇课文主要表达了什么感情？","answer":"对故乡和童年的思念","choices":["对故乡和童年的思念","对下雨天的害怕","对新学校的期待","对旅行的向往"]}]},{"id":"zh-g5a-02","title":"2 落花生","ico":"🥜","sub":"五年级上册 · 第一单元","name":"落花生","pic":"🥜","words":[{"w":"花生","py":"huā shēng"},{"w":"收获","py":"shōu huò"},{"w":"体面","py":"tǐ miàn"},{"w":"有用","py":"yǒu yòng"},{"w":"道理","py":"dào lǐ"}],"retell":["一家人种下花生，到了秋天有了收获。","花生埋在土里，不炫耀自己，却很有用。","做人也要做有用的人，不只追求外表体面。"],"quiz":[{"q":"花生最值得学习的特点是什么？","answer":"朴实而有用","choices":["朴实而有用","外表最漂亮","长得最高","开花最香"]},{"q":"借花生讲道理的写法叫什么？","answer":"借物喻人","choices":["借物喻人","夸张","排比","设问"]}]},{"id":"zh-g5a-04","title":"3* 珍珠鸟","ico":"🐦","sub":"五年级上册 · 第一单元","name":"珍珠鸟","pic":"🐦","words":[{"w":"珍珠鸟","py":"zhēn zhū niǎo"},{"w":"信赖","py":"xìn lài"},{"w":"亲近","py":"qīn jìn"},{"w":"胆怯","py":"dǎn qiè"},{"w":"境界","py":"jìng jiè"}],"retell":["小珍珠鸟起初胆怯，后来慢慢靠近人。","人给它安静和照顾，它便越来越亲近。","彼此信赖，能创造温暖美好的境界。"],"quiz":[{"q":"珍珠鸟为什么慢慢亲近人？","answer":"因为人给了它信赖和照顾","choices":["因为人给了它信赖和照顾","因为笼子很大","因为它想逃跑","因为屋里很吵"]},{"q":"这篇课文告诉我们什么？","answer":"信赖能让关系更美好","choices":["信赖能让关系更美好","动物都怕人","鸟应该关在笼里","亲近就是抓住它"]}]},{"id":"zh-g5a-yuandi1","title":"语文园地一","ico":"🧺","sub":"五年级上册 · 第一单元","name":"语文园地一","pic":"🧺","words":[{"w":"借物","py":"jiè wù"},{"w":"情感","py":"qíng gǎn"},{"w":"描写","py":"miáo xiě"},{"w":"具体","py":"jù tǐ"},{"w":"积累","py":"jī lěi"}],"retell":["这一单元借桂花、花生和珍珠鸟表达情感。","描写事物时，要抓住它的样子和特点。","把情感藏在具体事物里，文章会更动人。"],"quiz":[{"q":"借具体事物表达感情的方法是？","answer":"借物抒情","choices":["借物抒情","列数字","打比方","作比较"]},{"q":"写心爱之物时最应该写清什么？","answer":"它的样子和为什么喜欢","choices":["它的样子和为什么喜欢","只写价格","只写名字","只写别人怎么看"]}]},{"id":"zh-g5a-09","title":"4 冀中的地道战","ico":"🕳️","sub":"五年级上册 · 第二单元","name":"冀中的地道战","pic":"🕳️","words":[{"w":"冀中","py":"jì zhōng"},{"w":"地道","py":"dì dào"},{"w":"侵略","py":"qīn lüè"},{"w":"智慧","py":"zhì huì"},{"w":"坚持","py":"jiān chí"}],"retell":["冀中人民挖出四通八达的地道。","地道能藏身、转移，也能打击侵略者。","人民用智慧和勇气坚持斗争。"],"quiz":[{"q":"地道战最大的特点是什么？","answer":"地道四通八达、攻守结合","choices":["地道四通八达、攻守结合","只用来藏粮食","只在夜里使用","只有一条出口"]},{"q":"阅读时怎样更快找到重要信息？","answer":"抓住关键词句","choices":["抓住关键词句","只看题目","跳过每段开头","只读最后一句"]}]},{"id":"zh-g5a-07","title":"5 将相和","ico":"🤝","sub":"五年级上册 · 第二单元","name":"将相和","pic":"🤝","words":[{"w":"廉颇","py":"lián pō"},{"w":"蔺相如","py":"lìn xiàng rú"},{"w":"宽容","py":"kuān róng"},{"w":"负荆请罪","py":"fù jīng qǐng zuì"},{"w":"团结","py":"tuán jié"}],"retell":["蔺相如凭勇气和智慧维护了赵国尊严。","廉颇不服气，蔺相如却处处避让。","廉颇负荆请罪，将相和好，国家更安定。"],"quiz":[{"q":"蔺相如避让廉颇是为了什么？","answer":"顾全国家大局","choices":["顾全国家大局","害怕廉颇","想离开赵国","不想做官"]},{"q":"“负荆请罪”表现了廉颇什么品质？","answer":"知错就改","choices":["知错就改","胆小怕事","骄傲自大","不守信用"]}]},{"id":"zh-g5a-08","title":"6 什么比猎豹的速度更快","ico":"🐆","sub":"五年级上册 · 第二单元","name":"什么比猎豹的速度更快","pic":"🐆","words":[{"w":"猎豹","py":"liè bào"},{"w":"速度","py":"sù dù"},{"w":"游隼","py":"yóu sǔn"},{"w":"火箭","py":"huǒ jiàn"},{"w":"光速","py":"guāng sù"}],"retell":["猎豹跑得很快，游隼俯冲时更快。","飞机、火箭和流星的速度不断提高。","光的速度最快，阅读也要学会抓重点。"],"quiz":[{"q":"文中提到的速度中，哪一种最快？","answer":"光速","choices":["光速","猎豹奔跑","飞机飞行","人奔跑"]},{"q":"提高阅读速度的好方法是？","answer":"抓住关键词，不逐字读","choices":["抓住关键词，不逐字读","每个字都停很久","只读标点","闭着眼睛读"]}]},{"id":"zh-g5a-nuomandi","title":"7 “诺曼底号”遇难记","ico":"🚢","sub":"五年级上册 · 第二单元","name":"“诺曼底号”遇难记","pic":"🚢","words":[{"w":"诺曼底号","py":"nuò màn dǐ hào"},{"w":"船长","py":"chuán zhǎng"},{"w":"沉着","py":"chén zhuó"},{"w":"秩序","py":"zhì xù"},{"w":"责任","py":"zé rèn"}],"retell":["大雾中，“诺曼底号”被撞，船身慢慢下沉。","哈尔威船长沉着指挥，让乘客有序撤离。","船长最后与船一起沉没，尽到了自己的责任。"],"quiz":[{"q":"哈尔威船长最突出的品质是什么？","answer":"沉着负责","choices":["沉着负责","胆小慌张","只顾自己","粗心大意"]},{"q":"船长先让妇女儿童撤离，说明他怎样？","answer":"把乘客安全放在第一位","choices":["把乘客安全放在第一位","想先逃跑","不熟悉船","害怕大雾"]}]},{"id":"zh-g5a-yuandi2","title":"语文园地二","ico":"🧺","sub":"五年级上册 · 第二单元","name":"语文园地二","pic":"🧺","words":[{"w":"速度","py":"sù dù"},{"w":"概括","py":"gài kuò"},{"w":"关键词","py":"guān jiàn cí"},{"w":"段意","py":"duàn yì"},{"w":"理解","py":"lǐ jiě"}],"retell":["第二单元练习提高阅读速度。","读书时抓住关键词，能更快理解内容。","读完一段，用一句话概括主要意思。"],"quiz":[{"q":"概括段意时应该保留什么？","answer":"主要内容","choices":["主要内容","每个标点","所有形容词","最长的一句"]},{"q":"哪种做法有助于提高阅读速度？","answer":"带着问题读","choices":["带着问题读","逐字回读","只看插图","读一句停十分钟"]}]},{"id":"zh-g5a-hailibu","title":"8 猎人海力布","ico":"🏹","sub":"五年级上册 · 第三单元","name":"猎人海力布","pic":"🏹","words":[{"w":"猎人","py":"liè rén"},{"w":"宝石","py":"bǎo shí"},{"w":"秘密","py":"mì mì"},{"w":"乡亲","py":"xiāng qīn"},{"w":"牺牲","py":"xī shēng"}],"retell":["猎人海力布得到宝石，能听懂动物的话。","他听见灾难将要来临，却不能说出秘密。","为了救乡亲，他说出真相，自己变成了石头。"],"quiz":[{"q":"海力布为什么变成石头？","answer":"他说出了宝石的秘密","choices":["他说出了宝石的秘密","他丢了宝石","他走进山洞","他睡着了"]},{"q":"海力布最感人的品质是什么？","answer":"舍己救人","choices":["舍己救人","爱打猎","跑得快","喜欢宝石"]}]},{"id":"zh-g5a-niulang1","title":"9 牛郎织女（一）","ico":"🐂","sub":"五年级上册 · 第三单元","name":"牛郎织女（一）","pic":"🐂","words":[{"w":"牛郎","py":"niú láng"},{"w":"织女","py":"zhī nǚ"},{"w":"老牛","py":"lǎo niú"},{"w":"王母","py":"wáng mǔ"},{"w":"民间故事","py":"mín jiān gù shi"}],"retell":["牛郎勤劳善良，和老牛相依为命。","在老牛帮助下，他认识了织女并组成家庭。","王母发现后，要把织女带回天上。"],"quiz":[{"q":"老牛在故事中起了什么作用？","answer":"帮助牛郎","choices":["帮助牛郎","阻拦牛郎","带走织女","变成王母"]},{"q":"牛郎和织女的故事属于哪一类？","answer":"民间故事","choices":["民间故事","说明文","新闻","寓言"]}]},{"id":"zh-g5a-niulang2","title":"10* 牛郎织女（二）","ico":"🌌","sub":"五年级上册 · 第三单元","name":"牛郎织女（二）","pic":"🌌","words":[{"w":"银河","py":"yín hé"},{"w":"喜鹊","py":"xǐ què"},{"w":"鹊桥","py":"què qiáo"},{"w":"相会","py":"xiāng huì"},{"w":"七夕","py":"qī xī"}],"retell":["牛郎带着孩子追赶织女，却被银河隔开。","喜鹊搭起鹊桥，让他们在桥上相会。","人们把他们相会的日子叫作七夕。"],"quiz":[{"q":"牛郎和织女靠什么相会？","answer":"喜鹊搭的鹊桥","choices":["喜鹊搭的鹊桥","一艘大船","老牛的角","王母的车"]},{"q":"七夕传说和哪组人物有关？","answer":"牛郎和织女","choices":["牛郎和织女","海力布和乡亲","廉颇和蔺相如","牛郎和老牛"]}]},{"id":"zh-g5a-yuandi3","title":"语文园地三","ico":"🧺","sub":"五年级上册 · 第三单元","name":"语文园地三","pic":"🧺","words":[{"w":"民间故事","py":"mín jiān gù shi"},{"w":"情节","py":"qíng jié"},{"w":"人物","py":"rén wù"},{"w":"想象","py":"xiǎng xiàng"},{"w":"复述","py":"fù shù"}],"retell":["民间故事常有神奇的情节和鲜明的人物。","复述故事时，要按事情发展的顺序讲。","故事新编可以改变情节，但要合情合理。"],"quiz":[{"q":"复述故事时最重要的是什么？","answer":"讲清主要情节和顺序","choices":["讲清主要情节和顺序","背下每个字","只讲结尾","加入无关人物"]},{"q":"故事新编可以怎样改？","answer":"改变结局并讲清原因","choices":["改变结局并讲清原因","把人物全删掉","只换题目","不讲过程"]}]},{"id":"zh-g5a-kuailedushu","title":"快乐读书吧 · 从前有座山","ico":"📚","sub":"五年级上册 · 第三单元","name":"从前有座山","pic":"📚","words":[{"w":"民间","py":"mín jiān"},{"w":"传说","py":"chuán shuō"},{"w":"想象","py":"xiǎng xiàng"},{"w":"善良","py":"shàn liáng"},{"w":"勇敢","py":"yǒng gǎn"}],"retell":["民间故事在人们口头流传了很久。","故事里有善良勇敢的人，也有神奇的想象。","读民间故事，能了解不同地方的文化。"],"quiz":[{"q":"民间故事主要靠什么流传？","answer":"人们口头讲述","choices":["人们口头讲述","电视广告","课本目录","天气预报"]},{"q":"读民间故事时可以关注什么？","answer":"人物品质和神奇情节","choices":["人物品质和神奇情节","只看页码","只数标点","只记生字"]}]},{"id":"zh-g5a-11","title":"12 少年中国说（节选）","ico":"🇨🇳","sub":"五年级上册 · 第四单元","name":"少年中国说（节选）","pic":"🇨🇳","words":[{"w":"少年","py":"shào nián"},{"w":"祖国","py":"zǔ guó"},{"w":"希望","py":"xī wàng"},{"w":"奋斗","py":"fèn dòu"},{"w":"未来","py":"wèi lái"}],"retell":["少年充满朝气，是祖国未来的希望。","少年进步，国家也会不断进步。","我们要努力学习，为祖国贡献力量。"],"quiz":[{"q":"这篇课文把少年和什么联系起来？","answer":"祖国的未来","choices":["祖国的未来","一场比赛","一座山","一条河"]},{"q":"少年应该怎样做？","answer":"努力学习、积极奋斗","choices":["努力学习、积极奋斗","只顾玩耍","害怕困难","不关心国家"]}]},{"id":"zh-g5a-12","title":"13 圆明园的毁灭","ico":"🏛️","sub":"五年级上册 · 第四单元","name":"圆明园的毁灭","pic":"🏛️","words":[{"w":"圆明园","py":"yuán míng yuán"},{"w":"园林","py":"yuán lín"},{"w":"毁灭","py":"huǐ miè"},{"w":"侵略","py":"qīn lüè"},{"w":"铭记","py":"míng jì"}],"retell":["圆明园曾是举世闻名的皇家园林。","侵略者闯入园中，抢掠并放火焚烧。","昔日的辉煌变成废墟，我们要铭记历史。"],"quiz":[{"q":"圆明园被毁的主要原因是什么？","answer":"侵略者的破坏","choices":["侵略者的破坏","自然倒塌","无人居住","河水上涨"]},{"q":"读这篇课文后应该记住什么？","answer":"勿忘国耻、振兴中华","choices":["勿忘国耻、振兴中华","园林不重要","历史不用记","侵略没有伤害"]}]},{"id":"zh-g5a-meilanfang","title":"14* 梅兰芳蓄须明志","ico":"🎭","sub":"五年级上册 · 第四单元","name":"梅兰芳蓄须明志","pic":"🎭","words":[{"w":"梅兰芳","py":"méi lán fāng"},{"w":"蓄须","py":"xù xū"},{"w":"拒绝","py":"jù jué"},{"w":"气节","py":"qì jié"},{"w":"民族","py":"mín zú"}],"retell":["梅兰芳是著名的京剧艺术家。","侵略者逼他演出，他蓄起胡须表示拒绝。","他用行动守住了民族气节。"],"quiz":[{"q":"梅兰芳为什么蓄须？","answer":"拒绝为侵略者演出","choices":["拒绝为侵略者演出","为了改变发型","因为生病","为了演新戏"]},{"q":"“明志”在这里是什么意思？","answer":"表明自己的志向","choices":["表明自己的志向","写明地址","记住台词","说明天气"]}]},{"id":"zh-g5a-yuandi4","title":"语文园地四","ico":"🧺","sub":"五年级上册 · 第四单元","name":"语文园地四","pic":"🧺","words":[{"w":"爱国","py":"ài guó"},{"w":"历史","py":"lì shǐ"},{"w":"气节","py":"qì jié"},{"w":"朗读","py":"lǎng dú"},{"w":"感情","py":"qíng gǎn"}],"retell":["第四单元让我们感受深厚的爱国情感。","朗读时要读出人物的心情和决心。","结合历史背景，更能理解课文。"],"quiz":[{"q":"朗读爱国诗文时应该怎样？","answer":"读出坚定和深情","choices":["读出坚定和深情","越快越好","声音越小越好","只读题目"]},{"q":"理解历史题材课文的好方法是？","answer":"了解当时的背景","choices":["了解当时的背景","跳过人物","只看生字","不读结尾"]}]},{"id":"zh-g5a-14","title":"15 太阳","ico":"☀️","sub":"五年级上册 · 第五单元","name":"太阳","pic":"☀️","words":[{"w":"太阳","py":"tài yáng"},{"w":"距离","py":"jù lí"},{"w":"热量","py":"rè liàng"},{"w":"密切","py":"mì qiè"},{"w":"说明","py":"shuō míng"}],"retell":["太阳离地球很远，体积大，温度很高。","阳光带来温暖，也帮助植物生长。","太阳和人类的生活关系非常密切。"],"quiz":[{"q":"说明太阳特点时用了哪种方法？","answer":"列数字和作比较","choices":["列数字和作比较","编故事","写对话","抒发思乡情"]},{"q":"没有太阳，地球会怎样？","answer":"没有光和热，生命难以生存","choices":["没有光和热，生命难以生存","变得更温暖","植物长得更快","昼夜更清楚"]}]},{"id":"zh-g5a-jinzita","title":"16 金字塔","ico":"🔺","sub":"五年级上册 · 第五单元","name":"金字塔","pic":"🔺","words":[{"w":"金字塔","py":"jīn zì tǎ"},{"w":"埃及","py":"āi jí"},{"w":"文明","py":"wén míng"},{"w":"建造","py":"jiàn zào"},{"w":"奇迹","py":"qí jì"}],"retell":["金字塔是古埃及文明留下的建筑奇迹。","巨大的石块被一块块运送并堆砌起来。","它让我们看见古代劳动人民的智慧。"],"quiz":[{"q":"金字塔位于哪个国家？","answer":"埃及","choices":["埃及","中国","法国","英国"]},{"q":"介绍金字塔时，说明顺序可以是？","answer":"先整体特点，再建造方法","choices":["先整体特点，再建造方法","先写心情","只写颜色","只写旅游感受"]}]},{"id":"zh-g5a-jing","title":"例文 · 鲸","ico":"🐳","sub":"五年级上册 · 第五单元","name":"鲸","pic":"🐳","words":[{"w":"鲸","py":"jīng"},{"w":"哺乳动物","py":"bǔ rǔ dòng wù"},{"w":"种类","py":"zhǒng lèi"},{"w":"习性","py":"xí xìng"},{"w":"庞大","py":"páng dà"}],"retell":["鲸生活在海洋里，身体十分庞大。","它用肺呼吸，是哺乳动物，不是鱼。","不同种类的鲸，食物和生活习性也不同。"],"quiz":[{"q":"鲸属于哪一类动物？","answer":"哺乳动物","choices":["哺乳动物","鱼类","鸟类","昆虫"]},{"q":"介绍一种动物时可以写什么？","answer":"外形、种类和生活习性","choices":["外形、种类和生活习性","只写名字","只写颜色","只写价格"]}]},{"id":"zh-g5a-fengxiangdai","title":"例文 · 风向袋的制作","ico":"🧭","sub":"五年级上册 · 第五单元","name":"风向袋的制作","pic":"🧭","words":[{"w":"风向","py":"fēng xiàng"},{"w":"材料","py":"cái liào"},{"w":"步骤","py":"bù zhòu"},{"w":"固定","py":"gù dìng"},{"w":"观察","py":"guān chá"}],"retell":["制作风向袋，要先准备布、铁丝和木杆。","按步骤缝好布袋，再把它固定在杆子上。","风吹来时，袋口方向能帮助观察风向。"],"quiz":[{"q":"写制作过程最重要的是什么？","answer":"按步骤写清顺序","choices":["按步骤写清顺序","只写材料价格","先写结果","不写做法"]},{"q":"风向袋有什么作用？","answer":"观察风向","choices":["观察风向","测量温度","装水","照明"]}]},{"id":"zh-g5a-17","title":"17 慈母情深","ico":"💛","sub":"五年级上册 · 第六单元","name":"慈母情深","pic":"💛","words":[{"w":"慈母","py":"cí mǔ"},{"w":"缝纫机","py":"féng rèn jī"},{"w":"辛劳","py":"xīn láo"},{"w":"买书","py":"mǎi shū"},{"w":"感恩","py":"gǎn ēn"}],"retell":["母亲在工厂里辛劳工作，环境十分艰苦。","她省吃俭用，仍然拿钱给孩子买书。","孩子的感动，来自母亲深深的爱。"],"quiz":[{"q":"母亲为什么愿意拿钱买书？","answer":"她重视孩子读书","choices":["她重视孩子读书","她有很多钱","她不用工作","她想买新衣服"]},{"q":"表现母爱的细节是什么？","answer":"辛劳工作仍支持孩子买书","choices":["辛劳工作仍支持孩子买书","只说一句爱","买很多玩具","带孩子旅行"]}]},{"id":"zh-g5a-18","title":"18 父爱之舟","ico":"⛵","sub":"五年级上册 · 第六单元","name":"父爱之舟","pic":"⛵","words":[{"w":"父亲","py":"fù qīn"},{"w":"小船","py":"xiǎo chuán"},{"w":"送学","py":"sòng xué"},{"w":"温暖","py":"wēn nuǎn"},{"w":"回忆","py":"huí yì"}],"retell":["父亲摇着小船，送孩子去上学和考试。","船上的生活简单，却装满父爱。","多年后想起小船，心里仍然温暖。"],"quiz":[{"q":"“父爱之舟”中的小船象征什么？","answer":"父亲的爱与陪伴","choices":["父亲的爱与陪伴","一艘大轮船","一次旅行","一条大河"]},{"q":"这篇课文主要写了什么？","answer":"父亲送孩子求学的回忆","choices":["父亲送孩子求学的回忆","父亲捕鱼","孩子造船","一家人旅游"]}]},{"id":"zh-g5a-hangtian","title":"19* 航天员写给孩子的信","ico":"🚀","sub":"五年级上册 · 第六单元","name":"航天员写给孩子的信","pic":"🚀","words":[{"w":"航天员","py":"háng tiān yuán"},{"w":"探索","py":"tàn suǒ"},{"w":"梦想","py":"mèng xiǎng"},{"w":"坚持","py":"jiān chí"},{"w":"祖国","py":"zǔ guó"}],"retell":["航天员在信中分享探索太空的经历。","实现梦想需要学习、训练和坚持。","他鼓励孩子热爱科学，为祖国努力。"],"quiz":[{"q":"航天员鼓励孩子做什么？","answer":"热爱科学、坚持梦想","choices":["热爱科学、坚持梦想","放弃学习","只想玩耍","害怕探索"]},{"q":"实现梦想最需要什么？","answer":"努力和坚持","choices":["努力和坚持","运气","等待","炫耀"]}]},{"id":"zh-g5a-yuandi6","title":"语文园地六","ico":"🧺","sub":"五年级上册 · 第六单元","name":"语文园地六","pic":"🧺","words":[{"w":"父母","py":"fù mǔ"},{"w":"细节","py":"xì jié"},{"w":"场景","py":"chǎng jǐng"},{"w":"表达","py":"biǎo dá"},{"w":"真情","py":"zhēn qíng"}],"retell":["第六单元写了父母之爱的动人细节。","具体场景能让感情更真实。","写信时，要把心里话真诚地说出来。"],"quiz":[{"q":"怎样把感情写得更动人？","answer":"写清具体场景和细节","choices":["写清具体场景和细节","只喊口号","只写形容词","不写事情"]},{"q":"给父母写信时应该怎样？","answer":"真诚表达心里话","choices":["真诚表达心里话","只写作业","不写称呼","故意夸张"]}]},{"id":"zh-g5a-xue","title":"21 第一场雪","ico":"❄️","sub":"五年级上册 · 第七单元","name":"第一场雪","pic":"❄️","words":[{"w":"初雪","py":"chū xuě"},{"w":"山村","py":"shān cūn"},{"w":"洁白","py":"jié bái"},{"w":"丰收","py":"fēng shōu"},{"w":"喜悦","py":"xǐ yuè"}],"retell":["第一场雪落在山村，世界变得洁白安静。","雪覆盖田野和屋顶，景色十分美丽。","人们盼望瑞雪带来来年的丰收。"],"quiz":[{"q":"人们为什么喜欢这场雪？","answer":"瑞雪预示丰收","choices":["瑞雪预示丰收","雪能堵住道路","雪让天气更冷","雪会弄湿衣服"]},{"q":"描写雪景时可以抓住什么？","answer":"颜色、形态和人们的心情","choices":["颜色、形态和人们的心情","只写日期","只写温度","只写雪的重量"]}]},{"id":"zh-g5a-01","title":"22 白鹭","ico":"🕊️","sub":"五年级上册 · 第七单元","name":"白鹭","pic":"🕊️","words":[{"w":"白鹭","py":"bái lù"},{"w":"羽毛","py":"yǔ máo"},{"w":"精巧","py":"jīng qiǎo"},{"w":"水田","py":"shuǐ tián"},{"w":"诗意","py":"shī yì"}],"retell":["白鹭羽毛洁白，身段修长而精巧。","它站在水田或枝头，像一幅安静的画。","白鹭的优美，给大自然增添了诗意。"],"quiz":[{"q":"白鹭最突出的特点是什么？","answer":"洁白优美、富有诗意","choices":["洁白优美、富有诗意","声音洪亮","跑得最快","羽毛五颜六色"]},{"q":"作者把白鹭比作诗，说明什么？","answer":"白鹭美得像诗一样","choices":["白鹭美得像诗一样","白鹭会写诗","白鹭喜欢读书","白鹭住在书里"]}]},{"id":"zh-g5a-yuandi7","title":"语文园地七","ico":"🧺","sub":"五年级上册 · 第七单元","name":"语文园地七","pic":"🧺","words":[{"w":"景物","py":"jǐng wù"},{"w":"静态","py":"jìng tài"},{"w":"动态","py":"dòng tài"},{"w":"季节","py":"jì jié"},{"w":"感受","py":"gǎn shòu"}],"retell":["第七单元描写了四季和自然之美。","写景时可以结合静态和动态描写。","把自己的感受写进去，景物更有生命。"],"quiz":[{"q":"写景时结合动静有什么好处？","answer":"画面更生动","choices":["画面更生动","字数更少","不用观察","只写声音"]},{"q":"写最喜爱的季节时要写什么？","answer":"景物特点和喜爱的原因","choices":["景物特点和喜爱的原因","只写月份","只写天气符号","只写别人的看法"]}]},{"id":"zh-g5a-24","title":"23 古人谈读书","ico":"📚","sub":"五年级上册 · 第八单元","name":"古人谈读书","pic":"📚","words":[{"w":"读书","py":"dú shū"},{"w":"专心","py":"zhuān xīn"},{"w":"思考","py":"sī kǎo"},{"w":"志向","py":"zhì xiàng"},{"w":"恒心","py":"héng xīn"}],"retell":["古人认为读书要专心，心到、眼到、口到。","读书还要有志向、有见识、有恒心。","好方法加上坚持，才能真正读懂书。"],"quiz":[{"q":"读书时“心到”是什么意思？","answer":"专心思考","choices":["专心思考","把书放在胸口","只用眼睛看","大声喊"]},{"q":"古人谈读书强调哪三点？","answer":"有志、有识、有恒","choices":["有志、有识、有恒","有钱、有闲、有名","多买、多看、多丢","快读、跳读、乱读"]}]},{"id":"zh-g5a-25","title":"24 忆读书","ico":"📖","sub":"五年级上册 · 第八单元","name":"忆读书","pic":"📖","words":[{"w":"回忆","py":"huí yì"},{"w":"兴趣","py":"xìng qù"},{"w":"好书","py":"hǎo shū"},{"w":"眼界","py":"yǎn jiè"},{"w":"成长","py":"chéng zhǎng"}],"retell":["作者回忆从小读书的经历和快乐。","读书增长知识，也开阔人的眼界。","读书要读好书，并从中学会做人。"],"quiz":[{"q":"作者对读书的看法是什么？","answer":"读书好，要多读好书","choices":["读书好，要多读好书","读书没用","只读漫画","读得越快越好"]},{"q":"读书能给人带来什么？","answer":"知识、眼界和成长","choices":["知识、眼界和成长","只带来疲倦","只带来考试","什么都没有"]}]},{"id":"zh-g5a-zhoubian","title":"25* 走遍天下书为侣","ico":"🌍","sub":"五年级上册 · 第八单元","name":"走遍天下书为侣","pic":"🌍","words":[{"w":"书侣","py":"shū lǚ"},{"w":"陪伴","py":"péi bàn"},{"w":"反复","py":"fǎn fù"},{"w":"发现","py":"fā xiàn"},{"w":"乐趣","py":"lè qù"}],"retell":["作者把书当作旅行时最好的伙伴。","一本书反复读，每次都能发现新乐趣。","有书陪伴，走遍天下也不孤单。"],"quiz":[{"q":"作者为什么把书当作伙伴？","answer":"书能陪伴并带来新发现","choices":["书能陪伴并带来新发现","书很重","书能当行李箱","书不用读"]},{"q":"反复读一本书有什么好处？","answer":"每次都有新收获","choices":["每次都有新收获","只会浪费时间","内容会自己改变","不用思考"]}]},{"id":"zh-g5a-yuandi8","title":"语文园地八","ico":"🧺","sub":"五年级上册 · 第八单元","name":"语文园地八","pic":"🧺","words":[{"w":"推荐","py":"tuī jiàn"},{"w":"理由","py":"lǐ yóu"},{"w":"阅读","py":"yuè dú"},{"w":"积累","py":"jī lěi"},{"w":"分享","py":"fēn xiǎng"}],"retell":["第八单元让我们学会怎样读书。","推荐一本书，要说清内容和推荐理由。","把阅读收获分享给别人，快乐会加倍。"],"quiz":[{"q":"推荐一本书时最应该说清什么？","answer":"主要内容和推荐理由","choices":["主要内容和推荐理由","书的价格","书的重量","书店地址"]},{"q":"怎样积累阅读收获？","answer":"记录好词句和感受","choices":["记录好词句和感受","读完就忘","只数页数","只看封面"]}]}];
  var ZH36_POEMS = [{"id":"zh-g3a-04","title":"古诗·山行","ico":"🍁","sub":"杜牧《山行》","name":"山行","author":"杜牧","pic":"🍁","lines":["远上寒山石径斜","白云生处有人家","停车坐爱枫林晚","霜叶红于二月花"],"meaning":"秋天傍晚的枫林红得像火，比春天的花还要美。"},{"id":"zh-g3a-08","title":"古诗·赠刘景文","ico":"🍊","sub":"苏轼《赠刘景文》","name":"赠刘景文","author":"苏轼","pic":"🍊","lines":["荷尽已无擎雨盖","菊残犹有傲霜枝","一年好景君须记","最是橙黄橘绿时"],"meaning":"秋天橙子黄了、橘子绿了，是一年里最美的景色。"},{"id":"zh-g3a-16","title":"古诗·夜书所见","ico":"🍂","sub":"叶绍翁《夜书所见》","name":"夜书所见","author":"叶绍翁","pic":"🍂","lines":["萧萧梧叶送寒声","江上秋风动客情","知有儿童挑促织","夜深篱落一灯明"],"meaning":"秋夜里听见梧桐叶响，远处还有孩子捉蟋蟀的灯光。"},{"id":"zh-g3a-22","title":"古诗·望洞庭","ico":"🌙","sub":"刘禹锡《望洞庭》","name":"望洞庭","author":"刘禹锡","pic":"🌙","lines":["湖光秋月两相和","潭面无风镜未磨","遥望洞庭山水翠","白银盘里一青螺"],"meaning":"秋夜的洞庭湖像银盘，君山像一颗青螺。"},{"id":"zh-g3b-01","title":"古诗·绝句","ico":"🐦","sub":"杜甫《绝句》","name":"绝句","author":"杜甫","pic":"🐦","lines":["迟日江山丽","春风花草香","泥融飞燕子","沙暖睡鸳鸯"],"meaning":"春天的江山美丽，燕子飞来飞去，鸳鸯在沙滩上睡觉。"},{"id":"zh-g3b-08","title":"古诗·惠崇春江晚景","ico":"🦆","sub":"苏轼《惠崇春江晚景》","name":"惠崇春江晚景","author":"苏轼","pic":"🦆","lines":["竹外桃花三两枝","春江水暖鸭先知","蒌蒿满地芦芽短","正是河豚欲上时"],"meaning":"春天江水变暖，鸭子最先知道，桃花也开了。"},{"id":"zh-g3b-10","title":"古诗·元日","ico":"🧧","sub":"王安石《元日》","name":"元日","author":"王安石","pic":"🧧","lines":["爆竹声中一岁除","春风送暖入屠苏","千门万户曈曈日","总把新桃换旧符"],"meaning":"过年放鞭炮，春风送暖，家家户户换上新桃符。"},{"id":"zh-g3b-17","title":"古诗·三衢道中","ico":"🌿","sub":"曾几《三衢道中》","name":"三衢道中","author":"曾几","pic":"🌿","lines":["梅子黄时日日晴","小溪泛尽却山行","绿阴不减来时路","添得黄鹂四五声"],"meaning":"梅子黄的时候天气晴朗，山路上绿阴浓浓，黄鹂在唱歌。"},{"id":"zh-g4a-05","title":"古诗·暮江吟","ico":"🌇","sub":"白居易《暮江吟》","name":"暮江吟","author":"白居易","pic":"🌇","lines":["一道残阳铺水中","半江瑟瑟半江红","可怜九月初三夜","露似真珠月似弓"],"meaning":"夕阳照在江面上，一半碧绿一半红，月亮像弯弓。"},{"id":"zh-g4a-10","title":"古诗·题西林壁","ico":"⛰️","sub":"苏轼《题西林壁》","name":"题西林壁","author":"苏轼","pic":"⛰️","lines":["横看成岭侧成峰","远近高低各不同","不识庐山真面目","只缘身在此山中"],"meaning":"从不同角度看庐山，样子都不一样；站在山里反而看不清全貌。"},{"id":"zh-g4a-17","title":"古诗·雪梅","ico":"❄️","sub":"卢钺《雪梅》","name":"雪梅","author":"卢钺","pic":"❄️","lines":["梅雪争春未肯降","骚人阁笔费评章","梅须逊雪三分白","雪却输梅一段香"],"meaning":"梅花和雪花各有长处：雪更白，梅更香。"},{"id":"zh-g4a-23","title":"古诗·出塞","ico":"🏯","sub":"王昌龄《出塞》","name":"出塞","author":"王昌龄","pic":"🏯","lines":["秦时明月汉时关","万里长征人未还","但使龙城飞将在","不教胡马度阴山"],"meaning":"边塞的月亮照着关隘，人们盼望有良将守护边疆。"},{"id":"zh-g4b-01","title":"古诗·四时田园杂兴","ico":"🌾","sub":"范成大《四时田园杂兴》","name":"四时田园杂兴","author":"范成大","pic":"🌾","lines":["昼出耘田夜绩麻","村庄儿女各当家","童孙未解供耕织","也傍桑阴学种瓜"],"meaning":"农村的人们白天种田、夜里纺麻，小孩子也学着种瓜。"},{"id":"zh-g4b-09","title":"古诗·宿新市徐公店","ico":"🦋","sub":"杨万里《宿新市徐公店》","name":"宿新市徐公店","author":"杨万里","pic":"🦋","lines":["篱落疏疏一径深","树头花落未成阴","儿童急走追黄蝶","飞入菜花无处寻"],"meaning":"孩子追着黄蝴蝶跑，蝴蝶飞进菜花里不见了。"},{"id":"zh-g4b-17","title":"古诗·清平乐·村居","ico":"🏡","sub":"辛弃疾《清平乐·村居》","name":"清平乐·村居","author":"辛弃疾","pic":"🏡","lines":["茅檐低小","溪上青青草","醉里吴音相媚好","白发谁家翁媪"],"meaning":"小溪边青草绿绿，老两口在茅屋前聊天，孩子们各忙各的。"},{"id":"zh-g4b-25","title":"古诗·芙蓉楼送辛渐","ico":"🌧️","sub":"王维《芙蓉楼送辛渐》","name":"芙蓉楼送辛渐","author":"王维","pic":"🌧️","lines":["寒雨连江夜入吴","平明送客楚山孤","洛阳亲友如相问","一片冰心在玉壶"],"meaning":"在寒雨中送别朋友，诗人表明自己的心像冰一样纯洁。"},{"id":"zh-g5b-01","title":"古诗·四时田园杂兴","ico":"🌾","sub":"范成大《四时田园杂兴》","name":"四时田园杂兴","author":"范成大","pic":"🌾","lines":["梅子金黄杏子肥","麦花雪白菜花稀","日长篱落无人过","唯有蜻蜓蛱蝶飞"],"meaning":"初夏梅子金黄、杏子肥大，蜻蜓和蝴蝶在篱笆边飞舞。"},{"id":"zh-g5b-09","title":"古诗·稚子弄冰","ico":"🧊","sub":"杨万里《稚子弄冰》","name":"稚子弄冰","author":"杨万里","pic":"🧊","lines":["稚子金盆脱晓冰","彩丝穿取当银钲","敲成玉磬穿林响","忽作玻璃碎地声"],"meaning":"小孩子把冰块穿起来当锣敲，清脆的声音传遍树林。"},{"id":"zh-g5b-18","title":"古诗·村晚","ico":"🌇","sub":"雷震《村晚》","name":"村晚","author":"雷震","pic":"🌇","lines":["草满池塘水满陂","山衔落日浸寒漪","牧童归去横牛背","短笛无腔信口吹"],"meaning":"傍晚池塘水满，牧童骑在牛背上吹着短笛回家。"},{"id":"zh-g6a-03","title":"古诗·宿建德江","ico":"⛵","sub":"孟浩然《宿建德江》","name":"宿建德江","author":"孟浩然","pic":"⛵","lines":["移舟泊烟渚","日暮客愁新","野旷天低树","江清月近人"],"meaning":"小船停在江边，暮色中月亮离人很近，思乡之情油然而生。"},{"id":"zh-g6a-09","title":"古诗·六月二十七日望湖楼醉书","ico":"🌧️","sub":"苏轼《六月二十七日望湖楼醉书》","name":"六月二十七日望湖楼醉书","author":"苏轼","pic":"🌧️","lines":["黑云翻墨未遮山","白雨跳珠乱入船","卷地风来忽吹散","望湖楼下水如天"],"meaning":"黑云压来，大雨倾盆，忽然风吹云散，湖面平静如天。"},{"id":"zh-g6a-16","title":"古诗·西江月·夜行黄沙道中","ico":"🌙","sub":"辛弃疾《西江月·夜行黄沙道中》","name":"西江月·夜行黄沙道中","author":"辛弃疾","pic":"🌙","lines":["明月别枝惊鹊","清风半夜鸣蝉","稻花香里说丰年","听取蛙声一片"],"meaning":"夏夜明月清风，稻花飘香，蛙声一片，预示丰收。"},{"id":"zh-g6a-23","title":"古诗·浪淘沙","ico":"🌊","sub":"刘禹锡《浪淘沙》","name":"浪淘沙","author":"刘禹锡","pic":"🌊","lines":["九曲黄河万里沙","浪淘风簸自天涯","如今直上银河去","同到牵牛织女家"],"meaning":"黄河弯弯曲曲，浪花翻滚，诗人想象乘浪上银河。"},{"id":"zh-g6b-03","title":"古诗·寒食","ico":"🌸","sub":"韩翃《寒食》","name":"寒食","author":"韩翃","pic":"🌸","lines":["春城无处不飞花","寒食东风御柳斜","日暮汉宫传蜡烛","轻烟散入五侯家"],"meaning":"寒食节春城飞花，傍晚宫中传出蜡烛的光。"},{"id":"zh-g6b-10","title":"古诗·马诗","ico":"🐎","sub":"李贺《马诗》","name":"马诗","author":"李贺","pic":"🐎","lines":["大漠沙如雪","燕山月似钩","何当金络脑","快走踏清秋"],"meaning":"大漠的沙像雪，燕山的月像钩，骏马渴望驰骋疆场。"},{"id":"zh-g6b-15","title":"古诗·石灰吟","ico":"🪨","sub":"于谦《石灰吟》","name":"石灰吟","author":"于谦","pic":"🪨","lines":["千锤万凿出深山","烈火焚烧若等闲","粉骨碎身浑不怕","要留清白在人间"],"meaning":"石灰经过千锤万凿、烈火焚烧，也要保持清白。"},{"id":"zh-g6b-20","title":"古诗·竹石","ico":"🎋","sub":"郑燮《竹石》","name":"竹石","author":"郑燮","pic":"🎋","lines":["咬定青山不放松","立根原在破岩中","千磨万击还坚劲","任尔东西南北风"],"meaning":"竹子扎根在岩石中，任凭风吹雨打，依然坚韧。"},{"id":"zh-g5a-05","title":"11 古诗三首 · 示儿","ico":"🇨🇳","sub":"五年级上册 · 第四单元 · 陆游","name":"示儿","author":"陆游","pic":"🇨🇳","lines":["死去元知万事空","但悲不见九州同","王师北定中原日","家祭无忘告乃翁"],"meaning":"诗人临终仍盼望祖国统一，爱国之情令人感动。"},{"id":"zh-g5a-10","title":"11 古诗三首 · 题临安邸","ico":"🏯","sub":"五年级上册 · 第四单元 · 林升","name":"题临安邸","author":"林升","pic":"🏯","lines":["山外青山楼外楼","西湖歌舞几时休","暖风熏得游人醉","直把杭州作汴州"],"meaning":"诗人批评统治者只顾享乐，忘记了收复故土。"},{"id":"zh-g5a-16","title":"11 古诗三首 · 己亥杂诗","ico":"🌸","sub":"五年级上册 · 第四单元 · 龚自珍","name":"己亥杂诗","author":"龚自珍","pic":"🌸","lines":["九州生气恃风雷","万马齐喑究可哀","我劝天公重抖擞","不拘一格降人才"],"meaning":"诗人希望国家能选拔各种人才，让社会充满生气。"},{"id":"zh-g5a-20","title":"20 古诗三首 · 山居秋暝","ico":"🌙","sub":"五年级上册 · 第七单元 · 王维","name":"山居秋暝","author":"王维","pic":"🌙","lines":["空山新雨后","天气晚来秋","明月松间照","清泉石上流"],"meaning":"秋雨后的山林清新，月光照松林，泉水在石上流淌。"},{"id":"zh-g5a-fengqiao","title":"20 古诗三首 · 枫桥夜泊","ico":"🌉","sub":"五年级上册 · 第七单元 · 张继","name":"枫桥夜泊","author":"张继","pic":"🌉","lines":["月落乌啼霜满天","江枫渔火对愁眠","姑苏城外寒山寺","夜半钟声到客船"],"meaning":"秋夜里，诗人听着寒山寺钟声，感到孤寂和忧愁。"},{"id":"zh-g5a-zaochun","title":"20 古诗三首 · 早春呈水部张十八员外","ico":"🌱","sub":"五年级上册 · 第七单元 · 韩愈","name":"早春呈水部张十八员外","author":"韩愈","pic":"🌱","lines":["天街小雨润如酥","草色遥看近却无","最是一年春好处","绝胜烟柳满皇都"],"meaning":"早春小雨滋润大地，淡淡草色最有春天的生机。"}];
  var ZH36_TALK = [{"id":"zh-g3a-25","title":"口语交际·我的暑假生活","ico":"🏖️","sub":"三年级上册","scenes":[{"pic":"🏖️","model":"暑假里我去了海边玩。"},{"pic":"📚","model":"我读了三本有趣的故事书。"},{"pic":"🏊","model":"我学会了游泳。"},{"pic":"👵","model":"我去看望了奶奶。"},{"pic":"🎨","model":"我画了一幅夏天的画。"},{"pic":"⚽","model":"我和小伙伴一起踢足球。"}]},{"id":"zh-g3a-27","title":"习作·猜猜他是谁","ico":"🧒","sub":"三年级上册","scenes":[{"pic":"🧒","model":"他是我们班的同学。"},{"pic":"😊","model":"他笑起来眼睛弯弯的。"},{"pic":"⚽","model":"他最喜欢踢足球。"},{"pic":"📚","model":"他读书特别认真。"},{"pic":"🤝","model":"他常常帮助同学。"},{"pic":"❓","model":"你能猜出他是谁吗？"}]},{"id":"zh-g3b-25","title":"习作·我的植物朋友","ico":"🌱","sub":"三年级下册","scenes":[{"pic":"🌱","model":"我最喜欢的植物是绿萝。"},{"pic":"🍃","model":"它的叶子绿绿的，像小爱心。"},{"pic":"💧","model":"我每天给它浇一点水。"},{"pic":"☀️","model":"它喜欢晒太阳。"},{"pic":"📏","model":"它长得越来越长了。"},{"pic":"💚","model":"看着它，我心里很高兴。"}]},{"id":"zh-g3b-27","title":"口语交际·春游去哪儿玩","ico":"🌸","sub":"三年级下册","scenes":[{"pic":"🌸","model":"春天到了，我们去春游吧。"},{"pic":"🏞️","model":"我想去公园看桃花。"},{"pic":"🪁","model":"我们可以带风筝去放。"},{"pic":"🧺","model":"别忘了带上野餐垫。"},{"pic":"📸","model":"我们一起拍许多照片。"},{"pic":"😊","model":"春游一定很快乐。"}]},{"id":"zh-g4a-27","title":"口语交际·我们与环境","ico":"🌍","sub":"四年级上册","scenes":[{"pic":"🌍","model":"我们要保护身边的环境。"},{"pic":"🗑️","model":"不乱扔垃圾，分类投放。"},{"pic":"💧","model":"节约用水，不浪费。"},{"pic":"🌱","model":"多种树，让空气更清新。"},{"pic":"🚲","model":"出门多骑自行车。"},{"pic":"💚","model":"保护环境，人人有责。"}]},{"id":"zh-g4a-29","title":"习作·推荐一个好地方","ico":"🏞️","sub":"四年级上册","scenes":[{"pic":"🏞️","model":"我推荐大家去我们小区的公园。"},{"pic":"🌳","model":"那里有大树和花坛。"},{"pic":"🏀","model":"还有篮球场和滑梯。"},{"pic":"🦋","model":"春天能看到蝴蝶。"},{"pic":"📚","model":"我常在那里看书。"},{"pic":"😊","model":"那里是我最喜欢的地方。"}]},{"id":"zh-g4b-29","title":"口语交际·转述","ico":"🗣️","sub":"四年级下册","scenes":[{"pic":"🗣️","model":"转述时要把话说清楚。"},{"pic":"👂","model":"先认真听清内容。"},{"pic":"📝","model":"记住时间、地点和事情。"},{"pic":"💬","model":"用自己的话说出来。"},{"pic":"✅","model":"不要漏掉重要信息。"},{"pic":"😊","model":"转述准确，大家都明白。"}]},{"id":"zh-g4b-31","title":"习作·我的动物朋友","ico":"🐶","sub":"四年级下册","scenes":[{"pic":"🐶","model":"我的动物朋友是一只小狗。"},{"pic":"👀","model":"它的眼睛圆圆的，很机灵。"},{"pic":"🎾","model":"它最喜欢追皮球。"},{"pic":"🏃","model":"每天我带它去散步。"},{"pic":"🤝","model":"它陪我一起长大。"},{"pic":"💛","model":"我非常喜欢它。"}]},{"id":"zh-g5b-24","title":"口语交际·怎么表演课本剧","ico":"🎭","sub":"五年级下册","scenes":[{"pic":"🎭","model":"表演课本剧要先选好剧本。"},{"pic":"👥","model":"分好角色，记清台词。"},{"pic":"🎤","model":"说话要有感情。"},{"pic":"👀","model":"动作表情要自然。"},{"pic":"🤝","model":"大家互相配合。"},{"pic":"🌟","model":"表演一定会很精彩。"}]},{"id":"zh-g5b-26","title":"习作·他____了","ico":"✍️","sub":"五年级下册","scenes":[{"pic":"✍️","model":"他笑了，笑得眼睛眯成一条缝。"},{"pic":"😊","model":"他的脸红红的，像苹果。"},{"pic":"👏","model":"他高兴地拍起手来。"},{"pic":"🎉","model":"原来他比赛得了第一名。"},{"pic":"🤝","model":"同学们都向他祝贺。"},{"pic":"🌟","model":"他的笑容感染了大家。"}]},{"id":"zh-g6a-26","title":"口语交际·演讲","ico":"🎤","sub":"六年级上册","scenes":[{"pic":"🎤","model":"演讲前要准备好稿子。"},{"pic":"👀","model":"眼睛看着听众。"},{"pic":"🔊","model":"声音洪亮，吐字清楚。"},{"pic":"💬","model":"讲出自己的真情实感。"},{"pic":"🤝","model":"注意礼貌，感谢听众。"},{"pic":"🌟","model":"自信的演讲最打动人。"}]},{"id":"zh-g6a-28","title":"习作·多彩的活动","ico":"🎉","sub":"六年级上册","scenes":[{"pic":"🎉","model":"学校举行了运动会。"},{"pic":"🏃","model":"我参加了跑步比赛。"},{"pic":"👏","model":"同学们为我加油。"},{"pic":"🏆","model":"我努力冲向终点。"},{"pic":"😊","model":"虽然累，但很快乐。"},{"pic":"🌟","model":"活动让我学会了坚持。"}]},{"id":"zh-g6b-22","title":"口语交际·同读一本书","ico":"📖","sub":"六年级下册","scenes":[{"pic":"📖","model":"我们一起读同一本书。"},{"pic":"💬","model":"分享各自的感受。"},{"pic":"👂","model":"认真听同学发言。"},{"pic":"🤝","model":"尊重不同的看法。"},{"pic":"🌟","model":"读书分享让快乐加倍。"},{"pic":"📚","model":"好书值得大家一起读。"}]},{"id":"zh-g6b-24","title":"习作·让真情自然流露","ico":"💛","sub":"六年级下册","scenes":[{"pic":"💛","model":"那天，我心里特别感动。"},{"pic":"👵","model":"奶奶为我做了最爱吃的菜。"},{"pic":"😊","model":"她笑眯眯地看着我吃。"},{"pic":"🤝","model":"我紧紧抱住了奶奶。"},{"pic":"🌟","model":"真情不用华丽的词藻。"},{"pic":"💚","model":"把心里话自然地说出来。"}]},{"id":"zh-g5a-27","title":"口语交际 · 制定班级公约","ico":"📋","sub":"五年级上册 · 第一单元","scenes":[{"pic":"📋","model":"制定班级公约，要先听听大家的意见。"},{"pic":"🤝","model":"同学之间要互相帮助，友好相处。"},{"pic":"📚","model":"上课认真听讲，不随便插话。"},{"pic":"🧹","model":"保持教室整洁，轮流值日。"},{"pic":"⏰","model":"按时完成作业，不拖拉。"},{"pic":"✅","model":"公约制定好以后，大家共同遵守。"}]},{"id":"zh-g5a-xinaizhiwu","title":"习作 · 我的心爱之物","ico":"💛","sub":"五年级上册 · 第一单元","scenes":[{"pic":"💛","model":"我的心爱之物是一只旧布偶。"},{"pic":"👀","model":"它圆圆的脸，眼睛亮亮的。"},{"pic":"🎁","model":"它是我生日时收到的礼物。"},{"pic":"📚","model":"写作业时，它安静地陪着我。"},{"pic":"🌙","model":"睡觉前，我会把它放在枕边。"},{"pic":"🥰","model":"它陪伴我，也让我想起送礼物的人。"}]},{"id":"zh-g5a-manhualaoshi","title":"习作 · “漫画”老师","ico":"🎨","sub":"五年级上册 · 第二单元","scenes":[{"pic":"🎨","model":"我要用漫画的方式写一位老师。"},{"pic":"👀","model":"先抓住老师最有特点的外貌。"},{"pic":"💬","model":"再写一句老师常说的话。"},{"pic":"🏃","model":"还要写一件能表现性格的小事。"},{"pic":"😄","model":"夸张一点，人物会更鲜明。"},{"pic":"💛","model":"最后写出我对老师的喜爱。"}]},{"id":"zh-g5a-jiangushi","title":"口语交际 · 讲民间故事","ico":"🗣️","sub":"五年级上册 · 第三单元","scenes":[{"pic":"🗣️","model":"讲民间故事，要先说清人物。"},{"pic":"🏹","model":"海力布为了乡亲，勇敢地说出秘密。"},{"pic":"🐂","model":"牛郎勤劳善良，和老牛相依为命。"},{"pic":"🌌","model":"银河隔开牛郎织女，喜鹊搭起鹊桥。"},{"pic":"👂","model":"讲的时候声音要清楚，情节要有顺序。"},{"pic":"🌟","model":"最后可以说说故事告诉我们的道理。"}]},{"id":"zh-g5a-gushixinbian","title":"习作 · 故事新编","ico":"✏️","sub":"五年级上册 · 第三单元","scenes":[{"pic":"✏️","model":"故事新编可以从改变结局开始。"},{"pic":"🏹","model":"如果海力布没有变成石头，会发生什么？"},{"pic":"🐂","model":"如果老牛能说话，它会怎样帮助牛郎？"},{"pic":"🌌","model":"如果喜鹊每天搭桥，故事会怎样变化？"},{"pic":"🧩","model":"新情节要和原来的故事连得上。"},{"pic":"🌟","model":"结尾要让读者觉得合理又有趣。"}]},{"id":"zh-g5a-ershinian","title":"习作 · 二十年后的家乡","ico":"🏡","sub":"五年级上册 · 第四单元","scenes":[{"pic":"🏡","model":"二十年后，我又回到了家乡。"},{"pic":"🌳","model":"街道两旁种满了大树，空气更清新。"},{"pic":"🚇","model":"新的交通工具让出行又快又方便。"},{"pic":"🏫","model":"学校里有明亮的教室和大操场。"},{"pic":"👵","model":"乡亲们的生活更幸福，笑容更多。"},{"pic":"💛","model":"家乡变了样，我对它的爱没有变。"}]},{"id":"zh-g5a-29","title":"习作 · 介绍一种事物","ico":"🔍","sub":"五年级上册 · 第五单元","scenes":[{"pic":"🔍","model":"介绍一种事物，要先说清它是什么。"},{"pic":"👀","model":"再按顺序写它的外形特点。"},{"pic":"🧩","model":"还要介绍它的作用或生活习性。"},{"pic":"🔢","model":"列数字、作比较，能让说明更清楚。"},{"pic":"📝","model":"一段写一个方面，条理会更清楚。"},{"pic":"🌟","model":"最后总结它最值得介绍的特点。"}]},{"id":"zh-g5a-fumuzhiai","title":"口语交际 · 父母之爱","ico":"💛","sub":"五年级上册 · 第六单元","scenes":[{"pic":"💛","model":"父母的爱常常藏在小事里。"},{"pic":"🍚","model":"妈妈每天为我准备热乎乎的饭菜。"},{"pic":"🚲","model":"爸爸送我上学，路上总提醒我小心。"},{"pic":"📚","model":"我遇到困难时，他们陪我一起想办法。"},{"pic":"🤝","model":"表达爱不只说谢谢，也要主动帮忙。"},{"pic":"🌟","model":"理解父母，亲子之间会更温暖。"}]},{"id":"zh-g5a-xiangdui","title":"习作 · 我想对您说","ico":"✉️","sub":"五年级上册 · 第六单元","scenes":[{"pic":"✉️","model":"我想对您说，谢谢您一直陪着我。"},{"pic":"💛","model":"您辛劳工作，还关心我的学习。"},{"pic":"📚","model":"您鼓励我读书，让我越来越自信。"},{"pic":"😔","model":"有时候我不懂事，让您操心了。"},{"pic":"🤝","model":"以后我会多帮忙，少让您担心。"},{"pic":"🌟","model":"我爱您，也会用行动表达感谢。"}]},{"id":"zh-g5a-jijie","title":"习作 · 我最喜爱的季节","ico":"🍂","sub":"五年级上册 · 第七单元","scenes":[{"pic":"🍂","model":"我最喜爱的季节是秋天。"},{"pic":"🌼","model":"桂花开了，空气里都是香气。"},{"pic":"🍎","model":"果园里挂满了红红的果子。"},{"pic":"🍁","model":"落叶像小巴掌，铺满了小路。"},{"pic":"🏃","model":"凉爽的天气最适合到户外运动。"},{"pic":"💛","model":"秋天有收获，也有很多美好的回忆。"}]},{"id":"zh-g5a-tuijianshu","title":"习作 · 推荐一本书","ico":"📚","sub":"五年级上册 · 第八单元","scenes":[{"pic":"📚","model":"我想推荐一本有趣的故事书。"},{"pic":"👀","model":"先简单介绍书的主要内容。"},{"pic":"🌟","model":"再说说最吸引我的情节。"},{"pic":"💬","model":"还可以摘一句喜欢的话。"},{"pic":"🧠","model":"读完这本书，我明白了坚持的重要。"},{"pic":"🤝","model":"希望你也读一读，和我分享感受。"}]}];
  TEXT_LESSONS.push.apply(TEXT_LESSONS, ZH36_TEXT);
  POEMS.push.apply(POEMS, ZH36_POEMS);
  TALK_LESSONS.push.apply(TALK_LESSONS, ZH36_TALK);

  /* ---------- grade 1 semester 1 Chinese （人教版语文一上） ----------
     Lesson order and names follow the textbook contents page
     （我上学了 / 识字 / 汉语拼音 / 阅读 / 语文园地）; all practice
     content is original. Pinyin lessons practise only the letters
     of that textbook lesson, reusing the pinyin item builders. */
  CHAR_LESSONS.push(
    {id:"zh-g1a-riyueshanchuan", title:"日月山川", ico:"⛰️",
     sub:"一年级上册 · 第一单元", chars:[
      {c:"日", py:"rì", word:"日出", pic:"🌅", sentence:"太阳从东方升起。"},
      {c:"月", py:"yuè", word:"月亮", pic:"🌙", sentence:"月亮弯弯的。"},
      {c:"山", py:"shān", word:"大山", pic:"⛰️", sentence:"山上有大树。"},
      {c:"川", py:"chuān", word:"山川", pic:"🏞️", sentence:"祖国的山川真美。"},
      {c:"石", py:"shí", word:"石头", pic:"🪨", sentence:"石头硬硬的。"},
      {c:"田", py:"tián", word:"田地", pic:"🌾", sentence:"田里有禾苗。"},
      {c:"禾", py:"hé", word:"禾苗", pic:"🌱", sentence:"禾苗绿油油。"},
      {c:"木", py:"mù", word:"木头", pic:"🪵", sentence:"木头可以做桌子。"}]},
    {id:"zh-g1a-duiyunge", title:"对韵歌", ico:"☁️",
     sub:"一年级上册 · 第六单元", chars:[
      {c:"云", py:"yún", word:"白云", pic:"☁️", sentence:"白云飘呀飘。"},
      {c:"雨", py:"yǔ", word:"下雨", pic:"🌧️", sentence:"下雨要打伞。"},
      {c:"雪", py:"xuě", word:"雪花", pic:"❄️", sentence:"雪花白白的。"},
      {c:"风", py:"fēng", word:"大风", pic:"💨", sentence:"风把树叶吹跑了。"},
      {c:"花", py:"huā", word:"小花", pic:"🌸", sentence:"小花真漂亮。"},
      {c:"树", py:"shù", word:"大树", pic:"🌳", sentence:"大树高高的。"},
      {c:"鸟", py:"niǎo", word:"小鸟", pic:"🐦", sentence:"小鸟会唱歌。"},
      {c:"虫", py:"chóng", word:"小虫", pic:"🐛", sentence:"小虫爬呀爬。"}]},
    {id:"zh-g1a-riyueming", title:"日月明", ico:"🌞",
     sub:"一年级上册 · 第六单元", chars:[
      {c:"日", py:"rì", word:"日月", pic:"🌞", sentence:"日和月合起来是明。"},
      {c:"月", py:"yuè", word:"月亮", pic:"🌙", sentence:"月亮亮亮的。"},
      {c:"明", py:"míng", word:"明亮", pic:"💡", sentence:"教室里真明亮。"},
      {c:"田", py:"tián", word:"田地", pic:"🌾", sentence:"田里有禾苗。"},
      {c:"力", py:"lì", word:"力气", pic:"💪", sentence:"他的力气真大。"},
      {c:"男", py:"nán", word:"男生", pic:"👦", sentence:"男生和女生一起玩。"},
      {c:"尖", py:"jiān", word:"尖尖", pic:"✏️", sentence:"铅笔尖尖的。"},
      {c:"尘", py:"chén", word:"灰尘", pic:"🧹", sentence:"桌子上有灰尘。"}]}
  );
  TEXT_LESSONS.push(
    {id:"zh-g1a-zhongguoren", title:"我是中国人", ico:"🇨🇳",
     sub:"一年级上册 · 我上学了", name:"我是中国人", pic:"🇨🇳",
     words:[{w:"中国", py:"zhōng guó"}, {w:"国旗", py:"guó qí"},
       {w:"北京", py:"běi jīng"}, {w:"长江", py:"cháng jiāng"},
       {w:"黄河", py:"huáng hé"}],
     retell:["我是中国人，我的祖国是中国。",
       "五星红旗是我们的国旗，北京是首都。",
       "长江和黄河，是祖国的大江大河。"],
     quiz:[
       {q:"我们的首都是哪里？", answer:"北京",
        choices:["北京", "上海", "广州", "西安"]},
       {q:"我们的国旗叫什么？", answer:"五星红旗",
        choices:["五星红旗", "小红旗", "彩旗", "队旗"]}]},
    {id:"zh-g1a-zuguo", title:"我爱我们的祖国", ico:"❤️",
     sub:"一年级上册 · 我上学了", name:"我爱我们的祖国", pic:"❤️",
     words:[{w:"祖国", py:"zǔ guó"}, {w:"山河", py:"shān hé"},
       {w:"国歌", py:"guó gē"}, {w:"红旗", py:"hóng qí"},
       {w:"家乡", py:"jiā xiāng"}],
     retell:["我们的祖国山河美丽。",
       "升国旗的时候，我们唱国歌。",
       "我爱我的家乡，也爱我们的祖国。"],
     quiz:[
       {q:"升国旗的时候我们唱什么？", answer:"国歌",
        choices:["国歌", "儿歌", "生日歌", "摇篮曲"]},
       {q:"祖国的山河怎么样？", answer:"美丽",
        choices:["美丽", "难看", "很小", "很黑"]}]},
    {id:"zh-g1a-xiaoxuesheng", title:"我是小学生", ico:"🎒",
     sub:"一年级上册 · 我上学了", name:"我是小学生", pic:"🎒",
     words:[{w:"学校", py:"xué xiào"}, {w:"老师", py:"lǎo shī"},
       {w:"同学", py:"tóng xué"}, {w:"书包", py:"shū bāo"},
       {w:"课堂", py:"kè táng"}],
     retell:["我上一年级啦，我是小学生了。",
       "学校里有老师，还有许多新同学。",
       "上课的时候，我认真听老师讲。"],
     quiz:[
       {q:"上课的时候应该怎么做？", answer:"认真听",
        choices:["认真听", "大声说话", "跑来跑去", "睡觉"]},
       {q:"学校里教我们读书的是谁？", answer:"老师",
        choices:["老师", "医生", "司机", "农民"]}]},
    {id:"zh-g1a-aixueyuwen", title:"我爱学语文", ico:"📖",
     sub:"一年级上册 · 我上学了", name:"我爱学语文", pic:"📖",
     words:[{w:"语文", py:"yǔ wén"}, {w:"汉字", py:"hàn zì"},
       {w:"拼音", py:"pīn yīn"}, {w:"读书", py:"dú shū"},
       {w:"故事", py:"gù shi"}],
     retell:["语文课上，我们认汉字，学拼音。",
       "拼音是认字的小帮手。",
       "我爱读书，书里有许多好故事。"],
     quiz:[
       {q:"认字的小帮手是什么？", answer:"拼音",
        choices:["拼音", "橡皮", "尺子", "书包"]},
       {q:"书里有什么？", answer:"好故事",
        choices:["好故事", "糖果", "玩具", "小猫"]}]},
    {id:"zh-g1a-yuandi1", title:"语文园地一", ico:"🧺",
     sub:"一年级上册 · 第一单元", name:"语文园地一", pic:"🧺",
     words:[{w:"天地", py:"tiān dì"}, {w:"金木", py:"jīn mù"},
       {w:"口耳", py:"kǒu ěr"}, {w:"日月", py:"rì yuè"},
       {w:"山川", py:"shān chuān"}],
     retell:["这一单元我们认识了天、地、人。",
       "还认识了金、木、水、火、土。",
       "口、耳、目、手、足，都是我们身体的一部分。"],
     quiz:[
       {q:"哪个字是身体的一部分？", answer:"耳",
        choices:["耳", "山", "水", "火"]},
       {q:"“日月山川”里哪个字和水有关？", answer:"川",
        choices:["川", "日", "月", "山"]}]},
    {id:"zh-g1a-dushuba", title:"快乐读书吧 · 读书真快乐", ico:"📚",
     sub:"一年级上册 · 第一单元", name:"读书真快乐", pic:"📚",
     words:[{w:"读书", py:"dú shū"}, {w:"故事", py:"gù shi"},
       {w:"图画书", py:"tú huà shū"}, {w:"快乐", py:"kuài lè"},
       {w:"朋友", py:"péng you"}],
     retell:["读书真快乐，书里有好听的故事。",
       "图画书里有漂亮的图画。",
       "和朋友一起读书，更快乐。"],
     quiz:[
       {q:"图画书里有什么？", answer:"漂亮的图画",
        choices:["漂亮的图画", "糖果", "小汽车", "气球"]},
       {q:"和谁一起读书更快乐？", answer:"朋友",
        choices:["朋友", "小猫", "小狗", "大象"]}]},
    {id:"zh-g1a-yuandi2", title:"语文园地二", ico:"🧺",
     sub:"一年级上册 · 第二单元", name:"语文园地二", pic:"🧺",
     words:[{w:"拼音", py:"pīn yīn"}, {w:"声母", py:"shēng mǔ"},
       {w:"韵母", py:"yùn mǔ"}, {w:"爸爸", py:"bà ba"},
       {w:"妈妈", py:"mā ma"}],
     retell:["这一单元我们学了单韵母和声母。",
       "a、o、e、i、u、ü是单韵母。",
       "b、p、m、f、d、t、n、l是声母。"],
     quiz:[
       {q:"哪个是单韵母？", answer:"a",
        choices:["a", "b", "m", "d"]},
       {q:"哪个是声母？", answer:"p",
        choices:["p", "o", "e", "ü"]}]},
    {id:"zh-g1a-yuandi3", title:"语文园地三", ico:"🧺",
     sub:"一年级上册 · 第三单元", name:"语文园地三", pic:"🧺",
     words:[{w:"鸽子", py:"gē zi"}, {w:"孔雀", py:"kǒng què"},
       {w:"猴子", py:"hóu zi"}, {w:"公鸡", py:"gōng jī"},
       {w:"西瓜", py:"xī guā"}],
     retell:["这一单元的声母都学完啦。",
       "g、k、h、j、q、x，要读准。",
       "zh、ch、sh、r和z、c、s，长得像，要分清。"],
     quiz:[
       {q:"“鸽子”的声母是哪个？", answer:"g",
        choices:["g", "k", "h", "j"]},
       {q:"“西瓜”的声母是哪个？", answer:"x",
        choices:["x", "q", "j", "s"]}]},
    {id:"zh-g1a-yuandi4", title:"语文园地四", ico:"🧺",
     sub:"一年级上册 · 第四单元", name:"语文园地四", pic:"🧺",
     words:[{w:"爱心", py:"ài xīn"}, {w:"杯子", py:"bēi zi"},
       {w:"小猫", py:"xiǎo māo"}, {w:"小狗", py:"xiǎo gǒu"},
       {w:"小牛", py:"xiǎo niú"}],
     retell:["这一单元我们学了复韵母和鼻韵母。",
       "ai、ei、ui、ao、ou、iu，读的时候口型会变。",
       "an、en、in和ang、eng、ing、ong，要分清前鼻音和后鼻音。"],
     quiz:[
       {q:"“小猫”的韵母是哪个？", answer:"ao",
        choices:["ao", "ou", "iu", "ai"]},
       {q:"哪个是后鼻韵母？", answer:"ang",
        choices:["ang", "an", "en", "in"]}]},
    {id:"zh-g1a-yuandi5", title:"语文园地五", ico:"🧺",
     sub:"一年级上册 · 第五单元", name:"语文园地五", pic:"🧺",
     words:[{w:"秋天", py:"qiū tiān"}, {w:"江南", py:"jiāng nán"},
       {w:"雪地", py:"xuě dì"}, {w:"四季", py:"sì jì"},
       {w:"树叶", py:"shù yè"}],
     retell:["这一单元我们读了秋天和四季。",
       "江南的莲叶又大又绿，小鱼在莲叶间游。",
       "雪地里，小动物们的脚印像一幅幅图画。"],
     quiz:[
       {q:"江南的小鱼在哪里游？", answer:"莲叶间",
        choices:["莲叶间", "大海里", "池塘边", "小河里"]},
       {q:"一年有几个季节？", answer:"四个",
        choices:["四个", "两个", "三个", "五个"]}]},
    {id:"zh-g1a-yuandi6", title:"语文园地六", ico:"🧺",
     sub:"一年级上册 · 第六单元", name:"语文园地六", pic:"🧺",
     words:[{w:"对韵", py:"duì yùn"}, {w:"日月", py:"rì yuè"},
       {w:"书包", py:"shū bāo"}, {w:"国旗", py:"guó qí"},
       {w:"学校", py:"xué xiào"}],
     retell:["对韵歌里，云对雨，雪对风。",
       "日和月合起来是明，田和力合起来是男。",
       "升国旗的时候，我们立正敬礼。"],
     quiz:[
       {q:"“日”和“月”合起来是什么字？", answer:"明",
        choices:["明", "男", "尖", "尘"]},
       {q:"升国旗的时候应该怎么做？", answer:"立正敬礼",
        choices:["立正敬礼", "跑来跑去", "大声说话", "低头玩"]}]},
    {id:"zh-g1a-liangjianbao", title:"两件宝", ico:"🙌",
     sub:"一年级上册 · 第七单元", name:"两件宝", pic:"🙌",
     words:[{w:"双手", py:"shuāng shǒu"}, {w:"大脑", py:"dà nǎo"},
       {w:"做事", py:"zuò shì"}, {w:"思考", py:"sī kǎo"},
       {w:"宝贝", py:"bǎo bèi"}],
     retell:["我们有两件宝贝，一件是双手，一件是大脑。",
       "双手会做事，大脑会思考。",
       "双手和大脑一起用，做事又快又好。"],
     quiz:[
       {q:"我们的两件宝是什么？", answer:"双手和大脑",
        choices:["双手和大脑", "书包和铅笔", "眼睛和耳朵", "桌子和椅子"]},
       {q:"大脑会做什么？", answer:"思考",
        choices:["思考", "跑步", "唱歌", "画画"]}]},
    {id:"zh-g1a-yuandi7", title:"语文园地七", ico:"🧺",
     sub:"一年级上册 · 第七单元", name:"语文园地七", pic:"🧺",
     words:[{w:"小船", py:"xiǎo chuán"}, {w:"影子", py:"yǐng zi"},
       {w:"星星", py:"xīng xing"}, {w:"月亮", py:"yuè liang"},
       {w:"双手", py:"shuāng shǒu"}],
     retell:["弯弯的月亮像一条小小的船。",
       "影子常常跟着我，像我的好朋友。",
       "双手和大脑，是我们的两件宝。"],
     quiz:[
       {q:"弯弯的月亮像什么？", answer:"小船",
        choices:["小船", "汽车", "房子", "皮球"]},
       {q:"影子像我的什么？", answer:"好朋友",
        choices:["好朋友", "小狗", "书包", "帽子"]}]},
    {id:"zh-g1a-yudianer", title:"雨点儿", ico:"🌧️",
     sub:"一年级上册 · 第八单元", name:"雨点儿", pic:"🌧️",
     words:[{w:"雨点儿", py:"yǔ diǎn er"}, {w:"花朵", py:"huā duǒ"},
       {w:"小草", py:"xiǎo cǎo"}, {w:"池塘", py:"chí táng"},
       {w:"乌云", py:"wū yún"}],
     retell:["小雨点儿从乌云里落下来。",
       "有的落在池塘里，在水里睡觉。",
       "有的落在花园里，花儿更红了，草儿更绿了。"],
     quiz:[
       {q:"雨点儿从哪里落下来？", answer:"乌云里",
        choices:["乌云里", "大树上", "房子里", "小河里"]},
       {q:"雨点儿落在花园里，花儿怎么样了？", answer:"更红了",
        choices:["更红了", "更黄了", "不见了", "睡着了"]}]},
    {id:"zh-g1a-yuandi8", title:"语文园地八", ico:"🧺",
     sub:"一年级上册 · 第八单元", name:"语文园地八", pic:"🧺",
     words:[{w:"尾巴", py:"wěi ba"}, {w:"乌鸦", py:"wū yā"},
       {w:"雨点儿", py:"yǔ diǎn er"}, {w:"瓶子", py:"píng zi"},
       {w:"石子", py:"shí zi"}],
     retell:["猴子的尾巴长，兔子的尾巴短，孔雀的尾巴最好看。",
       "乌鸦把石子放进瓶子里，喝到了水。",
       "雨点儿落在花园里，花儿更红，草儿更绿。"],
     quiz:[
       {q:"课文里，谁的尾巴最好看？", answer:"孔雀",
        choices:["孔雀", "猴子", "兔子", "松鼠"]},
       {q:"乌鸦把什么放进瓶子里？", answer:"石子",
        choices:["石子", "树叶", "沙子", "木头"]}]}
  );

  var CHINESE_GROUPS = [
    {id:"zh-pinyin", title:"拼音", ico:"🔤",
     sub:"声母、韵母、声调和拼读", lessons:[
      {id:"zh-initials", title:"声母", ico:"🅱️", sub:"b p m f…",
       teach:function(diff){
         return [
           teachSlide("🔤", "什么是拼音？",
             "拼音是帮我们读汉字的小帮手。每个音节都有声母和韵母。"),
           teachSlide("👨", "声母在前面",
             "“爸”读 bà，b是声母，à是韵母。声母在最前面，读得轻而短。"),
           teachSlide("🎵", "读一读",
             "b p m f，d t n l，g k h，j q x。跟着Sunny读一读！",
             "声母有：波、坡、摸、佛，得、特、讷、勒，哥、科、喝，鸡、七、西。"),
           teachSlide("⭐", "轮到你啦",
             "听一听词语，找出它的声母。点一个，或者说出来！")];
       },
       build:function(diff){
         return buildPinyinItems(PINYIN_INITIALS, "initial", diff);
       }},
      {id:"zh-finals", title:"韵母", ico:"🅰️", sub:"a o e，ai ei ui…",
       teach:function(diff){
         return [
           teachSlide("🔤", "韵母在后面",
             "“猫”读 māo，m是声母，ao是韵母。韵母在声母后面，读得响而长。"),
           teachSlide("🐱🐶🐮", "举个例子",
             "猫的韵母是ao，狗的韵母是ou，牛的韵母是iu。"),
           teachSlide("🎵", "读一读",
             "a o e，i u ü，ai ei ui，ao ou iu。跟着Sunny读一读！",
             "韵母有：啊、喔、鹅，衣、乌、鱼，爱、诶、威，熬、欧、优。"),
           teachSlide("⭐", "轮到你啦",
             "听一听词语，找出它的韵母。点一个，或者说出来！")];
       },
       build:function(diff){
         return buildPinyinItems(PINYIN_FINALS, "final", diff);
       }},
      {id:"zh-whole", title:"整体认读音节", ico:"🧩",
       sub:"zhi chi shi，一下子读出来",
       teach:function(diff){
         return [
           teachSlide("🧩", "不用拼，一下子读",
             "有些音节不用拼，要整体认读。比如 zhi、chi、shi、ri，看到就要一下子读出来。"),
           teachSlide("🕷️🦁☀️", "举个例子",
             "zhi是蜘蛛的蜘，shi是狮子的狮，ri是太阳的日。"),
           teachSlide("⭐", "轮到你啦",
             "看清音节，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildPinyinItems(PINYIN_WHOLE, "whole", diff);
       }},
      {id:"zh-tones", title:"声调", ico:"🎵",
       sub:"一声平，二声扬，三声拐弯，四声降",
       teach:function(diff){
         return [
           teachSlide("🎵", "四个声调",
             "拼音有四个声调：一声平平的，二声往上扬，三声拐个弯，四声往下降。"),
           teachSlide("👩🐴", "举个例子",
             "mā是妈妈，má是麻花，mǎ是小马，mà是骂人。同样的拼音，声调不同，意思就不一样。"),
           teachSlide("👀", "看符号",
             "一声是ˉ，二声是ˊ，三声是ˇ，四声是ˋ。看清符号，就知道是第几声。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildToneItems(diff);
       }},
      {id:"zh-blend", title:"拼读练习", ico:"🧩",
       sub:"声母韵母拼一拼",
       teach:function(diff){
         return [
           teachSlide("🧩", "拼一拼",
             "声母和韵母拼在一起，就是一个音节。b和a拼成ba，加上第四声，bà，爸爸的爸。"),
           teachSlide("🐴🌸", "举个例子",
             "m和a拼成ma，第三声mǎ，小马的马。h和ua拼成hua，第一声huā，小花的花。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢拼，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildBlendItems(diff);
       }}
    ]},
    {id:"zh-chars", title:"识字", ico:"🀄",
     sub:"认汉字，读句子",
     lessons:CHAR_LESSONS.map(function(lesson){
       return {id:lesson.id, title:lesson.title, ico:lesson.ico,
         sub:lesson.sub,
         teach:function(diff){ return charTeachSlides(lesson); },
         build:function(diff){ return buildCharItems(lesson, diff); }};
     })},
    {id:"zh-poems", title:"古诗", ico:"📜",
     sub:"一句一句听，一句一句背",
     lessons:POEMS.map(function(poem){
       return {id:poem.id, title:poem.title, ico:poem.ico,
         sub:poem.sub,
         teach:function(diff){ return poemTeachSlides(poem); },
         build:function(diff){ return buildPoemItems(poem, diff); }};
     })},
    {id:"zh-texts", title:"课文", ico:"📖",
     sub:"一二年级课文，生字词和复述",
     lessons:TEXT_LESSONS.map(function(lesson){
       return {id:lesson.id, title:lesson.title, ico:lesson.ico,
         sub:lesson.sub,
         teach:function(diff){ return textTeachSlides(lesson); },
         build:function(diff){ return buildTextItems(lesson, diff); }};
     })},
    {id:"zh-talk", title:"看图说话", ico:"🖼️",
     sub:"看图说一句话",
     lessons:TALK_LESSONS.map(function(lesson){
       return {id:lesson.id, title:lesson.title, ico:lesson.ico,
         sub:lesson.sub,
         teach:function(diff){ return talkTeachSlides(lesson); },
         build:function(diff){ return buildTalkItems(lesson, diff); }};
     })}
  ];



  /* grade 1 semester 1 pinyin lessons （汉语拼音）: each lesson
     practises only its own letters from the textbook contents. */
  pySubset = function pySubset(list, ps){
    return ps.map(function(p){
      for(var i = 0; i < list.length; i++)
        if(list[i].p === p) return list[i];
      return null;
    }).filter(Boolean);
  };

  pyLesson = function pyLesson(id, title, ico, sub, list, kind, teachText, teachSpeak){
    return {id:id, title:title, ico:ico, sub:sub,
      teach:function(diff){
        return [
          teachSlide("🔤", title, teachText, teachSpeak),
          teachSlide("🎵", "读一读",
            "跟着Sunny大声读，读准每一个音。",
            "跟着Sunny大声读，读准每一个音。"),
          teachSlide("⭐", "轮到你啦",
            "听一听词语，找出它的" + (kind === "initial" ? "声母" : "韵母")
              + "。点一个，或者说出来！")];
      },
      build:function(diff){
        var items = [];
        while(items.length < 10)
          items = items.concat(buildPinyinItems(list, kind, diff));
        return shuffle(items).slice(0, 10);
      }};
  };

  CHINESE_GROUPS[0].lessons.push(
    pyLesson("zh-g1a-py-aoe", "a o e", "🅰️", "一年级上册 · 第二单元",
      pySubset(PINYIN_FINALS, ["a", "o", "e"]), "final",
      "a、o、e是单韵母。张大嘴巴a，圆圆嘴巴o，扁扁嘴巴e。",
      "啊、喔、鹅是单韵母。张大嘴巴啊，圆圆嘴巴喔，扁扁嘴巴鹅。"),
    pyLesson("zh-g1a-py-iuyu", "i u ü", "🅰️", "一年级上册 · 第二单元",
      pySubset(PINYIN_FINALS, ["i", "u", "ü"]), "final",
      "i、u、ü也是单韵母。牙齿对齐i，嘴巴突出u，ü像小鱼吐泡泡。",
      "衣、乌、鱼也是单韵母。牙齿对齐衣，嘴巴突出乌，鱼像小鱼吐泡泡。"),
    pyLesson("zh-g1a-py-bpmf", "b p m f", "🅱️", "一年级上册 · 第二单元",
      pySubset(PINYIN_INITIALS, ["b", "p", "m", "f"]), "initial",
      "b、p、m、f是声母，读得轻而短。爸爸的b，苹果的p，妈妈的m，飞机的f。",
      "波、坡、摸、佛是声母，读得轻而短。爸爸的波，苹果的坡，妈妈的摸，飞机的佛。"),
    pyLesson("zh-g1a-py-dtnl", "d t n l", "🅱️", "一年级上册 · 第二单元",
      pySubset(PINYIN_INITIALS, ["d", "t", "n", "l"]), "initial",
      "d、t、n、l是声母。大象的d，兔子的t，牛奶的n，老虎的l。",
      "得、特、讷、勒是声母。大象的得，兔子的特，牛奶的讷，老虎的勒。"),
    pyLesson("zh-g1a-py-gkh", "g k h", "🅱️", "一年级上册 · 第三单元",
      pySubset(PINYIN_INITIALS, ["g", "k", "h"]), "initial",
      "g、k、h是声母。鸽子的g，孔雀的k，猴子的h。",
      "哥、科、喝是声母。鸽子的哥，孔雀的科，猴子的喝。"),
    pyLesson("zh-g1a-py-jqx", "j q x", "🅱️", "一年级上册 · 第三单元",
      pySubset(PINYIN_INITIALS, ["j", "q", "x"]), "initial",
      "j、q、x是声母。公鸡的j，气球的q，西瓜的x。",
      "鸡、七、西是声母。公鸡的鸡，气球的七，西瓜的西。"),
    pyLesson("zh-g1a-py-zcs", "z c s", "🅱️", "一年级上册 · 第三单元",
      pySubset(PINYIN_INITIALS, ["z", "c", "s"]), "initial",
      "z、c、s是平舌音。写字的z，小草的c，雨伞的s。",
      "资、雌、思是平舌音。写字的资，小草的雌，雨伞的思。"),
    pyLesson("zh-g1a-py-zhchshr", "zh ch sh r", "🅱️", "一年级上册 · 第三单元",
      pySubset(PINYIN_INITIALS, ["zh", "ch", "sh", "r"]), "initial",
      "zh、ch、sh、r是翘舌音，舌头要翘起来。蜘蛛的zh，喝茶的ch，狮子的sh，太阳的r。",
      "知、吃、诗、日是翘舌音，舌头要翘起来。蜘蛛的知，喝茶的吃，狮子的诗，太阳的日。"),
    pyLesson("zh-g1a-py-yw", "y w", "🅱️", "一年级上册 · 第三单元",
      pySubset(PINYIN_INITIALS, ["y", "w"]), "initial",
      "y、w是声母。小鱼的y，娃娃的w。",
      "衣、乌是声母。小鱼的衣，娃娃的乌。"),
    pyLesson("zh-g1a-py-aieiui", "ai ei ui", "🅰️", "一年级上册 · 第四单元",
      pySubset(PINYIN_FINALS, ["ai", "ei", "ui"]), "final",
      "ai、ei、ui是复韵母。爱心的ai，杯子的ei，喝水的ui。",
      "爱、诶、威是复韵母。爱心的爱，杯子的诶，喝水的威。"),
    pyLesson("zh-g1a-py-aoouiu", "ao ou iu", "🅰️", "一年级上册 · 第四单元",
      pySubset(PINYIN_FINALS, ["ao", "ou", "iu"]), "final",
      "ao、ou、iu是复韵母。小猫的ao，小狗的ou，小牛的iu。",
      "熬、欧、优是复韵母。小猫的熬，小狗的欧，小牛的优。"),
    pyLesson("zh-g1a-py-ieueer", "ie üe er", "🅰️", "一年级上册 · 第四单元",
      pySubset(PINYIN_FINALS, ["ie", "üe", "er"]), "final",
      "ie、üe是复韵母，er是特殊韵母。叶子的ie，月亮的üe，耳朵的er。",
      "耶、约、耳。叶子的耶，月亮的约，耳朵的耳。"),
    pyLesson("zh-g1a-py-anenin", "an en in un ün", "🅰️", "一年级上册 · 第四单元",
      pySubset(PINYIN_FINALS, ["an", "en", "in", "un", "ün"]), "final",
      "an、en、in、un、ün是前鼻韵母。大山的an，大门的en，爱心的in，春天的un，白云的ün。",
      "安、恩、音、温、军是前鼻韵母。大山的安，大门的恩，爱心的音，春天的温，白云的军。"),
    pyLesson("zh-g1a-py-angengingong", "ang eng ing ong", "🅰️",
      "一年级上册 · 第四单元",
      pySubset(PINYIN_FINALS, ["ang", "eng", "ing", "ong"]), "final",
      "ang、eng、ing、ong是后鼻韵母。山羊的ang，台灯的eng，星星的ing，小龙的ong。",
      "昂、风、鹰、龙是后鼻韵母。山羊的昂，台灯的风，星星的鹰，小龙的龙。")
  );

  /* ---------- 语文基础教学 (zero-basis bridging) ----------
     A parallel 基础教学 track for a child who has never
     learned Chinese formally: what a character is, what
     pinyin is, single vowels, first initials, tones,
     blending, first characters with stories, then words,
     sentences, measure words, antonyms and punctuation.
     Every lesson explains from absolute zero in detail
     with life examples and tap-to-answer mini quizzes,
     and practice stays on-topic (no 易错题 trap jumps). */
  var buildBasicChoiceItems = function buildBasicChoiceItems(pool, diff){
    return shuffle(pool.slice()).slice(0, 10).map(function(it){
      var aliases = {};
      it[2].forEach(function(c){ aliases[c] = [c]; });
      return {kind:"choice", text:it[0], pic:it[4] || "💬",
        answer:it[1], choices:shuffle(it[2].slice()),
        voiceAliases:aliases,
        speak:it[0] + "点一个答案，或者说出来！",
        explain:[it[3]]};
    });
  };

  var buildBasicCharItems = function buildBasicCharItems(lesson, diff){
    var chars = lesson.chars;
    var items = chars.map(function(ch){
      if(diff === "easy"){
        var others = shuffle(chars.filter(function(x){
          return x.c !== ch.c;
        })).slice(0, 3);
        var aliases = {};
        chars.forEach(function(x){ aliases[x.c] = [x.c, x.word]; });
        return {kind:"choice",
          text:"哪个字是“" + ch.word + "”的“" + ch.c + "”？",
          pic:ch.pic, answer:ch.c,
          choices:shuffle([ch.c].concat(
            others.map(function(x){ return x.c; }))),
          voiceAliases:aliases,
          speak:ch.word + "。哪个字读" + ch.py
            + "？点一个，或者说出来！",
          explain:["“" + ch.word + "”的“" + ch.c + "”读 " + ch.py,
            "组词：" + ch.word + "。造句：" + ch.sentence]};
      }
      return {kind:"read", pic:ch.pic, bigText:ch.c,
        subText:diff === "hard" ? ch.word : ch.py + " · " + ch.word,
        text:ch.sentence,
        speak:"这个字读" + ch.py + "，" + ch.c + "。组词：" + ch.word
          + "。跟我读：" + ch.sentence + "现在你读一遍！",
        helpSpeak:"再听一遍：" + ch.sentence + "。你来读一遍！",
        checkText:function(transcript){
          var t = stripPunct(transcript);
          if(t.indexOf(ch.c) > -1 || t.indexOf(ch.word) > -1)
            return true;
          var sent = stripPunct(ch.sentence), hit = 0;
          for(var i = 0; i < sent.length; i++)
            if(t.indexOf(sent.charAt(i)) > -1) hit++;
          return hit >= (diff === "hard" ? 3 : 2);
        },
        praiseText:"读得真好！"};
    });
    var review = shuffle(chars).slice(0, 2).map(function(ch){
      var others = shuffle(chars.filter(function(x){
        return x.c !== ch.c && x.py !== ch.py;
      })).slice(0, 3);
      var aliases = {};
      chars.forEach(function(x){ aliases[x.c] = [x.c, x.word]; });
      return {kind:"choice", text:"哪个字读“" + ch.py + "”？",
        pic:"👂", answer:ch.c,
        choices:shuffle([ch.c].concat(
          others.map(function(x){ return x.c; }))),
        voiceAliases:aliases,
        speak:"听一听：" + ch.word + "。哪个字读" + ch.py
          + "？点一个，或者说出来！",
        explain:["“" + ch.c + "”读 " + ch.py + "，组词：" + ch.word]};
    });
    return items.concat(review);
  };

  var basicCharLesson = function basicCharLesson(lesson){
    return {id:lesson.id, title:lesson.title, ico:lesson.ico,
      sub:lesson.sub,
      teach:function(diff){
        var list = lesson.chars.map(function(ch){
          return ch.c + " " + ch.py + "（" + ch.word + "）";
        }).join("、");
        var examples = lesson.chars.slice(0, 3).map(function(ch){
          return "“" + ch.c + "”组词" + ch.word + "，造句："
            + ch.sentence;
        }).join("");
        return [
          teachSlide("🌱", "小白先修：先想一想", lesson.intro),
          teachSlide(lesson.ico, "汉字小故事", lesson.story),
          teachSlide("🀄", "认一认这几个字",
            "这节课认" + lesson.chars.length + "个字：" + list
            + "。先看字形，再读拼音，最后想意思，一个一个慢慢来。"),
          teachSlide("💬", "组词和造句", examples
            + "字能组成词，词能组成句子，这样就能说话、写故事啦。"),
          teachSlide("👀", "易混提醒", lesson.tip,
            null, lesson.quiz),
          teachSlide("⭐", "轮到你啦",
            "大声读出来，或者点一个答案。读错了也没关系，Sunny会再示范一遍！")];
      },
      build:function(diff){ return buildBasicCharItems(lesson, diff); }};
  };

  var ZH_BASIC_GROUPS = [
    {id:"zh-start", title:"零基础起步", ico:"🌱",
     sub:"没学过语文也别怕，从认识汉字和拼音开始", lessons:[
      {id:"zh-basic-hanzi", title:"认识汉字：字是什么", ico:"🀄",
       sub:"汉字是画出来的符号",
       teach:function(diff){
         return [
           teachSlide("🌱", "没学过也没关系",
             "没学过语文完全没关系！我们从最开始学：汉字，就是我们写字用的符号。每个汉字都有自己的样子、读音和意思。比如“人”，读rén，表示人。",
             null, {q:"汉字是什么？",
               choices:["写字用的符号", "一种玩具", "一首歌"],
               answer:"写字用的符号",
               hint:"汉字是写字用的符号，每个字都有读音和意思！"}),
           teachSlide("🌞🌙⛰️", "汉字像一幅画",
             "很久很久以前，人们照着东西的样子画出汉字：太阳画成“日”，月亮画成“月”，大山画成“山”，流水画成“水”。所以汉字里藏着图画，看字形能猜意思。",
             null, {q:"“山”这个字像什么？",
               choices:["一座大山", "一条小鱼", "一朵花"],
               answer:"一座大山",
               hint:"山有三个尖尖，像大山的山峰！"}),
           teachSlide("👀", "一个字，一个音节",
             "读汉字时，一个字读一个音：“天”读tiān，“地”读dì。字上面的拼音，就是帮我们读出这个音的小帮手。"),
           teachSlide("💬", "字、词、句子",
             "一个字是一个字，几个字合起来是词，词排成一串是句子。比如“月”是一个字，“月亮”是一个词，“月亮弯弯的”是一句话。",
             null, {q:"“月亮”是什么？",
               choices:["一个字", "一个词", "一首诗"],
               answer:"一个词",
               hint:"月和亮两个字合起来，是一个词！"}),
           teachSlide("📖", "汉字到处都是",
             "书上、招牌上、包装上，到处都是汉字。认识汉字，就能自己读故事、看懂路牌，特别厉害。我们一个一个慢慢认。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案。答对了有星星哦！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["哪个字表示太阳？", "日", ["日", "月", "山", "水"], "“日”是太阳，读rì，日出就是太阳升起。", "🌞"],
           ["哪个字表示月亮？", "月", ["月", "日", "火", "木"], "“月”是月亮，读yuè。", "🌙"],
           ["哪个字表示大山？", "山", ["山", "水", "田", "石"], "“山”像一座大山，读shān。", "⛰️"],
           ["哪个字表示水？", "水", ["水", "火", "山", "人"], "“水”读shuǐ，喝水的水。", "💧"],
           ["哪个字表示人？", "人", ["人", "大", "天", "口"], "“人”读rén，一撇一捺像一个人站着。", "🧑"],
           ["“月亮”是一个什么？", "词", ["词", "字", "拼音", "标点"], "月和亮两个字合起来，是一个词。", "💬"],
           ["“月亮弯弯的”是一句什么？", "句子", ["句子", "词", "字", "拼音"], "词排成一串，是一句话，也就是句子。", "📖"],
           ["汉字上面的拼音有什么用？", "帮我们读出读音", ["帮我们读出读音", "装饰好看", "表示大小", "没有用"], "拼音是小帮手，帮我们读出汉字的音。", "🔤"],
           ["哪个字读tiān，表示天空？", "天", ["天", "地", "人", "大"], "“天”读tiān，蓝蓝的天空。", "☁️"],
           ["哪个字表示嘴巴？", "口", ["口", "目", "耳", "手"], "“口”读kǒu，像张开的嘴巴。", "👄"]
         ], diff);
       }},
      {id:"zh-basic-pinyin-what", title:"拼音是什么", ico:"🔤",
       sub:"声母、韵母、声调，三部分",
       teach:function(diff){
         return [
           teachSlide("🌱", "拼音是小帮手",
             "不认识的汉字怎么办？看它上面的拼音！拼音用字母拼出读音，帮我们把字读出来。比如“爸”上面写着bà，我们就能读出“爸”。",
             null, {q:"拼音有什么用？",
               choices:["帮我们读汉字", "代替汉字写故事", "画画用的"],
               answer:"帮我们读汉字",
               hint:"拼音是读汉字的小帮手！"}),
           teachSlide("🧩", "音节有三部分",
             "一个拼音音节有三部分：前面的叫声母，后面的叫韵母，头顶的小符号叫声调。比如bà：b是声母，à是韵母，头顶的符号是第四声。",
             null, {q:"bà里面，b是什么？",
               choices:["声母", "韵母", "声调"], answer:"声母",
               hint:"声母在最前面，b在前面，是声母！"}),
           teachSlide("👨", "声母在前面，读得轻短",
             "声母在音节最前面，读得轻而短：爸爸的b，妈妈的m。韵母在后面，读得响而长：爸爸的à，妈妈的ā。",
             null, {q:"mā里面，ā是什么？",
               choices:["声母", "韵母", "汉字"], answer:"韵母",
               hint:"韵母在声母后面，ā在m后面，是韵母！"}),
           teachSlide("🎵", "声调决定意思",
             "同样的字母，声调不同，意思就不同：mā是妈妈，mǎ是小马。声调有四个，后面我们会慢慢学。"),
           teachSlide("👀", "先认字母，再拼读",
             "学拼音的顺序是：先认单韵母a o e，再认声母b p m f，然后把声母韵母拼起来，最后加上声调。一小步一小步来。"),
           teachSlide("⭐", "轮到你啦",
             "听一听词语，找出它的声母、韵母或声调。点一个，或者说出来！")];
       },
       build:function(diff){
         return buildPinyinItems(
             pySubset(PINYIN_INITIALS, ["b", "p", "m", "f"]),
             "initial", diff)
           .concat(buildPinyinItems(
             pySubset(PINYIN_FINALS, ["a", "o", "e"]), "final", diff))
           .concat(buildToneItems(diff).slice(0, 3));
       }},
      {id:"zh-basic-vowels", title:"单韵母 a o e i u ü", ico:"🅰️",
       sub:"张大嘴巴a，圆圆嘴巴o",
       teach:function(diff){
         return [
           teachSlide("🌱", "先学六个单韵母",
             "单韵母有六个：a、o、e、i、u、ü。它们是拼音里最基础的音，读的时候嘴巴不动，声音响亮。先把它们读准，后面拼读就容易啦。",
             "先学六个单韵母：啊、喔、鹅、衣、乌、鱼。它们是拼音里最基础的音，读的时候嘴巴不动，声音响亮。",
             {q:"单韵母一共有几个？",
               choices:["4个", "6个", "10个"], answer:"6个",
               hint:"a、o、e、i、u、ü，一共6个！"}),
           teachSlide("👄", "a o e 的口型",
             "张大嘴巴读a，像医生看嗓子；嘴巴圆圆读o，像公鸡喔喔叫；嘴巴扁扁读e，像白鹅的鹅。",
             "张大嘴巴读啊，嘴巴圆圆读喔，嘴巴扁扁读鹅。",
             {q:"张大嘴巴读的是哪个？",
               choices:["a", "o", "e"], answer:"a",
               hint:"张大嘴巴，啊——就是a！"}),
           teachSlide("👄", "i u ü 的口型",
             "牙齿对齐、嘴巴扁扁读i，像衣服的衣；嘴巴突出成小圆读u，像乌鸦的乌；ü像小鱼吐泡泡，嘴巴圆圆的，舌头往前。",
             "牙齿对齐读衣，嘴巴突出读乌，鱼像小鱼吐泡泡。",
             {q:"像小鱼吐泡泡的是哪个？",
               choices:["i", "u", "ü"], answer:"ü",
               hint:"ü头上有两个小点，像小鱼吐的泡泡！"}),
           teachSlide("🎵", "排队读一读",
             "a、o、e、i、u、ü，按顺序读一读。记住顺序，以后标声调的时候还要用到它们。",
             "啊、喔、鹅、衣、乌、鱼，按顺序读一读。"),
           teachSlide("⭐", "轮到你啦",
             "看口型，想一想是哪个单韵母。点一个答案，或者大声读出来！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["张大嘴巴读的是哪个单韵母？", "a", ["a", "o", "e", "i"], "张大嘴巴读a，阿姨的a。", "👄"],
           ["嘴巴圆圆、像公鸡喔喔叫的是哪个？", "o", ["o", "a", "u", "e"], "嘴巴圆圆读o。", "🐔"],
           ["嘴巴扁扁、白鹅的鹅是哪个？", "e", ["e", "a", "o", "ü"], "白鹅的鹅，韵母是e。", "🦢"],
           ["牙齿对齐、衣服的衣是哪个？", "i", ["i", "u", "ü", "a"], "衣服的衣，韵母是i。", "👕"],
           ["嘴巴突出、乌鸦的乌是哪个？", "u", ["u", "ü", "i", "o"], "乌鸦的乌，韵母是u。", "🐦"],
           ["像小鱼吐泡泡、头上有两个点的是哪个？", "ü", ["ü", "u", "i", "e"], "小鱼的鱼，韵母是ü。", "🐟"],
           ["“阿姨”的“阿”，韵母是哪个？", "a", ["a", "o", "e", "i"], "阿读ā，韵母是a。", "👩"],
           ["“月亮”的“月”，韵母和哪个最像？", "üe", ["üe", "a", "o", "i"], "月读yuè，韵母是üe，里面有ü。", "🌙"],
           ["单韵母一共有几个？", "6个", ["6个", "4个", "8个", "10个"], "a、o、e、i、u、ü，一共6个。", "🔢"],
           ["a、o、e、i、u，后面一个是哪个？", "ü", ["ü", "a", "o", "e"], "单韵母排队：a o e i u ü。", "🎵"]
         ], diff);
       }},
      {id:"zh-basic-initials", title:"声母 b p m f d t n l", ico:"🅱️",
       sub:"读得轻而短，爸爸的b",
       teach:function(diff){
         return [
           teachSlide("🌱", "声母在音节前面",
             "声母站在音节的最前面，读得轻而短，不能拖长。先学八个：b、p、m、f、d、t、n、l。每个声母都有一个好朋友词语帮我们记。",
             "声母站在音节的最前面，读得轻而短。先学八个：波、坡、摸、佛、得、特、讷、勒。",
             {q:"声母读的时候要怎样？",
               choices:["轻而短", "响而长", "大声喊"], answer:"轻而短",
               hint:"声母轻而短，韵母响而长！"}),
           teachSlide("👨🍎👩✈️", "b p m f",
             "爸爸的b，苹果的p，妈妈的m，飞机的f。b和p长得很像：b的肚子在右边，p的肚子也在右边但杆子往下。看清再读。",
             "爸爸的波，苹果的坡，妈妈的摸，飞机的佛。",
             {q:"“妈妈”的声母是哪个？",
               choices:["b", "m", "f"], answer:"m",
               hint:"妈妈读mā，声母是m！"}),
           teachSlide("🐘🐰🥛🐯", "d t n l",
             "大象的d，兔子的t，牛奶的n，老虎的l。d的肚子在左边，b的肚子在右边，正好相反，要分清楚。",
             "大象的得，兔子的特，牛奶的讷，老虎的勒。",
             {q:"“老虎”的声母是哪个？",
               choices:["n", "l", "d"], answer:"l",
               hint:"老虎读lǎohǔ，声母是l！"}),
           teachSlide("👀", "易混声母慢慢分",
             "b和d、p和q最容易混。记住口诀：右下半圆b，左下半圆d；右上半圆p，左上半圆q。读之前先看清肚子朝哪边。"),
           teachSlide("⭐", "轮到你啦",
             "听一听词语，找出它的声母。点一个，或者说出来！")];
       },
       build:function(diff){
         return buildPinyinItems(
           pySubset(PINYIN_INITIALS,
             ["b", "p", "m", "f", "d", "t", "n", "l"]),
           "initial", diff);
       }},
      {id:"zh-basic-tones", title:"声调：四声怎么读", ico:"🎵",
       sub:"一声平，二声扬，三声拐弯，四声降",
       teach:function(diff){
         return [
           teachSlide("🌱", "声调是声音的高低",
             "说话时声音有高有低，这就是声调。拼音有四个声调，符号戴在韵母头顶上。声调不同，意思就不同：mā妈妈，mǎ小马。",
             null, {q:"mā和mǎ有什么不同？",
               choices:["声调不同", "字母不同", "完全一样"],
               answer:"声调不同",
               hint:"字母一样，头顶的声调符号不一样！"}),
           teachSlide("🚗", "一声平，二声扬",
             "第一声平平的，像汽车在平路上走：mā。符号是ˉ。第二声往上扬，像上山坡：má。符号是ˊ。",
             null, {q:"第一声的符号是哪一个？",
               choices:["ˉ", "ˊ", "ˇ"], answer:"ˉ",
               hint:"一声平平的，符号也平平的！"}),
           teachSlide("⛰️", "三声拐弯，四声降",
             "第三声先降再升，拐个弯：mǎ。符号是ˇ。第四声往下降，像下山坡，干脆有力：mà。符号是ˋ。",
             null, {q:"第四声读的时候声音怎样？",
               choices:["往下降", "平平的", "往上扬"], answer:"往下降",
               hint:"四声降，声音往下掉！"}),
           teachSlide("🎵", "口诀记声调",
             "一声平，二声扬，三声拐弯，四声降。边读边用手比划：平、扬、拐弯、降，读几遍就记住啦。"),
           teachSlide("⭐", "轮到你啦",
             "看清声调符号，点一个答案，或者大声读出来！")];
       },
       build:function(diff){ return buildToneItems(diff); }},
      {id:"zh-basic-blend", title:"拼读入门：拼一拼", ico:"🧩",
       sub:"声母加韵母，再加声调",
       teach:function(diff){
         return [
           teachSlide("🌱", "拼读就是合起来读",
             "把声母和韵母快速合起来读，就是拼读。b和a合起来是ba，再加第四声，bà，爸爸的爸。像把两块积木拼在一起。",
             null, {q:"b和a拼在一起是什么？",
               choices:["ba", "ab", "b"], answer:"ba",
               hint:"声母在前，韵母在后，拼成ba！"}),
           teachSlide("🧩", "拼读三步",
             "第一步，读声母，轻而短；第二步，读韵母，响而长；第三步，快速合起来，加上声调。m-ǎ，mǎ，小马的马。",
             null, {q:"拼读时先读什么？",
               choices:["声母", "声调", "汉字"], answer:"声母",
               hint:"先声母，再韵母，最后加声调！"}),
           teachSlide("🌸🐟", "举个例子",
             "h和ua拼成hua，第一声huā，小花的花。y和u拼成yu，第二声yú，小鱼的鱼。慢慢拼，拼准了再加快。",
             null, {q:"huā是哪个字？",
               choices:["花", "鱼", "马"], answer:"花",
               hint:"h和ua拼成hua，第一声是小花的花！"}),
           teachSlide("👀", "拼不出来怎么办",
             "拼不出来别着急：先把声母读轻，韵母读响，再一口气连起来。多拼几次，嘴巴就熟练啦。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢拼一拼，点一个答案，或者大声读出来！")];
       },
       build:function(diff){ return buildBlendItems(diff); }}
    ]},
    {id:"zh-basic-chars", title:"识字起步", ico:"🀄",
     sub:"从天地人开始，认字组词读句子",
     lessons:[
      basicCharLesson({id:"zh-basic-tiandi", title:"天地人你我他",
       ico:"🌍", sub:"最先认的几个字",
       intro:"先认身边的字：头顶是天，脚下是地，中间站着人。学会这几个字，就能说你、我、他啦。",
       story:"“天”像一个人头顶着一大片天空；“人”一撇一捺，像一个人张开腿站着。汉字就是这样画出来的。",
       tip:"“你、我、他”要分清：说话的人是“我”，听话的人是“你”，不在场的人是“他”。",
       quiz:{q:"说话的人应该用哪个字？",
         choices:["我", "你", "他"], answer:"我",
         hint:"自己说话，用“我”！"},
       chars:[
        {c:"天", py:"tiān", word:"天空", pic:"☁️", sentence:"蓝蓝的天空真好看。"},
        {c:"地", py:"dì", word:"土地", pic:"🌱", sentence:"土地里长出小苗。"},
        {c:"人", py:"rén", word:"大人", pic:"🧑", sentence:"大人和小孩一起玩。"},
        {c:"你", py:"nǐ", word:"你好", pic:"👋", sentence:"你好，我是Sunny。"},
        {c:"我", py:"wǒ", word:"我们", pic:"🙋", sentence:"我们一起学汉字。"},
        {c:"他", py:"tā", word:"他们", pic:"👦", sentence:"他是我的好朋友。"},
        {c:"上", py:"shàng", word:"上面", pic:"⬆️", sentence:"小鸟在树上面。"},
        {c:"下", py:"xià", word:"下面", pic:"⬇️", sentence:"小猫在桌子下面。"}]}),
      basicCharLesson({id:"zh-basic-numbers", title:"一二三四五六七八九十",
       ico:"🔢", sub:"数字宝宝认一认",
       intro:"数学里学过数数，语文里认数字汉字：一、二、三、四、五、六、七、八、九、十。数东西、看日期都要用到。",
       story:"“一”是一横，“二”是两横，“三”是三横，古人用横线记数。横线太多记不清，后来就有了四、五、六这些字。",
       tip:"“四”和“十”读音有点像：四是sì，十是shí，舌头位置不一样，慢慢读。",
       quiz:{q:"“十”读什么？",
         choices:["shí", "sì", "qī"], answer:"shí",
         hint:"十个手指的十，读shí！"},
       chars:[
        {c:"一", py:"yī", word:"一个", pic:"1️⃣", sentence:"我有一个苹果。"},
        {c:"二", py:"èr", word:"二月", pic:"2️⃣", sentence:"二月有春节。"},
        {c:"三", py:"sān", word:"三人", pic:"3️⃣", sentence:"三个小朋友一起玩。"},
        {c:"四", py:"sì", word:"四季", pic:"4️⃣", sentence:"一年有四季。"},
        {c:"五", py:"wǔ", word:"五星", pic:"5️⃣", sentence:"五星红旗飘呀飘。"},
        {c:"六", py:"liù", word:"六月", pic:"6️⃣", sentence:"六月是夏天。"},
        {c:"七", py:"qī", word:"七天", pic:"7️⃣", sentence:"一星期有七天。"},
        {c:"八", py:"bā", word:"八月", pic:"8️⃣", sentence:"八月十五是中秋。"},
        {c:"九", py:"jiǔ", word:"九月", pic:"9️⃣", sentence:"九月开学啦。"},
        {c:"十", py:"shí", word:"十个", pic:"🔟", sentence:"我有十个手指。"}]}),
      basicCharLesson({id:"zh-basic-nature", title:"日月山水火木石田",
       ico:"🌞", sub:"大自然里的字",
       intro:"大自然里到处是汉字：太阳是日，月亮是月，大山是山，流水是水。认了这些字，看风景也能读字啦。",
       story:"这些字都是照着样子画的：“日”中间一横是太阳的光，“月”弯弯的像月牙，“田”像一块块方方的田地。",
       tip:"“日”和“目”很像：日是太阳，目是眼睛。目多一横，眼睛看得更仔细。",
       quiz:{q:"哪个字表示眼睛？",
         choices:["日", "目", "月"], answer:"目",
         hint:"目多一横，是眼睛！"},
       chars:[
        {c:"日", py:"rì", word:"日出", pic:"🌅", sentence:"太阳从东方升起。"},
        {c:"月", py:"yuè", word:"月亮", pic:"🌙", sentence:"月亮弯弯的。"},
        {c:"山", py:"shān", word:"大山", pic:"⛰️", sentence:"山上有大树。"},
        {c:"水", py:"shuǐ", word:"喝水", pic:"💧", sentence:"我爱喝水。"},
        {c:"火", py:"huǒ", word:"火苗", pic:"🔥", sentence:"火苗红红的。"},
        {c:"木", py:"mù", word:"木头", pic:"🪵", sentence:"木头可以做桌子。"},
        {c:"石", py:"shí", word:"石头", pic:"🪨", sentence:"石头硬硬的。"},
        {c:"田", py:"tián", word:"田地", pic:"🌾", sentence:"田里有禾苗。"}]}),
      basicCharLesson({id:"zh-basic-body", title:"口耳目手足头",
       ico:"👀", sub:"身体上的字",
       intro:"摸摸自己的身体认字：嘴巴是口，耳朵是耳，眼睛是目，小手是手，脚是足，脑袋是头。",
       story:"“口”像张开的嘴巴，“目”像一只眼睛，“手”像伸开的手指。身体的字，大多照着样子画。",
       tip:"“目”和“日”分清：目是眼睛，日是太阳。再想一想，眼睛为什么多一横？",
       quiz:{q:"哪个字表示嘴巴？",
         choices:["口", "耳", "手"], answer:"口",
         hint:"口像张开的嘴巴！"},
       chars:[
        {c:"口", py:"kǒu", word:"口渴", pic:"👄", sentence:"我口渴了。"},
        {c:"耳", py:"ěr", word:"耳朵", pic:"👂", sentence:"耳朵能听声音。"},
        {c:"目", py:"mù", word:"目光", pic:"👀", sentence:"眼睛也叫目。"},
        {c:"手", py:"shǒu", word:"小手", pic:"✋", sentence:"我有一双小手。"},
        {c:"足", py:"zú", word:"足球", pic:"⚽", sentence:"我爱踢足球。"},
        {c:"头", py:"tóu", word:"头发", pic:"💇", sentence:"头发长长的。"},
        {c:"牙", py:"yá", word:"牙齿", pic:"🦷", sentence:"每天刷牙齿。"},
        {c:"心", py:"xīn", word:"爱心", pic:"❤️", sentence:"我有一颗爱心。"}]}),
      basicCharLesson({id:"zh-basic-family", title:"爸爸妈妈和家人",
       ico:"👨‍👩‍👧", sub:"家里人的称呼",
       intro:"家里有爸爸、妈妈、爷爷、奶奶。认了这些字，就能写出家人的名字，读懂家人故事啦。",
       story:"“爸”和“妈”下面都有一个“巴”，这是它们共同的部分。汉字里很多字有共同的零件，认零件能帮我们认新字。",
       tip:"“爸”读bà，第四声；“妈”读mā，第一声。声调不同，别读反。",
       quiz:{q:"“妈妈”的“妈”读什么？",
         choices:["mā", "mǎ", "mà"], answer:"mā",
         hint:"妈妈的妈，第一声mā！"},
       chars:[
        {c:"爸", py:"bà", word:"爸爸", pic:"👨", sentence:"爸爸陪我玩。"},
        {c:"妈", py:"mā", word:"妈妈", pic:"👩", sentence:"妈妈抱抱我。"},
        {c:"爷", py:"yé", word:"爷爷", pic:"👴", sentence:"爷爷爱喝茶。"},
        {c:"奶", py:"nǎi", word:"奶奶", pic:"👵", sentence:"奶奶讲故事。"},
        {c:"哥", py:"gē", word:"哥哥", pic:"👦", sentence:"哥哥带我玩。"},
        {c:"姐", py:"jiě", word:"姐姐", pic:"👧", sentence:"姐姐教我画画。"},
        {c:"弟", py:"dì", word:"弟弟", pic:"🧒", sentence:"弟弟在睡觉。"},
        {c:"妹", py:"mèi", word:"妹妹", pic:"👶", sentence:"妹妹笑了。"}]}),
      basicCharLesson({id:"zh-basic-animals", title:"猫狗鸟鱼马牛羊虫",
       ico:"🐶", sub:"小动物的名字",
       intro:"小动物也有汉字名字：小猫、小狗、小鸟、小鱼。认了这些字，读动物故事就容易啦。",
       story:"“鸟”字里有眼睛和羽毛，“鱼”字下面有尾巴，“马”字像马的鬃毛和腿。动物的字，藏着动物的样子。",
       tip:"“猫”和“狗”都有一个共同的零件“犭”，带这个零件的字大多和动物有关。",
       quiz:{q:"哪个字是小鱼的“鱼”？",
         choices:["鸟", "鱼", "马"], answer:"鱼",
         hint:"鱼下面像尾巴，在水里游！"},
       chars:[
        {c:"猫", py:"māo", word:"小猫", pic:"🐱", sentence:"小猫爱吃鱼。"},
        {c:"狗", py:"gǒu", word:"小狗", pic:"🐶", sentence:"小狗摇尾巴。"},
        {c:"鸟", py:"niǎo", word:"小鸟", pic:"🐦", sentence:"小鸟会唱歌。"},
        {c:"鱼", py:"yú", word:"小鱼", pic:"🐟", sentence:"小鱼在水里游。"},
        {c:"马", py:"mǎ", word:"小马", pic:"🐴", sentence:"小马跑得快。"},
        {c:"牛", py:"niú", word:"奶牛", pic:"🐮", sentence:"奶牛吃青草。"},
        {c:"羊", py:"yáng", word:"山羊", pic:"🐐", sentence:"山羊有胡子。"},
        {c:"虫", py:"chóng", word:"小虫", pic:"🐛", sentence:"小虫爬呀爬。"}]})
     ]},
    {id:"zh-basic-words", title:"词语和句子起步", ico:"💬",
     sub:"字成词，词成句，说完整的话", lessons:[
      {id:"zh-basic-word", title:"词语是什么", ico:"💬",
       sub:"字和字合起来是词",
       teach:function(diff){
         return [
           teachSlide("🌱", "字合起来是词",
             "一个字是一个字，两个字合起来，常常变成一个词：“月”和“亮”合成“月亮”，“学”和“校”合成“学校”。词的意思，比单个字更清楚。",
             null, {q:"“学校”是什么？",
               choices:["一个词", "一个字", "拼音"], answer:"一个词",
               hint:"学和校两个字合起来，是一个词！"}),
           teachSlide("🧩", "词里藏着字的意思",
             "“书包”里有书，是装书的包；“火车”像火一样跑得快。想一想词里每个字的意思，就能猜出词的意思。"),
           teachSlide("👀", "组词小方法",
             "给一个字组词，想一想它能和谁做朋友：“花”可以组小花、花朵、开花。组得越多，认识的词越多。",
             null, {q:"“花”可以组哪个词？",
               choices:["小花", "花山", "花水"], answer:"小花",
               hint:"小小的花，叫小花！"}),
           teachSlide("⭐", "轮到你啦",
             "想一想字和词，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["“月亮”是一个什么？", "词", ["词", "字", "句子", "拼音"], "月和亮合起来是一个词。", "🌙"],
           ["“学”和“校”合起来是哪个词？", "学校", ["学校", "学生", "学习", "大学"], "学加校，就是学校。", "🏫"],
           ["“书包”是用来装什么的？", "书", ["书", "水", "饭", "鞋"], "书包里装书和文具。", "🎒"],
           ["给“花”组词，哪个对？", "小花", ["小花", "花山", "花水", "花天"], "小花是正确的词。", "🌸"],
           ["给“大”组词，哪个对？", "大山", ["大山", "大水天", "山大月", "大口目"], "大山是正确的词。", "⛰️"],
           ["“苹果”里有几个字？", "2个", ["2个", "1个", "3个", "4个"], "苹和果，一共2个字。", "🍎"],
           ["哪个是词？", "老师", ["老师", "老", "师", "老天师"], "老师是一个词。", "👩‍🏫"],
           ["“太阳”和“月亮”都是什么？", "词", ["词", "字", "标点", "声调"], "它们都是两个字组成的词。", "🌞"],
           ["给“水”组词，哪个对？", "喝水", ["喝水", "水山", "水天", "水目"], "喝水是正确的词。", "💧"],
           ["“小猫”里，“小”表示什么？", "不大", ["不大", "很大", "很长", "很红"], "小就是不大。", "🐱"]
         ], diff);
       }},
      {id:"zh-basic-sentence", title:"句子是什么", ico:"📝",
       sub:"谁，做什么，说完整",
       teach:function(diff){
         return [
           teachSlide("🌱", "一句话要说完整",
             "句子就是一句话，要说完整：谁，在做什么。比如“小猫在睡觉”，谁是小猫，做什么是在睡觉，听的人一下子就懂了。",
             null, {q:"哪句话说完整了？",
               choices:["小猫在睡觉。", "小猫。", "在睡觉。"],
               answer:"小猫在睡觉。",
               hint:"谁加做什么，才完整！"}),
           teachSlide("🧩", "谁 + 做什么",
             "造简单的句子，用这个方法：先想谁，再想做什么。“我”加“爱看书”，就是“我爱看书”。“小鸟”加“会唱歌”，就是“小鸟会唱歌”。",
             null, {q:"“小鸟”加上什么能成一句话？",
               choices:["会唱歌", "的", "和"], answer:"会唱歌",
               hint:"小鸟会唱歌，完整啦！"}),
           teachSlide("👀", "句子后面有句号",
             "一句话说完，后面加一个小圆圈，叫句号。看到句号，就知道一句话结束了，读的时候停一停。"),
           teachSlide("⭐", "轮到你啦",
             "想一想谁做什么，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["哪句话说完整了？", "小狗在跑步。", ["小狗在跑步。", "小狗。", "在跑步。", "跑。"], "谁加做什么，才完整。", "🐶"],
           ["“我”加上什么能成一句话？", "爱看书", ["爱看书", "的", "和", "了的"], "我爱看书，完整啦。", "📖"],
           ["“妈妈”加上什么能成一句话？", "在做饭", ["在做饭", "的", "和", "吗的"], "妈妈在做饭。", "👩"],
           ["一句话说完，后面加什么？", "句号", ["句号", "逗号", "问号", "冒号"], "说完一句话，加句号。", "⭕"],
           ["“小鸟会唱歌。”里，谁会唱歌？", "小鸟", ["小鸟", "唱歌", "会", "歌"], "谁是小鸟。", "🐦"],
           ["“我爱妈妈。”里，我爱谁？", "妈妈", ["妈妈", "我", "爱", "妈"], "我爱妈妈。", "❤️"],
           ["哪句话说完整了？", "太阳升起来了。", ["太阳升起来了。", "太阳。", "升起来。", "了。"], "谁加做什么，完整啦。", "🌞"],
           ["把句子排好：①看书 ②我 ③爱", "②③①", ["②③①", "①②③", "③①②", "②①③"], "我爱看书。", "📚"],
           ["“小鱼在水里游。”小鱼在哪里？", "水里", ["水里", "天上", "树上", "家里"], "小鱼在水里游。", "🐟"],
           ["哪句话说完整了？", "我们一起玩。", ["我们一起玩。", "我们。", "一起。", "玩。"], "我们一起玩，完整啦。", "🙋"]
         ], diff);
       }},
      {id:"zh-basic-liangci", title:"量词入门", ico:"🧺",
       sub:"一个苹果，一只小猫，一本书",
       teach:function(diff){
         return [
           teachSlide("🌱", "数东西要用量词",
             "数东西时，数字后面要加一个量词：一个苹果、一只小猫、一本书。量词用对了，说话才清楚。",
             null, {q:"数苹果应该说？",
               choices:["一个苹果", "一只苹果", "一本苹果"],
               answer:"一个苹果", hint:"苹果用“个”！"}),
           teachSlide("🐱📖", "不同的东西用不同的量词",
             "小动物常用“只”：一只猫、一只鸟。书本用“本”：一本书。长长的东西用“条”：一条鱼、一条河。扁扁的东西用“张”：一张纸。",
             null, {q:"数书应该说？",
               choices:["一本书", "一只书", "一条书"],
               answer:"一本书", hint:"书用“本”！"}),
           teachSlide("👀", "想形状，选量词",
             "选量词想一想东西的样子：圆圆的用个，动物用只，长长的用条，扁扁的用张。慢慢积累，就会用啦。"),
           teachSlide("⭐", "轮到你啦",
             "想一想用什么量词，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["一个（ ）苹果，填哪个？", "个", ["个", "只", "本", "条"], "苹果用个。", "🍎"],
           ["一只（ ）小猫，填哪个？", "只", ["只", "个", "本", "张"], "小猫用只。", "🐱"],
           ["一（ ）书，填哪个？", "本", ["本", "只", "条", "个"], "书用本。", "📖"],
           ["一（ ）鱼，填哪个？", "条", ["条", "本", "张", "只"], "鱼长长的，用条。", "🐟"],
           ["一（ ）纸，填哪个？", "张", ["张", "条", "本", "只"], "纸扁扁的，用张。", "📄"],
           ["一（ ）鸟，填哪个？", "只", ["只", "本", "个", "条"], "鸟用只。", "🐦"],
           ["一（ ）河，填哪个？", "条", ["条", "张", "本", "个"], "河长长的，用条。", "🏞️"],
           ["一（ ）铅笔，填哪个？", "支", ["支", "本", "只", "张"], "铅笔用支。", "✏️"],
           ["一（ ）花，填哪个？", "朵", ["朵", "本", "条", "只"], "花用朵。", "🌸"],
           ["一（ ）伞，填哪个？", "把", ["把", "本", "条", "张"], "伞用把。", "☂️"]
         ], diff);
       }},
      {id:"zh-basic-fanyi", title:"反义词入门", ico:"↔️",
       sub:"大和小，上和下，多和少",
       teach:function(diff){
         return [
           teachSlide("🌱", "意思相反的词",
             "意思正好相反的两个词，叫反义词：大和小，上和下，多和少，左和右。学会反义词，说话更清楚。",
             null, {q:"“大”的反义词是？",
               choices:["小", "多", "上"], answer:"小",
               hint:"大和小，正好相反！"}),
           teachSlide("⬆️⬇️", "生活里的反义词",
             "白天和黑夜，冷和热，快和慢，开和关。想一想：一个词的对面是什么，就是它的反义词。",
             null, {q:"“上”的反义词是？",
               choices:["下", "左", "前"], answer:"下",
               hint:"上和下，相反！"}),
           teachSlide("👀", "用反义词说话",
             "“这座山高，那座山矮。”“我走得快，他走得慢。”反义词放在一起，对比就清楚啦。"),
           teachSlide("⭐", "轮到你啦",
             "想一想相反的意思，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["“大”的反义词是？", "小", ["小", "多", "长", "高"], "大和小相反。", "🐘"],
           ["“上”的反义词是？", "下", ["下", "左", "前", "里"], "上和下相反。", "⬆️"],
           ["“多”的反义词是？", "少", ["少", "大", "长", "快"], "多和少相反。", "🍎"],
           ["“左”的反义词是？", "右", ["右", "上", "前", "外"], "左和右相反。", "🙌"],
           ["“冷”的反义词是？", "热", ["热", "凉", "冰", "雪"], "冷和热相反。", "☀️"],
           ["“快”的反义词是？", "慢", ["慢", "忙", "急", "走"], "快和慢相反。", "🐢"],
           ["“开”的反义词是？", "关", ["关", "门", "出", "来"], "开和关相反。", "🚪"],
           ["“白天”的反义词是？", "黑夜", ["黑夜", "早上", "中午", "晚上好"], "白天和黑夜相反。", "🌙"],
           ["“高”的反义词是？", "矮", ["矮", "低头", "小", "短"], "高和矮相反。", "🦒"],
           ["“哭”的反义词是？", "笑", ["笑", "喊", "叫", "说"], "哭和笑相反。", "😊"]
         ], diff);
       }},
      {id:"zh-basic-biaodian", title:"标点符号入门", ico:"❓",
       sub:"句号、问号、感叹号",
       teach:function(diff){
         return [
           teachSlide("🌱", "标点是句子的记号",
             "标点符号是写句子时的小记号，告诉我们哪里停、怎么读。先学三个：句号、问号、感叹号。",
             null, {q:"标点符号有什么用？",
               choices:["告诉我们怎么读句子", "装饰", "没有用"],
               answer:"告诉我们怎么读句子",
               hint:"标点告诉我们哪里停、怎么读！"}),
           teachSlide("⭕", "句号：说完一句话",
             "一句话说完，加句号：“我爱看书。”读到句号，停一停，声音往下降。",
             null, {q:"“我爱看书”后面加什么？",
               choices:["句号", "问号", "感叹号"], answer:"句号",
               hint:"说完一句话，加句号！"}),
           teachSlide("❓", "问号：提出问题",
             "问别人问题，加问号：“你叫什么名字？”读到问号，声音往上扬。",
             null, {q:"“你几岁了”后面加什么？",
               choices:["问号", "句号", "逗号"], answer:"问号",
               hint:"问问题，加问号！"}),
           teachSlide("❗", "感叹号：很激动",
             "很惊讶、很激动时，加感叹号：“这朵花真漂亮！”读的时候声音大一点、有感情。",
             null, {q:"“太好了”后面加什么最合适？",
               choices:["感叹号", "句号", "问号"], answer:"感叹号",
               hint:"很激动，加感叹号！"}),
           teachSlide("⭐", "轮到你啦",
             "想一想这句话怎么读，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildBasicChoiceItems([
           ["“我爱妈妈”后面加什么？", "。", ["。", "？", "！", "、"], "说完一句话，加句号。", "❤️"],
           ["“你叫什么名字”后面加什么？", "？", ["？", "。", "！", "，"], "问问题，加问号。", "❓"],
           ["“这朵花真漂亮”后面加什么？", "！", ["！", "。", "？", "、"], "很激动，加感叹号。", "🌸"],
           ["句号长什么样？", "一个小圆圈", ["一个小圆圈", "一个问号", "一条线", "一个方块"], "句号是小圆圈。", "⭕"],
           ["读到问号，声音怎样？", "往上扬", ["往上扬", "往下降", "不变", "变小"], "问问题声音往上扬。", "🎵"],
           ["“今天天气真好”后面加什么？", "！", ["！", "？", "、", "："], "很开心，加感叹号。", "☀️"],
           ["“他去学校了”后面加什么？", "。", ["。", "？", "！", "、"], "说完一句话，加句号。", "🏫"],
           ["“这是谁的书”后面加什么？", "？", ["？", "。", "！", "，"], "问问题，加问号。", "📖"],
           ["感叹号长什么样？", "一竖加一个点", ["一竖加一个点", "小圆圈", "小钩子", "两条线"], "感叹号是一竖加一个点。", "❗"],
           ["“小心”后面加什么最合适？", "！", ["！", "。", "？", "、"], "提醒别人，加感叹号。", "⚠️"]
         ], diff);
       }}
     ]}
  ];
  ZH_BASIC_GROUPS.forEach(function(G){ CHINESE_GROUPS.push(G); });


  /* 二年级及以上生字笔顺描红 (sean, 2026-12-31: 语文二年级
     及以上不要拼音描红, 增加生字笔顺描红): every 生字 in the
     grade 2-6 lessons' 生字词 that was not already in the
     core 55, grouped by the grade it first appears in, so
     the opening tracing of a grade 2+ lesson traces that
     lesson's own 生字. Stroke paths are Make Me a Hanzi
     medians (Arphic Public License, same source as the
     core 55) simplified into the 100x100 grid and rounded
     to whole grid units (the tracing tolerance is 9); stroke
     order and names follow cnchar-order, whose stroke
     count agrees with the medians for every character
     here, with its two-name codes resolved by stroke
     shape （横撇/横钩, 斜钩/卧钩 by height; 横斜钩 only
     气/飞, the rest 横折弯钩; 横折弯 only 朵/设/段/躲).
     Registered into the core TRACE_SETS once; the core
     shows a grade's group only at that grade or above
     and hides the 拼音 groups from grade 2 up. */
  (function(){
    if(typeof TRACE_SETS === "undefined" || !TRACE_SETS.chinese)
      return;
    var groups = [
      {name:"二年级生字", grade:2, glyphs:[
        {g:"蝌", sub:"kē · 蝌蚪", strokes:[["竖","M12 36L14 39L17 51"],["横折","M15 36L32 34L34 36L30 42"],["横","M18 48L34 45"],["竖","M21 17L24 22L22 57"],["横","M12 61L16 63L31 57"],["点","M30 51L34 58"],["撇","M57 21L51 21L37 30"],["横","M36 41L56 38"],["竖","M46 27L47 29L46 79"],["撇","M45 43L41 56L29 72"],["点","M49 54L56 61"],["点","M60 27L66 33"],["点","M58 38L65 44"],["横","M56 51L81 47L89 48"],["竖","M68 15L73 18L73 86"]]},
        {g:"蚪", sub:"dǒu · 蝌蚪", strokes:[["竖","M14 37L17 40L20 52"],["横折","M16 36L39 32L42 34L37 43"],["横","M22 50L42 46"],["竖","M25 17L29 21L27 60"],["横","M13 65L17 67L37 57"],["点","M37 52L42 64"],["点","M52 26L59 31"],["点","M51 39L58 45"],["横","M45 55L49 56L83 51L88 53"],["竖","M63 14L69 18L68 86"]]},
        {g:"青", sub:"qīng · 青蛙", strokes:[["横","M35 22L66 19"],["横","M36 32L64 30"],["竖","M46 12L50 16L48 40"],["横","M17 45L23 46L77 38L86 40"],["竖","M36 50L39 54L39 59L35 83"],["横折钩","M41 51L58 48L61 51L62 81L60 84L52 81"],["横","M40 62L54 59"],["横","M40 70L55 68"]]},
        {g:"蛙", sub:"wā · 青蛙", strokes:[["竖","M15 37L18 40L21 54"],["横折","M20 38L38 34L41 36L40 45"],["横","M22 52L41 48"],["竖","M26 17L30 23L29 59L27 62"],["横","M13 68L17 69L38 61"],["点","M38 56L42 65"],["横","M52 35L76 32"],["竖","M60 14L63 18L61 46"],["横","M46 49L80 46"],["横","M50 63L75 60"],["竖","M60 50L62 52L62 58L60 74"],["横","M38 78L81 75L88 76"]]},
        {g:"池", sub:"chí · 池塘", strokes:[["点","M24 23L32 31"],["点","M17 41L25 48"],["提","M23 82L22 75L32 57"],["横折钩","M32 52L37 51L71 35L73 36L68 55L66 57L60 52"],["竖","M51 14L55 19L53 60"],["竖弯钩","M39 35L41 38L42 65L46 70L51 73L65 76L80 73L87 68L88 57"]]},
        {g:"塘", sub:"táng · 池塘", strokes:[["横","M17 40L38 36"],["竖","M25 18L29 22L27 55"],["提","M12 63L17 63L38 52"],["点","M56 10L64 17"],["横","M47 25L77 22"],["撇","M41 24L44 28L40 55L35 69L27 81"],["横折","M49 42L73 38L75 40L70 54"],["横","M46 50L81 45L87 46"],["横","M48 59L75 57"],["竖","M58 31L61 34L59 64"],["竖","M46 68L49 72L52 86"],["横折","M48 68L52 69L72 66L74 69L71 76L69 77"],["横","M53 81L74 81"]]},
        {g:"尾", sub:"wěi · 尾巴", strokes:[["横折","M38 19L61 16L64 19L59 25"],["横","M36 33L65 28"],["撇","M31 17L34 22L28 51L21 66L12 78"],["撇","M64 37L58 36L37 46"],["横","M36 55L64 50"],["横","M28 67L67 60L74 60"],["竖弯钩","M45 45L49 48L48 71L53 79L66 80L81 78L82 76L82 62"]]},
        {g:"巴", sub:"ba · 尾巴", strokes:[["横折","M32 27L61 21L65 25L60 37L58 39"],["竖","M43 27L46 30L44 41L43 42"],["横","M30 46L64 42"],["竖弯钩","M24 24L29 30L27 50L29 66L35 73L58 76L79 73L81 70L81 53"]]},
        {g:"太", sub:"tài · 太阳", strokes:[["横","M23 42L69 37L78 38"],["撇","M44 14L49 19L47 41L43 59L35 71L17 82"],["捺","M49 44L57 59L68 73L72 77L88 81"],["点","M40 69L46 72L49 77"]]},
        {g:"阳", sub:"yáng · 太阳", strokes:[["横折折折钩","M26 23L40 22L35 34L40 50L30 48"],["竖","M20 22L24 26L24 35L22 82"],["竖","M48 29L52 37L50 70"],["横折","M54 31L73 27L77 30L77 63L76 67L71 64"],["横","M54 49L69 47"],["横","M53 67L71 63"]]},
        {g:"下", sub:"xià · 下雨", strokes:[["横","M16 25L22 26L75 19L85 22"],["竖","M48 25L50 27L50 84"],["点","M54 39L67 46L70 51"]]},
        {g:"雨", sub:"yǔ · 下雨", strokes:[["横","M33 24L70 21"],["竖","M20 40L24 47L26 76"],["横折钩","M26 44L50 38L76 35L79 37L78 60L75 74L73 77L63 73"],["竖","M46 26L50 30L49 72"],["点","M33 49L41 53"],["点","M33 60L40 65"],["点","M57 46L66 49"],["点","M57 58L65 62"]]},
        {g:"雪", sub:"xuě · 下雪", strokes:[["横","M37 20L65 18"],["点","M25 31L26 35L21 48"],["横钩","M29 33L71 29L77 32L69 39"],["竖","M47 23L50 25L49 56"],["点","M34 40L40 44"],["点","M32 50L39 54"],["点","M56 37L64 41"],["点","M56 46L63 51"],["横折","M33 62L64 59L67 62L63 76L61 77"],["横","M31 72L58 71"],["横","M31 82L67 81"]]},
        {g:"冰", sub:"bīng · 冰雹", strokes:[["点","M20 27L29 36"],["提","M17 75L16 68L28 48"],["竖钩","M51 13L56 17L56 74L54 79L42 74"],["横撇","M29 43L46 43L38 60L24 74"],["撇","M71 27L73 31L59 45"],["捺","M58 44L76 63L90 65"]]},
        {g:"雹", sub:"báo · 冰雹", strokes:[["横","M35 17L63 15"],["点","M24 26L24 31L20 42"],["横钩","M27 29L70 24L74 27L69 34"],["竖","M46 19L49 22L48 45"],["点","M32 34L39 35"],["点","M32 41L38 43"],["点","M55 30L63 32"],["点","M55 37L62 40"],["撇","M41 48L22 62"],["横折钩","M42 50L60 47L63 49L59 67L56 69L50 66"],["横折","M34 59L45 58L47 60L43 65"],["横","M34 70L48 68"],["竖弯钩","M30 59L32 62L33 80L45 85L61 85L73 81L78 78L79 66"]]},
        {g:"大", sub:"dà · 大象", strokes:[["横","M24 44L68 37L76 39"],["撇","M42 14L47 18L46 39L43 56L32 71L18 80"],["捺","M48 46L56 59L68 73L73 77L88 80"]]},
        {g:"象", sub:"xiàng · 大象", strokes:[["撇","M42 11L43 15L31 27"],["横钩","M43 18L56 18L48 27"],["竖","M25 31L28 34L31 45"],["横折","M29 31L63 27L67 31L61 40"],["横","M33 44L60 39"],["撇","M49 32L47 33L38 48L24 58"],["弯钩","M42 47L52 57L54 71L49 84L38 78"],["撇","M45 50L44 54L40 58L24 68"],["撇","M49 56L49 61L41 68L22 80"],["撇","M68 49L65 48L55 56"],["捺","M55 57L71 71L87 74"]]},
        {g:"船", sub:"chuán · 大船", strokes:[["撇","M38 15L41 17L32 31"],["撇","M26 31L29 34L29 57L25 71L18 84"],["横折钩","M32 32L42 29L45 32L45 79L43 82L35 78"],["点","M35 39L38 45"],["横","M12 56L16 57L43 50"],["点","M33 59L37 66"],["撇","M54 27L58 31L58 42L55 49L50 54"],["横折折","M60 28L70 26L73 28L70 39L72 46L88 47"],["竖","M51 61L54 64L57 83"],["横折","M56 61L76 60L78 62L75 73L73 74"],["横","M59 79L78 78"]]},
        {g:"办", sub:"bàn · 办法", strokes:[["横折钩","M26 41L31 42L65 36L69 38L65 63L60 75L56 79L46 73"],["撇","M46 17L50 22L48 40L43 54L35 69L18 82"],["点","M30 49L22 62"],["点","M73 49L81 56L84 61"]]},
        {g:"法", sub:"fǎ · 办法", strokes:[["点","M27 20L37 29"],["点","M19 36L27 43"],["提","M23 78L21 71L34 48"],["横","M44 35L74 31"],["竖","M54 14L58 19L56 49"],["横","M36 53L77 47L84 48"],["撇折","M59 55L55 56L43 74L69 70"],["点","M65 61L75 74L77 80"]]},
        {g:"聪", sub:"cōng · 聪明", strokes:[["横","M16 24L47 20"],["竖","M22 27L25 31L23 60"],["竖","M37 23L39 25L39 32L39 83"],["横","M27 39L34 37"],["横","M27 49L34 47"],["提","M13 64L18 65L47 52"],["点","M52 23L57 31"],["撇","M70 16L72 18L64 32"],["竖","M49 39L52 42L54 55"],["横折","M54 39L72 38L74 40L69 48"],["横","M56 53L68 50L74 51"],["点","M49 62L46 75"],["卧钩","M54 64L62 74L76 78L79 77L75 64"],["点","M60 58L66 64"],["点","M75 56L84 62L86 66"]]},
        {g:"明", sub:"ming · 聪明", strokes:[["竖","M19 23L22 27L22 60"],["横折","M23 23L36 22L40 24L39 60"],["横","M24 40L33 38"],["横","M24 55L36 52"],["撇","M52 17L56 20L56 26L53 56L46 72L33 84"],["横折钩","M59 21L71 16L75 20L76 76L74 79L64 74"],["横","M58 35L70 33"],["横","M56 51L70 49"]]},
        {g:"井", sub:"jǐng · 水井", strokes:[["横","M29 35L36 36L74 30"],["横","M16 54L23 55L77 49L85 52"],["撇","M35 18L39 23L38 55L31 70L20 81"],["竖","M54 12L60 16L59 87"]]},
        {g:"小", sub:"xiǎo · 小鸟", strokes:[["竖钩","M48 17L52 21L51 76L50 79L37 74"],["撇","M30 42L21 60"],["点","M67 41L79 51L82 57"]]},
        {g:"空", sub:"kōng · 天空", strokes:[["点","M45 12L54 19"],["点","M26 27L27 32L23 44"],["横钩","M30 30L32 31L71 25L75 29L68 37"],["撇","M37 39L39 43L26 57"],["点","M56 39L67 47"],["横","M35 58L65 56"],["竖","M47 60L49 63L49 73L47 74"],["横","M21 78L73 75L80 77"]]},
        {g:"冬", sub:"dōng · 冬天", strokes:[["撇","M44 10L46 14L41 24L26 38"],["横撇","M42 27L60 24L52 38L35 54L14 62"],["捺","M33 35L39 37L69 57L90 58"],["点","M42 58L55 66"],["点","M40 73L52 80L56 86"]]},
        {g:"做", sub:"zuò · 做窝", strokes:[["撇","M30 17L33 21L29 28L11 52"],["竖","M25 39L25 80"],["横","M33 40L54 36"],["竖","M42 17L45 22L40 52"],["竖","M32 54L34 57L36 72"],["横折","M35 54L49 54L48 62L46 64"],["横","M38 68L51 66"],["撇","M62 16L66 19L64 25L53 49"],["横","M61 39L83 34"],["撇","M68 40L71 43L67 60L61 70L49 77"],["捺","M55 52L77 77L90 79"]]},
        {g:"窝", sub:"wō · 做窝", strokes:[["点","M43 12L53 18"],["点","M27 23L27 27L23 38"],["横钩","M30 26L70 22L74 25L68 32"],["撇","M37 31L38 34L28 43"],["点","M55 29L66 37"],["竖","M37 42L39 45L41 55"],["横折","M40 42L56 40L59 42L55 49"],["横","M43 52L60 52"],["竖","M27 62L30 67L30 85"],["横折钩","M32 63L71 60L73 62L72 83L62 81"],["撇","M47 54L50 57L46 68L41 75L36 77"],["点","M49 67L58 72L61 76"]]},
        {g:"寒", sub:"hán · 寒冷", strokes:[["点","M46 11L54 17"],["点","M28 22L29 27L24 37"],["横钩","M31 27L71 21L74 23L68 30"],["横","M34 38L65 34"],["横","M35 47L64 45"],["竖","M40 30L43 33L42 54"],["竖","M54 26L58 29L54 52"],["横","M26 57L68 53L75 54"],["撇","M40 58L31 69L18 79"],["捺","M56 55L75 71L89 72"],["点","M46 62L53 69"],["点","M44 74L55 87"]]},
        {g:"冷", sub:"lěng · 寒冷", strokes:[["点","M19 22L29 32"],["提","M18 73L17 66L29 46"],["撇","M51 14L54 18L51 25L41 41L30 54"],["捺","M55 24L74 42L91 46"],["点","M48 41L57 49"],["横撇","M38 60L43 61L60 55L65 56L66 58L65 60L55 74"],["点","M47 71L58 81L61 87"]]},
        {g:"喜", sub:"xǐ · 喜鹊", strokes:[["横","M30 21L70 17"],["竖","M46 10L49 13L48 28"],["横","M37 31L62 29"],["竖","M32 38L35 40L38 51"],["横折","M37 38L60 35L63 38L60 42"],["横","M40 47L64 45"],["点","M33 52L39 59"],["撇","M59 47L61 50L55 59"],["横","M14 64L20 66L78 59L87 62"],["竖","M32 70L36 74L39 87"],["横折","M37 70L62 67L65 70L60 78"],["横","M40 84L59 81L66 81"]]},
        {g:"鹊", sub:"què · 喜鹊", strokes:[["横","M20 35L46 31"],["竖","M25 22L28 25L28 44"],["竖","M39 15L42 19L38 42"],["横","M12 48L48 44"],["竖","M24 53L27 61L25 77"],["横折","M28 53L38 51L41 53L42 80"],["横","M28 65L36 63"],["横","M27 75L38 72"],["撇","M60 12L62 15L55 25"],["横折钩","M57 29L68 24L73 26L70 43L68 44L63 41"],["点","M59 33L63 37"],["竖折折钩","M52 26L54 30L54 57L77 53L82 56L77 81L75 82L67 77"],["横","M47 68L74 65"]]},
        {g:"懒", sub:"lǎn · 懒惰", strokes:[["点","M17 35L15 51"],["点","M29 28L34 32"],["竖","M23 13L27 19L25 80"],["横","M37 28L55 25"],["竖","M33 37L38 52"],["横折","M37 38L53 35L55 37L52 43"],["横","M39 47L55 46"],["竖","M41 14L46 19L44 78"],["撇","M43 50L41 58L31 70"],["点","M49 53L55 58"],["撇","M65 13L68 15L67 19L59 32"],["横钩","M65 27L74 26L67 39"],["竖","M59 39L61 44L60 67"],["横折","M63 40L75 38L78 41L78 67"],["撇","M66 45L69 47L67 70L62 77L54 81"],["点","M72 70L81 82"]]},
        {g:"惰", sub:"duò · 懒惰", strokes:[["点","M17 38L14 54"],["点","M30 33L38 39"],["竖","M24 15L28 20L26 83"],["横","M44 23L77 19"],["撇","M54 10L57 13L52 29L43 44L33 55"],["横","M55 32L72 30"],["竖","M60 34L61 36L60 40"],["横","M46 44L74 40L83 41"],["竖","M49 50L52 53L52 58L48 83"],["横折钩","M54 51L67 48L70 51L72 82L70 85L61 81"],["横","M54 62L65 60"],["横","M53 71L65 69"]]},
        {g:"雾", sub:"wù · 大雾", strokes:[["横","M37 16L64 13"],["点","M26 23L27 29L22 39"],["横钩","M30 27L71 22L75 26L69 32"],["竖","M48 18L50 20L49 37"],["点","M35 31L41 33"],["点","M34 36L39 39"],["点","M57 28L63 30"],["点","M56 34L62 37"],["撇","M42 38L43 42L38 47L26 53"],["横撇","M45 44L53 41L57 43L44 58L29 66L16 69"],["捺","M40 48L70 64L88 64"],["横折钩","M32 70L60 67L60 77L56 83L54 84L48 79"],["撇","M48 61L49 64L45 74L30 87"]]},
        {g:"海", sub:"hǎi · 大海", strokes:[["点","M26 18L34 27"],["点","M19 34L26 41"],["提","M21 77L20 69L31 47"],["撇","M51 12L53 15L52 19L39 35"],["横","M50 27L76 22"],["竖弯","M47 34L49 38L48 44L39 69L73 69L82 73"],["横折钩","M52 36L67 34L72 37L69 64L65 80L61 84L53 78"],["点","M57 41L60 46"],["横","M33 53L82 49L88 51"],["点","M54 56L57 62"]]},
        {g:"城", sub:"chéng · 城市", strokes:[["横","M14 47L36 43"],["竖","M23 22L28 27L27 59L25 62"],["提","M12 68L17 69L37 59"],["横","M46 39L70 35"],["撇","M40 38L43 41L41 60L37 69L29 76"],["横折钩","M45 55L51 52L55 53L52 68L50 69L46 66"],["斜钩","M52 14L57 17L61 48L70 71L76 78L81 80L84 67"],["撇","M72 43L74 46L70 59L57 74"],["点","M65 21L74 27"]]},
        {g:"市", sub:"shì · 城市", strokes:[["点","M43 11L53 19"],["横","M17 30L22 31L75 23L85 26"],["竖","M30 41L33 45L32 66"],["横折钩","M35 42L68 40L68 61L66 62L57 59"],["竖","M46 29L50 32L50 88"]]},
        {g:"街", sub:"jiē · 街道", strokes:[["撇","M33 12L35 16L20 32"],["撇","M31 32L34 35L31 40L10 64"],["竖","M29 48L29 80"],["横","M41 31L60 28"],["竖","M47 13L51 16L49 39"],["横","M36 43L62 39"],["横","M39 55L60 51"],["竖","M48 44L50 47L49 63"],["提","M36 67L40 68L62 61"],["横","M64 28L82 25"],["横","M61 44L82 40L90 41"],["竖钩","M70 45L73 48L73 78L71 82L62 78"]]},
        {g:"道", sub:"dào · 街道", strokes:[["点","M48 16L54 22"],["撇","M68 11L69 14L61 23"],["横","M40 31L73 27L81 27"],["撇","M55 31L57 34L52 39"],["竖","M46 39L49 44L48 69"],["横折","M50 41L67 37L71 40L71 64L70 67L66 65"],["横","M51 50L63 48"],["横","M51 57L64 56"],["横","M50 67L65 64"],["点","M25 19L33 27"],["横折折撇","M16 44L29 41L32 42L29 52L32 63L31 67"],["捺","M15 71L18 72L27 70L35 70L71 81L85 78"]]},
        {g:"消", sub:"xiāo · 消失", strokes:[["点","M25 17L34 26"],["点","M18 36L26 42"],["提","M22 79L21 71L33 48"],["竖","M55 13L58 16L56 38"],["点","M43 25L49 32"],["撇","M73 18L74 21L64 31"],["竖","M43 39L46 41L46 50L42 81"],["横折钩","M49 40L67 37L71 40L71 80L70 82L59 77"],["横","M48 52L63 51"],["横","M48 62L64 61"]]},
        {g:"失", sub:"shī · 消失", strokes:[["撇","M34 23L36 26L34 32L24 44"],["横","M35 35L67 30"],["横","M23 53L70 47L77 49"],["撇","M47 13L51 17L49 47L46 61L36 74L18 81"],["捺","M51 53L71 77L87 81"]]},
        {g:"黄", sub:"Huáng · 黄山", strokes:[["横","M29 28L72 25"],["竖","M37 17L41 21L41 40"],["竖","M58 13L61 17L55 39"],["横","M15 44L77 39L85 41"],["竖","M30 51L32 53L37 72"],["横折","M35 51L65 49L68 52L62 70"],["横","M40 60L58 59"],["竖","M46 44L49 47L48 67"],["横","M38 71L60 67"],["撇","M44 77L40 77L23 87"],["点","M57 75L67 81L71 87"]]},
        {g:"奇", sub:"qí · 奇石", strokes:[["横","M35 25L68 21"],["撇","M48 11L51 13L48 25L37 41"],["点","M55 28L64 36"],["横","M16 48L80 41L87 43"],["竖","M30 54L32 56L35 71"],["横折","M35 56L48 53L49 56L46 62"],["横","M37 67L51 65"],["竖钩","M60 45L64 49L63 81L61 85L50 81"]]},
        {g:"仙", sub:"xiān · 仙桃", strokes:[["撇","M32 16L36 21L34 24L23 41L11 55"],["竖","M28 39L28 82"],["竖","M55 20L60 25L60 59L58 63"],["竖弯","M40 49L43 54L42 69L70 63L76 64"],["竖","M77 42L80 46L78 76"]]},
        {g:"桃", sub:"táo · 仙桃", strokes:[["横","M16 39L40 34"],["竖","M28 12L33 16L29 86"],["撇","M29 39L25 52L10 72"],["点","M34 45L40 52"],["撇","M51 24L55 27L53 61L48 72L38 79"],["点","M42 38L49 43"],["提","M39 59L43 58L52 51"],["竖弯钩","M63 16L67 20L65 49L67 71L73 75L83 75L86 73L88 62"],["撇","M76 30L77 33L68 42"],["点","M67 51L78 57L81 61"]]},
        {g:"猴", sub:"hóu · 猴子", strokes:[["撇","M34 19L36 22L32 29L25 37L17 43"],["弯钩","M20 22L26 27L29 34L32 59L28 76L19 74"],["撇","M29 43L24 53L11 65"],["撇","M48 15L51 19L49 23L35 47"],["竖","M42 41L44 48L43 81"],["横折","M57 24L71 22L73 24L68 31"],["横","M50 35L80 32"],["撇","M56 40L58 42L57 45L50 53"],["横","M57 48L77 45"],["横","M48 60L79 56L85 57"],["撇","M61 50L64 54L61 66L56 73L48 78"],["捺","M66 60L77 75L88 79"]]},
        {g:"景", sub:"jǐng · 风景", strokes:[["竖","M34 16L37 20L40 35"],["横折","M37 16L62 14L64 17L60 32L59 32"],["横","M41 25L56 23"],["横","M42 33L58 30"],["点","M45 34L52 40"],["横","M16 46L76 40L85 42"],["竖","M35 51L38 55L41 65"],["横折","M37 51L60 49L62 51L58 58"],["横","M42 63L62 61"],["竖钩","M48 63L51 67L50 82L49 84L40 81"],["撇","M34 68L27 80"],["点","M60 68L70 74L74 80"]]},
        {g:"春", sub:"chūn · 春天", strokes:[["横","M33 24L65 20"],["横","M32 34L63 31"],["横","M16 46L23 48L72 40L81 42"],["撇","M45 12L48 17L41 45L30 59L16 69"],["捺","M55 44L74 59L91 62"],["竖","M35 58L38 62L37 85"],["横折","M39 58L56 56L60 58L60 88"],["横","M40 71L52 70"],["横","M40 82L55 80"]]},
        {g:"草", sub:"cǎo · 小草", strokes:[["横","M25 25L66 21L76 23"],["竖","M37 15L41 18L43 31"],["竖","M58 12L61 15L55 30"],["竖","M32 36L35 40L39 55"],["横折","M37 36L64 35L66 38L61 53"],["横","M39 45L56 43"],["横","M41 53L59 52"],["横","M19 66L75 62L84 64"],["竖","M46 54L50 57L50 88"]]},
        {g:"野", sub:"yě · 野花", strokes:[["竖","M16 19L19 22L24 42"],["横折","M21 18L40 16L46 18L43 36L41 38"],["横","M26 29L40 27"],["横","M25 40L40 36"],["竖","M30 20L33 23L31 58"],["横","M22 50L43 48"],["提","M13 63L18 65L48 55"],["横钩","M52 21L56 22L73 18L74 21L65 31"],["点","M58 30L67 36"],["横钩","M47 44L78 39L82 41L76 49"],["竖钩","M61 44L65 47L65 78L63 81L52 76"]]},
        {g:"嫩", sub:"nèn · 嫩芽", strokes:[["撇点","M23 18L26 22L19 60L31 69L33 74"],["撇","M29 41L32 44L29 61L22 71L14 78"],["横","M10 48L13 49L29 44"],["横","M38 31L59 28"],["竖","M37 41L41 55"],["横折","M40 42L57 39L59 41L55 48"],["横","M43 53L59 51"],["竖","M45 13L50 18L48 84"],["撇","M47 54L36 71"],["点","M53 59L59 64"],["撇","M70 17L73 21L72 25L62 48"],["横","M68 41L86 38"],["撇","M72 42L75 45L72 59L65 71L56 76"],["捺","M62 54L80 75L90 77"]]},
        {g:"芽", sub:"yá · 嫩芽", strokes:[["横","M23 25L71 21L78 22"],["竖","M36 15L39 18L42 31"],["竖","M59 10L62 14L56 30"],["横","M38 38L67 35"],["撇折","M31 39L34 43L32 54L61 49L71 49L77 51"],["竖钩","M51 36L54 41L54 81L52 85L41 82"],["撇","M51 53L38 69L20 80"]]},
        {g:"溪", sub:"xī · 溪水", strokes:[["点","M23 19L33 26"],["点","M16 37L25 43"],["提","M20 81L19 74L32 51"],["撇","M67 14L62 13L45 21"],["点","M39 25L46 32"],["点","M53 23L57 27"],["撇","M72 20L73 23L63 30"],["撇折","M52 31L53 34L44 44L55 44"],["撇折","M63 34L64 37L46 55L65 53"],["点","M63 47L69 56"],["横","M31 66L77 62L84 64"],["撇","M52 57L55 60L50 74L42 80L32 83"],["捺","M57 66L71 80L86 83"]]},
        {g:"糕", sub:"gāo · 米糕", strokes:[["点","M18 31L24 37"],["撇","M41 26L43 28L37 35"],["横","M12 48L42 42"],["竖","M28 14L32 19L30 84"],["撇","M30 47L24 60L12 75"],["点","M34 51L39 56"],["点","M49 19L56 26"],["撇","M70 13L73 16L63 27"],["横","M48 36L74 32"],["横","M48 47L73 44"],["竖","M58 37L61 41L59 56"],["横","M44 59L73 56L80 58"],["点","M41 68L39 80"],["点","M51 68L55 74"],["点","M63 68L68 73"],["点","M75 65L83 74L85 79"]]},
        {g:"农", sub:"nóng · 农民", strokes:[["点","M28 29L28 33L23 45"],["横钩","M31 32L66 27L71 30L65 37"],["撇","M47 13L50 18L38 50L29 61L12 71"],["竖提","M37 57L37 78L51 71"],["撇","M66 42L68 46L56 54"],["捺","M44 45L69 72L86 75"]]},
        {g:"民", sub:"mín · 农民", strokes:[["横折","M31 21L58 17L61 20L56 28"],["横","M32 34L61 32"],["竖提","M25 20L29 25L27 73L46 64"],["横","M35 51L70 44"],["斜钩","M46 35L51 38L54 51L59 60L73 76L84 81L87 65"]]},
        {g:"劳", sub:"láo · 劳动", strokes:[["横","M27 28L69 24L76 25"],["竖","M37 16L40 19L43 35"],["竖","M58 11L61 14L56 34"],["点","M27 40L28 44L24 57"],["横钩","M31 45L71 38L76 42L68 50"],["横折钩","M32 60L65 56L66 58L65 65L60 80L56 82L48 77"],["撇","M47 46L50 50L42 72L34 80L24 84"]]},
        {g:"动", sub:"dòng · 劳动", strokes:[["横","M26 29L48 27"],["横","M15 45L47 42"],["撇折","M36 46L33 48L25 65L44 60"],["点","M42 52L48 64"],["横折钩","M50 43L54 44L76 39L80 41L77 60L73 73L69 76L60 71"],["撇","M63 16L66 20L61 48L55 64L43 79"]]},
        {g:"珍", sub:"zhēn · 珍惜", strokes:[["横","M16 28L39 24"],["横","M17 45L38 41"],["竖","M26 30L29 32L27 59"],["提","M13 64L18 66L38 56"],["撇","M55 12L58 14L54 25L47 38L37 47"],["捺","M59 21L77 40L91 42"],["撇","M56 37L58 40L55 44L43 55"],["撇","M60 46L62 49L58 56L43 68"],["撇","M67 57L69 60L61 72L51 81L37 89"]]},
        {g:"惜", sub:"xī · 珍惜", strokes:[["点","M20 39L18 55"],["点","M33 33L41 38"],["竖","M27 14L31 18L29 82"],["横","M47 32L76 27"],["竖","M50 20L53 24L52 44"],["竖","M65 11L68 15L63 42"],["横","M38 48L79 42L87 43"],["竖","M47 55L50 59L49 81"],["横折","M51 56L67 52L71 56L71 77L70 79L65 78"],["横","M52 67L64 65"],["横","M51 78L67 76"]]},
        {g:"植", sub:"zhí · 植物", strokes:[["横","M15 38L41 34"],["竖","M29 14L33 19L30 83"],["撇","M30 39L24 54L11 71"],["点","M34 46L41 53"],["横","M46 31L79 27"],["竖","M58 15L61 19L58 42"],["竖","M49 43L52 48L50 76"],["横折","M53 44L68 41L71 44L70 72L69 74"],["横","M54 54L65 52"],["横","M54 63L65 60"],["横","M53 71L65 69"],["横","M39 80L78 76L86 78"]]},
        {g:"物", sub:"wù · 植物", strokes:[["撇","M22 29L25 32L23 38L14 49"],["横","M25 40L45 36"],["竖","M32 12L36 17L34 84"],["提","M13 64L17 65L41 49"],["撇","M56 15L59 19L58 22L45 45"],["横折钩","M51 40L75 36L81 39L77 66L73 76L68 80L60 74"],["撇","M55 41L57 44L55 49L44 61"],["撇","M66 40L68 43L60 59L52 69L43 75"]]},
        {g:"蒲", sub:"pú · 蒲公英", strokes:[["横","M25 23L67 19L76 20"],["竖","M37 14L41 16L43 28"],["竖","M57 9L60 12L55 26"],["点","M26 30L33 36"],["点","M19 44L27 50"],["提","M22 79L21 73L34 53"],["横","M38 41L71 36L79 37"],["竖","M37 48L40 55L38 80"],["横折钩","M42 49L67 45L72 48L72 80L70 82L61 79"],["横","M46 59L64 57"],["横","M46 68L65 66"],["竖","M51 29L55 35L54 84"],["点","M66 25L75 30"]]},
        {g:"公", sub:"gōng · 蒲公英", strokes:[["撇","M33 27L36 31L31 39L24 49L12 59"],["捺","M47 15L53 20L71 45L90 50"],["撇折","M42 47L45 51L32 74L61 70"],["点","M56 60L67 72L68 78"]]},
        {g:"英", sub:"yīng · 蒲公英", strokes:[["横","M25 26L68 21L77 23"],["竖","M36 16L40 18L42 33"],["竖","M59 11L62 15L56 33"],["竖","M30 43L33 46L37 57"],["横折","M36 44L66 41L68 44L65 52L62 54"],["横","M15 61L76 56L86 58"],["撇","M46 34L50 37L45 69L36 78L21 83"],["捺","M50 60L71 81L87 83"]]},
        {g:"苍", sub:"cāng · 苍耳", strokes:[["横","M22 28L71 23L79 25"],["竖","M35 18L39 20L41 33"],["竖","M60 13L63 16L57 33"],["撇","M46 34L49 37L40 51L31 59L17 68"],["捺","M52 39L73 57L89 60"],["横折钩","M41 55L54 53L57 55L53 69L45 65"],["竖弯钩","M39 55L39 77L44 82L57 83L70 80L73 77L73 66"]]},
        {g:"豌", sub:"wān · 豌豆", strokes:[["横","M20 26L40 23"],["竖","M16 39L19 42L22 52"],["横折","M18 39L34 37L36 39L33 45"],["横","M23 50L37 48"],["点","M18 57L23 63"],["撇","M32 52L34 55L29 66"],["提","M14 72L18 73L39 64"],["点","M54 14L64 21"],["点","M46 29L47 32L44 42"],["横钩","M49 34L75 28L77 30L72 38"],["撇","M51 45L40 59"],["横撇","M48 53L56 52L53 61L42 77L35 82"],["点","M43 59L47 63"],["横折钩","M66 49L74 45L77 47L75 60L68 58"],["竖弯钩","M62 45L64 50L63 70L65 77L74 80L85 78L87 76L87 63"]]},
        {g:"豆", sub:"dòu · 豌豆", strokes:[["横","M35 21L65 17"],["竖","M31 36L35 40L38 52"],["横折","M35 36L62 33L65 36L60 44"],["横","M40 51L58 46L65 47"],["点","M35 59L41 68"],["撇","M58 55L61 58L52 73"],["横","M16 78L79 72L88 74"]]},
        {g:"旅", sub:"lǚ · 旅行", strokes:[["点","M31 17L41 26"],["横","M15 41L44 38"],["横折钩","M33 49L39 50L42 53L37 72L32 77L24 72"],["撇","M30 42L32 44L27 54L10 72"],["撇","M57 13L60 17L47 40"],["横","M56 31L78 27"],["撇","M66 35L67 38L54 47"],["竖提","M48 45L52 48L52 75L64 68"],["撇","M73 44L75 47L65 56"],["捺","M55 50L77 71L89 73"]]},
        {g:"行", sub:"xíng · 旅行", strokes:[["撇","M35 13L37 17L35 20L19 36"],["撇","M34 30L37 35L34 39L13 60"],["竖","M29 48L30 80"],["横","M52 27L75 24"],["横","M42 45L82 39L89 40"],["竖钩","M64 44L67 47L67 78L65 82L56 77"]]},
        {g:"玲", sub:"líng · 玲玲", strokes:[["横","M19 28L41 25"],["横","M19 46L38 43"],["竖","M28 30L30 36L28 60"],["提","M13 67L18 68L41 57"],["撇","M55 12L58 15L55 27L47 41L36 53"],["捺","M59 25L76 45L91 49"],["点","M52 43L59 49"],["横撇","M43 61L49 62L62 56L67 56L68 60L59 74"],["点","M52 73L63 80L66 86"]]},
        {g:"画", sub:"huà · 画画", strokes:[["横","M32 23L38 24L69 20"],["竖","M30 36L34 40L38 61"],["横折","M36 36L65 34L68 37L63 59"],["横","M41 48L59 46"],["竖","M48 38L50 40L49 56"],["横","M39 60L59 56"],["竖弯","M20 52L24 56L25 76L72 68"],["竖","M74 48L78 53L74 81"]]},
        {g:"弄", sub:"nòng · 弄脏", strokes:[["横","M35 19L67 17"],["横","M36 32L64 29"],["竖","M47 22L50 24L48 39"],["横","M29 43L63 39L70 41"],["横","M15 57L80 52L87 53"],["撇","M37 49L40 52L37 68L32 76L24 81"],["竖","M57 46L61 49L60 89"]]},
        {g:"脏", sub:"zāng · 弄脏", strokes:[["撇","M19 24L23 29L22 53L18 67L11 80"],["横折钩","M24 25L34 24L36 26L36 75L35 77L26 73"],["横","M25 43L32 41"],["横","M24 55L32 53"],["点","M59 15L68 22"],["横","M54 34L81 28"],["撇","M48 30L51 35L49 53L46 64L39 75"],["横","M56 56L79 52"],["竖","M63 38L66 42L65 71"],["横","M47 75L78 71L86 73"]]},
        {g:"狗", sub:"gǒu · 小狗", strokes:[["撇","M37 17L39 21L34 29L17 43"],["弯钩","M22 21L33 35L36 54L33 76L32 77L23 72"],["撇","M33 42L32 48L26 55L12 68"],["撇","M56 14L60 18L57 23L43 43"],["横折钩","M51 38L73 33L78 36L77 61L74 77L70 82L59 76"],["竖","M42 49L45 52L48 65"],["横折","M47 49L58 47L60 49L58 57L56 58"],["横","M49 63L61 61"]]},
        {g:"满", sub:"mǎn · 满意", strokes:[["点","M23 18L34 26"],["点","M18 36L27 43"],["提","M21 79L20 72L32 48"],["横","M38 28L74 24L82 25"],["竖","M46 20L49 22L51 35"],["竖","M63 15L66 18L62 35"],["横","M42 40L75 37"],["竖","M35 51L38 56L38 81"],["横折钩","M40 53L74 49L79 50L78 78L76 80L66 76"],["撇","M49 42L51 45L50 55L43 70"],["点","M51 60L54 66"],["撇","M62 40L65 42L64 53L60 65L55 72"],["点","M65 59L72 68"]]},
        {g:"意", sub:"yì · 满意", strokes:[["点","M46 10L54 17"],["横","M33 25L69 21"],["点","M39 30L43 35"],["撇","M56 25L58 27L53 36"],["横","M18 42L74 35L83 36"],["竖","M32 46L36 50L40 65"],["横折","M37 46L61 44L63 47L59 60L57 62"],["横","M40 56L55 53"],["横","M42 63L56 60"],["点","M27 68L23 82"],["卧钩","M35 70L43 81L57 85L69 82L63 71"],["点","M48 66L54 72"],["点","M68 62L79 67L82 72"]]},
        {g:"封", sub:"fēng · 一封信", strokes:[["横","M23 31L48 28"],["竖","M33 13L37 16L35 39"],["横","M12 46L49 40"],["横","M23 57L45 52"],["竖","M34 44L36 47L36 62L34 64"],["提","M18 70L23 72L49 62"],["横","M54 39L80 35L87 36"],["竖钩","M65 11L70 15L71 77L69 81L58 76"],["点","M51 49L58 58"]]},
        {g:"信", sub:"xìn · 一封信", strokes:[["撇","M32 15L35 19L32 26L13 51"],["竖","M27 38L29 46L28 82"],["点","M54 12L64 21"],["横","M38 33L78 27L84 29"],["横","M48 43L70 40"],["横","M48 53L70 51"],["竖","M45 63L48 67L50 81"],["横折","M50 64L70 62L73 65L68 74"],["横","M52 79L68 76L74 77"]]},
        {g:"爸", sub:"bà · 爸爸", strokes:[["撇","M36 15L37 19L34 22L21 31"],["点","M56 13L70 23"],["撇","M53 21L54 25L42 38L27 48L12 54"],["捺","M36 27L45 29L72 47L89 48"],["横折","M35 50L58 48L61 51L56 60"],["竖","M45 52L47 54L44 62"],["横","M34 67L55 62L61 63"],["竖弯钩","M30 50L33 54L33 76L39 81L54 83L70 80L73 78L74 65"]]},
        {g:"台", sub:"tái · 台灯", strokes:[["撇折","M46 13L50 18L27 45L63 40L70 40"],["点","M63 29L74 39L78 45"],["竖","M29 58L33 62L37 83"],["横折","M36 59L64 57L67 60L63 72L61 73"],["横","M39 80L60 76L67 77"]]},
        {g:"灯", sub:"dēng · 台灯", strokes:[["点","M21 34L19 48"],["撇","M44 26L45 29L35 37"],["撇","M28 16L33 19L31 55L25 69L15 77"],["点","M34 54L43 63"],["横","M47 35L79 30L86 32"],["竖钩","M64 35L68 39L68 75L66 78L55 74"]]},
        {g:"快", sub:"kuài · 快乐", strokes:[["点","M19 40L17 55"],["点","M33 37L41 43"],["竖","M27 16L32 21L29 86"],["横折","M44 37L69 33L72 35L66 49"],["横","M37 54L78 50L86 51"],["撇","M52 17L57 21L53 62L47 74L34 81"],["捺","M57 55L63 66L74 78L89 82"]]},
        {g:"乐", sub:"lè · 快乐", strokes:[["撇","M66 19L59 19L36 31"],["竖弯","M29 28L32 32L30 51L61 46L72 46L77 48"],["竖钩","M48 33L52 38L52 76L50 79L38 74"],["撇","M32 61L23 76"],["点","M66 60L77 71L80 77"]]},
        {g:"睡", sub:"shuì · 睡了", strokes:[["竖","M16 26L19 34L17 74"],["横折","M21 28L30 26L33 28L33 75"],["横","M21 42L29 40"],["横","M20 54L28 52"],["横","M20 71L30 69"],["撇","M70 18L65 17L45 26"],["横","M44 36L72 31"],["竖","M55 25L58 26L59 31L57 75"],["横","M38 51L80 46L87 47"],["竖","M43 43L46 45L49 59"],["竖","M71 37L73 40L68 57"],["横","M41 65L73 62L80 63"],["横","M44 78L69 76L76 77"]]},
        {g:"了", sub:"le · 睡了", strokes:[["横撇","M26 23L31 25L66 18L68 22L50 35"],["竖钩","M46 34L52 40L53 45L54 70L50 78L38 71"]]},
        {g:"眼", sub:"yǎn · 眼睛", strokes:[["竖","M18 21L20 25L21 33L20 70"],["横折","M22 22L31 20L35 22L35 70"],["横","M22 38L30 37"],["横","M22 51L30 49"],["横","M22 66L31 64"],["横折","M51 19L66 17L69 19L67 35L65 39"],["横","M51 31L61 29"],["横","M51 40L63 39"],["竖提","M45 18L48 21L49 29L48 75L62 66"],["撇","M73 42L74 45L64 53"],["捺","M51 40L53 45L74 66L91 69"]]},
        {g:"睛", sub:"jing · 眼睛", strokes:[["竖","M18 27L21 35L20 72"],["横折","M23 28L32 26L35 28L35 73"],["横","M23 43L30 41"],["横","M23 55L30 52"],["横","M23 70L32 67"],["横","M46 25L74 21"],["横","M48 34L70 31"],["竖","M56 11L60 14L57 39"],["横","M39 44L81 37L87 39"],["竖","M48 50L50 53L50 57L46 84"],["横折钩","M52 50L66 48L70 50L70 81L68 85L60 81"],["横","M52 60L62 58"],["横","M52 69L64 67"]]},
        {g:"发", sub:"fa · 头发", strokes:[["撇折","M29 25L32 29L29 42L60 35L75 35"],["撇","M46 12L50 16L49 23L41 46L29 64L14 76"],["横撇","M41 51L59 48L61 50L57 62L46 74L27 79"],["捺","M39 56L69 79L87 81"],["点","M62 17L72 26"]]},
        {g:"呼", sub:"hū · 呼吸", strokes:[["竖","M14 32L17 36L19 56"],["横折","M20 35L30 31L34 33L31 44L28 46"],["横","M21 51L33 49"],["撇","M72 17L66 16L43 26"],["点","M44 32L50 39"],["撇","M73 24L76 27L66 37"],["横","M37 50L81 44L89 46"],["竖钩","M55 23L59 26L60 30L61 70L56 79L46 75"]]},
        {g:"吸", sub:"xī · 呼吸", strokes:[["竖","M14 34L17 37L20 57"],["横折","M20 34L30 32L34 34L29 47"],["横","M22 52L35 49"],["撇","M46 28L49 31L41 54L34 67L24 76"],["横折折撇","M40 25L67 21L59 43L70 43L73 45L69 58L64 66L53 75L38 80"],["捺","M46 51L71 76L90 81"]]},
        {g:"潭", sub:"tán · 日月潭", strokes:[["点","M25 15L34 23"],["点","M18 31L25 38"],["提","M22 74L21 67L33 45"],["横","M46 15L71 13"],["竖","M38 25L41 28L44 39"],["横折","M43 25L74 22L77 25L73 36"],["竖","M49 18L52 20L54 33"],["竖","M62 16L65 18L61 32"],["横","M46 35L69 33"],["竖","M42 42L46 46L49 58"],["横折","M46 42L69 40L71 43L67 56"],["横","M49 50L63 48"],["横","M50 57L65 54"],["横","M32 67L80 63L87 65"],["竖","M55 57L58 60L58 88"]]},
        {g:"湾", sub:"wān · 台湾", strokes:[["点","M24 18L34 26"],["点","M18 37L26 43"],["提","M22 80L21 73L31 52"],["点","M52 11L61 17"],["横","M40 25L78 21"],["竖","M50 27L52 30L51 43"],["竖","M61 25L64 28L63 43"],["撇","M43 34L37 46"],["点","M70 32L77 36L81 41"],["横折","M44 50L66 46L69 49L65 54"],["横","M48 61L69 57"],["竖折折钩","M43 56L45 60L42 69L68 65L73 68L66 85L57 82"]]},
        {g:"湖", sub:"hú · 湖水", strokes:[["点","M24 18L32 27"],["点","M16 35L23 42"],["提","M21 74L19 67L28 49"],["横","M32 38L58 34"],["竖","M43 12L47 17L41 49"],["竖","M32 50L35 53L37 67"],["横折","M37 52L50 49L52 51L48 60"],["横","M39 64L53 62"],["撇","M60 23L64 26L64 30L62 58L55 73L44 83"],["横折钩","M67 24L76 22L80 25L80 76L79 79L69 75"],["横","M67 41L75 40"],["横","M65 55L75 53"]]},
        {g:"岛", sub:"dǎo · 小岛", strokes:[["撇","M46 11L48 14L38 24"],["横折钩","M39 28L52 24L63 24L61 41L59 43L52 39"],["点","M42 32L49 37"],["竖折折钩","M33 24L36 29L35 54L67 50L73 50L77 53L70 82L68 84L58 79"],["竖","M42 56L45 58L44 70"],["竖弯","M26 61L29 65L28 76L57 69"],["竖","M59 57L62 61L60 75"]]},
        {g:"葡", sub:"pú · 葡萄", strokes:[["横","M20 23L70 19L78 21"],["竖","M36 15L39 18L41 29"],["竖","M57 11L60 14L54 30"],["撇","M35 29L37 32L35 36L27 44"],["横折钩","M38 37L68 32L74 36L74 63L71 79L67 84L58 79"],["横","M20 50L60 47"],["竖","M27 56L30 60L28 81"],["横折钩","M32 59L51 54L55 55L55 79L46 77"],["横","M34 65L49 63"],["横","M33 72L49 70"],["竖","M39 41L42 44L41 81"],["点","M52 39L57 42"]]},
        {g:"萄", sub:"tao · 葡萄", strokes:[["横","M22 23L69 19L76 21"],["竖","M34 15L37 17L40 29"],["竖","M59 10L61 13L55 29"],["撇","M47 29L44 29L38 38"],["横折钩","M42 37L69 33L73 36L73 63L71 76L65 84L57 79"],["撇","M34 40L35 45L26 53"],["横","M36 47L56 45"],["横","M20 59L25 60L63 54"],["竖","M41 49L44 53L42 69"],["竖弯","M29 64L31 73L53 68"],["竖","M54 60L56 63L55 74"]]},
        {g:"新", sub:"xīn · 新疆", strokes:[["点","M33 12L42 18"],["横","M24 27L51 24"],["点","M26 32L31 38"],["撇","M43 28L45 31L39 41"],["横","M13 47L50 41"],["横","M18 57L50 52"],["竖钩","M34 45L37 48L37 71L35 75L28 71"],["撇","M24 62L20 74"],["点","M39 60L46 64"],["撇","M72 18L73 22L60 30"],["撇","M54 29L57 33L56 55L52 68L46 77"],["横","M60 44L81 39L87 40"],["竖","M69 45L73 47L73 89"]]},
        {g:"疆", sub:"jiāng · 新疆", strokes:[["横折","M23 21L37 20L36 29L34 30"],["横","M25 34L39 33"],["竖折折钩","M21 35L23 37L22 45L35 43L39 45L38 61L34 75L29 80L22 76"],["横","M16 59L32 56"],["竖","M22 50L24 52L23 65"],["提","M14 69L17 70L33 63"],["横","M51 18L72 15"],["竖","M46 26L49 30L52 43"],["横折","M47 26L73 24L75 26L71 40"],["横","M55 34L67 32"],["竖","M59 26L61 29L60 38"],["横","M53 42L69 38"],["横","M42 50L80 46L86 47"],["竖","M46 56L48 59L51 73"],["横折","M49 56L73 54L76 57L71 71"],["横","M55 64L67 62"],["竖","M59 57L61 59L59 69"],["横","M53 72L69 68"],["横","M40 80L78 78L85 79"]]},
        {g:"梯", sub:"tī · 梯田", strokes:[["横","M14 39L40 34"],["竖","M28 13L32 18L29 83"],["撇","M29 39L23 53L11 68"],["点","M33 44L39 49"],["点","M48 16L55 23"],["撇","M68 11L70 14L62 25"],["横折","M48 31L71 27L74 30L70 37"],["横","M49 42L76 39"],["竖折折钩","M45 41L47 44L45 54L81 49L83 52L78 66L76 67L69 63"],["竖","M59 31L61 33L60 86"],["撇","M58 54L48 68L37 77"]]},
        {g:"干", sub:"gān · 葡萄干", strokes:[["横","M33 20L70 16"],["横","M15 45L21 47L78 39L86 42"],["竖","M46 22L51 26L49 86"]]},
        {g:"老", sub:"lǎo · 老乡", strokes:[["横","M33 30L61 28"],["竖","M45 11L49 15L47 41"],["横","M14 47L78 39L86 41"],["撇","M68 17L71 23L55 44L32 66L17 75"],["撇","M72 55L67 54L47 64"],["竖弯钩","M43 52L45 56L45 75L50 79L59 81L71 78L75 76L74 66"]]},
        {g:"乡", sub:"xiāng · 老乡", strokes:[["撇折","M48 14L51 19L34 44L50 43"],["撇折","M60 28L62 32L37 63L58 58"],["撇","M62 49L64 52L54 68L43 78L30 85"]]},
        {g:"葫", sub:"hú · 葫芦", strokes:[["横","M21 26L70 22L79 23"],["竖","M35 15L39 18L41 32"],["竖","M60 10L63 14L56 31"],["横","M18 46L46 43"],["竖","M31 34L34 37L31 57"],["竖","M20 58L23 62L25 76"],["横折","M25 60L39 57L41 59L37 66"],["横","M27 70L42 69"],["撇","M51 36L54 42L52 66L47 76L37 86"],["横折钩","M57 37L69 35L73 38L73 81L71 84L62 80"],["横","M57 51L66 49"],["横","M55 62L66 61"]]},
        {g:"芦", sub:"lu · 葫芦", strokes:[["横","M23 27L73 23L79 25"],["竖","M36 17L39 20L42 33"],["竖","M58 12L62 16L57 32"],["点","M45 32L53 38"],["横折","M39 44L64 41L67 44L62 52"],["横","M38 58L61 55L68 55"],["撇","M32 43L36 47L33 65L26 77L17 84"]]},
        {g:"叶", sub:"yè · 叶子", strokes:[["竖","M15 36L18 39L22 59"],["横折","M21 38L31 34L34 35L33 46L31 48"],["横","M23 54L29 51L37 50"],["横","M39 46L78 41L86 43"],["竖","M56 14L62 17L61 88"]]},
        {g:"蚜", sub:"yá · 蚜虫", strokes:[["竖","M15 38L17 41L20 54"],["横折","M19 39L38 35L40 37L37 44"],["横","M22 52L41 48"],["竖","M25 17L29 22L26 61"],["横","M13 66L18 67L37 60"],["点","M36 54L41 63"],["横","M55 21L81 18"],["撇折","M50 28L52 30L51 43L78 38L86 40"],["竖钩","M67 23L70 25L70 76L68 82L58 76"],["撇","M67 43L54 62L36 75"]]},
        {g:"邻", sub:"lín · 邻居", strokes:[["撇","M36 13L39 17L35 26L13 54"],["点","M39 25L48 30L52 36"],["点","M34 38L42 45"],["横钩","M24 55L28 56L42 51L46 51L47 55L39 67"],["点","M31 65L39 72L41 77"],["横折折折钩","M63 28L71 24L76 25L70 40L78 47L82 55L79 62L68 58"],["竖","M56 25L60 31L59 88"]]},
        {g:"居", sub:"jū · 邻居", strokes:[["横折","M39 18L64 15L67 19L61 27"],["横","M38 34L60 29L67 30"],["撇","M33 16L37 22L31 49L23 67L12 82"],["横","M34 52L76 46L83 47"],["竖","M52 35L56 39L51 62"],["竖","M37 64L40 68L43 85"],["横折","M42 64L67 62L70 65L65 76"],["横","M45 80L71 79"]]},
        {g:"枯", sub:"kū · 枯萎", strokes:[["横","M15 41L44 36"],["竖","M29 13L34 18L31 83"],["撇","M31 42L24 56L12 71"],["点","M35 46L42 53"],["横","M44 43L83 38"],["竖","M59 14L63 18L61 53L58 58"],["竖","M46 59L49 63L52 80"],["横折","M51 60L73 58L76 60L73 69L71 70"],["横","M54 74L76 74"]]},
        {g:"萎", sub:"wěi · 枯萎", strokes:[["横","M22 23L68 19L76 20"],["竖","M36 14L40 16L42 26"],["竖","M59 10L62 13L57 25"],["撇","M58 29L36 33"],["横","M27 40L65 36L71 37"],["竖","M47 32L50 34L49 53"],["撇","M47 40L38 49L27 54"],["捺","M52 40L67 51L79 52"],["撇点","M42 52L44 56L37 70L58 80L66 87"],["撇","M55 57L57 59L56 63L48 76L41 81L29 83"],["横","M16 63L77 59L84 61"]]},
        {g:"泼", sub:"pō · 泼水节", strokes:[["点","M24 18L32 25"],["点","M17 35L25 41"],["提","M21 81L20 74L31 50"],["撇折","M40 27L43 31L41 41L65 36L78 36"],["撇","M52 14L57 17L50 48L42 64L30 78"],["横撇","M50 51L65 48L67 50L64 61L55 73L40 79"],["捺","M49 55L70 77L87 81"],["点","M67 20L75 28"]]},
        {g:"节", sub:"jié · 泼水节", strokes:[["横","M18 31L72 25L81 26"],["竖","M34 18L38 20L40 36"],["竖","M58 12L62 15L55 35"],["横折钩","M29 43L33 44L65 40L67 42L62 62L59 64L52 60"],["竖","M43 45L47 48L46 87"]]},
        {g:"傣", sub:"dǎi · 傣族", strokes:[["撇","M32 17L34 21L31 28L11 52"],["竖","M26 38L28 51L26 82"],["横","M43 27L68 25"],["横","M44 37L68 34"],["横","M35 46L75 41L81 43"],["撇","M52 15L57 18L51 38L44 52L33 65"],["捺","M63 45L78 58L90 59"],["竖钩","M53 52L57 55L56 80L54 82L46 77"],["点","M44 60L50 64"],["提","M36 75L40 76L52 67"],["撇","M67 56L68 59L61 63"],["点","M60 68L70 74L75 79"]]},
        {g:"族", sub:"zú · 傣族", strokes:[["点","M29 18L39 27"],["横","M17 43L45 38"],["横折钩","M32 51L38 51L41 53L37 69L31 76L24 72"],["撇","M29 44L31 48L24 61L11 75"],["撇","M56 14L59 17L58 20L48 39"],["横","M56 32L77 28"],["撇","M59 40L56 40L49 52"],["横","M55 47L75 44"],["横","M44 61L75 58L82 59"],["撇","M60 49L63 51L58 69L52 77L43 82"],["捺","M63 62L76 78L88 81"]]},
        {g:"幸", sub:"xìng · 幸福", strokes:[["横","M35 25L65 22"],["竖","M48 10L51 14L49 34"],["横","M17 39L76 33L83 35"],["点","M37 42L42 49"],["撇","M58 37L60 40L54 50"],["横","M32 54L68 52"],["横","M22 67L71 63L79 65"],["竖","M52 55L50 58L50 89"]]},
        {g:"福", sub:"fú · 幸福", strokes:[["点","M29 13L40 21"],["横撇","M13 38L18 39L36 35L27 51L9 67"],["竖","M29 51L31 57L30 82"],["点","M35 49L39 54"],["横","M51 20L74 17"],["竖","M49 30L51 32L54 45"],["横折","M54 30L71 29L73 31L68 38"],["横","M56 43L74 41"],["竖","M43 51L47 56L51 78"],["横折","M48 51L51 53L76 48L80 49L81 52L77 81"],["横","M54 64L72 62"],["竖","M60 53L63 55L61 71"],["横","M52 75L72 72"]]},
        {g:"祝", sub:"zhù · 祝福", strokes:[["点","M28 13L38 21"],["横撇","M15 38L20 39L37 34L26 52L12 64"],["竖","M30 51L31 81"],["点","M37 48L43 54"],["竖","M46 28L50 32L53 46"],["横折","M51 28L70 26L73 29L68 39"],["横","M55 45L73 42"],["撇","M52 51L54 53L49 65L37 77"],["竖弯钩","M61 45L63 47L63 70L67 76L76 78L86 75L88 60"]]},
        {g:"难", sub:"nán · 难忘", strokes:[["横撇","M20 36L38 34L30 57L21 66L13 68"],["点","M20 45L34 56L41 66"],["撇","M54 12L57 16L56 21L42 44"],["竖","M50 36L52 49L51 84"],["点","M64 20L73 27"],["横","M57 36L81 33"],["横","M59 48L79 45"],["横","M59 58L79 56"],["竖","M66 38L69 40L68 69"],["横","M55 72L81 69L88 71"]]},
        {g:"忘", sub:"wàng · 难忘", strokes:[["点","M45 13L54 21"],["横","M24 31L35 31L74 25"],["竖弯","M33 33L36 36L36 49L62 44L71 46"],["点","M25 62L20 78"],["卧钩","M34 63L42 76L57 81L67 82L74 80L68 68"],["点","M47 56L56 63"],["点","M71 55L82 61L86 66"]]},
        {g:"狐", sub:"hú · 狐狸", strokes:[["撇","M33 18L35 22L29 33L12 48"],["弯钩","M17 25L29 37L32 55L29 77L27 78L19 74"],["撇","M29 44L28 49L24 56L9 70"],["撇","M72 20L66 19L49 29"],["撇","M43 27L46 30L45 54L35 75"],["竖提","M53 29L56 32L55 74L66 68"],["点","M63 62L72 73"],["捺","M59 35L78 62L90 66"]]},
        {g:"狸", sub:"li · 狐狸", strokes:[["撇","M35 15L37 19L32 27L26 35L16 42"],["弯钩","M19 20L31 34L34 52L32 75L30 77L21 73"],["撇","M31 41L28 51L11 65"],["竖","M43 27L46 30L50 51"],["横折","M47 27L75 24L77 28L72 49"],["横","M53 38L68 36"],["横","M52 49L69 45"],["竖","M57 28L60 30L60 34L59 71"],["横","M48 61L72 58"],["横","M39 74L79 72L86 74"]]},
        {g:"虎", sub:"hǔ · 老虎", strokes:[["竖","M47 11L51 14L49 28"],["横","M54 19L70 16"],["横钩","M33 32L72 26L74 29L69 36"],["撇","M27 30L30 35L28 62L22 73L11 83"],["横","M36 45L66 39"],["竖弯钩","M47 34L49 37L49 49L54 52L69 50L71 42"],["撇","M41 60L44 65L41 76L36 82L28 85"],["横折弯钩","M47 62L59 59L58 78L67 84L73 85L81 81L82 70"]]},
        {g:"威", sub:"wēi · 威风", strokes:[["横","M33 35L39 36L72 30"],["撇","M27 33L30 38L27 58L21 74L14 84"],["横","M36 48L53 45"],["撇点","M40 50L42 52L36 68L48 74L54 80"],["撇","M50 54L52 58L47 71L39 79L31 82"],["横","M30 60L32 61L49 57"],["斜钩","M47 12L53 15L60 51L72 73L78 79L83 80L86 65"],["撇","M72 42L74 46L69 60L56 75"],["点","M64 16L74 23"]]},
        {g:"害", sub:"hài · 害怕", strokes:[["点","M47 10L55 17"],["点","M27 23L28 26L23 40"],["横钩","M30 28L72 21L77 25L71 32"],["横","M37 37L65 34"],["横","M35 47L64 44"],["横","M22 59L74 54L82 55"],["竖","M47 29L51 32L50 62"],["竖","M33 66L36 70L40 86"],["横折","M38 67L64 64L68 67L62 77"],["横","M41 81L68 81"]]},
        {g:"怕", sub:"pà · 害怕", strokes:[["点","M20 39L17 56"],["点","M34 30L42 38"],["竖","M27 13L32 18L30 85"],["撇","M61 16L65 19L55 38"],["竖","M48 38L51 42L50 76"],["横折","M52 39L73 36L77 39L77 69L76 72L71 71"],["横","M53 55L70 52"],["横","M53 72L59 70L72 69"]]},
        {g:"借", sub:"jiè · 借", strokes:[["撇","M32 16L35 20L32 26L21 43L10 54"],["竖","M27 38L30 47L28 80"],["横","M42 33L76 28"],["竖","M46 18L50 24L50 44"],["竖","M64 11L68 16L62 43"],["横","M34 48L81 42L88 44"],["竖","M45 54L48 58L47 82"],["横折","M50 55L66 52L70 55L70 77L69 80L64 79"],["横","M50 67L63 65"],["横","M49 79L66 77"]]},
        {g:"纸", sub:"zhǐ · 纸船", strokes:[["撇折","M30 16L32 21L19 44L32 43"],["撇折","M38 33L39 37L25 58L40 54"],["提","M16 73L21 74L41 63"],["撇","M65 18L67 22L51 35"],["竖提","M45 34L49 37L49 41L48 70L61 61"],["横","M54 48L77 42"],["斜钩","M59 32L63 35L67 57L75 71L84 76L88 60"]]},
        {g:"筝", sub:"zheng · 风筝", strokes:[["撇","M33 13L35 16L33 21L23 33"],["横","M36 21L49 19"],["点","M36 26L41 31"],["撇","M57 10L59 13L58 16L49 26"],["横","M59 19L76 17"],["点","M58 25L67 30"],["撇","M46 28L47 31L36 41"],["横钩","M46 35L57 35L50 44"],["横折","M33 47L64 44L67 46L61 60"],["横","M18 57L76 52L86 54"],["横","M33 65L66 63"],["竖钩","M47 48L50 51L51 79L48 84L38 78"]]},
        {g:"松", sub:"sōng · 松鼠", strokes:[["横","M15 40L42 36"],["竖","M29 12L34 17L30 84"],["撇","M30 40L26 53L11 70"],["点","M34 49L41 57"],["撇","M51 34L53 37L52 39L42 51"],["捺","M59 21L62 22L79 46L90 49"],["撇折","M63 50L59 51L49 72L70 69"],["点","M66 59L75 70L76 76"]]},
        {g:"鼠", sub:"shǔ · 松鼠", strokes:[["撇","M42 10L44 14L33 24"],["竖","M27 23L31 26L35 44"],["横","M36 33L45 30"],["横折","M51 19L65 18L67 21L61 40"],["横","M51 29L63 28"],["横","M37 42L60 38"],["竖提","M26 49L29 54L26 76L39 72"],["点","M35 52L41 54"],["点","M35 62L41 64"],["竖提","M43 47L47 51L46 76L58 71"],["点","M52 50L57 52"],["点","M52 59L58 63"],["斜钩","M61 46L64 49L67 69L73 78L85 83L87 70"]]},
        {g:"熊", sub:"xióng · 小熊", strokes:[["撇折","M37 13L38 17L27 33L45 30"],["点","M43 23L50 32"],["竖","M27 41L29 48L27 66"],["横折钩","M31 43L42 39L45 41L45 63L44 65L36 61"],["横","M31 51L39 49"],["横","M31 57L39 55"],["撇","M76 20L71 19L59 26"],["竖弯钩","M55 13L57 16L57 29L59 36L68 37L74 35L77 34L76 26"],["撇","M73 43L74 46L59 53"],["竖弯钩","M55 41L57 44L57 60L61 64L69 66L77 64L79 62L79 53"],["点","M27 70L20 84"],["点","M39 72L44 80"],["点","M54 71L60 79"],["点","M69 70L79 79L82 84"]]},
        {g:"朋", sub:"péng · 朋友", strokes:[["撇","M24 20L27 26L25 52L21 66L13 79"],["横折钩","M29 21L39 19L43 22L42 68L40 71L32 67"],["横","M29 39L37 37"],["横","M28 51L37 50"],["撇","M54 19L58 24L57 49L53 64L46 78"],["横折钩","M60 20L73 18L76 21L76 74L74 78L64 73"],["横","M61 38L70 36"],["横","M59 51L70 49"]]},
        {g:"友", sub:"you · 朋友", strokes:[["横","M29 33L37 33L72 26"],["撇","M45 12L50 18L38 49L26 66L13 76"],["横撇","M41 49L60 45L63 46L61 52L52 71L43 78L31 82"],["捺","M40 56L69 80L87 83"]]},
        {g:"娃", sub:"wá · 风娃娃", strokes:[["撇点","M29 18L33 23L25 59L38 69L41 73"],["撇","M38 41L41 44L35 63L29 72L18 79"],["横","M12 50L16 52L37 44"],["横","M51 36L75 33"],["竖","M59 15L63 19L60 47"],["横","M45 50L75 47L82 48"],["横","M49 65L74 63"],["竖","M59 51L62 55L60 76"],["横","M42 79L77 77L86 78"]]},
        {g:"秧", sub:"yāng · 秧苗", strokes:[["撇","M42 20L36 19L18 31"],["横","M11 46L41 40"],["竖","M29 27L32 29L31 82"],["撇","M29 44L22 59L11 72"],["点","M33 48L39 53"],["竖","M44 39L47 43L50 54"],["横折","M48 40L71 36L74 39L70 51"],["横","M40 57L78 52L86 53"],["撇","M55 16L60 20L57 60L51 72L38 79"],["捺","M60 58L76 78L90 81"]]},
        {g:"苗", sub:"miáo · 秧苗", strokes:[["横","M20 30L71 27L81 28"],["竖","M35 18L38 21L41 41"],["竖","M60 13L64 17L56 42"],["竖","M24 47L29 52L33 80"],["横折","M30 48L38 49L67 43L73 45L75 48L68 84"],["横","M38 62L61 61"],["竖","M47 49L50 52L48 74"],["横","M35 78L66 75"]]},
        {g:"帮", sub:"bāng · 帮忙", strokes:[["横","M25 26L49 23"],["横","M27 35L47 32"],["横","M17 45L49 40"],["撇","M36 12L39 17L36 41L30 52L21 60"],["横折折折钩","M58 19L68 17L71 19L66 29L73 35L74 43L73 44L62 40"],["竖","M54 19L57 22L56 49"],["竖","M33 55L36 59L35 76"],["横折钩","M38 58L65 54L67 56L66 72L64 74L57 70"],["竖","M47 48L50 51L50 89"]]},
        {g:"忙", sub:"máng · 帮忙", strokes:[["点","M19 38L16 54"],["点","M34 30L43 37"],["竖","M28 14L32 18L30 83"],["点","M54 19L65 27"],["横","M38 45L77 39L85 41"],["竖弯","M46 48L49 51L48 67L73 64L80 65"]]},
        {g:"责", sub:"zé · 责怪", strokes:[["横","M34 22L68 19"],["横","M36 31L64 28"],["竖","M47 12L50 15L49 37"],["横","M17 42L76 36L84 38"],["竖","M35 46L38 51L37 71"],["横折","M38 47L61 46L63 48L62 72"],["撇","M46 53L50 56L46 77L38 83L26 86"],["点","M55 74L65 83L67 88"]]},
        {g:"怪", sub:"guài · 责怪", strokes:[["点","M19 39L16 55"],["点","M32 31L39 37"],["竖","M25 14L30 18L27 84"],["横撇","M47 24L64 21L69 22L56 42L47 49L37 53"],["捺","M44 29L70 48L88 49"],["横","M45 64L71 61"],["竖","M54 50L58 53L55 76"],["横","M36 79L76 76L83 78"]]},
        {g:"鲜", sub:"xiān · 鲜花", strokes:[["撇","M31 11L33 14L31 19L17 35"],["横钩","M30 24L42 24L33 37"],["竖","M18 40L21 43L24 60"],["横折","M22 40L43 37L45 39L42 57"],["横","M27 49L38 47"],["竖","M31 40L33 42L32 55"],["横","M26 59L39 55"],["提","M17 71L21 72L46 63"],["点","M52 15L58 23"],["撇","M71 10L73 13L65 26"],["横","M52 33L78 29"],["横","M52 45L75 43"],["横","M47 57L80 53L87 54"],["竖","M61 35L64 37L63 86"]]},
        {g:"路", sub:"lù · 小路", strokes:[["竖","M19 23L22 27L24 40"],["横折","M24 23L37 21L39 23L37 32L35 33"],["横","M26 38L40 35"],["竖","M29 39L31 41L29 62"],["横","M34 49L42 47"],["竖","M16 48L20 52L20 65"],["提","M12 69L17 70L41 59"],["撇","M54 13L57 18L43 41"],["横撇","M55 28L69 27L56 49L37 67"],["捺","M49 37L51 37L77 59L91 60"],["竖","M44 64L47 68L50 84"],["横折","M49 65L68 63L71 66L66 75"],["横","M52 81L65 78L72 79"]]},
        {g:"邮", sub:"yóu · 邮递员", strokes:[["竖","M14 38L18 43L23 69"],["横折","M19 39L43 36L49 38L47 60L44 65"],["横","M25 53L42 51"],["竖","M30 15L34 18L34 22L32 63"],["横","M24 68L43 63"],["横折折折钩","M62 27L74 25L77 27L71 41L81 51L82 59L80 63L68 59"],["竖","M56 27L60 31L59 87"]]},
        {g:"递", sub:"dì · 邮递员", strokes:[["点","M45 17L52 25"],["撇","M64 12L66 14L59 24"],["横折","M45 31L67 27L70 30L65 37"],["横","M48 43L70 39"],["竖折折钩","M44 39L46 43L43 52L71 48L75 49L76 51L71 65L63 62"],["竖","M55 32L57 34L56 74"],["撇","M55 52L49 62L39 69"],["点","M24 18L33 26"],["横折折撇","M14 44L27 40L31 41L27 53L31 64L30 67"],["捺","M14 71L18 73L31 69L67 81L85 80"]]},
        {g:"员", sub:"yuán · 邮递员", strokes:[["竖","M31 17L34 21L37 35"],["横折","M35 17L61 15L64 18L60 26"],["横","M38 31L65 29"],["竖","M32 39L34 43L34 70"],["横折","M36 40L61 37L65 39L65 70"],["撇","M45 46L49 49L47 74L40 81L26 86"],["点","M55 74L67 82L70 88"]]},
        {g:"包", sub:"bāo · 包裹", strokes:[["撇","M41 13L44 18L42 21L24 42"],["横折钩","M38 33L65 27L69 29L65 56L61 60L53 56"],["横折","M32 46L45 43L47 44L45 52L43 53"],["横","M31 59L48 56"],["竖弯钩","M27 44L30 47L29 73L32 78L38 82L55 84L76 81L83 76L84 62"]]},
        {g:"裹", sub:"guǒ · 包裹", strokes:[["点","M45 10L54 16"],["横","M24 22L72 17L78 18"],["竖","M31 28L35 31L39 43"],["横折","M35 27L64 25L67 28L62 39"],["横","M42 34L57 32"],["横","M40 41L60 37"],["横","M26 47L67 43L74 45"],["竖","M48 28L50 30L49 55"],["撇","M47 47L36 56L25 60"],["点","M57 49L70 54"],["撇","M48 57L30 70L16 76"],["竖提","M41 65L40 80L52 73"],["撇","M61 55L62 58L56 62"],["捺","M48 59L69 76L86 79"]]},
        {g:"籽", sub:"zǐ · 花籽", strokes:[["点","M18 29L25 37"],["撇","M42 24L44 26L38 34"],["横","M13 47L44 42"],["竖","M29 14L33 18L30 84"],["撇","M30 47L23 59L12 70"],["点","M34 52L42 59"],["横钩","M51 26L55 27L66 23L72 24L72 28L63 38"],["竖钩","M59 39L63 41L65 49L66 72L64 78L61 81L53 76"],["横","M44 50L79 45L87 47"]]},
        {g:"树", sub:"shù · 植树", strokes:[["横","M15 41L39 36"],["竖","M28 15L32 19L30 82"],["撇","M29 41L22 57L11 71"],["点","M34 50L38 55"],["横撇","M42 33L55 32L54 42L46 61L35 68"],["点","M42 41L55 56L57 62"],["横","M59 41L85 37"],["竖钩","M70 15L74 18L74 76L72 81L63 76"],["点","M60 49L66 58"]]},
        {g:"爷", sub:"yé · 爷爷", strokes:[["撇","M38 15L39 18L36 22L22 31"],["点","M58 14L71 21L74 26"],["撇","M56 23L57 26L54 30L42 43L32 49L16 54"],["捺","M38 27L46 30L70 47L89 48"],["横折钩","M27 56L33 57L67 53L67 61L64 71L62 73L54 70"],["竖","M46 57L49 60L49 89"]]},
        {g:"柏", sub:"bǎi · 柏树", strokes:[["横","M15 41L43 38"],["竖","M28 13L33 19L30 83"],["撇","M30 43L24 55L11 71"],["点","M34 51L42 57"],["撇","M60 17L64 20L55 39"],["竖","M47 39L50 44L51 74"],["横折","M52 41L71 37L76 40L74 78"],["横","M53 56L68 54"],["横","M53 71L71 69"]]},
        {g:"仔", sub:"zǐ · 仔细", strokes:[["撇","M33 16L36 20L31 28L11 53"],["竖","M28 38L29 49L28 77"],["横钩","M43 27L48 28L63 23L67 24L68 26L59 37"],["竖钩","M56 36L61 48L61 72L58 78L46 73"],["横","M36 49L79 45L86 47"]]},
        {g:"细", sub:"xì · 仔细", strokes:[["撇折","M30 16L32 21L21 42L33 41"],["撇折","M39 30L40 33L25 57L41 53"],["提","M17 72L22 73L43 62"],["竖","M44 38L48 43L52 71"],["横折","M49 38L53 39L77 35L81 37L77 74"],["横","M55 54L72 51"],["竖","M61 40L63 41L62 65"],["横","M54 69L75 65"]]},
        {g:"雷", sub:"léi · 雷锋", strokes:[["横","M37 17L65 14"],["点","M24 27L24 32L20 43"],["横钩","M27 30L73 25L78 28L72 36"],["竖","M47 19L50 22L49 52"],["点","M33 38L40 41"],["点","M32 49L39 51"],["点","M57 34L66 38"],["点","M57 44L66 48"],["竖","M27 58L32 62L36 84"],["横折","M31 58L36 59L68 56L70 59L65 86"],["横","M40 68L59 66"],["竖","M47 59L50 63L48 77"],["横","M37 81L61 77"]]},
        {g:"锋", sub:"fēng · 雷锋", strokes:[["撇","M32 15L34 17L29 30L11 50"],["横","M32 29L45 25"],["横","M23 41L41 36"],["横","M17 56L40 50"],["竖提","M27 42L31 46L30 67L34 69L30 71L28 78"],["撇","M56 11L58 14L57 18L45 34"],["横撇","M56 24L68 22L67 26L56 40L43 50"],["捺","M53 28L76 44L89 45"],["横","M48 52L71 49"],["横","M48 61L71 58"],["横","M41 69L77 65L84 66"],["竖","M56 42L60 45L60 88"]]},
        {g:"叔", sub:"shū · 叔叔", strokes:[["竖","M32 15L37 19L35 44"],["横","M40 30L54 27"],["横","M11 50L16 51L50 45"],["竖钩","M34 49L36 54L35 75L34 78L26 75"],["撇","M22 60L18 73"],["点","M44 57L50 63"],["横撇","M53 41L74 39L70 55L65 65L57 72L47 75"],["捺","M52 48L75 73L90 77"]]},
        {g:"足", sub:"zú · 足迹", strokes:[["竖","M34 18L37 22L41 39"],["横折","M39 19L61 17L63 20L60 29L57 31"],["横","M43 37L56 33L63 34"],["竖","M47 37L50 39L50 62L51 64"],["横","M53 51L68 48"],["撇","M31 46L34 50L29 62L15 79"],["捺","M36 55L45 63L65 75L87 76"]]},
        {g:"迹", sub:"jì · 足迹", strokes:[["点","M53 14L63 22"],["横","M39 35L76 29L82 30"],["撇","M50 35L53 38L52 52L48 62L42 67"],["竖钩","M61 33L64 36L65 65L63 69L55 66"],["撇","M44 46L39 57"],["点","M67 45L76 51L80 56"],["点","M25 18L35 27"],["横折折撇","M15 44L26 40L30 42L27 53L31 63L30 67"],["捺","M14 72L17 73L31 69L68 82L86 80"]]},
        {g:"出", sub:"chū · 出色", strokes:[["竖弯","M28 32L31 37L30 49L69 41"],["竖","M72 27L75 32L71 49"],["竖","M47 13L52 17L52 20L51 70L49 72"],["竖弯","M28 60L32 65L31 78L72 72"],["竖","M71 59L75 63L76 84"]]},
        {g:"色", sub:"sè · 出色", strokes:[["撇","M45 10L47 14L45 18L27 34"],["横钩","M42 24L58 24L47 38"],["横折","M31 41L62 36L66 40L63 49L61 51"],["竖","M45 42L48 44L45 54"],["横","M30 59L60 53L66 54"],["竖弯钩","M26 40L29 45L29 71L31 75L36 79L56 82L77 79L81 76L81 61"]]},
        {g:"妹", sub:"mèi · 妹妹", strokes:[["撇点","M27 17L31 22L22 60L35 69L39 74"],["撇","M36 38L39 42L33 64L26 72L15 79"],["横","M10 47L15 49L36 44"],["横","M48 34L73 30"],["横","M43 49L74 43L80 44"],["竖","M55 12L60 18L58 87"],["撇","M61 48L57 51L42 69"],["捺","M62 49L77 67L90 71"]]},
        {g:"柳", sub:"liǔ · 柳条", strokes:[["横","M15 36L37 32"],["竖","M26 10L31 17L28 79"],["撇","M28 37L23 50L11 67"],["点","M32 42L37 49"],["撇","M55 17L57 20L46 33"],["竖提","M40 32L43 35L44 53L53 48"],["撇","M52 32L56 36L54 60L48 71L40 78"],["横折钩","M70 32L78 29L81 30L80 51L78 53L72 50"],["竖","M63 29L66 34L66 89"]]},
        {g:"条", sub:"tiáo · 柳条", strokes:[["撇","M43 12L45 16L41 21L23 37"],["横撇","M42 24L60 22L53 34L39 46L21 52"],["捺","M37 29L68 49L87 49"],["横","M29 60L66 58"],["竖钩","M46 47L50 52L49 79L47 81L37 77"],["撇","M33 68L25 80"],["点","M61 66L72 73L76 79"]]},
        {g:"波", sub:"bō · 波纹", strokes:[["点","M23 22L33 30"],["点","M18 38L25 45"],["提","M21 80L20 73L33 50"],["横钩","M46 35L72 30L75 32L69 40"],["撇","M40 33L43 40L41 58L36 73L29 82"],["竖","M54 13L58 17L56 50"],["横撇","M49 53L64 50L68 52L66 59L58 73L51 77L40 80"],["捺","M47 58L75 81L90 82"]]},
        {g:"纹", sub:"wén · 波纹", strokes:[["撇折","M30 16L33 21L21 42L33 41"],["撇折","M40 28L41 31L26 56L40 52"],["提","M17 72L22 73L43 60"],["点","M55 16L66 23"],["横","M44 39L80 35"],["撇","M62 39L66 43L65 47L60 63L52 71L37 76"],["捺","M47 49L72 74L88 77"]]},
        {g:"郊", sub:"jiāo · 郊外", strokes:[["点","M35 10L45 18"],["横","M17 30L51 26"],["撇","M32 36L17 51"],["点","M42 34L51 41"],["撇","M41 44L42 49L35 60L27 68L17 73"],["点","M28 51L44 61L49 68"],["横折折折钩","M62 25L76 23L78 25L70 40L80 51L81 60L78 63L67 57"],["竖","M56 25L60 28L60 88"]]},
        {g:"外", sub:"wài · 郊外", strokes:[["撇","M33 20L36 24L32 30L17 47"],["横撇","M32 34L44 32L46 34L41 47L33 59L15 75"],["点","M24 46L32 52"],["竖","M56 11L60 16L59 88"],["点","M63 38L79 46L85 51"]]},
        {g:"彩", sub:"cǎi · 彩色", strokes:[["撇","M49 16L43 15L26 24"],["点","M22 29L28 37"],["点","M34 26L38 31"],["撇","M51 22L53 25L44 33"],["横","M13 49L19 50L53 44"],["竖","M36 37L38 41L39 81"],["撇","M36 49L28 61L13 72"],["点","M41 52L49 59"],["撇","M74 14L76 17L74 21L58 38"],["撇","M73 37L75 41L73 44L59 57"],["撇","M76 54L78 59L72 69L63 78L51 86"]]},
        {g:"铅", sub:"qiān · 铅笔", strokes:[["撇","M33 15L36 19L33 26L24 40L12 54"],["横","M32 33L46 30"],["横","M24 45L43 42"],["横","M20 58L44 54"],["竖提","M30 47L33 50L32 75L45 66"],["撇","M53 27L56 31L55 42L52 50L47 55"],["横折折","M57 28L71 26L71 46L87 48"],["竖","M50 60L53 63L56 82"],["横折","M54 60L74 59L77 61L72 72"],["横","M57 76L78 75"]]},
        {g:"笔", sub:"bǐ · 铅笔", strokes:[["撇","M30 15L33 18L31 23L20 37"],["横","M34 24L49 22"],["点","M36 29L41 34"],["撇","M56 11L59 14L58 18L48 30"],["横","M59 21L78 18"],["点","M60 27L68 33"],["撇","M60 38L54 37L31 46"],["横","M28 53L35 53L63 48"],["横","M20 67L69 60L76 61"],["竖弯钩","M41 44L45 48L44 73L49 80L65 82L81 79L83 78L83 65"]]},
        {g:"坪", sub:"píng · 草坪", strokes:[["横","M17 36L40 32"],["竖","M27 12L31 17L29 50"],["提","M14 58L19 59L40 46"],["横","M47 19L75 16"],["点","M44 33L52 40"],["撇","M73 26L76 30L66 40"],["横","M38 52L81 46L88 48"],["竖","M55 22L60 26L60 88"]]},
        {g:"蓝", sub:"lán · 蓝天", strokes:[["横","M21 25L69 21L78 22"],["竖","M36 16L39 18L41 30"],["竖","M57 11L60 14L55 29"],["竖","M28 38L30 41L30 58"],["竖","M37 33L40 36L41 62"],["撇","M56 31L59 34L58 38L47 55"],["横","M58 43L78 40"],["点","M58 50L68 57"],["竖","M28 65L30 67L35 80"],["横折","M33 65L66 63L68 66L63 77"],["竖","M42 67L44 79"],["竖","M54 65L56 67L52 78"],["横","M18 82L74 79L83 81"]]},
        {g:"沙", sub:"shā · 沙滩", strokes:[["点","M24 17L34 26"],["点","M18 37L27 44"],["提","M22 78L21 71L34 47"],["竖","M56 15L59 19L59 51"],["撇","M46 35L41 49"],["点","M71 29L81 33L86 38"],["撇","M69 41L71 46L60 67L47 79L32 87"]]},
        {g:"滩", sub:"tān · 沙滩", strokes:[["点","M23 18L32 26"],["点","M17 36L25 43"],["提","M21 79L19 72L29 49"],["横撇","M32 35L45 33L46 38L40 55L34 61L27 64"],["点","M34 41L45 56L48 63"],["撇","M61 16L64 19L63 24L49 48"],["竖","M56 42L58 50L58 83"],["点","M68 23L76 29"],["横","M62 40L83 36"],["横","M64 52L81 49"],["横","M63 61L82 58"],["竖","M70 41L72 44L71 68"],["横","M61 73L78 69L86 70"]]},
        {g:"童", sub:"tóng · 童话", strokes:[["点","M45 10L54 16"],["横","M35 24L67 21"],["点","M38 30L43 35"],["撇","M57 25L59 27L53 37"],["横","M15 43L77 36L85 38"],["竖","M31 47L33 50L37 67"],["横折","M36 50L47 47L66 46L68 48L63 64"],["横","M41 56L57 54"],["横","M39 65L60 61"],["竖","M47 49L49 52L47 81"],["横","M37 73L62 71"],["横","M24 84L71 82L79 84"]]},
        {g:"话", sub:"huà · 童话", strokes:[["点","M30 15L40 25"],["横折提","M12 44L19 44L28 40L32 41L30 70L42 61"],["撇","M73 22L66 22L47 33"],["横","M41 47L77 41L86 42"],["竖","M57 30L62 33L58 59"],["竖","M46 60L49 64L52 80"],["横折","M51 61L72 59L75 62L70 71"],["横","M54 77L69 74L76 75"]]},
        {g:"堡", sub:"bǎo · 城堡", strokes:[["撇","M34 15L37 19L34 24L15 45"],["竖","M32 31L32 58"],["竖","M44 17L47 20L50 31"],["横折","M48 17L66 15L69 18L64 25"],["横","M51 30L69 27"],["横","M39 39L72 35L79 36"],["竖","M55 30L57 32L58 57"],["撇","M55 40L46 49L37 55"],["捺","M60 39L73 51L86 52"],["横","M34 68L67 66"],["竖","M46 57L50 60L48 78"],["横","M20 82L75 79L83 81"]]},
        {g:"魔", sub:"mó · 魔王", strokes:[["点","M46 9L55 14"],["横","M32 21L72 16"],["撇","M26 19L30 22L25 55L17 73L10 82"],["横","M35 31L50 29"],["竖","M42 24L44 26L43 43"],["撇","M42 32L34 42"],["点","M46 34L50 37"],["横","M54 28L70 26"],["竖","M60 21L62 23L61 42"],["撇","M59 30L52 39"],["捺","M63 29L73 40L79 41"],["撇","M51 43L44 48"],["竖","M34 50L37 53L40 65"],["横折","M38 50L65 47L67 50L62 63"],["横","M44 57L58 55"],["横","M41 64L60 61"],["撇","M47 51L50 53L45 70L39 79L29 85"],["竖弯钩","M52 63L55 67L55 80L60 84L75 84L84 82L84 71"],["撇折","M66 64L68 67L63 76L73 74"],["点","M72 70L76 77"]]},
        {g:"主", sub:"zhǔ · 公主", strokes:[["点","M44 13L55 22"],["横","M30 37L40 37L71 32"],["横","M32 57L66 53"],["竖","M47 38L51 41L50 71L48 73"],["横","M16 78L22 79L79 73L88 76"]]},
        {g:"屁", sub:"pì · 屁股", strokes:[["横折","M38 22L61 17L64 20L59 28"],["横","M35 36L55 32L65 32"],["撇","M31 18L34 22L29 53L20 71L11 82"],["横","M41 57L50 55"],["竖提","M36 46L39 50L38 72L51 66"],["撇","M79 47L73 47L59 57"],["竖弯钩","M55 39L58 44L57 63L60 74L69 77L83 76L85 62"]]},
        {g:"股", sub:"gu · 屁股", strokes:[["撇","M21 22L25 26L23 54L19 68L12 80"],["横折钩","M27 23L36 21L39 24L39 73L38 76L28 72"],["横","M27 40L34 39"],["横","M26 53L34 51"],["撇","M50 21L53 25L52 36L49 43L44 47"],["横折折","M55 21L67 20L66 34L67 39L82 40"],["横撇","M49 51L68 49L60 69L52 74L44 77"],["捺","M48 55L73 78L89 80"]]},
        {g:"摇", sub:"yáo · 摇篮", strokes:[["横","M17 40L39 37"],["竖钩","M29 15L33 19L32 74L30 79L20 74"],["提","M11 65L15 65L37 48"],["撇","M69 18L63 18L46 26"],["点","M44 31L52 38"],["点","M55 28L60 34"],["撇","M75 24L76 27L64 38"],["撇","M48 42L49 45L47 51L41 58"],["横","M51 49L74 45"],["横","M39 63L75 58L84 59"],["竖","M58 50L61 55L59 76"],["竖弯","M46 67L47 71L47 80L74 75"],["竖","M74 64L77 67L77 82"]]},
        {g:"篮", sub:"lán · 摇篮", strokes:[["撇","M32 15L35 18L32 25L24 34"],["横","M35 24L51 21"],["点","M37 28L43 32"],["撇","M57 13L59 18L51 30"],["横","M60 22L77 19"],["点","M63 26L71 32"],["竖","M29 40L32 42L32 59"],["竖","M41 37L43 40L43 60"],["撇","M56 33L59 37L49 56"],["横","M59 45L76 43"],["点","M60 51L68 58"],["竖","M29 65L35 80"],["横折","M33 66L65 63L68 66L63 78"],["竖","M43 68L45 79"],["竖","M53 66L56 68L52 79"],["横","M19 82L74 80L83 82"]]},
        {g:"伙", sub:"huǒ · 伙伴", strokes:[["撇","M34 16L37 20L35 26L23 46L12 58"],["竖","M28 43L30 48L28 82"],["点","M41 39L47 50"],["撇","M75 30L78 34L65 45"],["撇","M55 16L59 20L55 60L48 71L36 80"],["捺","M59 51L63 59L75 74L90 80"]]},
        {g:"伴", sub:"bàn · 伙伴", strokes:[["撇","M32 17L35 21L34 24L22 43L11 53"],["竖","M29 38L29 79"],["点","M44 30L51 37"],["撇","M74 23L77 27L68 35"],["横","M45 46L75 43"],["横","M37 60L80 55L87 57"],["竖","M55 14L60 18L59 87"]]},
        {g:"圈", sub:"juàn · 羊圈", strokes:[["竖","M22 18L26 23L26 29L24 83"],["横折","M27 19L30 21L69 16L74 18L75 85"],["点","M37 27L41 31"],["撇","M60 22L61 24L55 29"],["横","M38 36L60 34"],["横","M31 45L62 42L68 43"],["撇","M46 22L49 24L44 43L39 51L28 60"],["捺","M54 45L65 54L72 55"],["横折钩","M44 55L51 52L55 53L51 63L47 61"],["竖弯钩","M41 53L41 66L44 70L59 69L61 61"],["横","M26 81L69 77"]]},
        {g:"窟", sub:"kū · 窟窿", strokes:[["点","M46 10L56 17"],["点","M29 22L29 26L25 36"],["横钩","M31 24L71 20L75 23L69 29"],["撇","M38 28L39 32L29 39"],["点","M56 26L66 33"],["横折","M39 41L59 36L63 38L59 44"],["横","M37 51L65 47"],["撇","M33 39L36 42L30 65L21 76L12 81"],["竖弯","M38 56L40 60L40 66L63 63"],["竖","M65 51L68 54L65 66"],["竖","M50 52L53 55L51 79"],["竖弯","M35 72L37 76L36 84L61 80L69 81"],["竖","M68 69L71 72L71 87"]]},
        {g:"窿", sub:"long · 窟窿", strokes:[["点","M45 10L53 16"],["点","M28 19L29 24L24 35"],["横钩","M32 23L69 19L73 22L67 29"],["撇","M39 26L40 30L31 37"],["点","M55 26L64 32"],["横折折折钩","M27 43L36 43L31 52L36 60L36 63L29 61"],["竖","M22 42L25 46L25 53L23 84"],["撇","M54 34L41 46"],["横撇","M52 38L65 38L56 48L41 58"],["捺","M49 42L72 55L88 55"],["横","M49 57L64 56"],["撇","M44 60L44 65L38 72"],["横","M46 67L68 64"],["横","M46 74L66 72"],["竖","M54 59L56 63L55 80"],["横","M36 83L70 81L79 83"]]},
        {g:"后", sub:"hòu · 后悔", strokes:[["撇","M67 19L60 18L37 29"],["撇","M29 26L33 31L29 57L22 70L12 78"],["横","M35 44L38 45L74 38L81 40"],["竖","M35 58L38 62L42 82"],["横折","M40 58L68 56L71 59L68 69L65 72"],["横","M44 79L65 75L72 76"]]},
        {g:"悔", sub:"huǐ · 后悔", strokes:[["点","M19 37L16 54"],["点","M32 31L41 37"],["竖","M26 13L31 18L28 82"],["撇","M54 11L57 16L45 33"],["横","M53 27L79 23"],["竖弯","M49 35L52 38L52 42L43 67L66 66L83 69"],["横折钩","M54 39L68 35L73 38L68 78L64 82L56 77"],["点","M59 41L63 46"],["横","M35 53L80 49L88 50"],["点","M57 56L61 61"]]},
        {g:"补", sub:"bǔ · 补牢", strokes:[["点","M34 15L45 22"],["横撇","M17 38L22 39L37 33L41 34L29 52L15 65"],["竖","M33 51L35 56L34 81"],["撇","M47 43L48 45L44 50"],["点","M40 49L47 57"],["竖","M57 15L62 21L61 85"],["点","M64 41L79 49L83 54"]]},
        {g:"牢", sub:"láo · 补牢", strokes:[["点","M45 10L54 18"],["点","M28 24L29 29L25 41"],["横钩","M32 27L71 23L75 27L68 34"],["撇","M36 37L39 40L38 44L30 54"],["横","M39 46L67 43"],["横","M24 62L74 57L81 59"],["竖","M49 30L53 35L52 88"]]},
        {g:"禾", sub:"hé · 禾苗", strokes:[["撇","M63 17L57 15L32 24"],["横","M23 41L28 42L68 35L75 36"],["竖","M46 23L51 27L49 85"],["撇","M47 41L35 60L17 73"],["捺","M52 43L73 66L90 70"]]},
        {g:"夫", sub:"fū · 农夫", strokes:[["横","M34 33L68 29"],["横","M22 51L69 45L77 47"],["撇","M44 12L49 17L46 48L43 63L33 75L16 83"],["捺","M48 50L55 62L70 79L89 84"]]},
        {g:"焦", sub:"jiāo · 焦急", strokes:[["撇","M38 15L41 19L38 25L18 50"],["竖","M34 35L35 68"],["点","M54 11L63 19"],["横","M43 30L71 27"],["横","M44 42L69 39"],["横","M43 52L70 48"],["竖","M53 32L56 35L54 58"],["横","M38 62L70 59L77 60"],["点","M30 69L24 83"],["点","M42 71L47 80"],["点","M56 70L62 79"],["点","M70 68L79 77L81 82"]]},
        {g:"急", sub:"jí · 焦急", strokes:[["撇","M46 11L48 15L46 18L29 35"],["横钩","M45 24L60 22L48 36"],["横折","M32 40L63 35L66 38L61 52L59 54"],["横","M32 50L56 48"],["横","M31 59L65 57"],["点","M26 66L20 81"],["卧钩","M34 66L42 79L56 84L67 84L72 82L65 70"],["点","M47 64L54 71"],["点","M68 61L78 65L83 71"]]},
        {g:"死", sub:"sǐ · 枯死", strokes:[["横","M27 24L71 21"],["撇","M32 32L34 35L31 43L18 55"],["横撇","M31 46L40 44L43 46L31 67L16 79"],["点","M23 54L30 60"],["撇","M69 35L71 39L55 52"],["竖弯钩","M51 29L55 34L53 58L54 69L56 74L69 76L82 75L84 74L85 61"]]},
        {g:"气", sub:"qi · 力气", strokes:[["撇","M36 12L39 16L36 22L21 38"],["横","M36 26L66 21"],["横","M33 36L58 32"],["横斜钩","M22 49L28 50L60 43L59 57L61 69L65 77L74 82L83 81L84 65"]]},
        {g:"河", sub:"hé · 河水", strokes:[["点","M25 15L35 22"],["点","M18 33L26 39"],["提","M23 76L22 69L32 49"],["横","M35 29L80 23L87 24"],["竖","M38 40L41 43L44 57"],["横折","M43 40L53 39L56 40L54 48L52 50"],["横","M45 54L58 52"],["竖钩","M66 27L70 30L69 76L67 79L58 74"]]},
        {g:"试", sub:"shì · 试一试", strokes:[["点","M30 17L39 25"],["横折提","M12 44L28 40L32 41L30 70L41 61"],["横","M44 42L74 36"],["横","M43 54L60 52"],["竖","M50 56L52 59L50 66"],["提","M39 71L43 72L61 63"],["斜钩","M56 15L61 18L65 50L72 68L79 76L84 78L87 66"],["点","M70 20L79 28"]]},
        {g:"乌", sub:"wū · 乌云", strokes:[["撇","M47 11L50 14L40 25"],["横折钩","M40 29L53 25L63 25L64 28L60 41L51 38"],["竖折折钩","M34 24L37 27L37 55L71 50L76 54L69 81L66 82L56 77"],["横","M17 68L22 69L59 63L64 65"]]},
        {g:"闪", sub:"shǎn · 闪电", strokes:[["点","M34 18L41 25"],["竖","M24 23L28 27L25 79"],["横折钩","M51 19L71 17L76 20L76 76L74 80L63 76"],["撇","M49 34L51 36L47 49L34 63"],["点","M50 49L62 57L65 62"]]},
        {g:"电", sub:"diàn · 闪电", strokes:[["竖","M24 35L29 40L34 67"],["横折","M30 36L60 32L66 33L69 36L63 64"],["横","M36 49L57 47"],["横","M35 64L59 59"],["竖弯钩","M42 16L47 21L46 64L50 78L59 82L78 80L82 78L83 63"]]},
        {g:"蜘", sub:"zhī · 蜘蛛", strokes:[["竖","M13 41L16 45L18 57"],["横折","M17 41L33 39L35 40L32 49"],["横","M20 55L36 51"],["竖","M22 22L26 27L24 65"],["横","M11 71L16 72L32 64"],["点","M31 59L36 68"],["撇","M47 19L50 21L49 28L40 44"],["横","M44 41L63 37"],["横","M37 56L62 51"],["撇","M48 43L51 46L51 49L47 67L42 75L32 81"],["点","M54 66L61 73L63 78"],["竖","M62 43L66 48L68 69"],["横折","M68 46L80 43L83 45L81 57L78 59"],["横","M70 64L78 62L84 62"]]},
        {g:"蛛", sub:"zhū · 蜘蛛", strokes:[["竖","M12 41L15 45L18 57"],["横折","M16 42L35 38L37 40L34 49"],["横","M19 55L38 51"],["竖","M22 20L26 25L24 65"],["横","M11 70L16 71L34 64"],["点","M33 58L38 67"],["撇","M48 26L49 31L42 43"],["横","M50 36L72 31"],["横","M42 50L74 44L81 45"],["竖","M56 12L60 17L59 87"],["撇","M58 50L47 66L34 77"],["捺","M62 49L66 57L78 71L89 74"]]},
        {g:"虹", sub:"hóng · 彩虹", strokes:[["竖","M17 43L20 46L24 59"],["横折","M21 43L44 39L47 42L42 50"],["横","M26 58L40 53L46 53"],["竖","M29 18L34 24L33 65L31 69"],["横","M15 74L20 76L44 68"],["点","M41 61L47 69"],["横","M55 43L81 40"],["竖","M63 46L67 48L63 71"],["横","M47 74L80 71L89 72"]]},
        {g:"宇", sub:"yǔ · 宇宙飞船", strokes:[["点","M44 11L54 19"],["点","M26 26L27 28L22 41"],["横钩","M29 31L70 23L76 27L70 34"],["横","M36 40L63 37"],["横","M21 56L68 52L77 53"],["竖钩","M48 42L51 44L52 50L52 78L48 83L38 78"]]},
        {g:"宙", sub:"zhòu · 宇宙飞船", strokes:[["点","M46 11L56 20"],["点","M26 27L27 29L22 44"],["横钩","M29 32L73 25L78 29L72 37"],["竖","M28 52L32 57L36 82"],["横折","M34 53L47 53L65 50L70 52L70 64L65 85"],["横","M40 65L61 63"],["竖","M46 36L51 40L48 76"],["横","M37 80L63 77"]]},
        {g:"飞", sub:"fēi · 宇宙飞船", strokes:[["横斜钩","M17 34L23 35L57 26L55 49L60 69L69 78L79 81L84 79L84 68"],["撇","M70 32L72 36L60 47"],["点","M58 50L71 57L75 63"]]},
        {g:"觉", sub:"jiào · 睡觉", strokes:[["点","M30 20L39 27"],["点","M42 14L48 21"],["撇","M61 13L63 17L52 29"],["点","M25 31L25 35L21 46"],["横钩","M28 34L67 28L74 32L67 39"],["竖","M35 40L37 44L37 65"],["横折","M39 41L55 39L57 41L57 64"],["撇","M44 47L48 50L43 72L35 80L24 84"],["竖弯钩","M51 65L54 69L54 80L60 83L72 83L80 81L81 68"]]},
        {g:"喝", sub:"hē · 喝水", strokes:[["竖","M15 32L17 36L21 56"],["横折","M20 35L31 31L33 32L32 43L30 45"],["横","M22 50L34 47"],["竖","M44 18L47 21L51 38"],["横折","M48 18L70 16L71 19L70 27L68 34L65 35"],["横","M51 27L64 26"],["横","M52 36L64 34"],["撇","M49 39L51 42L42 51"],["横折钩","M48 48L73 45L79 48L77 68L74 79L70 82L62 77"],["撇","M56 49L58 51L57 54L47 65"],["点","M58 57L67 63"],["竖弯","M39 54L42 57L40 72L63 70L69 72"]]},
        {g:"走", sub:"zǒu · 走路", strokes:[["横","M33 31L65 27"],["竖","M47 13L51 16L49 42"],["横","M20 48L71 40L79 42"],["竖","M48 46L51 48L50 66L52 69"],["横","M53 59L69 56"],["撇","M34 54L36 57L32 66L25 76L16 84"],["捺","M38 61L50 72L65 81L71 83L87 82"]]},
        {g:"朵", sub:"duo · 耳朵", strokes:[["撇","M37 17L40 21L38 32L35 39L29 44"],["横折弯","M42 18L58 16L56 33L60 38L79 38"],["横","M19 54L72 50L81 51"],["竖","M46 42L49 45L50 88"],["撇","M47 54L36 67L18 79"],["捺","M52 54L73 75L88 77"]]},
        {g:"耷", sub:"dā · 耷拉", strokes:[["横","M26 26L33 27L70 22"],["撇","M47 12L48 15L38 34L26 44L16 50"],["捺","M53 27L73 41L87 43"],["横","M32 44L62 41"],["竖","M36 47L38 51L37 68"],["竖","M53 44L57 48L56 90"],["横","M40 54L51 53"],["横","M40 62L52 60"],["横","M20 71L70 68L78 70"]]},
        {g:"拉", sub:"la · 耷拉", strokes:[["横","M18 39L44 36"],["竖钩","M30 14L34 18L33 73L31 78L22 72"],["提","M11 63L16 64L41 47"],["点","M57 18L67 26"],["横","M49 38L78 36"],["点","M50 50L55 59"],["撇","M68 44L72 48L63 67"],["横","M41 70L78 68L87 70"]]},
        {g:"扇", sub:"shàn · 扇子", strokes:[["点","M45 11L54 17"],["横折","M37 26L62 22L66 25L62 31"],["横","M36 39L59 34L67 35"],["撇","M32 25L35 29L29 58L23 70L12 82"],["横折钩","M37 50L45 48L49 50L48 80L47 82L38 79"],["点","M34 56L40 61"],["提","M28 73L32 73L44 65"],["横折钩","M57 46L70 44L73 47L73 82L72 84L63 80"],["点","M57 55L64 60"],["提","M53 73L58 72L68 63"]]},
        {g:"开", sub:"kāi · 开店", strokes:[["横","M33 25L68 21"],["横","M14 51L20 52L78 45L86 48"],["撇","M35 33L39 36L37 61L30 73L22 80"],["竖","M55 25L60 29L60 86"]]},
        {g:"店", sub:"diàn · 开店", strokes:[["点","M47 11L58 17"],["横","M36 27L44 28L73 23"],["撇","M29 24L33 29L28 56L21 73L13 83"],["竖","M51 32L55 36L53 61"],["横","M58 46L74 43"],["竖","M36 63L40 68L43 86"],["横折","M41 63L70 60L73 63L70 73L67 75"],["横","M45 79L74 79"]]},
        {g:"罩", sub:"zhào · 口罩", strokes:[["竖","M26 16L30 19L34 29"],["横折","M30 15L68 12L72 16L67 24L64 23"],["竖","M41 17L45 24"],["竖","M54 15L56 16L54 22"],["横","M35 27L64 25"],["竖","M46 28L49 31L47 39"],["横","M51 33L64 32"],["竖","M30 42L34 46L38 59"],["横折","M35 42L64 40L67 43L62 58"],["横","M38 49L56 49"],["横","M40 59L59 55"],["横","M14 69L19 71L79 65L87 68"],["竖","M51 58L49 62L49 89"]]},
        {g:"围", sub:"wéi · 围巾", strokes:[["竖","M24 20L27 29L25 81"],["横折","M29 21L70 18L74 20L76 83"],["横","M37 34L63 31"],["横","M38 43L62 40"],["横折钩","M32 52L65 48L67 51L63 62L56 60"],["竖","M47 24L50 27L50 72"],["横","M28 79L71 75"]]},
        {g:"巾", sub:"jīn · 围巾", strokes:[["竖","M27 35L30 41L29 64"],["横折钩","M32 36L68 33L70 36L70 56L68 60L59 57"],["竖","M45 14L51 18L49 87"]]},
        {g:"袜", sub:"wà · 袜子", strokes:[["点","M29 14L39 21"],["横撇","M13 38L18 39L35 34L24 52L9 67"],["竖","M28 51L29 82"],["撇","M41 42L42 44L38 49"],["点","M35 49L42 56"],["横","M45 34L79 30"],["横","M46 49L69 45L77 46"],["竖","M56 14L61 19L59 85"],["撇","M62 49L47 66L37 74"],["捺","M62 50L77 70L90 74"]]},
        {g:"泥", sub:"ní · 泥塘", strokes:[["点","M24 19L33 26"],["点","M18 36L26 43"],["提","M22 76L21 69L34 47"],["横折","M50 23L67 19L70 22L65 30"],["横","M48 35L70 33"],["撇","M43 20L46 24L43 52L38 66L27 83"],["撇","M71 44L73 48L56 61"],["竖弯钩","M52 46L55 50L55 74L59 77L71 79L84 76L84 63"]]},
        {g:"吆", sub:"yāo · 吆喝", strokes:[["竖","M14 35L17 38L20 57"],["横折","M19 35L31 33L34 34L32 46L30 48"],["横","M22 53L35 51"],["撇折","M57 17L60 21L44 49L61 48"],["撇折","M70 33L72 37L47 73L74 68"],["点","M70 57L79 70L80 77"]]},
        {g:"羿", sub:"yì · 羿", strokes:[["横折","M26 20L40 18L43 19L42 44"],["点","M26 26L33 31"],["提","M22 42L26 42L37 35"],["横折","M51 17L66 15L70 18L66 41"],["点","M52 24L58 28"],["提","M50 38L53 38L63 32"],["横","M17 58L76 52L85 54"],["撇","M37 47L41 50L38 67L32 75L22 83"],["竖","M57 44L60 48L61 88"]]},
        {g:"弓", sub:"gōng · 弓箭", strokes:[["横折","M37 20L62 16L65 19L62 27L60 28"],["横","M39 37L57 32L65 32"],["竖折折钩","M33 32L36 37L32 51L62 46L69 50L60 78L57 81L46 74"]]},
        {g:"箭", sub:"jiàn · 弓箭", strokes:[["撇","M32 14L35 17L32 22L24 32"],["横","M35 22L50 20"],["点","M37 26L42 30"],["撇","M55 11L58 13L56 18L49 29"],["横","M58 21L74 18"],["点","M61 25L66 28"],["点","M36 34L42 38"],["撇","M55 30L57 33L51 40"],["横","M15 45L76 40L84 41"],["竖","M30 51L32 59L29 82"],["横折钩","M34 52L43 50L46 53L46 80L44 82L37 79"],["横","M34 63L40 61"],["横","M33 71L41 69"],["竖","M54 53L56 55L56 73"],["竖钩","M63 47L67 51L67 80L66 83L57 78"]]},
        {g:"神", sub:"shén · 神箭手", strokes:[["点","M29 15L39 22"],["横撇","M14 39L18 40L36 36L26 53L10 69"],["竖","M30 51L31 81"],["点","M36 49L44 56"],["竖","M44 36L48 40L53 60"],["横折","M48 36L78 34L80 37L76 57"],["横","M54 47L72 45"],["横","M54 57L72 53"],["竖","M59 15L64 19L63 86"]]},
        {g:"地", sub:"dì · 大地", strokes:[["横","M16 48L38 43"],["竖","M25 22L29 27L29 62L27 65"],["提","M14 71L19 72L39 61"],["横折钩","M35 54L40 53L73 37L75 38L71 58L69 60L62 57"],["竖","M55 14L59 17L59 21L56 63"],["竖弯钩","M43 34L45 37L46 65L48 70L53 74L66 77L82 74L86 70L86 55"]]},
      ]},
      {name:"三年级生字", grade:3, glyphs:[
        {g:"学", sub:"xué · 小学", strokes:[["点","M31 21L39 29"],["点","M44 16L51 24"],["撇","M65 14L67 17L57 28"],["点","M24 35L25 38L21 50"],["横钩","M27 37L71 32L77 36L69 43"],["横钩","M35 46L39 48L57 43L59 46L50 55"],["竖钩","M48 55L52 63L51 79L49 82L40 77"],["横","M20 62L26 63L76 58L83 60"]]},
        {g:"教", sub:"jiào · 教室", strokes:[["横","M24 28L46 24"],["竖","M34 12L38 15L35 38"],["横","M15 44L51 38"],["撇","M55 26L51 26L32 51L12 67"],["横钩","M25 51L42 48L44 50L39 57"],["竖钩","M35 58L40 64L41 78L37 83L30 79"],["提","M18 71L22 73L49 61"],["撇","M61 15L65 18L63 24L51 47"],["横","M58 41L82 37"],["撇","M66 43L70 46L66 63L59 71L47 77"],["捺","M53 52L74 76L88 79"]]},
        {g:"室", sub:"shì · 教室", strokes:[["点","M46 12L55 19"],["点","M28 26L28 30L23 43"],["横钩","M31 31L72 25L76 29L70 35"],["横","M37 40L65 37"],["撇折","M50 44L47 45L38 57L61 53"],["点","M59 46L66 56"],["横","M33 68L67 66"],["竖","M47 57L50 62L48 78"],["横","M22 82L28 84L73 79L80 82"]]},
        {g:"同", sub:"tóng · 同学", strokes:[["竖","M25 19L29 25L29 39L26 78"],["横折钩","M31 21L33 22L67 16L72 20L74 75L72 79L60 75"],["横","M38 34L60 31"],["竖","M37 45L40 48L42 62"],["横折","M42 47L56 44L58 46L54 55"],["横","M44 59L59 58"]]},
        {g:"师", sub:"shī · 老师", strokes:[["竖","M22 30L24 33L24 56"],["撇","M35 20L39 24L37 54L31 69L19 81"],["横","M48 26L80 22"],["竖","M46 41L49 44L48 63"],["横折钩","M51 41L76 40L76 60L67 58"],["竖","M58 28L62 31L61 86"]]},
        {g:"读", sub:"dú · 读书", strokes:[["点","M28 16L38 25"],["横折提","M12 43L18 43L26 40L30 41L28 70L39 62"],["横","M48 26L73 23"],["竖","M57 14L60 17L59 35"],["横钩","M42 39L74 35L78 37L72 44"],["点","M48 47L52 51"],["点","M46 54L51 58"],["横","M41 66L80 61"],["撇","M57 43L61 48L58 68L51 77L39 82"],["点","M66 70L75 76L78 82"]]},
        {g:"校", sub:"xiào · 学校", strokes:[["横","M16 39L41 34"],["竖","M29 13L33 19L30 85"],["撇","M30 39L25 53L12 70"],["点","M34 48L40 55"],["点","M56 16L65 21"],["横","M48 32L77 28"],["撇","M50 40L52 42L44 52"],["点","M66 38L78 46"],["撇","M62 47L65 51L60 66L51 74L39 77"],["捺","M49 54L72 77L88 80"]]},
        {g:"点", sub:"diǎn · 雨点", strokes:[["竖","M46 14L50 18L49 40"],["横","M53 30L69 27"],["竖","M34 41L37 45L40 60"],["横折","M39 42L63 40L66 43L62 52"],["横","M42 58L60 55L67 56"],["点","M30 65L22 81"],["点","M40 67L44 77"],["点","M54 65L60 76"],["点","M67 63L78 73L81 80"]]},
        {g:"跳", sub:"tiào · 跳舞", strokes:[["竖","M20 26L22 29L26 42"],["横折","M25 28L34 25L38 26L36 35L34 37"],["横","M27 41L39 39"],["竖","M29 42L31 45L30 66"],["横","M34 51L41 50"],["竖","M17 51L21 55L21 69"],["提","M13 73L18 74L40 64"],["撇","M50 23L54 27L52 60L47 71L35 78"],["点","M42 38L49 44"],["提","M39 58L43 58L51 51"],["竖弯钩","M62 16L66 20L64 50L66 73L73 77L84 75L86 74L86 63"],["撇","M75 31L77 34L69 43"],["点","M69 49L80 58"]]},
        {g:"舞", sub:"wǔ · 跳舞", strokes:[["撇","M39 11L40 15L29 27"],["横","M40 20L67 17"],["横","M28 35L77 32"],["竖","M33 28L36 31L39 43"],["竖","M43 25L45 27L45 43"],["竖","M53 23L56 25L54 42"],["竖","M65 21L67 25L62 41"],["横","M16 47L77 42L86 44"],["撇","M33 48L34 50L33 52L21 64"],["横撇","M33 55L41 54L44 56L38 66L26 79L18 83"],["点","M28 61L33 66"],["横","M53 55L76 53"],["撇折","M50 59L52 62L49 70L75 67L82 68"],["竖","M60 47L64 50L63 88"]]},
        {g:"清", sub:"qīng · 清香", strokes:[["点","M23 18L33 27"],["点","M16 37L25 44"],["提","M22 80L21 73L33 50"],["横","M44 23L72 20"],["横","M45 33L70 30"],["竖","M54 10L58 14L56 39"],["横","M35 44L81 38L87 39"],["竖","M45 49L48 55L44 83"],["横折钩","M50 51L66 48L69 50L69 82L67 85L59 82"],["横","M49 61L61 60"],["横","M49 70L61 69"]]},
        {g:"香", sub:"xiāng · 清香", strokes:[["撇","M62 16L56 15L32 24"],["横","M23 36L68 30L75 32"],["竖","M46 22L50 24L49 51"],["撇","M47 35L33 49L15 58"],["捺","M52 35L71 49L87 51"],["竖","M35 55L38 60L37 84"],["横折","M40 56L58 53L62 56L62 80L61 82L56 80"],["横","M41 69L55 66"],["横","M40 81L53 78L58 79"]]},
        {g:"问", sub:"wèn · 问题", strokes:[["点","M33 16L41 23"],["竖","M23 25L27 30L27 34L24 79"],["横折钩","M50 20L73 18L78 21L78 76L76 79L64 75"],["竖","M37 42L40 45L43 62"],["横折","M42 42L60 40L63 43L58 53"],["横","M45 58L63 56"]]},
        {g:"题", sub:"tí · 问题", strokes:[["竖","M25 19L28 23L30 38"],["横折","M29 19L42 17L46 19L44 37"],["横","M31 29L39 27"],["横","M31 37L40 35"],["横","M16 46L50 42"],["竖","M34 46L36 48L37 66"],["横","M38 56L48 55"],["撇","M24 52L26 54L23 62L11 75"],["捺","M27 60L40 70L60 79L83 78"],["横","M55 20L80 17"],["撇","M61 22L63 25L59 32"],["竖","M54 31L57 36L56 55"],["横折","M58 32L72 30L76 32L75 56"],["撇","M62 37L66 40L64 56L59 64L51 68"],["点","M69 59L80 71"]]},
        {g:"认", sub:"rèn · 认真", strokes:[["点","M28 16L38 25"],["横折提","M9 45L31 41L28 72L41 64"],["撇","M56 19L60 25L55 62L47 75L34 82"],["捺","M60 51L75 76L90 82"]]},
        {g:"真", sub:"zhēn · 认真", strokes:[["横","M30 24L39 24L72 20"],["竖","M48 11L51 15L48 33"],["竖","M36 34L38 40L37 64"],["横折","M40 34L58 32L62 34L62 61L60 62"],["横","M41 44L56 42"],["横","M41 52L56 50"],["横","M41 59L56 58"],["横","M16 68L21 69L77 64L85 66"],["撇","M44 75L41 75L34 81L24 86"],["点","M58 72L68 79L71 86"]]},
        {g:"习", sub:"xí · 学习", strokes:[["横折钩","M29 23L61 19L68 23L66 54L61 71L57 75L44 69"],["点","M33 32L42 39"],["提","M24 60L30 60L52 45"]]},
        {g:"勇", sub:"yǒng · 勇敢", strokes:[["横钩","M33 17L38 18L60 14L62 16L53 24"],["点","M45 23L53 28"],["竖","M30 31L33 35L35 52"],["横折","M35 32L68 29L70 32L65 50"],["横","M41 40L60 37"],["横","M41 47L61 44"],["竖","M48 33L50 35L50 52"],["横折钩","M25 63L30 64L67 59L69 60L68 65L61 81L58 84L51 78"],["撇","M46 53L47 57L40 71L22 86"]]},
        {g:"敢", sub:"gǎn · 勇敢", strokes:[["横钩","M24 21L39 19L41 21L37 30"],["横","M16 34L48 31"],["竖","M23 36L25 41L24 64"],["竖","M39 33L41 36L41 84"],["横","M28 46L36 44"],["横","M28 55L36 54"],["提","M13 68L17 70L49 58"],["撇","M58 13L62 16L61 22L47 50"],["横","M57 37L82 34"],["撇","M65 40L68 42L65 59L57 69L48 73"],["捺","M51 47L76 74L89 77"]]},
        {g:"落", sub:"luò · 落叶", strokes:[["横","M22 25L71 21L78 23"],["竖","M36 16L40 19L42 32"],["竖","M59 12L62 15L56 31"],["点","M25 32L33 39"],["点","M19 44L27 50"],["提","M24 82L23 75L33 56"],["撇","M48 29L50 34L35 49"],["横撇","M49 39L60 37L64 38L63 41L52 54L32 68"],["捺","M44 44L72 62L89 62"],["竖","M40 66L43 70L46 84"],["横折","M45 66L64 65L66 68L64 75L61 76"],["横","M47 82L60 79L67 80"]]},
        {g:"金", sub:"jīn · 金色", strokes:[["撇","M46 13L49 18L37 36L26 46L11 56"],["捺","M51 21L73 43L89 46"],["横","M34 46L62 43"],["横","M31 60L63 57"],["竖","M46 47L49 49L49 55L48 76L47 78"],["点","M29 66L37 74"],["撇","M63 61L65 64L54 72"],["横","M21 82L69 79L77 81"]]},
        {g:"秋", sub:"qiū · 秋天", strokes:[["撇","M45 19L40 19L20 29"],["横","M13 43L45 38"],["竖","M31 26L34 29L34 82"],["撇","M32 42L27 53L12 68"],["点","M36 48L43 56"],["点","M48 41L52 48"],["撇","M75 30L77 33L68 42"],["撇","M58 15L63 20L59 57L53 68L40 77"],["捺","M63 50L63 54L75 70L79 74L90 76"]]},
        {g:"颜", sub:"yán · 颜色", strokes:[["点","M35 12L44 18"],["横","M23 28L48 26"],["点","M28 34L31 40"],["撇","M40 31L41 35L37 42"],["横","M27 45L48 41"],["撇","M22 43L24 46L21 62L12 79"],["撇","M41 49L28 60"],["撇","M43 57L28 70"],["撇","M46 67L24 86"],["横","M52 24L75 21L82 23"],["撇","M64 26L58 36"],["竖","M52 35L54 39L54 66"],["横折","M56 37L72 34L75 37L74 67"],["撇","M60 44L64 47L61 70L57 78L46 84"],["点","M68 71L78 80L80 86"]]},
        {g:"果", sub:"guǒ · 果实", strokes:[["竖","M28 19L32 23L36 42"],["横折","M31 18L35 19L64 17L66 20L62 37L59 38"],["横","M38 30L56 27"],["横","M38 40L58 36"],["横","M19 52L70 47L78 49"],["竖","M46 19L48 21L48 86"],["撇","M46 51L31 69L17 77"],["捺","M51 51L71 71L88 76"]]},
        {g:"实", sub:"shí · 果实", strokes:[["点","M45 12L54 19"],["点","M27 27L28 31L24 42"],["横钩","M31 29L68 24L73 28L67 36"],["点","M36 39L43 43"],["点","M30 49L40 56"],["横","M21 64L73 58L81 59"],["撇","M50 34L55 39L49 68L38 79L22 85"],["点","M58 71L69 78L73 85"]]},
        {g:"丰", sub:"fēng · 丰收", strokes:[["横","M29 30L39 30L70 25"],["横","M30 45L38 45L70 40"],["横","M18 62L23 63L74 57L84 59"],["竖","M45 11L51 15L50 88"]]},
        {g:"收", sub:"shōu · 丰收", strokes:[["竖提","M19 34L23 37L22 60L35 53"],["竖","M33 17L38 22L36 84"],["撇","M57 14L60 17L59 22L47 44"],["横","M52 40L80 33"],["撇","M63 40L66 43L66 48L62 63L54 70L40 76"],["捺","M46 49L73 75L90 78"]]},
        {g:"凉", sub:"liáng · 清凉", strokes:[["点","M23 23L33 31"],["提","M21 74L20 66L34 45"],["点","M51 13L63 22"],["横","M38 34L76 28L82 29"],["竖","M42 43L45 46L48 58"],["横折","M47 43L67 40L69 43L64 50"],["横","M49 56L69 53"],["竖钩","M56 56L58 60L58 78L56 81L48 77"],["撇","M42 63L37 76"],["点","M68 61L78 69L81 75"]]},
        {g:"声", sub:"shēng · 声音", strokes:[["横","M26 25L73 22"],["竖","M48 12L51 16L49 32"],["横","M34 35L66 33"],["横折","M35 44L64 41L68 44L63 52"],["竖","M48 45L49 48L47 54"],["横","M33 59L62 55L69 55"],["撇","M29 43L32 48L28 70L22 80L13 87"]]},
        {g:"音", sub:"yīn · 声音", strokes:[["点","M45 11L54 18"],["横","M33 27L68 24"],["点","M37 34L42 41"],["撇","M57 28L59 30L53 43"],["横","M16 48L76 42L85 44"],["竖","M35 55L38 61L37 84"],["横折","M40 55L57 53L61 56L60 88"],["横","M40 69L54 67"],["横","M39 83L56 80"]]},
        {g:"雁", sub:"yàn · 大雁", strokes:[["横","M34 20L42 20L74 15"],["撇","M27 17L31 22L27 48L20 65L11 78"],["撇","M42 27L44 30L43 34L31 50"],["竖","M37 46L39 54L38 78"],["撇","M54 24L57 27L56 29L44 49"],["竖","M51 44L52 49L51 83"],["点","M64 26L71 32"],["横","M57 41L81 37"],["横","M59 51L78 49"],["横","M59 60L78 58"],["竖","M66 43L69 47L67 68"],["横","M55 71L80 68L87 69"]]},
        {g:"蟋", sub:"xī · 蟋蟀", strokes:[["竖","M13 37L16 40L19 53"],["横折","M15 37L36 34L38 36L34 45"],["横","M21 50L39 47"],["竖","M23 20L27 25L25 60"],["横","M13 65L18 66L35 57"],["点","M34 53L39 62"],["撇","M72 18L67 17L47 24"],["点","M47 28L52 33"],["撇","M71 22L73 25L66 31"],["横","M43 40L73 36L80 37"],["竖","M56 23L60 26L60 57"],["撇","M57 41L51 49L43 55"],["捺","M61 40L74 51L88 53"],["点","M43 64L39 77"],["卧钩","M48 66L54 75L68 79L76 77L71 67"],["点","M56 61L62 69"],["点","M72 59L83 67"]]},
        {g:"蟀", sub:"shuài · 蟋蟀", strokes:[["竖","M13 35L16 38L19 50"],["横折","M18 37L35 32L37 34L34 42"],["横","M20 47L38 44"],["竖","M23 17L27 23L25 58"],["横","M13 64L18 64L35 57"],["点","M34 51L38 59"],["点","M56 10L65 16"],["横","M49 22L73 20"],["撇折","M56 24L58 27L53 37L61 36"],["撇折","M65 29L66 31L55 46L66 45"],["点","M66 41L70 47"],["点","M42 29L48 34"],["提","M43 52L43 48L50 40"],["撇","M77 25L78 27L72 33"],["点","M72 39L81 46"],["横","M38 63L79 59L86 60"],["竖","M58 51L61 55L61 87"]]},
        {g:"柴", sub:"chái · 火柴", strokes:[["竖","M35 15L39 19L38 40"],["横","M42 29L50 27"],["竖","M24 28L28 31L29 43"],["提","M22 46L26 48L50 38"],["撇","M69 18L71 21L57 30"],["竖弯钩","M52 11L56 15L54 31L57 40L66 42L76 41L78 32"],["横","M18 59L23 60L74 53L81 55"],["竖","M47 47L49 50L49 89"],["撇","M47 59L33 72L17 80"],["捺","M52 58L74 75L91 77"]]},
        {g:"孩", sub:"hái · 女孩", strokes:[["横钩","M19 27L23 28L37 22L41 23L41 27L34 36"],["竖钩","M29 37L35 45L37 69L32 78L24 74"],["提","M12 59L18 60L44 43"],["点","M59 14L68 22"],["横","M45 33L81 29"],["撇折","M57 34L60 37L50 51L63 50"],["撇","M69 39L70 44L61 57L42 73"],["撇","M78 57L75 57L65 69L52 78"],["点","M68 70L79 76L82 82"]]},
        {g:"奶", sub:"nǎi · 奶奶", strokes:[["撇点","M30 15L34 20L27 56L40 65L43 70"],["撇","M42 36L44 40L38 60L31 69L19 75"],["横","M12 45L16 46L41 39"],["横折折折钩","M49 32L55 33L74 27L78 30L70 47L78 47L82 50L78 69L71 79L63 74"],["撇","M57 34L59 38L55 56L48 69L41 78"]]},
        {g:"梦", sub:"mèng · 梦想", strokes:[["横","M23 29L46 26"],["竖","M34 14L37 18L36 48"],["撇","M34 30L28 40L19 50"],["点","M40 33L46 39"],["横","M50 26L75 23"],["竖","M59 11L62 15L61 48"],["撇","M63 28L45 45"],["捺","M64 28L76 43L85 45"],["撇","M42 48L44 51L40 55L24 68"],["横撇","M44 55L59 53L63 55L50 76L39 85L29 88"],["点","M37 61L45 69"]]},
        {g:"想", sub:"xiǎng · 梦想", strokes:[["横","M19 32L47 28"],["竖","M34 11L37 15L35 60"],["撇","M35 33L29 44L17 56"],["点","M38 38L45 44"],["竖","M50 22L53 25L53 56"],["横折","M55 23L68 21L72 24L71 56"],["横","M56 35L66 32"],["横","M55 44L66 42"],["横","M55 54L68 51"],["点","M27 64L21 81"],["卧钩","M35 66L42 78L58 84L70 82L66 68"],["点","M47 62L55 69"],["点","M70 61L79 65L82 70"]]},
        {g:"种", sub:"zhǒng · 种子", strokes:[["撇","M45 21L39 20L18 32"],["横","M15 45L42 40"],["竖","M30 29L33 31L32 81"],["撇","M30 45L23 59L13 71"],["点","M35 51L42 57"],["竖","M45 38L48 42L51 58"],["横折","M50 39L78 35L80 38L78 48L76 48"],["横","M53 56L74 52L80 52"],["竖","M59 15L64 19L63 86"]]},
        {g:"椅", sub:"yǐ · 椅子", strokes:[["横","M15 38L40 33"],["竖","M27 13L32 18L29 82"],["撇","M29 38L25 50L11 68"],["点","M33 43L38 49"],["横","M46 24L74 21"],["撇","M56 12L59 15L57 28L54 34L46 41"],["点","M60 29L68 33L71 37"],["横","M42 45L82 41L88 42"],["竖","M42 53L45 56L47 68"],["横折","M46 54L57 53L59 54L55 62"],["横","M48 66L59 64"],["竖钩","M67 45L70 48L70 81L68 85L59 80"]]},
        {g:"板", sub:"bǎn · 木地板", strokes:[["横","M15 43L44 38"],["竖","M28 13L33 18L30 85"],["撇","M30 44L23 61L12 75"],["点","M34 49L41 55"],["撇","M75 22L69 21L55 31"],["撇","M47 28L51 32L48 55L44 68L37 79"],["横撇","M53 47L70 44L71 45L70 51L63 68L54 75L46 78"],["捺","M52 53L71 75L86 79"]]},
        {g:"愿", sub:"yuàn · 愿望", strokes:[["横","M36 18L69 15"],["撇","M30 16L33 21L28 47L21 63L13 73"],["撇","M53 21L50 22L46 28"],["竖","M39 29L42 32L44 46"],["横折","M44 30L65 27L67 29L63 45"],["横","M45 38L59 35"],["横","M46 44L60 41"],["竖钩","M52 44L54 47L53 56L46 54"],["撇","M40 49L37 59"],["点","M62 49L70 56"],["点","M31 67L26 80"],["卧钩","M39 66L45 77L60 81L71 80L66 68"],["点","M49 65L57 70"],["点","M68 62L79 66L82 70"]]},
        {g:"望", sub:"wàng · 愿望", strokes:[["点","M35 13L44 19"],["横","M18 33L49 29"],["竖提","M31 34L34 38L33 48L48 40"],["撇","M54 22L57 24L57 35L51 52"],["横折钩","M59 22L71 19L74 21L74 49L72 51L65 48"],["横","M59 33L69 31"],["横","M57 41L68 40"],["横","M36 59L65 56"],["横","M33 70L66 68"],["竖","M48 60L50 62L48 78"],["横","M21 81L73 79L81 81"]]},
        {g:"酪", sub:"lào · 奶酪", strokes:[["横","M16 25L45 21"],["竖","M14 37L16 43L15 73"],["横折","M18 38L38 35L41 37L41 68L40 71L36 68"],["撇","M23 28L25 29L25 41L21 53"],["竖弯","M31 26L33 27L32 48L34 50L38 50"],["横","M21 61L34 59"],["横","M17 71L35 68"],["撇","M59 13L61 16L59 22L46 41"],["横撇","M57 29L70 28L71 29L71 31L60 47L44 61"],["捺","M53 36L75 54L90 56"],["竖","M49 64L51 67L54 83"],["横折","M53 64L72 63L74 65L69 74"],["横","M55 80L67 77L74 78"]]},
        {g:"蚂", sub:"mǎ · 蚂蚁", strokes:[["竖","M14 38L18 41L21 53"],["横折","M19 38L39 35L42 37L37 46"],["横","M22 52L42 48"],["竖","M25 18L30 22L28 62"],["横","M13 67L17 68L39 60"],["点","M37 54L42 63"],["横折","M48 23L66 20L72 22L67 48"],["竖折折钩","M50 29L53 32L53 53L76 49L80 52L75 78L73 80L63 75"],["横","M37 68L41 68L65 63L71 64"]]},
        {g:"蚁", sub:"yǐ · 蚂蚁", strokes:[["竖","M15 37L18 40L21 53"],["横折","M20 37L39 34L41 36L38 44"],["横","M23 51L42 47"],["竖","M26 18L30 22L30 59L28 63"],["横","M12 68L17 70L40 62"],["点","M38 55L44 66"],["点","M51 26L60 35"],["撇","M68 28L71 31L71 38L64 57L56 66L39 74"],["捺","M47 41L50 42L74 72L90 75"]]},
        {g:"队", sub:"duì · 队长", strokes:[["横折折折钩","M27 25L39 22L41 24L36 35L42 49L31 48"],["竖","M21 23L24 26L25 37L23 80"],["撇","M54 19L60 25L54 58L44 73L31 80"],["捺","M59 52L59 55L73 74L77 77L89 80"]]},
        {g:"长", sub:"zhǎng · 队长", strokes:[["撇","M60 19L62 24L45 41"],["横","M18 52L24 53L74 46L82 48"],["竖提","M35 19L39 22L39 78L53 67"],["捺","M45 52L68 72L88 76"]]},
        {g:"平", sub:"píng · 公平", strokes:[["横","M35 18L66 14"],["点","M29 28L37 38"],["撇","M65 23L68 26L57 38"],["横","M17 51L77 45L86 46"],["竖","M46 21L49 22L50 25L49 87"]]},
        {g:"纪", sub:"jì · 纪律", strokes:[["撇折","M32 14L34 19L22 42L35 41"],["撇折","M41 29L43 32L28 56L42 52"],["提","M19 73L24 73L45 62"],["横折","M51 30L70 27L72 29L69 40L66 41"],["横","M54 48L72 44"],["竖弯钩","M49 45L51 49L51 69L57 75L69 76L80 73L84 70L84 58"]]},
        {g:"律", sub:"lǜ · 纪律", strokes:[["撇","M33 16L35 20L32 25L18 37"],["撇","M32 31L35 35L34 38L25 51L12 63"],["竖","M29 49L31 54L30 80"],["横折","M44 26L71 22L73 24L69 38L66 40"],["横","M41 36L78 31L86 32"],["横","M43 46L71 43"],["横","M44 56L72 53"],["横","M38 67L78 62L85 63"],["竖","M53 12L58 15L57 87"]]},
        {g:"屋", sub:"wū · 老屋", strokes:[["横折","M40 18L63 16L66 18L61 26"],["横","M38 31L67 29"],["撇","M33 16L37 21L30 52L21 71L11 82"],["横","M39 41L71 37"],["撇折","M54 45L51 45L42 57L66 54"],["点","M62 48L71 55L73 59"],["横","M39 69L71 66"],["竖","M51 58L54 60L53 77"],["横","M27 81L76 78L83 80"]]},
        {g:"猫", sub:"māo · 小猫", strokes:[["撇","M35 16L37 20L33 28L24 39L17 44"],["弯钩","M20 23L32 35L36 54L33 77L31 79L22 74"],["撇","M32 42L28 53L12 69"],["横","M40 34L76 30L85 31"],["竖","M49 25L52 27L55 44"],["竖","M68 15L72 19L66 43"],["竖","M42 50L46 55L49 79"],["横折","M46 51L49 52L75 47L79 49L75 81"],["横","M52 63L70 62"],["竖","M59 52L61 58L60 72"],["横","M51 76L72 73"]]},
        {g:"母", sub:"mǔ · 母鸡", strokes:[["竖弯","M34 18L37 23L36 33L26 65L69 65L80 70"],["横折钩","M40 21L61 18L66 21L65 53L61 74L57 82L48 77"],["点","M44 27L52 35"],["横","M12 46L78 41L87 43"],["点","M42 50L50 57"]]},
        {g:"鸡", sub:"jī · 母鸡", strokes:[["横撇","M21 35L37 32L39 33L38 39L30 56L22 63L14 65"],["点","M22 42L38 56L41 62"],["撇","M58 11L60 14L52 26"],["横折钩","M54 29L66 25L71 27L68 43L60 41"],["点","M56 33L60 37"],["竖折折钩","M48 26L51 30L51 55L76 52L81 55L75 79L73 81L63 75"],["横","M34 69L65 65L71 67"]]},
        {g:"善", sub:"shàn · 善良", strokes:[["点","M37 16L45 22"],["撇","M59 12L60 14L52 22"],["横","M32 28L66 25"],["横","M35 37L63 35"],["横","M30 45L68 43"],["竖","M47 30L49 33L47 57"],["点","M32 50L39 56"],["撇","M66 50L63 49L57 56"],["横","M17 62L22 63L77 57L85 60"],["竖","M32 68L36 72L39 86"],["横折","M38 68L61 66L64 69L60 78"],["横","M41 83L58 80L65 81"]]},
        {g:"良", sub:"liáng · 善良", strokes:[["点","M43 11L53 17"],["横折","M38 30L56 24L61 25L63 28L59 49"],["横","M37 40L54 36"],["横","M38 51L55 46"],["竖提","M31 26L34 30L35 41L34 78L50 70"],["撇","M66 46L68 49L55 62"],["捺","M39 52L70 76L89 78"]]},
        {g:"胡", sub:"hú · 胡萝卜", strokes:[["横","M17 35L47 31"],["竖","M32 11L36 16L30 47"],["竖","M18 49L22 53L25 68"],["横折","M23 49L39 48L41 50L37 59"],["横","M26 65L37 62L42 62"],["撇","M53 21L56 24L56 29L55 58L49 73L36 86"],["横折钩","M58 21L73 19L77 22L77 77L74 79L65 74"],["横","M59 40L70 38"],["横","M57 54L70 52"]]},
        {g:"萝", sub:"luó · 胡萝卜", strokes:[["横","M19 26L74 22L83 23"],["竖","M37 16L40 18L43 30"],["竖","M58 12L61 15L56 29"],["竖","M27 35L31 38L34 51"],["横折","M32 35L69 32L71 35L66 48"],["竖","M43 36L45 46"],["竖","M55 34L57 36L54 45"],["横","M36 48L64 45"],["撇","M43 50L45 52L43 55L27 67"],["横撇","M44 56L62 54L63 56L56 68L42 82L25 88"],["点","M38 62L45 66L47 70"]]},
        {g:"卜", sub:"bo · 胡萝卜", strokes:[["竖","M42 14L47 19L45 87"],["点","M54 39L71 46L76 51"]]},
        {g:"叫", sub:"jiào · 叫声", strokes:[["竖","M19 33L22 37L26 58"],["横折","M24 33L36 31L41 34L36 47"],["横","M27 50L41 49"],["竖提","M51 26L54 30L53 49L72 43"],["竖","M71 14L75 19L74 86"]]},
        {g:"自", sub:"zì · 自己", strokes:[["撇","M46 12L49 15L41 30"],["竖","M32 29L35 37L34 77"],["横折","M38 31L62 26L66 30L68 72L66 76L60 74"],["横","M37 47L56 44"],["横","M37 60L57 57"],["横","M36 75L62 73"]]},
        {g:"己", sub:"jǐ · 自己", strokes:[["横折","M27 23L56 19L59 23L55 34L52 36"],["横","M32 43L46 40L58 39"],["竖弯钩","M25 38L28 43L28 68L38 75L57 76L77 73L80 71L80 54"]]},
        {g:"渔", sub:"yú · 渔船", strokes:[["点","M24 19L34 26"],["点","M17 37L26 44"],["提","M22 79L21 72L32 50"],["撇","M53 13L54 19L40 34"],["横钩","M52 26L65 25L57 38"],["竖","M37 41L40 45L44 65"],["横折","M43 44L61 39L71 38L73 41L71 53L68 61L66 61"],["横","M48 52L65 49"],["竖","M55 42L57 47L55 59"],["横","M46 63L66 59"],["横","M30 74L36 76L76 71L83 74"]]},
        {g:"羽", sub:"yǔ · 羽毛", strokes:[["横折钩","M25 25L39 23L42 26L41 71L39 74L30 70"],["点","M23 34L32 41"],["提","M15 62L20 62L37 47"],["横折钩","M54 22L70 19L74 22L73 75L72 78L60 73"],["点","M51 32L60 39"],["提","M48 59L52 59L68 44"]]},
        {g:"毛", sub:"máo · 羽毛", strokes:[["撇","M59 17L52 16L29 30"],["横","M27 43L61 36"],["横","M14 62L20 62L65 51L70 51"],["竖弯钩","M38 28L44 31L43 66L45 73L49 77L67 79L82 76L86 74L86 57"]]},
        {g:"观", sub:"guān · 观察", strokes:[["横撇","M21 33L36 30L39 31L39 36L31 54L22 62L14 65"],["点","M21 40L37 55L41 62"],["竖","M47 19L50 26L49 55"],["横折","M52 21L68 18L72 21L71 54"],["撇","M56 27L61 31L55 61L48 73L35 82"],["竖弯钩","M60 53L63 58L62 74L66 79L75 81L86 79L87 64"]]},
        {g:"察", sub:"chá · 观察", strokes:[["点","M44 11L53 16"],["点","M28 20L28 23L24 34"],["横钩","M31 25L69 20L72 23L66 28"],["撇","M34 28L35 31L34 34L23 43"],["横撇","M34 37L41 35L44 37L38 47L22 63L13 67"],["点","M30 40L35 45"],["点","M26 46L29 51"],["横钩","M49 32L64 31L65 33L59 40"],["捺","M51 38L76 59L89 61"],["横","M39 53L57 51"],["横","M32 63L59 60L66 61"],["竖钩","M47 63L49 66L49 81L48 83L40 80"],["撇","M34 69L28 81"],["点","M60 68L72 80"]]},
        {g:"现", sub:"xiàn · 发现", strokes:[["横","M17 29L38 26"],["横","M18 46L38 42"],["竖","M26 30L29 32L29 36L27 61"],["提","M12 68L17 69L39 58"],["竖","M44 20L47 24L45 56"],["横折","M49 21L65 18L69 21L68 56"],["撇","M53 29L57 34L52 65L44 75L32 81"],["竖弯钩","M58 54L60 58L60 76L66 81L75 82L84 78L86 64"]]},
        {g:"珊", sub:"shān · 珊瑚", strokes:[["横","M19 26L39 23"],["横","M18 45L37 41"],["竖","M27 29L29 30L29 34L27 60"],["提","M13 66L18 67L37 58"],["撇","M42 24L45 27L44 46L40 62L34 73"],["横折钩","M46 25L52 23L54 25L54 61L52 67L46 63"],["撇","M62 23L65 26L64 52L59 67L53 77"],["横折钩","M66 23L73 21L76 24L76 62L74 75L65 70"],["横","M35 47L82 43L89 44"]]},
        {g:"瑚", sub:"hú · 珊瑚", strokes:[["横","M19 25L38 22"],["横","M18 44L36 41"],["竖","M25 27L28 28L28 34L26 58"],["提","M12 66L17 66L36 54"],["横","M37 34L57 30"],["竖","M47 13L50 18L45 45"],["竖","M37 46L39 50L41 64"],["横折","M42 47L53 47L50 56"],["横","M43 61L54 59"],["撇","M60 24L63 27L64 32L61 58L56 70L45 80"],["横折钩","M66 27L75 23L80 26L79 76L77 79L68 76"],["横","M66 42L74 40"],["横","M64 55L74 53"]]},
        {g:"龟", sub:"guī · 海龟", strokes:[["撇","M44 11L45 16L29 30"],["横钩","M43 22L54 20L59 21L49 34"],["竖","M24 37L29 42L33 65"],["横折","M29 38L65 35L68 38L62 62"],["横","M36 51L56 48"],["横","M35 64L53 60L58 61"],["竖弯钩","M42 39L47 42L47 68L51 79L61 82L78 81L81 79L82 66"]]},
        {g:"壳", sub:"ké · 贝壳", strokes:[["横","M34 24L65 22"],["竖","M47 12L50 17L48 33"],["横","M34 36L63 34"],["点","M25 44L26 49L21 60"],["横钩","M28 49L70 41L75 45L69 52"],["撇","M37 54L41 57L38 70L34 77L28 82"],["横折弯钩","M43 54L53 52L56 54L55 71L58 77L63 81L71 81L80 79L80 64"]]},
        {g:"美", sub:"měi · 美丽", strokes:[["点","M36 16L44 22"],["撇","M58 11L60 15L51 24"],["横","M30 31L67 27"],["横","M36 41L62 39"],["竖","M46 32L49 36L47 48"],["横","M24 52L74 48"],["横","M28 64L64 60L71 62"],["撇","M43 53L47 57L43 73L37 80L23 86"],["捺","M49 64L69 83L85 85"]]},
        {g:"丽", sub:"lì · 美丽", strokes:[["横","M20 27L26 28L72 22L80 24"],["竖","M25 39L28 47L25 78"],["横折钩","M29 40L40 39L43 41L43 76L42 78L33 74"],["点","M30 52L37 58"],["竖","M52 38L55 44L53 80"],["横折钩","M57 39L68 37L72 40L73 77L72 79L63 76"],["点","M57 52L65 59"]]},
        {g:"滨", sub:"bīn · 海滨", strokes:[["点","M22 19L30 27"],["点","M15 37L24 43"],["提","M19 78L18 72L29 51"],["点","M50 12L58 18"],["点","M37 26L38 30L35 40"],["横钩","M40 28L71 24L74 27L69 34"],["撇","M63 34L58 34L47 42"],["竖","M41 41L44 44L47 59"],["横","M47 49L71 44"],["竖","M59 48L61 51L58 58"],["横","M32 62L76 59L83 61"],["撇","M49 71L32 82"],["点","M59 69L70 76L73 82"]]},
        {g:"整", sub:"zhěng · 整洁", strokes:[["横","M26 24L46 21"],["竖","M22 32L26 44"],["横折","M25 32L44 30L46 32L43 37"],["横","M27 43L47 40"],["竖","M33 13L37 17L36 55"],["撇","M34 43L27 51L16 58"],["点","M39 44L46 50"],["撇","M60 13L63 16L61 20L51 37"],["横","M60 28L79 25"],["撇","M67 30L70 33L64 44L51 51"],["捺","M54 35L74 51L88 53"],["横","M36 59L63 56"],["竖","M47 60L50 64L48 80"],["横","M52 70L66 67"],["竖","M32 67L35 70L38 81"],["横","M20 84L72 80L79 82"]]},
        {g:"洁", sub:"jié · 整洁", strokes:[["点","M22 20L32 27"],["点","M16 38L24 45"],["提","M22 81L20 74L32 52"],["横","M33 37L40 37L74 32L81 32"],["竖","M53 13L58 18L57 47L55 49"],["横","M40 53L67 50L73 51"],["竖","M39 62L43 65L46 83"],["横折","M45 62L68 60L72 63L69 72L66 74"],["横","M48 80L65 77L73 77"]]},
        {g:"森", sub:"sēn · 森林", strokes:[["横","M32 24L65 20"],["竖","M46 11L49 14L48 45"],["撇","M46 25L39 35L27 42"],["捺","M51 25L66 36L80 37"],["横","M17 58L44 55"],["竖","M31 47L34 54L32 86"],["撇","M31 58L25 70L12 81"],["点","M36 62L42 68"],["横","M48 54L79 51"],["竖","M58 42L62 46L61 86"],["撇","M59 56L53 68L42 78"],["捺","M64 57L79 74L91 76"]]},
        {g:"林", sub:"lín · 森林", strokes:[["横","M15 41L43 37"],["竖","M29 15L33 20L30 81"],["撇","M30 42L24 55L12 71"],["点","M34 48L40 53"],["横","M47 38L78 33"],["竖","M57 12L61 17L59 85"],["撇","M58 40L52 53L40 68"],["捺","M63 43L77 62L91 66"]]},
        {g:"宝", sub:"bǎo · 宝库", strokes:[["点","M45 13L53 21"],["点","M27 29L28 33L24 46"],["横钩","M31 30L34 32L70 27L75 30L68 38"],["横","M34 44L65 42"],["横","M33 61L65 58"],["竖","M47 47L50 51L48 76"],["横","M20 79L27 81L75 77L83 79"],["点","M67 63L73 69"]]},
        {g:"库", sub:"kù · 宝库", strokes:[["点","M47 10L59 17"],["横","M35 26L41 27L72 23"],["撇","M28 24L31 29L27 55L19 71L12 80"],["横","M38 41L69 37"],["撇折","M48 30L50 34L41 57L69 55"],["横","M28 70L75 66L83 68"],["竖","M53 47L56 50L56 87"]]},
        {g:"季", sub:"jì · 四季", strokes:[["撇","M63 14L58 12L34 19"],["横","M23 30L66 25L73 26"],["竖","M47 18L50 21L49 42"],["撇","M47 29L37 39L24 45"],["捺","M52 29L69 40L84 40"],["横钩","M34 47L39 48L56 45L57 48L50 55"],["竖钩","M46 55L52 62L53 78L49 85L40 81"],["横","M16 63L75 58L84 60"]]},
        {g:"然", sub:"rán · 大自然", strokes:[["撇","M34 15L37 19L36 23L22 42"],["横撇","M34 32L43 30L46 32L38 49L23 64"],["点","M31 38L36 42"],["点","M25 44L30 51"],["横","M50 40L75 37"],["撇","M57 13L62 17L58 47L52 57L40 63"],["捺","M61 45L74 60L85 63"],["点","M69 22L77 29"],["点","M25 69L18 83"],["点","M37 70L41 78"],["点","M53 68L60 77"],["点","M70 69L78 76L81 82"]]},
        {g:"父", sub:"fù · 父亲", strokes:[["撇","M34 21L36 25L35 27L20 41"],["点","M56 18L69 24L74 29"],["撇","M52 35L55 40L54 47L46 65L33 74L17 78"],["捺","M31 44L36 47L54 68L66 77L87 80"]]},
        {g:"亲", sub:"qīn · 父亲", strokes:[["点","M42 12L53 19"],["横","M32 26L67 23"],["点","M35 33L41 40"],["撇","M59 27L61 31L52 43"],["横","M18 49L73 43L80 45"],["横","M27 60L63 56L70 57"],["竖钩","M46 48L50 52L49 80L45 81L36 77"],["撇","M35 66L26 79"],["点","M59 66L70 74L73 79"]]},
        {g:"味", sub:"wèi · 气味", strokes:[["竖","M13 34L15 37L18 56"],["横折","M17 36L26 33L30 35L26 47"],["横","M20 52L31 50"],["横","M42 32L70 28"],["横","M37 48L71 44L79 45"],["竖","M51 12L56 17L55 87"],["撇","M53 49L42 64L27 74"],["捺","M58 49L74 68L90 73"]]},
        {g:"爱", sub:"ài · 爱护", strokes:[["撇","M60 16L54 15L35 21"],["点","M32 26L39 33"],["点","M45 24L50 30"],["撇","M63 20L64 23L56 32"],["点","M24 37L25 40L20 53"],["横钩","M27 42L70 34L73 35L76 38L69 45"],["横","M30 50L64 46"],["撇","M43 40L46 43L38 61L29 72L19 79"],["横撇","M41 60L57 57L58 59L54 69L48 76L29 82"],["捺","M40 64L65 81L83 83"]]},
        {g:"护", sub:"hù · 爱护", strokes:[["横","M17 36L42 31"],["竖钩","M31 12L35 16L33 70L31 74L22 69"],["提","M11 60L15 61L40 42"],["点","M56 16L67 23"],["横折","M53 34L74 30L76 33L73 40L71 41"],["横","M53 48L77 44"],["撇","M47 32L50 36L48 57L43 73L37 82"]]},
        {g:"词", sub:"cí · 词语", strokes:[["点","M30 14L41 21"],["横折提","M13 41L34 35L32 68L44 60"],["横折钩","M49 23L55 24L76 18L81 21L79 76L77 79L68 74"],["横","M49 35L66 34"],["竖","M45 46L48 49L50 62"],["横折","M49 46L63 45L62 52L60 54"],["横","M52 59L65 56"]]},
        {g:"语", sub:"yǔ · 词语", strokes:[["点","M26 17L36 24"],["横折提","M10 45L30 41L29 71L41 63"],["横","M48 22L75 20"],["竖","M56 25L59 27L53 50"],["横折","M47 37L69 34L71 37L66 48"],["横","M37 53L79 49L86 50"],["竖","M46 61L49 63L52 82"],["横折","M51 61L71 59L74 62L71 71L69 72"],["横","M54 78L68 75L75 76"]]},
        {g:"积", sub:"jī · 积累", strokes:[["撇","M46 19L40 19L19 31"],["横","M12 44L44 39"],["竖","M31 27L33 30L33 82"],["撇","M31 43L24 57L11 72"],["点","M35 49L44 57"],["竖","M47 34L51 38L54 57"],["横折","M52 34L73 32L76 35L73 47L70 48"],["横","M56 55L69 51L76 52"],["撇","M58 64L39 81"],["点","M68 63L80 74L82 80"]]},
        {g:"累", sub:"lěi · 积累", strokes:[["竖","M29 16L32 20L36 37"],["横折","M32 16L66 14L68 17L64 35"],["横","M40 25L58 23"],["竖","M47 17L49 19L48 31"],["横","M37 35L60 31"],["撇折","M46 36L47 39L36 48L48 49"],["撇折","M58 39L59 43L38 60L64 57"],["点","M60 51L69 60"],["竖钩","M48 61L51 64L50 79L48 81L41 78"],["撇","M33 67L25 80"],["点","M62 66L73 74L76 80"]]},
        {g:"句", sub:"jù · 句子", strokes:[["撇","M43 12L46 16L44 20L27 41"],["横折钩","M37 35L68 30L74 33L71 64L68 76L62 82L53 75"],["竖","M23 48L26 51L30 68"],["横折","M29 48L45 47L47 49L42 60"],["横","M32 65L41 62L48 63"]]},
        {g:"朗", sub:"lǎng · 朗读", strokes:[["点","M33 12L43 19"],["横折","M27 30L39 27L44 29L41 51"],["横","M27 42L36 40"],["横","M27 52L38 47"],["竖提","M20 28L24 31L24 36L24 70L38 62"],["点","M37 56L44 66"],["撇","M53 26L56 28L57 33L54 62L47 75L36 85"],["横折钩","M59 26L72 24L76 28L75 78L74 81L63 77"],["横","M59 44L69 42"],["横","M57 57L69 56"]]},
        {g:"写", sub:"xiě · 书写", strokes:[["点","M29 19L30 24L25 38"],["横钩","M33 22L70 19L72 23L65 30"],["横","M43 40L64 36"],["竖折折钩","M39 29L42 32L38 54L65 50L72 53L65 80L63 82L54 76"],["横","M21 68L27 69L53 64L60 65"]]},
        {g:"名", sub:"míng · 名言", strokes:[["撇","M49 12L50 16L44 25L27 38"],["横撇","M47 26L61 23L65 24L58 36L33 61L10 77"],["点","M37 35L45 43"],["竖","M38 61L41 65L44 82"],["横折","M43 61L70 58L73 62L69 72L67 74"],["横","M46 80L66 76L73 77"]]},
        {g:"言", sub:"yán · 名言", strokes:[["点","M44 13L54 21"],["横","M17 33L74 27L84 29"],["横","M37 42L62 40"],["横","M38 53L62 52"],["竖","M33 64L37 68L39 85"],["横折","M39 65L63 62L66 65L60 76"],["横","M41 82L60 78L66 79"]]},
        {g:"背", sub:"bèi · 背诵", strokes:[["竖","M38 15L41 19L42 41"],["横","M24 28L40 27"],["提","M18 40L23 42L39 35"],["撇","M68 17L69 20L56 27"],["竖弯钩","M53 11L56 15L54 29L57 37L67 39L76 37L78 36L78 27"],["竖","M35 47L38 49L38 54L35 83"],["横折钩","M41 48L57 46L62 48L62 80L60 84L53 80"],["横","M40 58L53 56"],["横","M40 67L54 66"]]},
        {g:"诵", sub:"sòng · 背诵", strokes:[["点","M29 17L38 24"],["横折提","M12 45L33 40L31 71L43 63"],["横钩","M49 20L52 21L69 17L71 19L63 28"],["点","M57 27L65 34"],["竖","M45 38L48 41L49 49L45 78"],["横折钩","M50 39L74 36L80 39L80 76L79 78L68 75"],["横","M54 51L72 48"],["横","M53 61L73 58"],["竖","M59 41L62 42L62 81"]]},
        {g:"坚", sub:"jiān · 坚持", strokes:[["竖","M24 28L27 32L29 51"],["竖","M34 18L38 21L40 54"],["横撇","M49 25L69 23L62 40L54 46L45 49"],["捺","M48 31L72 49L88 52"],["横","M32 65L39 66L67 63"],["竖","M46 54L49 58L48 75"],["横","M19 79L72 77L82 79"]]},
        {g:"持", sub:"chí · 坚持", strokes:[["横","M18 39L42 36"],["竖钩","M29 16L33 19L33 72L31 77L22 73"],["提","M11 63L15 63L36 48"],["横","M49 32L73 28"],["竖","M58 12L62 15L59 41"],["横","M42 45L78 40L85 42"],["横","M42 59L74 54L83 55"],["竖钩","M65 47L69 51L68 81L66 84L56 79"],["点","M49 64L55 70"]]},
        {g:"燕", sub:"yàn · 燕子", strokes:[["横","M24 29L70 24L77 25"],["竖","M36 16L40 18L43 42"],["竖","M56 11L59 14L54 35"],["横","M44 40L59 38"],["竖","M39 47L41 50L44 63"],["横折","M44 48L55 47L56 49L53 56"],["横","M45 60L57 59"],["竖","M31 41L33 44L35 63"],["横","M19 51L32 50"],["提","M18 63L22 63L31 58"],["撇","M76 40L76 43L67 50"],["竖弯钩","M63 37L66 41L65 58L68 61L83 60L84 48"],["点","M26 71L20 85"],["点","M38 71L43 79"],["点","M53 70L60 78"],["点","M68 70L78 79L81 84"]]},
        {g:"翅", sub:"chì · 翅膀", strokes:[["横","M20 33L44 29"],["竖","M29 12L33 16L30 45"],["横撇","M17 49L35 45L39 46L35 60L30 67L21 73L13 75"],["捺","M21 56L29 59L64 81L70 82L88 80"],["横折钩","M47 27L54 26L58 28L57 62L56 64L49 62"],["点","M46 36L51 41"],["提","M43 55L54 48"],["横折钩","M63 25L72 23L75 26L74 63L73 66L65 62"],["点","M63 34L69 39"],["提","M61 52L71 46"]]},
        {g:"膀", sub:"bǎng · 翅膀", strokes:[["撇","M19 21L23 26L22 50L19 64L11 78"],["横折钩","M24 22L32 21L36 23L36 74L34 77L26 72"],["横","M26 39L31 38"],["横","M24 54L30 52"],["点","M57 12L65 18"],["横","M49 24L77 21"],["点","M52 31L56 36"],["撇","M67 25L69 27L63 38"],["点","M43 38L41 52"],["横钩","M46 43L76 37L81 40L74 46"],["点","M57 45L62 49"],["横","M44 56L73 52L81 54"],["横折钩","M60 63L70 65L72 68L65 83L56 79"],["撇","M57 57L59 59L54 69L40 82"]]},
        {g:"荷", sub:"hé · 荷花", strokes:[["横","M24 27L70 22L78 24"],["竖","M37 17L40 20L43 33"],["竖","M60 10L64 14L57 34"],["撇","M36 34L38 38L36 41L25 52L12 62"],["竖","M30 51L30 82"],["横","M41 44L76 39L83 40"],["竖","M40 54L42 57L44 70"],["横折","M44 55L56 54L54 63"],["横","M46 67L58 66"],["竖钩","M65 43L68 45L68 81L66 85L56 80"]]},
        {g:"昆", sub:"kūn · 昆虫", strokes:[["竖","M29 18L32 22L37 43"],["横折","M34 18L63 16L65 19L59 40"],["横","M37 32L54 29"],["横","M39 42L56 37"],["横","M30 58L44 56"],["竖提","M23 48L27 51L27 74L44 67"],["撇","M72 46L73 50L57 60"],["竖弯钩","M52 43L55 48L55 66L58 77L72 79L83 76L83 62"]]},
        {g:"蜻", sub:"qīng · 蜻蜓", strokes:[["竖","M13 40L16 43L20 55"],["横折","M18 40L36 37L38 39L34 48"],["横","M21 53L39 50"],["竖","M24 21L28 26L26 63"],["横","M11 69L16 70L36 60"],["点","M36 56L41 66"],["横","M49 27L74 24"],["横","M52 36L70 34"],["竖","M58 12L62 16L60 41"],["横","M42 45L81 41L88 42"],["竖","M49 51L52 54L52 59L49 85"],["横折钩","M54 52L68 50L72 52L72 82L70 85L63 82"],["横","M54 62L64 60"],["横","M54 71L65 69"]]},
        {g:"蜓", sub:"tíng · 蜻蜓", strokes:[["竖","M12 39L15 42L18 55"],["横折","M17 39L34 36L36 38L33 47"],["横","M20 52L37 49"],["竖","M21 20L25 26L23 64"],["横","M11 69L15 70L33 63"],["点","M32 58L37 65"],["撇","M78 21L73 20L56 31"],["横","M54 45L84 43"],["竖","M64 29L67 31L67 35L66 59"],["横","M57 62L80 61"],["横折折撇","M39 34L49 32L44 47L51 50L46 64L38 74"],["捺","M40 60L44 61L73 76L89 75"]]},
        {g:"瓢", sub:"piáo · 瓢虫", strokes:[["横","M19 18L45 16"],["竖","M15 30L18 33L21 44"],["横折","M19 30L44 26L46 29L41 40"],["竖","M24 22L27 26L27 40"],["竖","M34 19L37 21L34 38"],["横","M22 43L39 40"],["横","M23 51L40 48"],["横","M13 60L46 55"],["竖钩","M30 60L32 63L32 79L31 80L23 77"],["撇","M21 65L15 76"],["点","M37 63L41 68"],["撇","M75 24L69 24L55 32"],["撇","M50 32L53 35L51 58L46 72L40 82"],["竖提","M57 34L60 37L60 75L69 69"],["点","M68 64L74 72L76 78"],["捺","M63 38L78 64L90 68"]]},
        {g:"记", sub:"jì · 记录", strokes:[["点","M29 15L40 24"],["横折提","M13 45L32 41L30 73L42 66"],["横折","M51 28L72 25L74 29L70 39L67 41"],["横","M55 48L67 44L74 44"],["竖弯钩","M48 43L51 48L51 71L56 77L71 78L83 75L85 74L86 62"]]},
        {g:"录", sub:"lù · 记录", strokes:[["横折","M36 22L62 20L64 23L60 37L58 39"],["横","M34 32L56 31"],["横","M21 45L72 40L81 42"],["竖钩","M48 45L52 48L51 78L49 81L38 76"],["点","M31 52L39 58"],["提","M23 76L28 75L43 62"],["撇","M72 51L68 50L59 60"],["捺","M54 56L73 76L87 79"]]},
        {g:"兔", sub:"tù · 兔子", strokes:[["撇","M44 10L45 15L30 31"],["横钩","M43 22L54 20L58 21L46 36"],["竖","M25 38L28 42L32 56"],["横折","M30 38L64 34L67 37L61 47"],["横","M34 55L59 50L67 50"],["撇","M43 40L46 43L38 65L29 76L18 82"],["竖弯钩","M50 55L52 58L52 78L58 83L69 84L80 82L83 79L83 68"],["点","M62 62L70 71"]]},
        {g:"桩", sub:"zhuāng · 树桩", strokes:[["横","M15 41L41 36"],["竖","M29 12L33 17L30 84"],["撇","M30 41L22 59L11 73"],["点","M34 48L41 55"],["点","M57 18L67 25"],["横","M53 37L79 34"],["撇","M47 35L49 39L47 59L44 70L36 83"],["横","M52 59L79 56"],["竖","M61 44L65 48L63 74"],["横","M47 78L77 74L85 76"]]},
        {g:"等", sub:"děng · 等待", strokes:[["撇","M33 12L35 15L33 20L22 32"],["横","M35 21L49 19"],["点","M36 24L40 29"],["撇","M57 9L59 12L58 17L51 25"],["横","M59 18L76 15"],["点","M59 23L66 29"],["横","M37 36L64 34"],["竖","M47 27L50 30L49 44"],["横","M16 50L76 43L84 45"],["横","M25 61L67 56L74 57"],["竖钩","M53 47L57 51L56 81L55 84L46 80"],["点","M36 64L43 73"]]},
        {g:"待", sub:"dài · 等待", strokes:[["撇","M34 16L37 20L34 25L20 38"],["撇","M34 35L36 38L35 41L22 57L13 64"],["竖","M31 51L31 81"],["横","M49 29L74 26"],["竖","M57 11L61 15L59 39"],["横","M40 44L81 37L88 38"],["横","M41 55L76 50L83 51"],["竖钩","M64 43L68 47L68 80L66 83L57 79"],["点","M47 61L54 69"]]},
        {g:"努", sub:"nǔ · 努力", strokes:[["撇点","M35 10L38 14L30 36L43 43L45 46"],["撇","M44 22L47 26L40 40L32 48L21 53"],["横","M14 29L18 31L43 26"],["横撇","M52 22L67 19L71 21L63 35L49 43"],["捺","M51 29L73 44L87 45"],["横折钩","M29 60L65 56L66 58L64 68L59 81L56 83L48 77"],["撇","M48 48L50 52L43 69L34 80L26 86"]]},
        {g:"陶", sub:"táo · 陶罐", strokes:[["横折折折钩","M25 25L33 22L36 23L32 34L36 45L35 46L27 44"],["竖","M19 21L22 25L23 36L21 79"],["撇","M53 13L55 18L43 35"],["横折钩","M49 31L72 27L77 30L76 58L72 75L67 81L56 74"],["撇","M46 36L48 38L42 46"],["横","M47 42L65 39"],["横","M41 53L70 51"],["竖","M51 44L54 46L52 63"],["竖弯","M41 58L43 67L63 62"],["竖","M64 55L66 58L66 68"]]},
        {g:"罐", sub:"guàn · 陶罐", strokes:[["撇","M24 16L27 20L16 41"],["横","M23 34L41 30"],["横","M12 49L43 43"],["竖","M28 35L31 39L29 63"],["竖弯","M17 56L19 58L20 68L37 61"],["竖","M38 50L40 53L39 67"],["横","M45 24L75 19L82 20"],["竖","M53 15L56 17L58 27"],["竖","M67 11L69 13L66 26"],["竖","M46 32L50 42"],["横折","M49 32L58 31L59 32L56 37"],["横","M51 41L60 39"],["竖","M64 29L68 40"],["横折","M68 30L76 28L77 30L75 34"],["横","M69 38L78 37"],["撇","M51 44L52 49L42 62"],["竖","M50 56L51 86"],["点","M63 41L68 46"],["横","M57 51L79 48"],["横","M58 60L76 57"],["横","M58 67L78 65"],["竖","M64 53L67 55L65 74"],["横","M54 77L79 74L85 76"]]},
        {g:"铁", sub:"tiě · 铁罐", strokes:[["撇","M30 14L34 18L29 27L10 51"],["横","M28 32L44 29"],["横","M23 44L41 40"],["横","M19 56L40 52"],["竖提","M27 46L30 48L30 71L42 64"],["撇","M48 29L51 31L50 35L43 47"],["横","M51 39L74 35"],["横","M43 53L76 48L82 50"],["撇","M58 15L62 19L58 60L51 73L37 80"],["捺","M62 54L76 75L89 80"]]},
        {g:"谦", sub:"qiān · 谦虚", strokes:[["点","M24 17L34 25"],["横折提","M10 43L27 39L26 68L37 61"],["点","M45 16L52 24"],["撇","M67 12L68 15L59 24"],["横","M41 31L75 27"],["横折","M42 41L70 37L73 40L68 53"],["横","M34 51L78 46L86 47"],["横","M41 58L72 56"],["竖","M48 34L50 36L51 42L49 86"],["竖","M58 31L60 36L60 88"],["撇","M48 60L43 70L31 79"],["捺","M62 58L77 75L89 78"]]},
        {g:"虚", sub:"xū · 谦虚", strokes:[["竖","M48 11L51 14L49 25"],["横","M53 19L68 15"],["横钩","M33 29L67 25L71 28L66 35"],["撇","M27 28L30 32L27 59L21 74L13 85"],["横","M38 41L61 37"],["竖弯钩","M47 31L49 33L49 45L52 48L65 47L67 45L67 38"],["竖","M42 55L45 59L44 77"],["竖","M54 53L58 56L55 77"],["点","M32 64L38 71"],["撇","M70 56L71 59L62 68"],["横","M29 81L71 78L80 80"]]},
        {g:"骄", sub:"jiāo · 骄傲", strokes:[["横折","M18 24L35 21L39 23L35 46"],["竖折折钩","M21 30L23 33L22 51L38 48L41 51L36 76L33 78L24 73"],["提","M11 65L16 66L34 57"],["撇","M72 19L67 18L48 27"],["横","M45 37L77 33"],["撇","M57 26L60 28L56 40L44 56"],["捺","M64 38L79 53L90 55"],["撇","M51 54L54 57L52 70L42 80"],["竖","M65 51L68 54L69 87"]]},
        {g:"傲", sub:"ào · 骄傲", strokes:[["撇","M29 17L32 21L30 26L20 42L11 52"],["竖","M24 40L26 50L25 80"],["横","M36 32L56 28"],["横","M34 41L55 37"],["竖","M43 16L47 20L44 46"],["横","M30 51L56 46"],["横折钩","M45 56L50 56L54 59L48 74L43 79L35 75"],["撇","M42 51L43 54L40 59L29 71"],["撇","M66 16L70 19L69 22L58 43"],["横","M62 41L84 36"],["撇","M67 43L70 45L70 50L66 64L60 72L52 76"],["捺","M56 51L78 77L91 80"]]},
        {g:"鹿", sub:"lù · 小鹿", strokes:[["点","M47 11L56 18"],["横","M35 27L42 28L74 22"],["撇","M28 26L32 31L28 53L22 70L12 85"],["横折","M33 43L70 37L73 40L67 52"],["竖","M43 35L46 38L45 51"],["竖","M56 30L59 33L55 49"],["横","M37 54L65 51"],["横","M40 67L53 64"],["竖提","M37 59L39 63L36 79L51 73"],["撇","M70 56L71 60L60 66"],["竖弯钩","M56 55L58 58L59 76L66 82L76 83L83 81L85 79L87 67"]]},
        {g:"角", sub:"jiǎo · 鹿角", strokes:[["撇","M44 12L46 16L41 24L27 34"],["横钩","M43 25L60 23L50 38"],["撇","M30 39L33 43L32 66L27 77L19 84"],["横折钩","M36 40L66 36L71 39L71 79L69 82L59 79"],["横","M40 53L61 51"],["横","M38 64L64 62"],["竖","M47 41L50 43L50 80"]]},
        {g:"腿", sub:"tuǐ · 鹿腿", strokes:[["撇","M18 20L22 24L21 49L17 65L10 78"],["横折钩","M23 20L31 20L34 22L34 73L32 76L23 73"],["横","M24 37L30 36"],["横","M23 51L30 50"],["横折","M59 22L69 20L73 22L70 42"],["横","M60 33L67 31"],["横","M60 42L67 39"],["竖提","M54 22L57 24L57 63L67 57"],["撇","M76 40L77 43L70 49"],["点","M64 49L78 58L81 63"],["点","M42 29L47 35"],["横折折撇","M37 48L47 47L45 56L48 65L47 69"],["捺","M38 69L49 71L73 79L89 76"]]},
        {g:"狮", sub:"shī · 狮子", strokes:[["撇","M35 15L37 18L32 28L15 43"],["弯钩","M20 22L31 35L33 54L30 75L28 77L19 72"],["撇","M29 41L25 53L11 68"],["竖","M39 34L41 36L41 56"],["撇","M48 25L51 29L49 53L46 67L38 80"],["横","M58 27L83 22"],["竖","M56 40L59 45L58 61"],["横折钩","M60 41L80 39L80 57L72 55"],["竖","M66 29L69 31L68 87"]]},
        {g:"流", sub:"liú · 河流", strokes:[["点","M23 21L32 29"],["点","M18 38L26 45"],["提","M22 79L20 72L32 50"],["点","M52 13L62 20"],["横","M40 30L77 25"],["撇折","M56 33L53 35L46 47L66 43"],["点","M63 36L72 46"],["撇","M41 55L43 59L40 70L37 76L30 80"],["竖","M52 55L55 58L54 79"],["竖弯钩","M64 51L66 54L66 70L68 77L77 79L84 77L86 66"]]},
        {g:"安", sub:"ān · 安逸", strokes:[["点","M45 12L54 18"],["点","M29 27L30 31L26 43"],["横钩","M32 31L44 28L69 25L72 28L64 37"],["撇点","M44 36L47 40L39 62L64 76L72 84"],["撇","M55 47L58 50L57 55L49 70L38 78L26 80"],["横","M13 56L18 57L81 49L88 51"]]},
        {g:"逸", sub:"yì · 安逸", strokes:[["撇","M53 11L55 15L53 17L41 30"],["横钩","M52 22L64 22L55 34"],["竖","M38 36L41 38L44 52"],["横折","M43 38L68 32L70 35L67 43L65 44"],["横","M45 50L69 47"],["撇","M52 37L55 39L52 52L39 70"],["竖弯钩","M57 52L59 54L59 67L63 71L72 72L79 70L81 68L80 58"],["点","M66 52L71 57"],["点","M23 18L33 26"],["横折折撇","M14 47L26 43L30 45L26 56L30 66L29 69"],["捺","M13 74L17 75L31 71L67 82L76 83L85 80"]]},
        {g:"奔", sub:"bēn · 奔流", strokes:[["横","M29 26L71 22"],["撇","M47 12L49 16L40 35L30 46L17 54"],["捺","M53 26L75 46L91 48"],["横","M38 47L61 43"],["竖","M48 35L51 38L50 58"],["横","M19 66L72 60L81 62"],["撇","M36 54L39 57L37 72L31 81L25 85"],["竖","M59 51L62 55L62 88"]]},
        {g:"命", sub:"mìng · 生命", strokes:[["撇","M46 12L49 15L37 32L26 43L13 51"],["捺","M51 19L73 40L88 41"],["横","M38 37L58 35"],["竖","M24 49L26 52L28 66"],["横折","M29 49L40 48L41 51L38 59"],["横","M30 64L42 61"],["横折钩","M53 47L66 45L68 47L65 63L63 65L56 62"],["竖","M47 46L50 50L50 88"]]},
        {g:"造", sub:"zào · 造纸", strokes:[["撇","M46 24L48 28L41 41"],["横","M49 34L74 28"],["竖","M57 11L62 15L59 43"],["横","M38 48L76 42L83 43"],["竖","M46 54L49 57L52 71"],["横折","M51 54L70 53L72 55L67 63"],["横","M53 67L73 66"],["点","M24 18L34 26"],["横折折撇","M13 45L27 41L31 42L28 53L32 63L30 68"],["捺","M14 73L18 74L26 70L33 70L71 82L86 79"]]},
        {g:"蔡", sub:"cài · 蔡伦", strokes:[["横","M21 24L63 20L74 21"],["竖","M36 14L39 16L41 29"],["竖","M57 10L60 14L55 28"],["撇","M32 29L34 32L32 36L20 48"],["横撇","M35 36L42 35L43 37L37 49L26 61L14 69"],["点","M29 43L34 45"],["点","M22 48L28 52"],["横钩","M54 33L66 31L68 33L61 42"],["捺","M50 36L74 59L88 61"],["横","M39 53L57 52"],["横","M31 63L60 60L67 61"],["竖钩","M46 63L49 66L49 81L47 83L40 80"],["撇","M34 70L27 82"],["点","M60 70L70 77L73 82"]]},
        {g:"伦", sub:"lún · 蔡伦", strokes:[["撇","M34 16L37 20L33 28L23 45L13 57"],["竖","M28 42L30 48L28 82"],["撇","M56 17L59 21L57 25L45 44L35 56"],["捺","M60 26L76 45L90 48"],["撇","M65 49L66 52L51 62"],["竖弯钩","M47 50L50 53L49 73L53 79L63 81L73 78L75 64"]]},
        {g:"古", sub:"gǔ · 古代", strokes:[["横","M17 41L24 42L78 36L86 39"],["竖","M47 13L52 19L47 55L45 58"],["竖","M31 59L34 63L39 82"],["横折","M37 60L62 57L66 60L62 71L60 73"],["横","M40 77L65 77"]]},
        {g:"代", sub:"dài · 古代", strokes:[["撇","M35 18L38 22L35 29L14 56"],["竖","M33 37L32 79"],["横","M41 45L48 45L76 36"],["斜钩","M48 13L54 16L60 46L70 67L78 76L83 78L86 65"],["点","M67 18L76 26"]]},
        {g:"方", sub:"fāng · 方便", strokes:[["点","M44 13L56 23"],["横","M19 38L76 32L84 34"],["横折钩","M51 46L65 50L63 63L58 75L54 79L42 73"],["撇","M47 37L50 41L36 63L16 77"]]},
        {g:"便", sub:"biàn · 方便", strokes:[["撇","M30 15L34 19L30 27L10 52"],["竖","M25 38L28 46L27 81"],["横","M45 20L71 17"],["竖","M38 34L41 37L45 55"],["横折","M42 34L75 31L77 35L70 52"],["横","M49 44L66 41"],["横","M47 53L67 51"],["撇","M53 23L57 26L55 64L49 73L35 79"],["捺","M36 58L44 60L73 80L90 81"]]},
        {g:"桥", sub:"qiáo · 石桥", strokes:[["横","M16 39L40 35"],["竖","M27 13L32 17L29 85"],["撇","M29 40L23 55L11 71"],["点","M33 45L39 51"],["撇","M71 19L65 18L47 28"],["横","M43 38L79 33"],["撇","M56 26L58 28L53 43L46 53L38 60"],["捺","M63 37L78 52L90 55"],["撇","M50 56L53 59L51 71L48 77L43 81"],["竖","M65 54L67 57L68 85"]]},
        {g:"固", sub:"gù · 坚固", strokes:[["竖","M24 20L27 29L25 81"],["横折","M28 21L31 22L69 18L74 21L74 84"],["横","M36 39L64 36"],["竖","M47 26L50 29L46 51"],["竖","M37 52L40 54L41 66"],["横折","M42 52L57 51L59 53L55 60"],["横","M43 64L59 63"],["横","M28 78L70 75"]]},
        {g:"设", sub:"shè · 设计", strokes:[["点","M29 16L40 24"],["横折提","M10 45L15 46L28 41L32 42L30 70L43 62"],["撇","M49 21L52 25L51 36L48 42L43 47"],["横折弯","M53 21L67 20L68 39L85 40"],["横撇","M50 50L65 48L68 50L67 57L62 66L56 73L40 79"],["捺","M47 55L72 78L89 81"]]},
        {g:"计", sub:"jì · 设计", strokes:[["点","M33 14L45 23"],["横折提","M12 41L18 41L34 36L33 71L45 63"],["横","M44 44L80 40L87 41"],["竖","M61 15L66 19L65 85"]]},
        {g:"智", sub:"zhì · 智慧", strokes:[["撇","M32 12L34 15L31 21L21 32"],["横","M31 24L51 21"],["横","M15 39L52 34"],["撇","M37 26L40 28L35 43L27 52L19 57"],["点","M42 41L48 47"],["竖","M54 27L57 30L60 45"],["横折","M59 27L74 26L76 29L73 37L71 38"],["横","M61 43L76 41"],["竖","M37 53L40 57L39 82"],["横折","M41 54L59 51L63 54L63 78L62 80L57 77"],["横","M42 66L57 65"],["横","M41 79L57 76"]]},
        {g:"慧", sub:"huì · 智慧", strokes:[["横","M26 23L47 21"],["横","M28 32L45 30"],["横","M21 41L47 37"],["竖","M34 14L38 17L38 45"],["横","M51 21L73 18"],["横","M52 29L71 26"],["横","M49 37L77 34"],["竖","M60 11L63 14L60 41"],["横折","M32 48L62 44L65 46L62 55L60 56"],["横","M32 55L58 52"],["横","M32 63L65 59"],["点","M27 68L21 82"],["卧钩","M34 68L43 79L58 82L70 79L63 68"],["点","M47 65L54 71"],["点","M69 62L80 69L83 73"]]},
        {g:"热", sub:"rè · 热闹", strokes:[["横","M23 35L44 30"],["竖钩","M35 15L38 19L37 56L36 59L27 56"],["提","M18 51L21 52L42 40"],["撇","M55 14L58 18L55 39L51 51L45 60"],["横折弯钩","M46 35L68 29L66 49L70 54L78 58L82 57L82 44"],["点","M47 42L60 52"],["点","M28 67L21 81"],["点","M39 68L44 77"],["点","M54 67L60 76"],["点","M68 65L77 74L79 80"]]},
        {g:"闹", sub:"nao · 热闹", strokes:[["点","M32 16L40 24"],["竖","M22 23L25 27L25 33L22 80"],["横折钩","M49 20L70 18L75 21L76 76L74 81L63 78"],["点","M44 30L51 35"],["横","M37 41L62 39"],["竖","M35 50L37 54L37 67"],["横折钩","M39 51L62 50L62 64L54 63"],["竖","M46 43L49 46L49 81"]]},
        {g:"放", sub:"fàng · 开放", strokes:[["点","M31 16L44 25"],["横","M17 40L50 37"],["横折钩","M35 50L42 52L45 55L40 71L34 78L25 73"],["撇","M33 41L35 44L31 53L11 75"],["撇","M60 14L63 17L61 26L51 45"],["横","M57 40L82 36"],["撇","M65 41L69 45L65 63L58 71L46 77"],["捺","M52 52L75 77L91 81"]]},
        {g:"时", sub:"shí · 时间", strokes:[["竖","M18 24L21 32L20 70"],["横折","M24 26L33 24L37 26L36 70"],["横","M24 47L32 45"],["横","M23 67L32 64"],["横","M42 38L85 34"],["竖钩","M65 14L69 18L69 74L67 80L56 76"],["点","M46 50L55 59"]]},
        {g:"间", sub:"jiān · 时间", strokes:[["点","M31 17L38 24"],["竖","M22 24L26 28L26 33L23 79"],["横折钩","M47 20L70 17L74 20L75 75L73 80L61 75"],["竖","M38 38L40 46L39 63"],["横折","M42 40L56 36L59 38L59 65"],["横","M42 50L53 48"],["横","M42 60L56 58"]]},
        {g:"秘", sub:"mì · 秘密", strokes:[["撇","M46 19L40 19L22 28"],["横","M13 43L44 38"],["竖","M31 26L33 29L33 81"],["撇","M34 42L24 57L12 67"],["点","M35 46L41 51"],["点","M46 50L43 63"],["卧钩","M52 46L57 61L64 68L74 70L80 68L76 56"],["点","M52 29L59 39"],["撇","M69 19L73 24L64 54L56 67L42 77"],["点","M76 40L85 46L88 51"]]},
        {g:"密", sub:"mì · 秘密", strokes:[["点","M45 10L54 17"],["点","M26 24L26 29L21 39"],["横钩","M29 29L70 22L74 25L68 32"],["点","M29 42L24 54"],["卧钩","M36 40L43 49L57 55L68 54L63 43"],["点","M40 32L46 38"],["撇","M57 30L58 35L43 52L18 68"],["点","M68 39L77 44L81 48"],["竖","M47 59L50 62L48 77"],["竖弯","M31 68L33 72L33 82L61 77L67 78"],["竖","M65 65L68 68L70 88"]]},
        {g:"蜜", sub:"mì · 蜜蜂", strokes:[["点","M45 10L54 16"],["点","M27 21L27 26L22 37"],["横钩","M30 25L68 20L73 24L66 29"],["点","M29 37L25 48"],["卧钩","M35 35L44 44L56 48L65 47L61 37"],["点","M42 29L48 34"],["撇","M57 28L58 31L49 44L35 53L24 57"],["点","M68 33L79 40"],["竖","M31 60L34 63L37 73"],["横折","M35 59L62 57L66 60L62 65"],["横","M38 70L66 69"],["竖","M46 52L50 55L48 78"],["横","M27 81L32 83L66 78"],["点","M64 73L71 79L74 85"]]},
        {g:"蜂", sub:"fēng · 蜜蜂", strokes:[["竖","M13 35L15 38L17 50"],["横折","M16 35L35 33L38 35L34 42"],["横","M19 49L38 45"],["竖","M23 16L27 22L24 59"],["横","M11 64L16 65L34 58"],["点","M33 53L38 61"],["撇","M53 10L55 13L53 18L43 32"],["横撇","M55 20L64 19L67 20L66 22L56 35L38 49"],["捺","M50 27L75 42L91 43"],["横","M45 50L70 47"],["横","M45 58L69 55"],["横","M36 68L75 64L81 66"],["竖","M54 42L58 46L57 90"]]},
        {g:"园", sub:"yuán · 花园", strokes:[["竖","M25 20L27 23L28 29L25 82"],["横折","M30 22L68 18L74 22L75 84"],["横","M40 34L59 32"],["横","M32 46L65 43"],["撇","M42 49L44 50L41 57L32 66"],["竖弯钩","M51 47L52 48L53 61L56 64L61 65L66 62L65 52"],["横","M27 80L71 76"]]},
        {g:"验", sub:"yàn · 试验", strokes:[["横折","M17 24L35 20L40 23L34 48"],["竖折折钩","M20 31L22 34L22 52L38 49L42 52L36 78L34 80L26 76"],["提","M10 67L15 68L35 59"],["撇","M58 15L61 18L60 22L44 47"],["捺","M62 26L77 44L90 47"],["横","M51 49L68 46"],["点","M46 61L52 69"],["点","M55 56L59 63"],["撇","M68 53L70 57L62 75"],["横","M44 79L71 76L80 78"]]},
        {g:"向", sub:"xiàng · 方向", strokes:[["撇","M47 13L49 18L34 37"],["竖","M20 38L25 44L28 78"],["横折钩","M25 39L72 34L78 36L75 76L72 80L62 75"],["竖","M36 50L39 54L42 69"],["横折","M41 50L58 49L60 52L55 61"],["横","M44 66L60 64"]]},
        {g:"领", sub:"lǐng · 本领", strokes:[["撇","M33 13L36 17L30 30L19 46L9 56"],["点","M37 24L44 27L47 31"],["点","M33 37L39 42"],["横钩","M23 53L27 54L37 50L42 51L43 53L36 64"],["点","M27 62L36 69L39 74"],["横","M50 20L76 16L83 17"],["撇","M60 22L62 24L57 34"],["竖","M50 34L53 38L52 64"],["横折","M55 35L71 33L75 36L75 65"],["撇","M59 43L63 46L60 70L53 79L43 84"],["点","M68 69L78 78L81 83"]]},
        {g:"虾", sub:"xiā · 小虾", strokes:[["竖","M14 40L18 43L20 56"],["横折","M19 40L40 36L42 39L38 47"],["横","M22 53L42 50"],["竖","M26 18L30 24L30 62L28 64"],["横","M13 69L18 71L39 63"],["点","M37 57L43 67"],["横","M44 29L82 25"],["竖","M59 30L61 35L60 84"],["点","M64 44L78 53L81 57"]]},
        {g:"缸", sub:"gāng · 缸里", strokes:[["撇","M29 16L32 22L19 43"],["横","M27 35L48 32"],["横","M12 51L17 52L51 47"],["竖","M33 37L36 41L34 68"],["竖弯","M20 60L23 64L23 73L44 66"],["竖","M44 56L47 59L47 73"],["横","M54 40L81 37"],["竖","M64 43L67 46L66 61L63 63"],["横","M50 66L83 64L89 65"]]},
        {g:"里", sub:"lǐ · 缸里", strokes:[["竖","M27 22L31 26L37 50"],["横折","M31 22L68 19L71 23L64 49"],["横","M40 35L60 33"],["横","M39 46L61 44"],["竖","M46 23L49 25L50 30L49 71L47 73"],["横","M34 61L65 59"],["横","M16 78L21 79L78 73L87 75"]]},
        {g:"须", sub:"xū · 胡须", strokes:[["撇","M34 15L36 18L31 26L18 39"],["撇","M36 30L37 33L32 42L19 53"],["撇","M37 47L39 50L32 62L14 79"],["横","M46 20L73 17L80 18"],["撇","M62 22L59 23L53 32"],["竖","M47 33L50 39L48 66"],["横折","M51 33L54 34L69 31L73 34L72 65"],["撇","M56 41L60 43L60 59L57 70L50 78L38 82"],["点","M65 70L74 77L76 83"]]},
        {g:"有", sub:"yǒu · 有趣", strokes:[["横","M20 31L74 25L82 26"],["撇","M46 11L49 14L48 19L39 41L28 56L13 67"],["竖","M41 42L42 58L38 82"],["横折钩","M43 42L60 39L64 42L64 80L63 83L53 79"],["横","M44 55L57 53"],["横","M43 66L57 64"]]},
        {g:"趣", sub:"qù · 有趣", strokes:[["横","M21 33L42 29"],["竖","M29 14L32 18L31 42"],["横","M12 48L44 42"],["竖","M30 46L32 48L33 67"],["横","M34 56L43 54"],["撇","M20 53L22 56L20 65L9 79"],["捺","M23 62L40 73L63 82L69 83L87 80"],["横","M44 26L68 23"],["竖","M47 28L50 35L49 57"],["竖","M59 26L62 29L62 73"],["横","M52 38L58 37"],["横","M52 47L57 46"],["提","M42 61L46 61L66 54"],["横撇","M66 40L80 39L74 55L65 61"],["点","M66 45L79 57L82 64"]]},
        {g:"钓", sub:"diào · 钓鱼", strokes:[["撇","M33 13L36 17L31 27L11 52"],["横","M32 30L48 27"],["横","M25 42L44 38"],["横","M20 58L46 53"],["竖提","M29 44L33 48L33 74L46 65"],["撇","M61 11L65 14L63 20L49 46"],["横折钩","M56 38L75 34L80 37L78 63L75 77L70 82L62 77"],["点","M53 51L60 58"]]},
        {g:"被", sub:"bèi · 被子", strokes:[["点","M29 16L39 25"],["横撇","M13 40L18 41L35 37L26 53L12 68"],["竖","M29 53L29 83"],["撇","M40 45L41 47L37 52"],["点","M35 53L41 58"],["横钩","M52 35L74 31L77 33L73 39"],["撇","M46 34L50 38L49 59L43 72L34 80"],["竖","M59 13L63 18L60 49"],["横撇","M52 51L66 49L70 50L63 69L56 75L47 77"],["捺","M54 56L77 78L88 80"]]},
        {g:"枝", sub:"zhī · 树枝", strokes:[["横","M18 42L43 38"],["竖","M30 14L34 19L32 84"],["撇","M31 42L26 56L13 72"],["点","M36 50L43 56"],["横","M49 36L77 32"],["竖","M58 13L62 17L59 49"],["横撇","M49 52L66 49L70 50L65 62L60 69L50 75L42 77"],["捺","M49 57L74 79L88 81"]]},
        {g:"年", sub:"nián · 童年", strokes:[["撇","M38 11L41 14L37 22L25 35"],["横","M39 24L69 20"],["横","M36 40L39 41L69 37"],["竖","M31 39L34 43L37 55"],["横","M13 58L20 60L76 54L86 56"],["竖","M48 26L53 29L52 90"]]},
        {g:"边", sub:"biān · 溪边", strokes:[["横折钩","M42 40L70 36L74 38L68 66L64 69L57 65"],["撇","M56 16L59 20L57 42L50 59L43 69"],["点","M27 16L37 26"],["横折折撇","M15 43L29 40L32 41L29 52L33 63L31 67"],["捺","M14 71L18 72L33 70L70 81L85 79"]]},
        {g:"江", sub:"jiāng · 江上", strokes:[["点","M27 17L35 26"],["点","M20 36L27 43"],["提","M23 78L22 71L37 48"],["横","M45 34L53 34L78 29"],["竖","M56 36L60 39L57 63"],["横","M34 67L80 63L89 65"]]},
        {g:"上", sub:"shàng · 江上", strokes:[["竖","M44 16L49 20L48 70L47 72"],["横","M52 45L72 41"],["横","M18 75L24 77L78 72L86 75"]]},
        {g:"中", sub:"zhōng · 林中", strokes:[["竖","M23 32L26 36L31 56"],["横折","M29 33L70 29L73 32L69 44L66 45"],["横","M33 53L65 48L72 49"],["竖","M45 13L50 16L49 84"]]},
        {g:"理", sub:"lǐ · 理发", strokes:[["横","M18 27L39 24"],["横","M19 45L37 42"],["竖","M27 29L30 32L28 60"],["提","M13 66L19 67L42 56"],["竖","M41 21L45 25L50 50"],["横折","M47 22L70 19L76 20L78 23L72 49"],["横","M52 36L68 34"],["横","M51 49L69 45"],["竖","M57 23L60 27L58 72"],["横","M46 60L73 58"],["横","M34 75L79 72L87 74"]]},
        {g:"表", sub:"biǎo · 表弟", strokes:[["横","M34 25L64 21"],["横","M35 36L62 32"],["竖","M45 12L49 16L47 42"],["横","M24 48L64 41L72 42"],["撇","M46 48L42 49L28 66L14 75"],["竖提","M39 59L40 81L56 72"],["撇","M64 47L66 51L56 58"],["捺","M44 53L46 53L74 76L89 77"]]},
        {g:"弟", sub:"dì · 表弟", strokes:[["点","M35 16L44 24"],["撇","M60 10L63 14L52 24"],["横折","M33 33L64 28L68 31L63 37"],["横","M33 44L68 41"],["竖折折钩","M28 43L30 47L29 58L76 51L79 54L73 69L63 65"],["竖","M48 32L50 34L50 87"],["撇","M48 56L35 72L19 81"]]},
        {g:"胆", sub:"dǎn · 胆小", strokes:[["撇","M21 22L24 27L22 55L18 69L11 80"],["横折钩","M26 23L35 22L38 24L39 75L37 78L28 75"],["横","M27 42L34 40"],["横","M25 54L34 52"],["竖","M47 32L50 36L53 59"],["横折","M52 35L70 30L76 32L74 51L71 55"],["横","M54 45L68 43"],["横","M55 56L70 54"],["横","M45 70L78 68L86 70"]]},
        {g:"肥", sub:"féi · 肥皂", strokes:[["撇","M20 20L24 24L23 50L19 64L11 79"],["横折钩","M26 21L36 19L39 22L38 73L37 75L28 71"],["横","M26 38L34 36"],["横","M25 52L33 51"],["横折","M51 28L73 25L76 27L70 39"],["竖","M60 29L62 31L59 41"],["横","M50 45L76 41"],["竖弯钩","M47 27L49 31L49 61L52 69L64 73L79 71L85 67L86 55"]]},
        {g:"皂", sub:"zào · 肥皂", strokes:[["撇","M44 10L47 13L37 26"],["竖","M29 26L32 28L38 50"],["横折","M35 29L49 25L63 24L65 27L63 35L59 46L57 46"],["横","M37 38L54 35"],["横","M39 48L57 44"],["横","M16 64L22 66L69 57L77 58"],["竖弯钩","M41 52L45 56L45 74L50 79L66 81L77 79L80 78L81 64"]]},
        {g:"泡", sub:"pào · 泡泡", strokes:[["点","M24 21L33 28"],["点","M17 40L25 47"],["提","M22 82L21 75L32 52"],["撇","M50 12L53 18L37 41"],["横折钩","M47 33L70 29L74 30L70 53L67 55L61 51"],["横折","M45 45L56 44L53 53"],["横","M44 58L57 56"],["竖弯钩","M40 44L42 47L42 72L44 76L50 80L66 81L79 78L83 75L83 61"]]},
        {g:"翔", sub:"xiáng · 飞翔", strokes:[["点","M24 18L30 26"],["撇","M44 13L46 16L36 28"],["横","M21 37L44 33"],["横","M22 48L41 45"],["横","M13 60L42 54"],["撇","M31 38L34 41L31 63L23 76L16 81"],["横折钩","M46 33L55 31L58 33L57 74L56 76L48 73"],["点","M45 42L51 47"],["提","M40 62L43 63L54 53"],["横折钩","M64 29L74 27L78 30L78 75L76 78L66 73"],["点","M62 39L70 46"],["提","M61 60L64 61L75 50"]]},
        {g:"诚", sub:"chéng · 诚信", strokes:[["点","M27 17L37 24"],["横折提","M12 42L18 42L28 38L32 38L29 68L42 59"],["横","M49 40L76 35"],["撇","M43 38L46 42L45 62L41 72L32 80"],["横折钩","M48 55L55 53L58 54L55 70L53 72L48 69"],["斜钩","M56 13L62 17L65 48L73 69L78 76L84 78L88 66"],["撇","M75 46L76 50L71 62L59 73"],["点","M70 19L77 25"]]},
        {g:"约", sub:"yuē · 约定", strokes:[["撇折","M31 17L34 21L23 42L35 42"],["撇折","M42 28L44 32L27 58L43 53"],["提","M18 73L23 74L44 63"],["撇","M57 15L60 18L59 23L46 43"],["横折钩","M54 37L73 33L77 36L76 60L72 75L67 80L58 74"],["点","M51 47L60 56"]]},
        {g:"定", sub:"dìng · 约定", strokes:[["点","M43 11L53 19"],["点","M26 26L27 30L23 44"],["横钩","M29 32L68 24L72 27L66 35"],["横","M35 43L60 39"],["竖","M45 45L48 48L48 65L50 70"],["横","M51 57L65 55"],["撇","M32 54L34 57L31 65L17 80"],["捺","M36 62L48 73L65 82L70 83L87 82"]]},
        {g:"守", sub:"shǒu · 守信", strokes:[["点","M48 10L56 18"],["点","M26 26L26 31L21 43"],["横钩","M29 29L73 23L78 27L70 35"],["横","M23 51L74 45L82 47"],["竖钩","M53 33L58 38L57 80L54 82L44 77"],["点","M34 56L40 64"]]},
        {g:"帽", sub:"mào · 帽子", strokes:[["竖","M17 34L20 38L19 56"],["横折钩","M22 35L39 33L41 35L40 52L33 50"],["竖","M26 13L31 19L29 84"],["竖","M46 20L49 22L53 40"],["横折","M52 20L76 19L78 21L73 39"],["横","M56 30L68 29"],["横","M57 38L68 38"],["竖","M50 47L52 51L51 81"],["横折","M54 48L70 46L74 49L73 84"],["横","M54 59L68 56"],["横","M54 67L68 65"],["横","M54 78L69 75"]]},
        {g:"圆", sub:"yuán · 圆圆", strokes:[["竖","M22 18L26 28L25 83"],["横折","M28 20L30 21L70 16L74 19L75 85"],["竖","M37 26L40 28L42 38"],["横折","M41 26L56 24L59 26L56 31"],["横","M43 35L60 34"],["竖","M38 41L40 44L39 62"],["横折","M41 42L59 40L59 61"],["撇","M46 46L50 49L47 65L42 71L35 74"],["点","M54 63L62 72"],["横","M27 81L71 77"]]},
        {g:"改", sub:"gǎi · 改变", strokes:[["横折","M22 30L40 26L42 29L37 41"],["横","M27 45L42 43"],["竖提","M20 44L24 48L24 67L40 58"],["撇","M56 13L60 18L47 42"],["横","M52 39L79 33"],["撇","M62 40L66 43L60 61L50 70L38 74"],["捺","M46 48L49 49L75 76L90 78"]]},
        {g:"变", sub:"biàn · 改变", strokes:[["点","M44 12L54 19"],["横","M24 28L69 23L76 25"],["竖","M40 29L42 31L41 50"],["竖","M55 27L57 29L57 49"],["撇","M32 35L24 50"],["点","M63 35L74 41L77 45"],["横撇","M33 57L58 54L60 56L59 59L47 75L37 80L24 83"],["捺","M37 62L65 82L84 84"]]},
        {g:"舒", sub:"shū · 舒服", strokes:[["撇","M35 11L38 14L30 30L20 42L10 50"],["点","M38 22L48 27"],["横","M28 38L45 36"],["横","M20 50L47 47"],["竖","M33 40L36 42L33 58"],["竖","M22 60L25 63L28 77"],["横折","M27 60L43 58L45 61L41 68"],["横","M29 71L46 71"],["横钩","M52 23L57 24L73 21L75 23L74 25L67 32"],["点","M59 31L68 38"],["横钩","M50 46L81 42L83 44L78 51"],["竖钩","M63 47L66 50L66 79L64 82L54 78"]]},
        {g:"服", sub:"fu · 舒服", strokes:[["撇","M22 20L25 24L23 49L20 62L11 78"],["横折钩","M27 21L36 20L39 22L38 71L37 74L28 70"],["横","M27 38L33 37"],["横","M26 52L33 51"],["横折钩","M53 20L68 18L71 19L66 35L64 36L57 32"],["竖","M47 18L50 21L51 30L49 80"],["横撇","M53 47L66 44L71 46L66 62L60 69L52 73"],["捺","M53 52L73 72L90 75"]]},
        {g:"段", sub:"duàn · 段落", strokes:[["撇","M38 12L40 16L29 26"],["竖","M23 23L27 27L27 37L26 82"],["横","M29 35L44 32"],["横","M29 48L43 45"],["提","M11 65L15 66L45 54"],["撇","M50 21L53 23L53 34L50 41L46 45"],["横折弯","M56 24L67 21L68 38L84 39"],["横撇","M49 50L66 47L69 50L67 57L59 70L51 75L39 78"],["捺","M48 55L74 78L89 80"]]},
        {g:"运", sub:"yùn · 运用", strokes:[["横","M49 25L70 21"],["横","M42 40L74 35L81 36"],["撇折","M60 41L57 42L50 56L53 59L71 56"],["点","M68 48L76 58L77 62"],["点","M28 15L38 23"],["横折折撇","M16 42L30 39L33 40L30 52L34 63L32 66"],["捺","M17 70L35 68L71 80L87 77"]]},
        {g:"用", sub:"yòng · 运用", strokes:[["撇","M27 19L30 22L31 26L29 50L24 68L18 78"],["横折钩","M34 20L65 17L71 20L72 74L70 78L60 74"],["横","M39 38L61 35"],["横","M38 51L63 50"],["竖","M46 22L50 25L49 75"]]},
        {g:"仿", sub:"fǎng · 仿写", strokes:[["撇","M34 14L38 19L35 25L22 45L12 55"],["竖","M29 39L29 81"],["点","M56 17L66 27"],["横","M42 41L79 34L87 35"],["横折钩","M60 48L69 49L73 52L68 69L61 80L51 73"],["撇","M62 42L59 43L48 63L34 73"]]},
        {g:"诗", sub:"shī · 古诗", strokes:[["点","M29 14L38 22"],["横折提","M11 42L30 37L29 68L41 59"],["横","M49 30L73 26"],["竖","M58 11L62 15L59 38"],["横","M40 43L79 37L86 38"],["横","M43 55L76 50L84 51"],["竖钩","M64 42L68 47L67 77L66 81L56 77"],["点","M46 60L54 68"]]},
      ]},
      {name:"四年级生字", grade:4, glyphs:[
        {g:"钱", sub:"qián · 钱塘江", strokes:[["撇","M33 14L36 18L30 29L12 54"],["横","M30 34L46 30"],["横","M24 45L42 43"],["横","M20 60L43 55"],["竖提","M29 48L32 50L32 75L44 66"],["横","M49 38L73 34"],["横","M46 50L78 45"],["斜钩","M51 15L56 18L62 51L73 74L81 80L85 63"],["撇","M73 51L74 55L66 66L58 73L47 79"],["点","M67 19L77 26"]]},
        {g:"潮", sub:"cháo · 潮水", strokes:[["点","M21 21L29 29"],["点","M16 37L23 43"],["提","M21 78L19 72L28 51"],["横","M34 28L54 25"],["竖","M42 16L45 18L41 37"],["竖","M31 38L34 42L36 56"],["横折","M36 41L48 37L52 37L54 39L51 51L48 52"],["横","M37 48L46 46"],["横","M38 55L47 53"],["横","M27 67L54 62"],["竖","M40 55L42 58L42 82"],["撇","M59 26L63 30L62 58L57 71L47 82"],["横折钩","M65 27L76 25L79 28L79 79L77 81L68 78"],["横","M66 44L73 41"],["横","M65 56L74 54"]]},
        {g:"壮", sub:"zhuàng · 壮观", strokes:[["点","M19 30L30 39"],["提","M14 66L19 65L35 51"],["竖","M34 16L38 21L36 83"],["横","M42 49L84 45"],["竖","M58 20L63 25L62 65L60 68"],["横","M45 72L73 69L81 70"]]},
        {g:"浪", sub:"làng · 浪花", strokes:[["点","M22 16L33 25"],["点","M17 38L25 45"],["提","M23 80L22 72L34 50"],["点","M51 10L61 16"],["横折","M47 25L63 22L68 25L63 47"],["横","M48 37L59 35"],["横","M48 49L60 46"],["竖提","M41 24L45 31L44 77L48 77L59 69"],["撇","M73 45L74 49L62 59"],["捺","M48 49L74 71L88 73"]]},
        {g:"亮", sub:"liang · 月亮", strokes:[["点","M45 12L54 18"],["横","M27 27L68 22L74 24"],["竖","M36 33L39 36L41 46"],["横折","M40 33L58 31L60 34L57 38"],["横","M43 44L61 42"],["点","M25 49L26 52L22 65"],["横钩","M28 54L70 47L75 51L69 59"],["撇","M39 58L41 62L40 73L35 80L28 84"],["横折弯钩","M44 59L57 58L56 76L58 81L63 84L71 84L79 82L82 70"]]},
        {g:"星", sub:"xīng · 星星", strokes:[["竖","M31 19L35 23L39 40"],["横折","M34 18L38 20L65 17L67 21L61 37"],["横","M40 30L56 27"],["横","M41 38L59 35"],["撇","M33 44L35 47L33 51L22 63"],["横","M35 53L68 49"],["横","M35 66L64 64"],["竖","M47 41L50 44L48 76"],["横","M16 81L22 83L46 78L65 78L78 78L86 82"]]},
        {g:"歌", sub:"gē · 诗歌", strokes:[["横","M23 22L50 19"],["竖","M21 31L26 42"],["横折","M24 31L35 30L36 32L33 37"],["横","M27 41L37 39"],["竖","M43 22L45 25L44 41"],["横","M11 50L16 51L49 47"],["竖","M19 57L21 59L24 70"],["横折","M23 58L32 56L34 58L31 63"],["横","M25 68L35 66"],["竖钩","M40 49L43 54L42 79L41 82L32 78"],["撇","M61 14L65 17L64 21L52 44"],["横钩","M59 38L76 33L78 36L71 44"],["撇","M59 46L62 49L58 64L53 71L46 76"],["捺","M63 58L78 75L91 77"]]},
        {g:"夜", sub:"yè · 夜空", strokes:[["点","M45 10L55 18"],["横","M23 30L68 23L76 24"],["撇","M35 33L37 37L34 43L14 63"],["竖","M32 49L33 54L32 83"],["撇","M55 31L57 34L55 39L46 51"],["横撇","M56 42L65 39L70 40L66 54L57 66L40 73"],["点","M52 48L60 52"],["捺","M42 52L46 53L72 76L89 77"]]},
        {g:"荚", sub:"jiá · 豆荚", strokes:[["横","M22 26L69 21L77 23"],["竖","M35 16L39 19L41 32"],["竖","M58 11L61 14L55 30"],["横","M33 40L64 36"],["点","M32 45L40 52"],["撇","M61 41L63 44L55 51"],["横","M18 59L72 54L79 56"],["撇","M44 31L49 35L48 54L45 67L35 77L19 83"],["捺","M50 59L67 80L82 84"]]},
        {g:"窗", sub:"chuāng · 窗台", strokes:[["点","M44 11L54 17"],["点","M26 22L27 26L22 38"],["横钩","M30 27L72 21L76 25L69 31"],["撇","M39 30L39 35L29 43"],["点","M56 29L65 37"],["撇","M46 37L48 40L41 50"],["竖","M29 50L32 55L32 85"],["横折","M35 54L63 47L68 49L68 88"],["撇","M46 53L47 55L45 57L38 64"],["横撇","M47 59L55 57L58 59L48 70L38 76"],["点","M45 64L59 74"],["横","M35 83L63 79"]]},
        {g:"希", sub:"xī · 希望", strokes:[["撇","M55 10L56 13L50 21L34 32"],["点","M36 15L56 23L64 29"],["横","M16 42L74 36L83 37"],["撇","M48 32L45 33L30 55L16 67"],["竖","M36 53L35 74"],["横折钩","M37 52L68 50L70 52L68 70L59 69"],["竖","M48 43L52 47L51 90"]]},
        {g:"蝙", sub:"biān · 蝙蝠", strokes:[["竖","M15 37L17 40L20 53"],["横折","M19 37L37 35L39 37L35 45"],["横","M21 51L39 48"],["竖","M24 18L29 21L26 61"],["横","M14 66L18 67L35 59"],["点","M34 54L38 61"],["点","M56 13L65 19"],["横折","M53 31L70 26L74 29L69 36"],["横","M51 43L67 39L74 39"],["撇","M47 27L50 31L45 56L39 70L30 81"],["竖","M49 52L50 78"],["横折钩","M49 52L75 48L79 50L79 76L78 78L70 75"],["横","M52 63L74 60"],["竖","M56 54L58 56L59 71"],["竖","M65 52L68 54L67 73"]]},
        {g:"蝠", sub:"fú · 蝙蝠", strokes:[["竖","M14 38L17 41L20 55"],["横折","M18 38L37 36L40 38L39 46"],["横","M21 52L40 49"],["竖","M24 18L29 23L27 63"],["横","M12 67L17 69L37 62"],["点","M36 55L40 66"],["横","M50 23L74 21"],["竖","M49 34L52 37L54 48"],["横折","M52 34L69 32L72 34L68 40"],["横","M55 44L74 43"],["竖","M42 53L46 58L49 80"],["横折","M47 54L49 55L79 52L81 54L76 83"],["横","M52 65L72 63"],["竖","M59 55L61 57L60 73"],["横","M51 75L74 74"]]},
        {g:"达", sub:"dá · 雷达", strokes:[["横","M42 41L75 37"],["撇","M52 16L57 20L54 49L50 59L39 66"],["点","M57 44L70 60L72 68"],["点","M24 18L34 27"],["横折折撇","M15 45L26 42L30 43L27 54L31 64L30 68"],["捺","M15 73L19 74L31 70L67 81L76 81L86 79"]]},
        {g:"科", sub:"kē · 科学家", strokes:[["撇","M48 20L42 19L23 29"],["横","M12 42L18 42L49 36"],["竖","M33 27L35 29L35 79"],["撇","M33 41L27 53L12 67"],["点","M37 44L45 50"],["点","M53 25L61 30"],["点","M52 38L60 43"],["横","M46 53L82 48L89 49"],["竖","M65 13L70 16L69 86"]]},
        {g:"家", sub:"jiā · 科学家", strokes:[["点","M45 10L54 16"],["点","M25 23L26 27L22 38"],["横钩","M29 26L34 27L70 21L75 24L68 32"],["横","M35 36L61 34"],["撇","M46 40L44 40L35 48L25 53"],["弯钩","M42 46L51 54L55 71L50 84L39 79"],["撇","M43 48L43 51L41 54L27 63"],["撇","M50 55L49 59L41 66L22 77"],["撇","M63 41L65 44L54 54"],["捺","M54 54L76 73L90 74"]]},
        {g:"机", sub:"jī · 飞机", strokes:[["横","M14 41L42 36"],["竖","M29 15L33 19L30 85"],["撇","M30 41L25 53L12 71"],["点","M36 48L42 53"],["撇","M47 35L51 38L49 61L44 72L37 79"],["横折弯钩","M53 36L63 32L66 34L63 61L65 70L70 75L77 78L86 76L87 61"]]},
        {g:"化", sub:"huà · 变化", strokes:[["撇","M36 16L39 20L34 29L13 55"],["竖","M29 41L32 50L30 80"],["撇","M71 26L73 31L65 40L41 59"],["竖弯钩","M49 18L53 23L51 59L54 73L64 76L80 74L83 72L83 59"]]},
        {g:"蝴", sub:"hú · 蝴蝶", strokes:[["竖","M12 39L15 41L18 54"],["横折","M17 40L33 37L35 40L31 47"],["横","M19 52L35 49"],["竖","M21 20L25 24L23 62"],["横","M11 67L15 68L32 62"],["点","M31 56L35 65"],["横","M40 40L59 37"],["竖","M47 15L51 20L46 51"],["竖","M37 52L40 55L42 68"],["横折","M42 53L54 52L55 54L51 62"],["横","M44 66L55 64"],["撇","M61 29L64 32L65 37L62 64L56 76L45 85"],["横折钩","M66 29L75 28L79 31L78 79L77 81L69 77"],["横","M67 47L73 46"],["横","M66 59L73 57"]]},
        {g:"蝶", sub:"dié · 蝴蝶", strokes:[["竖","M12 40L15 43L17 53"],["横折","M16 40L34 36L37 39L33 46"],["横","M19 52L37 48"],["竖","M22 18L26 24L23 62"],["横","M11 68L15 69L33 61"],["点","M32 56L37 64"],["横","M38 31L73 25L83 26"],["竖","M53 17L56 20L57 40"],["竖","M66 12L68 16L65 35"],["横","M58 38L69 37"],["竖弯","M43 21L47 26L48 46L71 44L76 45"],["横","M40 59L76 54L82 56"],["竖","M55 48L58 51L58 87"],["撇","M55 59L43 72L31 80"],["捺","M60 59L76 73L91 76"]]},
        {g:"躲", sub:"duǒ · 躲藏", strokes:[["撇","M33 10L35 13L26 25"],["竖","M23 25L26 29L24 54"],["横折钩","M28 26L38 23L41 26L40 78L39 81L29 77"],["横","M28 37L37 35"],["横","M28 46L37 44"],["横","M14 58L18 59L43 49"],["撇","M39 53L30 67L14 77"],["撇","M53 22L56 26L55 35L52 41L47 45"],["横折弯","M57 22L67 21L70 22L67 34L69 41L84 41"],["横","M46 57L75 53L82 54"],["竖","M59 46L62 49L62 86"],["撇","M59 58L54 67L44 76"],["捺","M64 57L78 73L90 77"]]},
        {g:"藏", sub:"cáng · 躲藏", strokes:[["横","M25 23L67 19L74 20"],["竖","M36 15L40 18L42 29"],["竖","M58 11L60 14L55 27"],["横","M37 40L69 34"],["撇","M31 36L34 41L32 62L28 74L22 83"],["竖弯","M21 37L24 40L23 49L31 47"],["横","M14 61L17 62L31 57"],["撇","M23 63L19 72L15 78"],["横","M42 46L55 45"],["竖","M48 48L48 53"],["横折","M42 57L52 54L55 56L52 60"],["横","M42 64L55 63"],["竖","M48 65L47 70"],["竖弯","M39 45L41 51L39 74L56 72"],["斜钩","M53 29L58 32L63 58L73 76L81 81L84 68"],["撇","M71 45L73 47L69 63L54 81"],["点","M67 25L75 31"]]},
        {g:"担", sub:"dān · 担心", strokes:[["横","M17 40L41 34"],["竖钩","M30 16L34 19L33 74L32 79L21 75"],["提","M11 65L15 65L38 48"],["竖","M46 33L49 38L52 58"],["横折","M51 36L67 31L74 33L71 50L68 54"],["横","M53 46L66 44"],["横","M54 55L67 52"],["横","M41 70L77 67L84 69"]]},
        {g:"爬", sub:"pá · 爬山虎", strokes:[["撇","M50 19L44 18L30 29"],["撇","M23 27L27 32L24 59L19 70L9 79"],["竖","M36 27L38 37L38 83"],["捺","M41 41L56 65L65 74L85 79"],["横折","M57 30L74 27L75 30L71 37"],["竖","M62 30L64 33L62 39"],["横","M57 43L76 40"],["竖弯钩","M53 29L55 32L55 48L59 54L70 57L77 55L80 52L80 44"]]},
        {g:"墙", sub:"qiáng · 墙上", strokes:[["横","M15 42L37 39"],["竖","M24 19L29 23L26 57"],["提","M12 64L16 65L36 54"],["横","M44 27L72 24"],["竖","M54 12L58 15L56 45"],["点","M42 35L49 42"],["撇","M70 29L72 32L63 40"],["横","M35 50L78 45L86 46"],["竖","M38 55L42 60L46 82"],["横折","M43 56L46 57L71 53L75 54L71 85"],["竖","M49 62L53 74"],["横折","M53 63L63 62L64 63L62 68"],["横","M55 72L65 70"],["横","M47 80L68 77"]]},
        {g:"住", sub:"zhù · 住宅", strokes:[["撇","M34 17L38 21L35 27L24 45L13 56"],["竖","M28 43L29 48L29 83"],["点","M52 18L64 26"],["横","M42 38L77 34"],["横","M43 57L74 55"],["竖","M57 39L59 41L60 46L58 72"],["横","M36 76L77 73L85 75"]]},
        {g:"宅", sub:"zhái · 住宅", strokes:[["点","M44 11L54 20"],["点","M28 28L28 32L23 45"],["横钩","M31 31L70 26L75 29L67 36"],["撇","M60 40L54 39L32 49"],["横","M23 64L66 56L73 57"],["竖弯钩","M43 47L47 51L47 75L51 80L65 82L81 79L83 78L83 64"]]},
        {g:"洞", sub:"dòng · 洞穴", strokes:[["点","M23 19L31 27"],["点","M17 36L25 42"],["提","M22 77L21 70L32 48"],["竖","M37 24L41 33L38 76"],["横折钩","M41 24L45 26L71 20L77 24L77 74L74 77L64 73"],["横","M49 36L67 34"],["竖","M46 47L48 50L50 62"],["横折","M49 47L63 46L65 48L61 55"],["横","M52 60L66 58"]]},
        {g:"穴", sub:"xué · 洞穴", strokes:[["点","M43 16L51 21L54 25"],["点","M26 33L26 38L21 51"],["横钩","M29 37L69 32L74 35L68 43"],["撇","M37 54L39 58L35 66L19 80"],["捺","M49 48L52 49L72 76L86 80"]]},
        {g:"修", sub:"xiū · 修建", strokes:[["撇","M31 15L34 19L31 26L12 51"],["竖","M25 39L27 48L25 79"],["竖","M34 38L37 41L36 63"],["撇","M51 11L54 14L50 22L40 33"],["横撇","M51 26L64 22L66 23L66 26L55 40L39 51"],["捺","M46 30L75 49L89 48"],["撇","M60 48L45 59"],["撇","M65 56L44 72"],["撇","M65 63L67 67L60 75L39 88"]]},
        {g:"建", sub:"jiàn · 修建", strokes:[["横折","M44 27L69 24L71 26L66 40"],["横","M37 37L77 32L85 33"],["横","M44 45L71 43"],["横","M44 53L71 51"],["横","M39 62L70 59L77 60"],["竖","M53 12L58 16L56 74"],["横折折撇","M16 30L33 28L25 47L31 46L35 48L27 68L14 79"],["捺","M15 59L23 61L46 74L66 83L87 82"]]},
        {g:"勤", sub:"qín · 勤劳", strokes:[["横","M16 27L53 23"],["竖","M25 17L29 20L30 36"],["竖","M42 11L44 14L39 31"],["横","M32 36L43 34"],["竖","M20 43L23 46L25 56"],["横折","M24 44L46 40L49 43L45 48"],["横","M27 54L49 51"],["横","M24 61L45 58"],["横","M24 68L46 65"],["竖","M33 37L36 40L34 73"],["提","M16 79L21 80L48 71"],["横折钩","M53 47L75 44L78 46L72 77L69 80L62 77"],["撇","M63 22L67 26L62 54L53 74L45 84"]]},
        {g:"盘", sub:"pán · 盘古", strokes:[["撇","M47 10L49 13L41 22"],["撇","M37 22L39 26L39 38L31 55"],["横折钩","M41 23L46 24L57 21L61 24L60 51L59 53L51 49"],["点","M45 28L51 31"],["横","M19 37L72 34L81 35"],["点","M44 39L51 44"],["竖","M27 61L30 63L34 75"],["横折","M33 62L67 59L70 62L64 73"],["竖","M42 63L45 74"],["竖","M54 61L56 63L53 74"],["横","M21 77L73 75L81 77"]]},
        {g:"巨", sub:"jù · 巨人", strokes:[["横","M35 22L37 24L72 20"],["横折","M35 41L61 38L65 41L62 50L59 51"],["横","M34 56L65 55"],["竖弯","M28 22L32 27L30 77L69 74L80 76"]]},
        {g:"创", sub:"chuàng · 创造", strokes:[["撇","M34 15L37 19L32 30L12 57"],["点","M38 26L49 35L52 40"],["横折钩","M28 47L41 45L44 47L41 63L32 59"],["竖弯钩","M24 47L26 51L26 70L29 76L39 79L49 76L50 75L51 62"],["竖","M59 33L62 37L62 62"],["竖钩","M72 15L76 18L76 76L74 80L63 75"]]},
        {g:"精", sub:"jīng · 精卫", strokes:[["点","M20 32L25 39"],["撇","M46 30L43 29L37 36"],["横","M15 48L43 43"],["竖","M29 16L34 21L31 84"],["撇","M30 47L27 57L14 74"],["点","M35 54L42 59"],["横","M49 27L76 23"],["横","M50 36L72 33"],["竖","M57 12L61 16L59 42"],["横","M44 46L78 41L85 42"],["竖","M50 51L53 58L50 83"],["横折钩","M55 52L68 50L71 52L72 79L70 83L62 79"],["横","M55 62L65 60"],["横","M54 70L66 68"]]},
        {g:"卫", sub:"wèi · 精卫", strokes:[["横折钩","M26 30L70 25L73 29L67 50L65 52L57 48"],["竖","M47 30L49 31L50 36L50 69L48 70"],["横","M19 74L25 76L75 72L81 74"]]},
        {g:"类", sub:"lèi · 人类", strokes:[["点","M33 20L41 27"],["撇","M64 15L65 18L56 25"],["横","M26 33L74 29"],["竖","M47 13L51 17L49 47"],["撇","M47 34L38 44L26 51"],["点","M56 37L67 44L70 49"],["横","M18 63L75 59L84 61"],["撇","M46 51L49 54L49 57L44 71L36 78L23 83"],["捺","M51 63L69 80L86 84"]]},
        {g:"惩", sub:"chéng · 惩罚", strokes:[["撇","M35 15L36 19L33 22L22 32"],["撇","M35 27L37 31L35 34L17 50"],["竖","M33 40L33 59"],["横","M45 22L70 21"],["竖","M55 25L58 27L56 49"],["横","M60 37L72 35"],["竖","M43 36L46 39L46 50"],["横","M39 53L73 50L80 51"],["点","M26 64L21 79"],["卧钩","M33 65L40 76L56 81L66 81L70 79L64 68"],["点","M46 59L54 66"],["点","M67 58L78 64L81 69"]]},
        {g:"罚", sub:"fá · 惩罚", strokes:[["竖","M28 18L32 22L35 34"],["横折","M31 17L70 15L73 18L67 30"],["竖","M44 19L46 28"],["竖","M55 17L57 20L54 27"],["横","M36 31L65 27"],["点","M31 37L41 44"],["横折提","M13 59L34 53L34 78L47 70"],["竖","M54 44L56 47L56 67"],["竖钩","M68 35L72 38L72 78L70 82L59 77"]]},
        {g:"雄", sub:"xióng · 英雄", strokes:[["横","M19 34L44 30"],["撇","M32 13L36 17L31 36L23 54L11 71"],["撇折","M35 44L37 48L29 66L42 61"],["点","M41 55L46 65"],["撇","M58 11L61 14L59 19L43 44"],["竖","M51 37L54 48L53 84"],["点","M65 20L73 27"],["横","M59 36L82 33"],["横","M61 47L81 44"],["横","M60 58L81 54"],["竖","M68 38L70 40L69 67"],["横","M56 72L79 68L87 69"]]},
        {g:"娲", sub:"wā · 女娲", strokes:[["撇点","M28 16L31 20L22 57L37 66L39 71"],["撇","M36 38L39 41L33 61L23 71L16 75"],["横","M10 46L14 48L35 42"],["竖","M46 21L50 24L53 38"],["横折","M52 21L71 20L73 22L68 30"],["横","M54 36L67 33L73 33"],["竖","M43 47L46 49L46 55L44 81"],["横折钩","M48 48L75 45L80 48L79 79L66 76"],["撇","M58 36L61 39L60 53L56 62L50 67"],["点","M62 58L72 67"]]},
        {g:"麻", sub:"má · 麻雀", strokes:[["点","M45 10L55 17"],["横","M34 25L41 26L72 21"],["撇","M27 23L30 28L27 53L19 71L12 81"],["横","M32 48L53 45"],["竖","M40 33L43 37L42 83"],["撇","M41 49L35 63L25 78"],["点","M45 53L50 58"],["横","M54 43L78 40"],["竖","M61 28L65 33L64 85"],["撇","M63 45L59 57L48 72"],["捺","M67 48L79 69L90 73"]]},
        {g:"雀", sub:"què · 麻雀", strokes:[["竖","M48 11L51 14L51 31"],["撇","M35 21L28 35"],["点","M64 18L72 23L76 28"],["撇","M67 27L62 27L40 47L15 61"],["竖","M34 48L37 51L38 59L36 88"],["点","M55 39L61 42"],["横","M44 49L70 46"],["横","M45 59L68 57"],["横","M44 68L69 66"],["竖","M53 51L56 55L55 76"],["横","M40 81L71 76L79 78"]]},
        {g:"猎", sub:"liè · 猎狗", strokes:[["撇","M35 16L37 20L34 27L26 38L17 44"],["弯钩","M20 24L31 34L36 50L36 64L34 76L31 78L22 73"],["撇","M32 42L28 53L12 69"],["横","M45 34L76 30"],["竖","M49 21L52 25L52 45"],["竖","M65 13L68 17L63 44"],["横","M41 49L76 44L84 46"],["竖","M47 57L49 65L48 80"],["横折","M51 57L67 55L70 56L70 83"],["横","M51 68L63 66"],["横","M51 78L62 75L65 76"]]},
        {g:"都", sub:"dū · 天都峰", strokes:[["横","M25 27L47 24"],["竖","M34 11L38 15L35 38"],["横","M14 42L21 43L56 37"],["撇","M58 21L54 22L29 54L10 70"],["竖","M29 50L31 56L31 76"],["横折","M34 52L44 49L48 51L48 78"],["横","M34 62L42 60"],["横","M33 73L39 71L43 72"],["横折折折钩","M67 29L75 25L78 27L72 42L79 49L83 57L80 64L70 59"],["竖","M59 26L63 29L63 32L63 89"]]},
        {g:"峰", sub:"fēng · 天都峰", strokes:[["竖","M21 21L25 24L23 51"],["竖弯","M12 43L14 46L15 57L32 49"],["竖","M33 38L35 41L34 54"],["撇","M51 11L53 14L51 18L38 33"],["横撇","M52 21L63 20L63 24L54 35L37 47"],["捺","M47 27L74 43L89 43"],["横","M44 50L67 48"],["横","M44 59L67 57"],["横","M34 69L70 65L78 66"],["竖","M51 42L55 45L55 88"]]},
        {g:"互", sub:"hù · 互相", strokes:[["横","M30 21L40 22L72 18"],["撇折","M44 24L47 26L47 29L35 56L55 54"],["横撇","M44 40L58 38L62 41L53 70L51 71"],["横","M15 75L21 77L76 72L85 75"]]},
        {g:"相", sub:"xiāng · 互相", strokes:[["横","M14 40L46 36"],["竖","M32 12L36 17L33 84"],["撇","M33 41L27 54L12 70"],["点","M37 48L45 56"],["竖","M52 30L55 34L55 43L54 76"],["横折","M57 31L72 29L76 32L76 78"],["横","M57 46L69 44"],["横","M57 59L69 57"],["横","M57 72L72 69"]]},
        {g:"鼓", sub:"gǔ · 鼓励", strokes:[["横","M19 31L50 26"],["竖","M33 16L36 19L34 37"],["横","M25 40L44 38"],["竖","M21 49L24 52L27 60"],["横折","M25 49L42 46L44 49L40 53"],["横","M28 59L45 55"],["点","M25 64L28 69"],["撇","M40 59L42 62L38 69"],["提","M16 76L21 77L50 67"],["横","M52 38L79 32"],["竖","M60 13L64 16L62 45L60 48"],["横撇","M51 51L65 48L70 49L61 71L52 78L43 80"],["捺","M51 57L73 77L89 80"]]},
        {g:"励", sub:"lì · 鼓励", strokes:[["横","M30 23L55 19"],["撇","M24 21L27 25L24 47L21 58L12 72"],["横","M30 40L54 36"],["横折钩","M41 49L48 50L51 53L47 68L41 75L33 68"],["撇","M37 42L40 44L35 57L20 73"],["横折钩","M55 44L59 45L79 40L83 42L77 74L73 79L66 73"],["撇","M68 16L71 21L67 49L60 67L50 82"]]},
        {g:"鹅", sub:"é · 白鹅", strokes:[["撇","M32 28L28 28L17 35"],["横","M14 45L46 39"],["竖钩","M23 34L25 36L25 69L24 73L16 70"],["提","M12 59L16 59L33 48"],["斜钩","M34 17L36 21L37 49L41 66L46 77L50 79L53 71"],["撇","M43 44L45 47L41 56L30 69"],["点","M42 24L48 30"],["撇","M62 14L63 17L57 26"],["横折钩","M58 31L69 26L73 28L71 44L70 45L64 41"],["点","M60 34L63 38"],["竖折折钩","M53 27L56 31L55 55L79 51L83 54L77 78L75 80L67 76"],["横","M49 67L69 64L75 65"]]},
        {g:"欺", sub:"qī · 欺负", strokes:[["横","M19 35L52 30"],["竖","M26 22L29 26L29 32L28 61"],["竖","M40 14L44 19L41 58"],["横","M31 44L38 43"],["横","M31 52L38 51"],["横","M12 64L17 65L51 60"],["撇","M32 70L15 83"],["点","M40 67L45 73"],["撇","M60 15L63 18L62 23L50 48"],["横钩","M59 38L75 35L76 37L70 45"],["撇","M58 46L61 49L58 65L51 76L44 80"],["捺","M62 59L76 78L89 81"]]},
        {g:"负", sub:"fu · 欺负", strokes:[["撇","M44 11L45 15L29 32"],["横钩","M45 20L56 19L60 20L49 33"],["竖","M31 35L35 41L33 68"],["横折","M36 35L61 32L63 34L65 36L65 67"],["撇","M45 40L50 44L46 71L39 79L25 85"],["点","M55 70L68 80L70 85"]]},
        {g:"演", sub:"yǎn · 表演", strokes:[["点","M24 19L32 26"],["点","M17 37L25 43"],["提","M22 79L21 73L31 51"],["点","M52 11L62 18"],["点","M39 25L40 27L36 40"],["横钩","M42 29L74 23L79 26L73 33"],["横","M48 36L67 34"],["竖","M39 46L42 50L46 66"],["横折","M43 46L72 44L74 46L70 65"],["横","M50 55L66 53"],["竖","M55 39L57 41L56 61"],["横","M47 65L66 63"],["撇","M52 72L35 84"],["点","M64 70L74 78L77 83"]]},
        {g:"紧", sub:"jǐn · 紧张", strokes:[["竖","M26 22L28 26L29 42"],["竖","M36 16L39 19L39 43"],["横撇","M52 19L65 17L69 18L62 32L49 39"],["捺","M49 24L73 42L85 43"],["撇折","M45 38L46 42L36 52L47 53"],["撇折","M58 43L58 46L38 63L61 61"],["点","M59 55L65 64"],["竖钩","M48 64L51 68L50 82L48 83L41 80"],["撇","M32 69L26 80"],["点","M62 68L70 75L74 81"]]},
        {g:"张", sub:"zhāng · 紧张", strokes:[["横折","M24 24L37 22L39 23L37 33L35 35"],["横","M27 40L40 37"],["竖折折钩","M22 37L25 42L22 52L35 51L38 53L36 69L32 78L29 80L21 74"],["撇","M69 23L71 27L58 39"],["横","M43 49L73 44L82 45"],["竖提","M50 18L54 22L53 78L65 69"],["捺","M56 49L76 69L88 71"]]},
        {g:"回", sub:"huí · 回忆", strokes:[["竖","M19 27L24 33L29 73"],["横折","M24 28L28 29L72 24L77 26L75 56L71 74"],["竖","M37 40L40 43L43 57"],["横折","M43 43L57 40L59 43L55 51"],["横","M44 56L59 54"],["横","M31 70L68 65"]]},
        {g:"忆", sub:"yì · 回忆", strokes:[["点","M19 38L15 54"],["点","M32 34L40 41"],["竖","M26 15L30 19L28 85"],["横折弯钩","M44 35L59 32L63 33L44 63L44 70L49 76L68 79L81 76L85 74L85 58"]]},
        {g:"陀", sub:"tuó · 陀螺", strokes:[["横折折折钩","M25 22L38 22L33 32L38 48L28 47"],["竖","M20 21L23 25L23 32L21 81"],["点","M56 15L66 22"],["点","M46 30L47 34L44 45"],["横钩","M50 35L76 29L79 31L73 40"],["撇","M69 45L71 49L55 61"],["竖弯钩","M50 45L53 49L52 72L56 77L69 79L81 77L83 76L83 63"]]},
        {g:"螺", sub:"luó · 陀螺", strokes:[["竖","M15 36L18 39L21 52"],["横折","M20 36L38 33L41 36L37 43"],["横","M22 49L41 46"],["竖","M26 17L30 22L27 59"],["横","M14 64L19 66L39 58"],["点","M37 52L43 61"],["竖","M44 19L47 22L51 37"],["横折","M48 19L75 16L78 20L71 34"],["横","M54 27L68 26"],["竖","M58 19L61 22L60 32"],["横","M52 34L70 32"],["撇折","M55 37L56 39L49 49L60 49"],["撇折","M68 39L69 42L52 60L72 58"],["点","M70 51L76 60"],["竖钩","M59 61L62 65L61 81L52 79"],["撇","M47 68L41 79"],["点","M72 67L80 74L82 79"]]},
        {g:"旋", sub:"xuán · 旋转", strokes:[["点","M30 19L39 27"],["横","M16 41L43 37"],["横折钩","M32 47L38 48L41 51L37 65L31 75L25 70"],["撇","M28 42L30 44L26 55L13 72"],["撇","M56 13L59 17L58 19L45 40"],["横","M54 31L75 28"],["横钩","M49 46L74 41L76 43L70 50"],["竖","M59 46L62 48L63 71"],["横","M64 59L74 56"],["撇","M49 56L51 59L48 66L36 82"],["捺","M52 65L72 79L89 81"]]},
        {g:"转", sub:"zhuǎn · 旋转", strokes:[["横","M18 31L43 27"],["撇折","M30 14L33 19L21 50L42 47"],["竖","M33 38L35 41L34 84"],["提","M13 65L18 66L42 56"],["横","M48 35L74 31"],["横","M43 50L76 44L84 46"],["竖折撇","M58 14L61 18L54 58L70 56L73 58L63 74"],["点","M54 69L65 79L68 86"]]},
        {g:"比", sub:"bǐ · 比赛", strokes:[["横","M29 47L45 43"],["竖提","M23 27L27 33L26 69L43 59"],["撇","M73 30L74 34L56 46"],["竖弯钩","M49 17L54 22L53 59L55 71L65 75L80 73L82 71L82 57"]]},
        {g:"赛", sub:"sài · 比赛", strokes:[["点","M45 9L54 15"],["点","M28 19L29 23L24 34"],["横钩","M31 21L70 17L74 20L69 28"],["横","M35 31L63 27"],["横","M34 39L64 35"],["竖","M41 25L43 28L43 42"],["竖","M54 22L56 25L53 41"],["横","M23 46L69 41L77 42"],["撇","M41 48L26 61L16 66"],["捺","M60 45L76 58L91 60"],["竖","M39 53L38 74"],["横折","M42 54L57 52L60 53L61 73"],["撇","M46 59L49 63L46 79L39 84L29 87"],["点","M55 75L63 82L65 87"]]},
        {g:"华", sub:"huá · 中华", strokes:[["撇","M37 14L39 18L37 22L19 42"],["竖","M34 31L34 54"],["撇","M68 17L70 21L68 23L46 40"],["竖弯钩","M51 14L54 18L52 36L55 47L64 49L77 47L79 35"],["横","M18 62L24 64L74 59L82 62"],["竖","M47 51L50 54L50 87"]]},
        {g:"崛", sub:"jué · 崛起", strokes:[["竖","M23 23L27 26L25 52"],["竖弯","M13 42L16 46L16 58L34 49"],["竖","M34 38L37 41L36 55"],["横折","M52 21L70 19L72 21L68 28"],["横","M51 33L73 32"],["撇","M46 19L49 24L43 56L34 74L24 86"],["竖弯","M50 48L52 51L51 60L73 54"],["竖","M74 43L77 47L76 60"],["竖","M60 39L64 43L61 74"],["竖弯","M47 67L49 71L49 79L74 74L77 75"],["竖","M77 64L80 67L80 83"]]},
        {g:"起", sub:"qǐ · 崛起", strokes:[["横","M25 33L49 29"],["竖","M35 13L39 16L36 42"],["横","M13 48L51 43"],["竖","M35 46L38 49L39 67"],["横","M40 57L50 55"],["撇","M26 52L28 56L23 66L11 78"],["捺","M29 62L46 73L65 81L86 79"],["横折","M58 32L72 31L72 38L69 41"],["横","M61 46L74 43"],["竖弯钩","M56 42L58 46L58 58L62 62L72 63L82 61L82 51"]]},
        {g:"志", sub:"zhì · 志向", strokes:[["横","M28 32L37 33L73 27"],["竖","M46 13L51 18L48 45"],["横","M34 48L61 46L67 47"],["点","M26 60L21 76"],["卧钩","M35 59L41 74L52 79L65 80L72 77L65 66"],["点","M46 55L54 63"],["点","M69 53L80 59L84 64"]]},
        {g:"李", sub:"lǐ · 李子", strokes:[["横","M29 26L71 23"],["竖","M47 11L50 15L50 42"],["撇","M47 27L34 41L19 49"],["捺","M52 28L72 43L88 45"],["横钩","M35 48L39 49L56 44L59 47L50 55"],["竖钩","M45 54L51 60L51 81L49 84L39 80"],["横","M15 64L76 59L86 61"]]},
        {g:"思", sub:"sī · 思考", strokes:[["竖","M26 20L30 25L37 49"],["横折","M32 21L62 17L68 18L70 21L65 42L64 46L60 45"],["横","M40 34L59 32"],["竖","M47 21L50 24L48 43"],["横","M38 48L60 44"],["点","M25 57L19 74"],["卧钩","M35 60L39 68L45 74L61 79L73 76L68 63"],["点","M47 53L56 60"],["点","M72 50L83 56L86 60"]]},
        {g:"考", sub:"kǎo · 思考", strokes:[["横","M36 26L61 24"],["竖","M46 11L50 15L47 38"],["横","M16 43L75 37L85 38"],["撇","M65 17L68 20L66 23L49 46L31 62L16 70"],["横","M49 54L61 50L69 50"],["竖折折钩","M47 52L44 63L60 61L65 64L62 76L58 83L56 84L47 80"]]},
        {g:"西", sub:"xī · 西门豹", strokes:[["横","M28 24L36 25L70 20"],["竖","M19 41L24 47L28 75"],["横折","M25 43L27 44L73 38L76 39L78 42L72 71L70 74L64 72"],["撇","M38 27L41 29L41 42L38 52L33 61"],["竖弯","M51 24L54 27L53 45L55 54L60 55L68 54"],["横","M30 73L38 71L65 70"]]},
        {g:"豹", sub:"bào · 西门豹", strokes:[["撇","M40 12L42 16L26 27"],["点","M19 33L24 37"],["点","M29 27L34 31"],["撇","M50 29L46 29L31 40L17 47"],["弯钩","M29 43L39 54L41 68L35 80L26 76"],["撇","M31 46L29 50L17 58"],["撇","M36 53L36 57L32 63L16 73"],["撇","M61 12L64 16L62 21L45 47"],["横折钩","M54 39L74 35L79 38L76 65L73 77L68 81L59 75"],["点","M52 50L61 60"]]},
        {g:"伯", sub:"bó · 河伯", strokes:[["撇","M34 15L38 19L34 26L25 41L13 55"],["竖","M31 37L30 81"],["撇","M59 18L63 21L53 38"],["竖","M44 38L48 43L51 77"],["横折","M50 39L71 36L77 39L74 81"],["横","M52 57L68 54"],["横","M53 75L70 72"]]},
        {g:"巫", sub:"wū · 巫婆", strokes:[["横","M34 24L70 22"],["竖","M47 28L50 29L51 33L50 67L48 70"],["撇","M33 39L35 42L31 52L20 63"],["点","M33 53L42 60"],["撇","M65 34L68 37L65 46L55 59"],["点","M66 50L74 56L76 61"],["横","M17 75L75 72L86 74"]]},
        {g:"婆", sub:"pó · 巫婆", strokes:[["点","M28 17L36 23"],["点","M23 29L30 34"],["提","M28 54L27 50L36 35"],["横钩","M48 27L71 21L73 23L68 29"],["撇","M43 23L45 27L43 39L35 54"],["竖","M55 11L58 14L56 33"],["横撇","M49 35L65 34L60 44L48 50"],["捺","M50 39L68 51L81 52"],["撇点","M45 53L46 56L38 70L61 80L70 87"],["撇","M58 58L60 61L58 66L50 77L41 81L31 82"],["横","M17 64L77 59L86 61"]]},
        {g:"灌", sub:"guàn · 灌溉", strokes:[["点","M23 19L32 26"],["点","M18 35L25 42"],["提","M21 79L20 72L30 50"],["横","M37 24L71 20L80 22"],["竖","M47 15L51 18L53 29"],["竖","M63 11L66 14L62 28"],["竖","M38 35L40 37L42 47"],["横折","M42 36L51 34L52 38L50 40"],["横","M44 44L54 42"],["竖","M59 31L64 42"],["横折","M63 32L73 30L74 33L72 36"],["横","M65 41L76 39"],["撇","M45 45L47 48L44 53L30 68"],["竖","M43 57L44 88"],["点","M57 42L63 48"],["横","M51 53L76 50"],["横","M52 62L73 60"],["横","M52 70L73 68"],["竖","M60 55L62 58L61 77"],["横","M47 80L75 77L82 78"]]},
        {g:"溉", sub:"gài · 灌溉", strokes:[["点","M19 19L26 27"],["点","M14 37L20 44"],["提","M19 78L17 71L27 51"],["横折","M35 27L46 25L49 28L46 47"],["横","M36 38L44 37"],["横","M36 48L44 47"],["竖提","M31 27L34 31L33 67L46 60"],["点","M43 54L50 63"],["横","M58 25L77 22"],["撇折","M53 35L56 37L54 47L75 43L83 44"],["撇","M63 27L66 33L59 62L50 75L40 81"],["竖弯钩","M66 54L68 57L67 74L70 78L79 79L85 76L86 64"]]},
        {g:"百", sub:"bǎi · 百姓", strokes:[["横","M18 24L76 20L84 22"],["撇","M44 24L47 27L39 42"],["竖","M31 42L34 46L33 76"],["横折","M36 43L59 40L65 43L65 71L64 74L58 73"],["横","M37 59L56 56"],["横","M36 74L59 71"]]},
        {g:"姓", sub:"xìng · 百姓", strokes:[["撇点","M30 16L34 20L24 59L40 68L43 73"],["撇","M38 40L41 43L37 60L30 70L19 76"],["横","M10 49L15 51L38 43"],["撇","M51 34L53 37L52 40L46 52"],["横","M53 44L78 40"],["横","M53 59L77 56"],["竖","M61 17L65 23L64 71L63 74"],["横","M45 77L82 74L88 76"]]},
        {g:"辞", sub:"cí · 修辞", strokes:[["撇","M46 20L40 19L20 32"],["横","M13 42L17 42L46 36"],["竖","M31 29L34 30L31 50"],["竖","M20 52L23 56L26 72"],["横折","M25 53L38 51L41 52L38 62"],["横","M28 68L44 65"],["点","M57 13L67 20"],["横","M52 29L77 25"],["点","M52 37L57 44"],["撇","M70 30L72 33L65 45"],["横","M48 49L81 46"],["横","M48 62L74 58L81 59"],["竖","M61 52L64 54L63 87"]]},
        {g:"解", sub:"jiě · 理解", strokes:[["撇","M33 11L35 14L32 20L18 34"],["横钩","M32 23L45 23L35 35"],["撇","M21 37L24 40L23 57L19 71L13 80"],["横折钩","M26 37L43 35L47 38L47 74L46 76L38 73"],["横","M27 49L42 46"],["横","M27 58L42 55"],["竖","M33 38L35 41L34 73"],["横折钩","M53 22L78 19L76 35L74 37L67 33"],["撇","M63 23L64 28L53 40"],["撇","M57 43L59 45L52 56"],["横","M58 51L79 48"],["横","M51 63L81 59L87 60"],["竖","M65 40L68 43L68 86"]]},
        {g:"瓜", sub:"guā · 瓜架", strokes:[["撇","M66 19L60 18L37 29"],["撇","M30 27L33 31L31 60L24 74L14 83"],["竖提","M45 28L49 31L48 75L60 68"],["点","M58 62L67 75"],["捺","M53 32L74 63L91 69"]]},
        {g:"架", sub:"jià · 瓜架", strokes:[["横折钩","M20 27L45 24L45 32L42 41L39 43L33 40"],["撇","M34 15L36 18L32 32L27 40L17 49"],["竖","M52 23L55 26L58 41"],["横折","M57 24L71 23L72 25L70 33L68 34"],["横","M59 39L73 37"],["横","M19 55L25 56L72 50L80 52"],["竖","M47 44L49 47L50 86"],["撇","M47 55L33 69L18 78"],["捺","M52 55L72 73L87 76"]]},
        {g:"鸭", sub:"yā · 鸡鸭", strokes:[["竖","M16 30L18 33L22 54"],["横折","M18 30L38 27L43 28L40 50"],["横","M25 41L36 39"],["横","M23 51L37 47"],["竖","M28 30L30 32L30 81"],["撇","M59 12L61 15L54 26"],["横折钩","M55 28L69 25L73 27L70 43L63 41"],["点","M58 34L62 37"],["竖折折钩","M50 27L52 31L52 56L78 52L82 55L77 79L74 81L65 77"],["横","M36 68L66 64L72 65"]]},
        {g:"独", sub:"dú · 独特", strokes:[["撇","M36 18L38 21L34 28L26 38L17 44"],["弯钩","M19 24L32 35L37 53L36 66L32 78L30 79L21 75"],["撇","M33 43L32 49L27 57L13 71"],["竖","M42 41L45 44L49 60"],["横折","M47 41L73 37L76 40L74 48L71 49"],["横","M51 57L70 52L76 53"],["竖","M56 20L60 23L60 26L60 67L58 69"],["横","M42 74L47 75L72 69"],["点","M69 61L77 71L79 78"]]},
        {g:"特", sub:"tè · 独特", strokes:[["撇","M22 27L25 30L24 33L15 49"],["横","M24 39L44 35"],["竖","M32 14L36 18L34 82"],["提","M13 62L19 63L41 49"],["横","M51 29L74 26"],["竖","M59 12L63 15L61 40"],["横","M43 44L79 39L87 40"],["横","M45 55L83 51"],["竖钩","M64 43L68 47L68 79L66 82L56 78"],["点","M47 62L54 70"]]},
        {g:"铃", sub:"líng · 铃铛", strokes:[["撇","M31 14L34 17L30 29L21 44L11 54"],["横","M32 30L46 27"],["横","M24 44L41 40"],["横","M19 58L41 53"],["竖提","M28 45L32 49L31 76L45 66"],["撇","M58 15L61 18L60 25L45 53"],["捺","M62 26L77 45L90 48"],["点","M57 44L63 49"],["横撇","M48 61L53 62L66 57L72 59L62 74"],["点","M54 71L63 80L66 86"]]},
        {g:"铛", sub:"dang · 铃铛", strokes:[["撇","M31 15L34 19L30 29L12 52"],["横","M30 33L45 29"],["横","M23 45L44 41"],["横","M19 58L44 54"],["竖提","M29 47L32 49L32 74L46 67"],["竖","M59 17L63 21L61 48"],["点","M48 34L56 42"],["撇","M77 26L79 29L69 39"],["横折","M48 51L76 48L79 51L74 68L76 70"],["横","M48 63L69 61"],["横","M48 75L77 73"]]},
        {g:"琴", sub:"qín · 琴弦", strokes:[["横","M27 18L48 15"],["横","M27 30L45 27"],["竖","M35 20L37 22L36 37"],["横","M22 42L27 43L46 36"],["横","M53 16L73 13"],["横","M53 26L71 24"],["竖","M60 18L62 19L61 35"],["横","M51 37L76 35"],["撇","M50 42L47 42L28 61L13 68"],["捺","M50 44L73 60L91 62"],["点","M44 53L51 60"],["横撇","M32 68L38 69L53 65L58 65L49 87"]]},
        {g:"弦", sub:"xián · 琴弦", strokes:[["横折","M21 24L37 21L38 24L33 34"],["横","M25 37L38 36"],["竖折折钩","M21 36L23 40L21 52L32 50L36 52L34 68L30 77L27 79L20 75"],["点","M55 15L65 23"],["横","M43 35L77 29L84 30"],["撇折","M57 35L59 38L48 55L61 54"],["撇折","M68 43L70 46L49 72L70 70"],["点","M66 61L76 72L78 78"]]},
        {g:"琥", sub:"hǔ · 琥珀", strokes:[["横","M17 30L38 26"],["横","M16 49L36 44"],["竖","M25 32L28 33L28 38L26 63"],["提","M13 69L18 70L38 60"],["竖","M55 13L59 16L57 30"],["横","M61 22L73 20"],["横钩","M47 33L74 30L76 31L71 38"],["撇","M42 33L45 37L41 63L34 76L23 85"],["横","M48 45L70 41"],["竖弯钩","M55 36L60 52L72 51L73 44"],["撇","M51 60L53 63L52 72L46 79L40 83"],["横折弯钩","M56 61L65 59L67 60L66 74L70 81L85 81L86 69"]]},
        {g:"珀", sub:"pò · 琥珀", strokes:[["横","M19 29L42 25"],["横","M20 48L42 44"],["竖","M28 31L31 33L31 40L31 61L29 63"],["提","M14 70L19 71L44 58"],["撇","M61 14L64 17L54 38"],["竖","M47 37L51 44L51 75"],["横折","M53 39L74 35L78 37L76 78"],["横","M54 55L68 53"],["横","M53 72L72 69"]]},
        {g:"脂", sub:"zhī · 松脂", strokes:[["撇","M22 21L25 26L24 53L20 67L12 80"],["横折钩","M27 22L36 21L39 24L39 74L38 77L28 73"],["横","M28 39L35 37"],["横","M26 52L35 50"],["撇","M76 22L72 22L56 31"],["竖弯钩","M51 15L54 18L54 34L57 41L67 42L77 40L78 29"],["竖","M50 51L53 54L52 80"],["横折","M55 52L71 50L75 53L74 74L73 77L69 74"],["横","M55 65L67 63"],["横","M55 77L68 74"]]},
        {g:"蝇", sub:"ying · 苍蝇", strokes:[["竖","M14 38L16 40L19 54"],["横折","M19 38L37 35L39 37L35 46"],["横","M20 52L39 49"],["竖","M24 17L28 23L25 61"],["横","M12 66L17 67L35 58"],["点","M35 54L40 64"],["竖","M45 21L48 23L51 37"],["横折","M50 21L68 19L70 21L66 29"],["横","M53 33L71 32"],["竖","M42 44L45 48L49 67"],["横折","M46 44L74 42L76 45L72 64"],["横","M52 54L67 52"],["横","M50 65L68 61"],["竖弯钩","M58 35L60 40L59 70L62 78L75 80L83 78L85 77L86 64"]]},
        {g:"恐", sub:"kǒng · 恐龙", strokes:[["横","M24 25L44 23"],["竖","M33 27L36 29L34 41"],["提","M20 47L25 48L44 39"],["撇","M49 19L52 22L50 37L47 45L38 53"],["横折弯钩","M55 21L63 18L67 19L66 37L72 48L79 51L80 40"],["点","M53 33L60 39"],["点","M26 61L20 77"],["卧钩","M34 62L41 73L54 79L64 79L69 77L63 66"],["点","M46 56L54 62"],["点","M69 56L78 61L82 66"]]},
        {g:"龙", sub:"lóng · 恐龙", strokes:[["横","M26 40L35 40L67 35"],["撇","M43 14L47 18L40 53L31 67L17 78"],["竖弯钩","M47 41L51 45L50 67L54 78L68 80L81 78L83 77L84 64"],["撇","M66 45L68 49L67 51L52 65L42 71"],["点","M63 19L74 27"]]},
        {g:"纳", sub:"nà · 纳米", strokes:[["撇折","M30 15L32 19L19 44L31 43"],["撇折","M38 29L40 32L25 57L39 52"],["提","M16 72L21 73L41 61"],["竖","M45 36L48 38L48 46L46 74"],["横折钩","M50 39L75 32L79 35L80 75L79 78L67 73"],["撇","M58 15L63 19L61 43L58 53L50 61"],["点","M63 47L72 57"]]},
        {g:"技", sub:"jì · 技术", strokes:[["横","M19 39L44 35"],["竖钩","M31 13L35 17L34 75L32 80L22 76"],["提","M11 66L16 66L41 48"],["横","M49 35L78 30"],["竖","M58 12L62 16L59 47"],["横撇","M46 51L65 47L70 48L65 62L60 69L52 75L42 78"],["捺","M48 56L73 77L91 81"]]},
        {g:"术", sub:"shù · 技术", strokes:[["横","M24 39L72 34"],["竖","M46 13L50 18L48 84"],["撇","M47 40L33 62L16 76"],["捺","M52 40L58 51L70 66L75 70L89 73"],["点","M62 16L72 24"]]},
        {g:"材", sub:"cái · 材料", strokes:[["横","M17 39L45 34"],["竖","M31 13L35 17L33 81"],["撇","M32 39L27 52L13 68"],["点","M37 45L45 51"],["横","M49 40L85 35"],["竖钩","M64 12L68 16L69 76L67 81L56 76"],["撇","M65 40L56 56L42 68"]]},
        {g:"料", sub:"liào · 材料", strokes:[["点","M21 28L28 36"],["撇","M45 25L47 27L41 34"],["横","M13 46L47 41"],["竖","M32 12L36 17L34 83"],["撇","M33 45L26 58L12 71"],["点","M37 54L45 59"],["点","M54 26L60 31"],["点","M52 38L59 43"],["横","M48 52L82 47L89 48"],["竖","M64 11L69 15L69 89"]]},
        {g:"活", sub:"huó · 生活", strokes:[["点","M26 19L36 27"],["点","M17 36L25 43"],["提","M23 80L22 73L34 51"],["撇","M64 15L66 20L45 32"],["横","M34 47L79 41L86 43"],["竖","M55 29L59 32L54 58"],["竖","M43 60L46 63L49 82"],["横折","M47 60L72 57L75 60L71 71L69 72"],["横","M51 78L67 75L74 76"]]},
        {g:"航", sub:"háng · 航天", strokes:[["撇","M35 15L38 17L32 30"],["撇","M24 31L27 35L27 57L24 69L17 82"],["横折钩","M29 32L39 30L42 33L42 77L40 79L31 75"],["点","M32 40L36 45"],["横","M10 56L15 58L39 50"],["点","M32 59L36 64"],["点","M59 15L69 24"],["横","M51 37L81 32"],["撇","M52 48L55 51L54 63L52 71L45 77"],["横折弯钩","M58 49L66 47L69 49L66 68L68 75L73 79L80 80L86 78L87 64"]]},
        {g:"祖", sub:"zǔ · 祖国", strokes:[["点","M31 14L40 21"],["横撇","M14 39L19 40L38 36L28 54L11 70"],["竖","M32 52L33 83"],["点","M38 49L45 54"],["竖","M50 27L53 34L52 69"],["横折","M54 28L70 25L73 28L72 65L70 67"],["横","M56 44L66 42"],["横","M56 56L66 54"],["横","M41 72L79 69L87 70"]]},
        {g:"国", sub:"guó · 祖国", strokes:[["竖","M25 19L27 23L28 30L25 81"],["横折","M31 25L68 18L75 21L77 83"],["横","M38 35L63 32"],["横","M37 50L61 48"],["竖","M47 36L49 39L50 45L48 62"],["横","M33 65L60 62L67 63"],["点","M62 51L70 57"],["横","M28 79L72 75"]]},
        {g:"情", sub:"qíng · 情感", strokes:[["点","M19 36L15 52"],["点","M32 29L40 36"],["竖","M25 12L30 17L28 82"],["横","M47 23L74 20"],["横","M48 33L70 30"],["竖","M56 10L59 13L57 39"],["横","M36 44L81 38L88 39"],["竖","M48 49L50 51L50 58L47 84"],["横折钩","M53 52L66 48L70 50L70 81L68 85L60 81"],["横","M52 60L63 59"],["横","M52 69L64 68"]]},
        {g:"感", sub:"gǎn · 情感", strokes:[["横","M33 29L66 24"],["撇","M26 28L30 31L29 48L22 60L13 67"],["横","M36 40L51 37"],["竖","M33 47L35 49L37 59"],["横折","M37 47L47 45L49 47L46 52"],["横","M38 57L50 55"],["斜钩","M47 11L51 14L57 37L68 54L76 61L81 61L83 50"],["撇","M68 32L70 35L65 47L52 59"],["点","M62 13L70 20"],["点","M29 69L25 83"],["卧钩","M35 67L42 78L54 83L68 82L63 71"],["点","M47 63L55 69"],["点","M67 65L78 74"]]},
        {g:"绿", sub:"lǜ · 绿色", strokes:[["撇折","M29 15L31 19L19 41L31 40"],["撇折","M37 28L39 32L23 55L37 52"],["提","M15 70L20 70L39 59"],["横折","M48 23L66 20L69 22L66 34L63 38"],["横","M46 32L62 31"],["横","M42 42L76 38L82 40"],["竖钩","M55 43L60 47L59 76L58 80L47 76"],["点","M42 51L50 57"],["提","M35 72L40 72L52 61"],["撇","M76 50L73 49L64 57"],["捺","M62 56L78 73L90 76"]]},
        {g:"桦", sub:"huà · 白桦", strokes:[["横","M13 39L40 34"],["竖","M27 14L32 19L29 83"],["撇","M28 40L22 54L11 69"],["点","M33 46L41 54"],["撇","M50 19L52 22L51 24L40 39"],["竖","M49 33L50 52"],["撇","M75 20L76 24L56 40"],["竖弯钩","M60 16L64 20L62 37L65 46L73 48L82 47L84 45L84 36"],["横","M39 63L77 59L85 61"],["竖","M57 51L61 54L60 88"]]},
        {g:"晴", sub:"qíng · 天晴", strokes:[["竖","M16 24L19 32L18 70"],["横折","M21 25L30 24L33 25L33 71"],["横","M21 46L29 44"],["横","M21 67L30 65"],["横","M46 24L73 20"],["横","M48 34L69 31"],["竖","M55 10L59 13L57 40"],["横","M38 44L80 39L86 40"],["竖","M47 50L50 57L46 84"],["横折钩","M51 50L66 48L69 51L70 82L68 85L59 81"],["横","M52 61L62 59"],["横","M51 70L63 69"]]},
        {g:"径", sub:"jìng · 小径", strokes:[["撇","M34 15L36 19L33 24L18 38"],["撇","M33 33L35 37L32 43L10 66"],["竖","M28 52L30 57L29 84"],["横撇","M46 27L64 24L68 25L58 39L44 50"],["点","M62 39L72 44L78 50"],["横","M46 56L72 54"],["竖","M57 58L59 61L57 75"],["横","M37 78L78 75L85 77"]]},
        {g:"土", sub:"tǔ · 泥土", strokes:[["横","M30 46L39 46L70 42"],["竖","M46 18L50 22L51 24L49 68L47 70"],["横","M17 75L22 76L76 70L85 72"]]},
        {g:"性", sub:"xìng · 性格", strokes:[["点","M18 40L14 58"],["点","M32 33L40 39"],["竖","M25 15L30 19L28 86"],["撇","M48 28L50 31L49 37L39 50"],["横","M49 42L78 37"],["横","M50 59L74 56"],["竖","M59 15L63 21L60 73"],["横","M38 78L79 74L87 76"]]},
        {g:"格", sub:"gé · 性格", strokes:[["横","M16 38L43 34"],["竖","M27 12L32 16L29 83"],["撇","M29 40L24 51L11 68"],["点","M33 46L40 52"],["撇","M55 13L58 16L56 21L43 41"],["横撇","M55 29L65 26L70 27L56 48L38 63"],["捺","M50 36L75 54L91 55"],["竖","M45 62L48 66L51 81"],["横折","M50 62L70 61L72 63L67 74"],["横","M53 79L66 76L73 77"]]},
        {g:"贪", sub:"tān · 贪玩", strokes:[["撇","M47 10L49 14L39 27L15 41"],["捺","M51 17L73 32L89 34"],["点","M47 26L52 30"],["横钩","M36 39L41 40L55 35L57 37L50 47"],["竖","M35 49L38 53L38 72"],["横折","M40 50L60 48L62 50L60 71"],["撇","M46 54L50 58L46 77L38 82L26 85"],["点","M54 75L64 81L68 86"]]},
        {g:"玩", sub:"wán · 贪玩", strokes:[["横","M20 27L42 23"],["横","M19 46L39 41"],["竖","M28 29L31 31L28 61"],["提","M15 68L20 68L41 57"],["横","M49 24L71 20"],["横","M43 42L72 36L79 37"],["撇","M50 46L52 49L47 62L38 72L30 78"],["竖弯钩","M59 41L62 43L62 67L66 74L76 76L84 74L86 72L87 59"]]},
        {g:"温", sub:"wēn · 温柔", strokes:[["点","M24 18L33 25"],["点","M16 35L25 42"],["提","M20 79L19 71L31 48"],["竖","M40 22L43 25L47 45"],["横折","M45 23L68 21L70 23L65 42"],["横","M48 33L61 31"],["横","M49 42L62 39"],["竖","M37 54L40 57L44 73"],["横折","M41 54L72 51L74 54L71 68L69 70"],["竖","M51 55L52 72"],["竖","M60 53L62 57L59 71"],["横","M31 75L76 72L85 73"]]},
        {g:"柔", sub:"róu · 温柔", strokes:[["横钩","M33 16L37 17L59 13L61 16L52 24"],["点","M45 23L52 28"],["横钩","M24 34L70 28L72 30L65 38"],["竖钩","M50 34L54 37L53 46L50 49L44 46"],["撇","M51 32L34 46L25 50"],["横","M19 62L74 57L82 59"],["竖","M48 54L50 57L50 88"],["撇","M47 61L35 73L19 81"],["捺","M52 61L70 76L85 78"]]},
        {g:"可", sub:"kě · 可爱", strokes:[["横","M17 25L22 26L79 19L86 22"],["竖","M27 37L30 41L33 56"],["横折","M32 37L47 36L49 38L44 48"],["横","M35 53L50 51"],["竖钩","M60 23L64 26L64 73L61 79L51 74"]]},
        {g:"雏", sub:"chú · 鸡雏", strokes:[["撇","M30 18L32 22L30 26L17 41"],["横钩","M29 33L40 32L33 44"],["横折","M19 48L37 45L41 47L42 49L38 64L36 65"],["横","M17 59L35 57"],["横","M17 71L41 69"],["撇","M56 13L59 16L57 21L44 42"],["竖","M51 37L53 47L51 83"],["点","M63 20L73 27"],["横","M57 35L80 32"],["横","M58 48L78 44"],["横","M58 58L78 55"],["竖","M65 37L68 41L66 68"],["横","M55 71L79 68L87 70"]]},
        {g:"高", sub:"gāo · 高傲", strokes:[["点","M43 10L52 16"],["横","M25 26L69 21L76 23"],["竖","M36 32L39 35L41 45"],["横折","M39 32L57 29L59 32L55 38"],["横","M43 43L60 41"],["竖","M22 52L26 60L25 81"],["横折钩","M28 53L75 49L77 52L75 79L73 82L63 78"],["竖","M36 60L39 63L42 74"],["横折","M41 60L57 59L60 61L59 68"],["横","M43 72L60 71"]]},
        {g:"步", sub:"bù · 步态", strokes:[["竖","M48 14L52 17L49 39"],["横","M55 26L72 22"],["竖","M32 23L36 27L37 40"],["横","M17 45L78 37L85 38"],["竖","M49 43L52 45L51 69"],["撇","M37 49L32 65"],["撇","M67 46L69 51L56 70L45 80L26 89"]]},
        {g:"态", sub:"tài · 步态", strokes:[["横","M27 34L64 28L73 29"],["撇","M46 13L50 18L45 40L37 50L24 56"],["捺","M50 33L68 52L81 54"],["点","M43 48L52 53"],["点","M26 64L21 79"],["卧钩","M34 65L42 77L56 81L69 79L63 67"],["点","M45 58L53 66"],["点","M68 60L78 65L81 70"]]},
        {g:"芒", sub:"máng · 光芒", strokes:[["横","M22 31L71 26L79 28"],["竖","M36 19L40 22L42 38"],["竖","M60 13L64 16L57 38"],["点","M45 41L54 48"],["横","M17 57L74 51L82 53"],["竖弯","M32 58L37 61L36 80L67 76L76 78"]]},
        {g:"溶", sub:"róng · 溶洞", strokes:[["点","M21 19L30 26"],["点","M16 36L23 42"],["提","M21 80L19 73L30 49"],["点","M49 12L59 19"],["点","M38 26L39 30L36 39"],["横钩","M42 28L44 29L70 25L74 28L69 34"],["撇","M45 38L46 40L38 50"],["点","M59 37L70 44"],["撇","M56 48L39 66L28 74"],["捺","M57 50L75 63L91 65"],["竖","M40 68L44 70L47 85"],["横折","M46 67L65 65L67 68L62 77"],["横","M48 82L69 80"]]},
        {g:"钟", sub:"zhōng · 石钟乳", strokes:[["撇","M32 13L35 17L32 23L22 39L11 51"],["横","M31 31L45 27"],["横","M24 42L43 38"],["横","M20 56L44 51"],["竖提","M29 44L33 48L32 71L44 65"],["竖","M46 35L50 39L53 55"],["横折","M51 35L79 32L82 35L78 45L76 46"],["横","M54 51L81 50"],["竖","M60 15L65 18L64 85"]]},
        {g:"乳", sub:"rǔ · 石钟乳", strokes:[["撇","M47 17L42 16L22 24"],["点","M19 30L26 37"],["点","M31 27L36 32"],["撇","M52 25L49 25L42 33"],["横钩","M23 43L27 44L42 39L44 41L38 50"],["竖钩","M33 50L37 53L40 59L40 75L36 81L27 77"],["提","M15 64L20 66L49 53"],["竖弯钩","M55 19L60 24L58 64L60 77L70 81L83 80L86 78L86 64"]]},
        {g:"泉", sub:"quán · 泉水", strokes:[["撇","M47 10L50 13L39 26"],["竖","M31 27L34 30L39 48"],["横折","M36 27L63 25L65 28L60 44L57 46"],["横","M39 38L55 35"],["横","M40 47L57 44"],["竖钩","M44 48L49 51L48 80L46 83L37 79"],["横撇","M19 57L35 56L38 57L28 73L15 81"],["撇","M68 45L70 49L57 58"],["捺","M51 55L74 75L89 77"]]},
        {g:"萤", sub:"yíng · 萤火虫", strokes:[["横","M23 27L70 23L78 25"],["竖","M35 17L39 20L41 34"],["竖","M59 12L62 16L56 34"],["点","M25 39L25 43L21 56"],["横钩","M28 41L69 37L73 38L76 41L69 48"],["竖","M30 54L34 57L37 69"],["横折","M33 53L36 54L62 51L65 54L61 61"],["横","M38 67L60 63L66 64"],["竖","M45 44L49 47L47 76"],["横","M25 80L30 82L66 75"],["点","M64 69L73 84"]]},
        {g:"奋", sub:"fèn · 勤奋", strokes:[["横","M26 34L34 35L70 29"],["撇","M46 12L49 16L39 43L30 54L14 62"],["捺","M53 34L75 54L90 57"],["竖","M29 57L33 61L37 82"],["横折","M34 57L37 58L60 54L63 55L64 57L61 78L60 81L55 77"],["横","M39 69L57 67"],["竖","M45 58L48 62L46 77"],["横","M38 80L51 78L54 79"]]},
        {g:"晚", sub:"wǎn · 夜晚", strokes:[["竖","M15 26L18 34L17 71"],["横折","M20 28L29 26L32 28L31 71"],["横","M20 48L27 46"],["横","M19 68L29 65"],["撇","M53 13L54 16L53 20L40 34"],["横钩","M51 25L64 24L55 38"],["竖","M38 40L40 44L43 58"],["横折","M43 41L70 37L72 40L69 48L66 49"],["横","M44 56L66 52L71 53"],["撇","M52 42L55 44L50 65L44 74L31 82"],["竖弯钩","M57 58L59 61L59 77L65 82L75 82L84 79L85 65"]]},
        {g:"杵", sub:"chǔ · 铁杵", strokes:[["横","M15 39L42 35"],["竖","M28 13L33 18L30 82"],["撇","M30 40L23 54L11 67"],["点","M34 46L40 52"],["撇","M56 13L59 17L58 22L45 42"],["横","M54 34L79 30"],["横","M44 52L80 48L87 50"],["竖","M61 37L65 40L64 88"]]},
        {g:"磨", sub:"mó · 磨针", strokes:[["点","M46 9L55 15"],["横","M33 22L40 23L72 18"],["撇","M27 21L30 24L27 52L21 69L13 80"],["横","M36 37L52 35"],["竖","M43 27L45 30L45 53"],["撇","M43 38L32 51"],["点","M48 41L51 45"],["横","M57 34L74 31"],["竖","M63 24L65 27L65 52"],["撇","M63 36L54 48"],["捺","M67 35L75 45L81 46"],["横","M37 59L68 56"],["撇","M43 62L44 64L39 71L24 83"],["竖","M44 70L46 86"],["横折","M45 71L67 67L70 70L65 78"],["横","M48 81L70 81"]]},
        {g:"针", sub:"zhēn · 磨针", strokes:[["撇","M35 12L38 16L33 26L13 51"],["横","M34 30L50 26"],["横","M26 42L46 38"],["横","M21 56L47 51"],["竖提","M32 44L35 46L35 71L49 64"],["横","M49 45L79 40L86 41"],["竖","M61 15L67 18L66 87"]]},
        {g:"毅", sub:"yì · 毅力", strokes:[["点","M34 12L42 18"],["横","M23 27L47 23"],["点","M27 32L30 37"],["撇","M40 27L42 29L38 38"],["横","M17 43L47 39"],["撇","M31 45L14 58"],["弯钩","M27 52L35 58L38 68L34 81L26 77"],["撇","M28 54L29 56L25 60L15 66"],["撇","M33 58L33 62L27 68L16 76"],["撇","M42 45L43 47L35 54"],["点","M41 57L47 64"],["撇","M54 23L57 26L56 37L50 46"],["横折折","M58 23L67 22L70 23L68 34L70 39L84 40"],["横撇","M52 52L68 50L66 62L61 71L45 78"],["捺","M51 57L75 80L89 82"]]},
        {g:"来", sub:"lái · 雨来", strokes:[["横","M32 28L68 25"],["点","M32 36L40 43"],["撇","M63 31L64 34L55 42"],["横","M20 52L72 48L80 50"],["竖","M45 13L50 17L48 87"],["撇","M47 52L32 69L18 76"],["捺","M52 52L72 74L87 78"]]},
        {g:"游", sub:"yóu · 游泳", strokes:[["点","M23 18L31 25"],["点","M16 34L23 40"],["提","M20 74L19 67L29 46"],["点","M41 16L48 23"],["横","M31 35L53 31"],["横折钩","M43 43L50 46L45 66L41 71L33 66"],["撇","M39 37L42 39L38 49L25 67"],["撇","M62 13L65 16L63 21L55 34"],["横","M61 29L80 25"],["横钩","M55 39L72 36L73 38L67 47"],["竖钩","M63 46L67 52L68 61L67 76L65 80L56 76"],["横","M52 56L81 52L88 54"]]},
        {g:"泳", sub:"yǒng · 游泳", strokes:[["点","M23 21L33 29"],["点","M15 37L23 43"],["提","M20 78L19 71L28 53"],["点","M49 13L59 20"],["横折钩","M42 33L53 31L57 33L56 79L54 82L43 78"],["横撇","M30 48L47 48L38 66L27 76"],["撇","M72 31L74 35L60 48"],["捺","M59 49L75 67L91 71"]]},
        {g:"敌", sub:"dí · 敌人", strokes:[["撇","M46 20L40 20L21 31"],["横","M12 42L46 37"],["竖","M31 28L35 30L32 53"],["竖","M21 55L24 58L27 75"],["横折","M26 57L40 54L42 55L38 65"],["横","M28 70L38 67L43 67"],["撇","M56 15L59 19L48 43"],["横","M55 36L80 32"],["撇","M64 37L67 40L61 61L53 70L43 76"],["捺","M48 48L51 50L73 75L88 79"]]},
        {g:"男", sub:"nán · 男子汉", strokes:[["竖","M28 19L33 23L38 43"],["横折","M33 19L69 17L72 21L64 41"],["横","M41 30L60 28"],["竖","M47 20L50 23L49 38"],["横","M40 42L62 38"],["横折钩","M25 56L30 57L69 51L70 57L64 79L59 82L51 77"],["撇","M46 44L49 48L40 68L31 77L19 82"]]},
        {g:"汉", sub:"hàn · 男子汉", strokes:[["点","M26 17L35 25"],["点","M17 34L26 41"],["提","M23 80L22 73L35 48"],["横撇","M38 32L43 33L63 29L67 31L62 48L55 61L46 70L31 78"],["捺","M39 42L69 73L89 78"]]},
        {g:"立", sub:"lì · 独立", strokes:[["点","M42 17L54 24"],["横","M30 40L38 41L71 35"],["点","M34 50L41 62"],["撇","M58 44L61 48L52 70"],["横","M16 76L22 77L62 71L77 72L85 75"]]},
        {g:"成", sub:"chéng · 成长", strokes:[["横","M33 39L37 39L67 32"],["撇","M26 37L29 41L27 64L23 73L14 81"],["横折钩","M32 56L42 52L45 54L41 72L40 73L34 69"],["斜钩","M45 11L50 15L53 41L66 69L76 79L83 82L87 68"],["撇","M68 44L70 47L65 61L49 75"],["点","M62 17L72 22"]]},
        {g:"鞋", sub:"xié · 鞋子", strokes:[["横","M17 30L49 26"],["竖","M23 19L27 21L29 40"],["竖","M40 12L42 16L38 34"],["横","M31 38L42 36"],["竖","M19 47L22 51L25 61"],["横折","M23 48L42 44L45 46L42 53"],["横","M26 60L46 56"],["横","M12 69L49 64"],["竖","M31 39L33 42L33 86"],["横","M54 35L77 32"],["竖","M62 13L66 17L63 45"],["横","M51 49L77 45L84 46"],["横","M54 61L77 59"],["竖","M62 49L65 52L63 72"],["横","M46 76L81 73L88 74"]]},
        {g:"暖", sub:"nuǎn · 温暖", strokes:[["竖","M17 24L20 32L19 70"],["横折","M22 25L30 23L34 25L33 70"],["横","M21 46L29 44"],["横","M21 67L30 64"],["撇","M70 16L65 15L46 23"],["点","M44 27L50 35"],["点","M55 26L59 31"],["撇","M73 20L75 24L66 31"],["横","M46 41L71 37"],["横","M39 51L70 47L80 47"],["撇","M52 43L54 46L46 64L38 75L30 82"],["横撇","M51 59L66 56L67 58L66 64L58 76L41 82"],["捺","M49 64L74 81L89 82"]]},
        {g:"战", sub:"zhàn · 战场", strokes:[["竖","M27 20L31 23L30 54"],["横","M34 38L48 34"],["竖","M17 56L19 59L24 77"],["横折","M22 59L42 55L44 57L41 66L39 68"],["横","M25 74L38 71L45 71"],["横","M47 44L73 37"],["斜钩","M51 16L57 19L62 50L71 71L77 78L82 80L87 65"],["撇","M76 44L77 48L68 63L59 71L47 78"],["点","M68 20L77 26"]]},
        {g:"场", sub:"chǎng · 战场", strokes:[["横","M18 42L41 39"],["竖","M28 18L32 22L31 56L30 59"],["提","M15 65L21 66L43 54"],["横折折折钩","M43 22L49 23L63 20L66 21L51 44L79 41L82 43L79 63L73 76L69 79L60 74"],["撇","M53 47L54 49L49 58L35 70"],["撇","M65 44L67 47L61 59L52 71L42 79"]]},
        {g:"牺", sub:"xī · 牺牲", strokes:[["撇","M23 28L26 30L23 38L14 51"],["横","M25 40L43 35"],["竖","M31 13L35 18L34 85"],["提","M13 64L18 64L42 50"],["横","M49 32L79 29"],["竖","M43 47L47 52L50 77"],["横折","M49 49L77 45L82 46L79 79"],["撇","M56 35L58 36L59 48L53 64"],["竖弯","M65 33L68 35L67 57L70 60L76 61"],["横","M52 74L76 71"]]},
        {g:"牲", sub:"shēng · 牺牲", strokes:[["撇","M22 31L25 34L23 38L13 52"],["横","M23 42L44 38"],["竖","M31 14L35 19L32 85"],["提","M12 67L16 68L41 52"],["撇","M50 32L52 35L51 39L44 51"],["横","M52 43L77 39"],["横","M51 57L76 55"],["竖","M61 16L65 19L62 71"],["横","M41 75L79 71L88 72"]]},
        {g:"挑", sub:"tiāo · 挑山工", strokes:[["横","M18 40L42 36"],["竖钩","M30 14L34 18L32 73L30 78L21 74"],["提","M11 66L15 66L38 49"],["撇","M51 28L54 31L53 56L48 68L39 78"],["点","M43 43L48 47"],["提","M38 60L42 60L51 53"],["竖弯钩","M62 17L66 21L64 49L66 70L75 76L85 76L87 74L88 63"],["撇","M76 33L78 36L71 45"],["点","M70 52L77 56L80 60"]]},
        {g:"工", sub:"gōng · 挑山工", strokes:[["横","M31 29L39 30L72 25"],["竖","M48 31L52 34L50 63L48 64"],["横","M15 68L22 70L79 65L87 68"]]},
        {g:"泰", sub:"tài · 泰山", strokes:[["横","M32 24L67 20"],["横","M33 34L63 31"],["横","M23 46L68 40L75 42"],["撇","M46 11L49 15L41 43L31 56L15 66"],["捺","M57 44L76 59L91 62"],["竖钩","M45 52L49 56L49 80L48 82L38 78"],["点","M34 59L41 64"],["提","M26 76L30 76L42 68"],["撇","M60 55L62 58L55 63"],["点","M57 69L67 76L69 81"]]},
        {g:"汗", sub:"hàn · 汗水", strokes:[["点","M26 15L36 23"],["点","M18 32L26 40"],["提","M23 76L22 69L33 48"],["横","M46 22L73 19"],["横","M37 44L79 40L87 42"],["竖","M55 25L59 27L59 85"]]},
        {g:"故", sub:"gù · 故事", strokes:[["横","M14 43L49 37"],["竖","M32 18L36 23L33 53L31 56"],["竖","M20 57L22 61L26 78"],["横折","M25 59L40 55L43 58L38 67"],["横","M27 73L38 69L44 70"],["撇","M59 14L63 18L61 23L47 49"],["横","M55 41L81 36"],["撇","M63 42L66 45L61 62L54 70L43 76"],["捺","M49 51L75 77L91 79"]]},
        {g:"事", sub:"shi · 故事", strokes:[["横","M19 24L73 19L80 21"],["竖","M30 30L33 33L36 43"],["横折","M34 30L60 27L64 30L60 35"],["横","M37 40L65 37"],["横折","M29 48L64 45L67 48L65 61"],["横","M18 58L73 53L83 54"],["横","M30 66L67 64"],["竖钩","M46 11L50 14L49 76L47 82L36 78"]]},
        {g:"描", sub:"miáo · 描写", strokes:[["横","M16 40L39 35"],["竖钩","M28 15L32 18L31 73L30 78L21 74"],["提","M11 62L15 63L38 47"],["横","M43 34L77 30L84 31"],["竖","M50 22L53 24L56 44"],["竖","M69 16L72 19L66 43"],["竖","M41 50L45 55L49 78"],["横折","M46 50L49 52L77 47L80 48L82 50L77 82"],["横","M52 64L72 62"],["竖","M59 52L62 54L60 72"],["横","M50 76L72 73"]]},
      ]},
      {name:"五年级生字", grade:5, glyphs:[
        {g:"由", sub:"yóu · 自由", strokes:[["竖","M21 39L26 45L31 78"],["横折","M27 40L30 41L46 40L67 36L73 37L74 39L72 57L68 80"],["横","M35 56L61 54"],["竖","M45 14L49 18L50 21L49 66L47 70"],["横","M33 75L65 71"]]},
        {g:"念", sub:"niàn · 思念", strokes:[["撇","M46 10L48 15L40 29L28 42L14 53"],["捺","M51 19L74 41L91 43"],["点","M45 33L52 39"],["横钩","M33 49L59 46L50 61"],["点","M27 65L21 81"],["卧钩","M35 67L43 79L58 84L71 82L65 70"],["点","M47 65L55 72"],["点","M66 59L78 65L81 70"]]},
        {g:"梅", sub:"méi · 梅花", strokes:[["横","M16 38L44 34"],["竖","M30 13L35 18L31 83"],["撇","M32 39L26 53L13 70"],["点","M36 44L42 50"],["撇","M57 12L60 15L59 17L45 38"],["横","M54 31L80 26"],["竖弯","M51 37L54 44L46 68L72 68L84 71"],["横折钩","M56 39L68 37L73 39L67 79L64 82L56 77"],["点","M59 43L63 48"],["横","M41 55L80 52L88 53"],["点","M58 59L62 64"]]},
        {g:"品", sub:"pǐn · 品格", strokes:[["竖","M33 21L37 25L41 43"],["横折","M39 21L61 19L64 22L60 33L57 35"],["横","M43 41L56 38L62 38"],["竖","M17 56L20 59L25 79"],["横折","M23 59L40 55L42 57L38 68"],["横","M26 71L43 71"],["竖","M52 52L56 57L60 77"],["横折","M57 53L77 51L80 54L77 64L74 66"],["横","M61 69L80 70"]]},
        {g:"诸", sub:"zhū · 诸葛亮", strokes:[["点","M28 16L39 24"],["横折提","M11 44L27 39L31 40L29 68L41 58"],["横","M45 34L66 32"],["竖","M53 14L57 17L55 44"],["横","M36 48L77 42L85 43"],["撇","M71 21L74 25L63 47L46 67L32 80"],["竖","M49 57L51 62L50 81"],["横折","M56 59L67 56L70 59L70 84"],["横","M54 69L64 67"],["横","M52 79L66 77"]]},
        {g:"葛", sub:"gě · 诸葛亮", strokes:[["横","M22 22L71 18L78 20"],["竖","M37 13L41 15L43 28"],["竖","M58 11L61 14L56 27"],["竖","M33 32L36 34L41 49"],["横折","M39 32L63 31L65 33L61 48"],["横","M41 41L55 38"],["横","M42 48L58 45"],["撇","M38 48L39 51L35 56L23 64"],["横折钩","M37 57L67 54L72 56L71 72L68 83L65 85L57 81"],["撇","M48 58L49 60L48 63L39 70"],["点","M50 64L60 67L63 70"],["竖弯","M31 64L34 67L33 77L52 75L61 76"]]},
        {g:"武", sub:"wǔ · 武松", strokes:[["横","M28 34L48 31"],["横","M17 46L25 47L71 37"],["竖","M36 46L39 49L38 69"],["横","M42 58L52 55"],["竖","M26 56L29 60L29 72"],["提","M20 76L25 77L52 66"],["斜钩","M47 13L53 16L59 51L69 72L77 80L82 82L85 68"],["点","M64 22L75 29"]]},
        {g:"冈", sub:"gāng · 山冈", strokes:[["竖","M25 23L29 30L25 79"],["横折钩","M31 25L65 20L71 23L73 76L71 78L59 75"],["撇","M57 32L58 37L49 53L32 67"],["点","M38 41L56 56L63 66"]]},
        {g:"打", sub:"dǎ · 打虎", strokes:[["横","M18 39L45 34"],["竖钩","M32 14L36 18L35 74L33 78L24 74"],["提","M11 63L15 64L43 47"],["横","M48 40L78 35L85 36"],["竖钩","M63 40L66 43L67 78L65 82L54 78"]]},
        {g:"帘", sub:"lián · 水帘洞", strokes:[["点","M46 10L54 16"],["点","M26 22L27 25L22 39"],["横钩","M30 26L73 21L77 24L71 31"],["撇","M40 30L40 34L30 43"],["点","M57 29L68 37"],["竖","M33 47L36 52L36 70"],["横折钩","M38 48L66 47L65 67L57 63"],["竖","M47 39L51 43L50 87"]]},
        {g:"欢", sub:"huān · 欢笑", strokes:[["横撇","M20 36L35 33L38 34L38 39L33 53L27 61L13 68"],["点","M20 45L37 60L42 67"],["撇","M50 16L53 21L43 43"],["横钩","M51 34L71 29L75 31L70 39"],["撇","M55 41L58 44L53 65L45 75L36 80"],["捺","M59 55L76 77L87 80"]]},
        {g:"笑", sub:"xiào · 欢笑", strokes:[["撇","M33 16L35 19L31 28L21 39"],["横","M34 27L50 24"],["点","M36 32L41 37"],["撇","M57 12L59 15L58 21L49 33"],["横","M59 23L77 20"],["点","M60 30L68 36"],["撇","M64 42L36 45"],["横","M25 60L70 55L77 57"],["撇","M46 47L49 50L49 53L43 68L36 76L22 81"],["捺","M51 60L70 79L87 83"]]},
        {g:"戏", sub:"xì · 游戏", strokes:[["横撇","M19 37L35 34L40 35L31 58L22 66L14 68"],["点","M20 45L38 60L40 66"],["横","M45 39L72 32"],["斜钩","M50 13L54 16L60 48L71 71L76 77L81 80L86 66"],["撇","M72 40L73 46L64 61L54 69L40 76"],["点","M68 18L78 25"]]},
        {g:"席", sub:"xí · 毛主席", strokes:[["点","M47 9L54 15"],["横","M34 21L44 22L71 18"],["撇","M28 20L31 24L27 49L20 65L12 75"],["横","M34 37L71 32L79 33"],["竖","M43 29L46 31L48 47"],["竖","M60 24L62 27L58 41"],["横","M49 45L63 43"],["竖","M36 54L38 58L37 75"],["横折钩","M40 54L69 52L71 55L70 70L68 72L61 68"],["竖","M50 46L54 49L53 87"]]},
        {g:"儿", sub:"ér · 儿子", strokes:[["撇","M33 27L37 31L34 56L28 69L18 78"],["竖弯钩","M52 20L57 26L56 63L59 75L70 79L84 76L85 61"]]},
        {g:"朝", sub:"cháo · 朝鲜", strokes:[["横","M24 27L49 23"],["竖","M35 11L38 15L33 35"],["竖","M20 37L23 40L27 57"],["横折","M25 38L46 36L48 38L44 54"],["横","M27 47L39 45"],["横","M28 54L41 51"],["横","M12 67L49 62"],["竖","M33 54L35 57L35 83"],["撇","M56 24L59 29L58 59L51 73L40 84"],["横折钩","M62 27L74 23L78 26L77 77L76 80L66 75"],["横","M62 42L71 40"],["横","M60 55L71 54"]]},
        {g:"胸", sub:"xiōng · 胸怀", strokes:[["撇","M19 21L23 26L22 53L17 69L10 80"],["横折钩","M25 24L32 21L36 24L35 70L34 73L26 70"],["横","M25 39L31 37"],["横","M24 52L31 50"],["撇","M57 12L60 16L57 22L43 40"],["横折钩","M53 32L74 28L79 31L79 57L76 74L72 81L62 76"],["撇","M58 37L60 39L57 47L48 59"],["点","M48 44L62 56"],["竖弯","M42 50L45 53L44 64L65 59"],["竖","M67 46L69 49L66 68"]]},
        {g:"怀", sub:"huái · 胸怀", strokes:[["点","M19 38L15 53"],["点","M32 33L40 41"],["竖","M26 16L30 21L28 84"],["横","M42 34L78 28L86 29"],["撇","M61 34L63 36L55 51L35 71"],["竖","M55 43L59 50L59 86"],["点","M69 54L79 61L83 67"]]},
        {g:"刘", sub:"liú · 刘伯承", strokes:[["点","M31 14L42 21"],["横","M16 37L52 33"],["撇","M40 36L43 39L34 59L25 68L14 72"],["点","M24 46L45 64L49 71"],["竖","M56 31L58 35L58 59"],["竖钩","M70 15L75 19L75 74L73 79L62 73"]]},
        {g:"承", sub:"chéng · 刘伯承", strokes:[["横钩","M31 21L36 22L57 17L60 20L59 21L49 30"],["竖钩","M43 28L48 34L50 73L46 82L36 77"],["横","M40 38L57 35"],["横","M41 49L58 46"],["横","M36 59L62 57"],["横撇","M18 45L37 44L28 61L14 74"],["撇","M72 32L74 36L65 45"],["捺","M57 40L78 66L90 70"]]},
        {g:"强", sub:"qiáng · 坚强", strokes:[["横折","M23 24L36 21L39 22L36 34L34 35"],["横","M25 38L39 38"],["竖折折钩","M21 38L24 41L21 52L33 51L36 53L30 78L27 81L20 76"],["竖","M46 25L49 28L53 42"],["横折","M52 25L69 23L72 26L67 33"],["横","M54 39L72 37"],["竖","M44 50L46 52L50 65"],["横折","M49 50L72 47L76 50L72 56"],["横","M51 64L71 59L77 59"],["竖","M58 40L61 44L59 72"],["横","M41 76L46 78L73 71"],["点","M70 65L78 74L80 80"]]},
        {g:"军", sub:"jūn · 军神", strokes:[["点","M28 17L29 21L24 34"],["横钩","M31 22L67 16L73 19L66 27"],["横","M31 38L38 38L67 34"],["撇折","M45 24L48 28L36 53L66 52"],["横","M22 66L72 62L80 64"],["竖","M49 43L51 46L51 87"]]},
        {g:"敏", sub:"mǐn · 方志敏", strokes:[["撇","M32 13L35 18L19 37"],["横","M30 28L52 25"],["竖弯","M27 36L29 43L22 67L42 66L53 68"],["横折钩","M31 37L43 36L48 38L42 76L39 81L31 77"],["点","M35 43L38 47"],["横","M12 54L53 51"],["点","M34 56L38 61"],["撇","M64 14L68 17L66 21L54 43"],["横","M60 39L84 34"],["撇","M69 40L72 42L67 62L60 71L52 75"],["捺","M57 49L77 73L90 76"]]},
        {g:"贫", sub:"pín · 清贫", strokes:[["撇","M36 16L38 19L37 21L20 35"],["捺","M53 11L74 28L88 30"],["横折钩","M35 28L58 25L56 38L54 40L48 37"],["撇","M43 29L44 32L42 35L30 45"],["竖","M34 47L37 51L36 71"],["横折","M39 50L58 46L61 47L63 49L63 71"],["撇","M45 53L49 57L46 76L38 82L25 86"],["点","M57 73L67 81L70 86"]]},
        {g:"廉", sub:"lián · 廉洁", strokes:[["点","M45 12L53 18"],["横","M35 25L67 21"],["撇","M29 23L32 27L29 51L23 65L14 78"],["点","M43 29L47 34"],["撇","M63 27L60 27L55 35"],["横","M35 39L71 35"],["横折","M36 48L65 44L68 47L64 59"],["横","M31 57L73 52L81 53"],["横","M35 65L68 63"],["竖","M43 41L46 46L43 86"],["竖","M53 39L55 43L55 89"],["撇","M44 66L37 74L25 81"],["捺","M58 65L71 78L85 81"]]},
        {g:"仰", sub:"yǎng · 信仰", strokes:[["撇","M33 13L36 17L33 23L22 40L11 51"],["竖","M26 38L28 46L27 80"],["撇","M53 18L54 21L43 33"],["竖提","M37 32L41 35L41 56L56 46"],["横折钩","M66 35L77 31L82 32L79 55L77 59L69 55"],["竖","M59 32L62 37L62 87"]]},
        {g:"作", sub:"zuò · 动作", strokes:[["撇","M35 15L38 19L35 25L22 44L12 53"],["竖","M30 37L32 43L32 79"],["撇","M57 12L60 15L56 26L49 38L39 48"],["横","M53 36L85 31"],["竖","M59 37L62 41L62 88"],["横","M64 52L79 49"],["横","M65 66L81 63"]]},
        {g:"刷", sub:"shuā · 刷子李", strokes:[["横折","M33 20L50 19L51 21L47 28"],["横","M31 34L52 31"],["撇","M27 19L30 23L26 46L19 64L11 74"],["竖","M28 48L30 54L29 68"],["横折钩","M32 49L51 47L53 49L52 64L45 62"],["竖","M39 39L41 43L41 84"],["竖","M61 32L63 35L63 59"],["竖钩","M74 16L78 19L79 75L77 80L66 75"]]},
        {g:"粉", sub:"fěn · 粉刷", strokes:[["点","M19 30L25 39"],["撇","M43 26L45 29L39 37"],["横","M10 49L42 44"],["竖","M29 14L33 19L31 85"],["撇","M30 48L26 59L13 74"],["点","M34 54L42 61"],["撇","M52 33L54 36L53 40L43 53"],["捺","M55 16L59 18L75 42L90 46"],["横折钩","M48 54L70 50L72 52L66 78L64 80L58 77"],["撇","M54 56L56 59L54 64L39 82"]]},
        {g:"规", sub:"guī · 规矩", strokes:[["横","M20 34L42 30"],["横","M13 50L43 44"],["撇","M29 16L33 19L30 60L24 71L13 79"],["点","M34 56L41 65"],["竖","M46 20L50 25L49 55"],["横折","M51 21L67 19L72 22L71 55"],["撇","M55 27L59 30L55 62L48 73L36 81"],["竖弯钩","M60 52L63 57L62 75L66 79L75 80L86 77L86 64"]]},
        {g:"矩", sub:"ju · 规矩", strokes:[["撇","M29 17L32 21L30 27L18 44"],["横","M27 37L46 34"],["横","M12 54L18 55L50 49"],["撇","M31 39L34 44L30 64L22 75L14 80"],["点","M37 61L44 70"],["横","M57 26L60 27L81 24"],["横折","M57 44L75 41L77 44L71 53"],["横","M57 58L71 55L76 56"],["竖弯","M52 24L55 32L54 75L81 73L86 74"]]},
        {g:"艺", sub:"yì · 技艺", strokes:[["横","M19 29L70 24L78 26"],["竖","M34 18L38 21L41 36"],["竖","M59 12L62 16L56 35"],["横折弯钩","M29 45L49 42L54 43L39 59L33 70L34 76L42 81L61 82L76 79L79 76L79 60"]]},
        {g:"盾", sub:"dùn · 盾牌", strokes:[["撇","M66 16L60 15L37 25"],["撇","M29 22L33 27L30 53L23 71L15 82"],["横","M36 38L70 34L79 35"],["竖","M53 25L56 29L50 48"],["竖","M41 48L44 53L42 84"],["横折","M46 50L65 47L69 50L68 87"],["横","M46 62L60 60"],["横","M46 71L60 68"],["横","M44 81L63 79"]]},
        {g:"牌", sub:"pái · 盾牌", strokes:[["撇","M20 22L23 26L22 53L18 66L11 78"],["竖","M34 15L37 18L33 35"],["横","M25 40L38 38"],["横折","M24 52L33 49L36 51L35 79"],["撇","M57 10L60 13L51 25"],["竖","M43 26L46 30L49 47"],["横折","M48 26L74 24L76 26L71 46"],["横","M52 37L68 34"],["横","M51 46L64 43L68 44"],["撇","M58 27L60 29L57 43L48 59"],["横","M40 61L79 56L87 58"],["竖","M63 49L66 54L66 89"]]},
        {g:"矛", sub:"máo · 长矛", strokes:[["横钩","M32 19L37 20L59 15L63 18L51 29"],["点","M43 28L53 36"],["横钩","M16 44L77 37L80 40L72 48"],["竖钩","M52 42L55 57L54 78L51 81L40 76"],["撇","M51 42L32 63L14 73"]]},
        {g:"夸", sub:"kuā · 夸口", strokes:[["横","M26 28L70 24"],["撇","M45 11L47 17L37 39L27 49L13 59"],["捺","M53 29L75 48L90 50"],["横","M39 43L57 41"],["横","M29 54L62 51L68 52"],["竖折折钩","M40 56L42 58L39 65L56 63L61 65L58 75L53 83L50 84L42 79"]]},
        {g:"忌", sub:"jì · 田忌", strokes:[["横折","M34 19L58 16L61 19L56 27"],["横","M37 32L61 31"],["竖弯钩","M32 31L35 35L35 45L43 49L57 49L67 46L69 34"],["点","M25 60L20 78"],["卧钩","M33 63L40 75L55 81L68 81L73 79L66 67"],["点","M46 57L54 65"],["点","M71 55L82 61L86 66"]]},
        {g:"孙", sub:"sūn · 孙膑", strokes:[["横钩","M19 27L23 28L37 22L41 23L41 27L33 36"],["竖钩","M29 37L33 39L35 47L36 68L34 75L31 78L24 74"],["提","M12 59L17 60L42 46"],["竖钩","M60 23L64 28L64 72L62 76L51 72"],["撇","M50 47L45 60"],["点","M76 45L85 53L87 59"]]},
        {g:"膑", sub:"bìn · 孙膑", strokes:[["撇","M20 22L23 26L22 50L19 64L11 77"],["横折钩","M25 23L33 22L36 24L36 72L34 75L26 72"],["横","M26 41L32 39"],["横","M24 53L32 52"],["点","M53 15L63 21"],["点","M44 27L45 31L42 40"],["横钩","M47 30L73 26L78 29L72 36"],["撇","M66 36L61 36L52 42"],["竖","M47 42L51 47L51 61"],["横","M53 50L76 45"],["竖","M62 49L65 52L63 60"],["横","M41 64L77 61L83 62"],["撇","M57 72L53 73L41 84"],["点","M66 70L75 77L77 82"]]},
        {g:"策", sub:"cè · 策略", strokes:[["撇","M31 15L34 18L31 23L23 35"],["横","M34 23L49 21"],["点","M35 29L41 33"],["撇","M56 12L58 15L58 18L50 30"],["横","M59 21L76 19"],["点","M61 26L69 32"],["横","M35 40L62 37"],["竖","M30 49L32 52L35 64"],["横折钩","M35 50L64 46L68 49L64 60L63 61L56 57"],["竖","M46 32L48 36L48 88"],["撇","M46 55L44 61L37 69L21 80"],["捺","M51 58L54 63L69 77L84 80"]]},
        {g:"略", sub:"lüè · 策略", strokes:[["竖","M10 36L13 42L17 63"],["横折","M15 38L30 34L37 35L34 59"],["横","M18 47L32 45"],["竖","M23 37L25 40L24 55"],["横","M18 60L31 55"],["撇","M53 13L56 17L55 19L41 42"],["横撇","M53 30L66 27L68 28L66 31L52 51L28 72"],["捺","M49 35L76 57L91 60"],["竖","M43 64L46 66L49 84"],["横折","M48 64L67 62L70 65L65 75"],["横","M50 78L70 78"]]},
        {g:"桅", sub:"wéi · 桅杆", strokes:[["横","M15 40L39 36"],["竖","M26 13L30 18L27 83"],["撇","M27 41L21 56L11 70"],["点","M31 49L38 54"],["撇","M55 12L56 17L45 33"],["横钩","M54 25L66 24L59 37"],["横","M48 39L77 35"],["撇","M43 38L46 42L43 62L33 81"],["横折钩","M57 51L66 47L70 49L66 63L65 64L60 61"],["竖弯钩","M52 48L54 52L53 72L57 78L65 80L79 78L82 76L82 65"]]},
        {g:"杆", sub:"gān · 桅杆", strokes:[["横","M16 38L42 34"],["竖","M28 13L32 18L30 83"],["撇","M29 39L25 52L13 68"],["点","M33 50L41 57"],["横","M50 30L77 26"],["横","M43 50L78 44L87 45"],["竖","M59 32L63 34L62 89"]]},
        {g:"危", sub:"wēi · 危险", strokes:[["撇","M45 10L47 15L30 32"],["横钩","M44 22L56 20L61 21L50 35"],["横","M33 38L35 40L72 34"],["撇","M27 38L30 42L26 65L20 74L11 81"],["横折钩","M43 49L61 47L63 48L58 64L56 65L50 62"],["竖弯钩","M39 48L41 53L41 74L47 80L58 82L75 80L79 76L80 63"]]},
        {g:"险", sub:"xiǎn · 危险", strokes:[["横折折折钩","M24 23L36 22L32 34L36 47L27 45"],["竖","M18 22L21 26L22 36L20 80"],["撇","M55 16L59 20L55 29L38 55"],["捺","M60 26L77 46L90 49"],["横","M48 49L66 47"],["点","M42 60L48 68"],["点","M52 56L56 62"],["撇","M66 53L68 57L58 75"],["横","M37 78L71 75L79 77"]]},
        {g:"尼", sub:"ní · 威尼斯", strokes:[["横折","M39 20L64 17L66 20L60 29"],["横","M37 36L59 32L65 32"],["撇","M32 18L36 24L31 54L23 69L11 79"],["撇","M65 44L66 48L48 60"],["竖弯钩","M44 43L47 47L46 72L51 78L65 80L80 77L81 61"]]},
        {g:"斯", sub:"sī · 威尼斯", strokes:[["横","M18 32L50 27"],["竖","M24 20L28 24L28 28L26 56"],["竖","M40 13L44 17L41 53"],["横","M30 40L38 38"],["横","M30 49L38 47"],["横","M10 61L16 61L50 55"],["撇","M31 66L15 79"],["点","M38 62L43 68"],["撇","M71 16L73 20L60 30"],["撇","M54 29L57 33L56 56L51 66L43 75"],["横","M60 42L80 38L87 39"],["竖","M69 42L72 45L72 87"]]},
        {g:"艇", sub:"tǐng · 小艇", strokes:[["撇","M31 12L34 15L26 28"],["撇","M22 29L25 32L24 55L20 69L13 82"],["横折钩","M26 29L35 28L38 30L38 77L37 80L29 77"],["点","M29 38L32 43"],["横","M10 55L14 56L36 50"],["点","M29 58L33 63"],["撇","M79 28L74 27L58 36"],["横","M58 48L82 44"],["竖","M68 34L70 38L68 59"],["横","M60 62L82 61"],["横折折撇","M43 35L52 34L47 48L53 50L49 64L41 75"],["捺","M44 61L51 64L73 76L89 76"]]},
        {g:"牧", sub:"mù · 牧场", strokes:[["撇","M22 28L25 31L23 39L15 51"],["横","M24 42L46 37"],["竖","M33 14L37 20L35 84"],["提","M12 66L16 66L43 51"],["撇","M58 15L61 19L60 22L49 44"],["横","M55 40L80 35"],["撇","M63 41L66 44L64 60L55 68L43 73"],["捺","M48 49L51 49L76 75L90 78"]]},
        {g:"原", sub:"yuán · 草原", strokes:[["横","M35 20L44 21L72 17"],["撇","M29 18L32 22L27 52L21 67L13 78"],["撇","M55 23L52 24L46 34"],["竖","M38 35L42 39L46 55"],["横折","M43 36L66 34L68 37L65 53"],["横","M46 45L60 43"],["横","M47 53L62 50"],["竖钩","M53 53L56 58L55 77L53 79L44 75"],["撇","M39 62L32 76"],["点","M66 62L76 69L79 74"]]},
        {g:"宁", sub:"níng · 宁静", strokes:[["点","M45 10L56 18"],["点","M27 25L28 28L22 42"],["横钩","M30 30L72 23L77 24L80 27L72 34"],["横","M28 48L68 44L75 45"],["竖钩","M49 49L53 52L52 80L50 82L40 78"]]},
        {g:"静", sub:"jìng · 宁静", strokes:[["横","M23 27L47 24"],["横","M23 36L44 33"],["竖","M33 14L36 17L34 41"],["横","M13 46L47 41"],["竖","M25 51L27 58L23 79"],["横折钩","M29 52L37 50L40 52L40 76L39 78L32 76"],["横","M28 61L36 59"],["横","M28 68L36 66"],["撇","M60 15L61 18L60 21L49 33"],["横钩","M57 27L69 26L61 38"],["横折","M50 41L74 38L76 40L72 54"],["横","M47 50L80 45L88 46"],["横","M50 59L77 57"],["竖钩","M58 42L61 44L62 53L62 77L59 82L49 77"]]},
        {g:"兰", sub:"lán · 荷兰", strokes:[["点","M35 21L44 30"],["撇","M61 15L64 18L52 30"],["横","M30 38L38 39L71 35"],["横","M34 55L66 52"],["横","M20 72L26 74L76 70L83 72"]]},
        {g:"字", sub:"zì · 金字塔", strokes:[["点","M44 11L54 18"],["点","M27 24L28 27L22 41"],["横钩","M30 29L70 23L75 27L69 34"],["横钩","M34 39L39 40L57 36L59 38L51 48"],["竖钩","M47 47L52 58L51 79L49 82L37 76"],["横","M18 59L23 60L77 54L84 57"]]},
        {g:"塔", sub:"tǎ · 金字塔", strokes:[["横","M16 40L36 36"],["竖","M24 17L28 21L28 50L26 55"],["提","M12 63L17 63L37 50"],["横","M37 28L71 24L81 25"],["竖","M45 18L48 20L50 34"],["竖","M64 12L67 16L61 35"],["撇","M58 37L55 38L40 57L28 66"],["捺","M57 41L76 55L91 57"],["横","M46 57L65 55"],["竖","M41 67L44 70L47 85"],["横折","M45 67L65 64L68 67L64 76"],["横","M49 82L63 79L69 80"]]},
        {g:"埃", sub:"āi · 埃及", strokes:[["横","M16 41L38 38"],["竖","M25 16L30 20L29 53L27 57"],["提","M14 63L19 64L39 53"],["撇折","M55 13L57 16L48 33L70 30"],["点","M66 23L75 34"],["撇","M53 41L42 54"],["横","M50 48L73 43"],["横","M39 63L76 58L83 59"],["撇","M55 49L58 52L53 70L46 78L35 82"],["捺","M60 63L75 79L88 82"]]},
        {g:"及", sub:"jí · 埃及", strokes:[["撇","M39 25L42 28L34 49L24 64L14 73"],["横折折撇","M27 23L61 19L62 21L53 41L64 42L66 44L62 58L55 66L43 74L29 79"],["捺","M37 49L68 76L88 79"]]},
        {g:"筑", sub:"zhù · 建筑", strokes:[["撇","M31 16L33 19L31 25L20 39"],["横","M32 28L48 26"],["点","M33 34L39 40"],["撇","M57 14L59 17L57 23L48 36"],["横","M59 25L78 23"],["点","M59 32L67 38"],["横","M20 50L43 47"],["竖","M30 52L32 55L32 65L30 67"],["提","M15 73L20 74L43 64"],["撇","M48 45L51 48L48 66L43 77L34 83"],["横折弯钩","M53 48L62 45L66 46L64 68L67 76L71 81L77 83L83 82L85 69"],["点","M52 58L58 66"]]},
        {g:"指", sub:"zhǐ · 手指", strokes:[["横","M17 39L43 34"],["竖钩","M30 13L34 17L34 74L32 79L21 74"],["提","M12 64L15 64L42 46"],["撇","M69 20L70 24L53 33"],["竖弯钩","M48 18L51 22L51 37L55 42L67 43L78 40L78 30"],["竖","M49 52L52 56L51 80"],["横折","M54 55L70 51L74 54L74 76L73 79L67 78"],["横","M54 66L67 64"],["横","M53 78L69 76"]]},
        {g:"团", sub:"tuán · 团结", strokes:[["竖","M24 20L27 25L27 32L25 80"],["横折","M29 21L31 23L68 18L73 21L74 84"],["横","M35 41L65 37"],["竖钩","M52 25L56 29L56 61L54 65L45 60"],["撇","M53 41L44 54L32 63"],["横","M27 79L70 75"]]},
        {g:"结", sub:"jié · 团结", strokes:[["撇折","M31 15L33 20L21 42L33 41"],["撇折","M40 29L41 32L26 55L41 52"],["提","M17 71L23 72L44 60"],["横","M45 38L51 39L84 33"],["竖","M60 14L64 17L63 47L61 50"],["横","M49 52L77 51"],["竖","M48 62L51 66L54 81"],["横折","M52 63L73 60L76 63L70 73"],["横","M56 79L69 76L76 77"]]},
        {g:"合", sub:"hé · 合作", strokes:[["撇","M46 15L49 19L40 34L27 47L13 57"],["捺","M51 23L74 46L91 49"],["横","M35 48L60 46"],["竖","M29 60L33 64L37 84"],["横折","M35 61L60 58L64 62L61 71L58 73"],["横","M38 77L64 76"]]},
        {g:"胚", sub:"pēi · 胚胎", strokes:[["撇","M21 21L25 26L24 54L19 71L13 81"],["横折钩","M27 22L36 20L39 22L39 73L37 77L29 74"],["横","M28 39L34 37"],["横","M27 53L34 51"],["横","M46 28L81 24"],["撇","M63 29L66 31L58 46L42 62"],["竖","M58 38L61 42L60 67"],["点","M70 48L81 54L84 58"],["横","M43 73L76 71L85 72"]]},
        {g:"胎", sub:"tāi · 胚胎", strokes:[["撇","M21 22L24 25L25 29L23 56L19 70L12 83"],["横折钩","M27 23L36 21L39 24L39 75L38 77L29 73"],["横","M27 42L34 40"],["横","M26 55L34 54"],["撇折","M61 18L63 21L51 46L75 43"],["点","M71 33L81 46"],["竖","M48 57L51 61L54 79"],["横折","M52 57L73 56L76 59L73 68L71 70"],["横","M56 76L70 73L76 73"]]},
        {g:"探", sub:"tàn · 探索", strokes:[["横","M16 37L37 33"],["竖钩","M27 15L31 19L30 72L28 77L18 72"],["提","M11 61L15 61L36 46"],["点","M44 21L45 25L42 35"],["横钩","M48 24L71 20L76 23L71 30"],["撇","M51 32L52 35L44 44"],["点","M62 32L71 39"],["横","M41 52L77 49"],["竖","M56 41L58 44L58 84"],["撇","M56 54L50 63L35 76"],["捺","M61 53L75 71L89 74"]]},
        {g:"索", sub:"suǒ · 探索", strokes:[["横","M36 22L67 19"],["竖","M48 10L51 13L48 31"],["点","M25 32L26 36L20 48"],["横钩","M29 35L72 31L77 34L71 41"],["撇折","M46 35L48 38L38 49L49 50"],["撇折","M57 41L58 45L40 61L61 58"],["点","M59 53L67 63"],["竖钩","M48 62L51 65L50 82L49 84L39 79"],["撇","M35 69L28 82"],["点","M62 70L71 76L73 81"]]},
        {g:"桂", sub:"guì · 桂花", strokes:[["横","M16 39L44 36"],["竖","M29 15L33 19L30 84"],["撇","M30 41L26 54L12 71"],["点","M35 49L41 55"],["横","M49 34L74 31"],["竖","M58 13L62 18L60 45"],["横","M45 49L76 45L82 46"],["横","M49 62L74 60"],["竖","M58 50L61 54L60 75"],["横","M41 78L80 75L87 77"]]},
        {g:"获", sub:"huò · 收获", strokes:[["横","M24 26L68 22L75 23"],["竖","M35 16L39 19L41 33"],["竖","M57 11L61 14L55 31"],["撇","M35 35L37 38L32 46L19 56"],["弯钩","M22 38L34 48L37 62L33 81L31 82L24 79"],["撇","M34 54L30 63L18 73"],["横","M43 53L78 50"],["撇","M54 37L59 41L55 66L49 77L38 83"],["捺","M60 57L63 64L74 77L88 82"],["点","M68 35L77 42"]]},
        {g:"体", sub:"tǐ · 体面", strokes:[["撇","M32 16L35 20L31 27L12 52"],["竖","M25 40L27 45L26 80"],["横","M36 37L69 32L78 32"],["竖","M52 13L56 18L55 86"],["撇","M54 37L44 54L31 67"],["捺","M58 38L76 60L89 64"],["横","M43 65L66 63"]]},
        {g:"珠", sub:"zhū · 珍珠鸟", strokes:[["横","M18 32L38 28"],["横","M19 50L37 46"],["竖","M26 33L29 35L29 42L27 63"],["提","M14 70L19 70L40 59"],["撇","M46 25L48 29L40 43"],["横","M48 35L72 29"],["横","M39 49L74 43L82 44"],["竖","M55 11L60 16L58 88"],["撇","M60 48L44 68L33 77"],["捺","M61 48L77 67L90 71"]]},
        {g:"赖", sub:"lài · 信赖", strokes:[["横","M24 32L44 29"],["竖","M19 43L22 46L25 55"],["横折","M23 42L44 39L46 41L43 48"],["横","M26 54L47 51"],["竖","M30 14L35 19L33 84"],["撇","M32 54L27 64L14 76"],["点","M38 59L46 65"],["撇","M60 12L63 15L62 18L52 34"],["横钩","M61 25L69 23L72 24L63 39"],["竖","M52 38L55 44L54 66"],["横折","M57 40L72 37L76 40L76 66"],["撇","M61 44L65 47L63 70L58 77L46 82"],["点","M69 69L77 77L80 83"]]},
        {g:"近", sub:"jìn · 亲近", strokes:[["撇","M73 19L66 19L53 27"],["撇","M46 25L50 28L49 48L45 58L37 65"],["横","M53 42L75 37L83 38"],["竖","M63 42L66 45L66 75"],["点","M26 17L35 26"],["横折折撇","M15 43L29 40L32 42L28 52L32 63L30 67"],["捺","M13 71L17 72L31 69L68 81L76 82L86 80"]]},
        {g:"怯", sub:"qiè · 胆怯", strokes:[["点","M17 42L14 59"],["点","M31 34L39 41"],["竖","M26 15L30 19L28 84"],["横","M46 36L73 33"],["竖","M56 16L60 20L57 49"],["横","M35 54L79 48L86 49"],["撇折","M60 55L57 56L48 76L70 71"],["点","M66 62L76 73L78 79"]]},
        {g:"界", sub:"jiè · 境界", strokes:[["竖","M27 17L31 22L35 39"],["横折","M32 17L66 15L68 18L62 37"],["横","M38 27L58 25"],["竖","M46 17L48 20L47 33"],["横","M37 37L59 33"],["撇","M39 38L41 41L32 52L12 64"],["捺","M52 36L74 55L89 58"],["撇","M37 54L40 57L38 69L34 76L27 81"],["竖","M54 50L57 53L58 88"]]},
        {g:"冀", sub:"jì · 冀中", strokes:[["竖","M39 13L42 16L43 33"],["横","M25 21L40 21"],["提","M21 32L25 33L39 27"],["撇","M69 12L69 15L58 20"],["竖弯钩","M54 11L56 13L56 25L59 29L75 29L78 27L78 20"],["竖","M32 37L35 40L38 52"],["横折","M36 38L64 36L66 39L61 50"],["横","M43 44L58 42"],["竖","M48 38L50 40L49 47"],["横","M40 51L59 48"],["横","M31 60L71 57"],["竖","M39 54L42 57L41 68"],["竖","M56 52L58 55L55 67"],["横","M19 72L75 68L83 69"],["撇","M45 77L40 77L25 86"],["点","M57 74L66 80L70 86"]]},
        {g:"侵", sub:"qīn · 侵略", strokes:[["撇","M32 17L35 21L32 28L11 55"],["竖","M25 42L27 47L26 81"],["横折","M47 20L67 18L69 21L64 33"],["横","M46 29L61 27"],["横","M46 38L69 36"],["点","M37 42L38 46L34 56"],["横钩","M41 47L74 42L77 45L71 51"],["横撇","M43 57L59 54L64 56L55 74L47 79L37 81"],["捺","M44 61L70 83L86 85"]]},
        {g:"颇", sub:"pō · 廉颇", strokes:[["横钩","M26 32L44 29L47 30L42 37"],["撇","M21 31L24 35L22 56L17 69L11 78"],["竖","M33 12L37 16L34 45"],["横撇","M28 48L40 45L42 47L39 58L33 67L21 72"],["点","M29 53L42 64L45 69"],["横","M54 21L80 18"],["撇","M60 23L62 25L57 35"],["竖","M52 35L55 39L54 66"],["横折","M55 36L71 33L75 35L75 66"],["撇","M61 43L65 47L61 70L55 79L44 83"],["点","M68 70L78 78L80 83"]]},
        {g:"蔺", sub:"lìn · 蔺相如", strokes:[["横","M21 23L71 19L80 21"],["竖","M36 14L39 16L41 28"],["竖","M57 10L59 13L55 27"],["点","M32 31L39 37"],["竖","M24 37L28 42L25 84"],["横折钩","M49 32L69 30L73 33L74 81L72 84L62 80"],["撇","M42 41L44 44L43 46L31 59"],["竖","M38 54L39 80"],["点","M50 40L55 44"],["横","M45 50L63 48"],["横","M46 58L61 56"],["横","M46 65L61 63"],["竖","M52 52L54 55L53 70"],["横","M41 72L66 72"]]},
        {g:"如", sub:"rú · 蔺相如", strokes:[["撇点","M35 15L39 20L28 59L47 71L49 76"],["撇","M45 37L48 41L40 64L32 73L20 79"],["横","M13 47L17 49L44 41"],["竖","M54 44L57 48L61 68"],["横折","M59 44L74 41L79 43L76 57L74 59"],["横","M62 65L73 62L80 62"]]},
        {g:"宽", sub:"kuān · 宽容", strokes:[["点","M45 10L53 16"],["点","M26 21L22 36"],["横钩","M29 26L70 20L74 23L70 29"],["横","M29 37L60 33L66 34"],["竖","M38 29L40 31L42 40"],["竖","M54 25L56 28L52 40"],["竖","M35 46L37 49L37 68"],["横折","M38 46L41 47L57 44L60 47L59 66"],["撇","M44 51L48 55L43 73L37 80L25 83"],["竖弯钩","M51 67L53 69L54 82L65 85L74 84L79 81L80 66"]]},
        {g:"容", sub:"róng · 宽容", strokes:[["点","M43 10L52 17"],["点","M26 24L26 28L22 41"],["横钩","M29 27L67 22L72 26L66 32"],["撇","M37 34L39 37L37 39L26 49"],["点","M54 35L63 39L67 44"],["撇","M45 41L47 45L37 59L27 67L14 74"],["捺","M51 47L74 64L90 65"],["竖","M31 67L35 70L38 86"],["横折","M36 66L59 64L62 67L57 76"],["横","M39 80L63 80"]]},
        {g:"荆", sub:"jīng · 负荆请罪", strokes:[["横","M20 30L53 25L59 26"],["竖","M29 19L32 22L34 36"],["竖","M47 13L50 16L44 35"],["横","M24 43L52 39"],["横","M15 58L21 59L56 53"],["撇","M28 47L31 51L29 67L24 75L19 79"],["竖","M42 43L45 46L45 85"],["竖","M59 35L62 38L61 62"],["竖钩","M73 16L78 19L78 78L76 82L66 78"]]},
        {g:"请", sub:"qǐng · 负荆请罪", strokes:[["点","M28 15L38 24"],["横折提","M9 45L31 40L29 70L42 62"],["横","M48 26L75 22"],["横","M49 35L71 32"],["竖","M57 12L60 16L59 41"],["横","M38 46L80 39L86 41"],["竖","M49 50L52 54L52 59L49 84"],["横折钩","M54 51L68 49L71 51L72 80L70 84L62 80"],["横","M54 62L66 59"],["横","M53 70L66 68"]]},
        {g:"罪", sub:"zuì · 负荆请罪", strokes:[["竖","M26 18L30 22L33 36"],["横折","M30 17L34 19L70 16L72 19L67 33"],["竖","M43 19L45 31"],["竖","M55 18L57 20L53 30"],["横","M35 34L65 32"],["竖","M39 40L43 46L42 84"],["横","M23 48L40 48"],["横","M24 59L40 58"],["横","M18 73L22 74L39 66"],["竖","M53 38L57 42L57 88"],["横","M60 44L75 43"],["横","M60 56L75 55"],["横","M59 70L75 67L81 68"]]},
        {g:"速", sub:"sù · 速度", strokes:[["横","M46 28L71 25"],["竖","M41 38L44 41L47 53"],["横折","M45 38L68 35L72 37L68 45"],["横","M48 51L73 48"],["竖","M54 12L58 16L57 74"],["撇","M55 51L49 60L38 69"],["点","M63 55L76 66"],["点","M23 19L33 27"],["横折折撇","M13 45L26 42L30 44L27 53L31 63L29 68"],["捺","M14 72L17 73L26 70L31 70L69 83L83 81"]]},
        {g:"隼", sub:"sǔn · 游隼", strokes:[["撇","M39 13L40 17L35 23L19 34"],["竖","M33 28L36 31L35 54"],["点","M50 11L58 17"],["横","M42 23L67 21"],["横","M44 32L65 30"],["横","M45 40L65 37"],["竖","M51 25L54 28L52 45"],["横","M38 48L68 45L74 47"],["横","M17 63L23 65L74 59L82 61"],["竖","M48 51L52 55L51 91"]]},
        {g:"诺", sub:"nuò · 诺曼底号", strokes:[["点","M26 14L37 22"],["横折提","M10 41L15 42L26 37L30 38L28 68L39 58"],["横","M42 30L75 26L82 26"],["竖","M49 20L52 22L54 37"],["竖","M67 13L71 17L64 37"],["横","M39 51L79 46L86 48"],["撇","M61 42L58 43L45 68L33 81"],["竖","M52 62L54 80"],["横折","M53 62L72 60L74 62L69 73"],["横","M56 78L68 75L75 76"]]},
        {g:"曼", sub:"màn · 诺曼底号", strokes:[["竖","M31 15L34 19L38 34"],["横折","M34 15L62 13L64 16L58 31"],["横","M39 25L54 22"],["横","M40 32L56 29"],["竖","M23 39L26 42L30 54"],["横折","M28 39L70 35L73 39L68 50"],["竖","M39 40L43 49"],["竖","M53 38L55 40L51 47"],["横","M32 53L66 48"],["横撇","M33 58L55 56L59 57L58 61L46 77L33 82L21 84"],["捺","M34 64L42 67L68 84L86 85"]]},
        {g:"底", sub:"dǐ · 诺曼底号", strokes:[["点","M46 11L56 18"],["横","M35 27L40 28L72 22"],["撇","M28 25L32 29L29 54L21 71L14 81"],["撇","M65 35L60 34L44 43"],["竖提","M38 42L41 45L41 71L55 64"],["横","M47 54L75 48"],["斜钩","M53 41L57 44L62 59L74 75L83 79L85 66"],["点","M52 71L60 79"]]},
        {g:"沉", sub:"chén · 沉着", strokes:[["点","M22 20L32 29"],["点","M15 39L23 46"],["提","M20 83L19 75L32 51"],["点","M41 26L42 29L38 43"],["横钩","M44 32L69 26L74 29L68 37"],["撇","M43 46L46 49L44 66L39 76L31 82"],["横折弯钩","M50 48L58 44L63 45L60 69L62 76L67 82L78 84L85 81L86 67"]]},
        {g:"着", sub:"zhuó · 沉着", strokes:[["点","M37 14L44 21"],["撇","M59 10L60 13L51 21"],["横","M32 28L67 25"],["横","M34 37L63 36"],["横","M19 48L73 43L81 45"],["撇","M45 30L47 32L46 37L37 57L25 70L13 78"],["竖","M40 55L39 84"],["横折","M42 55L59 53L62 56L63 79L62 82L58 80"],["横","M42 65L54 63"],["横","M43 73L55 71"],["横","M42 82L57 79"]]},
        {g:"秩", sub:"zhì · 秩序", strokes:[["撇","M43 21L37 20L19 31"],["横","M13 45L42 40"],["竖","M30 28L33 30L32 84"],["撇","M30 44L24 56L12 71"],["点","M34 53L41 59"],["撇","M49 29L51 32L50 35L43 47"],["横","M52 38L75 35"],["横","M43 53L76 49L83 50"],["撇","M58 15L62 19L59 60L51 72L38 79"],["捺","M62 54L74 74L77 77L88 80"]]},
        {g:"序", sub:"xù · 秩序", strokes:[["点","M49 9L58 16"],["横","M35 25L45 25L72 21"],["撇","M28 22L31 26L26 54L20 68L11 80"],["横钩","M41 34L45 36L62 31L64 34L57 41"],["点","M49 40L57 46"],["横钩","M32 55L75 49L77 52L71 60"],["竖钩","M53 54L56 57L55 81L53 82L44 78"]]},
        {g:"任", sub:"rèn · 责任", strokes:[["撇","M32 14L35 19L33 25L22 41L11 52"],["竖","M27 38L28 45L27 81"],["撇","M74 22L67 22L42 33"],["横","M35 52L79 46L86 48"],["竖","M56 30L59 35L59 68L57 70"],["横","M40 74L74 71L81 73"]]},
        {g:"概", sub:"gài · 概括", strokes:[["横","M13 39L34 35"],["竖","M23 14L28 19L25 84"],["撇","M25 40L22 51L10 68"],["点","M29 45L33 50"],["横折","M40 29L48 26L52 29L48 47"],["横","M41 39L46 36"],["横","M41 49L47 46"],["竖提","M35 27L38 32L38 64L48 58"],["点","M47 53L52 62"],["横","M59 26L79 24"],["撇折","M57 36L59 38L56 49L75 46L82 46"],["撇","M65 29L69 32L63 59L57 70L43 80"],["竖弯钩","M69 55L71 58L70 74L73 79L80 81L86 79L88 66"]]},
        {g:"括", sub:"kuò · 概括", strokes:[["横","M17 39L42 34"],["竖钩","M31 15L35 18L33 73L31 79L22 75"],["提","M11 64L15 64L38 46"],["撇","M74 26L69 25L48 36"],["横","M41 50L78 44L86 45"],["竖","M57 35L61 38L58 61"],["竖","M46 62L49 66L52 83"],["横折","M50 63L71 61L74 64L70 74"],["横","M54 80L68 77L75 77"]]},
        {g:"关", sub:"guān · 关键词", strokes:[["点","M35 19L44 27"],["撇","M63 14L65 17L53 28"],["横","M32 37L41 37L69 33"],["横","M20 56L74 51L82 53"],["撇","M45 39L49 44L44 64L37 73L24 79"],["捺","M51 56L68 76L83 80"]]},
        {g:"键", sub:"jiàn · 关键词", strokes:[["撇","M29 14L33 18L30 25L10 54"],["横","M29 31L42 28"],["横","M21 43L37 40"],["横","M18 56L37 52"],["竖提","M26 44L29 48L28 70L38 63"],["横折","M55 29L75 26L77 28L72 41"],["横","M54 39L83 33L89 34"],["横","M56 46L77 43"],["横","M56 55L76 51"],["横","M54 63L82 59"],["竖","M62 14L66 17L65 73"],["横折折撇","M39 38L48 36L44 50L50 53L44 68L37 78"],["捺","M40 65L48 66L73 80L90 78"]]},
        {g:"郎", sub:"láng · 牛郎", strokes:[["点","M33 10L44 16"],["横折","M27 28L41 25L45 27L42 47"],["横","M28 39L38 36"],["横","M28 48L39 44"],["竖提","M22 27L25 31L25 67L40 58"],["点","M39 53L46 62"],["横折折折钩","M60 27L73 24L76 26L68 41L78 50L80 60L78 64L67 59"],["竖","M54 26L58 31L57 89"]]},
        {g:"织", sub:"zhī · 织女", strokes:[["撇折","M30 16L33 20L19 44L31 43"],["撇折","M38 32L39 35L24 57L39 54"],["提","M15 73L19 74L41 63"],["竖","M45 27L48 31L52 51"],["横折","M49 28L72 26L75 28L71 41L69 43"],["横","M54 49L68 45L74 46"],["撇","M55 62L36 80"],["点","M67 59L79 72L82 79"]]},
        {g:"银", sub:"yín · 银河", strokes:[["撇","M32 13L35 17L30 27L11 52"],["横","M30 32L44 28"],["横","M23 43L42 40"],["横","M19 57L44 53"],["竖提","M28 45L31 49L31 73L44 65"],["横折","M53 23L67 21L72 23L69 43"],["横","M53 35L65 33"],["横","M54 44L66 40"],["竖提","M47 23L51 27L51 75L64 67"],["撇","M73 46L75 49L65 58"],["捺","M54 47L73 69L89 72"]]},
        {g:"夕", sub:"xī · 七夕", strokes:[["撇","M48 14L51 18L46 30L36 41L28 48"],["横撇","M45 35L66 32L68 33L65 42L56 58L46 70L36 78L24 84"],["点","M37 43L45 48L48 54"]]},
        {g:"复", sub:"fù · 复述", strokes:[["撇","M37 11L39 15L37 19L26 32"],["横","M39 21L68 16"],["竖","M35 29L37 32L41 49"],["横折","M38 29L57 27L63 28L64 30L61 42L60 44L57 43"],["横","M41 39L55 37"],["横","M42 46L56 45"],["撇","M40 50L42 53L38 60L30 68L17 76"],["横撇","M43 57L57 54L61 56L57 66L45 78L28 83"],["捺","M39 61L67 81L85 82"]]},
        {g:"述", sub:"shù · 复述", strokes:[["横","M42 38L73 34"],["竖","M55 14L59 19L58 71"],["撇","M56 39L50 51L38 63"],["点","M65 48L74 55L78 60"],["点","M69 20L77 27"],["点","M26 18L36 26"],["横折折撇","M16 44L30 41L33 43L29 53L32 63L31 67"],["捺","M15 71L33 70L70 82L85 79"]]},
        {g:"说", sub:"shuō · 传说", strokes:[["点","M28 15L37 23"],["横折提","M12 44L18 44L27 40L31 41L29 71L41 62"],["点","M48 19L54 26"],["撇","M70 12L72 15L61 27"],["竖","M44 35L47 38L50 52"],["横折","M48 35L68 33L71 35L68 43L65 44"],["横","M52 51L70 48"],["撇","M49 57L51 60L47 70L35 81"],["竖弯钩","M59 50L62 53L62 73L66 78L73 79L84 77L86 63"]]},
        {g:"少", sub:"shào · 少年", strokes:[["竖","M46 15L51 19L50 54"],["撇","M32 33L26 51"],["点","M66 31L75 37L78 43"],["撇","M63 43L64 48L50 69L38 78L21 86"]]},
        {g:"毁", sub:"huǐ · 毁灭", strokes:[["撇","M30 14L32 18L23 29"],["竖","M17 29L20 31L24 50"],["横","M24 39L31 37"],["横折","M35 26L44 25L47 27L43 48"],["横","M36 36L43 34"],["横","M26 48L40 44"],["横","M21 57L45 55"],["竖","M31 59L33 61L32 69"],["提","M16 74L21 76L46 66"],["撇","M54 20L57 24L56 29L51 46"],["横折折","M57 20L65 18L70 20L67 33L69 40L84 39"],["横撇","M52 52L68 50L66 61L58 73L41 79"],["捺","M49 57L73 79L90 82"]]},
        {g:"灭", sub:"miè · 毁灭", strokes:[["横","M27 26L74 24"],["点","M24 43L32 49L34 54"],["撇","M70 35L72 38L59 50"],["撇","M44 28L50 33L48 53L45 64L35 75L21 81"],["捺","M51 55L69 78L85 82"]]},
        {g:"芳", sub:"fāng · 梅兰芳", strokes:[["横","M24 25L69 21L77 23"],["竖","M35 17L39 19L41 34"],["竖","M59 12L62 15L56 33"],["点","M46 32L53 38"],["横","M16 48L78 42L86 44"],["横折钩","M51 53L63 57L61 69L53 82L43 77"],["撇","M47 47L49 50L40 64L30 72L17 78"]]},
        {g:"蓄", sub:"xù · 蓄须", strokes:[["横","M23 23L70 19L77 20"],["竖","M36 15L39 17L42 29"],["竖","M58 10L61 13L56 28"],["点","M44 26L52 31"],["横","M17 37L76 31L83 33"],["撇折","M43 36L45 38L39 46L49 45"],["撇折","M56 37L56 41L41 56L59 54"],["点","M57 49L63 57"],["竖","M28 64L31 68L36 85"],["横折","M33 65L66 62L69 65L65 79L64 81L62 80"],["横","M39 74L59 72"],["竖","M47 65L49 67L48 80"],["横","M38 83L60 82"]]},
        {g:"拒", sub:"jù · 拒绝", strokes:[["横","M19 38L43 34"],["竖钩","M31 15L35 19L34 74L32 79L22 75"],["提","M11 65L15 66L42 46"],["横","M55 27L80 24"],["横折","M55 45L74 41L76 44L73 51L71 52"],["横","M55 57L76 56"],["竖弯","M49 25L52 30L52 77L78 73L85 74"]]},
        {g:"绝", sub:"jué · 拒绝", strokes:[["撇折","M29 16L31 20L18 42L30 41"],["撇折","M37 29L39 32L24 55L38 51"],["提","M15 70L20 71L40 60"],["撇","M55 14L57 17L56 20L43 36"],["横钩","M54 26L67 25L58 41"],["横折","M47 44L71 39L74 42L69 50"],["竖","M56 44L58 46L57 52"],["横","M48 57L74 52"],["竖弯钩","M43 43L45 47L45 68L52 76L65 78L78 75L82 72L81 60"]]},
        {g:"距", sub:"jù · 距离", strokes:[["竖","M21 24L24 27L27 40"],["横折","M26 24L40 23L42 26L37 34"],["横","M29 38L43 36"],["竖","M32 39L34 42L33 66"],["横","M37 52L45 49"],["竖","M19 50L23 53L23 68"],["提","M15 72L20 74L47 63"],["横","M55 24L81 21"],["横折","M57 42L74 39L76 41L71 51"],["横","M56 55L76 54"],["竖弯","M50 23L54 31L53 74L80 72L87 73"]]},
        {g:"离", sub:"lí · 距离", strokes:[["点","M42 12L52 19"],["横","M28 27L72 24"],["撇","M52 27L54 29L51 33L40 43"],["点","M41 31L56 41"],["竖弯","M31 36L34 40L33 49L62 43"],["竖","M64 31L66 34L65 49"],["竖","M24 59L27 64L29 84"],["横折钩","M28 60L71 56L74 59L71 80L70 82L62 79"],["撇折","M45 49L48 51L41 71L56 68"],["点","M55 62L61 73"]]},
        {g:"量", sub:"liàng · 热量", strokes:[["竖","M33 16L37 19L40 34"],["横折","M37 16L62 15L64 18L61 32"],["横","M41 25L55 23"],["横","M41 33L57 29"],["横","M15 42L79 36L86 38"],["竖","M30 47L33 50L37 65"],["横折","M35 47L64 46L67 49L62 63"],["横","M41 56L57 54"],["横","M39 64L60 62"],["竖","M46 48L49 52L47 80"],["横","M36 72L61 71"],["横","M23 83L70 81L78 83"]]},
        {g:"切", sub:"qiè · 密切", strokes:[["横","M16 45L44 39"],["竖提","M29 16L33 20L30 65L46 54"],["横折钩","M49 39L53 40L76 35L80 37L76 59L72 72L68 75L60 70"],["撇","M58 41L61 43L55 60L45 73L34 81"]]},
        {g:"鲸", sub:"jīng · 鲸", strokes:[["撇","M31 13L33 17L30 21L17 35"],["横钩","M30 25L41 25L33 37"],["竖","M17 41L19 44L23 63"],["横折","M21 41L42 40L43 41L41 53L40 57L37 56"],["横","M25 49L37 48"],["竖","M29 42L31 44L30 56"],["横","M24 60L37 58"],["提","M15 73L19 74L42 65"],["点","M57 14L68 22"],["横","M48 32L75 28L84 29"],["竖","M50 41L53 45L56 57"],["横折","M54 42L73 39L75 41L72 49L70 50"],["横","M58 55L75 53"],["竖钩","M62 55L64 58L64 76L63 79L54 75"],["撇","M52 63L46 75"],["点","M72 63L81 69L84 74"]]},
        {g:"哺", sub:"bǔ · 哺乳动物", strokes:[["竖","M14 33L17 37L20 57"],["横折","M18 33L29 31L32 33L31 44L29 46"],["横","M22 51L35 48"],["横","M38 32L76 27L84 28"],["竖","M42 43L45 47L45 53L42 81"],["横折钩","M46 43L71 40L76 43L76 80L74 83L65 80"],["横","M51 55L67 52"],["横","M50 65L68 62"],["竖","M54 13L59 16L58 79"],["点","M67 14L74 20"]]},
        {g:"庞", sub:"páng · 庞大", strokes:[["点","M45 11L55 18"],["横","M34 26L41 26L71 22"],["撇","M28 23L31 28L26 55L20 69L10 81"],["横","M34 51L69 47"],["撇","M48 32L51 36L44 66L37 76L25 83"],["竖弯钩","M54 53L57 57L56 76L60 82L73 83L83 81L84 68"],["撇","M69 55L71 59L69 62L51 79"],["点","M64 32L74 40"]]},
        {g:"骤", sub:"zhòu · 步骤", strokes:[["横折","M18 25L33 22L37 24L32 46"],["竖折折钩","M20 31L22 34L21 50L36 47L40 50L35 76L33 77L26 73"],["提","M11 65L15 65L32 56"],["横","M43 20L65 17"],["竖","M46 21L48 25L47 41"],["竖","M57 19L60 22L59 46"],["横","M50 28L56 26"],["横","M50 35L55 33"],["提","M41 44L44 44L64 36"],["横撇","M64 27L78 26L72 35L64 42"],["点","M65 32L80 44"],["撇","M69 49L47 54"],["竖","M58 54L60 56L60 85"],["撇","M53 58L43 66"],["撇","M52 64L53 67L51 70L42 78"],["撇","M73 52L74 54L66 61"],["捺","M62 59L76 72L89 75"]]},
        {g:"慈", sub:"cí · 慈母", strokes:[["点","M37 18L44 25"],["撇","M61 12L63 15L54 26"],["横","M23 32L38 32L78 26"],["撇折","M35 36L36 39L31 49L39 48"],["撇折","M44 39L45 43L34 59L43 58"],["点","M43 54L47 58"],["撇折","M57 31L59 35L54 45L62 45"],["撇折","M68 35L70 38L57 55L69 54"],["点","M68 49L73 57"],["点","M27 67L23 82"],["卧钩","M36 66L43 77L55 83L67 83L73 81L66 70"],["点","M49 64L56 70"],["点","M70 62L80 68L82 72"]]},
        {g:"缝", sub:"féng · 缝纫机", strokes:[["撇折","M27 16L29 20L18 43L29 41"],["撇折","M34 31L35 34L22 57L34 53"],["提","M16 72L20 72L38 61"],["撇","M58 14L60 18L50 30"],["横撇","M59 22L69 21L70 24L62 33L50 43"],["捺","M56 26L77 40L88 41"],["横","M55 49L73 46"],["横","M54 57L73 54"],["横","M51 65L79 62"],["竖","M60 38L63 42L63 73"],["点","M40 30L46 37"],["横折折撇","M35 49L44 47L46 49L43 57L45 67L44 71"],["捺","M36 71L49 73L73 81L89 78"]]},
        {g:"纫", sub:"rèn · 缝纫机", strokes:[["撇折","M32 15L35 19L22 42L34 41"],["撇折","M40 30L42 33L26 55L41 52"],["提","M17 71L22 72L42 61"],["横折钩","M48 34L52 35L76 30L79 33L77 55L73 70L69 74L60 69"],["撇","M62 35L64 38L57 59L49 71L41 79"],["点","M51 45L48 57"]]},
        {g:"辛", sub:"xīn · 辛劳", strokes:[["点","M44 10L53 16"],["横","M32 24L68 20"],["点","M36 32L42 39"],["撇","M58 26L60 30L52 42"],["横","M16 48L77 41L85 43"],["横","M26 61L67 57L75 58"],["竖","M46 47L49 49L49 89"]]},
        {g:"买", sub:"mǎi · 买书", strokes:[["横钩","M27 25L65 20L70 24L63 32"],["点","M35 32L42 37"],["点","M29 41L39 49"],["横","M21 58L72 53L79 55"],["撇","M48 29L53 33L51 53L47 65L37 75L22 81"],["点","M52 60L69 76L72 83"]]},
        {g:"恩", sub:"ēn · 感恩", strokes:[["竖","M31 17L34 23L34 54"],["横折","M34 17L38 19L63 15L66 18L66 47L65 51L59 47"],["横","M40 31L60 27"],["撇","M48 21L50 23L49 33L40 46"],["点","M50 36L59 43"],["横","M37 52L56 48L59 50"],["点","M24 58L18 74"],["卧钩","M33 62L42 75L57 80L67 80L73 78L68 66"],["点","M46 58L54 65"],["点","M73 53L84 58L87 62"]]},
        {g:"送", sub:"sòng · 送学", strokes:[["点","M48 20L54 28"],["撇","M67 14L70 17L63 29"],["横","M47 36L73 33"],["横","M41 50L72 45L80 46"],["撇","M56 38L58 41L55 55L50 62L42 67"],["点","M64 56L73 63L75 68"],["点","M27 18L36 27"],["横折折撇","M15 45L27 42L31 43L28 53L32 64L31 68"],["捺","M15 72L33 70L71 81L87 78"]]},
        {g:"初", sub:"chū · 初雪", strokes:[["点","M33 12L43 20"],["横撇","M16 36L21 38L35 33L40 34L28 52L12 66"],["竖","M32 51L33 81"],["撇","M46 44L47 46L42 50"],["点","M38 51L46 58"],["横折钩","M51 37L75 34L79 35L77 57L73 71L69 74L60 69"],["撇","M59 39L62 41L58 56L50 68L41 76"]]},
        {g:"村", sub:"cūn · 山村", strokes:[["横","M15 40L46 34"],["竖","M30 12L35 17L32 84"],["撇","M31 40L25 54L11 70"],["点","M36 50L43 56"],["横","M48 40L81 35L89 36"],["竖钩","M65 12L70 15L70 75L68 81L58 76"],["点","M50 49L57 58"]]},
        {g:"悦", sub:"yuè · 喜悦", strokes:[["点","M19 37L16 52"],["点","M32 32L39 37"],["竖","M25 13L30 18L28 83"],["点","M46 19L53 27"],["撇","M67 11L70 14L59 29"],["竖","M45 35L48 39L51 54"],["横折","M50 36L67 34L70 36L65 47"],["横","M52 52L70 50"],["撇","M50 57L52 60L48 68L36 77"],["竖弯钩","M60 52L63 54L63 72L68 77L78 78L85 75L87 62"]]},
        {g:"鹭", sub:"lù · 白鹭", strokes:[["竖","M27 16L32 28"],["横折","M31 18L41 15L43 17L40 21"],["横","M33 26L44 23"],["竖","M35 26L36 29L35 37"],["横","M39 31L46 30"],["竖","M25 30L27 33L28 39"],["提","M21 42L25 43L45 35"],["撇","M54 12L55 15L47 24"],["横撇","M56 18L66 18L64 21L46 34"],["捺","M54 22L73 32L84 31"],["竖","M50 33L54 44"],["横折","M54 35L63 32L65 34L63 38"],["横","M56 43L66 41"],["撇","M42 40L43 41L39 47"],["横折钩","M40 50L58 47L56 60L54 61L50 59"],["点","M43 53L46 56"],["竖折折钩","M35 48L38 51L38 67L69 62L72 65L68 83L58 80"],["横","M22 76L56 73L63 75"]]},
        {g:"巧", sub:"qiǎo · 精巧", strokes:[["横","M19 28L43 24"],["竖","M29 29L32 34L31 48L29 50"],["提","M14 57L20 58L44 46"],["横","M49 24L85 20"],["竖折折钩","M59 27L61 29L55 45L72 43L77 47L74 62L69 74L65 78L56 73"]]},
        {g:"受", sub:"shòu · 感受", strokes:[["撇","M62 15L56 14L35 23"],["点","M33 28L39 36"],["点","M46 25L51 31"],["撇","M66 21L68 24L57 34"],["点","M24 40L25 43L21 57"],["横钩","M27 43L70 38L75 41L69 49"],["横撇","M37 53L57 51L59 53L55 64L44 77L26 82"],["捺","M34 60L65 82L86 84"]]},
        {g:"恒", sub:"héng · 恒心", strokes:[["点","M18 35L16 52"],["点","M32 33L40 39"],["竖","M26 14L30 19L28 82"],["横","M46 25L74 22"],["竖","M44 39L47 42L50 63"],["横折","M48 39L67 36L72 38L70 56L66 59"],["横","M51 51L64 49"],["横","M52 60L65 58"],["横","M37 73L78 70L86 72"]]},
        {g:"兴", sub:"xìng · 兴趣", strokes:[["点","M24 30L35 40"],["点","M39 21L50 31"],["撇","M65 19L68 23L54 48"],["横","M14 52L21 54L76 48L87 51"],["撇","M42 62L39 63L30 73L22 79"],["点","M56 58L71 72L75 79"]]},
        {g:"侣", sub:"lǚ · 书侣", strokes:[["撇","M32 15L35 20L33 26L23 41L12 55"],["竖","M27 39L30 44L29 81"],["竖","M44 27L47 30L49 45"],["横折","M48 27L68 25L70 28L67 35L65 37"],["横","M51 43L64 40L71 40"],["竖","M41 55L44 60L48 79"],["横折","M43 55L47 57L71 53L75 57L72 66L69 69"],["横","M49 75L68 71L75 72"]]},
        {g:"陪", sub:"péi · 陪伴", strokes:[["横折折折钩","M24 24L37 23L32 34L36 46L27 45"],["竖","M18 23L22 27L23 37L20 81"],["点","M55 14L64 21"],["横","M45 32L76 27"],["点","M47 39L52 45"],["撇","M66 31L69 35L61 49"],["横","M35 54L82 49L88 50"],["竖","M43 62L46 66L49 82"],["横折","M48 62L69 60L72 63L67 73"],["横","M51 79L66 76L73 77"]]},
        {g:"反", sub:"fǎn · 反复", strokes:[["撇","M69 19L62 17L39 25"],["撇","M31 24L35 29L31 58L24 71L13 80"],["横撇","M37 45L59 40L62 41L61 45L50 67L40 75L28 78"],["捺","M38 52L66 77L85 80"]]},
        {g:"推", sub:"tuī · 推荐", strokes:[["横","M18 38L40 34"],["竖钩","M29 12L33 15L32 73L30 78L21 73"],["提","M12 62L16 63L39 47"],["撇","M54 10L57 16L41 42"],["竖","M48 36L51 52L50 86"],["点","M62 19L71 26"],["横","M56 35L80 32"],["横","M58 48L78 45"],["横","M58 59L78 55"],["竖","M65 37L68 41L67 67"],["横","M53 70L81 68L87 69"]]},
        {g:"荐", sub:"jiàn · 推荐", strokes:[["横","M22 26L70 21L78 23"],["竖","M35 16L38 19L40 30"],["竖","M58 12L60 15L55 30"],["横","M29 40L66 36"],["撇","M44 30L47 33L35 53L25 64L13 71"],["竖","M29 52L32 57L32 83"],["横钩","M45 48L50 49L65 45L67 47L59 55"],["竖钩","M55 56L60 61L62 76L58 84L50 81"],["横","M40 65L74 61L82 62"]]},
        {g:"阅", sub:"yuè · 阅读", strokes:[["点","M34 16L42 23"],["竖","M24 23L27 29L24 77"],["横折钩","M51 21L72 18L77 21L77 78L74 80L63 77"],["点","M39 32L45 39"],["撇","M57 27L58 29L51 38"],["竖","M37 44L42 57"],["横折","M41 44L56 43L58 44L54 51"],["横","M43 54L58 53"],["撇","M42 58L43 61L42 64L31 73"],["竖弯钩","M51 57L52 68L56 71L67 68L67 60"]]},
        {g:"分", sub:"fēn · 分享", strokes:[["撇","M35 24L37 28L32 36L15 51"],["捺","M45 14L51 18L71 42L90 46"],["横折钩","M28 51L32 52L58 46L62 48L58 69L55 78L51 80L42 75"],["撇","M40 53L42 55L37 67L28 75L19 81"]]},
        {g:"享", sub:"xiǎng · 分享", strokes:[["点","M45 12L54 18"],["横","M25 27L74 23"],["竖","M34 34L37 35L40 45"],["横折","M39 34L59 31L61 33L57 39"],["横","M42 44L61 41"],["横钩","M33 50L38 51L57 48L59 50L52 57"],["竖钩","M46 57L52 62L53 77L49 84L42 80"],["横","M19 66L76 62L83 64"]]},
      ]},
      {name:"六年级生字", grade:6, glyphs:[
        {g:"蒙", sub:"měng · 蒙古", strokes:[["横","M26 22L66 18L73 20"],["竖","M38 14L41 16L43 28"],["竖","M56 10L59 13L55 27"],["点","M25 31L26 35L22 46"],["横钩","M28 35L72 29L76 32L69 39"],["横","M37 39L59 37"],["横","M34 47L60 45"],["撇","M42 51L23 60"],["弯钩","M39 55L48 59L53 70L52 80L49 85L39 81"],["撇","M44 58L23 70"],["撇","M47 61L47 64L40 71L22 82"],["撇","M64 47L65 51L52 59"],["捺","M53 62L73 76L89 77"]]},
        {g:"群", sub:"qún · 羊群", strokes:[["横折","M23 22L44 19L46 21L40 37"],["横","M10 35L50 29"],["横","M18 44L45 40"],["撇","M29 24L32 26L26 47L19 61L11 69"],["竖","M26 53L29 72"],["横折","M29 53L43 51L44 54L40 62"],["横","M31 67L46 65"],["点","M54 15L60 21"],["撇","M71 10L73 13L65 25"],["横","M53 32L78 28"],["横","M52 45L77 42"],["横","M49 58L80 53L88 54"],["竖","M61 34L65 37L64 87"]]},
        {g:"丁", sub:"dīng · 丁香", strokes:[["横","M19 28L25 29L74 23L82 25"],["竖钩","M47 28L51 31L51 75L49 79L38 74"]]},
        {g:"苞", sub:"bāo · 花苞", strokes:[["横","M23 27L68 22L75 23"],["竖","M36 17L40 19L42 31"],["竖","M57 12L60 15L54 31"],["撇","M44 34L40 35L27 47"],["横折钩","M37 43L58 38L62 40L57 60L55 62L49 58"],["横折","M34 52L44 50L46 53L42 59"],["横","M33 64L46 61"],["竖弯钩","M29 50L31 54L30 69L32 77L43 84L60 84L76 80L81 77L82 61"]]},
        {g:"忧", sub:"yōu · 忧愁", strokes:[["点","M18 38L15 54"],["点","M32 32L40 39"],["竖","M26 14L30 20L27 85"],["横","M41 42L75 38"],["撇","M53 16L57 20L52 57L45 73L34 83"],["竖弯钩","M58 49L60 52L60 75L64 80L75 82L84 79L86 78L86 65"],["点","M68 23L77 31"]]},
        {g:"愁", sub:"chóu · 忧愁", strokes:[["撇","M48 17L42 17L26 26"],["横","M16 38L46 33"],["竖","M36 24L39 26L38 59"],["撇","M36 37L32 44L20 54"],["点","M43 41L49 46"],["点","M50 30L55 36"],["撇","M74 23L76 26L68 34"],["撇","M58 15L62 18L60 43L55 52L47 56"],["捺","M63 39L75 52L87 55"],["点","M28 64L23 80"],["卧钩","M34 66L42 78L55 83L67 83L72 81L66 70"],["点","M48 60L57 68"],["点","M69 60L79 66L82 70"]]},
        {g:"悟", sub:"wù · 感悟", strokes:[["点","M19 38L16 56"],["点","M33 29L41 34"],["竖","M26 14L30 19L28 82"],["横","M47 22L74 19"],["竖","M56 24L58 26L57 30L50 49"],["横折","M45 37L67 34L70 37L64 48"],["横","M36 52L77 49L86 50"],["竖","M43 61L46 65L49 81"],["横折","M48 62L70 60L72 63L67 73"],["横","M51 76L73 76"]]},
        {g:"征", sub:"zhēng · 长征", strokes:[["撇","M34 12L36 17L19 36"],["撇","M33 32L36 37L34 41L21 57L11 67"],["竖","M31 50L31 82"],["横","M49 30L79 27"],["竖","M60 32L63 34L63 38L61 67"],["横","M66 48L81 48"],["竖","M46 46L49 49L50 68"],["横","M39 71L79 69L87 70"]]},
        {g:"胜", sub:"shèng · 胜利", strokes:[["撇","M20 22L23 25L23 29L22 55L18 68L11 81"],["横折钩","M26 25L34 22L38 24L38 69L36 79L25 75"],["横","M26 41L32 39"],["横","M25 54L32 52"],["撇","M49 31L52 34L50 40L41 53"],["横","M50 44L79 41"],["横","M51 59L77 57"],["竖","M61 17L64 21L62 74"],["横","M43 77L77 75L86 77"]]},
        {g:"利", sub:"lì · 胜利", strokes:[["撇","M51 22L44 21L23 30"],["横","M15 44L20 45L52 40"],["竖","M36 28L40 32L38 81"],["撇","M37 44L29 57L15 71"],["点","M42 50L49 59"],["竖","M58 32L61 35L61 59"],["竖钩","M72 16L76 19L76 74L74 80L62 74"]]},
        {g:"士", sub:"shì · 壮士", strokes:[["横","M17 49L23 50L75 43L82 46"],["竖","M46 18L50 22L50 66L48 70"],["横","M29 73L61 71L70 73"]]},
        {g:"悬", sub:"xuán · 悬崖", strokes:[["竖","M36 16L39 21L38 40"],["横折","M40 17L59 16L61 18L60 37L58 38"],["横","M42 27L54 25"],["横","M41 35L54 33"],["横","M20 44L73 39L80 41"],["撇折","M48 45L44 45L36 55L60 52"],["点","M58 46L66 56"],["点","M25 64L20 79"],["卧钩","M32 66L40 78L56 83L69 81L62 68"],["点","M45 60L52 68"],["点","M68 60L80 66L83 71"]]},
        {g:"崖", sub:"yá · 悬崖", strokes:[["竖","M49 10L52 13L50 25"],["竖弯","M34 16L36 20L35 29L66 24"],["竖","M69 12L71 16L67 30"],["横","M35 41L70 36"],["撇","M29 36L32 41L26 63L19 77L10 86"],["横","M41 49L64 46"],["竖","M50 40L53 45L51 57"],["横","M34 61L67 57L74 58"],["横","M39 71L65 69"],["竖","M50 61L52 64L51 78"],["横","M29 81L73 78L80 80"]]},
        {g:"典", sub:"diǎn · 典礼", strokes:[["竖","M26 34L30 38L36 58"],["横折","M32 34L34 36L68 32L71 35L66 52L64 55"],["横","M37 47L62 45"],["竖","M38 19L42 22L43 27L43 58"],["竖","M54 15L58 20L53 57"],["横","M17 62L77 57L86 59"],["撇","M43 68L40 69L33 77L23 84"],["点","M59 67L71 77L75 83"]]},
        {g:"礼", sub:"lǐ · 典礼", strokes:[["点","M33 16L44 24"],["横撇","M16 39L21 40L40 36L30 54L14 70"],["竖","M34 53L35 57L35 83"],["点","M40 49L47 57"],["竖弯钩","M52 19L57 23L55 57L58 74L67 78L83 75L85 74L84 59"]]},
        {g:"旗", sub:"qí · 国旗", strokes:[["点","M29 16L38 23"],["横","M13 39L43 34"],["横折钩","M31 47L39 51L33 71L29 75L22 70"],["撇","M28 39L30 42L26 52L10 69"],["撇","M54 12L56 15L46 32"],["横","M55 24L77 21"],["横","M47 41L79 36"],["竖","M52 32L55 35L54 62"],["竖","M67 27L71 30L68 61"],["横","M57 49L66 48"],["横","M57 57L66 56"],["横","M41 65L79 62L87 63"],["撇","M57 72L38 85"],["点","M67 70L76 79L78 84"]]},
        {g:"铭", sub:"míng · 铭记", strokes:[["撇","M34 14L37 18L32 29L21 44L12 52"],["横","M32 32L48 30"],["横","M25 44L44 41"],["横","M20 57L43 52"],["竖提","M28 46L31 49L31 71L43 64"],["撇","M62 14L65 17L62 23L46 45"],["横撇","M60 32L74 30L72 37L57 61L38 78"],["点","M52 42L58 48"],["竖","M54 62L57 65L59 82"],["横折","M59 65L77 61L79 63L77 72L74 73"],["横","M61 79L73 76L80 77"]]},
        {g:"竹", sub:"zhú · 竹节人", strokes:[["撇","M32 16L36 20L32 30L23 46L12 59"],["横","M26 45L49 41"],["竖","M33 46L35 49L34 78"],["撇","M61 15L65 19L64 22L57 38L46 55"],["横","M57 43L80 37L86 38"],["竖钩","M65 44L69 47L68 76L65 78L56 72"]]},
        {g:"具", sub:"jù · 玩具", strokes:[["竖","M34 18L38 25L38 57L36 60"],["横折","M39 19L41 20L60 16L64 20L62 56L59 57"],["横","M41 32L54 29"],["横","M41 42L54 40"],["横","M41 52L55 50"],["横","M16 63L21 65L79 59L87 61"],["撇","M44 70L41 70L25 84"],["点","M58 68L70 77L74 83"]]},
        {g:"球", sub:"qiú · 地球", strokes:[["横","M19 30L39 27"],["横","M18 49L37 46"],["竖","M31 32L29 34L27 63"],["提","M13 68L18 69L39 60"],["横","M43 36L71 32"],["竖钩","M54 13L58 17L58 75L56 80L46 76"],["点","M43 46L50 51"],["提","M36 68L40 68L52 57"],["撇","M77 43L74 42L63 52"],["捺","M60 50L75 66L90 69"],["点","M69 19L78 26"]]},
        {g:"宫", sub:"gōng · 故宫", strokes:[["点","M43 11L54 19"],["点","M27 26L27 30L22 44"],["横钩","M30 30L70 24L74 28L68 35"],["竖","M35 39L38 42L41 54"],["横折","M39 39L59 36L62 39L57 47"],["横","M43 50L62 50"],["竖","M30 60L34 64L38 82"],["横折","M37 63L65 59L68 62L65 71L62 73"],["横","M39 78L68 77"]]},
        {g:"殿", sub:"diàn · 宫殿", strokes:[["横折","M28 25L44 20L47 22L43 28"],["横","M27 35L46 31"],["撇","M22 23L25 26L22 52L18 66L10 78"],["横","M27 49L49 45"],["竖","M30 40L33 44L32 57"],["竖","M41 35L44 39L41 55"],["横","M24 60L52 56"],["撇","M35 66L22 81"],["点","M42 64L48 71"],["撇","M55 21L58 24L58 31L56 39L52 43"],["横折折","M60 23L70 19L70 37L75 39L86 38"],["横撇","M56 52L70 48L72 50L69 62L60 74L47 78"],["捺","M54 56L76 79L89 82"]]},
        {g:"历", sub:"lì · 历史", strokes:[["横","M36 23L42 24L72 19"],["撇","M29 21L33 26L30 52L24 65L13 75"],["横折钩","M36 48L41 49L68 43L74 45L71 64L67 76L64 79L54 73"],["撇","M52 31L55 35L50 57L42 71L31 82"]]},
        {g:"史", sub:"shǐ · 历史", strokes:[["竖","M29 30L32 35L37 51"],["横折","M32 30L36 31L64 27L68 30L65 40L62 42"],["横","M38 46L68 45"],["撇","M45 13L50 17L47 64L39 74L19 82"],["捺","M24 54L35 56L67 81L87 81"]]},
        {g:"文", sub:"wén · 文化", strokes:[["点","M40 12L50 20"],["横","M22 36L72 30"],["撇","M49 35L53 39L53 44L45 63L34 71L17 76"],["捺","M29 46L35 49L66 76L89 79"]]},
        {g:"洪", sub:"hóng · 洪水", strokes:[["点","M24 23L34 31"],["点","M18 40L26 47"],["提","M22 80L21 74L32 53"],["横","M40 41L46 41L77 35"],["竖","M45 24L49 29L49 54"],["竖","M64 15L68 19L63 52"],["横","M34 58L80 52L88 54"],["撇","M47 63L49 66L46 70L33 80"],["点","M64 63L75 76L77 82"]]},
        {g:"党", sub:"dǎng · 党员", strokes:[["竖","M47 12L50 16L48 31"],["点","M33 20L40 27"],["撇","M64 14L66 18L57 26"],["点","M26 32L27 37L22 49"],["横钩","M29 35L71 30L75 34L68 42"],["竖","M36 42L38 44L41 57"],["横折","M41 42L56 40L59 43L54 50"],["横","M42 55L60 52"],["撇","M40 58L42 61L37 71L23 83"],["竖弯钩","M51 54L54 58L54 78L57 82L71 83L81 80L81 66"]]},
        {g:"桑", sub:"sāng · 桑娜", strokes:[["横撇","M39 16L57 15L57 18L50 27L34 32"],["点","M40 21L56 27L60 31"],["横撇","M25 38L41 36L44 38L36 50L25 55"],["点","M29 43L39 49L42 54"],["横钩","M53 35L68 34L62 45L51 49"],["点","M53 41L67 47L71 51"],["横","M18 61L73 57L81 58"],["竖","M47 51L49 56L48 88"],["撇","M46 61L32 75L18 82"],["捺","M51 60L71 77L86 80"]]},
        {g:"娜", sub:"nà · 桑娜", strokes:[["撇点","M24 15L27 20L20 56L33 66L34 70"],["撇","M31 35L34 38L29 59L24 67L13 74"],["横","M10 45L14 46L31 39"],["横折钩","M40 29L53 27L57 29L55 64L52 68L46 65"],["横","M39 42L52 40"],["横","M37 52L52 50"],["撇","M44 30L46 32L45 47L36 66"],["横折折折钩","M70 29L77 25L81 27L76 40L84 48L87 56L84 63L73 58"],["竖","M63 26L67 30L66 88"]]},
        {g:"孤", sub:"gū · 孤儿", strokes:[["横钩","M16 27L20 28L32 24L36 25L36 29L29 37"],["竖钩","M26 37L31 49L30 71L27 76L17 70"],["提","M10 60L15 60L38 46"],["撇","M71 21L64 21L50 32"],["撇","M44 30L47 33L45 54L41 68L35 77"],["竖提","M52 33L56 35L56 73L65 66"],["点","M65 62L71 72"],["捺","M59 36L77 64L90 69"]]},
        {g:"穷", sub:"qióng · 贫穷", strokes:[["点","M43 12L52 19"],["点","M27 25L28 29L23 41"],["横钩","M31 28L70 24L75 27L69 35"],["撇","M38 34L39 37L38 40L29 48"],["点","M56 34L66 42"],["横折钩","M25 57L32 57L65 52L67 54L66 62L61 78L57 81L49 76"],["撇","M45 43L48 46L41 66L31 77L21 82"]]},
        {g:"争", sub:"zhēng · 战争", strokes:[["撇","M46 10L47 14L45 17L28 30"],["横钩","M45 21L57 20L61 21L50 36"],["横折","M32 39L66 35L69 39L64 54L62 56"],["横","M15 52L77 46L87 48"],["横","M30 62L68 60"],["竖钩","M47 39L50 42L49 80L47 84L36 78"]]},
        {g:"悲", sub:"bēi · 悲伤", strokes:[["竖","M40 17L44 20L44 53"],["横","M24 27L41 28"],["横","M26 38L42 37"],["横","M21 49L25 51L41 44"],["竖","M54 13L58 16L57 55"],["横","M60 24L75 22"],["横","M60 34L75 32"],["横","M60 45L73 42L78 43"],["点","M25 63L21 80"],["卧钩","M34 63L43 76L56 81L73 79L67 67"],["点","M47 58L55 66"],["点","M70 56L84 65"]]},
        {g:"伤", sub:"shāng · 悲伤", strokes:[["撇","M33 17L36 21L32 28L21 45L11 55"],["竖","M25 43L27 51L26 81"],["撇","M50 15L53 19L51 22L37 42"],["横","M49 32L75 27"],["横折钩","M38 53L43 54L69 48L73 50L70 69L66 77L63 80L55 75"],["撇","M55 37L57 41L50 63L43 75L33 85"]]},
        {g:"牙", sub:"yá · 伯牙", strokes:[["横","M38 22L66 18"],["撇折","M30 29L33 31L32 45L69 38L79 39"],["竖钩","M52 23L56 26L56 77L54 83L43 78"],["撇","M53 43L38 62L18 74"]]},
        {g:"期", sub:"qī · 子期", strokes:[["横","M20 28L52 24"],["竖","M27 17L31 20L31 25L30 56"],["竖","M42 11L46 15L43 53"],["横","M33 38L40 37"],["横","M33 47L40 46"],["横","M12 60L54 55"],["撇","M34 65L17 78"],["点","M42 63L48 70"],["撇","M57 24L61 27L61 31L59 59L52 74L42 84"],["横折钩","M64 25L74 23L78 26L79 76L77 79L68 76"],["横","M64 43L72 42"],["横","M62 56L73 55"]]},
        {g:"知", sub:"zhī · 知音", strokes:[["撇","M32 15L35 18L32 26L26 36L19 43"],["横","M29 36L52 32"],["横","M14 56L20 57L53 51"],["撇","M35 38L39 42L35 62L25 75L17 80"],["点","M41 61L49 67L51 73"],["竖","M54 43L57 48L60 71"],["横折","M58 43L76 41L79 43L77 59L75 60"],["横","M62 66L74 63L80 63"]]},
        {g:"谊", sub:"yì · 友谊", strokes:[["点","M27 16L38 24"],["横折提","M10 43L16 43L27 37L31 38L29 70L42 59"],["点","M56 14L64 20"],["点","M45 28L46 32L43 41"],["横钩","M48 30L74 26L78 29L73 36"],["竖","M50 43L52 52L51 75"],["横折","M53 44L67 42L70 45L70 71L68 72"],["横","M55 56L64 54"],["横","M54 66L64 65"],["横","M40 78L76 75L85 76"]]},
        {g:"闰", sub:"rùn · 闰土", strokes:[["点","M32 16L40 24"],["竖","M22 24L25 28L25 34L22 80"],["横折钩","M50 20L70 18L75 21L76 79L74 82L64 77"],["横","M37 37L61 34"],["横","M37 50L59 48"],["竖","M46 38L49 41L47 59"],["横","M31 63L59 60L67 62"]]},
        {g:"猹", sub:"chá · 猹", strokes:[["撇","M34 18L36 22L32 29L16 44"],["弯钩","M19 23L31 35L34 56L30 78L29 80L20 76"],["撇","M31 43L27 53L11 69"],["横","M42 31L77 27"],["竖","M55 15L59 18L58 48"],["撇","M56 32L47 44L38 50"],["捺","M61 32L74 44L88 47"],["竖","M45 52L48 56L50 73"],["横折","M50 55L64 51L70 53L67 68L65 70"],["横","M51 63L63 60"],["横","M52 70L64 68"],["横","M37 80L75 78L82 79"]]},
        {g:"境", sub:"jìng · 梦境", strokes:[["横","M16 42L39 37"],["竖","M25 19L30 24L27 58"],["提","M13 64L17 65L39 55"],["点","M53 10L62 16"],["横","M46 23L72 20"],["点","M47 29L52 34"],["撇","M64 24L65 26L60 35"],["横","M40 39L74 35L84 35"],["竖","M42 46L45 49L49 63"],["横折","M46 46L69 44L70 47L67 61"],["横","M49 55L62 52"],["横","M50 61L64 58"],["撇","M48 64L49 67L44 75L30 84"],["竖弯钩","M58 62L60 64L60 79L66 84L77 84L84 82L84 69"]]},
        {g:"好", sub:"hǎo · 美好", strokes:[["撇点","M30 16L34 20L25 56L39 67L42 72"],["撇","M40 36L42 40L35 61L28 69L18 75"],["横","M11 44L15 46L39 40"],["横钩","M48 27L53 28L70 24L72 26L63 37"],["竖钩","M59 38L63 40L65 46L67 69L65 75L62 80L53 76"],["横","M45 50L80 47L88 48"]]},
        {g:"往", sub:"wǎng · 向往", strokes:[["撇","M35 13L36 18L18 35"],["撇","M34 32L37 36L33 42L10 65"],["竖","M29 51L30 82"],["点","M54 15L65 23"],["横","M45 36L77 32"],["横","M45 53L74 51"],["竖","M57 38L60 43L59 68"],["横","M36 72L78 69L87 71"]]},
        {g:"鲁", sub:"lǔ · 鲁迅", strokes:[["撇","M45 9L46 12L44 15L31 25"],["横钩","M46 18L58 17L51 26"],["竖","M30 29L33 32L38 47"],["横折","M35 29L65 26L68 30L63 44"],["横","M41 37L59 35"],["竖","M48 30L50 33L49 43"],["横","M39 45L61 44"],["横","M17 54L22 55L76 50L83 52"],["竖","M35 59L38 63L37 85"],["横折","M40 62L56 57L61 60L61 88"],["横","M40 72L55 70"],["横","M39 83L57 80"]]},
        {g:"迅", sub:"xùn · 鲁迅", strokes:[["横折弯钩","M41 27L65 23L67 25L65 47L69 62L74 67L82 68L84 54"],["横","M39 45L59 43"],["竖","M48 28L51 31L51 39L46 69"],["点","M23 17L33 25"],["横折折撇","M14 45L27 41L31 43L27 53L31 63L30 67"],["捺","M14 71L18 72L32 70L70 81L86 78"]]},
        {g:"救", sub:"jiù · 救助", strokes:[["横","M16 39L48 35"],["竖钩","M31 17L35 20L35 73L33 78L22 73"],["点","M20 47L27 53"],["提","M12 69L16 68L29 58"],["撇","M45 43L46 45L39 51"],["点","M39 56L45 61L47 66"],["点","M42 23L50 30"],["撇","M62 16L65 21L52 45"],["横","M57 42L81 37"],["撇","M63 43L67 47L62 64L54 72L45 76"],["捺","M51 50L54 52L76 77L90 80"]]},
        {g:"助", sub:"zhù · 救助", strokes:[["竖","M22 26L25 30L25 38L24 65"],["横折","M28 29L39 25L43 28L41 57L39 61"],["横","M28 41L36 40"],["横","M28 53L37 51"],["提","M16 69L21 70L48 60"],["横折钩","M48 42L52 44L77 38L80 41L77 62L73 75L69 78L60 73"],["撇","M63 15L67 19L60 53L51 71L38 82"]]},
        {g:"敬", sub:"jìng · 敬爱", strokes:[["横","M14 31L52 28"],["竖","M25 20L28 23L30 36"],["竖","M41 15L45 18L40 37"],["撇","M33 40L20 54"],["横折钩","M27 50L41 46L46 48L41 77L38 80L31 76"],["竖","M15 58L18 61L20 74"],["横折","M20 58L30 57L32 59L29 66"],["横","M21 70L33 68"],["撇","M63 13L66 17L65 21L53 45"],["横","M59 40L82 37"],["撇","M67 42L70 45L66 61L59 70L48 77"],["捺","M53 49L74 74L89 79"]]},
        {g:"奉", sub:"fèng · 奉献", strokes:[["横","M32 23L66 20"],["横","M34 32L63 30"],["横","M22 44L69 37L76 39"],["撇","M46 11L49 16L44 35L40 45L26 60L13 67"],["捺","M57 42L76 60L90 62"],["横","M37 57L60 55"],["横","M28 69L62 65L70 66"],["竖","M46 47L49 50L49 90"]]},
        {g:"献", sub:"xiàn · 奉献", strokes:[["横","M21 34L47 31"],["竖","M31 17L34 20L30 43"],["竖","M15 46L19 53L18 77"],["横折钩","M19 46L42 42L45 44L45 74L44 76L37 74"],["点","M26 50L28 54"],["撇","M36 45L37 47L33 55"],["横","M23 58L40 56"],["横","M22 66L41 64"],["竖","M33 59L31 78"],["横","M51 48L78 44"],["撇","M59 18L63 22L60 59L57 70L47 79"],["捺","M64 49L75 73L89 79"],["点","M70 27L79 35"]]},
        {g:"多", sub:"duō · 贝多芬", strokes:[["撇","M47 11L48 15L45 20L29 32"],["横撇","M48 21L60 20L63 22L61 25L48 39L27 52"],["点","M37 30L43 35"],["撇","M57 42L40 57L31 62"],["横撇","M52 50L64 48L69 50L59 66L43 80L22 88"],["点","M39 60L48 68"]]},
        {g:"芬", sub:"fēn · 贝多芬", strokes:[["横","M21 28L69 23L79 25"],["竖","M36 17L40 19L42 33"],["竖","M58 12L61 16L56 32"],["撇","M38 38L40 41L34 48L18 60"],["捺","M53 35L79 55L91 56"],["横折钩","M33 56L61 52L63 54L56 78L54 80L47 77"],["撇","M43 58L45 61L39 71L23 82"]]},
        {g:"钢", sub:"gāng · 钢琴", strokes:[["撇","M32 13L35 17L30 28L11 51"],["横","M30 31L44 29"],["横","M24 43L42 40"],["横","M21 56L43 52"],["竖提","M29 45L32 48L32 72L44 64"],["竖","M48 26L51 30L52 37L50 76"],["横折钩","M53 28L76 25L81 28L81 75L80 78L69 73"],["撇","M68 34L70 37L67 48L55 63"],["点","M57 42L70 57L74 65"]]},
        {g:"盲", sub:"máng · 盲姑娘", strokes:[["点","M45 10L55 16"],["横","M15 29L75 23L84 24"],["竖弯","M34 30L37 32L36 40L64 37L73 39"],["竖","M35 48L38 53L37 85"],["横折","M39 49L60 47L64 50L64 88"],["横","M40 61L56 58"],["横","M40 70L57 68"],["横","M39 82L60 79"]]},
        {g:"姑", sub:"gū · 盲姑娘", strokes:[["撇点","M31 18L35 23L26 60L39 70L42 75"],["撇","M39 42L42 45L37 65L29 74L20 79"],["横","M10 50L15 51L38 45"],["横","M47 44L85 40"],["竖","M61 16L65 20L63 55L61 58"],["竖","M48 60L51 62L54 81"],["横折","M54 60L75 58L78 61L75 71L73 72"],["横","M56 78L70 75L77 76"]]},
        {g:"娘", sub:"niang · 盲姑娘", strokes:[["撇点","M29 16L33 21L25 58L40 69L42 73"],["撇","M38 38L41 42L35 63L27 73L18 78"],["横","M11 48L15 50L37 42"],["点","M55 10L63 17"],["横折","M53 28L66 24L71 25L70 42L67 45"],["横","M53 37L64 34"],["横","M53 46L66 43"],["竖提","M47 24L50 30L49 77L65 70"],["撇","M75 45L77 48L65 58"],["捺","M53 46L60 56L75 70L90 73"]]},
        {g:"京", sub:"jīng · 京剧", strokes:[["点","M44 10L54 18"],["横","M17 29L76 23L85 25"],["竖","M33 38L37 42L41 55"],["横折","M35 37L40 39L62 36L65 38L59 48"],["横","M42 53L57 50L63 51"],["竖钩","M48 53L51 56L50 79L48 82L40 78"],["撇","M32 60L24 75"],["点","M62 60L73 69L77 76"]]},
        {g:"剧", sub:"jù · 京剧", strokes:[["横折","M31 21L48 18L51 21L47 28"],["横","M30 35L52 30"],["撇","M25 19L29 24L25 53L17 70L10 80"],["横","M28 50L56 46"],["竖","M40 35L44 39L40 61"],["竖","M28 63L31 66L34 81"],["横折","M33 63L51 61L53 63L49 71"],["横","M35 75L54 74"],["竖","M59 32L62 35L61 60"],["竖钩","M72 14L76 18L77 77L76 82L63 78"]]},
        {g:"脸", sub:"liǎn · 脸谱", strokes:[["撇","M18 23L22 26L20 54L16 66L9 78"],["横折钩","M24 24L33 22L36 25L36 73L34 76L25 72"],["横","M24 41L31 39"],["横","M23 53L30 52"],["撇","M57 17L60 21L58 26L49 42L40 53"],["捺","M61 27L77 46L90 49"],["横","M49 49L67 47"],["点","M44 60L52 69"],["点","M54 56L59 63"],["撇","M67 53L69 57L61 75"],["横","M41 78L74 76L82 77"]]},
        {g:"谱", sub:"pǔ · 脸谱", strokes:[["点","M28 14L38 23"],["横折提","M10 44L30 39L29 70L39 62"],["点","M49 15L57 22"],["撇","M70 11L71 13L64 23"],["横","M47 28L76 25"],["竖","M52 31L54 33L55 49"],["竖","M63 29L65 32L63 47"],["点","M44 38L49 44"],["撇","M75 32L76 35L70 41"],["横","M38 52L82 48L88 49"],["竖","M48 58L50 62L49 83"],["横折","M52 59L68 57L71 59L72 85"],["横","M52 70L65 68"],["横","M52 80L68 77"]]},
        {g:"鞭", sub:"biān · 马鞭", strokes:[["横","M15 32L44 27"],["竖","M21 21L24 23L26 41"],["竖","M35 13L38 17L34 35"],["横","M28 39L37 37"],["竖","M17 47L22 58"],["横折","M21 47L39 44L41 46L38 52"],["横","M24 57L42 54"],["横","M12 66L43 62"],["竖","M28 40L30 45L30 85"],["撇","M53 15L55 18L54 23L42 41"],["竖","M47 38L49 48L48 81"],["横","M59 28L80 24"],["竖","M54 38L60 55"],["横折","M57 38L80 36L81 39L77 53"],["横","M62 46L74 44"],["横","M61 54L75 51"],["撇","M65 30L69 32L67 65L63 72L52 78"],["捺","M56 59L78 79L89 80"]]},
        {g:"腊", sub:"là · 腊八", strokes:[["撇","M20 22L23 26L22 54L18 66L11 80"],["横折钩","M26 25L33 22L37 25L37 68L35 78L26 74"],["横","M26 39L32 37"],["横","M24 53L31 52"],["横","M46 33L75 29"],["竖","M50 20L53 24L53 44"],["竖","M65 14L69 18L64 43"],["横","M41 48L76 43L83 44"],["竖","M48 54L51 59L50 82"],["横折","M53 55L68 53L71 56L71 77L70 80L66 79"],["横","M53 68L65 66"],["横","M52 79L67 77"]]},
        {g:"炮", sub:"pào · 鞭炮", strokes:[["点","M20 34L19 49"],["撇","M43 30L41 30L33 38"],["撇","M27 18L31 21L29 59L24 73L15 80"],["点","M31 56L39 65"],["撇","M55 13L58 17L57 20L45 40"],["横折钩","M51 35L73 30L76 31L73 56L70 60L63 56"],["横折","M47 46L58 45L60 47L56 54"],["横","M47 59L60 57"],["竖弯钩","M43 45L46 49L45 72L47 77L51 79L64 81L80 78L84 75L86 61"]]},
        {g:"庙", sub:"miào · 庙会", strokes:[["点","M45 10L57 18"],["横","M35 28L42 29L72 24"],["撇","M28 27L31 31L28 57L22 70L11 79"],["竖","M34 52L38 57L41 81"],["横折","M38 52L42 54L69 48L74 49L76 51L71 84"],["横","M45 65L65 63"],["竖","M51 34L55 39L53 75"],["横","M43 79L66 75"]]},
        {g:"会", sub:"huì · 庙会", strokes:[["撇","M45 14L48 18L40 33L27 47L14 57"],["捺","M50 23L73 46L91 50"],["横","M36 48L60 45"],["横","M24 60L67 56L73 57"],["撇折","M49 62L45 63L35 79L63 74"],["点","M59 67L68 76L71 82"]]},
        {g:"粥", sub:"zhōu · 腊八粥", strokes:[["横折","M21 26L31 24L34 26L30 36"],["横","M22 39L34 38"],["竖折折钩","M19 39L21 42L19 54L29 52L31 55L27 74L25 76L19 73"],["点","M38 35L43 42"],["撇","M57 29L59 31L53 39"],["横","M35 49L58 44"],["竖","M45 15L49 19L47 80"],["撇","M46 49L42 59L35 69"],["点","M50 57L57 63"],["横折","M63 22L73 20L77 23L72 35"],["横","M66 38L77 37"],["竖折折钩","M62 37L64 41L62 51L76 49L80 51L75 76L71 79L63 74"]]},
        {g:"甜", sub:"tián · 香甜", strokes:[["撇","M42 19L37 19L30 26L18 33"],["横","M13 45L43 40"],["竖","M30 29L33 32L30 55"],["竖","M20 57L23 60L26 76"],["横折","M25 58L40 56L41 59L37 67"],["横","M28 72L42 70"],["横","M45 42L80 38L89 38"],["竖","M51 26L54 29L54 77"],["竖","M69 18L73 21L73 69L71 81"],["横","M57 56L67 55"],["横","M56 74L67 71"]]},
        {g:"面", sub:"miàn · 面具", strokes:[["横","M32 22L39 23L70 19"],["撇","M45 25L47 28L39 38"],["竖","M19 41L24 46L28 78"],["横折","M24 42L64 37L75 37L78 41L73 79"],["竖","M38 42L41 45L43 72"],["竖","M55 40L57 44L56 70"],["横","M44 52L52 50"],["横","M44 63L52 61"],["横","M30 76L69 72"]]},
        {g:"唐", sub:"táng · 唐东杰布", strokes:[["点","M46 11L57 17"],["横","M36 26L42 27L73 22"],["撇","M30 24L33 28L28 56L22 71L14 82"],["横折","M40 40L68 36L71 38L66 52L64 54"],["横","M35 50L78 45L86 46"],["横","M40 59L70 57"],["竖","M51 29L54 33L52 64"],["竖","M37 69L40 72L43 87"],["横折","M42 69L66 67L70 70L65 78"],["横","M45 84L61 81L70 82"]]},
        {g:"东", sub:"dōng · 唐东杰布", strokes:[["横","M22 34L34 34L76 28"],["撇折","M46 11L49 16L33 56L70 53"],["竖钩","M48 41L52 46L51 78L50 81L38 75"],["撇","M33 65L24 80"],["点","M63 63L75 72L78 78"]]},
        {g:"杰", sub:"jié · 唐东杰布", strokes:[["横","M27 34L73 30"],["竖","M46 12L50 17L49 62"],["撇","M47 35L34 51L20 59"],["捺","M51 35L68 51L84 55"],["点","M23 66L19 84"],["点","M37 69L42 78"],["点","M54 68L60 77"],["点","M69 64L79 73L82 80"]]},
        {g:"布", sub:"bù · 唐东杰布", strokes:[["横","M21 31L74 24L83 26"],["撇","M46 11L48 18L37 42L26 56L16 64"],["竖","M38 46L37 69"],["横折钩","M40 46L70 43L72 46L70 64L69 65L61 61"],["竖","M50 34L54 38L53 89"]]},
        {g:"传", sub:"chuán · 传承", strokes:[["撇","M34 14L37 18L34 25L22 45L12 56"],["竖","M27 41L30 47L29 81"],["横","M45 32L73 29"],["横","M38 48L77 43L85 44"],["竖折撇","M57 13L61 17L54 58L70 56L74 58L64 75"],["点","M52 69L64 79L67 85"]]},
        {g:"荒", sub:"huāng · 荒岛", strokes:[["横","M21 27L68 22L77 24"],["竖","M34 16L38 19L41 32"],["竖","M58 11L61 15L55 31"],["点","M44 32L53 37"],["横","M25 43L69 40"],["竖弯","M39 46L37 52L39 55L65 54"],["撇","M31 61L34 65L31 78L28 83L21 87"],["竖","M45 61L47 64L47 84"],["竖弯钩","M58 59L61 62L61 80L66 84L74 85L84 82L84 69"]]},
        {g:"存", sub:"cún · 生存", strokes:[["横","M28 26L36 26L70 20"],["撇","M45 9L49 13L39 38L27 54L13 68"],["竖","M28 44L32 50L31 82"],["横钩","M46 38L50 40L67 35L69 38L61 46"],["竖钩","M56 46L62 53L63 74L59 82L51 78"],["横","M38 60L75 54L84 55"]]},
        {g:"尔", sub:"ěr · 尼尔斯", strokes:[["撇","M39 13L42 17L39 23L24 47"],["横钩","M34 37L67 31L71 35L62 43"],["竖钩","M46 43L51 48L50 76L48 79L37 74"],["撇","M32 54L24 69"],["点","M64 53L74 62L77 69"]]},
        {g:"汤", sub:"tāng · 汤姆", strokes:[["点","M28 18L37 26"],["点","M21 36L29 43"],["提","M25 80L24 74L36 49"],["横折折折钩","M45 22L49 23L63 20L66 22L49 44L76 41L81 43L78 63L72 77L68 81L59 75"],["撇","M51 47L53 49L51 55L40 67"],["撇","M64 44L67 46L61 61L44 80"]]},
        {g:"姆", sub:"mǔ · 汤姆", strokes:[["撇点","M29 16L33 21L23 58L36 67L40 72"],["撇","M37 37L40 40L34 59L28 68L16 75"],["横","M11 44L15 46L36 40"],["竖弯","M51 22L54 25L54 30L47 65L71 65L85 69"],["横折钩","M56 24L72 22L76 25L74 55L70 76L67 81L57 76"],["点","M60 32L65 38"],["横","M42 46L82 43L89 44"],["点","M57 50L63 58"]]},
        {g:"匆", sub:"cōng · 匆匆", strokes:[["撇","M39 12L42 15L41 18L31 35L23 44"],["横折钩","M34 35L69 29L76 33L72 60L67 76L61 81L53 75"],["撇","M42 36L44 40L40 48L24 64"],["撇","M56 34L59 38L48 60L38 72L28 79"],["点","M32 47L54 59L59 65"]]},
        {g:"钊", sub:"zhāo · 李大钊", strokes:[["撇","M33 14L36 18L32 25L23 39L12 51"],["横","M33 29L48 26"],["横","M26 41L44 38"],["横","M21 55L45 50"],["竖提","M30 43L34 46L33 71L48 64"],["竖","M56 31L59 34L58 57"],["竖钩","M70 12L75 16L76 76L74 81L63 76"]]},
        {g:"贞", sub:"zhēn · 坚贞", strokes:[["竖","M47 10L51 13L49 31"],["横","M53 21L69 17"],["竖","M33 31L36 37L35 68"],["横折","M38 33L61 30L66 33L66 67"],["撇","M46 42L51 46L49 62L46 72L39 79L26 85"],["点","M58 70L69 80L72 86"]]},
        {g:"董", sub:"dǒng · 董存瑞", strokes:[["横","M23 24L69 20L76 21"],["竖","M36 14L40 17L42 29"],["竖","M57 12L60 15L56 26"],["撇","M61 31L56 30L36 37"],["横","M19 44L24 45L73 39L80 41"],["竖","M32 50L35 53L38 69"],["横折","M37 50L65 48L67 51L64 63L61 63"],["横","M41 58L58 56"],["横","M39 67L59 65"],["竖","M46 36L50 40L48 81"],["横","M37 74L61 73"],["横","M23 84L71 82L79 84"]]},
        {g:"瑞", sub:"ruì · 董存瑞", strokes:[["横","M18 31L40 26"],["横","M18 48L38 44"],["竖","M27 32L29 36L27 61"],["提","M14 67L19 68L39 58"],["竖","M57 15L60 19L58 33"],["竖弯","M45 25L47 28L47 38L70 32"],["竖","M73 19L75 23L72 37"],["横","M46 49L72 45"],["撇","M56 50L57 52L53 59"],["竖","M39 61L42 67L43 83"],["横折钩","M44 63L78 57L81 60L79 80L78 82L70 78"],["竖","M52 64L53 65L54 78"],["竖","M62 61L65 63L64 82"]]},
        {g:"暗", sub:"àn · 暗堡", strokes:[["竖","M16 26L19 33L18 73"],["横折","M22 27L30 25L34 28L33 74"],["横","M22 49L29 46"],["横","M21 71L30 68"],["点","M54 11L63 19"],["横","M46 28L75 25"],["点","M48 35L52 41"],["撇","M65 28L67 31L61 44"],["横","M37 49L79 43L86 45"],["竖","M47 56L50 61L50 84"],["横折","M52 58L66 55L71 58L70 86"],["横","M52 70L64 68"],["横","M52 81L65 78"]]},
        {g:"炸", sub:"zhà · 炸药包", strokes:[["点","M19 33L19 47"],["撇","M39 26L41 29L34 37"],["撇","M27 14L32 17L29 58L24 71L13 79"],["点","M32 56L41 64"],["撇","M54 12L58 15L55 22L38 46"],["横","M51 34L83 28"],["竖","M58 36L61 39L61 87"],["横","M63 47L78 45"],["横","M63 61L80 59"]]},
        {g:"药", sub:"yào · 炸药包", strokes:[["横","M23 27L73 22L80 24"],["竖","M36 17L40 20L42 32"],["竖","M59 12L62 15L56 32"],["撇折","M34 35L36 39L26 54L37 54"],["撇折","M43 45L44 49L31 67L45 64"],["提","M21 79L26 80L48 71"],["撇","M59 34L61 37L59 42L49 54"],["横折钩","M60 46L72 43L76 45L74 67L70 81L67 83L58 77"],["点","M53 57L60 64"]]},
        {g:"务", sub:"wù · 服务", strokes:[["撇","M43 11L45 16L36 27L25 38"],["横撇","M43 23L60 21L61 23L54 35L40 48L20 56"],["捺","M40 30L71 50L88 50"],["横折钩","M29 61L63 58L65 60L63 70L58 80L55 83L48 77"],["撇","M47 49L50 52L44 67L36 79L26 87"]]},
        {g:"义", sub:"yì · 意义", strokes:[["点","M35 28L45 36"],["撇","M57 25L60 30L59 41L51 61L38 72L18 79"],["捺","M27 43L32 46L51 66L64 77L88 81"]]},
        {g:"斗", sub:"dòu · 奋斗", strokes:[["点","M35 21L46 29"],["点","M33 36L43 43"],["横","M14 55L20 56L78 49L87 51"],["竖","M51 11L57 15L56 89"]]},
        {g:"班", sub:"bān · 老班长", strokes:[["横","M19 30L39 27"],["横","M19 48L38 45"],["竖","M27 32L30 37L28 64"],["提","M15 69L20 70L40 62"],["点","M44 39L43 52"],["撇","M49 16L53 19L53 24L51 56L43 73L32 82"],["横","M60 27L82 25"],["横","M59 49L79 47"],["竖","M65 30L68 32L68 37L68 66L66 68"],["横","M52 71L81 68L87 70"]]},
        {g:"钩", sub:"gōu · 鱼钩", strokes:[["撇","M32 14L35 18L30 28L11 52"],["横","M31 32L44 29"],["横","M24 44L42 40"],["横","M20 59L42 54"],["竖提","M29 46L32 48L31 73L43 65"],["撇","M57 13L60 17L59 21L45 44"],["横折钩","M53 36L75 32L79 35L76 63L72 76L68 80L60 74"],["撇折","M55 42L57 45L51 60L65 57"],["点","M62 51L68 60"]]},
        {g:"棋", sub:"qí · 下棋", strokes:[["横","M14 39L40 35"],["竖","M26 13L31 18L28 84"],["撇","M28 40L22 53L10 69"],["点","M32 48L40 53"],["横","M43 35L80 29"],["竖","M48 19L52 23L52 28L51 61"],["竖","M66 11L70 15L67 59"],["横","M55 44L63 43"],["横","M54 54L64 52"],["横","M37 65L79 59L88 60"],["撇","M56 71L40 86"],["点","M67 70L78 78L81 84"]]},
        {g:"专", sub:"zhuān · 专心", strokes:[["横","M31 30L37 31L67 27"],["横","M17 47L22 48L75 41L82 43"],["竖折撇","M47 13L51 17L42 59L62 57L65 59L55 76"],["点","M43 70L55 80L58 86"]]},
        {g:"度", sub:"dù · 态度", strokes:[["点","M48 11L56 17"],["横","M33 26L44 26L72 21"],["撇","M28 24L31 29L27 55L22 70L12 83"],["横","M34 41L69 36L76 37"],["竖","M43 31L45 33L47 51"],["竖","M59 27L62 31L58 45"],["横","M49 50L57 48L63 48"],["横撇","M41 59L60 56L62 57L57 68L46 78L29 83"],["捺","M40 64L71 83L87 83"]]},
        {g:"辩", sub:"biàn · 辩论", strokes:[["点","M25 13L33 19"],["横","M20 28L39 24"],["点","M20 34L23 40"],["撇","M33 29L34 32L29 43"],["横","M14 47L40 43"],["横","M16 58L40 53"],["撇","M26 47L29 49L27 64L19 81"],["点","M45 15L52 22"],["横折提","M37 35L50 33L49 58L57 51"],["点","M65 11L72 17"],["横","M60 28L81 24"],["点","M62 34L65 40"],["撇","M76 28L77 31L72 42"],["横","M56 46L81 41L89 42"],["横","M57 57L78 54L84 54"],["竖","M66 46L69 49L69 88"]]},
        {g:"论", sub:"lùn · 辩论", strokes:[["点","M28 17L39 25"],["横折提","M12 46L19 47L29 43L32 44L30 73L42 65"],["撇","M56 17L60 21L54 32L37 55"],["捺","M60 27L77 46L90 49"],["撇","M66 50L68 53L54 63"],["竖弯钩","M49 51L51 54L51 74L53 79L64 81L75 78L77 76L77 65"]]},
        {g:"孔", sub:"kǒng · 孔子", strokes:[["横钩","M21 27L26 28L39 24L43 24L44 27L36 38"],["竖钩","M32 38L36 41L38 47L39 68L35 77L26 73"],["提","M13 60L18 61L49 44"],["竖弯钩","M54 17L59 21L57 56L60 74L68 79L82 78L84 76L85 60"]]},
        {g:"号", sub:"hào · 问号", strokes:[["竖","M33 19L36 22L39 38"],["横折","M38 19L60 17L63 20L58 29"],["横","M41 36L58 32L64 32"],["横","M16 46L74 41L82 43"],["竖折折钩","M42 46L44 48L41 57L58 55L62 57L60 69L54 79L52 81L43 74"]]},
        {g:"未", sub:"wèi · 未来", strokes:[["横","M34 31L64 26"],["横","M22 48L65 41L74 42"],["竖","M45 11L49 17L48 88"],["撇","M46 47L33 64L16 76"],["捺","M51 46L73 72L90 75"]]},
        {g:"器", sub:"qì · 机器人", strokes:[["竖","M25 19L28 22L31 34"],["横折","M29 19L42 17L44 20L41 26"],["横","M32 31L44 29"],["竖","M53 16L55 19L58 31"],["横折","M57 16L70 15L71 17L67 24"],["横","M59 29L72 27"],["横","M27 44L70 40"],["撇","M45 34L48 37L48 39L41 53L33 59L21 62"],["捺","M49 45L68 58L82 58"],["点","M71 32L79 37"],["竖","M22 67L25 71L28 83"],["横折","M27 67L40 66L42 68L38 76"],["横","M29 81L43 79"],["竖","M52 67L55 71L57 83"],["横折","M56 67L71 65L73 69L69 75"],["横","M59 80L74 79"]]},
      ]},
    ];
    groups.forEach(function(G){
      var exists = TRACE_SETS.chinese.groups.some(
        function(x){ return x.name === G.name; });
      if(!exists) TRACE_SETS.chinese.groups.push(G);
    });
  })();

  ZH_SUBJECTS.chinese = {
      name:"语文", en:"Chinese", ico:"📖", groups:CHINESE_GROUPS,
      greetingText:"我们一起学语文吧！选一节课！",
      greetingSpeak:"你好！我是Sunny！我们一起学语文吧！选一节课！",
      diffDesc:{
        easy:"拼音汉字慢慢认，只听和点选，不用开口。",
        default:"认字读句，古诗一句一句跟读。",
        hard:"自己读、自己背，更挑战！"},
      diffSpeak:{
        easy:"简单模式！慢慢认，不用开口，点一点就好！星星是三分之一。",
        default:"默认模式！认字读句，星星正常计算。",
        hard:"挑战模式！自己读自己背，星星翻倍！"},
      how:[["👂", "1. 先听Sunny讲"], ["🗣️", "2. 大声读出来"],
        ["⭐", "3. 读对得星星"]],
      grownups:"家长看这里：语文栏目顶部有三条并列的学习线——📚教材学习、🧱基础教学和📖绘本阅读。基础教学是引入教材前的从零基础课共17节：🌱零基础起步（认识汉字、拼音是什么、单韵母、声母、声调、拼读入门）、识字起步（天地人、数字、大自然、身体、家人、小动物，带汉字故事组词造句）、词语和句子起步（词语、句子、量词、反义词、标点），每课都从小白开始详细讲解、讲解页有小互动答题，练习只练本课内容不跳易错题，不用选年级点一组就能开始，完成标记和星星与教材共用。绘本（22本，未读在前、已读在后，点读跟读、读完得星星）不用再去单独栏目。教材按人教版（统编）课本排：先选版本和年级（一至六年级），再选上册/下册和单元，选好的年级会记住。内容覆盖一至六年级范围，"
        + "一年级上册照课本目录45节课，五年级上册照统编版目录8单元25课加口语、习作、语文园地等共50节课，一年级下册和二年级每学期31-33节课，其余三至六年级学期25-32节课（课文原创复述+生字、古诗文、习作/口语交际、语文园地），按单元排：拼音（声母、韵母、整体认读、"
        + "声调、拼读）、识字（天地人、金木水火土、姓氏歌、场景歌、"
        + "贝的故事等）、课文（每篇一课：秋天、乌鸦喝水、"
        + "小蝌蚪找妈妈、亡羊补牢等，生字词+原创复述）、"
        + "古诗（咏鹅、江南、静夜思等24首必背古诗）、"
        + "语文园地（量词、反义词、偏旁部首）和口语交际"
        + "（打电话、做手工等）。每课先有基础说明，再练习。"
        + "简单只听和点选，不开麦克风、不校验读音；"
        + "默认跟读句子和古诗，挑战自己读、自己背。"
        + "选择题有两次机会：第一次答错只给提示，第二次答对得半颗星。"
        + "朗读点 🎤 按钮后才录音检查（比较宽容，录音不保存），读错会再示范，"
        + "导航、聊天、游戏和选择题都点按钮，不开麦克风。"
        + "不会一直卡住。星星与英语、数学共用按日期累计记录："
        + "简单×1/3、默认×1、挑战×2。每节课穿插语文易错题（形近字、同音字、多音字、量词、反义近义、词语搭配、句子排序、标点、把字句被字句、扩句缩句、修辞、古诗与阅读理解），"
        + "按年级分层，挑战模式更多；每学期末有一节易错题专项。错题记入语文错题本并标注易错点。Sunny朗读课文、句子和讲解时，读到的汉字会在正文里高亮放大，拼音一起放大，方便小朋友看清哪个字读哪个音调。Sunny用中文语音讲语文。"
    };
  addTrapLessons("chinese");
  /* pinyin sound/syllable caches may have been built
     before this data arrived: rebuild on next use */
  pinyinSoundMap = null;
  pinyinSyllableSet = null;

  }
})(window.SunnyScope);
