/* Kids English AI Tutor — 绘本 Picture books column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){
  var BOOKS = [
    {id:"bremen-musicians", title:"不来梅的音乐家", ico:"🎵",
     color:"#ffe8cc", level:"适中", from:"格林童话", pages:[
      ["🐴🌾","老驴在磨坊里干了一辈子活，背也驼了，腿也慢了。主人嫌它老了，不想再喂它。"],
      ["🎵🐴","老驴想：我去不来梅城吧，那里的人喜欢音乐，我可以当音乐家。它背起小包，慢慢上路了。"],
      ["🐶🌲","路上它遇见一只老猎狗，趴在树下喘气。猎狗说：我跑不动了，主人不要我了。"],
      ["🐴🐶","老驴说：别难过，跟我去不来梅吧，我们一起唱歌。猎狗站起来，摇着尾巴跟上了。"],
      ["🐱🏠","走着走着，他们又遇见一只老猫，坐在路边发愁。老猫说：我抓不动老鼠了，没人要我了。"],
      ["🐓🌅","接着，他们听见公鸡在篱笆上大叫。公鸡说：主人要把我煮了吃，我正着急呢！"],
      ["🐴🐶🐱🐓","四个老朋友一起赶路，互相打气。天黑的时候，他们看见森林里有一间亮着灯的小屋。"],
      ["🪟👀","老驴凑到窗边一看，屋里坐着几个强盗，桌上摆满了好吃的。朋友们小声商量了一个办法。"],
      ["🎶💥","老驴站好，猎狗跳上驴背，老猫爬上狗背，公鸡飞到最上面。他们一起大声唱起来，又叫又喊！"],
      ["🏃💨","强盗们吓坏了，以为来了怪兽，丢下吃的就跑。朋友们走进小屋，吃得饱饱的。"],
      ["🏠🌟","小屋暖暖的，他们决定住下来，再也不分开。Sunny说：年纪大了也有本事，朋友团结起来，力量就大了。"]
     ]},
    {id:"snow-white", title:"白雪公主和七个小矮人", ico:"🍎",
     color:"#ffe3e3", level:"适中", from:"格林童话", pages:[
      ["👸🌸","白雪公主皮肤白白的，心地也善良，宫里的人都喜欢她。可是坏王后嫉妒她，把她赶出了王宫。"],
      ["🌲😢","公主一个人走进大森林，又累又怕。她走啊走，终于看见一间小小的木屋。"],
      ["🏠🧹","屋里乱乱的，桌上摆着七个小碗。公主把屋子收拾干净，还煮了一锅热汤，然后在小床上睡着了。"],
      ["👷🏠","晚上，七个小矮人挖矿回来了，看见干净的屋子，惊讶极了。他们发现公主，听她讲了自己的遭遇。"],
      ["🤝🍲","小矮人说：你就住在这里吧，我们保护你。公主每天做饭打扫，小矮人出去挖矿，大家像一家人。"],
      ["👵🍎","坏王后知道了，又嫉妒又生气。她扮成老奶奶，提着一篮红苹果，来到小屋门口。"],
      ["🍎😴","公主好心开门，接过苹果咬了一口。苹果里有毒，公主一下子倒在地上，睡着了，怎么叫也叫不醒。"],
      ["😢👷","小矮人回家看见了，伤心得哭起来。他们把公主放在水晶棺里，每天轮流守着她，盼她醒来。"],
      ["🤴🌲","一天，王子路过森林，看见了公主。他听小矮人讲完故事，心疼极了，轻轻抬起水晶棺想带她回去医治。"],
      ["🌸😊","棺材一晃，毒苹果从公主嘴里掉了出来。公主睁开眼睛，醒了过来，大家高兴得跳起来。"],
      ["💛🌟","公主和王子结了婚，还请七个小矮人住进王宫。Sunny说：善良的人遇到困难，总会有人愿意帮助她。"]
     ]},
    {id:"ugly-duckling", title:"丑小鸭", ico:"🦢",
     color:"#d0ebff", level:"简单", from:"安徒生童话", pages:[
      ["🥚🦆","鸭妈妈孵了好多天，小鸭子一只只钻出来。最后剩下一只大大的蛋，过了好久才裂开。"],
      ["🐣😮","钻出来的小鸭灰灰的，个子比哥哥姐姐都大。大家看着它说：这只小鸭真丑！"],
      ["😢🌧️","哥哥姐姐不和它玩，鸡鸭也笑话它。丑小鸭难过极了，一个人悄悄离开了农场。"],
      ["🌾🦆","它来到湖边，想和野鸭做朋友。野鸭摇摇头说：你太丑了，我们不跟你玩。"],
      ["❄️🥶","冬天来了，湖水结了冰，丑小鸭又冷又饿。它躲在芦苇丛里，靠着一点点力气撑着。"],
      ["👴🏠","一位好心的老爷爷发现了它，把它带回家。可是屋里的猫和鸡也欺负它，它只好又离开了。"],
      ["🌱☀️","日子一天天过去，春天终于来了。冰化了，花开了，丑小鸭觉得自己的翅膀有力气了。"],
      ["🦢💧","它飞到湖边，看见几只美丽的白天鹅。它低下头，以为天鹅也会笑话它。"],
      ["💧✨","它看见水里的倒影，惊呆了：羽毛雪白，脖子长长的。原来它自己也变成了一只白天鹅！"],
      ["🦢🦢","天鹅们游过来，亲热地围着它。它想起受过的苦，眼睛湿润了，心里却暖暖的。"],
      ["🌟🦢","Sunny说：不要笑话长得不一样的伙伴。每个人都会长大，只要不放弃，总会找到属于自己的天空。"]
     ]},
    {id:"thumbelina", title:"拇指姑娘", ico:"🌷",
     color:"#f3d9fa", level:"适中", from:"安徒生童话", pages:[
      ["🌷👧","一位妈妈种下一颗神奇的种子，开出一朵大花。花心里坐着一个小小的姑娘，只有拇指那么大。"],
      ["🛏️🌸","妈妈用胡桃壳给她做小床，用花瓣做被子。拇指姑娘每天唱歌，家里充满了笑声。"],
      ["🐸🌙","一天夜里，青蛙妈妈偷偷跳进来，把她抱走了。青蛙想让她给自己的儿子当新娘。"],
      ["🍃💧","拇指姑娘被放在荷叶上，四周都是水，她伤心得哭了。小鱼听见哭声，咬断了荷叶的茎。"],
      ["🍃🌊","荷叶顺着水漂走，拇指姑娘得救了。她漂啊漂，最后被一只金龟子带到了树上。"],
      ["❄️🍂","秋天到了，天气越来越冷，拇指姑娘没有吃的。她在田野里走着，冻得直发抖。"],
      ["🐭🏠","田鼠奶奶收留了她，给她热汤和暖被窝。拇指姑娘每天帮忙打扫，还陪奶奶讲故事。"],
      ["🐦❄️","一天，她在地洞里发现一只受伤的燕子，翅膀冻僵了。她把自己的被子盖在燕子身上，天天照顾它。"],
      ["🌸🐦","春天来了，燕子好了，对她说：谢谢你救了我。燕子背起她，飞过高山和大海。"],
      ["🌷☀️","他们来到一个温暖的花园，花儿开得像小太阳。花心里住着一位花王子，笑着迎接她。"],
      ["🌟🌸","拇指姑娘在花园里安了家，每天快乐地唱歌。Sunny说：你真心帮助别人，别人也会在你困难时帮助你。"]
     ]},
    {id:"aladdin-lamp", title:"阿拉丁和神灯", ico:"✨",
     color:"#fff3bf", level:"适中", from:"一千零一夜", pages:[
      ["👦🏠","阿拉丁是个善良的男孩，和妈妈住在一间小屋里。家里很穷，他常常帮邻居跑腿干活。"],
      ["🧙🕳️","一天，一个陌生人说山洞里有宝藏，请他帮忙去取。阿拉丁钻进山洞，看见金银珠宝闪闪发光。"],
      ["💡👦","他没有贪心，只拿起陌生人说的那盏旧油灯。陌生人想抢灯，阿拉丁不给，陌生人气得关上了洞口。"],
      ["🧞✨","阿拉丁被关在黑洞里，又怕又饿。他擦了擦油灯想看清楚，灯神一下子冒了出来！"],
      ["🍞🏠","灯神说：我可以实现你的愿望。阿拉丁先要了吃的和一间新房，让妈妈过上好日子。"],
      ["🤝💛","他还把粮食分给穷邻居，谁家有困难他都帮忙。大家都说，阿拉丁的心比金子还亮。"],
      ["🧙💡","陌生人知道了，又来骗灯。他扮成卖灯的人，用新灯换走了旧油灯。"],
      ["😢👦","阿拉丁发现上当了，着急得不得了。他没有放弃，骑上快马，一路追赶陌生人。"],
      ["🏰💡","他趁陌生人睡着，悄悄拿回油灯，擦了擦。灯神出现，把被偷走的东西全都送了回来。"],
      ["🌸😊","阿拉丁回到家，妈妈高兴得抱住他。他把多余的财宝分给大家，城里的人都过上了好日子。"],
      ["🌟✨","阿拉丁的故事讲完了，城里的人都记得他的好。Sunny说：有好东西要记得分享，不贪心、肯动脑筋，才能守住自己的幸福。"]
     ]},
    {id:"sinbad-voyage", title:"辛巴达航海", ico:"⛵",
     color:"#c5f6fa", level:"适中", from:"一千零一夜", pages:[
      ["⛵🌊","辛巴达从小喜欢大海，长大后当了水手。他坐着大船，装满货物，去远方做买卖。"],
      ["🏝️🌴","船停在一座小岛边，水手们上岸休息。辛巴达看见一个大大的白蛋，比房子还高。"],
      ["🦅🥚","原来那是巨鸟的蛋，巨鸟飞回来，翅膀遮住了太阳。水手们吓得赶紧跑回船上。"],
      ["🌊💨","大风刮起来，巨浪把船打翻了。辛巴达抱住一块木板，在海上漂了好久。"],
      ["🏝️😮","他漂到一座陌生的岛，岛上的人救了他。大家给他吃的，还请他讲大海的故事。"],
      ["🧭⭐","辛巴达不慌张，每天看着星星记方向。他帮岛上的人修船、教他们看天气。"],
      ["⛵🤝","一艘商船路过，船长愿意带他回家。辛巴达把岛上人送的礼物，分了一半给船长表示感谢。"],
      ["🌊🐋","回家的路上，他们又遇见大鲸鱼，船摇得厉害。辛巴达指挥大家收帆，稳稳地躲了过去。"],
      ["🏠😊","大船平安回到港口，家人跑来迎接他。辛巴达把货物卖了，还帮助了穷水手。"],
      ["📖👦","孩子们围着他听航海故事，眼睛亮亮的。他说：大海很美，但也要敬畏它、准备好再出发。"],
      ["🌟🧭","辛巴达把航海的故事讲给孩子们听，孩子们听得入了迷。Sunny说：勇敢探索世界是好事，遇到危险不慌张，还要记得帮助身边的人。"]
     ]},
    {id:"nuwa-mends-sky", title:"女娲补天", ico:"🌈",
     color:"#e5dbff", level:"适中", from:"中国古代神话", pages:[
      ["👩🌏","很久很久以前，女娲用泥土捏出了人，大地热闹起来。人们种田、盖房，过着安稳的日子。"],
      ["⚡🌧️","忽然有一天，天上破了一个大洞。雨水像瀑布一样倒下来，河水涨得老高。"],
      ["🌊😢","洪水淹了田地和房屋，人们爬到山上，又冷又怕。野兽也跑出来，大家没法安生。"],
      ["👩💪","女娲看见人们受苦，心里着急。她决定：我要把天补好，让大家重新过上好日子。"],
      ["🪨🔴","她走遍高山大河，找来五种颜色的石头：红、黄、蓝、白、黑。她把石头一块块搬到山顶。"],
      ["🔥🪨","女娲架起大火，把石头烧得通红，化成彩色的浆。她用浆一点一点糊住天上的洞。"],
      ["🐢🦶","天补好了，可天边还是歪的。她砍下大乌龟的四只脚，立在四方，把天稳稳撑住。"],
      ["🌊⛰️","她又堆起芦苇灰，堵住洪水。洪水慢慢退了，田地露出来，野兽也回到了山林。"],
      ["☀️🌈","太阳重新出来，天边挂着一道彩虹。人们走下山，修房子、种庄稼，笑声又回来了。"],
      ["🙏🌸","大家感谢女娲，她却摆摆手说：只要你们平安，我就放心了。从此人们安居乐业。"],
      ["🌟💪","大地恢复了安宁，人们又过上了好日子。Sunny说：遇到大困难不要怕，动脑筋、肯出力，一点一点就能把问题解决。"]
     ]},
    {id:"jingwei-sea", title:"精卫填海", ico:"🐦",
     color:"#d3f9d8", level:"简单", from:"中国古代神话", pages:[
      ["👧🌊","炎帝的小女儿叫女娃，她活泼爱笑，最喜欢去东海边玩。她看着海浪，觉得大海真美。"],
      ["⛵💨","一天，她坐小船出海，忽然狂风大作，海浪把小船打翻了。女娃掉进海里，再也没有回来。"],
      ["🐦😢","她的魂魄变成一只小鸟，叫精卫。精卫望着大海，想起自己，想起被海浪带走的伙伴。"],
      ["🪨🐦","精卫下定决心：我要把大海填平，不让它再害人。她衔起一颗小石子，飞向大海。"],
      ["🌊🪨","她把石子丢进海里，又飞回西山，再衔一颗。一天又一天，她飞了无数个来回。"],
      ["☀️🌧️","晴天她飞，雨天她也飞，羽毛湿了也不停。海浪笑她：你这么小，填得满我吗？"],
      ["🐦💪","精卫回答：我每天坚持，一颗一颗丢，总有一天能填平。她说完，又衔起一颗石子。"],
      ["🦅🐦","别的鸟儿被她感动了，也来帮忙衔石子、丢树枝。海边的小石子越堆越多。"],
      ["🌊🌅","大海还是那么大，可精卫一点也不灰心。每天天一亮，她的叫声就响在海面上。"],
      ["👦🐦","人们听说了精卫的故事，都佩服她的坚持。孩子们学她，做事有始有终，不半途而废。"],
      ["🌟🐦","精卫的故事传了一代又一代，人们都记得这只小鸟。Sunny说：认准目标就坚持到底，哪怕力量小，也能做出不平凡的事。"]
     ]},
    {id:"sima-guang-jar", title:"司马光砸缸", ico:"🏺",
     color:"#ffe8cc", level:"适中", from:"历史故事", pages:[
      ["👦📖","司马光小时候爱读书，也爱动脑筋。伙伴们都喜欢和他一起玩，因为他总有好办法。"],
      ["🌳🏺","一天，几个小朋友在院子里玩捉迷藏。院子角落有一口大水缸，装满了水。"],
      ["😱💧","一个小朋友爬上缸沿看水，一不小心，扑通掉进了缸里。他在水里挣扎，喊不出声。"],
      ["📣😨","小朋友们吓坏了，有的哭，有的跑去喊大人。可是大人一时赶不过来，情况很危险。"],
      ["🧠👦","司马光没有慌，他飞快地想：人离开水来不及，那就让水离开人！他抱起一块大石头。"],
      ["🪨🏺","他用力把石头砸向水缸，只听哗啦一声，缸破了一个大洞。水哗哗地流了出来。"],
      ["🤗💧","水流完了，掉进缸里的小朋友得救了。大家围上去，抱住他，他咳嗽几声，哭了出来。"],
      ["👨😊","大人赶来，听说了经过，连连点头。他们夸司马光：遇到危险不慌张，还能想出好办法。"],
      ["📚👦","司马光长大后成了大学问家，写了很有名的历史书。他小时候的机智，大家一直记得。"],
      ["🤝🌸","小朋友们也学到了：玩耍要注意安全，危险的地方不能爬。互相照应，才能玩得开心又安心。"],
      ["🌟🧠","司马光砸缸的故事，大家一直讲到今天。Sunny说：遇到危险先冷静，动脑筋想办法，有时候换个角度，问题就解决了。"]
     ]},
    {id:"yuan-longping-rice", title:"袁隆平爷爷和稻田", ico:"🌾",
     color:"#fff3bf", level:"适中", from:"名人传记", pages:[
      ["👦🌾","袁隆平小时候去郊游，看见金黄的稻田。他心里想：长大我要种出好多好多稻子，让大家都吃饱饭。"],
      ["🍚😢","那时候粮食不够，很多人吃不饱饭。袁隆平看在眼里，难过极了，决定学种稻子。"],
      ["🔍🌱","他每天到田里，弯着腰仔细看每一株稻子。太阳晒、雨水淋，他都不躲开。"],
      ["🌾👀","一天，他发现一株特别高、穗子特别大的稻子。他高兴坏了，小心地把种子收起来。"],
      ["🧪🌱","他一次次试种，一次次失败，又一次次重新开始。别人劝他放弃，他摇摇头说再试试。"],
      ["☀️🌧️","许多年过去，他的头发白了，背也弯了。可是他还是天天站在稻田里，看着稻子长大。"],
      ["🌾🌾","终于，杂交水稻成功了！稻穗又长又沉，一亩田能收好多好多粮食。"],
      ["🍚😊","农民们种上新稻子，家家户户粮仓满了。更多的人吃上了香香的米饭，不再饿肚子。"],
      ["🌍🌾","袁爷爷还把种子送到别的国家，帮助那里的人。他说：让所有人吃饱饭，是我的梦想。"],
      ["👴💛","他生活很简朴，穿旧衣服，吃家常饭。他最开心的事，就是站在稻田边看稻浪。"],
      ["🌟🌾","Sunny说：我们要珍惜每一粒粮食，谢谢袁爷爷。也学他一样，为梦想坚持到底。"]
     ]},
    {id:"seed-sun", title:"小种子找太阳", ico:"🌱",
     color:"#d3f9d8", level:"简单", pages:[
      ["🌱💤","小种子睡在黑黑的泥土里，做了一个梦。梦里有一位金色的太阳，暖暖地照着它。"],
      ["💧🌱","春天来了，春雨轻轻落下来，敲了敲泥土。小种子醒了，喝了一口甜甜的雨水。"],
      ["🌱⬆️","它伸了个懒腰，头顶冒出小芽。它想：我要钻出地面，去找梦里的太阳。"],
      ["🪨🌱","可是头顶有一块小石头，挡住了路。小种子不放弃，弯着身子，从旁边慢慢绕过去。"],
      ["🌿☀️","它终于钻出地面，抬起头。哇，太阳真的在天上，金色的光洒在它身上，暖极了。"],
      ["🌧️🌱","雨天，它大口喝水；晴天，它张开叶子晒太阳。它一天天长高，叶子越来越绿。"],
      ["🐛🌿","一只小虫子想咬它的叶子，瓢虫飞来赶走了小虫子。小种子说：谢谢你，好朋友。"],
      ["🌸🐝","夏天到了，小种子开出粉红的花。蜜蜂飞来采蜜，蝴蝶围着它跳舞，热闹极了。"],
      ["🌻☀️","秋天，花心里结满了新种子。风一吹，新种子落到泥土里，准备做自己的梦。"],
      ["🌱💛","小种子笑着说：我找到太阳啦，也长成了自己。只要努力向上，每颗种子都会开花。"],
      ["🌟🌱","新种子在泥土里睡着了，梦里也有金色的太阳。Sunny说：遇到石头不要怕，绕过去、坚持住，你也能长成美丽的花。"]
     ]},
    {id:"moon-boat", title:"月亮船和星星灯", ico:"🌙",
     color:"#e5dbff", level:"简单", pages:[
      ["🌙⭐","夜里，月亮弯弯的，像一条小船挂在天上。猫头鹰Sunny展开翅膀，飞了上去。"],
      ["🦉🚣","Sunny坐上月亮船，轻轻划呀划。小星星一盏一盏亮起来，像在给它照路。"],
      ["⭐💡","一颗小星星闪呀闪，好像在哭。Sunny问：你怎么了？小星星说：我怕黑，怕自己不亮了。"],
      ["🦉💛","Sunny说：别怕，你的光虽然小，也能照亮一小片天。它陪着小星星，慢慢划过云朵。"],
      ["☁️🐑","云朵飘过来，像一群白白的小羊。它们让开路，还送给Sunny一朵软软的云枕头。"],
      ["🌊🌙","月亮船划过安静的湖面，水里也有一个月亮。小鱼探出头，看着天上的船，惊讶极了。"],
      ["🦉⭐","Sunny把星星灯一盏盏点亮，夜空越来越明亮。迷路的小鸟看见灯光，找到了回家的路。"],
      ["🐦🏠","小鸟说谢谢，飞回了鸟窝。Sunny挥挥翅膀，心里暖暖的，原来帮助别人这么开心。"],
      ["🌙😴","夜深了，星星们打起哈欠。Sunny把月亮船停在云边，轻轻唱起摇篮曲。"],
      ["⭐💤","小星星闭上眼睛，睡着了，嘴角还带着笑。它不再怕黑，因为有朋友陪着它。"],
      ["🌟🌙","Sunny说：晚安，星星灯。你的光再小，也能温暖别人，明天我们再一起划船。"]
     ]},
    {id:"hedgehog-scarf", title:"小刺猬的红围巾", ico:"🦔",
     color:"#ffe3e3", level:"简单", pages:[
      ["🦔🧣","冬天来了，雪花飘飘。刺猬妈妈给小刺猬织了一条红围巾，围上暖暖的。"],
      ["❄️🌲","小刺猬围着红围巾去森林里玩。雪落在松树上，整个森林白白的，像撒了糖。"],
      ["🐰🥶","它遇见小兔子，站在雪地里发抖。小兔子的围巾丢了，耳朵冻得通红。"],
      ["🦔🧣","小刺猬想了想，把红围巾解下来，分给小兔子一半。两个好朋友围着一条围巾，暖和多了。"],
      ["🐿️🌰","小松鼠看见了，跑回家端来热热的松果汤。它说：你们分围巾，我分热汤！"],
      ["🍲😊","三个小伙伴围坐在一起喝汤，身上暖了，心里也暖了。雪花落在围巾上，像小星星。"],
      ["🦊❄️","回家的路上，小狐狸滑倒在冰面上，爬不起来。大家一起拉它，终于把它拉了上来。"],
      ["🧣🤝","小狐狸不好意思地说谢谢。小刺猬笑着说：朋友之间，就应该互相帮忙呀。"],
      ["🏠🦔","回到家，妈妈看见围巾上沾着雪，还少了一半。小刺猬把事情讲给妈妈听。"],
      ["💛🧣","妈妈抱住它说：你做得对。妈妈又织了一条新围巾，送给小兔子当礼物。"],
      ["🌟🧣","红围巾的故事在森林里传开了，大家都夸小刺猬。Sunny说：把温暖分给朋友，温暖不会变少，反而会变得更多。"]
     ]},
    {id:"raindrop", title:"雨滴旅行记", ico:"💧",
     color:"#d0ebff", level:"适中", pages:[
      ["☁️💧","小雨滴住在云朵里，每天看着大地。它想：山下是什么样呢？我要去旅行！"],
      ["🌧️⬇️","风一吹，云朵摇了摇，小雨滴跳了下来。它张开小手，在空中转了个圈。"],
      ["🍃💧","它落在叶子上，滑了一个滑梯，哧溜一下滑到叶尖。叶子被洗得绿绿的，亮亮的。"],
      ["🌸💧","它又落在花瓣上，花儿渴坏了，大口喝水。花儿笑着说：谢谢你，我开得更美了。"],
      ["🐜💧","它落在地上，遇见一只口渴的小蚂蚁。小蚂蚁喝饱了水，精神十足地去搬粮食。"],
      ["🏞️💧","小雨滴流进小溪，和许多小水滴汇合。它们手拉手，一起向大河跑去。"],
      ["🐠🌊","小鱼在水里游来游去，对它说：欢迎来到河里！小雨滴觉得旅行真有意思。"],
      ["🌾💧","河水流过稻田，稻子喝饱了水，绿油油的。农民伯伯看着稻田，笑得合不拢嘴。"],
      ["☀️💧","太阳出来了，晒得小雨滴轻飘飘的。它慢慢升上天空，又回到了云朵里。"],
      ["🌈☁️","雨停了，天边挂起一道彩虹。小雨滴在云上看着彩虹，想着这次奇妙的旅行。"],
      ["🌟💧","Sunny说：一滴小小的雨，也能帮助花儿、蚂蚁和稻田。再小的力量，也有大用处。"]
     ]},
    {id:"bear-honey", title:"小熊的蜂蜜罐", ico:"🐻",
     color:"#fff3bf", level:"简单", pages:[
      ["🐻🍯","小熊抱着一个大大的蜂蜜罐，是熊妈妈给它的生日礼物。它闻一闻，甜甜的，口水都要流出来了。"],
      ["🌳🐝","它想一个人慢慢吃，可又想起妈妈的话：好吃的要和朋友分享。它抱着罐子走出家门。"],
      ["🐰🍯","小兔子来了，小熊分给它一勺蜂蜜。小兔子舔了舔，眼睛亮了：真甜，谢谢你！"],
      ["🐿️🍯","小松鼠来了，小熊又分给它一勺。小松鼠送给小熊一颗大松果，当作回礼。"],
      ["🦔🍯","小刺猬也来了，背上驮着红苹果。它用苹果换蜂蜜，大家一起吃，香香甜甜。"],
      ["🐦🍯","小鸟飞来，唱了一首歌。小熊分给它一点蜂蜜，小鸟唱得更欢了，森林里真热闹。"],
      ["🍯😮","蜂蜜分完了，罐子空了。小熊看着空罐子，心里却一点也不难过，反而甜甜的。"],
      ["🐝🌸","蜜蜂飞来说：你把蜂蜜分给大家，我们再送你一罐新的。它们在花丛里忙来忙去。"],
      ["🍯💛","新蜂蜜装满了罐子，比原来还香。小熊明白了，分享不会让快乐变少。"],
      ["🏠🐻","回到家，小熊把故事讲给妈妈听。妈妈笑着说：我的小熊长大了，懂得分享了。"],
      ["🌟🍯","Sunny说：蜂蜜分完了，心里却更甜了。分享的快乐，是一个人吃不到的。"]
     ]},
    {id:"shell-song", title:"会唱歌的贝壳", ico:"🐚",
     color:"#ffe8cc", level:"适中", pages:[
      ["🏖️🐚","海边沙滩上，躺着一只小贝壳。它每天听海浪唱歌，把歌声记在心里。"],
      ["👧🐚","小女孩来到海边，捡起贝壳放在耳边。她听见哗哗的海浪声，惊讶地睁大眼睛。"],
      ["🌊🎵","贝壳里传来大海唱歌的声音，轻轻的，柔柔的。小女孩说：贝壳会唱歌！"],
      ["👧💛","她把贝壳带回家，放在窗台上。想海边的时候，就拿起贝壳听一听。"],
      ["😢🏙️","可是日子久了，贝壳的歌声越来越小。原来它想念大海，想念沙滩上的朋友。"],
      ["🐠🌊","小女孩明白了，决定送贝壳回家。她带着贝壳，坐车来到海边。"],
      ["🦀🏖️","小螃蟹横着走过来，留下小脚印。它看见贝壳，高兴地挥舞着大钳子。"],
      ["🐚🌊","小女孩把贝壳轻轻放回沙滩。海浪涌上来，抱住贝壳，歌声又响亮起来。"],
      ["👧🌅","太阳落山了，海面金黄金黄的。小女孩挥挥手说：贝壳，再见，我会来看你的。"],
      ["🎵💛","从那以后，每次来海边，她都能听见贝壳唱歌。歌声里有大海，也有她们的友谊。"],
      ["🌟🐚","贝壳在沙滩上唱着歌，小女孩在海边笑着听。Sunny说：喜欢一个朋友，就要让它回到属于它的地方，这样它才会快乐。"]
     ]},
    {id:"little-train", title:"小火车过山洞", ico:"🚂",
     color:"#d3f9d8", level:"适中", pages:[
      ["🚂🌄","小火车出发啦，呜呜呜！它拉着满满的货物，要送到山那边的小镇去。"],
      ["🌲🚂","它穿过绿绿的森林，小鸟在枝头唱歌。松鼠挥挥手说：一路平安！"],
      ["⛰️🕳️","前面出现一座大山，山脚有一个黑黑的山洞。小火车停下来，心里有点害怕。"],
      ["🚂💡","它想起站长的话：害怕的时候，打开灯，慢慢往前开。它打开大灯，深吸一口气。"],
      ["🕳️🚂","山洞里黑黑的，只有车灯照亮前面一小段路。小火车咣当咣当，一步一步往前走。"],
      ["✨🪨","忽然，洞壁上闪起亮光，原来是亮晶晶的小石头。小火车说：原来山洞里也有美景。"],
      ["🦇🕳️","一只小蝙蝠飞过来，给它带路。小火车跟着蝙蝠，拐过一个又一个弯。"],
      ["☀️🚂","前面出现一个亮亮的出口，越来越大。小火车开出山洞，阳光洒满全身。"],
      ["🌈🚂","天边挂着彩虹，小镇就在山脚下。人们跑来迎接它，货物准时送到了。"],
      ["🚂💪","小火车开心极了，它不再害怕山洞了。它知道，勇敢不是不害怕，而是害怕也往前走。"],
      ["🌟🚂","小火车回到车站，站长夸它真勇敢。Sunny说：遇到黑黑的山洞别退缩，打开心里的灯，慢慢走，总能看见阳光。"]
     ]},
    {id:"snowman", title:"雪人朋友", ico:"⛄",
     color:"#e7f5ff", level:"简单", pages:[
      ["❄️👦","下雪啦，院子里白白的。孩子们滚起大雪球，堆了一个胖胖的雪人。"],
      ["🥕⛄","胡萝卜做鼻子，纽扣做眼睛，树枝做手臂。雪人笑着站在院子中央，真神气。"],
      ["🧣⛄","他们给雪人围上蓝围巾，还戴上旧帽子。雪人说：谢谢你们，我暖和多了。"],
      ["🐦⛄","小鸟飞来，站在雪人头上唱歌。雪人一动不动，怕把小鸟吓跑，心里乐开了花。"],
      ["👧⛄","小女孩把自己的手套借给雪人当手。雪人挥挥手，和路过的人打招呼。"],
      ["☀️💧","太阳出来了，天气慢慢变暖。雪人开始变小，水珠一滴一滴往下掉。"],
      ["😢👦","孩子们着急了，拿来遮阳伞给雪人挡太阳。可是雪人还是越变越小。"],
      ["⛄💛","雪人笑着说：别难过，我要去旅行了。我的水会流进泥土，滋润春天的小草。"],
      ["🌱💧","雪人化成一摊雪水，渗进泥土里。孩子们把蓝围巾收好，等下一个冬天。"],
      ["🌸🌱","春天来了，雪人站过的地方长出绿绿的小草，还开了一朵小花。孩子们想起了雪人朋友。"],
      ["🌟⛄","Sunny说：离别不是结束，雪人把自己变成了春天。我们明年冬天再见！"]
     ]},
    {id:"ant-cookie", title:"小蚂蚁搬饼干", ico:"🐜",
     color:"#ffe3e3", level:"适中", pages:[
      ["🐜🍪","小蚂蚁在草地上发现了一块大饼干，香香的。它高兴极了，想把饼干搬回家。"],
      ["🐜💪","它推呀推，饼干一动不动。它又拉呀拉，还是搬不动，累得直喘气。"],
      ["🐜💡","小蚂蚁想：我一个人力量小，要请朋友帮忙。它跑回家，叫来许多好朋友。"],
      ["🐜🐜🐜","蚂蚁们围住饼干，队长喊：一二三，搬！大家一起用力，饼干动起来了。"],
      ["🍪⬆️","它们有的推，有的拉，有的在前面带路。饼干慢慢移动，像一艘小船在草地上走。"],
      ["🪨🐜","路上有一块小石头挡路。蚂蚁们商量了一下，绕着石头，稳稳地把饼干搬过去。"],
      ["🌧️🍪","天上飘来乌云，快要下雨了。大家加快脚步，喊着号子，一起往家赶。"],
      ["🏠🍪","终于，饼干搬回了家，刚好赶在下雨之前。蚂蚁们欢呼起来，洞里香香的。"],
      ["🐜🎉","蚁后把饼干分成许多小块，每只蚂蚁都有份。大家一起分享，开心极了。"],
      ["🐜💛","小蚂蚁说：多亏了大家帮忙。队长笑着说：团结起来，再大的饼干也搬得动。"],
      ["🌟🐜","蚂蚁们吃饱了，洞里暖暖的，大家都笑了。Sunny说：一个人的力量小，大家齐心协力，就能办成大事。"]
     ]},
    {id:"kite", title:"风筝飞上天", ico:"🪁",
     color:"#d0ebff", level:"简单", pages:[
      ["🪁👦","春天，孩子们去草地放风筝。小明有一只蝴蝶风筝，翅膀五颜六色的。"],
      ["🏃🪁","小明拉着线跑起来，风筝慢慢升起来。可是风一停，风筝又落回草地。"],
      ["👧🪁","小红跑过来说：我帮你托着风筝，你跑的时候慢慢放线。两个人配合起来。"],
      ["🌬️🪁","风轻轻吹，风筝越飞越高。小明一松一紧地拉线，风筝稳稳地在天上飞。"],
      ["☁️🪁","风筝飞到白云边，和白云打招呼。白云软软的，像棉花糖一样。"],
      ["🐦🪁","小鸟围着风筝转圈圈，好像在比赛。孩子们在草地上又跳又笑。"],
      ["💨🪁","忽然一阵大风，线差点被拉断。小明赶紧慢慢收线，让风筝稳下来。"],
      ["🪁🌅","太阳慢慢落山，天边红红的。风筝在晚霞里飞，像一只真的蝴蝶。"],
      ["🏠🪁","孩子们收起风筝，约好明天再来。小明说：今天多亏小红帮忙，风筝才飞得这么高。"],
      ["👫💛","小红笑着说：一起玩才开心呀。两个人手拉手，唱着歌回家了。"],
      ["🌟🪁","Sunny说：风筝飞得高，是因为有人拉线、有人帮忙。合作能让梦想飞上天。"]
     ]},
    {id:"fish-bubbles", title:"小鱼吐泡泡", ico:"🐠",
     color:"#c5f6fa", level:"简单", pages:[
      ["🐠🫧","小鱼住在清清的池塘里，身上有红红的条纹。它最喜欢吐泡泡，一个接一个。"],
      ["🫧⬆️","泡泡往上飘，在阳光下闪着彩色的光。小鱼追着泡泡游，开心极了。"],
      ["🐢🫧","小乌龟慢慢游过来，数着泡泡：一、二、三。数着数着，它也学着吐了一个。"],
      ["🌿🐠","水草摇啊摇，像在跳舞。小鱼躲进水草里，和小乌龟玩捉迷藏。"],
      ["🦐💧","小虾米跳过来，胡须一翘一翘的。它说：泡泡真好看，能教我吗？"],
      ["🐠💬","小鱼说：慢慢吸气，再轻轻吐出来。大家一起练习，池塘里满是泡泡。"],
      ["☀️🌊","阳光照进水里，泡泡亮晶晶的，像许多小星星。路过的青蛙看呆了。"],
      ["🐸🫧","青蛙跳进水里，溅起大水花，泡泡破了好多。大家先是一愣，然后都笑起来。"],
      ["🫧🐠","小鱼说：没关系，我们再吐新的。泡泡又一个一个飘起来，比刚才还多。"],
      ["🌙🐠","天黑了，小鱼游累了，躲进水草里睡觉。梦里，它还在吐彩色的泡泡。"],
      ["🌟🐠","池塘安静下来，月亮倒映在水面上。Sunny说：快乐要和朋友分享，泡泡破了也没关系，笑着再来一次就好。"]
     ]},
    {id:"sunny-garden", title:"Sunny的彩虹花园", ico:"🌈",
     color:"#f3d9fa", level:"适中", pages:[
      ["🦉🌻","Sunny有一个小小的花园，春天它种下许多种子。它每天浇水，盼着花儿开放。"],
      ["🌱💧","种子发芽了，绿绿的小苗钻出泥土。Sunny给它们松土、除草，细心照顾。"],
      ["🌸🌼","红花黄花一起开放，花园像打翻了颜料盒。蜜蜂和蝴蝶飞来，忙着采蜜。"],
      ["🐛🌿","一天，叶子上爬来许多小虫子，咬得叶子全是洞。Sunny着急了，怕花儿生病。"],
      ["🐞🌿","瓢虫飞来说：别怕，我来帮忙。瓢虫吃掉小虫子，叶子慢慢恢复了。"],
      ["🌧️🌈","下了一场雨，花园喝饱了水。雨停后，天边出现一道彩虹，正好挂在花园上空。"],
      ["🦋🌸","蝴蝶在花上跳舞，蜜蜂嗡嗡唱歌。Sunny坐在树枝上，看着花园，心里美滋滋的。"],
      ["🐰🌻","小兔子路过，羡慕地说：你的花园真美。Sunny送给它一包种子，教它怎么种。"],
      ["🌻💛","向日葵长得高高的，跟着太阳转。Sunny把瓜子分给小鸟，大家一起分享秋天。"],
      ["🍂🌱","秋天花儿谢了，种子落进泥土。Sunny说：睡吧，明年春天我们再见。"],
      ["🌟🌈","Sunny说：花园就是我的彩虹。只要用心照顾、愿意分享，美好会一年年回来。"]
     ]}
  ];
  var bookSession = null;
  bookById = function bookById(id){
    for(var i = 0; i < BOOKS.length; i++)
      if(BOOKS[i].id === id) return BOOKS[i];
    return null;
  };

  bookIsRead = function bookIsRead(book, doneMap){
    return lessonDone("books:" + book.id, doneMap || readDone(),
      readHistory());
  };

  bookCardHTML = function bookCardHTML(book, doneMap){
    var read = bookIsRead(book, doneMap);
    var doneAt = (doneMap || readDone())["books:" + book.id];
    var dateText = "";
    if(read && doneAt){
      var d = new Date(doneAt);
      dateText = " · " + (d.getMonth() + 1) + "月" + d.getDate()
        + "日读完";
    }
    return '<button type="button" class="book-card'
      + (read ? " read" : "") + '" data-book="' + book.id
      + '" aria-label="' + esc(book.title) + "，"
      + book.pages.length + "页，" + (read ? "已读" : "未读")
      + '，点一下开始读">'
      + '<span class="book-badge' + (read ? "" : " todo")
      + '" aria-hidden="true">'
      + rubyHTML(read ? "✓ 已读" : "未读") + "</span>"
      + '<span class="book-cover" style="background:'
      + book.color + '" aria-hidden="true">' + book.ico + "</span>"
      + '<span class="book-card-title">' + rubyHTML(book.title)
      + "</span>"
      + '<span class="book-card-sub">'
      + rubyHTML((book.from || "Sunny原创") + " · " + book.level
          + " · " + book.pages.length + "页")
      + rubyHTML(dateText) + "</span></button>";
  };

  renderBooksHome = function renderBooksHome(){
    /* 绘本 is a parallel track inside 语文 now: coming back
       from a book lands on the 语文 home with its track switch */
    if(state.subject === "chinese" && chineseTrack === "books"
        && typeof renderChineseHome === "function"){
      renderChineseHome();
      return;
    }
    if(!auth || authExpired){
      renderLogin(authExpired ? "Please log in again. 请重新登录。" : "");
      return;
    }
    clearFlow(); cancelSpeech(); releaseMic(); relaxCleanup();
    bookSession = null;
    state.inWarmup = false; state.inReview = false;
    state.inRecap = false;
    setPhase("home");
    setScene("home");
    paintSubjectChrome();
    var doneMap = readDone();
    var unread = BOOKS.filter(function(b){
      return !bookIsRead(b, doneMap); });
    var read = BOOKS.filter(function(b){
      return bookIsRead(b, doneMap); });
    sayZh("绘本时间！🌈",
      "选一本绘本，Sunny读给你听！",
      "绘本时间！选一本绘本，点读每一页，Sunny读给你听！");
    paintStarPill();
    main.innerHTML =
      subjectSwitcherHTML()
      + '<section class="panel zh-group tone2" aria-label="未读绘本">'
      + '<div class="group-head"><span class="group-ico" '
      + 'aria-hidden="true">📚</span>'
      + '<span class="group-titles"><span class="group-name">'
      + rubyHTML("未读栏") + '</span>'
      + '<span class="group-sub">'
      + rubyHTML("还没读过的绘本，选一本开始吧")
      + "</span></span>"
      + '<span class="group-count">' + unread.length + " 本</span></div>"
      + (unread.length
          ? '<div class="book-grid">'
            + unread.map(function(b){
                return bookCardHTML(b, doneMap); }).join("")
            + "</div>"
          : '<p class="book-empty">'
            + rubyHTML("太棒了，绘本全都读完啦！🎉") + "</p>")
      + "</section>"
      + '<section class="panel zh-group tone0" aria-label="已读绘本">'
      + '<div class="group-head"><span class="group-ico" '
      + 'aria-hidden="true">✅</span>'
      + '<span class="group-titles"><span class="group-name">'
      + rubyHTML("已读栏") + '</span>'
      + '<span class="group-sub">'
      + rubyHTML("读完的绘本，可以再读一次")
      + "</span></span>"
      + '<span class="group-count">' + read.length + " 本</span></div>"
      + (read.length
          ? '<div class="book-grid">'
            + read.map(function(b){
                return bookCardHTML(b, doneMap); }).join("")
            + "</div>"
          : '<p class="book-empty">'
            + rubyHTML("还没有读完的绘本，读完一本就会出现在这里。")
            + "</p>")
      + "</section>"
      + '<div id="starWrap">' + starSectionHTML() + "</div>"
      + '<div class="how">'
      + '<div><span class="big-ico">👆</span>'
      + rubyHTML("1. 点一本绘本") + "</div>"
      + '<div><span class="big-ico">🔊</span>'
      + rubyHTML("2. 逐页点读，跟着高亮的字") + "</div>"
      + '<div><span class="big-ico">⭐</span>'
      + rubyHTML("3. 读完标记已读，得星星") + "</div></div>"
      + '<p class="grownups">'
      + rubyHTML("家长看这里：绘本栏共22本，12本为Sunny原创的故事，"
        + "另有10本经典故事（格林童话、安徒生童话、一千零一夜、"
        + "中国古代神话、历史故事、名人传记各选），都是Sunny用"
        + "自己的话复述的、带正面引导的版本，不是原文照抄。"
        + "每本都是完整的故事，11页、每页2到3句，前因后果讲清楚，"
        + "适合小学生，每页汉字都带拼音，多音字按语境注音朗读"
        + "（看着、睡着、着急、着落各读各的音）。"
        + "没读过的排在前面，读过的自动"
        + "排到最后的已读栏。"
        + "逐页点读：点“读这一页”或图画，Sunny朗读这一页，"
        + "读到的字只用背景色高亮（不放大、不动其他字），"
        + "方便小朋友对照哪个字读哪个音调；点单个字只读那个字。"
        + "也可以打开“连读”自动一页一页读完整本。"
        + "每一页都听过才算读完，读完标记已读并得3颗星星"
        + "（7天内重复读星星递减），已读标记随账号同步。"
        + "绘本不录音、不开麦克风。")
      + "</p>";
    bindSubjectSwitcher(main);
    bindStarSection();
    bindZhUserBar();
    Array.prototype.forEach.call(main.querySelectorAll("[data-book]"),
      function(btn){
        btn.addEventListener("click", function(){
          ding();
          openBook(btn.getAttribute("data-book"));
        });
      });
  };

  openBook = function openBook(id){
    var book = bookById(id);
    if(!book){ renderBooksHome(); return; }
    clearFlow(); cancelSpeech(); relaxCleanup();
    state.lessonStars = 0; state.streak = 0;
    beginRepeatRun("books:" + book.id, "default");
    bookSession = {book:book, page:0, heard:{}, auto:false,
      reading:false, finished:false};
    setPhase("zh");
    setScene("home");
    paintSubjectChrome();
    renderBookPage(true);
  };

  renderBookPage = function renderBookPage(first){
    var s = bookSession;
    if(!s){ renderBooksHome(); return; }
    var book = s.book, page = book.pages[s.page];
    var heardCount = Object.keys(s.heard).length;
    /* 选完绘本后介绍页缩起，只保留绘本名称： the intro folds to
       a slim name pill (body.book-reading in the stylesheet),
       the page text sits in the middle of the screen, and the
       highlight auto-scrolls to the centre while Sunny reads —
       turning a page never needs a manual scroll */
    document.body.classList.add("book-reading");
    setBubble(book.title + " " + book.ico, "");
    if(first)
      speakZh("绘本：" + book.title + "。点读这一页，"
        + "Sunny读给你听，跟着亮起来的字看哦！", 0.92);
    main.innerHTML =
      '<section class="panel zh-q book-panel" aria-label="绘本 '
      + esc(book.title) + "，第" + (s.page + 1) + "页，共"
      + book.pages.length + "页，已听过" + heardCount + '页">'
      /* slim head: book name + page number only (source and
         heard count live on the shelf card / page dots) */
      + '<div class="q-head"><span class="stage-tag">'
      + book.ico + ' <span class="book-title">'
      + rubyHTML(book.title) + "</span></span>"
      + '<span class="q-count">' + rubyHTML("第")
      + " " + (s.page + 1) + " / " + book.pages.length + " "
      + rubyHTML("页") + "</span></div>"
      + '<div class="book-progress" aria-hidden="true">'
      + '<div class="book-progress-fill" style="width:'
      + Math.round(heardCount / book.pages.length * 100)
      + '%"></div></div>'
      + '<div class="book-dots" role="group" aria-label="选页">'
      + book.pages.map(function(_, i){
          return '<button type="button" class="book-dot'
            + (s.heard[i] ? " heard" : "")
            + (i === s.page ? " now" : "")
            + '" data-book-page="' + i + '" aria-label="第'
            + (i + 1) + "页" + (s.heard[i] ? "，听过" : "")
            + '"></button>';
        }).join("")
      + "</div>"
      + '<div class="book-page-pic" id="bookPic" role="button" '
      + 'tabindex="0" aria-label="点图画读这一页">'
      + page[0] + "</div>"
      + '<p class="book-page-text" id="bookText">'
      + rubyHTML(page[1]) + "</p>"
      + '<p class="feedback" id="feedback" aria-live="polite">'
      + rubyHTML(s.heard[s.page]
          ? "这一页听过啦 ✓" : "点“读这一页”，跟着亮起来的字读")
      + "</p>"
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="bookPrevBtn"'
      + (s.page === 0 ? " disabled" : "") + ">⬅ "
      + rubyHTML("上一页") + "</button>"
      + '<button type="button" class="btn green big" id="bookReadBtn">'
      + "🔊 " + rubyHTML("读这一页") + "</button>"
      + '<button type="button" class="btn big' + (s.auto ? " on" : "")
      + '" id="bookAutoBtn" aria-pressed="' + s.auto + '">'
      + "▶▶ " + rubyHTML("连读") + (s.auto ? " ✓" : "") + "</button>"
      + (s.page >= book.pages.length - 1
          ? '<button type="button" class="btn purple big" '
            + 'id="bookFinishBtn">🏁 ' + rubyHTML("读完啦")
            + "</button>"
          : '<button type="button" class="btn primary big" '
            + 'id="bookNextBtn">' + rubyHTML("下一页") + " ➜</button>")
      + '<button type="button" class="btn big" id="bookHomeBtn">'
      + "🏠 " + rubyHTML("回绘本栏") + "</button>"
      + "</div></section>";
    /* tap a single character to hear just that character */
    var textEl = $("bookText");
    readWrap(textEl).forEach(function(tok){
      tok.el.addEventListener("click", function(ev){
        ev.stopPropagation();
        ding();
        stopBookReading();
        var rt = tok.el.querySelector ? tok.el.querySelector("rt") : null;
        var py = rt ? String(rt.textContent || "").trim() : "";
        /* neutral-tone particles cannot be voiced alone (着 alone
           is zháo/zhuó, 了 alone is liǎo): say a little word that
           ends in that neutral sound instead */
        var NEUTRAL_WORD = {"zhe":"看着","le":"好了","de":"我的",
          "zi":"桌子","men":"我们","ma":"好吗","ba":"好吧","ne":"你呢",
          "a":"好啊","me":"什么","la":"好啦","ya":"好呀","er":"花儿"};
        speakZh(tok.key, 0.75, null,
          {readEl:tok.el,
           speakAs:NEUTRAL_WORD[py] || py || tok.key});
      });
    });
    $("bookPic").addEventListener("click", function(){
      ding(); readBookPage();
    });
    $("bookReadBtn").addEventListener("click", function(){
      ding(); readBookPage();
    });
    $("bookAutoBtn").addEventListener("click", function(){
      ding();
      s.auto = !s.auto;
      /* turning 连读 on always (re)starts reading this page, even
         if a previous read was interrupted mid-page; turning it
         off stops cleanly and leaves 读这一页 ready to tap */
      s.reading = false;
      if(!s.auto) cancelSpeech();
      renderBookPage(false);
      if(s.auto) readBookPage();
    });
    var prevBtn = $("bookPrevBtn");
    if(prevBtn) prevBtn.addEventListener("click", function(){
      ding(); cancelSpeech(); s.reading = false;
      if(s.page > 0){
        s.page--; renderBookPage(false);
        if(s.auto) readBookPage();
      }
    });
    var nextBtn = $("bookNextBtn");
    if(nextBtn) nextBtn.addEventListener("click", function(){
      ding(); cancelSpeech(); s.reading = false;
      if(s.page < book.pages.length - 1){
        s.page++; renderBookPage(false);
        if(s.auto) readBookPage();
      }
    });
    var finishBtn = $("bookFinishBtn");
    if(finishBtn) finishBtn.addEventListener("click", function(){
      ding(); finishBook();
    });
    $("bookHomeBtn").addEventListener("click", function(){
      ding(); cancelSpeech(); s.reading = false; s.auto = false;
      renderBooksHome();
    });
    Array.prototype.forEach.call(
      main.querySelectorAll("[data-book-page]"), function(btn){
        btn.addEventListener("click", function(){
          ding(); cancelSpeech(); s.reading = false;
          s.page = parseInt(btn.getAttribute("data-book-page"), 10);
          renderBookPage(false);
          if(s.auto) readBookPage();
        });
      });
  };

  /* Any interruption of a page read (tapping a character, turning
     the page, switching 连读 off) must clear s.reading: speakZh's
     onDone only fires for the line that finishes, so an interrupted
     read otherwise left s.reading true forever and 读这一页/连读
     silently did nothing while 上一页/下一页 kept working. */
  stopBookReading = function stopBookReading(){
    var s = bookSession;
    if(!s) return;
    s.reading = false;
    if(s.auto){
      s.auto = false;
      var ab = $("bookAutoBtn");
      if(ab){
        ab.classList.remove("on");
        ab.setAttribute("aria-pressed", "false");
        ab.innerHTML = "▶▶ " + rubyHTML("连读");
      }
    }
  };

  readBookPage = function readBookPage(){
    var s = bookSession;
    if(!s) return;
    /* every tap reads: re-tapping 读这一页 (or the picture) while
       Sunny is mid-page restarts this page from the beginning
       instead of being ignored */
    if(!state.soundOn){
      /* silent flipping must not mark pages heard or earn stars */
      s.auto = false;
      renderBookPage(false);
      setFeedback("🔇 声音关着呢，点右上角 🔊 打开声音再读哦！", "try");
      return;
    }
    var book = s.book, pageIdx = s.page;
    var textEl = $("bookText");
    s.reading = true;
    var token = (s.readToken = (s.readToken || 0) + 1);
    setFeedback("👂 " + "Sunny正在读，跟着亮起来的字看哦！", "good");
    speakZh(book.pages[pageIdx][1], 0.88, function(){
      if(!bookSession || bookSession !== s || s.readToken !== token)
        return;
      s.reading = false;
      s.heard[pageIdx] = true;
      updateProgress();
      if(s.auto){
        if(pageIdx < book.pages.length - 1){
          s.page = pageIdx + 1;
          renderBookPage(false);
          readBookPage();
          return;
        }
        finishBook();
        return;
      }
      renderBookPage(false);
    }, {readEl:textEl});
  };

  finishBook = function finishBook(){
    var s = bookSession;
    if(!s || s.finished) return;
    var book = s.book;
    var missing = [];
    book.pages.forEach(function(_, i){
      if(!s.heard[i]) missing.push(i);
    });
    if(missing.length){
      cancelSpeech();
      s.reading = false; s.auto = false;
      s.page = missing[0];
      renderBookPage(false);
      setFeedback("还有 " + missing.length
        + " 页没听过，先读这一页吧！👆", "try");
      speakZh("还有" + missing.length
        + "页没听过哦，先把这一页读完吧！", 0.92);
      return;
    }
    s.finished = true;
    /* finished: the intro unfolds again for the celebration */
    document.body.classList.remove("book-reading");
    cancelSpeech();
    markLessonDone("books:" + book.id);
    var earned = grantStars(3);
    confetti(140);
    setTimeout(function(){ confetti(70); }, 650);
    setBubble("读完啦！🎉", book.title + "读完了，已标记已读！");
    speakZh("太棒了！" + book.title + "读完啦！"
      + (earned > 0 ? "得到" + earned + "颗星星！" : "")
      + "这本书已经放进已读栏啦！", 0.95);
    var nextUnread = null;
    BOOKS.forEach(function(b){
      if(!nextUnread && b.id !== book.id && !bookIsRead(b))
        nextUnread = b;
    });
    main.innerHTML =
      '<section class="panel finish" aria-label="绘本读完">'
      + '<span class="trophy" aria-hidden="true">🏆</span>'
      + "<h2>" + rubyHTML("读完啦，绘本小读者！") + "</h2>"
      + '<p class="sub">' + book.ico + " "
      + rubyHTML(book.title) + " · " + rubyHTML("已标记已读 ✓")
      + "</p>"
      + (earned > 0
          ? '<div class="star-line" aria-label="得到' + earned
            + '颗星星">' + "⭐".repeat(Math.min(earned, 10))
            + "</div>"
          : "")
      + '<p class="sub">' + rubyHTML("今日") + " <b>"
      + todayStars() + "</b> · " + rubyHTML("余额") + " <b>"
      + starBalance() + "</b> · " + rubyHTML("累计获得")
      + " <b>" + totalStars() + "</b></p>"
      + '<div class="action-row">'
      + '<button type="button" class="btn green big" id="bookAgainBtn">'
      + "🔁 " + rubyHTML("再读一次") + "</button>"
      + (nextUnread
          ? '<button type="button" class="btn purple big" '
            + 'id="bookNextBookBtn">' + nextUnread.ico + " "
            + rubyHTML(nextUnread.title) + " ➜</button>"
          : "")
      + '<button type="button" class="btn primary big" '
      + 'id="bookFinishHomeBtn">🏠 ' + rubyHTML("回绘本栏")
      + "</button></div></section>";
    $("bookAgainBtn").addEventListener("click", function(){
      ding(); openBook(book.id);
    });
    var nextBookBtn = $("bookNextBookBtn");
    if(nextBookBtn) nextBookBtn.addEventListener("click", function(){
      ding(); openBook(nextUnread.id);
    });
    $("bookFinishHomeBtn").addEventListener("click", function(){
      ding(); renderBooksHome();
    });
  };

  }
})(window.SunnyScope);
