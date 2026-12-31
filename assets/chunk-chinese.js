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
