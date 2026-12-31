/* Kids English AI Tutor — 数学 Math column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){

  /* ---------- 北师大版小学数学 (grades 1-6) ----------
     Unit order follows the 北京师范大学出版社 primary-school
     maths textbooks, semester by semester. Each unit holds
     lessons with their own ids (bsd-...) so completion marks are
     kept separately from the 沪教版 track; the practice itself
     reuses the matching topic's generated questions (fresh
     numbers every attempt) with a 北师大版 intro slide first.
     Format per grade: [上册 units, 下册 units]; a unit is
     [title, ico, sub, [[lesson title, source lesson id], ...]]. */
  var BSD_MATH = {
    1:[
      [["一 · 生活中的数","🔢","数一数，认、读、写0到10",
        [["认识1到10","math-numbers"],["数一数比多少","math-count-compare"]]],
       ["二 · 比较","⚖️","比多少、大小、长短、高矮、轻重",
        [["比大小","math-compare"]]],
       ["三 · 加与减（一）","➕","10以内加减法",
        [["加法","math-add"],["减法","math-sub"],["分与合","math-split"]]],
       ["四 · 分类","🧺","按标准把东西分一分",
        [["分类计数","math-classify"]]],
       ["五 · 位置与顺序","📍","前后、上下、左右",
        [["位置与方向","math-position"]]],
       ["六 · 认识图形","🔷","长方体、正方体、圆柱、球",
        [["认识立体图形","math-solid"],["图形认识","math-shapes"]]],
       ["七 · 加与减（二）","🧮","11到20，进位加法和退位减法",
        [["认识11到20","math-g1a-num20"],["进位加法 · 凑十法","math-g1a-carry"],
         ["退位减法 · 破十法","math-g1a-break"]]],
       ["八 · 认识钟表","🕐","整时和半时",
        [["认识钟表 · 整时","math-clock-hour"]]],
       ["数学好玩","🎲","找一找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","一年级上册总复习",
        [["一年级上册复习","math-review-g1a"]]]],
      [["一 · 加与减（一）","➖","20以内退位减法",
        [["20以内退位减法","math-sub20"],["10以内应用题","math-word10"]]],
       ["二 · 观察物体","👀","从不同方向看物体",
        [["观察物体","math-view"]]],
       ["三 · 生活中的数","🔢","100以内数的认识",
        [["100以内数的认识","math-hundred-sense"],
         ["几个十和几个一","math-g1a-place20"]]],
       ["四 · 有趣的图形","🔺","平面图形和拼组",
        [["图形的拼组","math-shape-group"]]],
       ["五 · 加与减（二）","➕","100以内加减法",
        [["100以内加减法","math-hundred"]]],
       ["六 · 加与减（三）","🧮","100以内进位加法和退位减法",
        [["100以内连加连减","math-hundred-chain"],
         ["20以内应用题","math-word20"]]],
       ["数学好玩","🎲","分类与整理",
        [["分类与整理","math-sort"]]],
       ["总复习","🏁","一年级下册总复习",
        [["一年级下册复习","math-review-g1b"]]]]
    ],
    2:[
      [["一 · 加与减","➕","100以内连加、连减和加减混合",
        [["100以内连加连减","math-hundred-chain"],["加减混合","math-mixed"]]],
       ["二 · 购物","🛒","认识人民币，买东西找零",
        [["钱币与找零","math-money"],["购物应用题","math-shop"]]],
       ["三 · 数一数与乘法","✖️","乘法的意义",
        [["乘法初步","math-mul"]]],
       ["四 · 图形的变化","🌀","折一折，轴对称图形",
        [["轴对称和平移","math-symmetry"]]],
       ["五 · 2-5的乘法口诀","🖐️","2、3、4、5的乘法口诀",
        [["乘法口诀","math-koujue"]]],
       ["六 · 测量","📏","厘米和米",
        [["长度单位进阶","math-length2"],["单位换算","math-units"]]],
       ["七 · 分一分与除法","➗","平均分和除法的意义",
        [["除法初步","math-div"],["分配与比较","math-share"]]],
       ["八 · 6-9的乘法口诀","✖️","6、7、8、9的乘法口诀",
        [["6-9的乘法口诀","math-koujue"],["乘法应用题","math-mul-word"]]],
       ["九 · 除法","➗","用乘法口诀求商",
        [["除法应用题","math-div-word"],["倍的认识","math-times"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern2"]]],
       ["总复习","🏁","二年级上册总复习",
        [["二年级上册复习","math-review-g2a"]]]],
      [["一 · 除法","➗","有余数的除法",
        [["有余数的除法","math-remainder"]]],
       ["二 · 方向与位置","🧭","东南西北，路线图",
        [["位置与方向","math-position"]]],
       ["三 · 生活中的大数","🔢","万以内数的认识",
        [["万以内数的认识","math-bignum"]]],
       ["四 · 测量","📏","分米、毫米、千米",
        [["长度单位进阶","math-length2"]]],
       ["五 · 加与减","🧮","万以内加法和减法",
        [["万以内加法","math-g3a-01"],["万以内减法","math-g3a-02"]]],
       ["六 · 认识图形","📐","角、长方形、正方形、平行四边形",
        [["角的初步认识","math-angle"],["图形认识","math-shapes"]]],
       ["七 · 时、分、秒","⏰","认识时间单位",
        [["时、分、秒","math-time2"]]],
       ["八 · 调查与记录","📊","收集数据，填统计表",
        [["数据收集整理","math-data"],["统计表","math-stats-table"]]],
       ["数学好玩","🎲","简单统计",
        [["简单统计","math-stats"]]],
       ["总复习","🏁","二年级下册总复习",
        [["二年级下册复习","math-review-g2b"]]]]
    ],
    3:[
      [["一 · 混合运算","🧮","先乘除后加减，有括号先算括号",
        [["整数四则混合运算","math-g4a-07"],["混合运算","math-order"]]],
       ["二 · 观察物体","👀","从上面、正面、侧面看",
        [["观察物体","math-view"]]],
       ["三 · 加与减","➕","三位数加减法",
        [["万以内加法","math-g3a-01"],["万以内减法","math-g3a-02"]]],
       ["四 · 乘与除","✖️","整十、整百数乘除一位数",
        [["整十整百数乘一位数","math-g3a-05"],["整十数除法","math-g3b-03"]]],
       ["五 · 周长","📐","长方形和正方形的周长",
        [["长方形和正方形的周长","math-g3a-10"],["周长应用题","math-g3a-11"]]],
       ["六 · 乘法","✖️","两、三位数乘一位数",
        [["一位数乘两位数","math-g3a-03"],["一位数乘三位数","math-g3a-04"]]],
       ["七 · 年、月、日","📅","年月日和24时计时法",
        [["年、月、日","math-g3b-06"],["24时计时法","math-g3b-07"]]],
       ["八 · 认识小数","🔢","小数的意义和大小比较",
        [["认识小数","math-g4b-01"],["小数大小比较","math-g4b-03"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","三年级上册总复习",
        [["三年级上册复习","math-g3a-14"]]]],
      [["一 · 除法","➗","三位数除以一位数",
        [["一位数除三位数","math-g3a-07"],["商中间有0的除法","math-g3b-05"]]],
       ["二 · 图形的运动","🌀","轴对称、平移和旋转",
        [["轴对称再认识","math-g4b-09"],["平移与旋转","math-g4b-10"]]],
       ["三 · 乘法","✖️","两位数乘两位数",
        [["两位数乘两位数","math-g3b-01"],["三位数乘两位数","math-g3b-02"]]],
       ["四 · 千克、克、吨","⚖️","质量单位",
        [["克和千克","math-weight"]]],
       ["五 · 面积","🟦","面积和面积单位，长方形正方形面积",
        [["面积的认识","math-g3b-08"],["长方形的面积","math-g3b-09"],
         ["正方形的面积","math-g3b-10"]]],
       ["六 · 认识分数","🍕","分数的意义和简单加减",
        [["分数的初步认识","math-g3a-12"],["同分母分数加减","math-g3b-12"]]],
       ["七 · 数据的整理和表示","📊","条形统计图",
        [["条形统计图","math-g3b-13"]]],
       ["数学好玩","🎲","倍的应用",
        [["倍的应用","math-g3a-09"]]],
       ["总复习","🏁","三年级下册总复习",
        [["三年级下册复习","math-g3b-14"]]]]
    ],
    4:[
      [["一 · 认识更大的数","🔢","亿以内数，近似数",
        [["亿以内数的认识","math-g4a-01"],["大数的读写","math-g4a-02"],
         ["四舍五入求近似数","math-g4a-04"]]],
       ["二 · 线与角","📐","线段射线直线，角的度量，平行与垂直",
        [["线段、射线和直线","math-g4a-11"],["角的度量","math-g4a-12"],
         ["平行与垂直","math-g4a-13"]]],
       ["三 · 乘法","✖️","三位数乘两位数",
        [["三位数乘两位数","math-g3b-02"]]],
       ["四 · 运算律","🧮","加法和乘法的运算律",
        [["加法运算律","math-g4a-05"],["乘法运算律","math-g4a-06"]]],
       ["五 · 方向与位置","🧭","数对确定位置",
        [["位置与数对","math-g4b-11"]]],
       ["六 · 除法","➗","三位数除以两位数",
        [["两位数除三位数","math-g3b-04"]]],
       ["七 · 生活中的负数","🌡️","正数和负数",
        [["正数和负数","math-g5b-01"],["数轴","math-g5b-02"]]],
       ["八 · 可能性","🎲","可能性的大小",
        [["可能性","math-g5b-11"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","四年级上册总复习",
        [["四年级上册复习","math-g4a-14"]]]],
      [["一 · 小数的意义和加减法","🔢","小数的意义，小数加减法",
        [["小数的意义","math-g4b-01"],["小数加法","math-g4b-04"],
         ["小数减法","math-g4b-05"]]],
       ["二 · 认识三角形和四边形","🔺","三角形和四边形的分类",
        [["图形认识","math-shapes"],["角的初步认识","math-angle"]]],
       ["三 · 小数乘法","✖️","小数乘整数，小数乘小数",
        [["小数乘整数","math-g5a-01"],["小数乘小数","math-g5a-02"]]],
       ["四 · 观察物体","👀","从不同方向观察立体图形",
        [["观察物体","math-view"]]],
       ["五 · 认识方程","⚖️","用字母表示数，解方程",
        [["简易方程（一）","math-g5a-08"],["列方程解应用题","math-g5a-10"]]],
       ["六 · 数据的表示和分析","📊","条形和折线统计图，平均数",
        [["折线统计图","math-g4b-07"],["平均数","math-g4b-08"]]],
       ["数学好玩","🎲","运算律应用",
        [["运算律应用","math-g4b-13"]]],
       ["总复习","🏁","四年级下册总复习",
        [["四年级下册复习","math-g4b-14"]]]]
    ],
    5:[
      [["第一单元 · 小数的再认识和加减法","🔢","小数的意义、性质、大小比较和加减法",
        [["小数的再认识","math-g5a-bsd-dec-nature","bsd-g5a-dec-nature"],["小数大小比较","math-g4b-03","bsd-g5a-dec-cmp"],
         ["小数加法","math-g4b-04","bsd-g5a-dec-add"],["小数减法","math-g4b-05","bsd-g5a-dec-sub"],
         ["小数加减混合","math-g4b-06","bsd-g5a-dec-mixed"]]],
       ["第二单元 · 三角形的再认识","🔺","三角形分类、内角和与三边关系",
        [["三角形的分类","math-g5a-bsd-triangle-class","bsd-g5a-triangle-class"],
         ["三角形内角和","math-g5a-bsd-triangle-angle","bsd-g5a-triangle-angle"],
         ["三角形三边关系","math-g5a-bsd-triangle-sides","bsd-g5a-triangle-sides"]]],
       ["综合实践 · 小小设计师","🎨","用轴对称、平移和旋转设计图案",
        [["小小设计师","math-g5a-bsd-designer","bsd-g5a-designer"]]],
       ["第三单元 · 小数乘法","✖️","小数乘整数、小数乘小数和积的近似数",
        [["小数乘整数","math-g5a-01","bsd-g5a-dec-mul-int"],["小数乘小数","math-g5a-02","bsd-g5a-dec-mul"],
         ["积的近似数","math-g5a-03","bsd-g5a-dec-round"],["小数乘法应用","math-g5a-bsd-dec-mul-word","bsd-g5a-dec-mul-word"]]],
       ["第四单元 · 用字母表示（一）","🔤","用字母表示数和数量关系，求含字母式子的值",
        [["用字母表示数","math-g5a-bsd-letter-expr","bsd-g5a-letter-expr"],
         ["用字母表示数量关系","math-g5a-bsd-letter-relation","bsd-g5a-letter-relation"],
         ["含字母式子的值","math-g5a-bsd-letter-value","bsd-g5a-letter-value"]]],
       ["第五单元 · 多边形的面积","🟦","平行四边形、三角形、梯形和组合图形的面积",
        [["平行四边形的面积","math-g5a-11","bsd-g5a-08"],["三角形的面积","math-g5a-12","bsd-g5a-09"],
         ["梯形的面积","math-g5a-13","bsd-g5a-10"],["组合图形的面积","math-g5a-bsd-area-combo","bsd-g5a-13"],
         ["不规则图形面积估算","math-g5a-bsd-area-estimate","bsd-g5a-area-estimate"]]],
       ["数学好玩 · 鸡兔同笼","🐰","用假设法解决鸡兔同笼问题",
        [["鸡兔同笼","math-g5a-bsd-chicken-rabbit","bsd-g5a-chicken-rabbit"]]],
       ["第六单元 · 图形的位置与运动（一）","🧭","轴对称、平移、旋转和用数对确定位置",
        [["轴对称再认识","math-g4b-09","bsd-g5a-04"],["平移与旋转","math-g4b-10","bsd-g5a-05"],
         ["位置与数对","math-g4b-11","bsd-g5a-position"]]],
       ["第七单元 · 倍数与因数","🔢","倍数、因数、2/3/5的倍数特征、质数和合数",
        [["倍数与因数","math-g5b-12","bsd-g5a-06"],["2、3、5的倍数特征","math-g5a-bsd-multiple-features","bsd-g5a-multiple-features"],
         ["质数和合数","math-g6a-02","bsd-g5a-07"]]],
       ["第八单元 · 可能性","🎲","可能性的大小与游戏公平性",
        [["可能性","math-g5b-11","bsd-g5a-15"],["游戏公平性","math-g5a-bsd-fair-game","bsd-g5a-fair-game"]]],
       ["综合实践 · 多少落叶能铺满","🍂","估算落叶面积，解决铺满问题",
        [["多少落叶能铺满","math-g5a-bsd-leaf-area","bsd-g5a-leaf-area"]]],
       ["总复习","🏁","五年级上册总复习：小数、三角形、字母、面积、倍数因数与可能性",
        [["五年级上册复习","math-g5a-bsd-review","bsd-g5a-17"]]]],
      [["一 · 分数加减法","➕","同分母和异分母分数加减",
        [["同分母分数加减法","math-g4a-10"]]],
       ["二 · 长方体（一）","🧊","长方体的认识和表面积",
        [["长方体和正方体的认识","math-g5b-05"],
         ["长方体和正方体的表面积","math-g5b-06"]]],
       ["三 · 分数乘法","✖️","分数乘整数，分数乘分数",
        [["分数乘法","math-g6a-06"]]],
       ["四 · 长方体（二）","🧊","体积和容积",
        [["长方体的体积","math-g5b-07"],["体积单位换算","math-g5b-09"],
         ["容积","math-g5b-10"]]],
       ["五 · 分数除法","➗","倒数，分数除法",
        [["分数除法","math-g6a-07"]]],
       ["六 · 确定位置","🧭","用方向和距离确定位置",
        [["位置与数对","math-g4b-11"]]],
       ["七 · 用方程解决问题","⚖️","列方程解应用题",
        [["列方程解应用题进阶","math-g5b-04"],["简易方程进阶","math-g5b-03"]]],
       ["八 · 数据的表示和分析","📊","复式统计图和平均数",
        [["统计与可能性复习","math-g5b-13"],["条形统计图","math-g3b-13"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","五年级下册总复习",
        [["五年级下册复习","math-g5b-14"]]]]
    ],
    6:[
      [["一 · 圆","⭕","圆的认识、周长和面积",
        [["圆的认识","math-g6a-12"],["圆的周长","math-g6a-13"],
         ["圆的面积与扇形","math-g6a-14"]]],
       ["二 · 分数混合运算","🧮","分数四则混合运算",
        [["分数四则混合运算","math-g6a-08"]]],
       ["三 · 观察物体","👀","观察的范围和立体图形",
        [["观察物体","math-view"]]],
       ["四 · 百分数","💯","百分数的认识和应用",
        [["百分数的认识","math-g6a-09"],["百分数应用","math-g6a-10"]]],
       ["五 · 数据处理","📊","扇形统计图，统计图的选择",
        [["折线统计图","math-g4b-07"],["统计与可能性复习","math-g5b-13"]]],
       ["六 · 比的认识","⚖️","比的意义和化简",
        [["比的认识","math-g6b-07"],["比例的意义","math-g6b-08"]]],
       ["七 · 百分数的应用","💯","折扣、利息和成数",
        [["折扣与利息","math-g6a-11"],["百分数应用","math-g6a-10"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","六年级上册总复习",
        [["六年级上册复习","math-g6a-15"]]]],
      [["一 · 圆柱与圆锥","🥫","圆柱和圆锥的表面积与体积",
        [["圆柱的表面积","math-g6b-12"],["圆柱的体积","math-g6b-13"],
         ["圆锥的体积","math-g6b-14"]]],
       ["二 · 比例","⚖️","比例的认识和比例尺",
        [["比例的意义","math-g6b-08"],["比例尺","math-g6b-11"]]],
       ["三 · 图形的运动","🌀","旋转、平移和图形的放大缩小",
        [["平移与旋转","math-g4b-10"],["轴对称再认识","math-g4b-09"]]],
       ["四 · 正比例与反比例","📈","正比例和反比例",
        [["正比例","math-g6b-09"],["反比例","math-g6b-10"]]],
       ["数学好玩","🎲","找规律",
        [["找规律","math-pattern"]]],
       ["总复习","🏁","六年级下册总复习",
        [["六年级下册复习","math-g6b-15"]]]]
    ]
  };
  TEXTBOOK.math = {
      book:"沪教版数学（上海教育出版社）",
      grades:{
        1:[
          {sem:"上册", units:[
            {title:"1 · 我是小学生", sub:"数一数比多少、分类计数、位置与方向", ico:"🎒",
             lessons:["math-count-compare", "math-classify", "math-position"]},
            {title:"2 · 认识图形", sub:"图形认识、认识立体图形、数图形", ico:"🔺",
             lessons:["math-shapes", "math-solid", "math-g1a-shape-count"]},
            {title:"3 · 10以内的数", sub:"认识1到10、分与合、0的认识", ico:"🔢",
             lessons:["math-numbers", "math-split", "math-zero"]},
            {title:"4 · 10以内数的加减法", sub:"加法、减法、10以内应用题", ico:"➕",
             lessons:["math-add", "math-sub", "math-word10"]},
            {title:"5 · 20以内的数", sub:"认识11到20、几个十和几个一、20以内比大小", ico:"🧮",
             lessons:["math-g1a-num20", "math-g1a-place20", "math-g1a-compare20"]},
            {title:"6 · 20以内数的加减法（一）", sub:"进位加法、退位减法、20以内应用题", ico:"➖",
             lessons:["math-g1a-carry", "math-g1a-break", "math-g1a-word20"]},
            {title:"7 · 复习", sub:"一年级上册复习、图形与位置复习", ico:"🏆",
             lessons:["math-review-g1a", "math-g1a-review-b"]} ]},
          {sem:"下册", units:[
            {title:"第一单元 · 20以内加减法", sub:"凑十法、破十法、连加连减", ico:"🧮",
             lessons:["math-maketen", "math-sub20", "math-chain", "math-mixed", "math-missing"]},
            {title:"第二单元 · 100以内数的认识", sub:"几个十几个一，比大小", ico:"🐊",
             lessons:["math-hundred-sense", "math-compare"]},
            {title:"第三单元 · 图形、分类与规律", sub:"拼组、分类整理、找规律", ico:"🧩",
             lessons:["math-shape-group", "math-sort", "math-pattern2"]},
            {title:"第四单元 · 人民币、时间与应用题", sub:"钱币、钟表和应用题", ico:"💰",
             lessons:["math-money", "math-clock", "math-word20"]},
            {title:"第五单元 · 复习", sub:"下册大复习", ico:"🏆",
             lessons:["math-review-g1b"]}]}],
        2:[
          {sem:"上册", units:[
            {title:"第一单元 · 乘法", sub:"乘法初步、口诀、倍的认识", ico:"✖️",
             lessons:["math-mul", "math-koujue", "math-mul-word", "math-times"]},
            {title:"第二单元 · 除法", sub:"平均分、除法初步和应用题", ico:"➗",
             lessons:["math-div", "math-div-word"]},
            {title:"第三单元 · 100以内加减法", sub:"连加连减", ico:"🧮",
             lessons:["math-hundred-chain"]},
            {title:"第四单元 · 图形与几何", sub:"角的认识、观察物体", ico:"📐",
             lessons:["math-angle", "math-view"]},
            {title:"第五单元 · 长度单位", sub:"米和厘米", ico:"📏",
             lessons:["math-units", "math-length2"]},
            {title:"第六单元 · 统计与规律", sub:"统计表、找规律", ico:"📊",
             lessons:["math-stats-table", "math-pattern"]},
            {title:"第七单元 · 复习", sub:"上册大复习", ico:"🏆",
             lessons:["math-review-g2a"]}]},
          {sem:"下册", units:[
            {title:"第一单元 · 100以内加减法", sub:"进位加、退位减、混合运算", ico:"🧮",
             lessons:["math-hundred", "math-order"]},
            {title:"第二单元 · 除法与方程初步", sub:"有余数的除法、方框填数", ico:"➗",
             lessons:["math-remainder", "math-equation"]},
            {title:"第三单元 · 万以内数的认识", sub:"千位、百位、十位、个位", ico:"🔢",
             lessons:["math-bignum"]},
            {title:"第四单元 · 量与计量", sub:"克和千克，时、分、秒", ico:"⚖️",
             lessons:["math-weight", "math-time2"]},
            {title:"第五单元 · 图形与几何", sub:"轴对称、周长和面积", ico:"📐",
             lessons:["math-symmetry", "math-perim-area"]},
            {title:"第六单元 · 统计", sub:"数据收集整理", ico:"📊",
             lessons:["math-stats", "math-data"]},
            {title:"第七单元 · 应用题", sub:"购物、分配与比较", ico:"🛒",
             lessons:["math-shop", "math-share"]},
            {title:"第八单元 · 复习", sub:"下册大复习", ico:"🏆",
             lessons:["math-review-g2b"]}]}]}};

  TEXTBOOK.math.grades[3] = [{"sem":"上册","units":[{"title":"第一单元 · 数与运算","sub":"万以内加法、万以内减法、一位数乘两位数","ico":"➕","lessons":["math-g3a-01","math-g3a-02","math-g3a-03","math-g3a-04"]},{"title":"第二单元 · 图形与几何","sub":"整十整百数乘一位数、一位数除两位数、一位数除三位数","ico":"🔢","lessons":["math-g3a-05","math-g3a-06","math-g3a-07","math-g3a-08"]},{"title":"第三单元 · 应用与统计","sub":"倍的应用、长方形和正方形的周长、周长应用题","ico":"🐰","lessons":["math-g3a-09","math-g3a-10","math-g3a-11"]},{"title":"第四单元 · 综合与复习","sub":"分数的初步认识、分数大小比较、三年级上册复习","ico":"🍰","lessons":["math-g3a-12","math-g3a-13","math-g3a-14"]}]},{"sem":"下册","units":[{"title":"第一单元 · 数与运算","sub":"两位数乘两位数、三位数乘两位数、整十数除法","ico":"✖️","lessons":["math-g3b-01","math-g3b-02","math-g3b-03","math-g3b-04"]},{"title":"第二单元 · 图形与几何","sub":"商中间有0的除法、年、月、日、24时计时法","ico":"0️⃣","lessons":["math-g3b-05","math-g3b-06","math-g3b-07","math-g3b-08"]},{"title":"第三单元 · 应用与统计","sub":"长方形的面积、正方形的面积、面积单位换算","ico":"📐","lessons":["math-g3b-09","math-g3b-10","math-g3b-11"]},{"title":"第四单元 · 综合与复习","sub":"同分母分数加减、条形统计图、三年级下册复习","ico":"🍰","lessons":["math-g3b-12","math-g3b-13","math-g3b-14"]}]}];
  TEXTBOOK.math.grades[4] = [{"sem":"上册","units":[{"title":"第一单元 · 数与运算","sub":"亿以内数的认识、大数的读写、大数比较与改写","ico":"🔢","lessons":["math-g4a-01","math-g4a-02","math-g4a-03","math-g4a-04"]},{"title":"第二单元 · 图形与几何","sub":"加法运算律、乘法运算律、整数四则混合运算","ico":"➕","lessons":["math-g4a-05","math-g4a-06","math-g4a-07","math-g4a-08"]},{"title":"第三单元 · 应用与统计","sub":"分数大小比较、同分母分数加减法、线段、射线和直线","ico":"⚖️","lessons":["math-g4a-09","math-g4a-10","math-g4a-11"]},{"title":"第四单元 · 综合与复习","sub":"角的度量、平行与垂直、四年级上册复习","ico":"📐","lessons":["math-g4a-12","math-g4a-13","math-g4a-14"]}]},{"sem":"下册","units":[{"title":"第一单元 · 数与运算","sub":"小数的意义、小数的读写与数位、小数大小比较","ico":"🔢","lessons":["math-g4b-01","math-g4b-02","math-g4b-03","math-g4b-04"]},{"title":"第二单元 · 图形与几何","sub":"小数减法、小数加减混合、折线统计图","ico":"➖","lessons":["math-g4b-05","math-g4b-06","math-g4b-07","math-g4b-08"]},{"title":"第三单元 · 应用与统计","sub":"轴对称再认识、平移与旋转、位置与数对","ico":"🦋","lessons":["math-g4b-09","math-g4b-10","math-g4b-11"]},{"title":"第四单元 · 综合与复习","sub":"小数与分数互化、运算律应用、四年级下册复习","ico":"🔄","lessons":["math-g4b-12","math-g4b-13","math-g4b-14"]}]}];
  TEXTBOOK.math.grades[5] = [{"sem":"上册","units":[{"title":"第一单元 · 数与运算","sub":"小数乘整数、小数乘小数、积的近似数","ico":"✖️","lessons":["math-g5a-01","math-g5a-02","math-g5a-03","math-g5a-04"]},{"title":"第二单元 · 图形与几何","sub":"一个数除以小数、商的近似数、循环小数","ico":"➗","lessons":["math-g5a-05","math-g5a-06","math-g5a-07","math-g5a-08"]},{"title":"第三单元 · 应用与统计","sub":"简易方程（二）、列方程解应用题、平行四边形的面积","ico":"⚖️","lessons":["math-g5a-09","math-g5a-10","math-g5a-11"]},{"title":"第四单元 · 综合与复习","sub":"三角形的面积、梯形的面积、五年级上册复习","ico":"🔺","lessons":["math-g5a-12","math-g5a-13","math-g5a-14"]}]},{"sem":"下册","units":[{"title":"第一单元 · 数与运算","sub":"正数和负数、数轴、简易方程进阶","ico":"🌡️","lessons":["math-g5b-01","math-g5b-02","math-g5b-03","math-g5b-04"]},{"title":"第二单元 · 图形与几何","sub":"长方体和正方体的认识、长方体和正方体的表面积、长方体的体积","ico":"🧊","lessons":["math-g5b-05","math-g5b-06","math-g5b-07","math-g5b-08"]},{"title":"第三单元 · 应用与统计","sub":"体积单位换算、容积、可能性","ico":"🔄","lessons":["math-g5b-09","math-g5b-10","math-g5b-11"]},{"title":"第四单元 · 综合与复习","sub":"因数和倍数、统计与可能性复习、五年级下册复习","ico":"🔢","lessons":["math-g5b-12","math-g5b-13","math-g5b-14"]}]}];
  TEXTBOOK.math.grades[6] = [{"sem":"上册","units":[{"title":"第一单元 · 数与运算","sub":"整除与因数、质数和合数、分解质因数","ico":"🔢","lessons":["math-g6a-01","math-g6a-02","math-g6a-03","math-g6a-04"]},{"title":"第二单元 · 图形与几何","sub":"最小公倍数、分数乘法、分数除法","ico":"🔁","lessons":["math-g6a-05","math-g6a-06","math-g6a-07","math-g6a-08"]},{"title":"第三单元 · 应用与统计","sub":"百分数的认识、百分数应用、折扣与利息","ico":"💯","lessons":["math-g6a-09","math-g6a-10","math-g6a-11"]},{"title":"第四单元 · 综合与复习","sub":"圆的认识、圆的周长、圆的面积与扇形","ico":"⭕","lessons":["math-g6a-12","math-g6a-13","math-g6a-14","math-g6a-15"]}]},{"sem":"下册","units":[{"title":"第一单元 · 数与运算","sub":"有理数的认识、有理数加减法、有理数乘除法","ico":"🔢","lessons":["math-g6b-01","math-g6b-02","math-g6b-03","math-g6b-04"]},{"title":"第二单元 · 图形与几何","sub":"一元一次方程应用、一元一次不等式初步、比的认识","ico":"🚗","lessons":["math-g6b-05","math-g6b-06","math-g6b-07","math-g6b-08"]},{"title":"第三单元 · 应用与统计","sub":"正比例、反比例、比例尺","ico":"📈","lessons":["math-g6b-09","math-g6b-10","math-g6b-11"]},{"title":"第四单元 · 综合与复习","sub":"圆柱的表面积、圆柱的体积、圆锥的体积","ico":"🥫","lessons":["math-g6b-12","math-g6b-13","math-g6b-14","math-g6b-15"]}]}];
  /* 北师大版 math track, built from BSD_MATH above: lesson ids
     bsd-g<grade><a|b>-<nn>, counted and marked separately */
  TEXTBOOK.mathBSD = {
    book:"北师大版数学（北京师范大学出版社）", grades:{}};
  [1, 2, 3, 4, 5, 6].forEach(function(grade){
    TEXTBOOK.mathBSD.grades[grade] = BSD_MATH[grade].map(
      function(units, si){
        var n = 0;
        return {sem:si ? "下册" : "上册", units:units.map(function(u){
          return {title:u[0], ico:u[1], sub:u[2],
            lessons:u[3].map(function(entry){
              n++;
              return entry[2] || ("bsd-g" + grade + (si ? "b" : "a") + "-"
                + (n < 10 ? "0" : "") + n);
            })};
        })};
      });
  });
  var ZH_WORD = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  zhNum = function zhNum(n){ /* 0-99, for 乘法口诀 */
    if(n < 10) return ZH_WORD[n];
    var tens = Math.floor(n / 10), ones = n % 10;
    return (tens > 1 ? ZH_WORD[tens] : "") + "十"
      + (ones ? ZH_WORD[ones] : "");
  };

  koujue = function koujue(a, b){ /* e.g. 七八五十六, 二五一十, 三三得九 */
    var lo = Math.min(a, b), hi = Math.max(a, b), p = a * b;
    return ZH_WORD[lo] + ZH_WORD[hi]
      + (p < 10 ? "得" + ZH_WORD[p] : p === 10 ? "一十" : zhNum(p));
  };

  /* four choices around a numeric answer: near misses, a digit
     swap when there is one, never negative, always shuffled */
  numChoices = function numChoices(answer, spread){
    var set = {}, out = [answer];
    set[answer] = 1;
    if(answer >= 10 && answer < 100){
      var swapped = (answer % 10) * 10 + Math.floor(answer / 10);
      if(swapped !== answer && !set[swapped]){
        set[swapped] = 1; out.push(swapped);
      }
    }
    var offsets = [1, -1, 2, -2, 10, -10, 3, -3, 5, -5, 20, -20,
      100, -100, 4, -4, 6, -6, 9, -9, 11, -11, 30, -30];
    if(spread) offsets = spread.concat(offsets);
    /* distractors stay plausible for the answer's size:
       8-4 must not offer 104 and counting 5 birds must not
       offer 9 (checklist 2026-12-31). Small answers only get
       near misses; the cap grows with the answer. */
    var maxOff = Math.max(3, Math.ceil(answer / 2));
    var maxVal = Math.max(10, answer * 2);
    shuffle(offsets).forEach(function(off){
      if(out.length >= 4) return;
      if(Math.abs(off) > maxOff) return;
      var v = answer + off;
      if(v >= 0 && v <= maxVal && !set[v]){
        set[v] = 1; out.push(v); }
    });
    var extra = answer + 1;
    while(out.length < 4){
      if(!set[extra]){ set[extra] = 1; out.push(extra); }
      extra += 3;
    }
    return shuffle(out).map(String);
  };

  /* choices for a 数位上的数字 question: four distinct
     single digits 0-9 with exactly one correct — never a
     two-digit option (15) sitting next to a digit answer */
  var digitChoices = function digitChoices(answer){
    var set = {}, out = [answer];
    set[answer] = 1;
    shuffle([1, -1, 2, -2, 3, -3, 4, -4, 5]).forEach(function(off){
      if(out.length >= 4) return;
      var v = answer + off;
      if(v >= 0 && v <= 9 && !set[v]){ set[v] = 1; out.push(v); }
    });
    var d = 0;
    while(out.length < 4){
      if(!set[d]){ set[d] = 1; out.push(d); }
      d++;
    }
    return shuffle(out).map(String);
  };

  /* fraction choices with NO two options equal in value:
     1/2 and 2/4 side by side (or either equal to the answer)
     is a two-answer question even when the strings differ */
  function fracValueSeen(seenVals, n, d){
    return seenVals.some(function(v){ return v[0] * d === n * v[1]; });
  }
  fracChoices = function fracChoices(n, d){
    var cand = [[n + 1, d], [n - 1, d], [n, d + 1], [n, d - 1],
      [d - n, d], [n + 2, d], [n, d + 2], [n - 1, d + 1], [n + 1, d + 1],
      [n + 1, d + 2], [n + 2, d + 1], [1, d], [n, d + 3]];
    var out = [fracStr(n, d)], seenVals = [[n, d]];
    shuffle(cand).forEach(function(c){
      if(out.length >= 4) return;
      if(c[0] > 0 && c[1] > 1 && c[0] < c[1]
          && !fracValueSeen(seenVals, c[0], c[1])){
        seenVals.push(c); out.push(fracStr(c[0], c[1]));
      }
    });
    var dd = d + 3;
    while(out.length < 4){
      if(!fracValueSeen(seenVals, n, dd)){
        seenVals.push([n, dd]); out.push(fracStr(n, dd));
      }
      dd++;
    }
    return shuffle(out);
  };

  /* one question: text (display), speak (read aloud), answer
     (display string), value (numeric answer) or frac {n,d} or
     matchVoice (custom voice check), choices (4 display strings),
     explain (step-by-step Chinese), pic (emoji or SVG html),
     big (equation-size text) */
  mq = function mq(o){
    if(!o.choices)
      o.choices = o.frac ? fracChoices(o.frac.n, o.frac.d)
        : numChoices(o.value, o.spread);
    if(o.answer === undefined)
      o.answer = o.frac ? fracStr(o.frac.n, o.frac.d) : String(o.value);
    o.answer = String(o.answer);
    /* uniqueness validation at generation: exactly one
       correct choice (see validateChoices in the core).
       Semantic generators pass o.isCorrect(choice) so a
       second option that also satisfies the question —
       another 单数， another 最大 — is removed and replaced. */
    o.choices = validateChoices(o.answer, o.choices,
      o.isCorrect || null);
    delete o.isCorrect;
    if(!o.speak) o.speak = speakify(o.text);
    return o;
  };

  /* column addition / subtraction explained place by place */
  explainAdd = function explainAdd(a, b){
    var steps = [], carry = 0, aa = a, bb = b, i = 0;
    var places = ["个位", "十位", "百位", "千位", "万位"];
    while(aa > 0 || bb > 0 || carry){
      var da = aa % 10, db = bb % 10, s = da + db + carry;
      var line = places[i] + "：" + da + "+" + db
        + (carry ? "+进位的1" : "") + "=" + s;
      if(s >= 10){ line += "，写" + (s % 10) + "进1"; carry = 1; }
      else carry = 0;
      steps.push(line);
      aa = Math.floor(aa / 10); bb = Math.floor(bb / 10); i++;
      if(i > 4) break;
    }
    steps.push(a + "+" + b + "=" + (a + b));
    return steps;
  };

  explainSub = function explainSub(a, b){
    if(a % 100 === 0 && a > 0 && b > 0 && b < 100)
      return ["把" + a + "看成" + (a - 1) + "+1",
        (a - 1) + "-" + b + "=" + (a - 1 - b),
        (a - 1 - b) + "+1=" + (a - b),
        a + "-" + b + "=" + (a - b)];
    var steps = [], borrow = 0, aa = a, bb = b, i = 0;
    var places = ["个位", "十位", "百位", "千位", "万位"];
    while(aa > 0 || bb > 0){
      var raw = aa % 10, da = raw - borrow, db = bb % 10;
      if(da < 0){
        steps.push(places[i] + "：" + raw + "被借走1，向" + places[i + 1]
          + "借1变成" + (da + 10) + "，" + (da + 10) + "-" + db
          + "=" + (da + 10 - db));
        borrow = 1;
      }else if(da < db){
        steps.push(places[i] + "：" + da + "不够减" + db + "，向"
          + places[i + 1] + "借1，" + (da + 10) + "-" + db
          + "=" + (da + 10 - db));
        borrow = 1;
      }else{
        steps.push((borrow
            ? places[i] + "：" + raw + "借走1剩" + da + "，"
            : places[i] + "：") + da + "-" + db + "=" + (da - db));
        borrow = 0;
      }
      aa = Math.floor(aa / 10); bb = Math.floor(bb / 10); i++;
      if(i > 4) break;
    }
    steps.push(a + "-" + b + "=" + (a - b));
    return steps;
  };


  /* ---------- math: number range follows difficulty ----------
     Easy 简单 = 10以内加减, Default 默认 = 20以内加减,
     Hard 挑战 = 50以内加减. Every topic starts with a from-zero
     explanation （基础说明） with pictures and examples, then 10
     questions: mostly the topic, with word problems, shapes and
     units interspersed at the same number range. */
  mathRange = function mathRange(diff){
    return diff === "easy" ? 10 : diff === "hard" ? 50 : 20;
  };

  genAddQ = function genAddQ(R, diff){
    var a, b, tries = 0;
    do{
      a = ri(1, R - 1); b = ri(1, R - a); tries++;
      /* Default/Hard: mostly carry sums （进位） once past 10 */
    }while(diff !== "easy" && tries < 12
      && (a % 10) + (b % 10) < 10 && Math.random() < 0.75);
    var sum = a + b, explain;
    if(a < 10 && b < 10 && sum > 10){
      var need = 10 - a;
      explain = ["用凑十法：把" + b + "分成" + need + "和" + (b - need),
        a + "+" + need + "=10", "10+" + (b - need) + "=" + sum,
        a + "+" + b + "=" + sum];
    }else if(sum > 10 && (a % 10) + (b % 10) >= 10){
      explain = explainAdd(a, b);
    }else{
      explain = ["把" + a + "和" + b + "合起来",
        "从" + a + "往后数" + b + "个：" + sum,
        a + "+" + b + "=" + sum];
    }
    return mq({text:a + " + " + b + " = ?", big:true, value:sum,
      explain:explain});
  };

  genSubQ = function genSubQ(R, diff){
    var a, b, tries = 0;
    do{
      a = ri(2, R); b = ri(1, a - 1); tries++;
    }while(diff !== "easy" && tries < 12
      && (a % 10) >= b % 10 && a >= 10 && Math.random() < 0.7);
    var ans = a - b, explain;
    if(a > 10 && a < 20 && (a % 10) < b){
      explain = ["用破十法：把" + a + "分成10和" + (a - 10),
        "10-" + b + "=" + (10 - b),
        (10 - b) + "+" + (a - 10) + "=" + ans,
        a + "-" + b + "=" + ans];
    }else if(a >= 10){
      explain = explainSub(a, b);
    }else{
      explain = ["从" + a + "里面拿走" + b + "个",
        "还剩" + ans + "个", a + "-" + b + "=" + ans];
    }
    return mq({text:a + " - " + b + " = ?", big:true, value:ans,
      explain:explain});
  };

  genMixedOralQ = function genMixedOralQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["add", "sub", "add", "sub"]
      : ["chainAdd", "chainSub", "addSub", "missing", "missingSub"]);
    var a, b, c, ans, text, explain;
    if(type === "add") return genAddQ(R, diff);
    if(type === "sub") return genSubQ(R, diff);
    if(type === "chainAdd"){
      a = ri(1, R - 2); b = ri(1, R - a - 1); c = ri(1, R - a - b);
      ans = a + b + c;
      text = a + " + " + b + " + " + c + " = ?";
      explain = ["从左往右算：先算" + a + "+" + b + "=" + (a + b),
        "再算" + (a + b) + "+" + c + "=" + ans];
    }else if(type === "chainSub"){
      a = ri(5, R); b = ri(1, a - 2); c = ri(1, a - b - 1);
      ans = a - b - c;
      text = a + " - " + b + " - " + c + " = ?";
      explain = ["从左往右算：先算" + a + "-" + b + "=" + (a - b),
        "再算" + (a - b) + "-" + c + "=" + ans];
    }else if(type === "addSub"){
      a = ri(2, R - 1); b = ri(1, R - a); c = ri(1, a + b - 1);
      ans = a + b - c;
      text = a + " + " + b + " - " + c + " = ?";
      explain = ["从左往右算：先算" + a + "+" + b + "=" + (a + b),
        "再算" + (a + b) + "-" + c + "=" + ans];
    }else if(type === "missing"){
      ans = ri(1, R - 1); b = ri(1, R - ans);
      text = "□ + " + b + " = " + (ans + b);
      explain = ["想一想：几加" + b + "等于" + (ans + b) + "？",
        "用减法想：" + (ans + b) + "-" + b + "=" + ans,
        "所以方框里填" + ans];
    }else{
      a = ri(3, R); ans = ri(1, a - 1);
      text = a + " - □ = " + (a - ans);
      explain = ["想一想：" + a + "减几等于" + (a - ans) + "？",
        "用减法想：" + a + "-" + (a - ans) + "=" + ans,
        "所以方框里填" + ans];
    }
    return mq({text:text, big:true, value:ans, explain:explain});
  };

  genMulIntroQ = function genMulIntroQ(R, diff){
    var n = pickOne(diff === "easy" ? [2, 5] : [2, 3, 4, 5, 6, 7, 8, 9]);
    var g = ri(2, Math.max(2, Math.floor(R / n)));
    if(n * g > R) g = Math.floor(R / n);
    var ans = n * g;
    var type = pickOne(diff === "hard"
      ? ["groups", "times", "missing"] : ["groups", "times"]);
    var repeated = [];
    for(var i = 0; i < g; i++) repeated.push(n);
    if(type === "groups"){
      return mq({
        text:g + "个" + n + "相加是多少？", big:true, value:ans,
        pic:repeated.map(function(){ return "🍎"; }).join(""),
        explain:[g + "个" + n + "相加：" + repeated.join("+") + "=" + ans,
          "也可以写成乘法：" + n + "×" + g + "=" + ans,
          "想口诀：" + koujue(n, g)]});
    }
    if(type === "missing"){
      return mq({
        text:n + " × □ = " + ans, big:true, value:g,
        explain:["想一想：" + n + "乘几等于" + ans + "？",
          "想口诀：" + koujue(n, g), "所以方框里填" + g]});
    }
    return mq({
      text:n + " × " + g + " = ?", big:true, value:ans,
      explain:["想乘法口诀：" + koujue(n, g), n + "×" + g + "=" + ans]});
  };


  /* grade-2 textbook topics （沪教版二年级）: 乘法口诀， 除法初步，
     100以内加减法， 长度单位进阶. Same mq() question shape and
     difficulty scaling as the other math topics. */
  genKoujueQ = function genKoujueQ(R, diff){
    var hi = diff === "easy" ? 5 : 9;
    var a = ri(2, hi), b = ri(2, hi), ans = a * b;
    var type = pickOne(diff === "easy"
      ? ["times", "word"] : ["times", "missing", "say", "word"]);
    if(type === "missing"){
      return mq({
        text:a + " × □ = " + ans, big:true, value:b,
        explain:["想一想：" + a + "乘几等于" + ans + "？",
          "想口诀：" + koujue(a, b), "所以方框里填" + b]});
    }
    if(type === "say"){
      var right = a + "×" + b;
      var opts = [right];
      [[a, b - 1], [a - 1, b], [a + 1, b], [a, b + 1],
       [a + 1, b + 1], [a + 2, b], [a, b + 2]]
        .forEach(function(pair){
          var t = pair[0] + "×" + pair[1];
          if(pair[0] >= 2 && pair[1] >= 2 && opts.length < 4
              && opts.indexOf(t) < 0) opts.push(t);
        });
      return mq({
        text:"口诀「" + koujue(a, b) + "」说的是哪道乘法？",
        answer:right, choices:shuffle(opts),
        speak:"口诀" + koujue(a, b) + "，说的是哪道乘法？"
          + "点一个答案，或者说出来！",
        explain:["口诀" + koujue(a, b) + "，就是" + a + "×" + b
          + "=" + ans]});
    }
    if(type === "word"){
      var item = pickOne([
        {n:"苹果", ico:"🍎"}, {n:"橘子", ico:"🍊"},
        {n:"饼干", ico:"🍪"}, {n:"铅笔", ico:"✏️"}]);
      return mq({
        text:"每盘有" + a + "个" + item.n + "，有" + b
          + "盘，一共有多少个？",
        value:ans, pic:item.ico,
        explain:[b + "盘，每盘" + a + "个，就是" + b + "个" + a
            + "相加",
          "想口诀：" + koujue(a, b),
          a + "×" + b + "=" + ans, "一共有" + ans + "个"]});
    }
    return mq({
      text:a + " × " + b + " = ?", big:true, value:ans,
      explain:["想乘法口诀：" + koujue(a, b),
        a + "×" + b + "=" + ans]});
  };

  genDivQ = function genDivQ(R, diff){
    var hi = diff === "easy" ? 5 : 9;
    var b = ri(2, hi), q = ri(2, hi), a = b * q;
    var type = pickOne(diff === "easy"
      ? ["div", "share"] : ["div", "share", "missing", "inverse"]);
    if(type === "share"){
      var item = pickOne([
        {n:"草莓", ico:"🍓"}, {n:"糖果", ico:"🍬"},
        {n:"苹果", ico:"🍎"}, {n:"饼干", ico:"🍪"}]);
      return mq({
        text:"有" + a + "个" + item.n + "，平均分给" + b
          + "个小朋友，每人分到多少个？",
        value:q, pic:item.ico,
        explain:["平均分，用除法",
          "想口诀：" + koujue(b, q),
          a + "÷" + b + "=" + q, "每人分到" + q + "个"]});
    }
    if(type === "missing"){
      return mq({
        text:a + " ÷ □ = " + q, big:true, value:b,
        explain:["想一想：" + a + "除以几等于" + q + "？",
          "想口诀：" + koujue(b, q), "所以方框里填" + b]});
    }
    if(type === "inverse"){
      return mq({
        text:"□ × " + b + " = " + a + "，方框里填多少？",
        big:true, value:q,
        explain:["几乘" + b + "等于" + a + "？",
          "想口诀：" + koujue(b, q),
          "也可以用除法想：" + a + "÷" + b + "=" + q,
          "方框里填" + q]});
    }
    return mq({
      text:a + " ÷ " + b + " = ?", big:true, value:q,
      explain:["算除法，想乘法口诀",
        "想口诀：" + koujue(b, q),
        a + "÷" + b + "=" + q]});
  };

  genHundredQ = function genHundredQ(R, diff){
    var a, b, ans, type;
    if(diff === "hard" && Math.random() < 0.4){
      /* 连加连减 within 100 */
      a = ri(30, 80); b = ri(11, 39);
      var c = ri(11, 39), mid = a + b;
      if(mid > 100 || mid - c < 0)
        return genHundredQ(R, "default");
      ans = mid - c;
      return mq({
        text:a + " + " + b + " - " + c + " = ?", big:true,
        value:ans,
        explain:["从左往右一步一步算",
          "先算" + a + "+" + b + "=" + mid,
          "再算" + mid + "-" + c + "=" + ans]});
    }
    type = Math.random() < 0.5 ? "add" : "sub";
    var tries = 0;
    do{
      tries++;
      if(type === "add"){
        a = ri(21, 89); b = ri(11, Math.max(11, 99 - a));
        ans = a + b;
        if(diff === "easy" && (a % 10) + (b % 10) >= 10) continue;
        if(diff !== "easy" && tries < 20
            && (a % 10) + (b % 10) < 10) continue;
      }else{
        a = ri(31, 99); b = ri(11, a - 1);
        ans = a - b;
        if(diff === "easy" && (a % 10) < (b % 10)) continue;
        if(diff !== "easy" && tries < 20
            && (a % 10) >= (b % 10)) continue;
      }
      break;
    }while(tries < 60);
    if(type === "add")
      return mq({
        text:a + " + " + b + " = ?", big:true, value:ans,
        explain:explainAdd(a, b)});
    return mq({
      text:a + " - " + b + " = ?", big:true, value:ans,
      explain:explainSub(a, b)});
  };

  genLength2Q = function genLength2Q(R, diff){
    var type = pickOne(diff === "easy"
      ? ["convert", "compare", "estimate"]
      : ["convert", "compound", "addLen", "compare", "estimate"]);
    var a, b, ans;
    if(type === "convert"){
      a = ri(2, 9); ans = a * 100;
      if(Math.random() < 0.5)
        return mq({
          text:a + "米 = □厘米，方框里填多少？", value:ans,
          pic:"📏",
          explain:["1米=100厘米",
            a + "米就是" + a + "个100厘米",
            a + "×100=" + ans]});
      return mq({
        text:ans + "厘米 = □米，方框里填多少？", value:a,
        pic:"📏",
        explain:["100厘米=1米",
          ans + "厘米里面有" + a + "个100厘米",
          "所以是" + a + "米"]});
    }
    if(type === "compound"){
      a = ri(1, 4); b = ri(5, 95); ans = a * 100 + b;
      if(Math.random() < 0.5)
        return mq({
          text:a + "米" + b + "厘米 = □厘米，方框里填多少？",
          value:ans, pic:"📏",
          explain:["1米=100厘米，" + a + "米=" + (a * 100)
              + "厘米",
            (a * 100) + "+" + b + "=" + ans]});
      return mq({
        text:ans + "厘米 = " + a + "米□厘米，方框里填多少？",
        value:b, pic:"📏",
        explain:[ans + "厘米里面有" + a + "个100厘米，还剩"
            + b + "厘米",
          ans + "厘米=" + a + "米" + b + "厘米"]});
    }
    if(type === "addLen"){
      a = ri(15, 80); b = ri(12, 95 - a); ans = a + b;
      if(Math.random() < 0.5)
        return mq({
          text:"一根绳子长" + a + "厘米，另一根长" + b
            + "厘米，接起来一共长多少厘米？",
          value:ans, pic:"📏",
          explain:["把两根绳子的长度合起来，用加法",
            a + "+" + b + "=" + ans, "一共长" + ans + "厘米"]});
      return mq({
        text:"一根绳子长" + ans + "厘米，剪掉" + b
          + "厘米，还剩多少厘米？",
        value:a, pic:"✂️",
        explain:["剪掉以后变短了，用减法",
          ans + "-" + b + "=" + a, "还剩" + a + "厘米"]});
    }
    if(type === "compare"){
      a = ri(60, 95);
      var right = "1米", wrong = a + "厘米";
      return mq({
        text:"1米和" + a + "厘米，哪个更长？",
        answer:right, choices:shuffle([right, wrong,
          "一样长", "比不出来"]),
        speak:"1米和" + a + "厘米，哪个更长？点一个答案，"
          + "或者说出来！",
        explain:["1米=100厘米", "100厘米比" + a + "厘米长",
          "所以1米更长"]});
    }
    /* estimate */
    var facts = [
      {q:"一张课桌的高度大约是多少？", a:"70厘米",
       opts:["70厘米", "7米", "7厘米", "70米"],
       why:"课桌大约到小朋友的腰，70厘米左右"},
      {q:"一扇门的高度大约是多少？", a:"2米",
       opts:["2米", "2厘米", "20米", "20厘米"],
       why:"门比大人高一点，大约2米"},
      {q:"一支铅笔的长度大约是多少？", a:"18厘米",
       opts:["18厘米", "18米", "1米", "80厘米"],
       why:"铅笔短短的，大约18厘米"},
      {q:"小朋友的身高大约是多少？", a:"1米30厘米",
       opts:["1米30厘米", "13米", "30厘米", "3米"],
       why:"一二年级小朋友大约1米30厘米高"}];
    var f = pickOne(facts);
    return mq({text:f.q, answer:f.a, choices:shuffle(f.opts),
      speak:f.q + "点一个答案，或者说出来！",
      explain:[f.why]});
  };



  /* word problems at the same number range: shopping, sharing,
     comparing, everyday life */
  var MATH_NAMES = ["小明", "小红", "小华", "小丽", "小刚", "小芳"];
  /* grade gates the operations: 一年级 only 加减 (buyTotal is
     solved as repeated addition, no 平均分/除法); 乘法 and 除法
     start in 二年级上册, so only grade >= 2 sees × / ÷ here */
  /* mode: undefined = mixed pool, "life" = everyday-life
     problems, "twostep" = two-step problems （两步应用题） */
  genWordQ = function genWordQ(R, diff, grade, mode){
    var name = pickOne(MATH_NAMES);
    var pool;
    if(mode === "life")
      pool = diff === "easy"
        ? ["together", "fewer", "busRide", "pagesLeft",
           "buyTwo", "haveMore", "left"]
        : ["together", "fewer", "busRide", "pagesLeft", "buyTwo",
           "lengthDiff", "ageIn", "plantGrow", "timeLeft",
           "haveMore", "left", "needMore"];
    else if(mode === "twostep")
      pool = diff === "easy"
        ? ["twoStep", "busTwo", "readTwo"]
        : grade >= 2
          ? ["twoStep", "busTwo", "buyChangeTwo", "readTwo",
             "shareLeft", "eachExtra", "queue"]
          : ["twoStep", "busTwo", "buyChangeTwo", "readTwo",
             "queue", "eachExtraAdd"];
    else
      pool = diff === "easy"
        ? ["buyTotal", "haveMore", "left", "compare", "together",
           "fewer", "busRide", "pagesLeft"]
        : grade >= 2
          ? ["buyTotal", "change", "left", "compare", "share",
             "needMore", "queue", "twoStep", "together", "fewer",
             "busRide", "buyTwo", "groupsOf", "saveWeeks",
             "rows", "eachExtra", "lengthDiff", "timeLeft"]
          : ["buyTotal", "change", "haveMore", "left", "compare",
             "needMore", "queue", "twoStep", "together", "fewer",
             "busRide", "buyTwo", "lengthDiff", "pagesLeft",
             "ageIn", "plantGrow"];
    var type = pickOne(pool);
    var a, b, ans, text, explain, pic;
    if(type === "buyTotal"){
      var item = pickOne([
        {n:"铅笔", ico:"✏️"}, {n:"苹果", ico:"🍎"}, {n:"橘子", ico:"🍊"},
        {n:"面包", ico:"🍞"}, {n:"贴纸", ico:"⭐"}]);
      a = ri(2, diff === "easy" ? 5 : 9);
      b = ri(1, Math.floor(R / a));
      ans = a * b; pic = item.ico;
      text = name + "买了" + a + "个" + item.n + "，每个" + b
        + "元，一共要付多少元？";
      var repeated = [];
      for(var ri2 = 0; ri2 < a; ri2++) repeated.push(b);
      explain = [a + "个" + item.n + "，每个" + b + "元",
        "就是" + a + "个" + b + "相加",
        grade >= 2 ? b + "×" + a + "=" + ans
          : repeated.join("+") + "=" + ans,
        "一共要付" + ans + "元"];
    }else if(type === "change"){
      var pay = R >= 50 ? pickOne([20, 50]) : 20;
      b = ri(3, Math.min(pay - 1, R));
      ans = pay - b; pic = "💰";
      text = name + "买一本书花了" + b + "元，付了" + pay
        + "元，应找回多少元？";
      explain = ["找回的钱 = 付的钱 - 花的钱",
        pay + "-" + b + "=" + ans, "应找回" + ans + "元"];
    }else if(type === "haveMore"){
      a = ri(2, R - 1); b = ri(1, R - a); ans = a + b; pic = "🍬";
      text = name + "有" + a + "颗糖，妈妈又给了" + b
        + "颗，现在一共有多少颗糖？";
      explain = ["把原来的和新给的合起来，用加法",
        a + "+" + b + "=" + ans, "现在一共有" + ans + "颗糖"];
    }else if(type === "left"){
      a = ri(3, R); b = ri(1, a - 1); ans = a - b; pic = "🍪";
      text = "盘子里有" + a + "块饼干，" + name + "吃了" + b
        + "块，还剩多少块？";
      explain = ["吃了以后变少了，用减法",
        a + "-" + b + "=" + ans, "还剩" + ans + "块"];
    }else if(type === "compare"){
      a = ri(3, R); b = ri(1, a - 1); ans = a - b; pic = "🌸";
      text = name + "有" + a + "朵花，小红有" + b + "朵花，"
        + name + "比小红多多少朵？";
      explain = ["求多多少，用减法",
        a + "-" + b + "=" + ans, name + "比小红多" + ans + "朵"];
    }else if(type === "share"){
      b = ri(2, 5); ans = ri(2, Math.floor(R / b)); a = b * ans;
      pic = "🍓";
      text = "有" + a + "颗草莓，平均分给" + b
        + "个小朋友，每人分到多少颗？";
      explain = ["平均分，每人分得一样多",
        "想一想：" + b + "个几是" + a + "？",
        a + "÷" + b + "=" + ans, "每人分到" + ans + "颗"];
    }else if(type === "needMore"){
      a = ri(2, R - 1); b = ri(a + 1, R); ans = b - a; pic = "🧸";
      text = name + "想买一个" + b + "元的玩具，已经攒了" + a
        + "元，还差多少元？";
      explain = ["还差的钱 = 玩具的价钱 - 已经攒的钱",
        b + "-" + a + "=" + ans, "还差" + ans + "元"];
    }else if(type === "queue"){
      a = ri(1, R - 2); b = ri(1, R - a - 1); ans = a + b + 1;
      pic = "🧒";
      text = "小朋友排队，" + name + "前面有" + a + "人，后面有" + b
        + "人，这一队一共有多少人？";
      explain = ["别忘了把" + name + "自己也算上",
        a + "+" + b + "+1=" + ans, "一共" + ans + "人"];
    }else if(type === "together"){
      var thing = pickOne([
        {n:"小鸟", ico:"🐦", u:"只"}, {n:"金鱼", ico:"🐠", u:"条"},
        {n:"气球", ico:"🎈", u:"个"}, {n:"积木", ico:"🧱", u:"块"}]);
      a = ri(2, R - 1); b = ri(1, R - a); ans = a + b; pic = thing.ico;
      text = "左边有" + a + thing.u + thing.n + "，右边有" + b
        + thing.u + "，一共有多少" + thing.u + thing.n + "？";
      explain = ["把左边和右边的合起来，用加法",
        a + "+" + b + "=" + ans,
        "一共有" + ans + thing.u + thing.n];
    }else if(type === "fewer"){
      a = ri(3, R); b = ri(1, a - 1); ans = a - b; pic = "⭐";
      text = name + "有" + a + "颗星星贴纸，小红有" + b
        + "颗，小红比" + name + "少多少颗？";
      explain = ["求少多少，用减法",
        a + "-" + b + "=" + ans, "小红比" + name + "少" + ans + "颗"];
    }else if(type === "busRide"){
      pic = "🚌";
      if(Math.random() < 0.5){
        a = ri(2, R - 1); b = ri(1, R - a); ans = a + b;
        text = "公交车上原来有" + a + "人，到站又上来了" + b
          + "人，现在车上有多少人？";
        explain = ["上来以后变多了，用加法",
          a + "+" + b + "=" + ans, "现在车上有" + ans + "人"];
      }else{
        a = ri(3, R); b = ri(1, a - 1); ans = a - b;
        text = "公交车上原来有" + a + "人，到站下去了" + b
          + "人，现在车上还有多少人？";
        explain = ["下去以后变少了，用减法",
          a + "-" + b + "=" + ans, "现在车上还有" + ans + "人"];
      }
    }else if(type === "pagesLeft"){
      a = ri(5, R); b = ri(1, a - 1); ans = a - b; pic = "📖";
      text = "一本绘本有" + a + "页，" + name + "已经看了" + b
        + "页，还剩多少页没看？";
      explain = ["还剩的 = 一共的 - 已经看的",
        a + "-" + b + "=" + ans, "还剩" + ans + "页没看"];
    }else if(type === "buyTwo"){
      var goods = pickOne([
        ["一支铅笔", "一块橡皮", "✏️"], ["一个苹果", "一个橘子", "🍎"],
        ["一本本子", "一支笔", "📓"], ["一瓶牛奶", "一个面包", "🥛"]]);
      a = ri(1, R - 1); b = ri(1, R - a); ans = a + b; pic = goods[2];
      text = name + "买" + goods[0] + "花了" + a + "元，买"
        + goods[1] + "花了" + b + "元，一共花了多少元？";
      explain = ["把两样东西的钱合起来，用加法",
        a + "+" + b + "=" + ans, "一共花了" + ans + "元"];
    }else if(type === "lengthDiff"){
      a = ri(4, R); b = ri(1, a - 1); ans = a - b; pic = "🎀";
      text = "红丝带长" + a + "厘米，蓝丝带长" + b
        + "厘米，红丝带比蓝丝带长多少厘米？";
      explain = ["求长多少，用减法",
        a + "-" + b + "=" + ans, "红丝带比蓝丝带长" + ans + "厘米"];
    }else if(type === "ageIn"){
      a = ri(5, 9); b = ri(1, Math.max(1, Math.min(10, R - a))); ans = a + b;
      pic = "🎂";
      text = name + "今年" + a + "岁，再过" + b + "年，"
        + name + "多少岁？";
      explain = ["再过几年，岁数就加几",
        a + "+" + b + "=" + ans, "再过" + b + "年，" + name + ans + "岁"];
    }else if(type === "plantGrow"){
      a = ri(2, R - 1); b = ri(1, R - a); ans = a + b; pic = "🌱";
      text = "小苗原来高" + a + "厘米，又长高了" + b
        + "厘米，现在小苗高多少厘米？";
      explain = ["长高以后变高了，用加法",
        a + "+" + b + "=" + ans, "现在小苗高" + ans + "厘米"];
    }else if(type === "timeLeft"){
      a = ri(5, R); b = ri(1, a - 1); ans = a - b; pic = "⏰";
      text = name + "写作业要用" + a + "分钟，已经写了" + b
        + "分钟，还要写多少分钟？";
      explain = ["还要写的 = 一共要用的 - 已经写的",
        a + "-" + b + "=" + ans, "还要写" + ans + "分钟"];
    }else if(type === "groupsOf" || type === "rows"
        || type === "saveWeeks"){
      a = ri(2, 6); b = ri(2, Math.max(2, Math.floor(R / a)));
      ans = a * b;
      if(type === "groupsOf"){
        pic = "🍬";
        text = "有" + a + "袋糖，每袋" + b + "颗，一共有多少颗糖？";
        explain = [a + "袋，每袋" + b + "颗，就是" + a + "个" + b,
          b + "×" + a + "=" + ans, "一共有" + ans + "颗糖"];
      }else if(type === "rows"){
        pic = "🪑";
        text = "教室里有" + a + "排椅子，每排" + b
          + "把，一共有多少把椅子？";
        explain = [a + "排，每排" + b + "把，就是" + a + "个" + b,
          b + "×" + a + "=" + ans, "一共有" + ans + "把椅子"];
      }else{
        pic = "🐷";
        text = name + "每周攒" + b + "元，攒" + a
          + "周，一共能攒多少元？";
        explain = [a + "周，每周" + b + "元，就是" + a + "个" + b,
          b + "×" + a + "=" + ans, "一共能攒" + ans + "元"];
      }
    }else if(type === "eachExtra" || type === "eachExtraAdd"){
      a = ri(2, 5); b = ri(2, Math.max(2, Math.floor((R - 2) / a)));
      var extra = ri(1, Math.max(1, R - a * b));
      ans = a * b + extra; pic = "🍎";
      text = "有" + a + "盘苹果，每盘" + b + "个，盘子外面还有"
        + extra + "个，一共有多少个苹果？";
      explain = grade >= 2
        ? ["先算盘子里的：" + b + "×" + a + "=" + (a * b),
           "再加上外面的：" + (a * b) + "+" + extra + "=" + ans,
           "一共有" + ans + "个苹果"]
        : ["先算盘子里的：" + a + "个" + b + "相加是" + (a * b),
           "再加上外面的：" + (a * b) + "+" + extra + "=" + ans,
           "一共有" + ans + "个苹果"];
    }else if(type === "busTwo"){
      a = ri(5, R); b = ri(1, a - 2);
      var c2 = ri(1, Math.max(1, R - (a - b)));
      ans = a - b + c2; pic = "🚌";
      text = "公交车上原来有" + a + "人，到站下去了" + b
        + "人，又上来了" + c2 + "人，现在车上有多少人？";
      explain = ["先算下去后剩多少：" + a + "-" + b + "=" + (a - b),
        "再算上来以后：" + (a - b) + "+" + c2 + "=" + ans,
        "现在车上有" + ans + "人"];
    }else if(type === "buyChangeTwo"){
      var pay2 = R >= 50 ? 50 : 20;
      a = ri(2, Math.floor(pay2 / 2)); b = ri(1, pay2 - a - 1);
      ans = pay2 - a - b; pic = "💰";
      text = name + "买一本书花了" + a + "元，买一支笔花了" + b
        + "元，付了" + pay2 + "元，应找回多少元？";
      explain = ["先算一共花了多少：" + a + "+" + b + "=" + (a + b),
        "再算找回多少：" + pay2 + "-" + (a + b) + "=" + ans,
        "应找回" + ans + "元"];
    }else if(type === "readTwo"){
      a = ri(8, R); b = ri(1, a - 3);
      var c3 = ri(1, a - b - 1); ans = a - b - c3; pic = "📚";
      text = "一本书有" + a + "页，" + name + "上午看了" + b
        + "页，下午看了" + c3 + "页，还剩多少页没看？";
      explain = ["先算上午看完还剩：" + a + "-" + b + "=" + (a - b),
        "再算下午看完还剩：" + (a - b) + "-" + c3 + "=" + ans,
        "还剩" + ans + "页没看"];
    }else if(type === "shareLeft"){
      a = ri(2, 5);
      b = ri(2, Math.max(2, Math.floor((R - 2) / a)));
      var total = a * b + ri(1, Math.max(1, R - a * b));
      ans = total - a * b; pic = "🍓";
      text = "有" + total + "颗草莓，分给" + a + "个小朋友，"
        + "每人分" + b + "颗，还剩多少颗？";
      explain = ["先算分出去多少：" + b + "×" + a + "=" + (a * b),
        "再算还剩多少：" + total + "-" + (a * b) + "=" + ans,
        "还剩" + ans + "颗"];
    }else{ /* twoStep */
      a = ri(3, R); b = ri(1, a - 1);
      var c = ri(1, R - (a - b)); ans = a - b + c; pic = "📚";
      text = name + "有" + a + "本书，借给同学" + b + "本，又买了"
        + c + "本，现在有多少本书？";
      explain = ["先算借出后剩多少：" + a + "-" + b + "=" + (a - b),
        "再算买了以后：" + (a - b) + "+" + c + "=" + ans,
        "现在有" + ans + "本书"];
    }
    return mq({text:text, value:ans, pic:pic, explain:explain});
  };

  /* 跳着数数： 2个2个、5个5个、10个10个往后数 */
  genSkipCountQ = function genSkipCountQ(R, diff){
    var step = pickOne(diff === "easy" ? [2, 5] : [2, 3, 5, 10]);
    var start = step * ri(1, 4);
    var seq = [start, start + step, start + step * 2];
    var ans = start + step * 3;
    if(Math.random() < 0.4 && start > step){
      seq = [start + step * 3, start + step * 2, start + step];
      ans = start;
      return mq({text:seq.join("，") + "，□，接着往前数，□里填几？",
        big:true, value:ans, pic:"🐸",
        explain:["每次少" + step + "，倒着跳着数",
          seq[2] + "-" + step + "=" + ans, "□里填" + ans]});
    }
    return mq({text:seq.join("，") + "，□，接着数，□里填几？",
      big:true, value:ans, pic:"🐸",
      explain:["每次多" + step + "，跳着数",
        seq[2] + "+" + step + "=" + ans, "□里填" + ans]});
  };

  /* 单数和双数： 能两个两个配成对的是双数 */
  genOddEvenQ = function genOddEvenQ(R, diff){
    var hi = diff === "easy" ? 10 : diff === "hard" ? 50 : 30;
    var n = ri(2, hi);
    var type = pickOne(["which", "nextEven", "nextOdd", "pair"]);
    if(type === "which"){
      var even = n % 2 === 0;
      return mq({text:n + "是单数还是双数？", big:true,
        answer:even ? "双数" : "单数",
        choices:shuffle(["单数", "双数", "都不是", "看不出来"]),
        pic:"🧦",
        explain:["看个位：个位是0、2、4、6、8的是双数",
          n + "的个位是" + (n % 10),
          n + "是" + (even ? "双数" : "单数")],
        speak:n + "是单数还是双数？点一个答案，或者说出来！"});
    }
    if(type === "pair"){
      var pairs = ri(2, Math.floor(hi / 2));
      var total = pairs * 2;
      return mq({text:total + "只袜子，2只配成一双，一共能配成多少双？",
        value:pairs, pic:"🧦",
        explain:["2只一双，数一数有几个2",
          total + "里面有" + pairs + "个2",
          "一共能配成" + pairs + "双"]});
    }
    var wantEven = type === "nextEven";
    var ans = n + 1;
    if((ans % 2 === 0) !== wantEven) ans++;
    return mq({text:"比" + n + "大的最小"
        + (wantEven ? "双数" : "单数") + "是几？",
      big:true, value:ans, pic:"🔢",
      explain:["单数双数轮流排队：" + n + "后面是" + (n + 1),
        "比" + n + "大的最小" + (wantEven ? "双数" : "单数")
          + "是" + ans]});
  };

  /* 估一估： 大约是多少，选最接近的 */
  genEstimateQ = function genEstimateQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["nearTen", "moreLess"]
      : ["nearTen", "nearTen", "moreLess", "life"]);
    if(type === "nearTen"){
      var n = ri(11, diff === "hard" ? 98 : 58);
      /* ones digit 5 is equally near both tens (15 is as close
         to 10 as to 20): never ask it as "选最接近的" */
      if(n % 10 === 5) n++;
      var ten = Math.round(n / 10) * 10;
      var others = [ten + 10, Math.max(0, ten - 10), ten + 20]
        .filter(function(v){ return v !== ten; });
      return mq({text:n + "大约是几十？选最接近的。",
        big:true, answer:String(ten),
        choices:shuffle([String(ten)].concat(
          others.map(String)).slice(0, 4)),
        pic:"👀",
        explain:["看个位：" + n + "的个位是" + (n % 10),
          (n % 10) >= 5 ? "个位满5，往大里估" : "个位不满5，往小里估",
          n + "大约是" + ten],
        speak:n + "大约是几十？点一个答案，或者说出来！"});
    }
    if(type === "moreLess"){
      var a = ri(6, R + 10), b = a + ri(3, 9);
      var askMore = Math.random() < 0.5;
      return mq({text:"一堆糖有" + a + "颗，另一堆有" + b
          + "颗，哪一堆" + (askMore ? "更多" : "更少") + "？",
        answer:askMore ? b + "颗那堆" : a + "颗那堆",
        choices:shuffle([a + "颗那堆", b + "颗那堆",
          "一样多", "看不出来"]),
        pic:"🍬",
        explain:[b + "比" + a + "大",
          (askMore ? b : a) + "颗那堆" + (askMore ? "更多" : "更少")],
        speak:"哪一堆" + (askMore ? "更多" : "更少")
          + "？点一个答案，或者说出来！"});
    }
    var life = pickOne([
      ["一扇门大约有多高？", "2米", ["2厘米", "20米", "2毫米"], "🚪"],
      ["一支铅笔大约有多长？", "18厘米",
        ["18米", "1厘米", "180厘米"], "✏️"],
      ["一个鸡蛋大约有多重？", "50克",
        ["50千克", "5克", "500千克"], "🥚"],
      ["一节课大约有多长？", "40分钟",
        ["40秒", "40小时", "4分钟"], "⏰"],
      ["一瓶矿泉水大约有多少？", "500毫升",
        ["500升", "5毫升", "50升"], "💧"]]);
    return mq({text:life[0], answer:life[1],
      choices:shuffle([life[1]].concat(life[2])),
      pic:life[3],
      explain:["想一想生活里见过的大小", life[0] + life[1]],
      speak:life[0] + "点一个答案，或者说出来！"});
  };

  shapeSVG = function shapeSVG(shape){
    return '<svg class="q-shape" viewBox="0 0 120 116" role="img" '
      + 'aria-label="一个图形">' + shape.svg + "</svg>";
  };

  rectSVG = function rectSVG(a, b, unit){
    return '<svg class="q-shape wide" viewBox="0 0 220 150" role="img" '
      + 'aria-label="长方形，长' + a + unit + "，宽" + b + unit + '">'
      + '<rect x="45" y="35" width="130" height="85"/>'
      + '<text x="110" y="24" text-anchor="middle">' + a + unit + "</text>"
      + '<text x="32" y="84" text-anchor="middle">' + b + unit
      + "</text></svg>";
  };

  genShapeQ = function genShapeQ(R, diff){
    var pool = diff === "easy" ? SHAPES.slice(0, 4) : SHAPES;
    var shape = pickOne(pool);
    var type = pickOne(diff === "easy"
      ? ["recognize", "recognize", "count"]
      : ["recognize", "sides", "angles", "property", "count"]);
    if(type === "recognize"){
      /* a square IS a rectangle/parallelogram/trapezoid and a
         rectangle IS a parallelogram: those names can never be
         distractors for those pictures (two correct answers) */
      var overlap = {"正方形":["长方形", "平行四边形", "梯形"],
        "长方形":["平行四边形", "梯形"], "平行四边形":["梯形"]};
      var banned = overlap[shape.name] || [];
      var others = shuffle(pool.filter(function(s){
        return s.name !== shape.name && banned.indexOf(s.name) < 0;
      })).slice(0, 3).map(function(s){ return s.name; });
      return mq({
        text:"这是什么图形？", pic:shapeSVG(shape), answer:shape.name,
        choices:shuffle([shape.name].concat(others)),
        speak:"这是什么图形？点一个答案，或者说出它的名字！",
        explain:["数一数它的边：" + (shape.sides
            ? "有" + shape.sides + "条边" : "没有直直的边，是圆圆的"),
          "这个图形叫" + shape.name]});
    }
    if(type === "sides" || type === "angles"){
      var ans = type === "sides" ? shape.sides : shape.angles;
      var qText = type === "sides"
        ? shape.name + "有几条直边？" : shape.name + "有几个角？";
      return mq({
        text:qText,
        pic:shapeSVG(shape), value:ans,
        explain:[type === "sides" && !ans
            ? "圆形是弯弯的边，没有直边"
            : "看着图形，一个一个数",
          qText.replace("？", "") + "：" + ans]});
    }
    if(type === "property"){
      var props = [
        {q:"哪种图形的四条边都一样长，四个角都是直角？", a:"正方形",
         no:["平行四边形"], why:"正方形的四条边都一样长，四个角都是直角"},
        {q:"哪种图形没有角？", a:"圆形", why:"圆形圆圆的，没有角"},
        {q:"哪种图形有三条边？", a:"三角形", why:"三角形有三条边"},
        {q:"哪种图形对边平行，像一个斜斜的长方形？", a:"平行四边形",
         no:["长方形", "梯形", "正方形"],
         why:"平行四边形对边平行，像斜斜的长方形"}];
      var p = pickOne(props);
      var others2 = shuffle(SHAPES.filter(function(s){
        return s.name !== p.a && (p.no || []).indexOf(s.name) < 0;
      })).slice(0, 3).map(function(s){ return s.name; });
      return mq({
        text:p.q, answer:p.a,
        choices:shuffle([p.a].concat(others2)),
        speak:p.q + "点一个答案，或者说出它的名字！",
        explain:[p.why]});
    }
    /* count the shapes in a row */
    var n = ri(2, Math.min(R, 9));
    var ico = pickOne(["🔺", "🟦", "🔴", "⭐", "🟩"]);
    var names = {"🔺":"三角形", "🟦":"正方形", "🔴":"圆形",
      "⭐":"五角星", "🟩":"正方形"};
    var row = "";
    for(var i = 0; i < n; i++) row += ico;
    return mq({
      text:"数一数，一共有几个" + names[ico] + "？", pic:row, value:n,
      explain:["用手指一个一个数", "一共有" + n + "个" + names[ico]]});
  };

  genPerimAreaQ = function genPerimAreaQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["perimSquare", "areaCount"]
      : diff === "default"
        ? ["perimRect", "perimSquare", "areaCount", "areaRect"]
        : ["perimRect", "areaRect", "perimMissing", "areaCount"]);
    var a, b, ans, text, explain, pic, spread;
    if(type === "perimSquare"){
      a = ri(1, Math.max(1, Math.floor(R / 4))); ans = a * 4;
      text = "正方形手帕的边长是" + a + "厘米，它的周长是多少厘米？";
      pic = shapeSVG(SHAPES[1]);
      explain = ["周长是围一圈的长度",
        "正方形有4条一样长的边",
        a + "+" + a + "+" + a + "+" + a + "=" + ans,
        "周长是" + ans + "厘米"];
    }else if(type === "perimRect"){
      a = ri(3, Math.floor(R / 2) - 1);
      b = ri(2, Math.floor(R / 2) - a + 1);
      if(b < 2) b = 2;
      ans = (a + b) * 2;
      text = "长方形花坛长" + a + "米，宽" + b
        + "米，围一圈篱笆要多少米？";
      pic = rectSVG(a, b, "米");
      spread = [a * b - ans];
      explain = ["篱笆的长度就是花坛的周长",
        "长方形周长 =（长+宽）×2",
        "(" + a + "+" + b + ")×2=" + ans,
        "要" + ans + "米篱笆"];
    }else if(type === "perimMissing"){
      a = ri(4, 15); b = ri(2, 10); ans = b;
      var perim = (a + b) * 2;
      text = "长方形的周长是" + perim + "厘米，长是" + a
        + "厘米，宽是多少厘米？";
      pic = rectSVG(a, "?", "厘米");
      explain = ["长+宽 = 周长÷2 = " + perim + "÷2=" + (a + b),
        "宽 = " + (a + b) + "-" + a + "=" + b,
        "宽是" + b + "厘米"];
    }else if(type === "areaRect"){
      a = ri(3, 9); b = ri(2, Math.floor(R / a));
      if(b < 2) b = 2;
      ans = a * b;
      text = "长方形菜地长" + a + "米，宽" + b
        + "米，它的面积是多少平方米？";
      pic = rectSVG(a, b, "米");
      spread = [(a + b) * 2 - ans];
      explain = ["长方形面积 = 长×宽",
        a + "×" + b + "=" + ans, "面积是" + ans + "平方米"];
    }else{ /* areaCount: count unit squares */
      a = ri(2, 5); b = ri(2, Math.floor(R / a));
      if(b < 2) b = 2;
      ans = a * b;
      var grid = "";
      for(var r = 0; r < b; r++){
        for(var cix = 0; cix < a; cix++) grid += "🟦";
        grid += "<br>";
      }
      text = "数一数，这个图形占了几个小方格？";
      pic = '<span class="q-grid">' + grid + "</span>";
      explain = ["一行有" + a + "个小方格，有" + b + "行",
        a + "×" + b + "=" + ans, "一共占" + ans + "个小方格"];
    }
    return mq({text:text, value:ans, pic:pic, explain:explain,
      spread:spread});
  };


  /* units: length, weight, time — recognition first, then
     simple conversions at the matching range */
  genUnitQ = function genUnitQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["recognize", "compare", "clock"]
      : diff === "default"
        ? ["recognize", "convert", "clock", "compare"]
        : ["convert", "convert", "compound", "clockDur"]);
    var a, b, ans, text, explain, pic, choices;
    if(type === "recognize"){
      var facts = [
        {q:"量一支铅笔的长度，用哪个单位合适？", a:"厘米",
         opts:["厘米", "米", "千克", "小时"],
         why:"铅笔短短的，用厘米量"},
        {q:"量教室的长度，用哪个单位合适？", a:"米",
         opts:["米", "厘米", "克", "分钟"], why:"教室很长，用米量"},
        {q:"称一个小朋友的体重，用哪个单位合适？", a:"千克",
         opts:["千克", "克", "米", "秒"], why:"小朋友的体重用千克"},
        {q:"称一枚硬币的重量，用哪个单位合适？", a:"克",
         opts:["克", "千克", "厘米", "小时"], why:"硬币很轻，用克"},
        {q:"1米等于多少厘米？", a:"100", num:100,
         why:"1米=100厘米"},
        {q:"1小时等于多少分钟？", a:"60", num:60,
         why:"1小时=60分钟"},
        {q:"1千克等于多少克？", a:"1000", num:1000,
         why:"1千克=1000克"}];
      var f = pickOne(diff === "easy" ? facts.slice(0, 4) : facts);
      if(f.num !== undefined)
        return mq({text:f.q, value:f.num, explain:[f.why]});
      return mq({text:f.q, answer:f.a, choices:shuffle(f.opts),
        speak:f.q + "点一个答案，或者说出来！", explain:[f.why]});
    }
    if(type === "compare"){
      a = ri(3, R); b = ri(1, a - 1); ans = a - b; pic = "📏";
      text = "一根绳子长" + a + "厘米，另一根长" + b
        + "厘米，第一根比第二根长多少厘米？";
      explain = ["求长多少，用减法",
        a + "-" + b + "=" + ans, "长" + ans + "厘米"];
      return mq({text:text, value:ans, pic:pic, explain:explain});
    }
    if(type === "clock"){
      a = ri(1, 12); pic = "🕐";
      var clockIco = ["🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗",
        "🕘", "🕙", "🕚", "🕛"][a - 1];
      text = "钟面上时针指着" + a + "，分针指着12，现在是几时？";
      pic = clockIco;
      explain = ["分针指着12，时针指着几，就是几时",
        "现在是" + a + "时"];
      return mq({text:text, value:a, pic:pic, explain:explain});
    }
    if(type === "clockDur"){
      a = ri(1, 10); b = ri(1, 3); ans = a + b; pic = "🕐";
      text = name0() + "从" + a + "时开始看书，看了" + b
        + "小时，几时看完？";
      explain = ["开始的时刻加上看书的时间",
        a + "+" + b + "=" + ans, ans + "时看完"];
      return mq({text:text, value:ans, pic:pic, explain:explain});
    }
    if(type === "compound"){
      a = ri(1, 4); b = ri(5, 45); ans = a * 100 + b; pic = "📏";
      text = a + "米" + b + "厘米 = □厘米，方框里填多少？";
      explain = ["1米=100厘米，" + a + "米=" + (a * 100) + "厘米",
        (a * 100) + "+" + b + "=" + ans,
        a + "米" + b + "厘米=" + ans + "厘米"];
      return mq({text:text, value:ans, pic:pic, explain:explain});
    }
    /* convert */
    var conv = pickOne([
      {big:"分米", small:"厘米", f:10, kind:"长度"},
      {big:"米", small:"分米", f:10, kind:"长度"},
      {big:"时", small:"分", f:60, kind:"时间"},
      {big:"分", small:"秒", f:60, kind:"时间"},
      {big:"千克", small:"克", f:1000, kind:"重量"}]);
    if(diff === "default" && conv.f > 60)
      conv = {big:"分米", small:"厘米", f:10, kind:"长度"};
    a = ri(2, conv.f === 10 ? 5 : 3);
    if(Math.random() < 0.5){
      ans = a * conv.f;
      text = a + conv.big + " = □" + conv.small + "，方框里填多少？";
      var convRepeated = [];
      for(var ci = 0; ci < a; ci++) convRepeated.push(conv.f);
      explain = ["1" + conv.big + "=" + conv.f + conv.small,
        a + conv.big + "就是" + a + "个" + conv.f + conv.small + "相加",
        convRepeated.join("+") + "=" + ans];
    }else{
      ans = a;
      text = (a * conv.f) + conv.small + " = □" + conv.big
        + "，方框里填多少？";
      explain = [conv.f + conv.small + "=1" + conv.big,
        (a * conv.f) + conv.small + "里面有" + a + "个" + conv.f,
        "所以是" + a + conv.big];
    }
    return mq({text:text, value:ans, explain:explain});
  };

  name0 = function name0(){ return pickOne(MATH_NAMES); };


  /* ----- more math question types (same difficulty ranges) ----- */
  emojiRows = function emojiRows(ico, n, perRow){
    var rows = [], row = "", count = 0;
    for(var i = 0; i < n; i++){
      row += ico; count++;
      if(count >= perRow || i === n - 1){
        rows.push(row); row = ""; count = 0;
      }
    }
    return '<span class="q-grid">' + rows.join("<br>") + "</span>";
  };

  distinctNums = function distinctNums(count, min, max){
    var out = [], guard = 0;
    while(out.length < count && guard++ < 200){
      var v = ri(min, max);
      if(out.indexOf(v) < 0) out.push(v);
    }
    return out;
  };

  /* 认识数字与数位： counting, neighbours, tens and ones */
  genNumberSenseQ = function genNumberSenseQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["count", "neighbor", "countBack", "missingRow"]
      : diff === "default"
        ? ["place", "compose", "neighbor", "oddeven", "count"]
        : ["place", "compose", "oddeven", "digitPlace", "tensIn"]);
    var a, b, ans, text, explain, pic, hint;
    if(type === "count"){
      var item = pickOne([
        {ico:"🍎", name:"苹果"}, {ico:"⭐", name:"星星"},
        {ico:"🐶", name:"小狗"}, {ico:"🌸", name:"花"},
        {ico:"🍓", name:"草莓"}]);
      a = ri(3, Math.min(R, 20)); ans = a;
      text = "数一数，一共有几个" + item.name + "？";
      pic = emojiRows(item.ico, a, 5);
      hint = "用手指一个一个数，数一个做个记号";
      explain = ["一个一个数：" + a + "个",
        "一共有" + a + "个" + item.name];
      return mq({text:text, value:ans, pic:pic, explain:explain,
        hint:hint});
    }
    if(type === "neighbor" || type === "countBack"
        || type === "missingRow"){
      a = ri(2, R - 1);
      if(type === "neighbor"){
        var bigger = Math.random() < 0.5;
        ans = bigger ? a + 1 : a - 1;
        text = bigger
          ? "比" + a + "大1的数是几？"
          : "比" + a + "小1的数是几？";
        hint = bigger ? "从" + a + "往后数一个"
                      : "从" + a + "往前数一个";
        explain = [bigger
          ? a + "往后数一个是" + ans
          : a + "往前数一个是" + ans];
      }else if(type === "countBack"){
        a = ri(5, R); b = ri(2, 4); ans = a - b + 1;
        text = "从" + a + "开始往前数，" + a + "是第1个数，第"
          + b + "个数是几？";
        var seq = [];
        for(var i = 0; i < b; i++) seq.push(a - i);
        hint = "一个一个往前数：" + a + "、" + (a - 1) + "……";
        explain = ["往前数：" + seq.join("、"),
          "第" + b + "个数是" + ans];
      }else{
        a = ri(2, R - 2); ans = a + 1;
        text = (a - 1) + "、" + a + "、□、" + (a + 2)
          + "，方框里填几？";
        hint = "数字一个比一个大1";
        explain = ["数一数：" + (a - 1) + "、" + a + "、" + ans
          + "、" + (a + 2), "方框里填" + ans];
      }
      return mq({text:text, value:ans, explain:explain, hint:hint});
    }
    if(type === "oddeven"){
      var wantOdd = Math.random() < 0.5;
      /* exactly ONE choice may fit: 1 of the asked parity +
         3 of the other. Picking 4 random numbers used to
         allow two 单数 (e.g. 11 and 7) with only one marked
         correct — an ambiguous question. */
      var pool = [], other = [], pn;
      for(pn = 2; pn <= R; pn++)
        (pn % 2 === 1) === wantOdd ? pool.push(pn) : other.push(pn);
      if(!pool.length || other.length < 3)
        return genNumberSenseQ(R, diff);
      ans = pickOne(pool);
      var nums = [ans];
      while(nums.length < 4){
        var cand = pickOne(other);
        if(nums.indexOf(cand) < 0) nums.push(cand);
      }
      text = "下面哪个是" + (wantOdd ? "单数" : "双数") + "？";
      hint = wantOdd ? "单数是1、3、5、7、9结尾的数"
                     : "双数是0、2、4、6、8结尾的数";
      explain = [ans + "是" + (wantOdd ? "单数" : "双数"),
        "个位是" + (ans % 10) + "的数是"
        + (wantOdd ? "单数" : "双数")];
      return mq({text:text, value:ans,
        choices:shuffle(nums.map(String)), explain:explain,
        hint:hint,
        isCorrect:function(c){
          return (parseInt(c, 10) % 2 === 1) === wantOdd;
        }});
    }
    if(type === "compose"){
      var t = ri(1, Math.floor((R - 1) / 10));
      var o = ri(0, Math.min(9, R - t * 10));
      ans = t * 10 + o;
      text = o === 0
        ? t + "个十合起来是几？"
        : t + "个十和" + o + "个一合起来是几？";
      hint = t + "个十就是" + (t * 10) + "，再加上" + o + "个一";
      explain = [t + "个十是" + (t * 10),
        o === 0 ? "合起来是" + ans
          : (t * 10) + "+" + o + "=" + ans + "，合起来是" + ans];
      return mq({text:text, value:ans, explain:explain, hint:hint});
    }
    if(type === "tensIn"){
      a = pickOne([20, 30, 40, 50].filter(function(n){
        return n <= R;
      }));
      ans = a / 10;
      text = a + "的十位上的数字是几？";
      hint = "右边的数位是个位，左边的数位是十位";
      explain = [a + "的十位上写的是" + ans,
        a + "的十位上的数字是" + ans];
      return mq({text:text, value:ans, choices:digitChoices(ans),
        explain:explain, hint:hint,
        isCorrect:function(c){ return parseInt(c, 10) === ans; }});
    }
    if(type === "digitPlace"){
      a = ri(21, R);
      var tens = Math.floor(a / 10), ones = a % 10;
      /* tens === ones (33, 44…): "“3”在什么位上" would have
         two right answers, so always ask the digit instead */
      if(Math.random() < 0.5 || tens === ones){
        var askTens = Math.random() < 0.5;
        ans = askTens ? tens : ones;
        text = a + "的" + (askTens ? "十位" : "个位")
          + "上的数字是几？";
        hint = "右边的数位是个位，左边的数位是十位";
        explain = [a + "的十位上的数字是" + tens
            + "，个位上的数字是" + ones,
          a + "的" + (askTens ? "十位" : "个位")
            + "上的数字是" + ans];
        return mq({text:text, value:ans,
          choices:digitChoices(ans), explain:explain, hint:hint,
          isCorrect:function(c){
            return parseInt(c, 10) === ans; }});
      }
      text = a + "中的“" + tens + "”在什么位上？";
      hint = "右边的数位是个位，左边的数位是十位";
      explain = [a + "的十位上的数字是" + tens
          + "，个位上的数字是" + ones,
        "“" + tens + "”在十位上"];
      return mq({text:text, answer:"十位",
        choices:shuffle(["十位", "个位", "百位", "千位"]),
        explain:explain, hint:hint,
        isCorrect:function(c){ return c === "十位"; }});
    }
    /* place: the digit in the tens / ones place. Asking
       "里面有几个一" is ambiguous (15 is 1个十和5个一, but
       also 15个一 in all), so ask for the digit in the
       place — exactly one right answer */
    a = ri(11, R);
    var askOnes = diff === "default" || Math.random() < 0.5;
    ans = askOnes ? a % 10 : Math.floor(a / 10);
    text = a + "的" + (askOnes ? "个位" : "十位")
      + "上的数字是几？";
    hint = "右边的数位是个位，左边的数位是十位";
    explain = [a + "的十位上的数字是" + Math.floor(a / 10)
        + "，个位上的数字是" + (a % 10),
      a + "的" + (askOnes ? "个位" : "十位")
        + "上的数字是" + ans];
    return mq({text:text, value:ans, choices:digitChoices(ans),
      explain:explain, hint:hint,
      isCorrect:function(c){ return parseInt(c, 10) === ans; }});
  };

  /* 比大小： biggest / smallest, > < =, ordering */
  symbolItem = function symbolItem(leftText, leftVal, rightText, rightVal, explain){
    var sym = leftVal > rightVal ? ">" : leftVal < rightVal ? "<" : "=";
    return mq({
      text:leftText + " □ " + rightText
        + "，方框里填 >、< 还是 =？",
      big:true, answer:sym, choices:[">", "<", "="],
      voiceAliases:{">":["大于"], "<":["小于"], "=":["等于"]},
      speak:leftText + "和" + rightText
        + "比大小，方框里填大于、小于还是等于？",
      explain:explain.concat([
        leftText + " " + sym + " " + rightText]),
      hint:"先看看哪个数大：大口对大数，尖尖对小数"});
  };

  genCompareQ = function genCompareQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["biggest", "symbol", "order"]
      : diff === "default"
        ? ["biggest", "symbol", "order", "exprSymbol"]
        : ["biggest", "symbol", "exprSymbol", "exprBiggest", "order"]);
    if(type === "biggest"){
      var nums = distinctNums(4, 1, R);
      var wantMax = Math.random() < 0.5;
      var ans = wantMax ? Math.max.apply(null, nums)
                        : Math.min.apply(null, nums);
      return mq({
        text:"下面哪个数最" + (wantMax ? "大" : "小") + "？",
        value:ans, choices:shuffle(nums.map(String)),
        isCorrect:function(c){
          var n = parseFloat(c);
          return wantMax ? n >= ans : n <= ans;
        },
        hint:"先比十位，十位一样再比个位",
        explain:["把四个数排一排：" + nums.slice()
            .sort(function(x, y){ return x - y; }).join("、"),
          "最" + (wantMax ? "大" : "小") + "的是" + ans]});
    }
    if(type === "order"){
      var three = distinctNums(3, 1, R);
      var sorted = three.slice().sort(function(x, y){ return x - y; });
      var up = Math.random() < 0.5;
      return mq({
        text:"把" + three.join("、") + "从"
          + (up ? "小到大" : "大到小") + "排，中间的数是几？",
        value:sorted[1],
        hint:"先找出最大的和最小的，剩下的就是中间的",
        explain:["从小到大排：" + sorted.join("、"),
          "中间的数是" + sorted[1]]});
    }
    if(type === "exprSymbol"){
      var a = ri(2, R - 1), b = ri(1, R - a);
      var sum = a + b;
      var c = Math.random() < 0.25 ? sum
        : Math.max(1, Math.min(R, sum + pickOne([-3, -2, -1, 1, 2, 3])));
      return symbolItem(a + " + " + b, sum, String(c), c,
        ["先算左边：" + a + "+" + b + "=" + sum,
         "再比" + sum + "和" + c + "谁大"]);
    }
    if(type === "exprBiggest"){
      var exprs = [], seen = {}, guard = 0;
      while(exprs.length < 4 && guard++ < 200){
        var x = ri(3, R), y = ri(1, x - 1);
        var e = Math.random() < 0.5
          ? {t:x + " + " + y, v:x + y}
          : {t:x + " - " + y, v:x - y};
        if(e.v <= R && !seen[e.v]){ seen[e.v] = 1; exprs.push(e); }
      }
      var best = exprs.reduce(function(m, e){
        return e.v > m.v ? e : m;
      }, exprs[0]);
      var aliases = {};
      exprs.forEach(function(e){ aliases[e.t] = [speakify(e.t)]; });
      return mq({
        text:"哪个算式的结果最大？", answer:best.t,
        choices:shuffle(exprs.map(function(e){ return e.t; })),
        voiceAliases:aliases,
        hint:"先把每个算式算出来，再比大小",
        explain:exprs.map(function(e){
            return e.t + "=" + e.v;
          }).concat(["结果最大的是" + best.t])});
    }
    var p = ri(1, R), q = Math.random() < 0.2 ? p : ri(1, R);
    return symbolItem(String(p), p, String(q), q,
      ["比一比" + p + "和" + q + "谁大"]);
  };

  /* 找规律： number sequences and picture patterns */
  genPatternQ = function genPatternQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["seq", "emoji"]
      : diff === "default"
        ? ["seq", "emoji", "shape"]
        : ["seq", "seqGrow", "emoji", "shape"]);
    if(type === "seq"){
      var step = pickOne(diff === "easy" ? [1, 2]
        : diff === "default" ? [2, 3, 5] : [3, 4, 5, 10]);
      var down = Math.random() < 0.35;
      var start, terms = [], i;
      if(down){
        start = ri(step * 4 + 1, R + step * 2);
        for(i = 0; i < 5; i++) terms.push(start - step * i);
      }else{
        start = ri(1, Math.max(1, R - step * 2));
        for(i = 0; i < 5; i++) terms.push(start + step * i);
      }
      var ans = terms[4];
      return mq({
        text:terms.slice(0, 4).join("、") + "、□，方框里填几？",
        big:true, value:ans,
        hint:"看看相邻两个数相差几",
        explain:["每个数比前一个" + (down ? "小" : "大") + step,
          terms.join("、"), "方框里填" + ans]});
    }
    if(type === "seqGrow"){
      var s = ri(1, 12);
      var t = [s, s + 1, s + 3, s + 6, s + 10];
      return mq({
        text:t.slice(0, 4).join("、") + "、□，方框里填几？",
        big:true, value:t[4],
        hint:"相差的数在变大：先差1，再差2，再差3……",
        explain:["相邻两个数分别差1、2、3，下一个差4",
          t[3] + "+4=" + t[4], "方框里填" + t[4]]});
    }
    var pool = type === "emoji"
      ? [{ico:"🔴", name:"红圆"}, {ico:"🔵", name:"蓝圆"},
         {ico:"🟢", name:"绿圆"}, {ico:"🟡", name:"黄圆"}]
      : [{ico:"🔺", name:"三角形"}, {ico:"🟦", name:"正方形"},
         {ico:"🔴", name:"圆形"}, {ico:"⭐", name:"五角星"}];
    var pair = shuffle(pool).slice(0, 2);
    var pat = pickOne([[0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 0, 0]]);
    var shown = [];
    for(var k = 0; k < 6; k++) shown.push(pair[pat[k % pat.length]]);
    var next = pair[pat[6 % pat.length]];
    var aliases = {};
    pool.forEach(function(x){ aliases[x.ico] = [x.name]; });
    return mq({
      text:"按规律排下去，下一个是什么？",
      pic:shown.map(function(x){ return x.ico; }).join("") + "❓",
      answer:next.ico,
      choices:shuffle(pool.map(function(x){ return x.ico; })),
      voiceAliases:aliases,
      speak:"按规律排下去，下一个是什么？点一个，或者说出来！",
      hint:"看看哪几个是一组，一组一组地重复",
      explain:["规律是" + pat.map(function(i){
          return pair[i].name;
        }).join("、") + "，一组一组重复",
        "下一个是" + next.name]});
  };

  /* 凑十法 / 破十法专项 */
  genMakeTenQ = function genMakeTenQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["partner", "split"]
      : diff === "default"
        ? ["carry", "carryStep", "break", "breakStep"]
        : ["carry2", "carryStep2", "break2", "breakStep2", "partner"]);
    var a, b, ans;
    if(type === "partner"){
      a = ri(2, 9); ans = 10 - a;
      return mq({text:a + "和几凑成10？", big:true, value:ans,
        hint:"想一想10可以分成" + a + "和几",
        explain:[a + "+" + ans + "=10",
          a + "和" + ans + "凑成10"]});
    }
    if(type === "split"){
      a = ri(4, 9); b = ri(1, a - 1); ans = a - b;
      return mq({text:"把" + a + "分成" + b + "和几？",
        big:true, value:ans,
        hint:"想一想" + b + "加几等于" + a,
        explain:[b + "+" + ans + "=" + a,
          a + "可以分成" + b + "和" + ans]});
    }
    if(type === "carry" || type === "carryStep"){
      a = ri(6, 9); b = ri(11 - a, 9);
      var need = 10 - a;
      if(type === "carryStep")
        return mq({
          text:"算" + a + "+" + b + "，用凑十法先把" + b
            + "分成" + need + "和□，方框里填几？",
          value:b - need,
          hint:a + "还差" + need + "就凑成10",
          explain:[a + "+" + need + "=10，先凑成10",
            b + "分成" + need + "和" + (b - need),
            "方框里填" + (b - need)]});
      ans = a + b;
      return mq({text:a + " + " + b + " = ?", big:true, value:ans,
        hint:"用凑十法：先把" + a + "凑成10",
        explain:["用凑十法：把" + b + "分成" + need + "和"
            + (b - need),
          a + "+" + need + "=10",
          "10+" + (b - need) + "=" + ans,
          a + "+" + b + "=" + ans]});
    }
    if(type === "break" || type === "breakStep"){
      a = ri(11, 18); b = ri(a - 9, 9);
      if(type === "breakStep")
        return mq({
          text:"算" + a + "-" + b + "，用破十法先算10-" + b
            + "=□，方框里填几？",
          value:10 - b,
          hint:"把" + a + "分成10和" + (a - 10) + "，先用10减",
          explain:["把" + a + "分成10和" + (a - 10),
            "10-" + b + "=" + (10 - b),
            "方框里填" + (10 - b)]});
      ans = a - b;
      return mq({text:a + " - " + b + " = ?", big:true, value:ans,
        hint:"用破十法：先把" + a + "分成10和" + (a - 10),
        explain:["用破十法：把" + a + "分成10和" + (a - 10),
          "10-" + b + "=" + (10 - b),
          (10 - b) + "+" + (a - 10) + "=" + ans,
          a + "-" + b + "=" + ans]});
    }
    if(type === "carry2" || type === "carryStep2"){
      a = ri(15, 41);
      if(a % 10 < 5) a += 5 - (a % 10);
      var need2 = 10 - (a % 10);
      b = ri(need2 + 1, 9);
      if(type === "carryStep2")
        return mq({
          text:"算" + a + "+" + b + "，先把" + b + "分成□和"
            + (b - need2) + "，方框里填几？",
          value:need2,
          hint:a + "还差几就到" + (a + need2) + "（整十数）？",
          explain:[a + "+" + need2 + "=" + (a + need2)
              + "，先凑成整十数",
            b + "分成" + need2 + "和" + (b - need2),
            "方框里填" + need2]});
      ans = a + b;
      return mq({text:a + " + " + b + " = ?", big:true, value:ans,
        hint:"先把" + a + "凑成整十数" + (a + need2),
        explain:["把" + b + "分成" + need2 + "和" + (b - need2),
          a + "+" + need2 + "=" + (a + need2),
          (a + need2) + "+" + (b - need2) + "=" + ans,
          a + "+" + b + "=" + ans]});
    }
    /* break2 / breakStep2 */
    a = ri(21, R);
    b = ri((a % 10) + 1, 9);
    var ones = a % 10;
    if(type === "breakStep2")
      return mq({
        text:"算" + a + "-" + b + "，个位" + ones + "不够减" + b
          + "，先算" + (ones + 10) + "-" + b + "=□，方框里填几？",
        value:ones + 10 - b,
        hint:"向十位借1，个位变成" + (ones + 10),
        explain:["个位不够减，向十位借1",
          (ones + 10) + "-" + b + "=" + (ones + 10 - b),
          "方框里填" + (ones + 10 - b)]});
    ans = a - b;
    return mq({text:a + " - " + b + " = ?", big:true, value:ans,
      hint:"个位不够减，向十位借1再减",
      explain:explainSub(a, b)});
  };


  /* 连加连减： three numbers, left to right */
  genChainQ = function genChainQ(R, diff){
    var type = pickOne(["addAdd", "subSub", "addSub", "subAdd"]);
    var a, b, c, ans, text, first;
    if(type === "addAdd"){
      a = ri(1, R - 2); b = ri(1, R - a - 1); c = ri(1, R - a - b);
      first = a + b; ans = first + c;
      text = a + " + " + b + " + " + c + " = ?";
    }else if(type === "subSub"){
      a = ri(5, R); b = ri(1, a - 2); c = ri(1, a - b - 1);
      first = a - b; ans = first - c;
      text = a + " - " + b + " - " + c + " = ?";
    }else if(type === "addSub"){
      a = ri(2, R - 1); b = ri(1, R - a); c = ri(1, a + b - 1);
      first = a + b; ans = first - c;
      text = a + " + " + b + " - " + c + " = ?";
    }else{
      a = ri(3, R); b = ri(1, a - 1); c = ri(1, R - (a - b));
      first = a - b; ans = first + c;
      text = a + " - " + b + " + " + c + " = ?";
    }
    var ops = text.replace(" = ?", "").split(" ");
    return mq({text:text, big:true, value:ans,
      hint:"从左往右算，先算前两个数",
      explain:["从左往右算：先算" + ops[0] + ops[1] + ops[2]
          + "=" + first,
        "再算" + first + ops[3] + ops[4] + "=" + ans,
        text.replace("?", ans)]});
  };

  /* 加减填空： find the missing number */
  genMissingQ = function genMissingQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["addFirst", "addSecond", "subSecond"]
      : ["addFirst", "addSecond", "subSecond", "subFirst"]);
    var a, b, ans, text, explain, hint;
    if(type === "addFirst" || type === "addSecond"){
      ans = ri(1, R - 1); b = ri(1, R - ans);
      text = type === "addFirst"
        ? "□ + " + b + " = " + (ans + b)
        : b + " + □ = " + (ans + b);
      hint = "想一想：几加" + b + "等于" + (ans + b)
        + "？可以用减法想";
      explain = ["用减法想：" + (ans + b) + "-" + b + "=" + ans,
        "所以方框里填" + ans,
        "检查：" + ans + "+" + b + "=" + (ans + b)];
    }else if(type === "subSecond"){
      a = ri(3, R); ans = ri(1, a - 1);
      text = a + " - □ = " + (a - ans);
      hint = "想一想：" + a + "减几等于" + (a - ans) + "？";
      explain = ["用减法想：" + a + "-" + (a - ans) + "=" + ans,
        "所以方框里填" + ans,
        "检查：" + a + "-" + ans + "=" + (a - ans)];
    }else{
      b = ri(1, R - 2); ans = ri(b + 1, R);
      text = "□ - " + b + " = " + (ans - b);
      hint = "想一想：几减" + b + "等于" + (ans - b)
        + "？可以用加法想";
      explain = ["用加法想：" + (ans - b) + "+" + b + "=" + ans,
        "所以方框里填" + ans,
        "检查：" + ans + "-" + b + "=" + (ans - b)];
    }
    return mq({text:text, big:true, value:ans, explain:explain,
      hint:hint});
  };

  /* 钱币认识与找零 */
  genMoneyQ = function genMoneyQ(R, diff){
    var name = pickOne(MATH_NAMES);
    var type = pickOne(diff === "easy"
      ? ["recognize", "total", "change"]
      : diff === "default"
        ? ["recognize", "change", "total", "enough", "exchange"]
        : ["change", "total", "enough", "exchange", "unitConvert"]);
    var a, b, ans, text, explain, hint;
    if(type === "recognize"){
      var facts = [
        {q:"1元等于几角？", v:10, why:"1元=10角"},
        {q:"1角等于几分？", v:10, why:"1角=10分"},
        {q:"一张10元可以换几张1元？", v:10,
         why:"10张1元合起来是10元"},
        {q:"5角加5角等于几元？", v:1, why:"5角+5角=10角=1元"},
        {q:"一张5元可以换几张1元？", v:5,
         why:"5张1元合起来是5元"}];
      var f = pickOne(facts);
      return mq({text:f.q, value:f.v, pic:"💰",
        hint:"想一想元、角、分之间的关系",
        explain:[f.why]});
    }
    if(type === "total"){
      var items = pickOne([
        {n:"铅笔", ico:"✏️"}, {n:"橡皮", ico:"🧽"},
        {n:"苹果", ico:"🍎"}, {n:"面包", ico:"🍞"},
        {n:"贴纸", ico:"⭐"}, {n:"本子", ico:"📓"}]);
      var items2 = pickOne([
        {n:"尺子", ico:"📏"}, {n:"橘子", ico:"🍊"},
        {n:"牛奶", ico:"🥛"}, {n:"糖果", ico:"🍬"}]);
      a = ri(1, R - 1); b = ri(1, R - a); ans = a + b;
      text = name + "买一" + (items.n === "牛奶" ? "盒" : "个")
        + items.n + "花了" + a + "元，买一"
        + (items2.n === "牛奶" ? "盒" : "个") + items2.n + "花了"
        + b + "元，一共花了多少元？";
      hint = "把两样东西的价钱合起来，用加法";
      explain = ["一共花的钱 = " + a + "元 + " + b + "元",
        a + "+" + b + "=" + ans, "一共花了" + ans + "元"];
      return mq({text:text, value:ans, pic:items.ico + items2.ico,
        explain:explain, hint:hint});
    }
    if(type === "change"){
      var pay = diff === "easy" ? 10
        : diff === "default" ? pickOne([10, 20])
        : pickOne([20, 50]);
      b = ri(2, Math.min(pay - 1, R)); ans = pay - b;
      var thing = pickOne(["一本书", "一个玩具", "一盒彩笔",
        "一个文具盒", "一顶帽子"]);
      text = name + "买" + thing + "花了" + b + "元，付了" + pay
        + "元，应找回多少元？";
      hint = "找回的钱 = 付的钱 - 花的钱";
      explain = ["找回的钱 = 付的钱 - 花的钱",
        pay + "-" + b + "=" + ans, "应找回" + ans + "元"];
      return mq({text:text, value:ans, pic:"💰", explain:explain,
        hint:hint});
    }
    if(type === "enough"){
      a = ri(2, R); b = ri(2, R);
      if(a === b) b = b < R ? b + 1 : b - 1;
      var enough = a > b;
      text = name + "有" + a + "元，想买一个" + b
        + "元的玩具，钱够吗？";
      hint = "比一比" + a + "元和" + b + "元谁多";
      explain = [a + (enough ? ">" : "<") + b,
        enough ? "钱够，还剩" + (a - b) + "元"
               : "钱不够，还差" + (b - a) + "元"];
      return mq({text:text, answer:enough ? "够" : "不够",
        choices:shuffle(["够", "不够", "正好"]),
        pic:"🧸", explain:explain, hint:hint});
    }
    if(type === "exchange"){
      var kind = pickOne(diff === "hard"
        ? ["break50", "break20", "compose"]
        : ["break20", "compose"]);
      if(kind === "break50"){
        b = pickOne([10, 5]); ans = 50 / b;
        text = "一张50元可以换几张" + b + "元？";
        hint = "想一想：几张" + b + "元合起来是50元";
        explain = [ans + "张" + b + "元合起来是50元",
          "可以换" + ans + "张"];
      }else if(kind === "break20"){
        b = pickOne([10, 5, 1]); ans = 20 / b;
        text = "一张20元可以换几张" + b + "元？";
        hint = "想一想：几张" + b + "元合起来是20元";
        explain = [ans + "张" + b + "元合起来是20元",
          "可以换" + ans + "张"];
      }else{
        a = ri(1, 4); b = ri(1, 9); ans = a * 10 + b;
        if(ans > R) return genMoneyQ(R, diff);
        text = a + "张10元和" + b + "张1元，一共是多少元？";
        hint = a + "张10元就是" + (a * 10) + "元";
        explain = [a + "张10元是" + (a * 10) + "元",
          (a * 10) + "+" + b + "=" + ans,
          "一共" + ans + "元"];
      }
      return mq({text:text, value:ans, pic:"💵", explain:explain,
        hint:hint});
    }
    /* unitConvert */
    if(Math.random() < 0.5){
      a = ri(1, 4); b = ri(1, 9); ans = a * 10 + b;
      text = a + "元" + b + "角 = □角，方框里填多少？";
      hint = "1元=10角，" + a + "元就是" + (a * 10) + "角";
      explain = ["1元=10角，" + a + "元=" + (a * 10) + "角",
        (a * 10) + "+" + b + "=" + ans,
        a + "元" + b + "角=" + ans + "角"];
      return mq({text:text, value:ans, pic:"🪙", explain:explain,
        hint:hint});
    }
    a = ri(1, 4); b = ri(1, 9);
    var total = a * 10 + b;
    var right = a + "元" + b + "角";
    var wrongs = [(a + 1) + "元" + b + "角",
      a + "元" + ((b + 3) % 10) + "角",
      b + "元" + a + "角"].filter(function(x){ return x !== right; });
    return mq({text:total + "角 = 几元几角？", answer:right,
      choices:shuffle([right].concat(wrongs.slice(0, 3))),
      pic:"🪙",
      hint:"10角换1元，看看" + total + "角里有几个10角",
      explain:["10角=1元，" + total + "角里有" + a + "个10角，"
          + "还剩" + b + "角",
        total + "角=" + right]});
  };

  /* 钟表时间：整时、半时、分钟和时长 */
  var CLOCK_HOUR = ["🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗",
    "🕘", "🕙", "🕚", "🕛"];
  var CLOCK_HALF = ["🕜", "🕝", "🕞", "🕟", "🕠", "🕡", "🕢", "🕣",
    "🕤", "🕥", "🕦", "🕧"];
  genClockQ = function genClockQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["readHour", "afterHours"]
      : diff === "default"
        ? ["readHour", "half", "minutes", "afterHours"]
        : ["half", "minutes", "duration", "halfAfter"]);
    var h, d, ans;
    if(type === "readHour"){
      h = ri(1, 12);
      return mq({
        text:"钟面上分针指着12，时针指着" + h + "，现在是几时？",
        value:h, pic:CLOCK_HOUR[h - 1],
        hint:"分针指着12，时针指着几就是几时",
        explain:["分针指着12，是整时",
          "时针指着" + h + "，现在是" + h + "时"]});
    }
    if(type === "afterHours"){
      h = ri(1, 9); d = ri(1, 3); ans = h + d;
      return mq({
        text:"现在是" + h + "时，过" + d + "小时是几时？",
        value:ans, pic:CLOCK_HOUR[h - 1],
        hint:"从" + h + "时往后数" + d + "小时",
        explain:[h + "+" + d + "=" + ans, "过" + d + "小时是"
          + ans + "时"]});
    }
    if(type === "half"){
      h = ri(1, 11);
      var right = h + "时半";
      var aliases = {};
      aliases[right] = [zhNum(h) + "点半", h + "点半", right];
      return mq({
        text:"钟面上时针走过" + h + "，分针指着6，现在是几时半？",
        answer:right,
        choices:shuffle([right, h + "时", (h + 1) + "时",
          (h + 1) + "时半"]),
        voiceAliases:aliases, pic:CLOCK_HALF[h - 1],
        hint:"分针指着6，就是半时；时针走过几，就是几时半",
        explain:["分针指着6，是半时",
          "时针走过" + h + "，现在是" + right]});
    }
    if(type === "minutes"){
      var m = ri(1, 11); ans = m * 5;
      return mq({
        text:"分针从12走到" + m + "，走了几分钟？",
        value:ans, pic:"🕐",
        hint:"分针走一个大格是5分钟",
        explain:["分针走一个大格是5分钟",
          "走了" + m + "个大格，就是" + m + "个5相加",
          "走了" + ans + "分钟"]});
    }
    if(type === "duration"){
      h = ri(1, 9); d = ri(1, 3); ans = d;
      return mq({
        text:"从" + h + "时到" + (h + d) + "时，经过了几小时？",
        value:ans, pic:CLOCK_HOUR[h - 1],
        hint:"用结束的时刻减开始的时刻",
        explain:[(h + d) + "-" + h + "=" + d,
          "经过了" + d + "小时"]});
    }
    /* halfAfter */
    h = ri(1, 10);
    var right2 = (h + 1) + "时半";
    var aliases2 = {};
    aliases2[right2] = [zhNum(h + 1) + "点半", (h + 1) + "点半",
      right2];
    return mq({
      text:"现在是" + h + "时半，过1小时是几时半？",
      answer:right2,
      choices:shuffle([right2, h + "时半", (h + 1) + "时",
        (h + 2) + "时半"]),
      voiceAliases:aliases2, pic:CLOCK_HALF[h - 1],
      hint:"时针再走一圈的一格，就是下一个时半",
      explain:[h + "时半过1小时，时针走到" + (h + 1) + "和"
          + (h + 2) + "中间",
        "是" + right2]});
  };


  /* 位置与方向：上下左右前后 */
  var POS_ANIMALS = [
    {ico:"🐰", name:"小兔"}, {ico:"🐶", name:"小狗"},
    {ico:"🐱", name:"小猫"}, {ico:"🐷", name:"小猪"},
    {ico:"🐵", name:"小猴"}, {ico:"🐼", name:"熊猫"},
    {ico:"🦊", name:"狐狸"}, {ico:"🐸", name:"青蛙"}];
  genPositionQ = function genPositionQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["rowOrder", "leftRight", "queue"]
      : ["rowOrder", "leftRight", "grid", "queue", "neighbor"]);
    var row = shuffle(POS_ANIMALS).slice(0, 5);
    var pic = row.map(function(x){ return x.ico; }).join("");
    var aliases = {};
    POS_ANIMALS.forEach(function(x){ aliases[x.name] = [x.name]; });
    if(type === "rowOrder"){
      var k = ri(1, 5);
      var target = row[k - 1];
      var others = shuffle(row.filter(function(x){
        return x.name !== target.name;
      })).slice(0, 3);
      return mq({
        text:"从左数，第" + k + "个是什么动物？",
        pic:pic, answer:target.name,
        choices:shuffle([target.name].concat(
          others.map(function(x){ return x.name; }))),
        voiceAliases:aliases,
        hint:"从最左边开始，一个一个数",
        explain:["从左数：" + row.map(function(x){
            return x.name;
          }).join("、"),
          "第" + k + "个是" + target.name]});
    }
    if(type === "leftRight"){
      var i = ri(0, 4), j = ri(0, 4);
      if(i === j) j = (j + 1) % 5;
      var side = i < j ? "左边" : "右边";
      return mq({
        text:row[i].name + "在" + row[j].name + "的哪边？",
        pic:pic, answer:side,
        choices:shuffle(["左边", "右边", "上面", "下面"]),
        hint:"伸出小手：写字的手是右手，另一边是左",
        explain:["从左往右看，先看到"
            + row[Math.min(i, j)].name,
          row[i].name + "在" + row[j].name + "的" + side]});
    }
    if(type === "neighbor"){
      var pos = ri(1, 3);
      var askLeft = Math.random() < 0.5;
      var target2 = row[askLeft ? pos - 1 : pos + 1];
      var others2 = shuffle(row.filter(function(x){
        return x.name !== target2.name;
      })).slice(0, 3);
      return mq({
        text:row[pos].name + "的" + (askLeft ? "左边" : "右边")
          + "是谁？",
        pic:pic, answer:target2.name,
        choices:shuffle([target2.name].concat(
          others2.map(function(x){ return x.name; }))),
        voiceAliases:aliases,
        hint:"先找到" + row[pos].name + "，再看它的"
          + (askLeft ? "左边" : "右边"),
        explain:[row[pos].name + "的" + (askLeft ? "左边" : "右边")
          + "是" + target2.name]});
    }
    if(type === "queue"){
      var total = ri(4, 6);
      var at = ri(1, total);
      var line = "";
      for(var q = 1; q <= total; q++)
        line += q === at ? "🦉" : "🧒";
      var askFront = Math.random() < 0.5;
      var ans = askFront ? at - 1 : total - at;
      return mq({
        text:"小朋友从左往右排队，Sunny🦉的"
          + (askFront ? "前面" : "后面") + "有几个小朋友？",
        pic:line, value:ans,
        hint:"排队时，左边是前面，右边是后面",
        explain:["Sunny排在第" + at + "个",
          "它的" + (askFront ? "前面" : "后面") + "有" + ans
          + "个小朋友"]});
    }
    /* grid: up / down / left / right in a 3x3 scene */
    var scenes = [
      {grid:["☀️", "☁️", "🐦", "🌳", "🦉", "🌸", "🌼", "🏠", "🍄"],
       pairs:[[4, 7, "上面"], [4, 1, "下面"], [4, 3, "右边"],
              [4, 5, "左边"], [0, 3, "上面"], [8, 5, "下面"]]},
      {grid:["⭐", "🌙", "☁️", "🚀", "🪐", "🌍", "☄️", "🔭", "🛸"],
       pairs:[[3, 4, "左边"], [4, 5, "左边"], [1, 4, "上面"],
              [7, 4, "下面"], [0, 1, "左边"], [8, 5, "下面"]]}];
    var scene = pickOne(scenes);
    var pair = pickOne(scene.pairs);
    var names = {"☀️":"太阳", "☁️":"白云", "🐦":"小鸟", "🌳":"大树",
      "🦉":"Sunny", "🌸":"花", "🌼":"小花", "🏠":"房子", "🍄":"蘑菇",
      "⭐":"星星", "🌙":"月亮", "🚀":"火箭", "🪐":"星球", "🌍":"地球",
      "☄️":"流星", "🔭":"望远镜", "🛸":"飞碟"};
    var gridPic = '<span class="q-grid">'
      + [0, 1, 2].map(function(r){
          return scene.grid.slice(r * 3, r * 3 + 3).join("");
        }).join("<br>") + "</span>";
    return mq({
      text:names[scene.grid[pair[0]]] + "在"
        + names[scene.grid[pair[1]]] + "的哪边？",
      pic:gridPic, answer:pair[2],
      choices:shuffle(["上面", "下面", "左边", "右边"]),
      hint:"先找到两个东西，再看位置",
      explain:[names[scene.grid[pair[0]]] + "在"
        + names[scene.grid[pair[1]]] + "的" + pair[2]]});
  };

  /* 分类计数： count one kind among many, odd one out */
  var CLASSIFY_SETS = [
    {cat:"水果", items:[
      {ico:"🍎", name:"苹果"}, {ico:"🍌", name:"香蕉"},
      {ico:"🍇", name:"葡萄"}, {ico:"🍓", name:"草莓"},
      {ico:"🍊", name:"橘子"}]},
    {cat:"动物", items:[
      {ico:"🐶", name:"小狗"}, {ico:"🐱", name:"小猫"},
      {ico:"🐰", name:"小兔"}, {ico:"🐷", name:"小猪"},
      {ico:"🐵", name:"小猴"}]},
    {cat:"交通工具", items:[
      {ico:"🚗", name:"汽车"}, {ico:"🚌", name:"公交车"},
      {ico:"🚲", name:"自行车"}, {ico:"✈️", name:"飞机"},
      {ico:"🚢", name:"轮船"}]},
    {cat:"学习用品", items:[
      {ico:"✏️", name:"铅笔"}, {ico:"📖", name:"书"},
      {ico:"📏", name:"尺子"}, {ico:"🎒", name:"书包"},
      {ico:"✂️", name:"剪刀"}]}];
  genClassifyQ = function genClassifyQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["countType", "oddOne"]
      : ["countType", "compareCounts", "oddOne", "totalCount"]);
    var set = pickOne(CLASSIFY_SETS);
    if(type === "oddOne"){
      var other = pickOne(CLASSIFY_SETS.filter(function(s){
        return s.cat !== set.cat;
      }));
      var odd = pickOne(other.items);
      var three = shuffle(set.items).slice(0, 3);
      var choices = shuffle(three.concat([odd]));
      var aliases = {};
      choices.forEach(function(x){ aliases[x.ico] = [x.name]; });
      return mq({
        text:"哪个不是" + set.cat + "？",
        answer:odd.ico,
        choices:choices.map(function(x){ return x.ico; }),
        voiceAliases:aliases,
        speak:"哪个不是" + set.cat + "？点一个，或者说出来！",
        hint:"想一想每个东西是做什么用的",
        explain:[odd.name + "是" + other.cat + "，不是" + set.cat,
          "其他三个都是" + set.cat]});
    }
    var kinds = shuffle(set.items).slice(0, 3);
    var maxTotal = diff === "easy" ? 10 : diff === "default" ? 14 : 18;
    var counts = kinds.map(function(){ return ri(1, 6); });
    while(counts.reduce(function(s, n){ return s + n; }, 0) > maxTotal)
      counts[ri(0, 2)] = Math.max(1, counts[ri(0, 2)] - 1);
    var bag = [];
    kinds.forEach(function(kind, i){
      for(var k = 0; k < counts[i]; k++) bag.push(kind.ico);
    });
    bag = shuffle(bag);
    var rows = [];
    for(var r = 0; r < bag.length; r += 7)
      rows.push(bag.slice(r, r + 7).join(""));
    var pic = '<span class="q-grid">' + rows.join("<br>") + "</span>";
    var total = counts.reduce(function(s, n){ return s + n; }, 0);
    if(type === "countType"){
      var idx = ri(0, 2);
      return mq({
        text:"数一数，" + kinds[idx].name + "有几个？",
        pic:pic, value:counts[idx],
        hint:"只数" + kinds[idx].name + "，数一个做个记号",
        explain:["一个一个数" + kinds[idx].name,
          kinds[idx].name + "有" + counts[idx] + "个"]});
    }
    if(type === "totalCount"){
      return mq({
        text:"数一数，这里一共有几个" + set.cat + "？",
        pic:pic, value:total,
        hint:"可以先分别数每一种，再加起来",
        explain:[kinds.map(function(kind, i){
            return kind.name + counts[i] + "个";
          }).join("，"),
          counts.join("+") + "=" + total,
          "一共有" + total + "个"]});
    }
    /* compareCounts */
    var i1 = 0, i2 = 1;
    if(counts[i1] === counts[i2])
      return genClassifyQ(R, diff);
    if(counts[i1] < counts[i2]){ var tmp = i1; i1 = i2; i2 = tmp; }
    return mq({
      text:kinds[i1].name + "比" + kinds[i2].name + "多几个？",
      pic:pic, value:counts[i1] - counts[i2],
      hint:"先数出两种各有几个，再相减",
      explain:[kinds[i1].name + "有" + counts[i1] + "个，"
          + kinds[i2].name + "有" + counts[i2] + "个",
        counts[i1] + "-" + counts[i2] + "="
          + (counts[i1] - counts[i2]),
        kinds[i1].name + "比" + kinds[i2].name + "多"
          + (counts[i1] - counts[i2]) + "个"]});
  };

  /* 简单统计： read a pictograph */
  genStatsQ = function genStatsQ(R, diff){
    var set = pickOne(CLASSIFY_SETS);
    var kinds = shuffle(set.items).slice(0, 3);
    var maxEach = diff === "easy" ? 6 : 8;
    var counts = kinds.map(function(){ return ri(2, maxEach); });
    var pic = '<span class="q-grid">'
      + kinds.map(function(kind, i){
          var row = "";
          for(var k = 0; k < counts[i]; k++) row += kind.ico;
          return kind.name + " " + row;
        }).join("<br>") + "</span>";
    var type = pickOne(["most", "least", "count", "total", "diff"]);
    var total = counts.reduce(function(s, n){ return s + n; }, 0);
    var aliases = {};
    kinds.forEach(function(kind){ aliases[kind.name] = [kind.name]; });
    if(type === "most" || type === "least"){
      var target = type === "most"
        ? Math.max.apply(null, counts)
        : Math.min.apply(null, counts);
      var winners = kinds.filter(function(kind, i){
        return counts[i] === target;
      });
      if(winners.length !== 1) return genStatsQ(R, diff);
      return mq({
        text:"小朋友们最喜欢的" + set.cat + "投票如图，哪种"
          + (type === "most" ? "最多" : "最少") + "？",
        pic:pic, answer:winners[0].name,
        choices:shuffle(kinds.map(function(k){ return k.name; })
          .concat(["都一样"])),
        voiceAliases:aliases,
        hint:"哪一排最长就是最多，哪一排最短就是最少",
        explain:[kinds.map(function(kind, i){
            return kind.name + counts[i] + "个";
          }).join("，"),
          winners[0].name + (type === "most" ? "最多" : "最少")]});
    }
    if(type === "count"){
      var idx = ri(0, 2);
      return mq({
        text:"看图数一数，" + kinds[idx].name + "有几个？",
        pic:pic, value:counts[idx],
        hint:"找到" + kinds[idx].name + "那一排，一个一个数",
        explain:[kinds[idx].name + "那一排有" + counts[idx] + "个"]});
    }
    if(type === "total"){
      return mq({
        text:"看图算一算，三种" + set.cat + "一共有几个？",
        pic:pic, value:total,
        hint:"把三种的数量加起来",
        explain:[counts.join("+") + "=" + total,
          "一共有" + total + "个"]});
    }
    var i1 = counts.indexOf(Math.max.apply(null, counts));
    var i2 = counts.indexOf(Math.min.apply(null, counts));
    if(i1 === i2) return genStatsQ(R, diff);
    return mq({
      text:kinds[i1].name + "比" + kinds[i2].name + "多几个？",
      pic:pic, value:counts[i1] - counts[i2],
      hint:"先看图数出两种各有几个，再相减",
      explain:[kinds[i1].name + counts[i1] + "个，"
          + kinds[i2].name + counts[i2] + "个",
        counts[i1] + "-" + counts[i2] + "="
          + (counts[i1] - counts[i2]),
        "多" + (counts[i1] - counts[i2]) + "个"]});
  };

  /* 一图四式： two additions and two subtractions from one picture */
  genFourEqQ = function genFourEqQ(R, diff){
    var a = ri(2, Math.max(2, Math.floor(R / 2)));
    var b = ri(2, R - a);
    if(b < 2) b = 2;
    if(b === a) b = b < R - a ? b + 1 : b - 1;
    var sum = a + b;
    var item = pickOne([
      {ico:"🍎", name:"苹果"}, {ico:"⭐", name:"星星"},
      {ico:"🍓", name:"草莓"}, {ico:"🌸", name:"花"}]);
    var pic;
    if(a <= 10 && b <= 10){
      var ga = "", gb = "", i;
      for(i = 0; i < a; i++) ga += item.ico;
      for(i = 0; i < b; i++) gb += item.ico;
      pic = ga + "　" + gb;
    }else{
      pic = "🧺 左边" + a + "个　🧺 右边" + b + "个";
    }
    var type = pickOne(["fillAdd", "fillSub", "fillTotal", "wrongEq"]);
    var intro = "看图想一想：左边" + a + "个，右边" + b + "个。";
    if(type === "fillAdd"){
      return mq({
        text:intro + a + "+" + b + "=" + sum + "，"
          + b + "+" + a + "=□，方框里填几？",
        pic:pic, value:sum,
        hint:"交换两个加数的位置，和不变",
        explain:["一图可以写四道算式：",
          a + "+" + b + "=" + sum + "，" + b + "+" + a + "=" + sum,
          sum + "-" + a + "=" + b + "，" + sum + "-" + b + "=" + a,
          "方框里填" + sum]});
    }
    if(type === "fillSub"){
      var useA = Math.random() < 0.5;
      return mq({
        text:intro + "一共" + sum + "个，"
          + sum + "-" + (useA ? a : b) + "=□，方框里填几？",
        pic:pic, value:useA ? b : a,
        hint:"总数减去一部分，就是另一部分",
        explain:["总数是" + sum + "，一部分是" + (useA ? a : b),
          sum + "-" + (useA ? a : b) + "=" + (useA ? b : a),
          "方框里填" + (useA ? b : a)]});
    }
    if(type === "fillTotal"){
      return mq({
        text:intro + "□-" + a + "=" + b + "，方框里填几？",
        pic:pic, value:sum,
        hint:"方框里是总数，把两部分合起来",
        explain:["总数 = " + a + "+" + b + "=" + sum,
          "方框里填" + sum,
          "检查：" + sum + "-" + a + "=" + b]});
    }
    var eqs = [a + "+" + b + "=" + sum, b + "+" + a + "=" + sum,
      sum + "-" + a + "=" + b, sum + "-" + b + "=" + (a + 1)];
    var aliases = {};
    eqs.forEach(function(e){ aliases[e] = [speakify(e)]; });
    return mq({
      text:intro + "下面哪道算式是错的？",
      pic:pic, answer:eqs[3],
      choices:shuffle(eqs.slice()),
      voiceAliases:aliases,
      hint:"一道一道算一算，看哪道不对",
      explain:["一图四式是：" + a + "+" + b + "=" + sum + "，"
          + b + "+" + a + "=" + sum + "，"
          + sum + "-" + a + "=" + b + "，"
          + sum + "-" + b + "=" + a,
        eqs[3] + "是错的"]});
  };


  /* interspersed practice: word problems, shapes, units and the
     newer types woven into every math lesson at the same range */
  mathMixQ = function mathMixQ(R, diff, exclude, grade){
    var pools = [
      ["word", genWordQ], ["shape", genShapeQ], ["unit", genUnitQ],
      ["compare", genCompareQ], ["pattern", genPatternQ],
      ["money", genMoneyQ], ["clock", genClockQ],
      ["oral", function(r, d){
        return Math.random() < 0.5 ? genAddQ(r, d) : genSubQ(r, d);
      }]];
    var avail = pools.filter(function(p){ return p[0] !== exclude; });
    /* 数一数比多少 comes before addition/subtraction is
       taught: its interspersed questions must not be word
       problems or oral arithmetic (checklist 2026-12-31:
       第二题是减法应用题，与课题不符） */
    if(exclude === "compare")
      avail = avail.filter(function(p){
        return p[0] === "shape" || p[0] === "pattern";
      });
    return pickOne(avail)[1](R, diff, grade);
  };


  /* ---------- fill-out topics （沪教版一二年级补全） ----------
     分与合、0的认识、立体图形、退位减法、100以内数的认识、
     图形拼组、分类整理、倍的认识、除法应用题、角、观察物体、
     有余数的除法、万以内数的认识、克和千克、混合运算、
     方程初步（方框填数）、轴对称、时分秒和学期复习。
     Same mq() shape, difficulty scaling and explain style. */
  genSplitQ = function genSplitQ(R, diff){
    var hi = diff === "easy" ? 10 : diff === "hard" ? 20 : 15;
    var n = ri(4, hi), a = ri(1, n - 1), b = n - a;
    var type = pickOne(["split", "split", "missing", "word"]);
    if(type === "missing")
      return mq({text:n + "可以分成" + a + "和□，□里填多少？",
        big:true, value:b,
        explain:[n + "分成两部分，一部分是" + a,
          "另一部分是" + n + "-" + a + "=" + b,
          n + "可以分成" + a + "和" + b]});
    if(type === "word"){
      var item = pickOne([{n:"苹果", ico:"🍎"}, {n:"糖果", ico:"🍬"},
        {n:"铅笔", ico:"✏️"}, {n:"贴纸", ico:"⭐"}]);
      return mq({text:"有" + n + "个" + item.n + "，分成两堆，"
          + "一堆" + a + "个，另一堆多少个？",
        value:b, pic:item.ico,
        explain:["一共" + n + "个，一堆" + a + "个",
          n + "-" + a + "=" + b, "另一堆" + b + "个"]});
    }
    return mq({text:a + "和" + b + "合起来是多少？",
      big:true, value:n,
      explain:[a + "和" + b + "合起来，用加法",
        a + "+" + b + "=" + n]});
  };

  genZeroQ = function genZeroQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["minusAll", "plusZero", "count"]
      : ["minusAll", "plusZero", "minusZero", "word", "compare"]);
    var a = ri(2, Math.min(R, 20));
    if(type === "minusAll")
      return mq({text:a + " - " + a + " = ?", big:true, value:0,
        explain:[a + "个全部拿走，一个也不剩",
          "一个也没有，用0表示", a + "-" + a + "=0"]});
    if(type === "plusZero")
      return mq({text:a + " + 0 = ?", big:true, value:a,
        explain:["加上0，就是什么也没加",
          "还是原来的" + a, a + "+0=" + a]});
    if(type === "minusZero")
      return mq({text:a + " - 0 = ?", big:true, value:a,
        explain:["减去0，就是什么也没拿走",
          "还是原来的" + a, a + "-0=" + a]});
    if(type === "compare"){
      var right = a + "大";
      return mq({text:a + "和0，哪个大？", answer:right,
        choices:shuffle([right, "0大", "一样大", "比不出来"]),
        speak:a + "和0，哪个大？点一个答案，或者说出来！",
        explain:["0表示一个也没有", a + "比0大"]});
    }
    return mq({text:"盘子里有" + a + "块饼干，小朋友把"
        + a + "块都吃完了，盘子里还剩多少块？",
      value:0, pic:"🍪",
      explain:["全部吃完，一个也不剩",
        a + "-" + a + "=0", "还剩0块"]});
  };

  genSolidQ = function genSolidQ(R, diff){
    var solids = [
      {name:"长方体", ico:"🧱", ex:"鞋盒、书本是长方体"},
      {name:"正方体", ico:"🎲", ex:"魔方、骰子是正方体"},
      {name:"圆柱", ico:"🥫", ex:"易拉罐、蜡烛是圆柱"},
      {name:"球", ico:"⚽", ex:"皮球、乒乓球是球"}];
    var s = pickOne(solids);
    var type = pickOne(["recognize", "recognize", "property", "count"]);
    /* a cube IS a special cuboid: 长方体 can never sit next to
       a 正方体 answer/picture */
    function solidChoices(ansName){
      var names = solids.map(function(x){ return x.name; })
        .filter(function(nm){
          return !(ansName === "正方体" && nm === "长方体");
        });
      if(names.length < 4) names.push("圆锥");
      return shuffle(names);
    }
    if(type === "property"){
      var props = [
        {q:"哪种图形能向四面八方滚动？", a:"球",
         why:"球圆圆的，能向四面八方滚动"},
        {q:"哪种图形有6个面，每个面都是正方形？", a:"正方体",
         why:"正方体有6个面，每个面都是正方形"},
        {q:"哪种图形上下两个面是圆形？", a:"圆柱",
         why:"圆柱上下两个面是圆形"},
        {q:"哪种图形像一个长长的盒子？", a:"长方体",
         why:"长方体像长长的盒子"}];
      var p = pickOne(props);
      return mq({text:p.q, answer:p.a,
        choices:solidChoices(p.a),
        speak:p.q + "点一个答案，或者说出它的名字！",
        explain:[p.why]});
    }
    if(type === "count"){
      var n = ri(2, 8), row = "";
      for(var i = 0; i < n; i++) row += s.ico;
      return mq({text:"数一数，一共有几个" + s.name + "？",
        pic:row, value:n,
        explain:["用手指一个一个数", "一共有" + n + "个" + s.name]});
    }
    return mq({text:"这是什么图形？", pic:s.ico, answer:s.name,
      choices:solidChoices(s.name),
      speak:"这是什么图形？点一个答案，或者说出它的名字！",
      explain:[s.ex, "这个图形叫" + s.name]});
  };

  genSub20Q = function genSub20Q(R, diff){
    /* 20以内退位减法：破十法 / 想加算减 */
    var a = ri(11, 18), b = ri((a % 10) + 1, 9), ans = a - b;
    if(diff === "easy"){ a = ri(11, 15); b = ri(6, 9); ans = a - b; }
    var type = pickOne(diff === "hard"
      ? ["calc", "calc", "missing", "word"] : ["calc", "calc", "word"]);
    if(type === "missing")
      return mq({text:a + " - □ = " + ans + "，□里填多少？",
        big:true, value:b,
        explain:["想一想：" + a + "减几等于" + ans + "？",
          "用减法想：" + a + "-" + ans + "=" + b,
          "□里填" + b]});
    if(type === "word"){
      var item = pickOne([{n:"气球", ico:"🎈"}, {n:"苹果", ico:"🍎"},
        {n:"贴纸", ico:"⭐"}, {n:"橘子", ico:"🍊"}]);
      return mq({text:"有" + a + "个" + item.n + "，送给小朋友"
          + b + "个，还剩多少个？",
        value:ans, pic:item.ico,
        explain:["送走以后变少了，用减法",
          "用破十法：" + a + "分成10和" + (a - 10),
          "10-" + b + "=" + (10 - b),
          (10 - b) + "+" + (a - 10) + "=" + ans,
          "还剩" + ans + "个"]});
    }
    return mq({text:a + " - " + b + " = ?", big:true, value:ans,
      explain:["用破十法：把" + a + "分成10和" + (a - 10),
        "10-" + b + "=" + (10 - b),
        (10 - b) + "+" + (a - 10) + "=" + ans,
        "也可以想加算减：" + ans + "+" + b + "=" + a,
        a + "-" + b + "=" + ans]});
  };

  genHundredSenseQ = function genHundredSenseQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["tens", "ones", "read"]
      : ["tens", "ones", "compose", "neighbor", "order"]);
    var tens = ri(2, 9), ones = ri(0, 9), n = tens * 10 + ones;
    if(type === "tens")
      return mq({text:n + "的十位上的数字是几？", big:true,
        value:tens, choices:digitChoices(tens),
        hint:"右边的数位是个位，左边的数位是十位",
        explain:[n + "的十位上写的是" + tens,
          n + "的十位上的数字是" + tens],
        isCorrect:function(c){
          return parseInt(c, 10) === tens; }});
    if(type === "ones")
      return mq({text:n + "的个位上的数字是几？", big:true,
        value:ones, choices:digitChoices(ones),
        hint:"右边的数位是个位，左边的数位是十位",
        explain:[n + "的个位上写的是" + ones,
          n + "的个位上的数字是" + ones],
        isCorrect:function(c){
          return parseInt(c, 10) === ones; }});
    if(type === "compose"){
      if(ones === 0) ones = ri(1, 9), n = tens * 10 + ones;
      return mq({text:tens + "个十和" + ones + "个一合起来是多少？",
        big:true, value:n,
        explain:[tens + "个十是" + (tens * 10),
          (tens * 10) + "+" + ones + "=" + n]});
    }
    if(type === "neighbor"){
      var dir = Math.random() < 0.5 ? 1 : -1;
      return mq({text:"比" + n + (dir > 0 ? "大1" : "小1")
          + "的数是多少？", big:true, value:n + dir,
        explain:["往后数一个变大，往前数一个变小",
          "比" + n + (dir > 0 ? "大1" : "小1") + "的是"
          + (n + dir)]});
    }
    if(type === "order"){
      var other = ri(21, 99);
      if(other === n) other += 3;
      var big = Math.max(n, other);
      return mq({text:n + "和" + other + "，哪个大？",
        answer:String(big),
        choices:shuffle([String(n), String(other),
          "一样大", "比不出来"]),
        speak:n + "和" + other + "，哪个大？点一个答案，"
          + "或者说出来！",
        explain:["比两位数，先看十位",
          big + "比较大"]});
    }
    return mq({text:n + "的十位上的数字是几？", big:true,
      value:tens, choices:digitChoices(tens),
      hint:"右边的数位是个位，左边的数位是十位",
      explain:["十位在个位的左边",
        n + "的十位上的数字是" + tens],
      isCorrect:function(c){ return parseInt(c, 10) === tens; }});
  };

  genShapeCountQ = function genShapeCountQ(R, diff){
    /* 图形拼组：数一数拼图里有几个某种图形 */
    var kinds = [
      {name:"三角形", ico:"🔺"}, {name:"正方形", ico:"🟦"},
      {name:"圆形", ico:"🔴"}, {name:"长方形", ico:"🟩"}];
    var k1 = pickOne(kinds);
    var rest = kinds.filter(function(k){ return k.name !== k1.name; });
    var k2 = pickOne(rest);
    var n1 = ri(2, 6), n2 = ri(1, 5);
    var row = shuffle(
      Array(n1).fill(k1.ico).concat(Array(n2).fill(k2.ico))).join("");
    var type = pickOne(["countOne", "countOne", "total", "more"]);
    if(type === "total")
      return mq({text:"拼图里一共有几个图形？", pic:row,
        value:n1 + n2,
        explain:["有" + n1 + "个" + k1.name + "和" + n2 + "个"
            + k2.name,
          n1 + "+" + n2 + "=" + (n1 + n2),
          "一共有" + (n1 + n2) + "个图形"]});
    if(type === "more" && n1 !== n2){
      var more = n1 > n2 ? k1 : k2;
      return mq({text:"哪种图形更多？", pic:row, answer:more.name,
        choices:shuffle([k1.name, k2.name, "一样多", "比不出来"]),
        speak:"哪种图形更多？点一个答案，或者说出来！",
        explain:["有" + n1 + "个" + k1.name + "和" + n2 + "个"
            + k2.name, more.name + "更多"]});
    }
    return mq({text:"数一数，拼图里有几个" + k1.name + "？",
      pic:row, value:n1,
      explain:["只数" + k1.name + "，数一个做个记号",
        "一共有" + n1 + "个" + k1.name]});
  };

  genSortQ = function genSortQ(R, diff){
    /* 分类与整理：按种类数一数、比一比 */
    var sets = [
      [{n:"苹果", ico:"🍎"}, {n:"香蕉", ico:"🍌"}, {n:"葡萄", ico:"🍇"}],
      [{n:"小狗", ico:"🐶"}, {n:"小猫", ico:"🐱"}, {n:"小鸟", ico:"🐦"}],
      [{n:"铅笔", ico:"✏️"}, {n:"尺子", ico:"📏"}, {n:"橡皮", ico:"🧽"}]];
    var set = pickOne(sets);
    var counts = set.map(function(){ return ri(1, 6); });
    var row = shuffle(set.reduce(function(acc, item, i){
      return acc.concat(Array(counts[i]).fill(item.ico));
    }, [])).join("");
    var type = pickOne(["countOne", "total", "most"]);
    if(type === "total"){
      var total = counts[0] + counts[1] + counts[2];
      return mq({text:"分一分，数一数：一共有多少个？",
        pic:row, value:total,
        explain:set.map(function(item, i){
            return item.n + "有" + counts[i] + "个"; })
          .concat([counts.join("+") + "=" + total,
            "一共有" + total + "个"])});
    }
    if(type === "most"){
      var maxI = counts.indexOf(Math.max.apply(null, counts));
      if(counts.filter(function(c){
          return c === counts[maxI]; }).length > 1)
        return genSortQ(R, diff);
      return mq({text:"哪种最多？", pic:row,
        answer:set[maxI].n,
        choices:shuffle(set.map(function(x){ return x.n; })
          .concat(["一样多"])),
        speak:"哪种最多？点一个答案，或者说出来！",
        explain:set.map(function(item, i){
            return item.n + "有" + counts[i] + "个"; })
          .concat([set[maxI].n + "最多"])});
    }
    var idx = ri(0, 2);
    return mq({text:"数一数，有多少个" + set[idx].n + "？",
      pic:row, value:counts[idx],
      explain:["只数" + set[idx].n + "，数一个做个记号",
        "一共有" + counts[idx] + "个" + set[idx].n]});
  };

  genTimesQ = function genTimesQ(R, diff){
    /* 倍的认识 */
    var a = ri(2, diff === "easy" ? 5 : 9);
    var k = ri(2, diff === "easy" ? 4 : 9);
    var ans = a * k;
    var type = pickOne(diff === "easy"
      ? ["howMany", "word"] : ["howMany", "word", "howTimes"]);
    var item = pickOne([{n:"苹果", ico:"🍎"}, {n:"橘子", ico:"🍊"},
      {n:"贴纸", ico:"⭐"}, {n:"糖果", ico:"🍬"}]);
    if(type === "howTimes")
      return mq({text:ans + "是" + a + "的几倍？",
        big:true, value:k,
        explain:[ans + "里面有" + k + "个" + a,
          "想口诀：" + koujue(a, k),
          ans + "是" + a + "的" + k + "倍"]});
    if(type === "word")
      return mq({text:"小明有" + a + "个" + item.n + "，小红的"
          + item.n + "是小明的" + k + "倍，小红有多少个？",
        value:ans, pic:item.ico,
        explain:["小红有" + k + "个" + a + "相加",
          "想口诀：" + koujue(a, k),
          a + "×" + k + "=" + ans,
          "小红有" + ans + "个"]});
    return mq({text:a + "的" + k + "倍是多少？",
      big:true, value:ans,
      explain:[a + "的" + k + "倍，就是" + k + "个" + a + "相加",
        "想口诀：" + koujue(a, k),
        a + "×" + k + "=" + ans]});
  };

  genDivWordQ = function genDivWordQ(R, diff){
    /* 除法应用题：平均分 / 包含除 */
    var b = ri(2, diff === "easy" ? 5 : 9);
    var q = ri(2, diff === "easy" ? 5 : 9);
    var a = b * q;
    var item = pickOne([{n:"草莓", ico:"🍓"}, {n:"糖果", ico:"🍬"},
      {n:"饼干", ico:"🍪"}, {n:"苹果", ico:"🍎"}]);
    var type = pickOne(["share", "group", "need"]);
    if(type === "group")
      return mq({text:"有" + a + "个" + item.n + "，每" + b
          + "个装一袋，可以装多少袋？",
        value:q, pic:item.ico,
        explain:["每" + b + "个一袋，就是看" + a + "里面有几个" + b,
          "用除法：" + a + "÷" + b + "=" + q,
          "想口诀：" + koujue(b, q),
          "可以装" + q + "袋"]});
    if(type === "need")
      return mq({text:"每人分" + b + "个" + item.n + "，有" + q
          + "个小朋友，一共需要多少个？",
        value:a, pic:item.ico,
        explain:[q + "个小朋友，每人" + b + "个",
          "就是" + q + "个" + b + "相加",
          "想口诀：" + koujue(b, q),
          b + "×" + q + "=" + a,
          "一共需要" + a + "个"]});
    return mq({text:"有" + a + "个" + item.n + "，平均分给" + b
        + "个小朋友，每人分到多少个？",
      value:q, pic:item.ico,
      explain:["平均分，用除法",
        "想口诀：" + koujue(b, q),
        a + "÷" + b + "=" + q,
        "每人分到" + q + "个"]});
  };

  genAngleQ = function genAngleQ(R, diff){
    var type = pickOne(["rightCount", "recognize", "compare"]);
    if(type === "recognize"){
      var facts = [
        {q:"三角板上最大的角是什么角？", a:"直角",
         why:"三角板上最大的角是直角"},
        {q:"比直角小的角叫什么？", a:"锐角",
         why:"比直角小的角叫锐角"},
        {q:"比直角大、比平角小的角叫什么？", a:"钝角",
         why:"比直角大、比平角小的角叫钝角"},
        {q:"正方形有几个直角？", a:"4个",
         why:"正方形的四个角都是直角"}];
      var f = pickOne(facts);
      var opts = f.a === "4个" ? ["4个", "2个", "3个", "1个"]
        : ["直角", "锐角", "钝角", "平角"];
      return mq({text:f.q, answer:f.a, choices:shuffle(opts),
        speak:f.q + "点一个答案，或者说出来！",
        explain:[f.why]});
    }
    if(type === "compare"){
      var facts2 = [
        {q:"锐角和直角，哪个大？", a:"直角大",
         why:"锐角比直角小，所以直角大"},
        {q:"钝角和直角，哪个大？", a:"钝角大",
         why:"钝角比直角大"},
        {q:"锐角和钝角，哪个小？", a:"锐角小",
         why:"锐角比直角小，钝角比直角大，所以锐角小"}];
      var f2 = pickOne(facts2);
      var wrong2 = f2.a.indexOf("大") > -1
        ? f2.a.replace("大", "小") : f2.a.replace("小", "大");
      return mq({text:f2.q, answer:f2.a,
        choices:shuffle([f2.a, wrong2, "一样大", "比不出来"]),
        speak:f2.q + "点一个答案，或者说出来！",
        explain:[f2.why]});
    }
    var shape = pickOne([
      {name:"正方形", angles:4, svg:SHAPES[1]},
      {name:"长方形", angles:4, svg:SHAPES[2]},
      {name:"三角形", angles:3, svg:SHAPES[0]}]);
    return mq({text:shape.name + "有几个角？",
      pic:shapeSVG(shape.svg), value:shape.angles,
      explain:["看着图形，一个一个数角",
        shape.name + "有" + shape.angles + "个角"]});
  };

  genViewQ = function genViewQ(R, diff){
    /* 观察物体：从不同方向看 */
    var facts = [
      {q:"从上面看一个圆柱，看到的是什么图形？", a:"圆形",
       why:"从上面看圆柱，看到一个圆形"},
      {q:"从正面看一个球，看到的是什么图形？", a:"圆形",
       why:"从任何方向看球，看到的都是圆形"},
      {q:"从上面看一个正方体，看到的是什么图形？", a:"正方形",
       why:"从上面看正方体，看到一个正方形"},
      {q:"站在大象前面，看到的是大象的什么？", a:"脸和长鼻子",
       why:"站在前面，看到大象的脸和长鼻子"},
      {q:"站在大象后面，看到的是大象的什么？", a:"尾巴",
       why:"站在后面，看到大象的尾巴"},
      {q:"小鸟从天上往下看房子，看到的是什么？", a:"屋顶",
       why:"从上面看，看到的是屋顶"}];
    var f = pickOne(facts);
    var pool = ["圆形", "正方形", "三角形", "长方形",
      "脸和长鼻子", "尾巴", "屋顶", "大门"]
      .filter(function(x){ return x !== f.a; });
    return mq({text:f.q, answer:f.a,
      choices:shuffle([f.a].concat(shuffle(pool).slice(0, 3))),
      speak:f.q + "点一个答案，或者说出来！",
      explain:[f.why]});
  };

  genRemainderQ = function genRemainderQ(R, diff){
    /* 有余数的除法 */
    var b = ri(2, diff === "easy" ? 5 : 9);
    var q = ri(2, diff === "easy" ? 5 : 9);
    var r = ri(1, b - 1);
    var a = b * q + r;
    var type = pickOne(["remainder", "quotient", "word"]);
    if(type === "quotient")
      return mq({text:a + " ÷ " + b + " = □ …… " + r
          + "，□里填多少？", big:true, value:q,
        explain:["想口诀：" + koujue(b, q),
          b + "×" + q + "=" + (b * q),
          a + "-" + (b * q) + "=" + r,
          "商是" + q + "，余数是" + r]});
    if(type === "word"){
      var item = pickOne([{n:"草莓", ico:"🍓"}, {n:"糖果", ico:"🍬"},
        {n:"苹果", ico:"🍎"}]);
      return mq({text:"有" + a + "个" + item.n + "，平均分给" + b
          + "个小朋友，每人分到多少个，还剩多少个？先说每人分到多少个。",
        value:q, pic:item.ico,
        explain:["想口诀：" + koujue(b, q),
          b + "×" + q + "=" + (b * q),
          a + "-" + (b * q) + "=" + r,
          "每人分到" + q + "个，还剩" + r + "个"]});
    }
    return mq({text:a + " ÷ " + b + "，余数是多少？",
      big:true, value:r,
      explain:["想口诀：" + koujue(b, q),
        b + "×" + q + "=" + (b * q),
        a + "-" + (b * q) + "=" + r,
        "余数是" + r + "，余数要比除数小"]});
  };

  genBigNumQ = function genBigNumQ(R, diff){
    /* 万以内数的认识 */
    var type = pickOne(diff === "easy"
      ? ["thousands", "hundreds", "read"]
      : ["thousands", "hundreds", "compose", "compare", "neighbor"]);
    var th = ri(1, 9), hu = ri(0, 9), te = ri(0, 9), on = ri(0, 9);
    var n = th * 1000 + hu * 100 + te * 10 + on;
    if(type === "thousands")
      return mq({text:n + "的千位上的数字是几？", big:true,
        value:th, choices:digitChoices(th),
        explain:["从右边数：个位、十位、百位、千位",
          n + "的千位上的数字是" + th],
        isCorrect:function(c){ return parseInt(c, 10) === th; }});
    if(type === "hundreds")
      return mq({text:n + "的百位上的数字是几？", big:true,
        value:hu, choices:digitChoices(hu),
        explain:["从右边数：个位、十位、百位",
          n + "的百位上的数字是" + hu],
        isCorrect:function(c){ return parseInt(c, 10) === hu; }});
    if(type === "compose"){
      if(hu === 0) hu = ri(1, 9);
      if(te === 0) te = ri(1, 9);
      if(on === 0) on = ri(1, 9);
      n = th * 1000 + hu * 100 + te * 10 + on;
      return mq({text:th + "个千、" + hu + "个百、" + te
          + "个十和" + on + "个一合起来是多少？",
        big:true, value:n,
        explain:[th + "个千是" + (th * 1000),
          hu + "个百是" + (hu * 100),
          "合起来是" + n]});
    }
    if(type === "compare"){
      var other = ri(1000, 9999);
      if(other === n) other += 111;
      var big = Math.max(n, other);
      return mq({text:n + "和" + other + "，哪个大？",
        answer:String(big),
        choices:shuffle([String(n), String(other),
          "一样大", "比不出来"]),
        speak:n + "和" + other + "，哪个大？点一个答案，"
          + "或者说出来！",
        explain:["比大小，先看千位，千位一样再看百位",
          big + "比较大"]});
    }
    if(type === "neighbor"){
      var dir = Math.random() < 0.5 ? 1 : -1;
      if(n + dir > 9999) dir = -1;
      return mq({text:"比" + n + (dir > 0 ? "大1" : "小1")
          + "的数是多少？", big:true, value:n + dir,
        explain:["往后数一个变大，往前数一个变小",
          "比" + n + (dir > 0 ? "大1" : "小1") + "的是"
          + (n + dir)]});
    }
    return mq({text:n + "的个位上的数字是几？", big:true,
      value:on, choices:digitChoices(on),
      explain:["最右边一位是个位",
        n + "的个位上的数字是" + on],
      isCorrect:function(c){ return parseInt(c, 10) === on; }});
  };

  genWeightQ = function genWeightQ(R, diff){
    /* 克和千克 */
    var type = pickOne(diff === "easy"
      ? ["unit", "compare"]
      : ["unit", "convert", "compare", "add"]);
    if(type === "unit"){
      var facts = [
        {q:"一个鸡蛋大约重多少？", a:"50克",
         opts:["50克", "50千克", "5千克", "500千克"],
         why:"鸡蛋很轻，大约50克"},
        {q:"小朋友的体重大约是多少？", a:"25千克",
         opts:["25千克", "25克", "250千克", "2千克"],
         why:"小朋友的体重用千克，大约25千克"},
        {q:"一袋大米大约重多少？", a:"10千克",
         opts:["10千克", "10克", "100千克", "1克"],
         why:"一袋大米很重，大约10千克"},
        {q:"一枚硬币大约重多少？", a:"5克",
         opts:["5克", "5千克", "50千克", "500克"],
         why:"硬币很轻，大约5克"}];
      var f = pickOne(facts);
      return mq({text:f.q, answer:f.a, choices:shuffle(f.opts),
        speak:f.q + "点一个答案，或者说出来！",
        explain:[f.why, "轻的东西用克，重的东西用千克"]});
    }
    if(type === "convert"){
      var a = ri(2, 9);
      if(Math.random() < 0.5)
        return mq({text:a + "千克 = □克，□里填多少？",
          value:a * 1000, pic:"⚖️",
          explain:["1千克=1000克",
            a + "千克就是" + a + "个1000克",
            a + "×1000=" + (a * 1000)]});
      return mq({text:(a * 1000) + "克 = □千克，□里填多少？",
        value:a, pic:"⚖️",
        explain:["1000克=1千克",
          (a * 1000) + "克里面有" + a + "个1000克",
          "所以是" + a + "千克"]});
    }
    if(type === "add"){
      var x = ri(2, 9), y = ri(1, 9);
      return mq({text:"一袋苹果重" + x + "千克，一袋橘子重" + y
          + "千克，一共重多少千克？",
        value:x + y, pic:"🍎",
        explain:["把两袋的重量合起来，用加法",
          x + "+" + y + "=" + (x + y),
          "一共重" + (x + y) + "千克"]});
    }
    var g = ri(200, 900);
    return mq({text:"1千克和" + g + "克，哪个重？",
      answer:"1千克重",
      choices:shuffle(["1千克重", g + "克重", "一样重", "比不出来"]),
      speak:"1千克和" + g + "克，哪个重？点一个答案，"
        + "或者说出来！",
      explain:["1千克=1000克", "1000克比" + g + "克重",
        "所以1千克重"]});
  };

  genOrderQ = function genOrderQ(R, diff){
    /* 混合运算：先乘除，后加减 */
    var type = pickOne(diff === "easy"
      ? ["mulAdd", "mulSub"]
      : ["mulAdd", "mulSub", "divAdd", "paren"]);
    var a, b, c, ans, text, explain;
    if(type === "mulAdd"){
      a = ri(2, 9); b = ri(2, 9); c = ri(1, 20);
      ans = a * b + c;
      text = a + " × " + b + " + " + c + " = ?";
      explain = ["先算乘法：" + a + "×" + b + "=" + (a * b),
        "再算加法：" + (a * b) + "+" + c + "=" + ans];
    }else if(type === "mulSub"){
      a = ri(3, 9); b = ri(2, 9); c = ri(1, a * b - 1);
      ans = a * b - c;
      text = a + " × " + b + " - " + c + " = ?";
      explain = ["先算乘法：" + a + "×" + b + "=" + (a * b),
        "再算减法：" + (a * b) + "-" + c + "=" + ans];
    }else if(type === "divAdd"){
      b = ri(2, 9); var q = ri(2, 9); a = b * q; c = ri(1, 20);
      ans = q + c;
      text = a + " ÷ " + b + " + " + c + " = ?";
      explain = ["先算除法：" + a + "÷" + b + "=" + q,
        "再算加法：" + q + "+" + c + "=" + ans];
    }else{
      a = ri(2, 15); b = ri(1, 10); c = ri(2, 5);
      ans = (a + b) * c;
      text = "(" + a + " + " + b + ") × " + c + " = ?";
      explain = ["有小括号，先算小括号里面的",
        a + "+" + b + "=" + (a + b),
        "再算乘法：" + (a + b) + "×" + c + "=" + ans];
    }
    return mq({text:text, big:true, value:ans, explain:explain});
  };

  genEquationQ = function genEquationQ(R, diff){
    /* 方程初步思想：方框里填几，天平两边一样重 */
    var type = pickOne(diff === "easy"
      ? ["addBox", "subBox"]
      : ["addBox", "subBox", "mulBox", "balance"]);
    var x, a, total;
    if(type === "mulBox"){
      a = ri(2, 9); x = ri(2, 9); total = a * x;
      return mq({text:"□ × " + a + " = " + total
          + "，□里填多少？", big:true, value:x,
        explain:["想一想：几乘" + a + "等于" + total + "？",
          "想口诀：" + koujue(a, x),
          "也可以用除法想：" + total + "÷" + a + "=" + x,
          "□里填" + x]});
    }
    if(type === "balance"){
      x = ri(3, 20); a = ri(2, 15); total = x + a;
      return mq({text:"天平左边是□和" + a + "克的砝码，右边是"
          + total + "克，两边一样重。□是多少克？",
        value:x, pic:"⚖️",
        explain:["天平两边一样重：□+" + a + "=" + total,
          "□=" + total + "-" + a + "=" + x,
          "□是" + x + "克"]});
    }
    if(type === "subBox"){
      x = ri(2, 20); a = ri(1, x - 1); total = x - a;
      return mq({text:"□ - " + a + " = " + total
          + "，□里填多少？", big:true, value:x,
        explain:["想一想：几减" + a + "等于" + total + "？",
          "用加法想：" + total + "+" + a + "=" + x,
          "□里填" + x]});
    }
    x = ri(2, 20); a = ri(1, 15); total = x + a;
    return mq({text:"□ + " + a + " = " + total
        + "，□里填多少？", big:true, value:x,
      explain:["想一想：几加" + a + "等于" + total + "？",
        "用减法想：" + total + "-" + a + "=" + x,
        "□里填" + x,
        "填完检查一下：" + x + "+" + a + "=" + total]});
  };

  genSymmetryQ = function genSymmetryQ(R, diff){
    var facts = [
      {q:"下面哪种图形是轴对称图形？", a:"蝴蝶",
       opts:["蝴蝶", "鞋子", "茶杯把手", "斜放的梯子"],
       why:"蝴蝶左右两边一模一样，是轴对称的"},
      {q:"圆有几条对称轴？", a:"无数条",
       opts:["无数条", "1条", "2条", "4条"],
       why:"圆的对称轴有无数条"},
      {q:"正方形有几条对称轴？", a:"4条",
       opts:["4条", "1条", "2条", "无数条"],
       why:"正方形有4条对称轴"},
      {q:"长方形有几条对称轴？", a:"2条",
       opts:["2条", "1条", "4条", "无数条"],
       why:"长方形有2条对称轴"},
      {q:"电梯上下移动，是什么现象？", a:"平移",
       opts:["平移", "旋转", "对称", "滚动"],
       why:"电梯上下移动是平移"},
      {q:"风车转动，是什么现象？", a:"旋转",
       opts:["旋转", "平移", "对称", "静止"],
       why:"风车转动是旋转"}];
    var f = pickOne(facts);
    return mq({text:f.q, answer:f.a, choices:shuffle(f.opts),
      speak:f.q + "点一个答案，或者说出来！",
      explain:[f.why]});
  };

  genTimeQ = function genTimeQ(R, diff){
    /* 时、分、秒 */
    var type = pickOne(diff === "easy"
      ? ["convertH", "convertM"]
      : ["convertH", "convertM", "elapsed", "compare"]);
    var a = ri(2, 5);
    if(type === "convertH"){
      if(Math.random() < 0.5)
        return mq({text:a + "时 = □分，□里填多少？",
          value:a * 60, pic:"🕐",
          explain:["1时=60分", a + "时就是" + a + "个60分",
            a + "×60=" + (a * 60)]});
      return mq({text:(a * 60) + "分 = □时，□里填多少？",
        value:a, pic:"🕐",
        explain:["60分=1时",
          (a * 60) + "分里面有" + a + "个60分",
          "所以是" + a + "时"]});
    }
    if(type === "convertM"){
      if(Math.random() < 0.5)
        return mq({text:a + "分 = □秒，□里填多少？",
          value:a * 60, pic:"⏱️",
          explain:["1分=60秒", a + "分就是" + a + "个60秒",
            a + "×60=" + (a * 60)]});
      return mq({text:(a * 60) + "秒 = □分，□里填多少？",
        value:a, pic:"⏱️",
        explain:["60秒=1分",
          (a * 60) + "秒里面有" + a + "个60秒",
          "所以是" + a + "分"]});
    }
    if(type === "elapsed"){
      var start = ri(7, 10), mins = pickOne([20, 30, 40, 50]);
      return mq({text:"一节课" + mins + "分钟，"
          + start + "时上课，几时几分下课？先说分钟数。",
        value:mins, pic:"🕐",
        explain:[start + "时上课，过" + mins + "分钟",
          start + "时" + mins + "分下课"]});
    }
    var sec = ri(70, 110);
    return mq({text:"1分和" + sec + "秒，哪个长？",
      answer:sec > 60 ? (sec + "秒长") : "1分长",
      choices:shuffle(["1分长", sec + "秒长", "一样长", "比不出来"]),
      speak:"1分和" + sec + "秒，哪个长？点一个答案，"
        + "或者说出来！",
      explain:["1分=60秒",
        sec + "秒比60秒长", "所以" + sec + "秒长"]});
  };

  genReview1Q = function genReview1Q(R, diff){
    /* 一年级学期复习：认数、加减、图形、位置混合 */
    return pickOne([genAddQ, genSubQ, genCompareQ, genShapeQ,
      genPositionQ, genNumberSenseQ, genMissingQ])(R, diff);
  };

  genReview2Q = function genReview2Q(R, diff){
    /* 二年级学期复习：乘除、100以内加减、长度、统计混合 */
    return pickOne([genKoujueQ, genDivQ, genHundredQ,
      genLength2Q, genStatsQ, genTimesQ, genWordQ])(R, diff, 2);
  };


  /* ---------- math error-prone traps （易错题专项） ----------
     Generative questions whose distractors are the classic wrong
     answers (forgot to carry, subtracted digit-by-digit, forgot
     to convert units, perimeter instead of area, sign flipped
     when moving a term…). Every item carries its 易错点 in the
     explanation and a specific first-try hint. Grade + difficulty
     pick the pool; Hard gets more traps in every lesson. */
  trapChoices = function trapChoices(answer, wrongs){
    var seen = {}, out = [String(answer)];
    seen[String(answer)] = 1;
    (wrongs || []).forEach(function(w){
      w = String(w);
      if(!seen[w]){ seen[w] = 1; out.push(w); }
    });
    var num = parseFloat(answer);
    var extra = isNaN(num) ? 2 : num + 1;
    while(out.length < 4){
      var cand = isNaN(num) ? String(extra)
        : String(Math.round(extra * 100) / 100);
      if(!seen[cand]){ seen[cand] = 1; out.push(cand); }
      extra += isNaN(num) ? 1 : 2;
    }
    return shuffle(out.slice(0, 4));
  };

  trapMq = function trapMq(text, answer, wrongs, explain, trap, hint, pic){
    answer = String(answer);
    var o = {text:text, answer:answer,
      choices:trapChoices(answer, wrongs),
      explain:["⚠️ 易错点：" + trap].concat(explain || []),
      trap:trap, hint:hint || trap, pic:pic || "",
      big:/^[0-9□]/.test(text) && text.length < 24,
      speak:speakify(text) + "。点一个答案，或者点麦克风按钮说出来！"};
    var fm = answer.match(/^(-?\d+)\/(\d+)$/);
    if(fm) o.frac = {n:parseInt(fm[1], 10), d:parseInt(fm[2], 10)};
    else if(/^-?\d+(\.\d+)?$/.test(answer)){
      o.value = parseFloat(answer);
      if(o.value < 0)
        o.matchVoice = function(t){
          var v = parseSpokenNumber(t);
          if(v === null) return null;
          if(/负|-/.test(String(t))) v = -Math.abs(v);
          return v;
        };
    }
    return mq(o);
  };

  dec2 = function dec2(v){ return String(Math.round(v * 100) / 100); };


  var MATH_TRAPS = {
    carry:function(grade, diff, R){
      var a, b;
      /* grade caps the range too: 一年级 within 20, 二年级
         within 100, even when no R is passed （易错题专项） */
      if(grade <= 1 || (R && R <= 20)){ a = ri(6, 9); b = ri(11 - a, 9); }
      else if(grade === 2 || (R && R <= 50)){ a = ri(15, 39); b = ri(16, 49 - (a % 10)); if((a % 10) + (b % 10) < 10) b += 10 - ((a % 10) + (b % 10)); }
      else if(diff === "easy"){ a = ri(25, 68); b = ri(16, 59); if((a % 10) + (b % 10) < 10) b += 5; }
      else { a = ri(268, 789); b = ri(157, 698); }
      var ans = a + b;
      return trapMq(a + " + " + b + " = ?", ans,
        [ans - 10, ans + 10, ans - 1],
        [explainAdd(a, b).join("；")],
        "个位满十要向十位进1，忘记进位就会少10。",
        "个位相加满十了吗？记得进位！");
    },
    borrow:function(grade, diff, R){
      var a, b;
      if(grade <= 1 || (R && R <= 20)){ a = ri(11, 18); b = ri((a % 10) + 2, 9); }
      else if(grade === 2 || (R && R <= 50)){ a = ri(31, 49); b = ri(12, 28); if(b % 10 === 0) b += 2; if((a % 10) >= (b % 10)) a -= (a % 10) - ((b % 10) - 1); }
      else if(diff === "hard" && Math.random() < 0.5){
        a = pickOne([1000, 2000, 3000, 5000]); b = ri(268, 789);
      }else { a = ri(342, 945); b = ri(158, a - 120); if((a % 10) >= (b % 10)) b += (a % 10) - (b % 10) + 2; }
      var ans = a - b;
      /* classic wrong: subtract smaller digit from larger, per place */
      var wrong = 0, place = 1, aa = a, bb = b;
      while(aa > 0 || bb > 0){
        wrong += Math.abs((aa % 10) - (bb % 10)) * place;
        aa = Math.floor(aa / 10); bb = Math.floor(bb / 10); place *= 10;
      }
      return trapMq(a + " - " + b + " = ?", ans,
        [wrong, ans + 10, ans - 10],
        [explainSub(a, b).join("；")],
        "个位不够减要向十位借1，不能用大数减小数倒着减；借了1，十位要少1。",
        "个位够减吗？不够要借1，十位记得少1！");
    },
    zero:function(grade, diff){
      var n = ri(3, diff === "easy" ? 9 : grade <= 1 ? 20 : 96);
      /* 0×n waits for 二年级乘法， 0÷n for later grades */
      var type = pickOne(grade >= 3
        ? ["mul0", "div0", "minus0", "plus0", "selfMinus"]
        : grade === 2
          ? ["minus0", "plus0", "selfMinus", "mul0"]
          : ["minus0", "plus0", "selfMinus"]);
      if(type === "mul0")
        return trapMq("0 × " + n + " = ?", 0, [n, n + 1, 1],
          ["0乘任何数都得0"], "0乘任何数都得0，不是原来的数。",
          "想一想：0个" + n + "是多少？");
      if(type === "div0")
        return trapMq("0 ÷ " + n + " = ?", 0, [n, 1, n - 1],
          ["0除以任何非零数都得0"], "0除以任何非零数都得0。",
          "把0平均分，每份还是0。");
      if(type === "minus0")
        return trapMq(n + " - 0 = ?", n, [0, n - 1, n + 1],
          ["减去0就是什么也没拿走，还是" + n],
          "减去0，数不变，别答成0。", "拿走0个，还剩几个？");
      if(type === "plus0")
        return trapMq(n + " + 0 = ?", n, [0, n + 1, n - 1],
          ["加上0就是什么也没加，还是" + n],
          "加上0，数不变。", "加上0个，还是几个？");
      return trapMq(n + " - " + n + " = ?", 0, [n, 1, n - 1],
        ["全部拿走，一个也不剩，是0"],
        "一个数减它自己得0。", "全部拿走，还剩几个？");
    },
    zeroMid:function(grade, diff){
      if(Math.random() < 0.5){
        var a = ri(2, 9), b = ri(2, 9), c = ri(3, 9);
        var n = a * 100 + b; /* a0b */
        var ans = n * c;
        var wrong = (a * 10 + b) * c; /* dropped the zero */
        return trapMq(n + " × " + c + " = ?", ans,
          [wrong, ans - c * 10, ans + c],
          [b + "×" + c + "=" + b * c + "，0×" + c + "=0，"
            + a + "00×" + c + "=" + a * 100 * c,
           n + "×" + c + "=" + ans],
          "中间的0也要乘，0乘任何数得0，那一位要写0占位，不能把0丢掉。",
          "中间的0乘完是几？要写0占位！");
      }
      var d = ri(3, 9), q1 = ri(2, 9), q2 = ri(2, 9);
      var q = q1 * 100 + q2, dividend = q * d;
      return trapMq(dividend + " ÷ " + d + " = ?", q,
        [q1 * 10 + q2, q + 10, q - 10],
        ["想乘法：" + d + "×" + q + "=" + dividend,
         "商中间的0不能丢，要写0占位"],
        "商中间不够除要商0占位，丢掉0答案就小了10倍。",
        "商中间那一位不够除，要写几占位？");
    },
    unit:function(grade, diff){
      var n = ri(2, 9);
      var types = grade >= 5
        ? ["m3", "m2", "kg", "hour", "litre"]
        : grade >= 3 ? ["m2", "mCm", "kg", "hour", "dmCm"]
        : ["mCm", "dmCm", "hour"];
      var type = pickOne(types);
      if(type === "mCm")
        return trapMq(n + "米 = □厘米，□里填多少？", n * 100,
          [n * 10, n * 1000, n + 100],
          ["1米=100厘米", n + "×100=" + n * 100],
          "1米=100厘米，进率是100，不是10。",
          "1米是多少厘米？", "📏");
      if(type === "dmCm")
        return trapMq(n + "分米 = □厘米，□里填多少？", n * 10,
          [n * 100, n + 10, n],
          ["1分米=10厘米", n + "×10=" + n * 10],
          "1分米=10厘米，别和米到厘米的100混了。",
          "1分米是多少厘米？", "📏");
      if(type === "m2")
        return trapMq(n + "平方米 = □平方分米，□里填多少？", n * 100,
          [n * 10, n * 1000, n + 100],
          ["1平方米=100平方分米", n + "×100=" + n * 100],
          "面积单位相邻进率是100，不是长度的10。",
          "面积单位的进率是10还是100？", "🟦");
      if(type === "m3")
        return trapMq(n + "立方米 = □立方分米，□里填多少？", n * 1000,
          [n * 100, n * 10, n * 10000],
          ["1立方米=1000立方分米", n + "×1000=" + n * 1000],
          "体积单位相邻进率是1000，不是面积的100。",
          "体积单位的进率是多少？", "🧊");
      if(type === "kg")
        return trapMq(n + "千克 = □克，□里填多少？", n * 1000,
          [n * 100, n * 10, n + 1000],
          ["1千克=1000克", n + "×1000=" + n * 1000],
          "1千克=1000克，进率是1000。",
          "1千克是多少克？", "⚖️");
      if(type === "litre")
        return trapMq(n + "升 = □毫升，□里填多少？", n * 1000,
          [n * 100, n * 10, n + 1000],
          ["1升=1000毫升", n + "×1000=" + n * 1000],
          "1升=1000毫升，进率是1000。",
          "1升是多少毫升？", "🥛");
      return trapMq(n + "时 = □分，□里填多少？", n * 60,
        [n * 100, n * 10, n * 30],
        ["1时=60分", n + "×60=" + n * 60],
        "1时=60分，不是100分，时间进率是60。",
        "1时是多少分？", "🕐");
    },
    remainder:function(grade, diff){
      var type = pickOne(["boat", "maxRem", "calc"]);
      if(type === "boat"){
        var per = ri(4, 9), boats = ri(3, 8), rem = ri(1, per - 1);
        var people = per * (boats - 1) + rem;
        return trapMq(people + "人坐船，每条船坐" + per
            + "人，至少要几条船？", boats,
          [boats - 1, boats + 1, rem],
          [people + "÷" + per + "=" + (boats - 1) + "……余" + rem,
           "剩下" + rem + "人也要一条船，所以要" + boats + "条"],
          "有余数时，剩下的人也要一条船，用“进一法”，不能只写商。",
          "剩下的人还要不要船？", "⛵");
      }
      if(type === "maxRem"){
        var d = ri(4, 12);
        return trapMq("一个数除以" + d + "，余数最大是几？", d - 1,
          [d, d + 1, 1],
          ["余数要比除数小", "比" + d + "小的最大数是" + (d - 1)],
          "余数一定要比除数小，最大是除数减1，不能等于除数。",
          "余数和除数谁大？");
      }
      var b = ri(4, 9), q = ri(4, 12), r = ri(1, b - 1);
      var a = b * q + r;
      return trapMq(a + " ÷ " + b + "，余数是多少？", r,
        [b - r, q, r + 1 >= b ? r - 1 : r + 1],
        [b + "×" + q + "=" + b * q, a + "-" + b * q + "=" + r],
        "余数是分完剩下的，要比除数小；别把商当成余数。",
        "先想口诀，商是几？剩下的是余数。");
    },
    frac:function(grade, diff){
      var type = pickOne(grade >= 5
        ? ["addDiff", "cmpUnit", "addSame", "recip"]
        : ["cmpUnit", "addSame", "subSame"]);
      if(type === "cmpUnit"){
        var a = ri(2, 9), b = ri(2, 9);
        if(a === b) b++;
        var big = "1/" + Math.min(a, b), small = "1/" + Math.max(a, b);
        return trapMq("1/" + a + "和1/" + b + "，哪个大？", big,
          [small, "一样大", "比不出来"],
          ["平均分的份数越少，每份越大",
           "分母小的分数大，" + big + "大"],
          "分子都是1时，分母越大分数越小，别按分母大小直接比。",
          "分得份数越多，每份越大还是越小？", "🍰");
      }
      if(type === "addDiff"){
        var pairs = [[2, 3], [2, 5], [3, 4], [2, 7], [3, 5], [4, 5]];
        var p = pickOne(pairs);
        var ansN = p[0] + p[1], ansD = p[0] * p[1];
        return trapMq("1/" + p[0] + " + 1/" + p[1] + " = ?",
          ansN + "/" + ansD,
          ["2/" + (p[0] + p[1]), "1/" + ansD, ansN + "/" + (p[0] + p[1])],
          ["先通分：1/" + p[0] + "=" + p[1] + "/" + ansD
            + "，1/" + p[1] + "=" + p[0] + "/" + ansD,
           p[1] + "/" + ansD + "+" + p[0] + "/" + ansD
            + "=" + ansN + "/" + ansD],
          "异分母分数相加要先通分，分母不能直接相加。",
          "分母不同，先通分！", "🍰");
      }
      if(type === "recip"){
        var d = ri(3, 9), n = ri(2, d - 1), guardR = 0;
        while(gcd36(n, d) > 1 && guardR++ < 20){
          d = ri(3, 9); n = ri(2, d - 1);
        }
        return trapMq(n + "/" + d + "的倒数是多少？", d + "/" + n,
          [n + "/" + d, "1/" + n, d + "/" + (n + 1)],
          ["倒数是分子分母交换位置", n + "/" + d + "的倒数是" + d + "/" + n],
          "倒数要把分子和分母交换，别只改一个。",
          "分子分母交换位置。");
      }
      var dd = ri(5, 12), x = ri(1, dd - 3), y = ri(1, dd - x - 1);
      if(type === "subSame"){
        var total = x + y;
        return trapMq(total + "/" + dd + " - " + y + "/" + dd + " = ?",
          x + "/" + dd,
          [x + "/" + (dd - dd + 1), (total - y) + "/" + (dd * 2),
           (x + 1) + "/" + dd],
          ["分母不变，分子相减", total + "-" + y + "=" + x,
           "结果是" + x + "/" + dd],
          "同分母分数相减，分母不变，只减分子。",
          "分母变不变？", "🍰");
      }
      return trapMq(x + "/" + dd + " + " + y + "/" + dd + " = ?",
        (x + y) + "/" + dd,
        [(x + y) + "/" + (dd * 2), (x + y) + "/" + (dd + dd),
         (x + y + 1) + "/" + dd],
        ["分母不变，分子相加", x + "+" + y + "=" + (x + y),
         "结果是" + (x + y) + "/" + dd],
        "同分母分数相加，分母不变，只加分子；分母相加是常见错误。",
        "分母变不变？只加分子！", "🍰");
    },
    dec:function(grade, diff){
      var type = pickOne(["align", "mulPoint", "cmp"]);
      if(type === "align"){
        var a = ri(2, 9), b = ri(1, 9), c = ri(1, 9);
        var ans = a + b / 10 + c / 100;
        var wrong = a + (b + c) / 10; /* hundredths added as tenths */
        if(wrong === ans) wrong = ans + 0.1;
        return trapMq(dec2(a + b / 10) + " + " + dec2(c / 100) + " = ?",
          dec2(ans), [dec2(wrong), dec2(ans + 1), dec2(ans - c / 100)],
          ["小数点对齐，相同数位相加",
           dec2(a + b / 10) + "+" + dec2(c / 100) + "=" + dec2(ans)],
          "小数加法要小数点对齐，百分位不能和十分位直接加。",
          "小数点对齐了吗？");
      }
      if(type === "mulPoint"){
        var pairs = [[0.25, 4], [1.2, 3], [0.5, 6], [2.5, 4], [0.3, 7], [1.5, 6]];
        var p = pickOne(pairs);
        var prod = p[0] * p[1];
        return trapMq(dec2(p[0]) + " × " + p[1] + " = ?", dec2(prod),
          [dec2(prod * 10), dec2(prod / 10), dec2(p[0] + p[1])],
          ["先按整数乘，再点小数点",
           dec2(p[0]) + "×" + p[1] + "=" + dec2(prod)],
          "小数乘法算完要数清小数位数，点对小数点。",
          "积有几位小数？");
      }
      var x = ri(2, 9), y = ri(2, 8);
      var big = dec2(x + (y + 1) / 10), small = dec2(x + y / 100 + 0.09);
      /* x.(y+1) vs x.0(y+9)-ish: tenths digit decides */
      return trapMq(big + "和" + small + "，哪个大？", big,
        [small, "一样大", "比不出来"],
        ["先比整数部分，再比十分位",
         big + "的十分位更大，所以" + big + "大"],
        "比小数先看十分位，不能看小数位数多少，位数多不一定大。",
        "先比十分位！");
    },
    areaPerim:function(grade, diff){
      var l = ri(5, 15), w = ri(3, l - 2);
      var area = l * w, perim = (l + w) * 2;
      if(grade >= 5 && Math.random() < 0.4){
        var base = ri(4, 14) * 2, h = ri(3, 12);
        var tri = base * h / 2;
        return trapMq("三角形底" + base + "厘米、高" + h
            + "厘米，面积是多少平方厘米？", tri,
          [base * h, base + h, tri + h],
          ["三角形面积=底×高÷2",
           base + "×" + h + "÷2=" + tri + "平方厘米"],
          "三角形面积要除以2，忘记除以2是常见错误。",
          "三角形面积公式最后要除以几？", "🔺");
      }
      if(Math.random() < 0.5)
        return trapMq("长方形长" + l + "厘米、宽" + w
            + "厘米，面积是多少平方厘米？", area,
          [perim, l + w, area + w],
          ["面积=长×宽", l + "×" + w + "=" + area + "平方厘米"],
          "面积是长×宽；(长+宽)×2算的是周长，别混了。",
          "问的是面积还是周长？", "📐");
      return trapMq("长方形长" + l + "厘米、宽" + w
          + "厘米，周长是多少厘米？", perim,
        [area, l + w, perim + 2],
        ["周长=(长+宽)×2", "(" + l + "+" + w + ")×2=" + perim + "厘米"],
        "周长是围一圈的长度，要乘2；长×宽算的是面积。",
        "围一圈有几条长、几条宽？", "📐");
    },
    equation:function(grade, diff){
      var type = pickOne(grade >= 6
        ? ["minus", "plus", "times", "negMove", "twoStep"]
        : ["minus", "plus", "times", "twoStep"]);
      if(type === "minus"){
        var a = ri(4, 30), x = ri(5, 40);
        return trapMq("x - " + a + " = " + (x - a > 0 ? x - a : x)
            + "，x是多少？", x - a > 0 ? x : x + a,
          [x - a > 0 ? x - 2 * a : x - a, a, x + 1],
          ["x=" + (x - a > 0 ? x - a : x) + "+" + a
            + "=" + (x - a > 0 ? x : x + a)],
          "减法方程求x要用加法，移项要变号：x=右边+" + a + "。",
          "x减" + a + "，求x要加回来。");
      }
      if(type === "plus"){
        var a2 = ri(4, 30), x2 = ri(5, 40);
        return trapMq("x + " + a2 + " = " + (x2 + a2) + "，x是多少？", x2,
          [x2 + 2 * a2, a2, x2 + a2],
          ["x=" + (x2 + a2) + "-" + a2 + "=" + x2],
          "加法方程求x要用减法，移项要变号。",
          "x加" + a2 + "，求x要减回去。");
      }
      if(type === "times"){
        var a3 = ri(3, 9), x3 = ri(4, 15);
        return trapMq(a3 + "x = " + (a3 * x3) + "，x是多少？", x3,
          [a3 * x3 - a3, a3 * x3 + a3, a3],
          ["x=" + (a3 * x3) + "÷" + a3 + "=" + x3],
          a3 + "x是" + a3 + "乘x，求x要用除法，不是减法。",
          a3 + "x表示" + a3 + "乘x。");
      }
      if(type === "negMove"){
        var a4 = ri(3, 20), x4 = ri(5, 30);
        return trapMq("x + " + a4 + " = " + (x4 - a4) + "，x是多少？", x4 - 2 * a4,
          [x4, x4 - a4, -x4],
          ["x=" + (x4 - a4) + "-" + a4 + "=" + (x4 - 2 * a4)],
          "移项要变号：+" + a4 + "移到右边变成-" + a4 + "，结果可能是负数。",
          "移项变号了吗？");
      }
      var a5 = ri(2, 6), b5 = ri(3, 15), x5 = ri(4, 12);
      return trapMq(a5 + "x + " + b5 + " = " + (a5 * x5 + b5)
          + "，x是多少？", x5,
        [x5 + b5, (a5 * x5 + b5) / a5, x5 - 1],
        ["先移项：" + a5 + "x=" + (a5 * x5 + b5) + "-" + b5
          + "=" + a5 * x5,
         "再除以" + a5 + "：x=" + x5],
        "两步方程先移项变号，再除以系数，顺序不能反。",
        "先移项，再除以" + a5 + "。");
    },
    wordExtra:function(grade, diff, R){
      var name = pickOne(MATH_NAMES);
      /* hidden （几盒×每盒） and timesMore （几倍） need 乘法：
         二年级起才出现，一年级只练多余条件 */
      var type = pickOne(grade >= 2
        ? ["extra", "hidden", "timesMore"] : ["extra"]);
      if(type === "extra"){
        var a = ri(6, grade <= 1 || (R && R <= 20) ? 12 : 38),
            extra = ri(4, 25),
            c = grade <= 1 ? ri(3, Math.max(3, 20 - a)) : ri(3, 20);
        return trapMq(name + "有" + a + "支铅笔，教室里有" + extra
            + "张桌子，" + name + "又买了" + c + "支铅笔，现在有几支铅笔？",
          a + c, [a + extra + c, a + extra, c + extra],
          ["桌子的数量和问题无关，是多余条件",
           a + "+" + c + "=" + (a + c) + "支"],
          "题目里有多余条件，和问题无关的数字不要算进去。",
          "哪个数字和铅笔无关？", "✏️");
      }
      if(type === "hidden"){
        var per = ri(4, 9), boxes = ri(3, 8), used = ri(2, 15);
        var total = per * boxes;
        if(used >= total) used = total - 2;
        return trapMq("一盒糖有" + per + "块，买了" + boxes
            + "盒，吃掉" + used + "块，还剩几块？", total - used,
          [boxes - used > 0 ? boxes - used : total, total, per - used > 0 ? per - used : total + used],
          ["先算一共有几块：" + per + "×" + boxes + "=" + total,
           total + "-" + used + "=" + (total - used) + "块"],
          "“一共几块”是隐藏条件，要先乘出来再减。",
          "先算一共有几块糖。", "🍬");
      }
      var base = ri(4, 15), k = ri(2, 6), more = ri(2, 12);
      return trapMq("小红有" + base + "颗星星，小明的星星是小红的"
          + k + "倍还多" + more + "颗，小明有几颗？", base * k + more,
        [base * k, base + k + more, base * (k + more)],
        ["先算" + k + "倍：" + base + "×" + k + "=" + base * k,
         "再多" + more + "：" + base * k + "+" + more + "="
          + (base * k + more)],
        "“几倍还多几”要先乘倍数，再加多的部分，别漏掉最后一步。",
        "先算倍数，再加多的。", "⭐");
    },
    reverse:function(grade, diff, R){
      var cap = R || (grade <= 2 ? 20 : 90);
      /* □×几 is 乘法填空：二年级起才出现 */
      var type = pickOne(grade >= 2
        ? ["boxAdd", "boxSub", "boxMul", "compareRev"]
        : ["boxAdd", "boxSub", "compareRev"]);
      if(type === "boxAdd"){
        var x = grade <= 1 ? ri(3, 15) : ri(4, cap);
        var b = grade <= 1 ? ri(2, Math.max(2, 20 - x)) : ri(3, cap);
        return trapMq("□ + " + b + " = " + (x + b) + "，□里填多少？", x,
          [x + 2 * b, b, x + b],
          ["用减法想：□=" + (x + b) + "-" + b + "=" + x],
          "加法填空用减法想，别把两个数再加一遍。",
          "几加" + b + "等于" + (x + b) + "？");
      }
      if(type === "boxSub"){
        var a = grade <= 1 ? ri(11, 20) : ri(15, cap + 20);
        var x2 = ri(4, a - 5);
        return trapMq(a + " - □ = " + (a - x2) + "，□里填多少？", x2,
          [a + (a - x2), a - x2, x2 + 10],
          ["□=" + a + "-" + (a - x2) + "=" + x2],
          "被减数减方框等于差，方框=被减数-差。",
          a + "减几等于" + (a - x2) + "？");
      }
      if(type === "boxMul"){
        var m = ri(3, 9), x3 = ri(3, 12);
        return trapMq("□ × " + m + " = " + (x3 * m) + "，□里填多少？", x3,
          [x3 * m - m, x3 + m, m],
          ["用除法想：□=" + (x3 * m) + "÷" + m + "=" + x3],
          "乘法填空用除法想，想口诀。",
          "几乘" + m + "等于" + (x3 * m) + "？");
      }
      var red = grade <= 1 ? ri(5, 15) : ri(8, 40);
      var diffN = grade <= 1
        ? ri(2, Math.max(2, 20 - red)) : ri(3, 15);
      return trapMq("小明有" + (red + diffN) + "张贴纸，比小红多"
          + diffN + "张，小红有几张？", red,
        [red + 2 * diffN, diffN, red + diffN],
        ["小明比小红多，说明小红少",
         (red + diffN) + "-" + diffN + "=" + red + "张"],
        "“比小红多”说明小红更少，要用减法；看到“多”就加是常见错误。",
        "谁的贴纸少？", "⭐");
    },
    pattern:function(grade, diff){
      /* mulAdd （乘2再加1) waits until 乘法 is taught */
      var type = pickOne(grade >= 4
        ? ["growDiff", "square", "mulAdd", "alt"]
        : grade >= 2 ? ["growDiff", "alt", "mulAdd"]
        : ["growDiff", "alt"]);
      if(type === "growDiff"){
        var start = ri(2, 12), d = ri(2, 5);
        var seq = [start, start + d, start + 2 * d + 1,
          start + 3 * d + 3];
        var next = start + 4 * d + 6;
        return trapMq(seq.join("，") + "，下一个数是几？", next,
          [seq[3] + d, seq[3] + d + 2, next + 1],
          ["相邻差依次是" + d + "、" + (d + 1) + "、" + (d + 2)
            + "，下一个差是" + (d + 3),
           seq[3] + "+" + (d + 3) + "=" + next],
          "差也在变大，要看相邻两个数的差的规律，不能一直加同一个数。",
          "看看相邻数的差。", "🔢");
      }
      if(type === "square"){
        var n = ri(3, 7);
        var seq2 = [n * n, (n + 1) * (n + 1), (n + 2) * (n + 2)];
        var next2 = (n + 3) * (n + 3);
        return trapMq(seq2.join("，") + "，下一个数是几？", next2,
          [seq2[2] + (seq2[2] - seq2[1]), next2 - 1, next2 + 2],
          ["它们是" + n + "×" + n + "、" + (n + 1) + "×" + (n + 1)
            + "、" + (n + 2) + "×" + (n + 2),
           "下一个是" + (n + 3) + "×" + (n + 3) + "=" + next2],
          "这是平方数列，差越来越大，不能按固定差往后加。",
          "想想乘法：几乘几？", "🔢");
      }
      if(type === "mulAdd"){
        var s0 = ri(1, 5);
        var s1 = s0 * 2 + 1, s2 = s1 * 2 + 1, s3 = s2 * 2 + 1;
        return trapMq([s0, s1, s2].join("，") + "，下一个数是几？", s3,
          [s2 + (s2 - s1), s2 * 2, s3 + 1],
          ["规律是乘2再加1", s2 + "×2+1=" + s3],
          "规律是先乘2再加1，只乘2或只加固定数都不对。",
          "前一个数怎样变成后一个？", "🔢");
      }
      var a = ri(3, 15), up = ri(4, 9), down = ri(1, 3);
      var seq3 = [a, a + up, a + up - down, a + 2 * up - down];
      var next3 = a + 2 * up - 2 * down;
      return trapMq(seq3.join("，") + "，下一个数是几？", next3,
        [seq3[3] + up, seq3[3] - up, next3 + down],
        ["规律是加" + up + "、减" + down + "、加" + up
          + "，下一个减" + down,
         seq3[3] + "-" + down + "=" + next3],
        "加减交替的规律，要看清这一步是加还是减。",
        "这一步该加还是减？", "🔢");
    },
    logic:function(grade, diff){
      /* tree （植树， 间隔数用除法算） is not a 一年级 problem */
      var type = pickOne(grade >= 5
        ? ["queue", "tree", "chicken"]
        : grade >= 2 ? ["queue", "tree"] : ["queue"]);
      if(type === "queue"){
        var front = ri(4, 15), back = ri(4, 15);
        return trapMq("小朋友排队，从前面数小明排第" + front
            + "，从后面数排第" + back + "，一共有几个小朋友？",
          front + back - 1, [front + back, front + back + 1, Math.abs(front - back)],
          ["小明被数了两次，要减1",
           front + "+" + back + "-1=" + (front + back - 1)],
          "小明自己被数了两次，总人数要减1。",
          "小明被数了几次？", "🧒");
      }
      if(type === "tree"){
        var gap = pickOne([2, 4, 5, 10]), gaps = ri(4, 12);
        var len = gap * gaps;
        return trapMq("一条路长" + len + "米，每隔" + gap
            + "米种一棵树，两头都种，要种几棵？", gaps + 1,
          [gaps, gaps - 1, gaps + 2],
          ["间隔数=" + len + "÷" + gap + "=" + gaps,
           "两头都种，棵数=间隔数+1=" + (gaps + 1)],
          "植树问题两头都种时，棵数比间隔数多1。",
          "先数间隔，再想两头。", "🌳");
      }
      var rabbits = ri(2, 8), chickens = ri(3, 10);
      var heads = rabbits + chickens, legs = rabbits * 4 + chickens * 2;
      return trapMq("笼子里有鸡和兔共" + heads + "只，腿共" + legs
          + "条，兔有几只？", rabbits,
        [chickens, rabbits + 1, heads - rabbits + 1],
        ["假设全是鸡，腿有" + heads * 2 + "条",
         "多出" + (legs - heads * 2) + "条，每只兔多2条",
         "兔有" + (legs - heads * 2) + "÷2=" + rabbits + "只"],
        "鸡兔同笼先假设全是鸡，多出的腿除以2就是兔数。",
        "假设全是鸡，腿会多几条？", "🐰");
    },
    order:function(grade, diff){
      var a = ri(3, 15), b = ri(2, 9), c = ri(2, 9);
      if(Math.random() < 0.5)
        return trapMq(a + " + " + b + " × " + c + " = ?", a + b * c,
          [(a + b) * c, a + b + c, a * b + c],
          ["先乘除后加减：先算" + b + "×" + c + "=" + b * c,
           a + "+" + b * c + "=" + (a + b * c)],
          "没有括号时先算乘法，不能从左往右先算加法。",
          "先算乘法还是加法？");
      return trapMq(a + " × " + b + " - " + c + " = ?", a * b - c,
        [a * (b - c), a + b - c, a * b + c],
        ["先乘除后加减：先算" + a + "×" + b + "=" + a * b,
         a * b + "-" + c + "=" + (a * b - c)],
        "先算乘法再算减法。",
        "先算哪一步？");
    },
    percent:function(grade, diff){
      var type = pickOne(["discount", "increase", "compare"]);
      if(type === "discount"){
        var price = pickOne([50, 80, 100, 120, 200, 240]);
        var off = pickOne([8, 9, 7]);
        return trapMq("一件衣服原价" + price + "元，打" + off
            + "折后多少元？", price * off / 10,
          [price * (10 - off) / 10, price - off, price * off / 100],
          ["打" + off + "折就是按原价的" + off + "/10付钱",
           price + "×" + off + "/10=" + price * off / 10 + "元"],
          "打几折是付原价的十分之几，不是便宜了几折的钱数。",
          "打" + off + "折要付原价的几分之几？", "🏷️");
      }
      if(type === "increase"){
        var base = pickOne([50, 80, 100, 200]);
        return trapMq(base + "增加10%后是多少？", base * 11 / 10,
          [base + 10, base * 10 / 100, base - base / 10],
          ["增加10%是变成原来的110%",
           base + "×110%=" + base * 11 / 10],
          "增加10%不是加10，要先算出10%是多少。",
          base + "的10%是多少？");
      }
      var small = pickOne([40, 50, 80]), big = small * 5 / 4;
      return trapMq(big + "比" + small + "多百分之几？", "25%",
        ["20%", "125%", "5%"],
        ["多的部分是" + (big - small),
         (big - small) + "÷" + small + "=25%"],
        "“比谁多百分之几”要除以被比的数（" + small + "），不是除以大数。",
        "除以哪个数？", "📊");
    },
    ratio:function(grade, diff){
      var k = ri(2, 6), a = ri(2, 7), b = ri(3, 9);
      if(a === b) b++;
      var g = gcd36(a, b); a /= g; b /= g;
      return trapMq((a * k) + ":" + (b * k) + "化成最简整数比是？",
        a + ":" + b,
        [(a * k) + ":" + b, a + ":" + (b * k), b + ":" + a],
        ["比的前项和后项同时除以" + k,
         (a * k) + ":" + (b * k) + "=" + a + ":" + b],
        "化简比前项后项要同时除以同一个数，不能只除一个。",
        "前项后项同时除以几？");
    },
    neg:function(grade, diff){
      var a = ri(3, 20), b = ri(3, 20);
      var type = pickOne(["negPlus", "minusNeg", "negMinus"]);
      if(type === "negPlus")
        return trapMq("-" + a + " + " + b + " = ?", b - a,
          [a - b, -(a + b), a + b],
          ["在数轴上从-" + a + "向右走" + b + "格",
           "-" + a + "+" + b + "=" + (b - a)],
          "负数加正数，看谁的绝对值大，符号跟绝对值大的走。",
          "在数轴上想一想。");
      if(type === "minusNeg")
        return trapMq(a + " - (-" + b + ") = ?", a + b,
          [a - b, -(a + b), b - a],
          ["减去负数等于加上正数", a + "+" + b + "=" + (a + b)],
          "减负数变加正数，两个负号变加号。",
          "减去负数等于加上什么？");
      return trapMq("-" + a + " - " + b + " = ?", -(a + b),
        [b - a, a - b, a + b],
        ["在数轴上从-" + a + "再向左走" + b + "格",
         "-" + a + "-" + b + "=" + (-(a + b))],
        "负数再减正数，变得更小，结果还是负数。",
        "在数轴上向左还是向右？");
    }
  };
  mathTrapPool = function mathTrapPool(grade, diff){
    var pool;
    if(grade <= 1) pool = ["carry", "borrow", "zero", "reverse",
      "wordExtra", "pattern", "logic"];
    else if(grade === 2) pool = ["carry", "borrow", "zero", "reverse",
      "wordExtra", "pattern", "logic", "unit", "remainder", "order"];
    else if(grade <= 4) pool = ["carry", "borrow", "zero", "zeroMid",
      "unit", "remainder", "frac", "areaPerim", "wordExtra",
      "reverse", "pattern", "logic", "order", "dec"];
    else if(grade === 5) pool = ["dec", "frac", "areaPerim",
      "equation", "unit", "wordExtra", "pattern", "logic",
      "percent", "order", "zeroMid", "carry", "borrow"];
    else pool = ["equation", "percent", "ratio", "frac", "dec",
      "areaPerim", "logic", "pattern", "unit", "neg", "wordExtra"];
    if(diff === "easy")
      pool = pool.filter(function(t){
        return ["zeroMid", "equation", "percent", "ratio", "neg",
          "logic"].indexOf(t) < 0;
      });
    return pool;
  };

  genMathTrapQ = function genMathTrapQ(grade, diff, R){
    var pool = mathTrapPool(grade, diff);
    for(var i = 0; i < 20; i++){
      var q = MATH_TRAPS[pickOne(pool)](grade, diff, R);
      if(q && q.choices.length === 4
          && q.choices.indexOf(q.answer) > -1) return q;
    }
    return MATH_TRAPS.zero(grade, diff, R);
  };

  buildMathTrapItems = function buildMathTrapItems(grade, diff, count){
    var items = [], seen = {}, tries = 0;
    while(items.length < count && tries < 200){
      tries++;
      var q = genMathTrapQ(grade, diff);
      var key = q.text + "|" + q.answer;
      if(seen[key]) continue;
      seen[key] = 1; items.push(q);
    }
    return items;
  };


  /* grade is the lesson's own grade (default 一年级）: it, not
     the difficulty, decides which operations may appear — a
     一年级 lesson on Default/Hard must never draw 二年级
     乘除 traps or word problems. Lessons whose topic starts
     in 二年级 pass grade 2 explicitly. */
  buildMathItems = function buildMathItems(topicGen, exclude, diff, grade){
    grade = grade || 1;
    var R = mathRange(diff);
    /* more interaction: Default/Hard lessons run 12 questions
       (8 topic + 4 mixed/traps); Easy stays at 10 */
    var totalQ = diff === "easy" ? 10 : 12;
    var topicQ = totalQ - 3 - (diff === "easy" ? 0 : 1);
    var items = [], seen = {}, tries = 0;
    function add(q){
      var key = q.text + "|" + q.answer;
      if(seen[key]) return false;
      seen[key] = 1; items.push(q); return true;
    }
    while(items.length < topicQ && tries < 140){
      tries++; add(topicGen(R, diff, grade));
    }
    var mix = [];
    /* error-prone traps ride along in every lesson: 1 in Easy /
       Default, 2 in Hard, distractors are the classic mistakes */
    var trapCount = diff === "hard" ? 2 : 1;
    tries = 0;
    while(mix.length < trapCount && tries < 60){
      tries++;
      var tq = genMathTrapQ(grade, diff, R);
      var tkey = tq.text + "|" + tq.answer;
      if(!seen[tkey]){ seen[tkey] = 1; mix.push(tq); }
    }
    tries = 0;
    while(mix.length < totalQ - topicQ && tries < 140){
      tries++;
      var q = mathMixQ(R, diff, exclude, grade);
      var key = q.text + "|" + q.answer;
      if(!seen[key]){ seen[key] = 1; mix.push(q); }
    }
    /* small topic pools (e.g. perimeter within 10) may not reach
       7 unique questions: top up with interspersed practice */
    tries = 0;
    while(items.length + mix.length < totalQ && tries < 220){
      tries++;
      var extra = mathMixQ(R, diff, exclude, grade);
      var ekey = extra.text + "|" + extra.answer;
      if(!seen[ekey]){ seen[ekey] = 1; mix.push(extra); }
    }
    tries = 0;
    while(items.length + mix.length < totalQ && tries < 60){
      tries++; mix.push(topicGen(R, diff, grade)); /* last resort: repeats */
    }
    /* first question is always on-topic, the rest are shuffled
       so word problems, shapes and units pop up along the way */
    var rest = shuffle(items.slice(1).concat(mix));
    return [items[0]].concat(rest).slice(0, totalQ);
  };

  /* ---------- grades 3-6 math generators （沪教版三至六年级） ----------
     Each topic generates fresh questions every attempt (math stars
     never decay on repeats). Difficulty scales the number range
     within the grade: Easy smaller numbers, Hard bigger / two-step.
     Same mq() question shape as grades 1-2. */
  d36 = function d36(diff, e, m, h){
    return diff === "easy" ? e : diff === "hard" ? h : m;
  };

  r2 = function r2(v){ return Math.round(v * 100) / 100; };

  decFmt = function decFmt(v){
    v = r2(v);
    return String(v);
  };

  mqN = function mqN(text, value, explain, pic){
    return mq({text:text, big:/^[0-9]/.test(text) && text.length < 22,
      value:r2(value), explain:explain, pic:pic || ""});
  };

  mqC = function mqC(text, answer, choices, explain, pic, aliases){
    var seen = {}, out = [];
    [answer].concat(choices).forEach(function(c){
      c = String(c);
      if(!seen[c]){ seen[c] = 1; out.push(c); }
    });
    var extra = 2;
    while(out.length < 4){ out.push(String(extra++)); }
    return mq({text:text, answer:String(answer),
      choices:shuffle(out.slice(0, 4)), explain:explain,
      pic:pic || "", voiceAliases:aliases || null,
      speak:text + "点一个答案，或者说出来！"});
  };

  poolQ = function poolQ(pool){
    var it = pickOne(pool);
    return mqC(it[0], it[1], it[2], it[3], it[4] || "");
  };

  gcd36 = function gcd36(a, b){ while(b){ var t = a % b; a = b; b = t; } return a; };

  isPrime36 = function isPrime36(n){
    if(n < 2) return false;
    for(var i = 2; i * i <= n; i++) if(n % i === 0) return false;
    return true;
  };

  negMq = function negMq(text, value, explain){
    var q = mq({text:text, big:true, value:value, explain:explain,
      choices:shuffle([String(value), String(-value),
        String(value + 1), String(value - 1), String(value + 2)]
        .filter(function(v, i, arr){ return arr.indexOf(v) === i; })
        .slice(0, 4))});
    q.answer = String(value);
    q.matchVoice = function(t){
      var v = parseSpokenNumber(t);
      if(v === null) return null;
      if(/负|-/.test(String(t))) v = -Math.abs(v);
      return v;
    };
    return q;
  };


  fracQ = function fracQ(text, n, d, cands, explain){
    /* drop any candidate equal in VALUE to the answer or to an
       earlier candidate (4/24 next to answer 1/6, 4/8 next to
       6/12): string dedupe alone left two-answer questions */
    var seenVals = [[n, d]], out = [n + "/" + d];
    cands.forEach(function(c){
      var m = /^(\d+)\/(\d+)$/.exec(String(c));
      if(!m) return;
      var cn = Number(m[1]), cd = Number(m[2]);
      if(cd > 0 && !fracValueSeen(seenVals, cn, cd)){
        seenVals.push([cn, cd]); out.push(cn + "/" + cd);
      }
    });
    var k = 1;
    while(out.length < 4){
      [[n + k, d], [n, d + k], [n + k, d + k]].forEach(function(c){
        if(out.length < 4 && c[0] > 0 && c[1] > 0
            && !fracValueSeen(seenVals, c[0], c[1])){
          seenVals.push(c); out.push(c[0] + "/" + c[1]);
        }
      });
      k++;
    }
    return mq({text:text, big:true, frac:{n:n, d:d},
      choices:shuffle(out.slice(0, 4)), explain:explain});
  };

  var GEN36 = {
    addBig:function(diff){
      var hi = d36(diff, 500, 3000, 9000);
      var a = ri(120, hi), b = ri(110, hi);
      return mqN(a + " + " + b + " = ?", a + b, explainAdd(a, b));
    },
    subBig:function(diff){
      var hi = d36(diff, 600, 4000, 9500);
      var a = ri(300, hi), b = ri(110, a - 50);
      return mqN(a + " - " + b + " = ?", a - b, explainSub(a, b));
    },
    mul1x2:function(diff){
      var a = ri(12, d36(diff, 49, 79, 99)), b = ri(3, 9);
      return mqN(a + " × " + b + " = ?", a * b,
        ["把" + a + "拆成" + (Math.floor(a / 10) * 10) + "和" + (a % 10),
         Math.floor(a / 10) * 10 + "×" + b + "=" + Math.floor(a / 10) * 10 * b,
         (a % 10) + "×" + b + "=" + (a % 10) * b,
         a + "×" + b + "=" + a * b]);
    },
    mul1x3:function(diff){
      var a = ri(102, d36(diff, 399, 699, 999)), b = ri(3, 9);
      return mqN(a + " × " + b + " = ?", a * b,
        ["从个位乘起，一位一位乘",
         a + "×" + b + "=" + a * b]);
    },
    mulTens:function(diff){
      var base = ri(2, 9), zeros = pickOne(diff === "easy" ? [10, 100] : [10, 100, 1000]);
      var b = ri(3, 9), a = base * zeros;
      return mqN(a + " × " + b + " = ?", a * b,
        ["先算" + base + "×" + b + "=" + base * b,
         "再添上" + String(zeros).length + "个0中的" + (String(zeros).length - 1) + "个0",
         a + "×" + b + "=" + a * b]);
    },
    div1x2:function(diff){
      var b = ri(2, 9), q = ri(11, d36(diff, 29, 49, 99));
      return mqN((b * q) + " ÷ " + b + " = ?", q,
        ["想乘法：" + b + "×" + q + "=" + b * q,
         (b * q) + "÷" + b + "=" + q]);
    },
    div1x3:function(diff){
      var b = ri(2, 9), q = ri(101, d36(diff, 299, 499, 999));
      return mqN((b * q) + " ÷ " + b + " = ?", q,
        ["从百位除起，一位一位除",
         "想乘法：" + b + "×" + q + "=" + b * q,
         (b * q) + "÷" + b + "=" + q]);
    },
    divRem:function(diff){
      var b = ri(3, 9), q = ri(4, d36(diff, 12, 30, 60));
      var r = ri(1, b - 1), a = b * q + r;
      if(Math.random() < 0.5)
        return mqN(a + " ÷ " + b + "，余数是多少？", r,
          [b + "×" + q + "=" + b * q, a + "-" + b * q + "=" + r,
           "余数" + r + "比除数" + b + "小"]);
      return mqN(a + " ÷ " + b + "，商是多少？", q,
        [b + "×" + q + "=" + b * q, "余数是" + r,
         a + "÷" + b + "=" + q + "……余" + r]);
    },
    times:function(diff){
      var a = ri(3, 12), k = ri(3, d36(diff, 6, 9, 15));
      if(Math.random() < 0.5)
        return mqN((a * k) + "是" + a + "的几倍？", k,
          ["求几倍用除法", (a * k) + "÷" + a + "=" + k]);
      return mqN(a + "的" + k + "倍是多少？", a * k,
        ["求几倍是多少用乘法", a + "×" + k + "=" + a * k]);
    },
    perim:function(diff){
      var l = ri(4, d36(diff, 10, 20, 40)), w = ri(3, l - 1);
      if(Math.random() < 0.4){
        var s = ri(3, d36(diff, 10, 20, 40));
        return mqN("正方形边长" + s + "厘米，周长是多少厘米？", s * 4,
          ["正方形周长=边长×4", s + "×4=" + s * 4 + "厘米"], "⬛");
      }
      return mqN("长方形长" + l + "厘米、宽" + w + "厘米，周长是多少厘米？",
        (l + w) * 2,
        ["长方形周长=（长+宽）×2",
         "(" + l + "+" + w + ")×2=" + (l + w) * 2 + "厘米"], "📐");
    },
    perimWord:function(diff){
      var s = ri(4, d36(diff, 12, 25, 50));
      var type = pickOne(["fence", "wall", "wire"]);
      if(type === "wall")
        return mqN("正方形花坛边长" + s + "米，一面靠墙，围篱笆要多少米？",
          s * 3, ["靠墙只围三条边", s + "×3=" + s * 3 + "米"], "🏡");
      if(type === "wire")
        return mqN("用铁丝围一个边长" + s + "厘米的正方形，要铁丝多少厘米？",
          s * 4, ["铁丝长就是正方形周长", s + "×4=" + s * 4 + "厘米"], "⬛");
      return mqN("长方形菜地长" + (s + 3) + "米、宽" + s + "米，围一圈篱笆要多少米？",
        (s + 3 + s) * 2,
        ["篱笆长就是长方形周长",
         "(" + (s + 3) + "+" + s + ")×2=" + (2 * s + 3) * 2 + "米"], "🏡");
    },
    fracIntro:function(diff){
      var d = ri(2, d36(diff, 6, 10, 12));
      var type = pickOne(["part", "den", "num"]);
      if(type === "den")
        return mqN("分数1/" + d + "的分母是多少？", d,
          ["分母写在分数线下面", "1/" + d + "的分母是" + d]);
      if(type === "num")
        return mqN("把一个蛋糕平均分成" + d + "份，每份是它的几分之几？分子是多少？",
          1, ["每份是1/" + d, "分子是1"], "🍰");
      return mq({text:"把一个整体平均分成" + d + "份，取其中1份，用分数表示是？",
        frac:{n:1, d:d}, pic:"🍰",
        explain:["平均分成" + d + "份，每份是1/" + d]});
    },
    fracPart:function(diff){
      var d = ri(3, d36(diff, 8, 12, 20)), n = ri(2, d - 1), gP = 0;
      while(gcd36(n, d) > 1 && gP++ < 30){
        d = ri(3, d36(diff, 8, 12, 20)); n = ri(2, d - 1);
      }
      return mq({text:"把一条绳子平均分成" + d + "份，取其中" + n
          + "份，是这条绳子的几分之几？",
        frac:{n:n, d:d}, pic:"🪢",
        explain:["分母是平均分的份数" + d, "分子是取的份数" + n,
          "是" + n + "/" + d]});
    },
    fracCmp:function(diff){
      var d = ri(4, 12), a = ri(1, d - 1), b = ri(1, d - 1);
      if(a === b) b = b % (d - 1) + 1;
      if(Math.random() < 0.5){
        var big = Math.max(a, b) + "/" + d;
        return mqC(a + "/" + d + "和" + b + "/" + d + "，哪个大？", big,
          [Math.min(a, b) + "/" + d, "一样大", "比不出来"],
          ["分母相同，分子大的分数大", big + "大"]);
      }
      var n = ri(1, 5), d1 = ri(2, 9), d2 = ri(2, 9);
      if(d1 === d2) d2++;
      var big2 = n + "/" + Math.min(d1, d2);
      return mqC(n + "/" + d1 + "和" + n + "/" + d2 + "，哪个大？", big2,
        [n + "/" + Math.max(d1, d2), "一样大", "比不出来"],
        ["分子相同，分母小的分数大", big2 + "大"]);
    },
    fracAddSub:function(diff){
      var d = ri(4, d36(diff, 9, 12, 20));
      var a = ri(1, d - 2), b = ri(1, d - a - 1), gA = 0;
      while((gcd36(a, d) > 1 || gcd36(b, d) > 1
          || gcd36(a + b, d) > 1) && gA++ < 40){
        d = ri(4, d36(diff, 9, 12, 20));
        a = ri(1, d - 2); b = ri(1, d - a - 1);
      }
      if(Math.random() < 0.5)
        return mq({text:a + "/" + d + " + " + b + "/" + d + " = ?",
          big:true, frac:{n:a + b, d:d},
          explain:["分母不变，分子相加", a + "+" + b + "=" + (a + b),
            a + "/" + d + "+" + b + "/" + d + "=" + (a + b) + "/" + d]});
      var c = a + b;
      return mq({text:c + "/" + d + " - " + b + "/" + d + " = ?",
        big:true, frac:{n:a, d:d},
        explain:["分母不变，分子相减", c + "-" + b + "=" + a,
          c + "/" + d + "-" + b + "/" + d + "=" + a + "/" + d]});
    },
    mul2x2:function(diff){
      var a = ri(12, d36(diff, 39, 69, 99)), b = ri(11, d36(diff, 29, 49, 99));
      return mqN(a + " × " + b + " = ?", a * b,
        ["把" + b + "拆成" + (Math.floor(b / 10) * 10) + "和" + (b % 10),
         a + "×" + Math.floor(b / 10) * 10 + "=" + a * Math.floor(b / 10) * 10,
         a + "×" + (b % 10) + "=" + a * (b % 10),
         a + "×" + b + "=" + a * b]);
    },
    mul3x2:function(diff){
      var a = ri(102, d36(diff, 399, 699, 999)), b = ri(11, d36(diff, 29, 49, 99));
      return mqN(a + " × " + b + " = ?", a * b,
        [a + "×" + (b % 10) + "=" + a * (b % 10),
         a + "×" + Math.floor(b / 10) * 10 + "=" + a * Math.floor(b / 10) * 10,
         "相加得" + a * b]);
    },
    divTens:function(diff){
      var b = ri(2, 9), q = ri(2, 9), zeros = pickOne([10, 100]);
      var a = b * q * zeros;
      return mqN(a + " ÷ " + b + " = ?", q * zeros,
        ["先算" + (b * q) + "÷" + b + "=" + q,
         "再添" + (String(zeros).length - 1) + "个0",
         a + "÷" + b + "=" + q * zeros]);
    },
    div2x3:function(diff){
      var b = ri(11, d36(diff, 29, 49, 99)), q = ri(11, d36(diff, 29, 49, 99));
      return mqN((b * q) + " ÷ " + b + " = ?", q,
        ["想乘法：" + b + "×" + q + "=" + b * q,
         (b * q) + "÷" + b + "=" + q]);
    },
    divZero:function(diff){
      var b = ri(2, 9), q = ri(1, 9) * 100 + ri(1, 9);
      if(diff !== "easy" && Math.random() < 0.5)
        q = ri(1, 9) * 10 + 0;
      return mqN((b * q) + " ÷ " + b + " = ?", q,
        ["哪一位不够除，就在那一位商0",
         "想乘法：" + b + "×" + q + "=" + b * q,
         (b * q) + "÷" + b + "=" + q]);
    },
    date:function(diff){
      return poolQ([
        ["一年有几个月？", "12", ["10", "11", "13"], ["一年有12个月"]],
        ["大月有几天？", "31", ["30", "29", "28"], ["大月31天"]],
        ["小月有几天？", "30", ["31", "29", "28"], ["小月30天"]],
        ["平年2月有几天？", "28", ["29", "30", "31"], ["平年2月28天"]],
        ["闰年2月有几天？", "29", ["28", "30", "31"], ["闰年2月29天"]],
        ["平年全年有几天？", "365", ["366", "360", "354"], ["平年全年365天"]],
        ["闰年全年有几天？", "366", ["365", "360", "364"], ["闰年全年366天"]],
        ["哪个月是大月？", "8月", ["4月", "6月", "9月"], ["一三五七八十腊，三十一天永不差"]],
        ["哪个月是小月？", "6月", ["1月", "3月", "12月"], ["四六九冬三十天"]],
        ["一个星期有几天？", "7", ["5", "6", "8"], ["一个星期7天"]]
      ]);
    },
    time24:function(diff){
      var h = ri(1, 11);
      if(Math.random() < 0.5)
        return mqN("下午" + h + "时，用24时计时法是几时？", h + 12,
          ["下午的时间加12", h + "+12=" + (h + 12)]);
      return mqN((h + 12) + "时是下午几时？", h,
        ["24时计时法减12", (h + 12) + "-12=" + h]);
    },
    areaIntro:function(diff){
      var rows = ri(2, 5), cols = ri(3, 8);
      return mqN("一个图形每行" + cols + "个方格，有" + rows
          + "行，面积是多少个方格？", rows * cols,
        ["数方格：" + cols + "×" + rows + "=" + rows * cols], "🟦");
    },
    areaRect:function(diff){
      var l = ri(4, d36(diff, 12, 25, 60)), w = ri(3, l - 1);
      return mqN("长方形长" + l + "厘米、宽" + w + "厘米，面积是多少平方厘米？",
        l * w, ["长方形面积=长×宽", l + "×" + w + "=" + l * w + "平方厘米"], "📐");
    },
    areaSquare:function(diff){
      var s = ri(3, d36(diff, 12, 25, 60));
      return mqN("正方形边长" + s + "厘米，面积是多少平方厘米？", s * s,
        ["正方形面积=边长×边长", s + "×" + s + "=" + s * s + "平方厘米"], "⬛");
    },
    areaUnit:function(diff){
      var n = ri(2, 9);
      var type = pickOne(["m2dm", "dm2cm", "cm2dm", "dm2m"]);
      if(type === "m2dm")
        return mqN(n + "平方米 = □平方分米，□里填多少？", n * 100,
          ["1平方米=100平方分米", n + "×100=" + n * 100], "🔄");
      if(type === "dm2cm")
        return mqN(n + "平方分米 = □平方厘米，□里填多少？", n * 100,
          ["1平方分米=100平方厘米", n + "×100=" + n * 100], "🔄");
      if(type === "cm2dm")
        return mqN((n * 100) + "平方厘米 = □平方分米，□里填多少？", n,
          ["100平方厘米=1平方分米", (n * 100) + "÷100=" + n], "🔄");
      return mqN((n * 100) + "平方分米 = □平方米，□里填多少？", n,
        ["100平方分米=1平方米", (n * 100) + "÷100=" + n], "🔄");
    },
    barChart:function(diff){
      var items = [["苹果", ri(5, 30)], ["香蕉", ri(5, 30)],
        ["橘子", ri(5, 30)], ["葡萄", ri(5, 30)]];
      var desc = items.map(function(x){ return x[0] + x[1] + "个"; }).join("，");
      var type = pickOne(["most", "total", "diff"]);
      if(type === "most"){
        var best = items.slice().sort(function(x, y){ return y[1] - x[1]; })[0];
        return mqC("统计图：" + desc + "。哪种水果最多？", best[0],
          items.filter(function(x){ return x[0] !== best[0]; })
            .map(function(x){ return x[0]; }),
          ["直条最长的数量最多", best[0] + "有" + best[1] + "个，最多"], "📊");
      }
      if(type === "total"){
        var total = items.reduce(function(s, x){ return s + x[1]; }, 0);
        return mqN("统计图：" + desc + "。一共有多少个水果？", total,
          ["把四种水果的数量加起来", "一共" + total + "个"], "📊");
      }
      var sorted = items.slice().sort(function(x, y){ return y[1] - x[1]; });
      return mqN("统计图：" + desc + "。最多的比最少的多多少个？",
        sorted[0][1] - sorted[3][1],
        ["最多" + sorted[0][1] + "个，最少" + sorted[3][1] + "个",
         sorted[0][1] + "-" + sorted[3][1] + "="
           + (sorted[0][1] - sorted[3][1])], "📊");
    },
    bigNum:function(diff){
      var places = [["个", 1], ["十", 10], ["百", 100], ["千", 1000],
        ["万", 10000], ["十万", 100000], ["百万", 1000000], ["千万", 10000000]];
      var p = pickOne(places.slice(0, d36(diff, 5, 7, 8)));
      if(Math.random() < 0.5)
        return mqN("10个" + p[0] + "是多少？", p[1] * 10,
          ["相邻计数单位进率是10", "10个" + p[0] + "是" + p[1] * 10]);
      var digit = ri(2, 9);
      var num = digit * p[1] + ri(0, p[1] - 1);
      return mqN(num + "中，数字" + digit + "表示多少？", digit * p[1],
        [digit + "在" + p[0] + "位上", "表示" + digit * p[1]]);
    },
    bigRead:function(diff){
      var wan = ri(11, d36(diff, 99, 999, 9999));
      return mqN(wan + "万写作多少？", wan * 10000,
        [wan + "万就是" + wan + "个一万", wan + "万=" + wan * 10000]);
    },
    bigCmp:function(diff){
      var n = ri(11, 999);
      if(Math.random() < 0.5)
        return mqN((n * 10000) + "改写成用万作单位是多少万？", n,
          ["去掉末尾4个0", (n * 10000) + "=" + n + "万"]);
      var a = ri(10000, 999999), b = ri(10000, 999999);
      if(a === b) b++;
      var big = Math.max(a, b);
      return mqC(a + "和" + b + "，哪个大？", String(big),
        [String(Math.min(a, b)), "一样大", "比不出来"],
        ["先比位数，再从高位比起", big + "大"]);
    },
    roundNum:function(diff){
      var wan = ri(11, 98), qian = ri(0, 9);
      var num = wan * 10000 + qian * 1000 + ri(0, 999);
      var ans = qian >= 5 ? wan + 1 : wan;
      return mqN(num + "四舍五入到万位，约是多少万？", ans,
        ["看千位是" + qian, qian >= 5 ? "大于或等于5，向万位进1" : "小于5，舍去",
         "约是" + ans + "万"]);
    },
    addLaw:function(diff){
      var a = ri(15, 85), c = 100 - a, b = ri(20, 90);
      return mqN(a + " + " + b + " + " + c + " = ?", 100 + b,
        ["先算" + a + "+" + c + "=100", "再算100+" + b + "=" + (100 + b)]);
    },
    mulLaw:function(diff){
      if(Math.random() < 0.5){
        var n = ri(11, 49);
        return mqN("25 × " + n + " × 4 = ?", 100 * n,
          ["先算25×4=100", "再算100×" + n + "=" + 100 * n]);
      }
      var a = ri(11, 49), b = ri(3, 9);
      return mqN("(100 + " + a + ") × " + b + " = ?", (100 + a) * b,
        ["乘法分配律：100×" + b + "+" + a + "×" + b,
         100 * b + "+" + a * b + "=" + (100 + a) * b]);
    },
    mixedInt:function(diff){
      var a = ri(3, 30), b = ri(3, 12), c = ri(3, 12);
      var type = pickOne(["addMul", "subDiv", "bracket"]);
      if(type === "addMul")
        return mqN(a + " + " + b + " × " + c + " = ?", a + b * c,
          ["先算乘法" + b + "×" + c + "=" + b * c,
           "再算" + a + "+" + b * c + "=" + (a + b * c)]);
      if(type === "subDiv"){
        var d = b * c;
        return mqN((a + d) + " - " + d + " ÷ " + b + " = ?", a + d - c,
          ["先算除法" + d + "÷" + b + "=" + c,
           "再算" + (a + d) + "-" + c + "=" + (a + d - c)]);
      }
      return mqN("(" + a + " + " + b + ") × " + c + " = ?", (a + b) * c,
        ["先算括号" + a + "+" + b + "=" + (a + b),
         "再算" + (a + b) + "×" + c + "=" + (a + b) * c]);
    },
    lineAngle:function(diff){
      return poolQ([
        ["线段有几个端点？", "2", ["0", "1", "3"], ["线段有两个端点"]],
        ["射线有几个端点？", "1", ["0", "2", "3"], ["射线有一个端点"]],
        ["直线有几个端点？", "0", ["1", "2", "3"], ["直线没有端点"]],
        ["哪种线可以量出长度？", "线段", ["射线", "直线", "都不能"], ["线段有两个端点，可以量长度"]],
        ["手电筒的光线可以看作什么？", "射线", ["线段", "直线", "曲线"], ["光线从一点出发，向一方无限延伸，是射线"]]
      ]);
    },
    angleMeasure:function(diff){
      var type = pickOne(["right", "flat", "round", "kind", "sum"]);
      if(type === "right")
        return mqN("直角是多少度？", 90, ["直角是90度"], "📐");
      if(type === "flat")
        return mqN("平角是多少度？", 180, ["平角是180度"], "📐");
      if(type === "round")
        return mqN("周角是多少度？", 360, ["周角是360度"], "📐");
      if(type === "sum"){
        var a = ri(20, 70);
        return mqN("一个角是" + a + "度，它和直角合起来是多少度？", a + 90,
          ["直角90度", a + "+90=" + (a + 90)]);
      }
      var deg = pickOne([30, 45, 60, 90, 120, 150]);
      var kind = deg < 90 ? "锐角" : deg === 90 ? "直角" : "钝角";
      return mqC(deg + "度的角是什么角？", kind,
        ["锐角", "直角", "钝角"].filter(function(x){ return x !== kind; })
          .concat(["平角"]),
        [deg < 90 ? "小于90度是锐角" : deg === 90 ? "等于90度是直角" : "大于90度小于180度是钝角"]);
    },
    parallel:function(diff){
      return poolQ([
        ["同一平面内，两条直线的位置关系有几种？", "相交或平行", ["只有相交", "只有平行", "三种"], ["同一平面内两条直线要么相交，要么平行"]],
        ["两条直线相交成直角时，它们互相什么？", "垂直", ["平行", "重合", "相离"], ["相交成直角叫互相垂直"]],
        ["铁轨的两条钢轨互相什么？", "平行", ["垂直", "相交", "重合"], ["钢轨永不相交，互相平行"]],
        ["正方形的对边互相什么？", "平行", ["垂直", "相交", "重合"], ["正方形对边平行，邻边垂直"]],
        ["正方形的邻边互相什么？", "垂直", ["平行", "相离", "重合"], ["正方形邻边相交成直角，互相垂直"]]
      ]);
    },
    decMean:function(diff){
      var n = ri(1, 9);
      if(Math.random() < 0.5)
        return mqC(n + "/10用小数表示是？", "0." + n,
          ["0.0" + n, String(n), String(n * 10)],
          ["分母是10的分数写成一位小数", n + "/10=0." + n]);
      var m = ri(11, 99);
      return mqC(m + "/100用小数表示是？", "0." + m,
        ["0.0" + m, String(m), String(m * 10)],
        ["分母是100的分数写成两位小数", m + "/100=0." + m]);
    },
    decRead:function(diff){
      var a = ri(1, 9), b = ri(1, 9), c = ri(1, 9);
      var type = pickOne(["tenth", "hundredth", "int"]);
      if(type === "tenth")
        return mqN(a + "." + b + c + "中，十分位上的数字是几？", b,
          ["小数点右边第一位是十分位", "十分位上是" + b]);
      if(type === "hundredth")
        return mqN(a + "." + b + c + "中，百分位上的数字是几？", c,
          ["小数点右边第二位是百分位", "百分位上是" + c]);
      return mqN(a + "." + b + c + "的整数部分是几？", a,
        ["小数点左边是整数部分", "整数部分是" + a]);
    },
    decCmp:function(diff){
      var a = ri(11, 99) / 10, b = ri(11, 99) / 10;
      if(a === b) b = r2(b + 0.1);
      var big = Math.max(a, b);
      return mqC(decFmt(a) + "和" + decFmt(b) + "，哪个大？", decFmt(big),
        [decFmt(Math.min(a, b)), "一样大", "比不出来"],
        ["先比整数部分，再比十分位", decFmt(big) + "大"]);
    },
    decAdd:function(diff){
      var a = ri(11, d36(diff, 99, 499, 999)) / 10;
      var b = ri(11, d36(diff, 99, 499, 999)) / 10;
      return mqN(decFmt(a) + " + " + decFmt(b) + " = ?", a + b,
        ["小数点对齐，相同数位相加",
         decFmt(a) + "+" + decFmt(b) + "=" + decFmt(a + b)]);
    },
    decSub:function(diff){
      var a = ri(51, d36(diff, 199, 599, 999)) / 10;
      var b = ri(11, Math.floor(a * 10) - 10) / 10;
      return mqN(decFmt(a) + " - " + decFmt(b) + " = ?", a - b,
        ["小数点对齐，不够减向前一位借1",
         decFmt(a) + "-" + decFmt(b) + "=" + decFmt(a - b)]);
    },
    decMixed:function(diff){
      var a = ri(21, 99) / 10, b = ri(11, 49) / 10, c = ri(5, 30) / 10;
      return mqN(decFmt(a) + " + " + decFmt(b) + " - " + decFmt(c) + " = ?",
        a + b - c,
        ["从左往右算：先算" + decFmt(a) + "+" + decFmt(b) + "=" + decFmt(a + b),
         "再算" + decFmt(a + b) + "-" + decFmt(c) + "=" + decFmt(a + b - c)]);
    },
    lineChart:function(diff){
      var vals = [ri(10, 30), ri(10, 30), ri(10, 30), ri(10, 30)];
      var desc = "周一" + vals[0] + "本，周二" + vals[1] + "本，周三"
        + vals[2] + "本，周四" + vals[3] + "本";
      var type = pickOne(["max", "trend", "total"]);
      if(type === "max"){
        var days = ["周一", "周二", "周三", "周四"];
        var mi = vals.indexOf(Math.max.apply(null, vals));
        return mqC("折线图：借书" + desc + "。哪天借书最多？", days[mi],
          days.filter(function(x){ return x !== days[mi]; }),
          ["折线最高点数量最多", days[mi] + "借了" + vals[mi] + "本，最多"], "📈");
      }
      if(type === "trend"){
        var up = vals[3] > vals[0];
        return mqC("折线图：借书" + desc + "。从周一到周四，借书数量总体是？",
          up ? "增加" : vals[3] < vals[0] ? "减少" : "不变",
          ["增加", "减少", "不变"].filter(function(x){
            return x !== (up ? "增加" : vals[3] < vals[0] ? "减少" : "不变");
          }).concat(["看不出来"]),
          ["比较周一" + vals[0] + "本和周四" + vals[3] + "本"], "📈");
      }
      var total = vals.reduce(function(s, x){ return s + x; }, 0);
      return mqN("折线图：借书" + desc + "。四天一共借了多少本？", total,
        ["把四天的数量加起来", "一共" + total + "本"], "📈");
    },
    average:function(diff){
      var n = pickOne([3, 4, 5]), avg = ri(6, d36(diff, 20, 50, 90));
      var vals = [], sum = 0;
      for(var i = 0; i < n - 1; i++){
        var v = Math.max(1, avg + ri(-4, 4));
        vals.push(v); sum += v;
      }
      vals.push(avg * n - sum);
      if(vals[n - 1] <= 0) return GEN36.average(diff);
      return mqN(vals.join("、") + "的平均数是多少？", avg,
        ["总数是" + (avg * n), (avg * n) + "÷" + n + "=" + avg]);
    },
    symmetry2:function(diff){
      return poolQ([
        ["正方形有几条对称轴？", "4", ["2", "1", "无数"], ["正方形有4条对称轴"]],
        ["长方形有几条对称轴？", "2", ["4", "1", "无数"], ["长方形有2条对称轴"]],
        ["圆有几条对称轴？", "无数条", ["1", "2", "4"], ["圆有无数条对称轴"]],
        ["等边三角形有几条对称轴？", "3", ["1", "2", "6"], ["等边三角形有3条对称轴"]],
        ["哪个图形是轴对称图形？", "等腰三角形", ["平行四边形", "任意四边形", "梯形"], ["等腰三角形沿底边中线对折能重合"]]
      ]);
    },
    movePos:function(diff){
      return poolQ([
        ["电梯上下移动是什么运动？", "平移", ["旋转", "对称", "滚动"], ["电梯沿直线移动，是平移"]],
        ["风车转动是什么运动？", "旋转", ["平移", "对称", "滑动"], ["风车绕中心转动，是旋转"]],
        ["平移后图形的大小会怎样？", "不变", ["变大", "变小", "不一定"], ["平移不改变图形的形状和大小"]],
        ["旋转后图形的形状会怎样？", "不变", ["变大", "变小", "不一定"], ["旋转不改变图形的形状和大小"]],
        ["钟面上指针的运动是什么？", "旋转", ["平移", "对称", "滑动"], ["指针绕中心转动，是旋转"]]
      ]);
    },
    position:function(diff){
      var col = ri(1, 8), row = ri(1, 8);
      if(row === col) row = row % 8 + 1; /* (3,3) collapses options */
      if(Math.random() < 0.5)
        return mqC("小明坐在第" + col + "列第" + row + "行，用数对表示是？",
          "(" + col + "," + row + ")",
          ["(" + row + "," + col + ")", "(" + col + "," + col + ")",
           "(" + row + "," + row + ")"],
          ["数对先列后行", "是(" + col + "," + row + ")"], "📍");
      return mqN("数对(" + col + "," + row + ")表示第几列？", col,
        ["数对第一个数表示列", "第" + col + "列"], "📍");
    },
    decFrac:function(diff){
      var n = ri(1, 9);
      if(Math.random() < 0.5)
        return mqC("0." + n + "写成分数是？", n + "/10",
          [n + "/100", "10/" + n, n + "/1"],
          ["一位小数表示十分之几", "0." + n + "=" + n + "/10"]);
      var m = ri(11, 99);
      return mqC(m + "/100写成小数是？", "0." + m,
        ["0.0" + m, String(m), String(m * 10)],
        ["分母是100的分数写成两位小数", m + "/100=0." + m]);
    },
    lawApp:function(diff){
      var type = pickOne(["mul99", "mul25", "add99"]);
      if(type === "mul99"){
        var n = ri(11, 60);
        return mqN("99 × " + n + " + " + n + " = ?", 100 * n,
          ["99个" + n + "加1个" + n + "是100个" + n, "100×" + n + "=" + 100 * n]);
      }
      if(type === "mul25"){
        var m = ri(11, 60);
        return mqN("25 × " + m + " × 4 = ?", 100 * m,
          ["先算25×4=100", "100×" + m + "=" + 100 * m]);
      }
      var a = ri(101, 899);
      return mqN(a + " + 99 = ?", a + 99,
        [a + "+100-1=" + (a + 99)]);
    },
    decMulInt:function(diff){
      var a = ri(11, d36(diff, 99, 299, 999)) / 10, b = ri(3, 9);
      return mqN(decFmt(a) + " × " + b + " = ?", a * b,
        ["先按整数乘，再点小数点",
         decFmt(a) + "×" + b + "=" + decFmt(a * b)]);
    },
    decMul:function(diff){
      var a = ri(11, 99) / 10, b = ri(11, d36(diff, 29, 59, 99)) / 10;
      return mqN(decFmt(a) + " × " + decFmt(b) + " = ?", a * b,
        ["积的小数位数是两个因数小数位数的和",
         decFmt(a) + "×" + decFmt(b) + "=" + decFmt(a * b)]);
    },
    decRound:function(diff){
      var a = ri(11, 99) / 10, b = ri(11, 99) / 10;
      var prod = a * b;
      return mqN(decFmt(a) + " × " + decFmt(b) + "的积保留一位小数约是多少？",
        Math.round(prod * 10) / 10,
        ["先算积是" + decFmt(prod), "四舍五入保留一位小数",
         "约是" + decFmt(Math.round(prod * 10) / 10)]);
    },
    decDivInt:function(diff){
      var b = ri(2, 9), q = ri(11, d36(diff, 99, 299, 999)) / 10;
      var a = r2(b * q);
      return mqN(decFmt(a) + " ÷ " + b + " = ?", q,
        ["商的小数点和被除数的小数点对齐",
         decFmt(a) + "÷" + b + "=" + decFmt(q)]);
    },
    decDiv:function(diff){
      var b = ri(2, 9) / 10, q = ri(3, d36(diff, 20, 60, 99));
      var a = r2(b * q);
      return mqN(decFmt(a) + " ÷ " + decFmt(b) + " = ?", q,
        ["除数和被除数同时扩大10倍",
         "变成" + decFmt(a * 10) + "÷" + decFmt(b * 10) + "=" + q]);
    },
    decRoundDiv:function(diff){
      var b = ri(3, 9), a = ri(10, 90);
      var ans = Math.round(a / b * 10) / 10;
      return mqN(a + " ÷ " + b + "的商保留一位小数约是多少？", ans,
        ["除到百分位再四舍五入", a + "÷" + b + "约是" + decFmt(ans)]);
    },
    cycle:function(diff){
      return poolQ([
        ["1÷3的商是什么小数？", "循环小数", ["有限小数", "整数", "无限不循环小数"], ["1÷3=0.333…，3不断重复"]],
        ["0.333…中重复出现的数字是几？", "3", ["0", "33", "没有"], ["3依次不断重复出现"]],
        ["哪个是循环小数？", "0.1212…", ["0.125", "0.5", "3.14"], ["12不断重复，是循环小数"]],
        ["哪个是有限小数？", "0.75", ["0.333…", "0.1212…", "0.999…"], ["0.75小数位数有限"]],
        ["2÷3的商保留两位小数约是多少？", "0.67", ["0.66", "0.6", "0.7"], ["2÷3=0.666…，保留两位约0.67"]]
      ]);
    },
    equation1:function(diff){
      var x = ri(3, d36(diff, 30, 80, 200)), a = ri(2, 50);
      if(Math.random() < 0.5)
        return mqN("x + " + a + " = " + (x + a) + "，x是多少？", x,
          ["两边同时减" + a, "x=" + (x + a) + "-" + a + "=" + x]);
      return mqN("x - " + a + " = " + x + "，x是多少？", x + a,
        ["两边同时加" + a, "x=" + x + "+" + a + "=" + (x + a)]);
    },
    equation2:function(diff){
      var x = ri(3, d36(diff, 20, 50, 120)), a = ri(2, 12);
      if(Math.random() < 0.5)
        return mqN(a + "x = " + (a * x) + "，x是多少？", x,
          ["两边同时除以" + a, "x=" + (a * x) + "÷" + a + "=" + x]);
      return mqN("x ÷ " + a + " = " + x + "，x是多少？", a * x,
        ["两边同时乘" + a, "x=" + x + "×" + a + "=" + a * x]);
    },
    equation3:function(diff){
      var x = ri(3, d36(diff, 20, 50, 120)), a = ri(2, 12), b = ri(2, 40);
      if(Math.random() < 0.5)
        return mqN(a + "x + " + b + " = " + (a * x + b) + "，x是多少？", x,
          ["先求" + a + "x=" + (a * x + b) + "-" + b + "=" + a * x,
           "再求x=" + a * x + "÷" + a + "=" + x]);
      return mqN(a + "x - " + b + " = " + (a * x - b) + "，x是多少？", x,
        ["先求" + a + "x=" + (a * x - b) + "+" + b + "=" + a * x,
         "再求x=" + a * x + "÷" + a + "=" + x]);
    },
    equationWord:function(diff){
      var price = ri(2, 15), n = ri(3, 12);
      var item = pickOne(["铅笔", "练习本", "橡皮", "尺子"]);
      return mqN("买" + n + "支" + item + "共" + (price * n)
          + "元，每支多少元？（列方程想一想）", price,
        ["设每支x元，" + n + "x=" + price * n,
         "x=" + price * n + "÷" + n + "=" + price], "🛒");
    },
    equationWord2:function(diff){
      var per = ri(3, 20), boxes = ri(2, 9), extra = ri(2, 20);
      return mqN(boxes + "盒糖加" + extra + "颗共" + (per * boxes + extra)
          + "颗，每盒多少颗？", per,
        ["设每盒x颗，" + boxes + "x+" + extra + "=" + (per * boxes + extra),
         boxes + "x=" + per * boxes, "x=" + per], "🍬");
    },
    areaPara:function(diff){
      var base = ri(4, d36(diff, 15, 30, 60)), h = ri(3, 30);
      return mqN("平行四边形底" + base + "厘米、高" + h + "厘米，面积是多少平方厘米？",
        base * h, ["平行四边形面积=底×高",
          base + "×" + h + "=" + base * h + "平方厘米"], "▱");
    },
    areaTri:function(diff){
      var base = ri(4, 30) * 2, h = ri(3, d36(diff, 15, 30, 50));
      return mqN("三角形底" + base + "厘米、高" + h + "厘米，面积是多少平方厘米？",
        base * h / 2, ["三角形面积=底×高÷2",
          base + "×" + h + "÷2=" + base * h / 2 + "平方厘米"], "🔺");
    },
    areaTrap:function(diff){
      var top = ri(3, 20), bottom = top + ri(2, 15), h = ri(2, 15) * 2;
      return mqN("梯形上底" + top + "厘米、下底" + bottom + "厘米、高" + h
          + "厘米，面积是多少平方厘米？", (top + bottom) * h / 2,
        ["梯形面积=（上底+下底）×高÷2",
         "(" + top + "+" + bottom + ")×" + h + "÷2="
           + (top + bottom) * h / 2 + "平方厘米"], "🪜");
    },
    negNum:function(diff){
      var n = ri(2, 15);
      var type = pickOne(["temp", "compare", "zero"]);
      if(type === "temp")
        return mqC("零下" + n + "度记作什么？", "-" + n + "℃",
          [n + "℃", "0℃", "+" + n + "℃"],
          ["零下用负数表示", "记作-" + n + "℃"], "🌡️");
      if(type === "zero")
        return poolQ([
          ["0是正数还是负数？", "既不是正数也不是负数", ["正数", "负数", "都是"], ["0既不是正数也不是负数"]],
          ["哪个是负数？", "-5", ["5", "0", "+3"], ["带负号的数是负数"]]
        ]);
      return mqC("-" + n + "和0，哪个大？", "0",
        ["-" + n, "一样大", "比不出来"],
        ["负数都小于0", "0大"]);
    },
    numberLine:function(diff){
      var a = ri(1, 10), b = ri(1, 10);
      if(a === b) b++;
      var big = "-" + Math.min(a, b);
      return mqC("-" + a + "和-" + b + "，哪个大？", big,
        ["-" + Math.max(a, b), "一样大", "比不出来"],
        ["数轴上右边的数大，负数绝对值小的反而大", big + "大"], "📏");
    },
    cuboidKnow:function(diff){
      return poolQ([
        ["长方体有几个面？", "6", ["4", "8", "12"], ["长方体有6个面"]],
        ["长方体有几条棱？", "12", ["6", "8", "10"], ["长方体有12条棱"]],
        ["长方体有几个顶点？", "8", ["6", "12", "4"], ["长方体有8个顶点"]],
        ["正方体的6个面是什么形状？", "正方形", ["长方形", "三角形", "圆形"], ["正方体6个面都是正方形"]],
        ["正方体是特殊的什么？", "长方体", ["圆柱", "圆锥", "球"], ["正方体是特殊的长方体"]]
      ]);
    },
    cuboidSurf:function(diff){
      if(Math.random() < 0.5){
        var s = ri(2, d36(diff, 8, 15, 30));
        return mqN("正方体棱长" + s + "厘米，表面积是多少平方厘米？",
          s * s * 6, ["正方体表面积=棱长×棱长×6",
            s + "×" + s + "×6=" + s * s * 6 + "平方厘米"], "📦");
      }
      var l = ri(3, 12), w = ri(2, 10), h = ri(2, 10);
      return mqN("长方体长" + l + "厘米、宽" + w + "厘米、高" + h
          + "厘米，表面积是多少平方厘米？", (l * w + l * h + w * h) * 2,
        ["表面积=（长×宽+长×高+宽×高）×2",
         "(" + l * w + "+" + l * h + "+" + w * h + ")×2="
           + (l * w + l * h + w * h) * 2 + "平方厘米"], "📦");
    },
    cuboidVol:function(diff){
      var l = ri(3, d36(diff, 10, 20, 40)), w = ri(2, 15), h = ri(2, 15);
      return mqN("长方体长" + l + "厘米、宽" + w + "厘米、高" + h
          + "厘米，体积是多少立方厘米？", l * w * h,
        ["长方体体积=长×宽×高",
         l + "×" + w + "×" + h + "=" + l * w * h + "立方厘米"], "🧱");
    },
    cubeVol:function(diff){
      var s = ri(2, d36(diff, 8, 15, 30));
      return mqN("正方体棱长" + s + "厘米，体积是多少立方厘米？", s * s * s,
        ["正方体体积=棱长×棱长×棱长",
         s + "×" + s + "×" + s + "=" + s * s * s + "立方厘米"], "🎲");
    },
    volUnit:function(diff){
      var n = ri(2, 9);
      var type = pickOne(["m2dm", "dm2cm", "cm2dm", "dm2m"]);
      if(type === "m2dm")
        return mqN(n + "立方米 = □立方分米，□里填多少？", n * 1000,
          ["1立方米=1000立方分米", n + "×1000=" + n * 1000], "🔄");
      if(type === "dm2cm")
        return mqN(n + "立方分米 = □立方厘米，□里填多少？", n * 1000,
          ["1立方分米=1000立方厘米", n + "×1000=" + n * 1000], "🔄");
      if(type === "cm2dm")
        return mqN((n * 1000) + "立方厘米 = □立方分米，□里填多少？", n,
          ["1000立方厘米=1立方分米", (n * 1000) + "÷1000=" + n], "🔄");
      return mqN((n * 1000) + "立方分米 = □立方米，□里填多少？", n,
        ["1000立方分米=1立方米", (n * 1000) + "÷1000=" + n], "🔄");
    },
    capacity:function(diff){
      var n = ri(2, 9);
      if(Math.random() < 0.5)
        return mqN(n + "升 = □毫升，□里填多少？", n * 1000,
          ["1升=1000毫升", n + "×1000=" + n * 1000], "🥛");
      return mqN((n * 500) + "毫升是几瓶500毫升的水？", n,
        [(n * 500) + "÷500=" + n], "🥛");
    },
    possibility:function(diff){
      var red = ri(6, 12), blue = ri(1, 5);
      var type = pickOne(["more", "sure", "impossible"]);
      if(type === "more")
        return mqC("盒子里有" + red + "个红球、" + blue
            + "个蓝球，摸到哪种球的可能性大？", "红球",
          ["蓝球", "一样大", "摸不到"],
          ["红球数量多，可能性大"], "🎲");
      if(type === "sure")
        return poolQ([
          ["太阳从东方升起，这件事是？", "一定发生", ["可能发生", "不可能发生", "不确定"], ["太阳每天从东方升起，一定发生"]],
          ["明天会下雨，这件事是？", "可能发生", ["一定发生", "不可能发生", "已经发生"], ["明天可能下雨，也可能不下"]]
        ]);
      return poolQ([
        ["盒子里全是红球，摸出蓝球是？", "不可能", ["一定", "可能", "很有可能"], ["没有蓝球，不可能摸到"]],
        ["人不用呼吸也能活，这件事是？", "不可能", ["一定", "可能", "经常"], ["人必须呼吸"]]
      ]);
    },
    factorMultiple:function(diff){
      var b = ri(2, 12), q = ri(2, 12), a = b * q;
      if(Math.random() < 0.5)
        return mqC(a + "是" + b + "的什么？", "倍数",
          ["因数", "余数", "商"],
          [a + "÷" + b + "=" + q, a + "是" + b + "的倍数"]);
      return mqC(b + "是" + a + "的什么？", "因数",
        ["倍数", "余数", "商"],
        [a + "÷" + b + "=" + q, b + "是" + a + "的因数"]);
    },
    decNature:function(diff){
      var type = pickOne(["unit", "zero", "compose", "compare"]);
      if(type === "unit"){
        var n = ri(2, 9);
        return mqC(n + "个0.1是？", "0." + n,
          [String(n), "0.0" + n, String(n * 10)],
          ["0.1是十分之一，计数单位是0.1", n + "个0.1是0." + n]);
      }
      if(type === "zero"){
        var a = ri(2, 9), b = ri(1, 9);
        return mqC(a + "." + b + "和" + a + "." + b + "0相比，哪个大？",
          "一样大", [a + "." + b + "大", a + "." + b + "0大", "比不出来"],
          ["小数末尾添上0，小数大小不变", a + "." + b + "=" + a + "." + b + "0"]);
      }
      if(type === "compose"){
        var x = ri(2, 9), y = ri(1, 9), z = ri(1, 9);
        return mqC(x + "." + y + z + "里面有几个0.01？",
          String(x * 100 + y * 10 + z),
          [String(x * 10 + y), String(y * 10 + z), String(x + y + z)],
          ["1里面有100个0.01", x + "." + y + z + "有" + (x * 100 + y * 10 + z) + "个0.01"]);
      }
      var p = ri(21, 89) / 10, q = r2(p + pickOne([0.05, 0.1, 0.2]));
      return mqC(decFmt(p) + "和" + decFmt(q) + "，哪个大？", decFmt(q),
        [decFmt(p), "一样大", "比不出来"],
        ["先比整数部分，再比十分位、百分位", decFmt(q) + "大"]);
    },
    triangleClass:function(diff){
      var type = pickOne(["angle", "side", "right"]);
      if(type === "angle"){
        var kind = pickOne(["acute", "right", "obtuse"]);
        var angs = kind === "acute" ? [50, 60, 70]
          : kind === "right" ? [90, 40, 50] : [110, 30, 40];
        var ans = kind === "acute" ? "锐角三角形"
          : kind === "right" ? "直角三角形" : "钝角三角形";
        return mqC("一个三角形三个角分别是" + angs.join("度、")
            + "度，它是什么三角形？", ans,
          ["锐角三角形", "直角三角形", "钝角三角形"].filter(function(x){ return x !== ans; })
            .concat(["等边三角形"]),
          ["看最大的角：小于90度是锐角三角形，等于90度是直角三角形，大于90度是钝角三角形"], "🔺");
      }
      if(type === "side"){
        var eq = pickOne([2, 3]);
        var ans2 = eq === 3 ? "等边三角形" : "等腰三角形";
        return mqC(eq === 3 ? "三条边都相等的三角形叫什么？"
            : "只有两条边相等、第三条边不一样长的三角形叫什么？",
          ans2,
          eq === 3
            ? ["只有两条边相等的三角形", "三条边都不相等的三角形",
               "有一个直角的三角形"]
            : ["等边三角形", "三条边都不相等的三角形",
               "每个角都是60度的三角形"],
          [eq === 3 ? "三条边都相等是等边三角形"
            : "只有两条边相等是等腰三角形"], "🔺");
      }
      return poolQ([
        ["直角三角形中，两个锐角的和是多少度？", "90度", ["180度", "60度", "45度"], ["内角和180度减去直角90度，两个锐角和是90度"], "🔺"],
        ["等边三角形的每个角是多少度？", "60度", ["90度", "45度", "30度"], ["180÷3=60度"], "🔺"],
        ["一个三角形最多有几个钝角？", "1个", ["2个", "3个", "0个"], ["两个钝角的和就超过180度，所以最多1个"], "🔺"]
      ]);
    },
    triangleAngleSum:function(diff){
      var a = ri(25, d36(diff, 70, 90, 110));
      var b = ri(25, Math.min(90, 165 - a));
      var c = 180 - a - b;
      return mqN("三角形两个角分别是" + a + "度和" + b
          + "度，第三个角是多少度？", c,
        ["三角形内角和是180度", "180-" + a + "-" + b + "=" + c + "度"], "🔺");
    },
    triangleSides:function(diff){
      if(Math.random() < 0.5){
        var a = ri(4, 9), b = ri(4, 9), c = a + b + ri(0, 3);
        return mqC("三根小棒长" + a + "厘米、" + b + "厘米、" + c
            + "厘米，能围成三角形吗？", "不能",
          ["能", "不一定", "看不出来"],
          ["两边之和要大于第三边", a + "+" + b + "不大于" + c + "，不能围成"], "🔺");
      }
      var x = ri(5, 10), y = ri(5, 10);
      var lo = Math.abs(x - y) + 1, hi = x + y - 1;
      var good = ri(lo, hi);
      return mqC("三角形两边长" + x + "厘米和" + y
          + "厘米，第三边可能是多少厘米？", good + "厘米",
        [(x + y) + "厘米", (x + y + 2) + "厘米", Math.abs(x - y) + "厘米"],
        ["第三边要大于两边之差、小于两边之和",
         "在" + lo + "厘米到" + hi + "厘米之间"], "🔺");
    },
    designer:function(diff){
      return poolQ([
        ["把一个图形沿直线对折后完全重合，这条直线叫什么？", "对称轴", ["中心点", "边长", "周长"], ["对折后完全重合的直线是对称轴"], "🎨"],
        ["用平移设计图案时，图形的什么不变？", "形状和大小", ["位置", "方向", "颜色"], ["平移只改变位置，形状和大小不变"], "🎨"],
        ["风车图案主要用了哪种运动？", "旋转", ["平移", "轴对称", "放大"], ["风车绕中心转动，是旋转"], "🎨"],
        ["正方形有几条对称轴？", "4条", ["2条", "1条", "无数条"], ["正方形有4条对称轴"], "🎨"],
        ["设计重复花边时，把同一个图案一直向右移，是什么运动？", "平移", ["旋转", "轴对称", "缩小"], ["沿直线移动是平移"], "🎨"],
        ["等边三角形有几条对称轴？", "3条", ["1条", "2条", "6条"], ["等边三角形有3条对称轴"], "🎨"]
      ]);
    },
    decMulWord:function(diff){
      var type = pickOne(["price", "area", "total"]);
      if(type === "price"){
        var price = ri(15, 95) / 10, n = ri(3, 9);
        return mqN("每支笔" + decFmt(price) + "元，买" + n
            + "支一共多少元？", price * n,
          [decFmt(price) + "×" + n + "=" + decFmt(price * n) + "元"], "🛒");
      }
      if(type === "area"){
        var l = ri(21, 59) / 10, w = ri(2, 6);
        return mqN("长方形长" + decFmt(l) + "米、宽" + w
            + "米，面积是多少平方米？", l * w,
          ["长方形面积=长×宽", decFmt(l) + "×" + w + "=" + decFmt(l * w) + "平方米"], "📐");
      }
      var per = ri(12, 48) / 10, boxes = ri(4, 12);
      return mqN("每盒重" + decFmt(per) + "千克，" + boxes
          + "盒一共重多少千克？", per * boxes,
        [decFmt(per) + "×" + boxes + "=" + decFmt(per * boxes) + "千克"], "📦");
    },
    letterExpr:function(diff){
      return poolQ([
        ["a+a+a可以写成什么？", "3a", ["a3", "3+a", "aaa"], ["3个a相加是3a"], "🔤"],
        ["5×b通常写成什么？", "5b", ["b5", "5+b", "55b"], ["数字和字母相乘，乘号可以省略，数字写在前面"], "🔤"],
        ["x×x可以写成什么？", "x²", ["2x", "x2", "xx2"], ["两个x相乘写成x²"], "🔤"],
        ["1×a可以写成什么？", "a", ["1a", "a1", "11a"], ["1和字母相乘，1可以省略"], "🔤"],
        ["m+m+m+m可以写成什么？", "4m", ["m4", "4+m", "mmmm4"], ["4个m相加是4m"], "🔤"]
      ]);
    },
    letterRelation:function(diff){
      var type = pickOne(["boxes", "age", "left", "perim"]);
      if(type === "boxes"){
        var n = ri(3, 9);
        return mqC("每盒有a颗糖，" + n + "盒一共有多少颗？", n + "a颗",
          ["a+" + n + "颗", "a-" + n + "颗", "a÷" + n + "颗"],
          [n + "个a是" + n + "a"], "🔤");
      }
      if(type === "age"){
        var d = ri(24, 32);
        return mqC("小明今年x岁，妈妈比他大" + d + "岁，妈妈今年多少岁？",
          "(x+" + d + ")岁", ["(x-" + d + ")岁", d + "x岁", "(x÷" + d + ")岁"],
          ["妈妈年龄=小明年龄+" + d], "🔤");
      }
      if(type === "left"){
        var total = pickOne([50, 80, 100]);
        return mqC("一本书有" + total + "页，已经看了x页，还剩多少页？",
          "(" + total + "-x)页", ["(" + total + "+x)页", total + "x页", "(x-" + total + ")页"],
          ["还剩页数=总页数-已看页数"], "🔤");
      }
      return mqC("长方形长a厘米、宽b厘米，周长是多少厘米？", "2(a+b)厘米",
        ["ab厘米", "(a+b)厘米", "2ab厘米"],
        ["长方形周长=(长+宽)×2"], "🔤");
    },
    letterValue:function(diff){
      var a = ri(3, d36(diff, 9, 15, 25));
      var type = pickOne(["mulAdd", "square", "sub"]);
      if(type === "mulAdd"){
        var b = ri(2, 20);
        return mqN("当a=" + a + "时，3a+" + b + "等于多少？", 3 * a + b,
          ["把a换成" + a, "3×" + a + "+" + b + "=" + (3 * a + b)], "🔤");
      }
      if(type === "square")
        return mqN("当a=" + a + "时，a²等于多少？", a * a,
          ["a²=a×a", a + "×" + a + "=" + a * a], "🔤");
      var total = a + ri(20, 60);
      return mqN("当x=" + a + "时，" + total + "-x等于多少？", total - a,
        ["把x换成" + a, total + "-" + a + "=" + (total - a)], "🔤");
    },
    areaCombo:function(diff){
      var type = pickOne(["rectTri", "twoRect", "cut"]);
      if(type === "rectTri"){
        var l = ri(6, 14), w = ri(4, 9), h = ri(2, 6) * 2;
        return mqN("组合图形由长" + l + "厘米、宽" + w
            + "厘米的长方形和底" + l + "厘米、高" + h
            + "厘米的三角形组成，面积一共多少平方厘米？",
          l * w + l * h / 2,
          ["长方形面积" + l + "×" + w + "=" + l * w,
           "三角形面积" + l + "×" + h + "÷2=" + l * h / 2,
           "一共" + (l * w + l * h / 2) + "平方厘米"], "🧩");
      }
      if(type === "twoRect"){
        var a = ri(5, 12), b = ri(3, 8), c = ri(4, 10), d = ri(3, 8);
        return mqN("组合图形由两个长方形组成：一个长" + a + "厘米、宽" + b
            + "厘米，另一个长" + c + "厘米、宽" + d
            + "厘米，面积一共多少平方厘米？", a * b + c * d,
          [a + "×" + b + "=" + a * b, c + "×" + d + "=" + c * d,
           "一共" + (a * b + c * d) + "平方厘米"], "🧩");
      }
      var bigL = ri(10, 18), bigW = ri(7, 12), cutL = ri(3, 6), cutW = ri(2, 5);
      return mqN("大长方形长" + bigL + "厘米、宽" + bigW
          + "厘米，挖去一个长" + cutL + "厘米、宽" + cutW
          + "厘米的小长方形，剩下多少平方厘米？",
        bigL * bigW - cutL * cutW,
        ["大长方形面积" + bigL * bigW, "挖去" + cutL * cutW,
         "剩下" + (bigL * bigW - cutL * cutW) + "平方厘米"], "🧩");
    },
    areaEstimate:function(diff){
      var full = ri(8, 20), half = ri(2, 8) * 2;
      return mqN("估算一片树叶的面积：整格有" + full + "格，半格有" + half
          + "格，每格1平方厘米，树叶面积大约多少平方厘米？",
        full + half / 2,
        ["半格按半格算：" + half + "÷2=" + half / 2,
         full + "+" + half / 2 + "=" + (full + half / 2) + "平方厘米"], "🍃");
    },
    chickenRabbit:function(diff){
      var rabbits = ri(2, d36(diff, 6, 10, 15));
      var chickens = ri(3, d36(diff, 8, 14, 20));
      var heads = rabbits + chickens, legs = rabbits * 4 + chickens * 2;
      if(Math.random() < 0.5)
        return mqN("鸡和兔一共有" + heads + "个头、" + legs
            + "条腿，兔有多少只？", rabbits,
          ["假设全是鸡，腿有" + heads * 2 + "条",
           "多出的" + (legs - heads * 2) + "条腿，每只兔多2条",
           "兔有" + rabbits + "只"], "🐰");
      return mqN("鸡和兔一共有" + heads + "个头、" + legs
          + "条腿，鸡有多少只？", chickens,
        ["假设全是兔，腿有" + heads * 4 + "条",
         "少了" + (heads * 4 - legs) + "条腿，每只鸡少2条",
         "鸡有" + chickens + "只"], "🐔");
    },
    multipleFeatures:function(diff){
      var type = pickOne(["two", "five", "three", "oddEven"]);
      if(type === "two"){
        var n = ri(11, 99);
        var ans = n % 2 === 0 ? "是" : "不是";
        return mqC(n + "是2的倍数吗？", ans, ["是", "不是", "不一定", "看不出来"]
            .filter(function(x){ return x !== ans; }),
          ["个位是0、2、4、6、8的数是2的倍数", n + ans + "2的倍数"]);
      }
      if(type === "five"){
        var m = pickOne([25, 30, 42, 55, 68, 75, 81, 90]);
        var ans5 = m % 5 === 0 ? "是" : "不是";
        return mqC(m + "是5的倍数吗？", ans5, ["是", "不是", "不一定", "看不出来"]
            .filter(function(x){ return x !== ans5; }),
          ["个位是0或5的数是5的倍数", m + ans5 + "5的倍数"]);
      }
      if(type === "three"){
        var t = pickOne([36, 45, 52, 63, 74, 81, 92, 99]);
        var ans3 = t % 3 === 0 ? "是" : "不是";
        return mqC(t + "是3的倍数吗？", ans3, ["是", "不是", "不一定", "看不出来"]
            .filter(function(x){ return x !== ans3; }),
          ["各位数字之和是3的倍数，这个数就是3的倍数", t + ans3 + "3的倍数"]);
      }
      var v = ri(11, 99);
      var ansO = v % 2 === 0 ? "偶数" : "奇数";
      /* distractors must not also be true of v: 质数/合数
         overlap 奇数/偶数 (11 is both 奇数 and 质数), so
         use kinds an integer in 11..99 can never be */
      return mqC(v + "是奇数还是偶数？", ansO,
        ["奇数", "偶数", "小数", "分数"].filter(function(x){ return x !== ansO; }),
        ["是2的倍数的是偶数，不是2的倍数的是奇数", v + "是" + ansO]);
    },
    fairGame:function(diff){
      return poolQ([
        ["转盘一半红色、一半蓝色，转到哪种颜色的可能性大？", "一样大", ["红色", "蓝色", "转不到"], ["两种颜色占的面积一样大，可能性一样"], "🎲"],
        ["抛一枚硬币，正面和反面出现的可能性怎样？", "一样大", ["正面大", "反面大", "都不会出现"], ["硬币两面出现的可能性一样"], "🪙"],
        ["盒子里有5个红球、5个蓝球，摸到哪种球的可能性大？", "一样大", ["红球", "蓝球", "摸不到"], ["红球和蓝球数量一样多"], "🎲"],
        ["掷骰子，点数是奇数和偶数的可能性怎样？", "一样大", ["奇数大", "偶数大", "都不会出现"], ["骰子有3个奇数、3个偶数"], "🎲"],
        ["要让游戏公平，两种结果的可能性应该怎样？", "相等", ["一种更大", "一种更小", "随便"], ["可能性相等，游戏才公平"], "⚖️"]
      ]);
    },
    leafArea:function(diff){
      var type = pickOne(["total", "grid", "unit"]);
      if(type === "total"){
        var one = ri(12, 30), count = ri(20, 80);
        return mqN("一片落叶面积大约" + one + "平方厘米，" + count
            + "片这样的落叶大约能铺多少平方厘米？", one * count,
          [one + "×" + count + "=" + one * count + "平方厘米"], "🍂");
      }
      if(type === "grid"){
        var full = ri(10, 24), half = ri(2, 9) * 2;
        return mqN("用方格估算落叶面积：整格" + full + "格、半格" + half
            + "格，每格1平方厘米，这片落叶大约多少平方厘米？",
          full + half / 2,
          ["半格合起来是" + half / 2 + "格", "一共约" + (full + half / 2) + "平方厘米"], "🍂");
      }
      var m = ri(2, 9);
      return mqN(m + "平方米 = □平方分米，□里填多少？", m * 100,
        ["1平方米=100平方分米", m + "×100=" + m * 100], "🍂");
    },
    statsReview:function(diff){
      if(Math.random() < 0.5) return GEN36.average(diff);
      return GEN36.possibility(diff);
    },
    divisible:function(diff){
      var b = ri(2, 12), q = ri(2, 15), a = b * q;
      if(Math.random() < 0.5)
        return mqC(a + "能被" + b + "整除吗？", "能",
          ["不能", "不一定", "看不出来"],
          [a + "÷" + b + "=" + q + "，没有余数，能整除"]);
      var c = a + ri(1, b - 1);
      return mqC(c + "能被" + b + "整除吗？", "不能",
        ["能", "不一定", "看不出来"],
        [c + "÷" + b + "有余数，不能整除"]);
    },
    prime:function(diff){
      var primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
      var comps = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21];
      if(Math.random() < 0.5){
        var p = pickOne(primes);
        return mqC(p + "是什么数？", "质数", ["合数", "既不是质数也不是合数", "1"],
          [p + "只有1和它本身两个因数，是质数"]);
      }
      var c = pickOne(comps);
      return mqC(c + "是什么数？", "合数", ["质数", "既不是质数也不是合数", "1"],
        [c + "除了1和它本身还有别的因数，是合数"]);
    },
    factorize:function(diff){
      var pairs = [[12, "2×2×3"], [18, "2×3×3"], [20, "2×2×5"],
        [24, "2×2×2×3"], [30, "2×3×5"], [36, "2×2×3×3"],
        [16, "2×2×2×2"], [27, "3×3×3"], [28, "2×2×7"], [45, "3×3×5"]];
      var it = pickOne(pairs);
      var wrongs = pairs.filter(function(x){ return x[0] !== it[0]; })
        .slice(0, 3).map(function(x){ return x[1]; });
      return mqC(it[0] + "分解质因数是？", it[1], wrongs,
        [it[0] + "=" + it[1] + "，每个因数都是质数"]);
    },
    gcd:function(diff){
      var g = ri(2, 12), a = g * ri(2, 6), b = g * ri(2, 6);
      var real = gcd36(a, b);
      return mqN(a + "和" + b + "的最大公因数是多少？", real,
        ["找公因数中最大的", a + "和" + b + "的最大公因数是" + real]);
    },
    lcm:function(diff){
      var a = ri(2, 12), b = ri(2, 12);
      var real = a * b / gcd36(a, b);
      return mqN(a + "和" + b + "的最小公倍数是多少？", real,
        ["找公倍数中最小的", a + "和" + b + "的最小公倍数是" + real]);
    },
    fracMul:function(diff){
      var b = ri(2, 9), d = ri(2, 9), a = ri(1, b - 1), c = ri(1, d - 1), gM = 0;
      while((gcd36(a, b) > 1 || gcd36(c, d) > 1) && gM++ < 30){
        b = ri(2, 9); d = ri(2, 9); a = ri(1, b - 1); c = ri(1, d - 1);
      }
      var n = a * c, den = b * d, g = gcd36(n, den);
      return fracQ(a + "/" + b + " × " + c + "/" + d + " = ?",
        n / g, den / g,
        [(a + c) + "/" + (b + d), (a * c) + "/" + (b + d),
         (a + c) + "/" + (b * d)],
        ["分子乘分子，分母乘分母",
         a + "/" + b + "×" + c + "/" + d + "=" + (n / g) + "/" + (den / g)]);
    },
    fracDiv:function(diff){
      var b = ri(2, 9), a = ri(1, b - 1), c = ri(1, 5), d = ri(2, 9), gD = 0;
      while((gcd36(a, b) > 1 || gcd36(c, d) > 1) && gD++ < 30){
        b = ri(2, 9); a = ri(1, b - 1); c = ri(1, 5); d = ri(2, 9);
      }
      var n = a * d, den = b * c, g = gcd36(n, den);
      return fracQ(a + "/" + b + " ÷ " + c + "/" + d + " = ?",
        n / g, den / g,
        [(a * c) + "/" + (b * d), (a * d) + "/" + (b * d),
         (a * c) + "/" + (b * c)],
        ["除以一个分数等于乘它的倒数",
         a + "/" + b + "×" + d + "/" + c + "=" + (n / g) + "/" + (den / g)]);
    },
    fracMixed:function(diff){
      var d = ri(3, 9), a = ri(1, d - 1), k = ri(2, 5), gX = 0;
      while((a + k >= d || gcd36(a, d) > 1 || gcd36(a + k, d) > 1)
          && gX++ < 40){
        d = ri(3, 9); a = ri(1, d - 1); k = ri(2, 5);
      }
      return fracQ(a + "/" + d + " + 1/" + d + " × " + k + " = ?",
        a + k, d,
        [(a + 1) + "/" + d, (a * k) + "/" + d, (a + k) + "/" + (d * k)],
        ["先算乘法：1/" + d + "×" + k + "=" + k + "/" + d,
         "再算加法：" + a + "/" + d + "+" + k + "/" + d + "=" + (a + k) + "/" + d]);
    },
    percent:function(diff){
      var p = pickOne([10, 20, 25, 40, 50, 60, 75, 80, 90]);
      if(Math.random() < 0.5){
        var gPc = gcd36(p, 100);
        return mqC(p + "%写成最简分数是？", (p / gPc) + "/" + (100 / gPc),
          [p + "/10", "100/" + p, p + "/1000"],
          ["百分数表示百分之几", p + "%=" + p + "/100="
            + (p / gPc) + "/" + (100 / gPc)], "💯");
      }
      return mqC(p + "/100写成百分数是？", p + "%",
        [p + "‰", (p / 10) + "%", (p * 10) + "%"],
        [p + "/100=" + p + "%"], "💯");
    },
    percentApp:function(diff){
      var total = pickOne([20, 25, 40, 50, 80, 100, 200]);
      var rate = pickOne([40, 50, 60, 75, 80, 90, 95]);
      var part = total * rate / 100;
      if(!Number.isInteger(part)) return GEN36.percentApp(diff);
      /* answer passed in up front (not patched after mq):
         mq validates uniqueness against the real answer */
      return mq({text:"全班" + total + "人，及格" + part
          + "人，及格率是多少？", value:rate,
        answer:rate + "%",
        choices:shuffle([rate + "%", (100 - rate) + "%",
          (rate - 10) + "%", (rate + 5) + "%"]
          .filter(function(v, i, arr){ return arr.indexOf(v) === i; })
          .concat([(rate - 20) + "%"]).slice(0, 4)),
        explain:[part + "÷" + total + "=" + rate + "%"], pic:"📊"});
    },
    discount:function(diff){
      if(Math.random() < 0.5){
        var price = pickOne([50, 80, 100, 120, 200, 250]);
        var off = pickOne([7, 8, 9]);
        return mqN(price + "元的商品打" + off + "折，现价多少元？",
          price * off / 10,
          [off + "折就是十分之" + off,
           price + "×0." + off + "=" + price * off / 10 + "元"], "🏷️");
      }
      var money = pickOne([1000, 2000, 5000, 10000]);
      var rate = pickOne([1, 2, 3]);
      return mqN("存" + money + "元，年利率" + rate + "%，一年利息多少元？",
        money * rate / 100,
        ["利息=本金×利率×时间",
         money + "×" + rate + "%=" + money * rate / 100 + "元"], "🏦");
    },
    circleKnow:function(diff){
      var r = ri(2, 20);
      if(Math.random() < 0.5)
        return mqN("一个圆的半径是" + r + "厘米，直径是多少厘米？", r * 2,
          ["直径是半径的2倍", r + "×2=" + r * 2 + "厘米"], "⭕");
      return mqN("一个圆的直径是" + (r * 2) + "厘米，半径是多少厘米？", r,
        ["半径是直径的一半", (r * 2) + "÷2=" + r + "厘米"], "⭕");
    },
    circleC:function(diff){
      var d = pickOne([2, 4, 5, 10, 20, 100]);
      return mqN("圆的直径是" + d + "厘米，周长约是多少厘米？（π取3.14）",
        r2(d * 3.14), ["周长=直径×3.14",
          d + "×3.14=" + decFmt(d * 3.14) + "厘米"], "⭕");
    },
    circleA:function(diff){
      var r = pickOne([1, 2, 3, 4, 5, 10]);
      return mqN("圆的半径是" + r + "厘米，面积约是多少平方厘米？（π取3.14）",
        r2(3.14 * r * r), ["面积=3.14×半径×半径",
          "3.14×" + r + "×" + r + "=" + decFmt(3.14 * r * r) + "平方厘米"], "⭕");
    },
    rationalKnow:function(diff){
      return poolQ([
        ["哪个是有理数？", "-3", ["π", "√2", "无理数"], ["整数和分数统称有理数，-3是整数"]],
        ["正数和0，哪个大？", "正数", ["0", "一样大", "比不出来"], ["正数大于0"]],
        ["负数和0，哪个大？", "0", ["负数", "一样大", "比不出来"], ["负数小于0"]],
        ["-5的绝对值是多少？", "5", ["-5", "0", "10"], ["绝对值表示到0的距离，-5的绝对值是5"]]
      ]);
    },
    rationalAdd:function(diff){
      var a = ri(2, 20), b = ri(2, 20);
      var type = pickOne(["negPos", "negNeg", "posNeg"]);
      if(type === "negPos")
        return negMq("(-" + a + ") + " + b + " = ?", b - a,
          ["异号相加，取绝对值较大的符号",
           "(-" + a + ")+" + b + "=" + (b - a)]);
      if(type === "negNeg")
        return negMq("(-" + a + ") + (-" + b + ") = ?", -(a + b),
          ["同号相加，取相同符号，绝对值相加",
           "(-" + a + ")+(-" + b + ")=-" + (a + b)]);
      return negMq(a + " - " + (a + b) + " = ?", -b,
        ["减去较大的数，结果是负数",
         a + "-" + (a + b) + "=-" + b]);
    },
    rationalMul:function(diff){
      var a = ri(2, 12), b = ri(2, 12);
      var type = pickOne(["negPos", "negNeg", "div"]);
      if(type === "negPos")
        return negMq("(-" + a + ") × " + b + " = ?", -a * b,
          ["异号得负", "(-" + a + ")×" + b + "=-" + a * b]);
      if(type === "negNeg")
        return mqN("(-" + a + ") × (-" + b + ") = ?", a * b,
          ["同号得正", "(-" + a + ")×(-" + b + ")=" + a * b]);
      return negMq("(-" + (a * b) + ") ÷ " + a + " = ?", -b,
        ["异号得负", "(-" + (a * b) + ")÷" + a + "=-" + b]);
    },
    equationLin:function(diff){
      return GEN36.equation3(diff);
    },
    equationLinWord:function(diff){
      var speed = pickOne([40, 50, 60, 80]), hours = ri(2, 9);
      return mqN("汽车每小时行" + speed + "千米，行" + (speed * hours)
          + "千米要几小时？", hours,
        ["设要x小时，" + speed + "x=" + speed * hours,
         "x=" + hours], "🚗");
    },
    ineq:function(diff){
      var a = ri(2, 20), b = ri(3, 30);
      if(Math.random() < 0.5)
        return mqC("x + " + a + " > " + (a + b) + "的解是？",
          "x>" + b, ["x<" + b, "x=" + b, "x>" + (a + b)],
          ["两边同时减" + a, "x>" + b]);
      return mqC("x - " + a + " < " + b + "的解是？",
        "x<" + (a + b), ["x>" + (a + b), "x=" + (a + b), "x<" + b],
        ["两边同时加" + a, "x<" + (a + b)]);
    },
    ratio:function(diff){
      var b = ri(2, 9), k = ri(2, 9), a = b * k;
      var type = pickOne(["value", "simplify"]);
      if(type === "value")
        return mqN(a + ":" + b + "的比值是多少？", k,
          ["比值=前项÷后项", a + "÷" + b + "=" + k]);
      var g = gcd36(a, b);
      var ans = (a / g) + ":" + (b / g);
      var aliases = {};
      aliases[ans] = [(a / g) + "比" + (b / g)];
      return mqC(a + ":" + b + "化成最简整数比是？", ans,
        [a + ":" + b, (a / g + 1) + ":" + (b / g), (a / g) + ":" + (b / g + 1)],
        ["前项后项同时除以最大公因数" + g, "最简比是" + ans], "", aliases);
    },
    proportion:function(diff){
      var a = ri(2, 9), b = ri(2, 9), k = ri(2, 6);
      return mqN(a + ":" + b + " = " + (a * k) + ":□，□里填多少？", b * k,
        ["比例中两个外项的积等于两个内项的积",
         "□=" + b + "×" + k + "=" + b * k]);
    },
    directProp:function(diff){
      return poolQ([
        ["买同样的笔，总价和数量成什么比例？", "正比例", ["反比例", "不成比例", "不确定"], ["总价÷数量=单价（一定），成正比例"]],
        ["速度一定，路程和时间成什么比例？", "正比例", ["反比例", "不成比例", "不确定"], ["路程÷时间=速度（一定），成正比例"]],
        ["正方形的周长和边长成什么比例？", "正比例", ["反比例", "不成比例", "不确定"], ["周长÷边长=4（一定），成正比例"]]
      ]);
    },
    inverseProp:function(diff){
      return poolQ([
        ["路程一定，速度和时间成什么比例？", "反比例", ["正比例", "不成比例", "不确定"], ["速度×时间=路程（一定），成反比例"]],
        ["总价一定，单价和数量成什么比例？", "反比例", ["正比例", "不成比例", "不确定"], ["单价×数量=总价（一定），成反比例"]],
        ["工作总量一定，工作效率和时间成什么比例？", "反比例", ["正比例", "不成比例", "不确定"], ["效率×时间=总量（一定），成反比例"]]
      ]);
    },
    scale:function(diff){
      var cm = ri(2, 12), scale = pickOne([100, 1000, 10000]);
      return mqN("比例尺1:" + scale + "，图上" + cm
          + "厘米表示实际多少厘米？", cm * scale,
        ["实际距离=图上距离×比例尺的后项",
         cm + "×" + scale + "=" + cm * scale + "厘米"], "🗺️");
    },
    cylinderSurf:function(diff){
      var r = pickOne([1, 2, 5, 10]), h = ri(2, 10);
      var side = r2(2 * 3.14 * r * h);
      return mqN("圆柱底面半径" + r + "厘米、高" + h
          + "厘米，侧面积约是多少平方厘米？（π取3.14）", side,
        ["侧面积=底面周长×高",
         "2×3.14×" + r + "×" + h + "=" + decFmt(side) + "平方厘米"], "🥫");
    },
    cylinderVol:function(diff){
      var r = pickOne([1, 2, 3, 5, 10]), h = ri(2, 12);
      var vol = r2(3.14 * r * r * h);
      return mqN("圆柱底面半径" + r + "厘米、高" + h
          + "厘米，体积约是多少立方厘米？（π取3.14）", vol,
        ["圆柱体积=底面积×高",
         "3.14×" + r + "×" + r + "×" + h + "=" + decFmt(vol) + "立方厘米"], "🥫");
    },
    coneVol:function(diff){
      var area = pickOne([9, 12, 15, 18, 30]), h = pickOne([3, 6, 9, 12]);
      return mqN("圆锥底面积" + area + "平方厘米、高" + h
          + "厘米，体积是多少立方厘米？", area * h / 3,
        ["圆锥体积=底面积×高÷3",
         area + "×" + h + "÷3=" + area * h / 3 + "立方厘米"], "🍦");
    }
  };
  buildMath36Items = function buildMath36Items(genName, diff, semesterGens, grade){
    var items = [], seen = {}, tries = 0;
    /* error-prone traps in every lesson: Easy 1, Default 3,
       Hard 5 of the 10 (review lessons get one extra) */
    var trapCount = (diff === "easy" ? 1 : diff === "hard" ? 5 : 3)
      + (genName === "review" ? 1 : 0);
    var traps = [];
    while(traps.length < trapCount && tries < 120){
      tries++;
      var tq = genMathTrapQ(grade || 4, diff);
      var tkey = tq.text + "|" + tq.answer;
      if(seen[tkey]) continue;
      seen[tkey] = 1; traps.push(tq);
    }
    tries = 0;
    while(items.length < 10 - traps.length && tries < 300){
      tries++;
      var name = genName;
      if(name === "review")
        name = pickOne(semesterGens.filter(function(g){ return g !== "review"; }));
      var q = GEN36[name](diff);
      var key = q.text + "|" + q.answer;
      if(seen[key] && tries < 200) continue;
      seen[key] = 1;
      items.push(q);
    }
    /* first question stays on-topic, traps pop up along the way */
    if(!items.length) return traps.slice(0, 10);
    return [items[0]].concat(shuffle(items.slice(1).concat(traps)))
      .slice(0, 10);
  };


  /* ---------- 零基础起步 (math-start) ----------
     幼小衔接 bridging lessons for a child who has never
     learned maths: counting one-to-one, 0, 分与合， the
     + - = symbols, 10 as one ten, and story problems as
     变多 / 变少 — each explained from absolute zero with
     life examples and tap-to-answer mini quizzes before
     any practice. Practice stays on-topic (no trap / mixed
     jumps) so a beginner is never ambushed by a topic that
     has not been taught yet. */
  var buildStartItems = function buildStartItems(topicGen, diff){
    var R = mathRange(diff);
    var totalQ = diff === "easy" ? 10 : 12;
    var items = [], seen = {}, tries = 0;
    while(items.length < totalQ && tries < 300){
      tries++;
      var q = topicGen(R, diff);
      var key = q.text + "|" + q.answer;
      if(seen[key]) continue;
      seen[key] = 1; items.push(q);
    }
    while(items.length < totalQ) items.push(topicGen(R, diff));
    return items;
  };

  var MATH_START_GROUP = {id:"math-start", title:"零基础起步",
   ico:"🌱", sub:"没学过数学也别怕，从数一数开始，一步一步来",
   lessons:[
    {id:"math-start-count", title:"数一数：一个对一个", ico:"👆",
     sub:"手指点着数，不漏也不重",
     teach:function(diff){
       return [
         teachSlide("🍎🍎🍎", "数学从数一数开始",
           "没学过数学完全没关系！数学的第一步，就是数一数东西有几个。桌上有苹果，我们一个一个数：1、2、3。一共有3个苹果。",
           null, {q:"🍌🍌🍌🍌 数一数，有几根香蕉？",
             choices:["3根", "4根", "5根"], answer:"4根",
             hint:"用手指点着数：1、2、3、4！"}),
         teachSlide("👆", "一个对一个",
           "数的时候，手指点一个，嘴巴说一个数：点第1个说1，点第2个说2。点过的不要再点，没点的不要漏掉，这样就不会数错啦。",
           null, {q:"数东西时，怎样才不容易数错？",
             choices:["闭着眼睛猜", "手指点一个说一个", "数得越快越好"],
             answer:"手指点一个说一个",
             hint:"一个对一个，慢慢数最准！"}),
         teachSlide("⭐⭐⭐⭐⭐", "最后数到几，就是几个",
           "数到最后一个是几，一共就是几个。数星星：1、2、3、4、5，最后数到5，所以一共有5颗星星。"),
         teachSlide("🔢", "数字排着队",
           "数字有顺序：1、2、3、4、5、6、7、8、9、10。往后数，数字越来越大；往前数，数字越来越小。3的后面是4，3的前面是2。",
           null, {q:"5的后面一个数是几？",
             choices:["4", "6", "7"], answer:"6",
             hint:"往后数一个：5、6！"}),
         teachSlide("🖐️", "用手指帮忙",
           "数不清的时候，可以伸出手指帮忙。一只手有5根手指，两只手有10根。数到几，就弯下几根手指。",
           null, {q:"一只手有几根手指？",
             choices:["4根", "5根", "10根"], answer:"5根",
             hint:"伸出手数一数：1、2、3、4、5！"}),
         teachSlide("⭐", "轮到你啦",
           "慢慢数，手指点着数。点一个答案，或者大声说出答案。数错了也没关系，再数一次就好！")];
     },
     build:function(diff){
       return buildStartItems(genNumberSenseQ, diff);
     }},
    {id:"math-start-zero", title:"认识0：一个也没有", ico:"⭕",
     sub:"0表示没有，0排在1前面",
     teach:function(diff){
       return [
         teachSlide("🍪🍪🍪", "饼干吃完了",
           "盘子里有3块饼干。吃掉1块，还剩2块；再吃掉1块，还剩1块；再吃掉1块，盘子里一块也没有了。一个也没有，用0表示。",
           null, {q:"盘子里一块饼干也没有了，用哪个数表示？",
             choices:["1", "0", "3"], answer:"0",
             hint:"一个也没有，就是0！"}),
         teachSlide("🔢", "0排在哪里",
           "数字排队：0、1、2、3、4……0在最前面，比1还小。没有东西，就是0；有1个，就是1。",
           null, {q:"0和1，哪个大？",
             choices:["0大", "1大", "一样大"], answer:"1大",
             hint:"0是一个也没有，1是有1个，1比0大！"}),
         teachSlide("➕", "加上0，什么也没加",
           "有5颗糖，妈妈又给了0颗，就是什么也没给，还是5颗。写成算式：5+0=5。",
           null, {q:"4+0等于几？",
             choices:["0", "4", "5"], answer:"4",
             hint:"加上0就是什么也没加，还是4！"}),
         teachSlide("➖", "减去0，什么也没拿走",
           "有5颗糖，一颗也没吃，就是减去0，还是5颗。写成算式：5-0=5。全部吃完，就是5-5=0。",
           null, {q:"6-6等于几？",
             choices:["6", "1", "0"], answer:"0",
             hint:"6颗全部拿走，一个也不剩，是0！"}),
         teachSlide("🌡️", "生活里的0",
           "0在生活里到处都是：温度计上的0度很冷，尺子从0开始量，电话号码里也有0。看到0，就想一想：这里表示没有，或者起点。"),
         teachSlide("⭐", "轮到你啦",
           "记住：一个也没有是0。点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildStartItems(genZeroQ, diff);
     }},
    {id:"math-start-split", title:"分与合：分一分，合一合", ico:"🧩",
     sub:"5可以分成2和3，2和3合成5",
     teach:function(diff){
       return [
         teachSlide("🍎🍎🍎🍎🍎", "把5个苹果分两堆",
           "有5个苹果，分成两堆：一堆2个，另一堆3个。我们就说：5可以分成2和3。分一分，是把一堆东西分成两部分。",
           null, {q:"5可以分成2和几？",
             choices:["2", "3", "4"], answer:"3",
             hint:"一堆2个，另一堆数一数：3个！"}),
         teachSlide("🤝", "合起来还是5",
           "反过来，2个苹果和3个苹果合起来，还是5个。我们就说：2和3合起来是5。分与合是好朋友，分开再合上，数量不变。",
           null, {q:"3和2合起来是几？",
             choices:["4", "5", "6"], answer:"5",
             hint:"3个再加2个，接着数：4、5！"}),
         teachSlide("🖐️", "用手指分一分",
           "伸出5根手指，弯下2根，还剩3根站着。5分成2和3。用手指分一分、合一合，特别清楚。",
           null, {q:"4可以分成1和几？",
             choices:["2", "3", "4"], answer:"3",
             hint:"伸出4根手指，弯下1根，还剩3根！"}),
         teachSlide("🔢", "分法不止一种",
           "6可以分成1和5，也可以分成2和4，还可以分成3和3。一个数有很多种分法，慢慢找，不着急。"),
         teachSlide("🧮", "分与合有什么用",
           "学会分与合，以后算加法减法就快啦。比如算8+5，要先把5分成2和3。分与合是加减法的小帮手，后面会经常用到。"),
         teachSlide("⭐", "轮到你啦",
           "想一想分一分、合一合，点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildStartItems(genSplitQ, diff);
     }},
    {id:"math-start-symbols", title:"认识符号 + - =", ico:"➕",
     sub:"加号合起来，减号拿走，等号一样多",
     teach:function(diff){
       return [
         teachSlide("➕", "加号：合起来",
           "这个符号叫加号，读作“加”。它表示把两部分合起来。2个苹果和3个苹果合起来，写成2+3。先看符号，再算数。",
           null, {q:"“+”这个符号表示什么？",
             choices:["拿走", "合起来", "一样多"], answer:"合起来",
             hint:"加号就是把东西合到一起！"}),
         teachSlide("➖", "减号：拿走",
           "这个符号叫减号，读作“减”。它表示从一堆里拿走一部分。5块饼干吃掉2块，写成5-2。",
           null, {q:"“5-2”表示什么？",
             choices:["5和2合起来", "从5里拿走2", "5和2一样多"],
             answer:"从5里拿走2",
             hint:"减号就是拿走一部分！"}),
         teachSlide("🟰", "等号：一样多",
           "这个符号叫等号，读作“等于”。它表示两边一样多。2+3=5，左边合起来是5，右边也是5，两边一样多。",
           null, {q:"“3+2=5”读作什么？",
             choices:["三加二等于五", "三减二等于五", "三加二大于五"],
             answer:"三加二等于五",
             hint:"+读加，=读等于！"}),
         teachSlide("✏️", "算式从左往右读",
           "一串数字和符号排在一起，叫算式。读算式从左往右：4-1=3，读作四减一等于三。做题时先看中间是加号还是减号，再慢慢算。",
           null, {q:"做算式题，第一步先看什么？",
             choices:["先看符号是加还是减", "先猜一个答案", "先看最后一题"],
             answer:"先看符号是加还是减",
             hint:"看清加号减号，才不会算反！"}),
         teachSlide("👀", "符号别看错",
           "加号有一横一竖，减号只有一横。看错符号，答案就全错啦。算之前，先用手指点一点符号，读出声来：加，还是减？"),
         teachSlide("⭐", "轮到你啦",
           "先看符号，再慢慢算。点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildStartItems(function(R, d){
         return Math.random() < 0.5 ? genAddQ(R, d) : genSubQ(R, d);
       }, diff);
     }},
    {id:"math-start-ten", title:"认识10：10个一是1个十", ico:"🔟",
     sub:"数满10捆一捆，10的好朋友",
     teach:function(diff){
       return [
         teachSlide("🖐️🖐️", "数到10啦",
           "两只手的手指一共10根：1、2、3、4、5、6、7、8、9、10。10比9大1，是我们数数时很重要的一个数。",
           null, {q:"9的后面一个数是几？",
             choices:["8", "10", "11"], answer:"10",
             hint:"往后数一个：9、10！"}),
         teachSlide("🧮", "10个一捆成1个十",
           "把10根小棒捆成一捆，就是1个十。10个一合起来是1个十，1个十拆开是10个一。以后数很多东西，先捆成十，数起来更快。",
           null, {q:"10的十位上的数字是几？",
             choices:["1", "0", "2"], answer:"1",
             hint:"10左边的1在十位上，十位上的数字是1！"}),
         teachSlide("✏️", "10怎么写",
           "10由两个数字组成：左边写1，右边写0。左边的1表示1个十，右边的0表示个位上一个也没有。11就是1个十和1个一，15就是1个十和5个一。",
           null, {q:"15的十位上的数字是几，个位上的数字是几？",
             choices:["十位是1，个位是5", "十位是5，个位是1",
               "十位是1，个位是1"],
             answer:"十位是1，个位是5",
             hint:"左边的1在十位上，右边的5在个位上！"}),
         teachSlide("🤝", "10的好朋友",
           "哪些数合起来正好是10？1和9、2和8、3和7、4和6、5和5。它们是10的好朋友，记住它们，以后算加法特别快。",
           null, {q:"7和几合起来是10？",
             choices:["2", "3", "4"], answer:"3",
             hint:"想一想10的好朋友：7和3！"}),
         teachSlide("🔢", "10以后是11、12……",
           "数过10，后面是11、12、13、14、15、16、17、18、19、20。它们都是1个十再加几个一。认识10，就能认识20以内的数啦。"),
         teachSlide("⭐", "轮到你啦",
           "想想10的好朋友，点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildStartItems(genMakeTenQ, diff);
     }},
    {id:"math-start-story", title:"看图说故事：变多还是变少", ico:"📖",
     sub:"应用题入门，先想变多变少",
     teach:function(diff){
       return [
         teachSlide("📖", "数学藏在故事里",
           "应用题，就是把数学藏在小故事里。比如：小明有3个苹果，妈妈又给了2个，现在有几个？先听懂故事，再算数，一点也不难。",
           null, {q:"小明有3个苹果，又得到2个，苹果变多了还是变少了？",
             choices:["变多了", "变少了", "没变化"], answer:"变多了",
             hint:"又得到，就是变多了！"}),
         teachSlide("➕", "变多了，用加法",
           "东西变多了，就用加法。原来3个，又得到2个，合起来3+2=5，现在有5个。看到“又来了”“一共”，常常是变多了。",
           null, {q:"车上原来有4人，又上来3人，现在有几人？",
             choices:["1人", "7人", "12人"], answer:"7人",
             hint:"上来变多了，4+3=7！"}),
         teachSlide("➖", "变少了，用减法",
           "东西变少了，就用减法。原来5块饼干，吃掉2块，还剩5-2=3块。看到“吃掉”“还剩”“飞走了”，常常是变少了。",
           null, {q:"有6只小鸟，飞走2只，还剩几只？",
             choices:["4只", "8只", "6只"], answer:"4只",
             hint:"飞走变少了，6-2=4！"}),
         teachSlide("👀", "读题三步",
           "读应用题分三步：第一，先看故事里有什么；第二，看数字是几；第三，看最后问什么。把故事在脑子里演一遍，就知道用加法还是减法啦。",
           null, {q:"读应用题，最后一步看什么？",
             choices:["看问什么", "看图画得好不好", "看字大不大"],
             answer:"看问什么",
             hint:"看清问题，才知道要算什么！"}),
         teachSlide("🗣️", "先说故事，再列算式",
           "做题前，可以先用自己的话说一遍故事：原来有几个，发生了什么，问的是什么。说清楚了，算式自己就出来啦。"),
         teachSlide("⭐", "轮到你啦",
           "慢慢读题，先想变多还是变少，再点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildStartItems(function(R, d){
         return genWordQ(R, d, 1, "life");
       }, diff);
     }}
   ]};


  var MATH_GROUPS = [
    MATH_START_GROUP,
    {id:"math-oral", title:"数与运算", ico:"➕",
     sub:"认数、比大小、加减乘法", lessons:[
      {id:"math-numbers", title:"认识1到10", ico:"🔢",
       sub:"数一数，几个十几个一",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎🍎🍎", "数一数",
             "数东西的时候，一个一个数，数到几就是几个。手指点着数，不容易数错。"),
           teachSlide("🧮", "几个十，几个一",
             "10个一合起来是1个十。15里面有1个十和5个一。右边的数位是个位，左边的数位是十位。"),
           teachSlide("🚶", "前一个和后一个",
             "数字排着队：比7大1的是8，比7小1的是6。往后数变大，往前数变小。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genNumberSenseQ, "oral", diff);
       }},
      {id:"math-compare", title:"比大小", ico:"🐊",
       sub:"谁大谁小，> < =",
       teach:function(diff){
         return [
           teachSlide("🐊", "大口对大数",
             "比大小的符号像鳄鱼的嘴巴：大口对着大数，尖尖对着小数。8>5，读作8大于5。"),
           teachSlide("⚖️", "一样大用等号",
             "两个数一样大，中间填等号。6=6，读作6等于6。"),
           teachSlide("🔢", "先比十位",
             "比两位数，先看十位，十位大的数就大。十位一样，再看个位。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genCompareQ, "compare", diff);
       }},
      {id:"math-add", title:"加法", ico:"🍎", sub:"把两部分合起来",
       teach:function(diff){
         var slides = [
           teachSlide("🍎🍎 ➕ 🍎🍎🍎", "什么是加法？",
             "把两部分合起来，就是加法。2个苹果和3个苹果合起来，一共5个，写成 2+3=5。"),
           teachSlide("🖐️", "接着数",
             "算 4+3，可以从4开始往后数3个：5、6、7，所以 4+3=7。")];
         if(diff !== "easy")
           slides.push(teachSlide("🧮", "凑十法",
             "算 8+5，把5分成2和3。8+2=10，10+3=13，所以 8+5=13。先凑成10，再加剩下的。"));
         slides.push(teachSlide("⭐", "轮到你啦",
           "点一个答案，或者大声说出答案。答对了有星星哦！"));
         return slides;
       },
       build:function(diff){
         return buildMathItems(genAddQ, "oral", diff);
       }},
      {id:"math-sub", title:"减法", ico:"🍪", sub:"拿走以后还剩多少",
       teach:function(diff){
         var slides = [
           teachSlide("🍪🍪🍪🍪🍪 ➖ 🍪🍪", "什么是减法？",
             "从一堆东西里拿走一部分，求还剩多少，就是减法。5块饼干吃掉2块，还剩3块，写成 5-2=3。"),
           teachSlide("🖐️", "倒着数",
             "算 7-3，可以从7开始往前数3个：6、5、4，所以 7-3=4。")];
         if(diff !== "easy")
           slides.push(teachSlide("🧮", "破十法",
             "算 13-8，把13分成10和3。10-8=2，2+3=5，所以 13-8=5。"));
         slides.push(teachSlide("⭐", "轮到你啦",
           "点一个答案，或者大声说出答案。慢慢算，你可以的！"));
         return slides;
       },
       build:function(diff){
         return buildMathItems(genSubQ, "oral", diff);
       }},
      {id:"math-maketen", title:"凑十法与破十法", ico:"🧮",
       sub:"先凑成10，算得又快又对",
       teach:function(diff){
         var slides = [
           teachSlide("🤝", "找朋友凑成10",
             "1和9、2和8、3和7、4和6、5和5，都是好朋友，合起来正好是10。"),
           teachSlide("🧮", "凑十法",
             "算8+5，把5分成2和3。8+2=10，10+3=13。先把一个数凑成10，再加剩下的。"),
           teachSlide("💥", "破十法",
             "算13-8，把13分成10和3。10-8=2，2+3=5。先用10去减，再加上剩下的。")];
         slides.push(teachSlide("⭐", "轮到你啦",
           "想想凑十和破十，点一个答案，或者说出答案！"));
         return slides;
       },
       build:function(diff){
         return buildMathItems(genMakeTenQ, "oral", diff);
       }},
      {id:"math-chain", title:"连加连减", ico:"🚂",
       sub:"三个数，从左往右算",
       teach:function(diff){
         return [
           teachSlide("🚶", "从左往右一步一步",
             "连加连减有三个数，从左往右算。2+3+4，先算2+3=5，再算5+4=9。"),
           teachSlide("🍪", "连减也一样",
             "9-2-3，先算9-2=7，再算7-3=4。一步一步来，不会乱。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢算，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genChainQ, "oral", diff);
       }},
      {id:"math-mixed", title:"加减混合", ico:"🎲",
       sub:"连加、连减和填方框",
       teach:function(diff){
         return [
           teachSlide("🚶", "从左往右算",
             "一道题里有加有减，从左往右一步一步算。3+2-1，先算 3+2=5，再算 5-1=4。"),
           teachSlide("□", "方框里填几？",
             "□+4=9，想一想：几加4等于9？用减法想，9-4=5，所以方框里填5。"),
           teachSlide("⭐", "轮到你啦",
             "一步一步来，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genMixedOralQ, "oral", diff);
       }},
      {id:"math-missing", title:"加减填空", ico:"□",
       sub:"方框里填几",
       teach:function(diff){
         return [
           teachSlide("□", "方框是个小秘密",
             "□+4=9，方框里藏着一个数。想一想：几加4等于9？"),
           teachSlide("🔄", "用反过来的方法想",
             "加法填空用减法想：9-4=5，方框里填5。减法填空也可以反过来想。"),
           teachSlide("✅", "填完检查一下",
             "把答案放回方框里算一遍，对了就放心啦。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者说出方框里的数！")];
       },
       build:function(diff){
         return buildMathItems(genMissingQ, "oral", diff);
       }},
      {id:"math-foureq", title:"一图四式", ico:"🖼️",
       sub:"一幅图写四道算式",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎　🍎🍎", "看图写算式",
             "左边3个苹果，右边2个苹果。一共5个，可以写3+2=5，也可以写2+3=5。"),
           teachSlide("🔄", "还有两道减法",
             "一共5个，拿走左边的3个还剩2个：5-3=2。拿走右边的2个还剩3个：5-2=3。一幅图能写四道算式！"),
           teachSlide("⭐", "轮到你啦",
             "看清图，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genFourEqQ, "oral", diff);
       }},
      {id:"math-skipcount", title:"跳着数数", ico:"🐸",
       sub:"2个2个、5个5个数",
       teach:function(diff){
         return [
           teachSlide("🐸", "跳着数更快",
             "数很多东西的时候，可以跳着数：2、4、6、8，每次多2。5、10、15、20，每次多5。",
             null, {q:"2、4、6、□，□里填几？",
               choices:["7", "8", "9"], answer:"8",
               hint:"每次多2，6后面跳一步是8哦！"}),
           teachSlide("🖐️", "5个5个数",
             "一只手有5根手指。数手指可以5个5个数：5、10、15、20。10个10个数就是10、20、30。",
             null, {q:"5、10、15、□，□里填几？",
               choices:["16", "20", "25"], answer:"20",
               hint:"每次多5，15加5是20！"}),
           teachSlide("⭐", "轮到你啦",
             "看清每次多几，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSkipCountQ, "oral", diff);
       }},
      {id:"math-oddeven", title:"单数和双数", ico:"🧦",
       sub:"能配成对的是双数",
       teach:function(diff){
         return [
           teachSlide("🧦🧦", "配成对的是双数",
             "袜子2只配成一双。能两个两个配成对、没有剩下的数，叫双数：2、4、6、8、10。",
             null, {q:"8是单数还是双数？",
               choices:["单数", "双数"], answer:"双数",
               hint:"8能配成4对，没有剩下，是双数！"}),
           teachSlide("🧦", "剩一个的是单数",
             "两个两个配对，最后剩一个的数，叫单数：1、3、5、7、9。看个位就能知道：个位是0、2、4、6、8的是双数。",
             null, {q:"15是单数还是双数？",
               choices:["单数", "双数"], answer:"单数",
               hint:"15的个位是5，配对会剩一个，是单数！"}),
           teachSlide("⭐", "轮到你啦",
             "看个位，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genOddEvenQ, "oral", diff);
       }},
      {id:"math-mul", title:"乘法初步", ico:"✖️",
       sub:"几个几相加就是乘法",
       teach:function(diff){
         return [
           teachSlide("🍎🍎 🍎🍎 🍎🍎", "什么是乘法？",
             "3盘苹果，每盘2个。2+2+2=6，这是3个2相加，可以写成乘法 2×3=6，读作二乘三等于六。"),
           teachSlide("🎵", "乘法口诀",
             "二三得六，就是2×3=6。记住口诀，算乘法就快啦！"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genMulIntroQ, "oral", diff, 2);
       }}
    ]},
    {id:"math-word", title:"应用题", ico:"🛒",
     sub:"读懂题目，再列式计算", lessons:[
      {id:"math-shop", title:"购物应用题", ico:"🛒",
       sub:"买东西、付钱、找钱",
       teach:function(diff){
         return [
           teachSlide("👀", "什么是应用题？",
             "应用题是把数学藏在生活故事里。读题分三步：先看有什么，再看数字，最后看问什么。"),
           teachSlide("✏️✏️✏️", "举个例子",
             "买3支铅笔，每支2元。一共多少钱？3个2相加，2×3=6，一共6元。"),
           teachSlide("💰", "付钱找钱",
             "付的钱减去花的钱，就是找回的钱。付10元花6元，10-6=4，找回4元。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢读题，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genWordQ, "word", diff, 2);
       }},
      {id:"math-share", title:"分配与比较", ico:"🍓",
       sub:"平均分、还剩、谁多谁少",
       teach:function(diff){
         return [
           teachSlide("🍓🍓🍓🍓", "什么是平均分？",
             "平均分，就是每人分得一样多。4颗草莓平均分给2个小朋友，每人2颗。"),
           teachSlide("🌸🌸🌸🌸🌸", "谁多谁少",
             "求谁比谁多多少，用减法。5朵花比3朵花多2朵，5-3=2。"),
           teachSlide("⭐", "轮到你啦",
             "读清题目，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genWordQ, "word", diff, 2);
       }},
      {id:"math-money", title:"钱币与找零", ico:"💰",
       sub:"元角分，付钱找钱",
       teach:function(diff){
         return [
           teachSlide("💵", "认识钱币",
             "买东西要用钱。钱的单位有元、角、分。1元=10角，1角=10分。"),
           teachSlide("🛒", "付钱和找钱",
             "买6元的东西，付10元。找回的钱=付的钱-花的钱，10-6=4，找回4元。"),
           teachSlide("🔄", "换钱",
             "一张10元可以换10张1元。2张10元和3张1元合起来是23元。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genMoneyQ, "money", diff);
       }},
      {id:"math-life-word", title:"生活应用题", ico:"🏠",
       sub:"坐车、看书、长高、排队…",
       teach:function(diff){
         return [
           teachSlide("🚌", "生活里到处是数学",
             "坐公交车：上来人变多，用加法；下去人变少，用减法。先想一想：变多了还是变少了？",
             null, {q:"车上有6人，下去2人，现在有几人？",
               choices:["4人", "8人", "6人"], answer:"4人",
               hint:"下去变少了，6-2=4！"}),
           teachSlide("📖", "还剩多少",
             "一本书有10页，看了3页，还剩多少页？还剩的 = 一共的 - 已经看的，10-3=7，还剩7页。",
             null, {q:"绘本有9页，看了4页，还剩几页？",
               choices:["5页", "13页", "4页"], answer:"5页",
               hint:"9-4=5，还剩5页！"}),
           teachSlide("👀", "读题三步",
             "读应用题分三步：先看有什么，再看数字，最后看问什么。把故事在脑子里演一遍，就知道用加法还是减法啦。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢读题，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(function(R, d, g){
           return genWordQ(R, d, g, "life");
         }, "word", diff, 2);
       }},
      {id:"math-twostep-word", title:"两步应用题", ico:"🪜",
       sub:"先算一步，再算一步",
       teach:function(diff){
         return [
           teachSlide("🪜", "一步一步来",
             "有些应用题要算两步。车上原来有9人，下去3人，又上来2人。先算9-3=6，再算6+2=8，现在车上有8人。",
             null, {q:"有8本书，借出3本，又买2本，现在有几本？",
               choices:["7本", "13本", "3本"], answer:"7本",
               hint:"先算8-3=5，再算5+2=7！"}),
           teachSlide("💰", "买东西找钱",
             "买书花6元，买笔花2元，付10元。先算一共花了6+2=8元，再算找回10-8=2元。",
             null, {q:"买玩具花7元，买贴纸花1元，付10元，找回几元？",
               choices:["2元", "8元", "3元"], answer:"2元",
               hint:"先算7+1=8，再算10-8=2！"}),
           teachSlide("⭐", "轮到你啦",
             "先想第一步算什么，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(function(R, d, g){
           return genWordQ(R, d, g, "twostep");
         }, "word", diff, 2);
       }}
    ]},
    {id:"math-shape", title:"图形与单位", ico:"📐",
     sub:"图形、位置、时间和统计", lessons:[
      {id:"math-shapes", title:"图形认识", ico:"🔺",
       sub:"三角形、正方形、圆形…",
       teach:function(diff){
         return [
           teachSlide(shapeSVG(SHAPES[0]), "三角形",
             "三角形有3条边，3个角。屋顶、红领巾都是三角形的。"),
           teachSlide(shapeSVG(SHAPES[1]) + " " + shapeSVG(SHAPES[3]),
             "正方形和圆形",
             "正方形有4条一样长的边。圆形圆圆的，没有角，也没有直直的边。"),
           teachSlide(shapeSVG(SHAPES[2]), "长方形",
             "长方形也有4条边，对面的边一样长。书本、门都是长方形的。"),
           teachSlide("⭐", "轮到你啦",
             "看清图形，点一个答案，或者说出它的名字！")];
       },
       build:function(diff){
         return buildMathItems(genShapeQ, "shape", diff);
       }},
      {id:"math-position", title:"位置与方向", ico:"🧭",
       sub:"上下左右前后",
       teach:function(diff){
         return [
           teachSlide("🙌", "左和右",
             "伸出小手：写字的手是右手，另一边是左手。排队的时候，左边是前面，右边是后面。"),
           teachSlide("🦉", "上和下",
             "Sunny在树上，小花在树下。头顶的方向是上，脚下的方向是下。"),
           teachSlide("🔢", "第几个",
             "从左数，第1个、第2个、第3个……数的时候要说清从哪边开始数。"),
           teachSlide("⭐", "轮到你啦",
             "看清位置，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genPositionQ, "shape", diff);
       }},
      {id:"math-pattern", title:"找规律", ico:"🔍",
       sub:"数字和图形的秘密",
       teach:function(diff){
         return [
           teachSlide("2、4、6、8", "数字的规律",
             "2、4、6、8，每个数比前一个大2。下一个就是10。找规律先看相邻两个数相差几。"),
           teachSlide("🔴🔵🔴🔵", "图形的规律",
             "红圆、蓝圆、红圆、蓝圆，一组一组重复。下一个是红圆。"),
           teachSlide("⭐", "轮到你啦",
             "开动小脑筋，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genPatternQ, "pattern", diff);
       }},
      {id:"math-perim-area", title:"周长和面积", ico:"📐",
       sub:"围一圈有多长，占多大地方",
       teach:function(diff){
         return [
           teachSlide(rectSVG(5, 3, "米"), "什么是周长？",
             "围着图形走一圈的长度，就是周长。长方形周长 =（长+宽）×2。"),
           teachSlide('<span class="q-grid">🟦🟦🟦<br>🟦🟦🟦</span>',
             "什么是面积？",
             "面积是图形占的地方有多大。数一数小方格：每行3个，有2行，一共6个。"),
           teachSlide("⭐", "轮到你啦",
             "想一想是周长还是面积，再点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genPerimAreaQ, "shape", diff, 2);
       }},
      {id:"math-units", title:"单位换算", ico:"📏",
       sub:"长度、重量和时间",
       teach:function(diff){
         var slides = [
           teachSlide("📏", "长度单位",
             "量长度用米和厘米。铅笔短，用厘米；教室长，用米。1米=100厘米。"),
           teachSlide("⚖️", "重量单位",
             "称重量用千克和克。小朋友的体重用千克，硬币很轻，用克。1千克=1000克。"),
           teachSlide("🕐", "时间单位",
             "看时间用时和分。分针指着12，时针指着几，就是几时。1小时=60分钟。")];
         slides.push(teachSlide("⭐", "轮到你啦",
           "点一个答案，或者大声说出答案！"));
         return slides;
       },
       build:function(diff){
         return buildMathItems(genUnitQ, "unit", diff, 2);
       }},
      {id:"math-clock", title:"钟表时间", ico:"🕐",
       sub:"整时、半时和分钟",
       teach:function(diff){
         return [
           teachSlide("🕐", "认识钟面",
             "钟面上有时针和分针。短短的是时针，长长的是分针。分针指着12，时针指着几，就是几时。"),
           teachSlide("🕜", "半时",
             "分针指着6，就是半时。时针走过1，分针指着6，是1时半。"),
           teachSlide("⏰", "分钟",
             "分针走一个大格是5分钟。分针从12走到3，走了15分钟。1小时=60分钟。"),
           teachSlide("⭐", "轮到你啦",
             "看清钟面，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genClockQ, "clock", diff);
       }},
      {id:"math-classify", title:"分类计数", ico:"🧺",
       sub:"分一分，数一数",
       teach:function(diff){
         return [
           teachSlide("🍎🍌🍇", "先分类",
             "把一样的东西放在一起，就是分类。苹果、香蕉、葡萄都是水果。"),
           teachSlide("👆", "再计数",
             "数的时候只数要找的那一种，数一个做个记号，不重复也不漏掉。"),
           teachSlide("⭐", "轮到你啦",
             "仔细数一数，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genClassifyQ, "shape", diff);
       }},
      {id:"math-stats", title:"简单统计", ico:"📊",
       sub:"看图数一数，比一比",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎🍎", "用图来记录",
             "把数出来的数量画成一排一排的图，就是简单的统计图。哪一排最长，哪种就最多。"),
           teachSlide("🔢", "看图回答问题",
             "数一数每一排有几个，就能知道哪种最多、一共有几个、谁比谁多几个。"),
           teachSlide("⭐", "轮到你啦",
             "看清图，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genStatsQ, "shape", diff, 2);
       }},
      {id:"math-estimate", title:"估一估", ico:"👀",
       sub:"大约是多少",
       teach:function(diff){
         return [
           teachSlide("👀", "什么是估一估？",
             "不用数得准准确确，先猜一个大约的数，就是估一估。38大约是40，42也大约是40。",
             null, {q:"27大约是几十？",
               choices:["20", "30", "40"], answer:"30",
               hint:"27离30更近，大约是30！"}),
           teachSlide("🚪", "生活里估一估",
             "一扇门大约2米高，一支铅笔大约18厘米长，一节课大约40分钟。估的时候想一想生活里见过的大小。",
             null, {q:"一支铅笔大约有多长？",
               choices:["18厘米", "18米"], answer:"18厘米",
               hint:"铅笔短短的，用厘米量！"}),
           teachSlide("⭐", "轮到你啦",
             "选最接近的，点一个答案，或者说出来！")];
       },
       build:function(diff){
         return buildMathItems(genEstimateQ, "shape", diff);
       }}
    ]},
    {id:"math-g2", title:"二年级", ico:"✖️",
     sub:"乘法口诀、除法、100以内加减和长度", lessons:[
      {id:"math-koujue", title:"乘法口诀", ico:"🎵",
       sub:"一一得一，二二得四…",
       teach:function(diff){
         return [
           teachSlide("🎵", "什么是乘法口诀？",
             "乘法口诀是帮我们算乘法的小口诀。七八五十六，就是7×8=56。记住口诀，算得又快又对。"),
           teachSlide("🍎🍎🍎", "口诀怎么读？",
             "口诀里先说小的数，再说大的数，最后说得数。三五十五，就是3×5=15。得数比10小的时候，要加一个“得”字：三三得九。"),
           teachSlide("🔢", "举个例子",
             "每盘3个苹果，有4盘。想口诀：三四十二，3×4=12，一共有12个苹果。"),
           teachSlide("⭐", "轮到你啦",
             "想想口诀，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genKoujueQ, "g2", diff, 2);
       }},
      {id:"math-div", title:"除法初步", ico:"➗",
       sub:"平均分，用除法",
       teach:function(diff){
         return [
           teachSlide("🍓🍓🍓🍓🍓🍓", "什么是除法？",
             "把东西平均分，就是除法。6颗草莓平均分给2个小朋友，每人3颗，写成6÷2=3，读作6除以2等于3。"),
           teachSlide("🎵", "算除法想口诀",
             "算12÷3，想一想：三乘几等于12？三四十二，所以12÷3=4。"),
           teachSlide("🔄", "乘法和除法是好朋友",
             "3×4=12，所以12÷3=4，12÷4=3。一道乘法，能想出两道除法。"),
           teachSlide("⭐", "轮到你啦",
             "想想口诀，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genDivQ, "g2", diff, 2);
       }},
      {id:"math-hundred", title:"100以内加减法", ico:"🧮",
       sub:"进位加，退位减",
       teach:function(diff){
         return [
           teachSlide("🧮", "个位对个位",
             "算两位数加减法，个位和个位对齐，十位和十位对齐，从个位算起。"),
           teachSlide("➕", "进位加法",
             "算36+27：个位6+7=13，写3进1；十位3+2再加进位的1，等于6。所以36+27=63。"),
           teachSlide("➖", "退位减法",
             "算52-28：个位2不够减8，向十位借1，12-8=4；十位5借走1剩4，4-2=2。所以52-28=24。"),
           teachSlide("⭐", "轮到你啦",
             "慢慢算，点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genHundredQ, "g2", diff);
       }},
      {id:"math-length2", title:"长度单位进阶", ico:"📏",
       sub:"米和厘米换一换",
       teach:function(diff){
         return [
           teachSlide("📏", "1米=100厘米",
             "量长长的东西用米，量短短的东西用厘米。1米正好等于100厘米。"),
           teachSlide("🔄", "换一换",
             "3米就是3个100厘米，等于300厘米。250厘米里面有2个100厘米，还剩50厘米，所以250厘米=2米50厘米。"),
           teachSlide("👀", "估一估",
             "一扇门大约2米高，一张课桌大约70厘米高，一支铅笔大约18厘米长。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genLength2Q, "g2", diff, 2);
       }},
      {id:"math-muldiv-word", title:"乘除应用题", ico:"🍓",
       sub:"每份一样多，用乘除",
       teach:function(diff){
         return [
           teachSlide("🍓🍓🍓", "每份一样多",
             "有4盘草莓，每盘3颗，一共有多少颗？每份一样多，求一共多少，用乘法：3×4=12。",
             null, {q:"3袋糖，每袋5颗，一共有几颗？",
               choices:["8颗", "15颗", "35颗"], answer:"15颗",
               hint:"3个5相加，5×3=15！"}),
           teachSlide("🧺", "平均分用除法",
             "12颗草莓平均分给3个小朋友，每人几颗？平均分用除法：12÷3=4，每人4颗。",
             null, {q:"10个苹果平均分给2人，每人几个？",
               choices:["5个", "8个", "12个"], answer:"5个",
               hint:"想口诀：二五一十，10÷2=5！"}),
           teachSlide("⭐", "轮到你啦",
             "想想是乘法还是除法，点一个答案，或者说出答案！")];
       },
       build:function(diff){
         return buildMathItems(function(R, d, g){
           return Math.random() < 0.5
             ? genWordQ(R, d, 2, "life") : genDivWordQ(R, d);
         }, "word", diff, 2);
       }}
    ]},
    {id:"math-more", title:"课本补全", ico:"📚",
     sub:"沪教版一二年级各章节", lessons:[
      {id:"math-split", title:"分与合", ico:"🧩",
       sub:"5可以分成2和3",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎🍎🍎", "分一分",
             "5个苹果分成两堆，一堆2个，一堆3个。5可以分成2和3。"),
           teachSlide("🤝", "合一合",
             "2和3合起来是5。分与合是好朋友：5分成2和3，2和3合成5。"),
           teachSlide("🧮", "想一想",
             "8可以分成3和几？8-3=5，所以8可以分成3和5。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSplitQ, "oral", diff);
       }},
      {id:"math-zero", title:"0的认识", ico:"⭕",
       sub:"一个也没有，用0表示",
       teach:function(diff){
         return [
           teachSlide("🍪", "一个也没有",
             "盘子里有3块饼干，吃掉3块，一个也不剩。一个也没有，用0表示。"),
           teachSlide("➕", "加0减0",
             "5+0=5，加上0什么也没加。5-0=5，减去0什么也没拿走。"),
           teachSlide("🔢", "0排在哪里",
             "数字排队：0、1、2、3……0在最前面，比1小。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genZeroQ, "oral", diff);
       }},
      {id:"math-solid", title:"认识立体图形", ico:"🎲",
       sub:"长方体、正方体、圆柱和球",
       teach:function(diff){
         return [
           teachSlide("🧱🎲", "长方体和正方体",
             "鞋盒是长方体，魔方是正方体。正方体每个面都是正方形。"),
           teachSlide("🥫⚽", "圆柱和球",
             "易拉罐是圆柱，上下是圆形。皮球是球，能向四面八方滚动。"),
           teachSlide("👀", "找一找",
             "教室里找一找：书本是长方体，粉笔盒是正方体，水杯像圆柱。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSolidQ, "shape", diff);
       }},
      {id:"math-clock-hour", title:"认识钟表·整时", ico:"🕐",
       sub:"分针指12，时针指几是几时",
       teach:function(diff){
         return [
           teachSlide("🕐", "认识钟面",
             "钟面上有时针和分针。短短的是时针，长长的是分针。"),
           teachSlide("⏰", "整时",
             "分针指着12，时针指着几，就是几时。时针指7，是7时。"),
           teachSlide("🌞", "一天的整时",
             "早上7时起床，中午12时吃饭，晚上9时睡觉。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genClockQ, "clock", diff);
       }},
      {id:"math-word10", title:"10以内应用题", ico:"🛒",
       sub:"读懂题目，再列式",
       teach:function(diff){
         return [
           teachSlide("👀", "读题三步",
             "先看有什么，再看数字，最后看问什么。"),
           teachSlide("🍎", "举个例子",
             "小明有4个苹果，又买了3个，一共有几个？4+3=7，一共有7个。"),
           teachSlide("✏️", "想一想",
             "变多了用加法，变少了用减法。想清楚再列式。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genWordQ, "word", diff);
       }},
      {id:"math-count-compare", title:"数一数比多少", ico:"🐊",
       sub:"谁多谁少，比一比",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎🍌🍌", "数一数",
             "数东西一个一个数。3个苹果，2根香蕉，苹果比香蕉多。"),
           teachSlide("🐊", "比多少",
             "比多少的符号像鳄鱼的嘴巴：大口对着大数。3>2。"),
           teachSlide("⚖️", "一样多",
             "两个数一样多，中间填等号。4=4。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genCompareQ, "compare", diff);
       }},
      {id:"math-review-g1a", title:"一年级上册复习", ico:"🏆",
       sub:"认数、加减、图形大复习",
       teach:function(diff){
         return [
           teachSlide("🔢", "认数和加减",
             "10以内数的认识、加法和减法，我们都学过啦。"),
           teachSlide("🔺", "图形和位置",
             "三角形、正方形、圆形，还有上下左右前后。"),
           teachSlide("⭐", "大复习",
             "把学过的本领都用出来，你是最棒的！"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genReview1Q, "oral", diff);
       }},
      {id:"math-sub20", title:"20以内退位减法", ico:"💥",
       sub:"破十法和想加算减",
       teach:function(diff){
         return [
           teachSlide("💥", "破十法",
             "算13-8，把13分成10和3。10-8=2，2+3=5，所以13-8=5。"),
           teachSlide("🔄", "想加算减",
             "算13-8，想一想：8加几等于13？8+5=13，所以13-8=5。"),
           teachSlide("🖐️", "练一练",
             "15-9：10-9=1，1+5=6。慢慢算，你可以的！"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSub20Q, "oral", diff);
       }},
      {id:"math-hundred-sense", title:"100以内数的认识", ico:"🔢",
       sub:"几个十，几个一",
       teach:function(diff){
         return [
           teachSlide("🧮", "数位",
             "36里面有3个十和6个一。右边的数位是个位，左边的数位是十位。"),
           teachSlide("🔢", "读数",
             "45读作四十五。先读十位，再读个位。"),
           teachSlide("🐊", "比大小",
             "比两位数，先看十位。十位大的数就大。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genHundredSenseQ, "oral", diff);
       }},
      {id:"math-shape-group", title:"图形的拼组", ico:"🧩",
       sub:"数一数拼图里的图形",
       teach:function(diff){
         return [
           teachSlide("🔺🟦", "拼一拼",
             "三角形和正方形能拼成小房子。图形拼在一起，变成新图形。"),
           teachSlide("👆", "数一数",
             "数图形的时候，只数要找的那一种，数一个做个记号。"),
           teachSlide("👀", "看一看",
             "拼图里有几个三角形？几个正方形？仔细数。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genShapeCountQ, "shape", diff);
       }},
      {id:"math-sort", title:"分类与整理", ico:"🧺",
       sub:"分一分，数一数，比一比",
       teach:function(diff){
         return [
           teachSlide("🍎🍌🍇", "先分类",
             "把一样的东西放在一起，就是分类。苹果、香蕉、葡萄都是水果。"),
           teachSlide("👆", "再计数",
             "数的时候只数要找的那一种，不重复也不漏掉。"),
           teachSlide("📊", "比一比",
             "数完比一比，哪种最多，哪种最少。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSortQ, "shape", diff);
       }},
      {id:"math-pattern2", title:"找规律", ico:"🔍",
       sub:"数字和图形的秘密",
       teach:function(diff){
         return [
           teachSlide("2、4、6、8", "数字的规律",
             "2、4、6、8，每个数比前一个大2。下一个就是10。"),
           teachSlide("🔴🔵🔴🔵", "图形的规律",
             "红圆、蓝圆、红圆、蓝圆，一组一组重复。下一个是红圆。"),
           teachSlide("⭐", "找一找",
             "找规律先看相邻两个数相差几，或者看图形怎么重复。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genPatternQ, "pattern", diff);
       }},
      {id:"math-word20", title:"20以内应用题", ico:"🛒",
       sub:"两步想一想",
       teach:function(diff){
         return [
           teachSlide("👀", "读清题目",
             "先看有什么，再看数字，最后看问什么。"),
           teachSlide("🍓", "举个例子",
             "有15颗草莓，吃掉6颗，还剩几颗？15-6=9，还剩9颗。"),
           teachSlide("✏️", "列式计算",
             "变多了用加法，变少了用减法。算完检查一下。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genWordQ, "word", diff);
       }},
      {id:"math-review-g1b", title:"一年级下册复习", ico:"🏆",
       sub:"20以内加减、100以内数大复习",
       teach:function(diff){
         return [
           teachSlide("🧮", "加减法",
             "凑十法、破十法，20以内加减我们都会啦。"),
           teachSlide("🔢", "100以内的数",
             "几个十几个一，比大小，我们都学过。"),
           teachSlide("⭐", "大复习",
             "把学过的本领都用出来，你是最棒的！"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genReview1Q, "oral", diff);
       }},
      {id:"math-times", title:"倍的认识", ico:"✖️",
       sub:"3的2倍就是2个3相加",
       teach:function(diff){
         return [
           teachSlide("🍎🍎 🍎🍎", "什么是倍",
             "小明有2个苹果，小红有2个2相加，4个苹果。小红的是小明的2倍。"),
           teachSlide("🧮", "求几倍",
             "3的4倍，就是4个3相加，3×4=12。"),
           teachSlide("🔄", "是几倍",
             "12是3的几倍？12里面有4个3，所以12是3的4倍。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genTimesQ, "g2", diff, 2);
       }},
      {id:"math-div-word", title:"除法应用题", ico:"🍓",
       sub:"平均分和装袋子",
       teach:function(diff){
         return [
           teachSlide("🍓🍓🍓🍓🍓🍓", "平均分",
             "6颗草莓平均分给2个小朋友，每人3颗。6÷2=3。"),
           teachSlide("🛍️", "装袋子",
             "12个苹果，每3个装一袋，可以装4袋。12÷3=4。"),
           teachSlide("🎵", "想口诀",
             "算除法想乘法口诀：三四十二。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genDivWordQ, "word", diff, 2);
       }},
      {id:"math-angle", title:"角的初步认识", ico:"📐",
       sub:"直角、锐角和钝角",
       teach:function(diff){
         return [
           teachSlide("📐", "认识角",
             "角有一个顶点和两条边。三角板上最大的角是直角。"),
           teachSlide("🔺", "锐角和钝角",
             "比直角小的角叫锐角，比直角大、比平角小的角叫钝角。"),
           teachSlide("👀", "找一找",
             "书本的角是直角，红领巾上有锐角和钝角。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genAngleQ, "shape", diff, 2);
       }},
      {id:"math-view", title:"观察物体", ico:"👀",
       sub:"从前面、上面看一看",
       teach:function(diff){
         return [
           teachSlide("🐘", "从前面看",
             "站在大象前面，看到脸和长鼻子。站在后面，看到尾巴。"),
           teachSlide("🥫", "从上面看",
             "从上面看圆柱，看到圆形。从上面看正方体，看到正方形。"),
           teachSlide("🔄", "换个方向",
             "站的位置不一样，看到的样子也不一样。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genViewQ, "shape", diff);
       }},
      {id:"math-hundred-chain", title:"100以内连加连减", ico:"🚂",
       sub:"三个数，从左往右算",
       teach:function(diff){
         return [
           teachSlide("🚶", "从左往右",
             "36+27-18，先算36+27=63，再算63-18=45。"),
           teachSlide("🧮", "进位退位",
             "个位对个位，十位对十位，从个位算起。"),
           teachSlide("✅", "检查一下",
             "算完一步，再算下一步，一步一步来不会乱。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genHundredQ, "g2", diff);
       }},
      {id:"math-stats-table", title:"统计表", ico:"📊",
       sub:"看图数一数，填一填",
       teach:function(diff){
         return [
           teachSlide("🍎🍎🍎🍎", "用图记录",
             "把数量画成一排一排的图，就是简单的统计图。"),
           teachSlide("🔢", "看图回答",
             "数一数每一排有几个，就知道哪种最多、一共有几个。"),
           teachSlide("📊", "比一比",
             "哪一排最长，哪种就最多。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genStatsQ, "shape", diff, 2);
       }},
      {id:"math-mul-word", title:"乘法应用题", ico:"🛒",
       sub:"每盘几个，有几盘",
       teach:function(diff){
         return [
           teachSlide("✏️✏️✏️", "举个例子",
             "买3支铅笔，每支2元。一共多少钱？2×3=6，一共6元。"),
           teachSlide("🎵", "想口诀",
             "每盘4个苹果，有5盘。想口诀：四五二十，4×5=20。"),
           teachSlide("👀", "读题",
             "先看每份几个，再看有几份，用乘法。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genKoujueQ, "word", diff, 2);
       }},
      {id:"math-review-g2a", title:"二年级上册复习", ico:"🏆",
       sub:"乘法口诀、除法、长度大复习",
       teach:function(diff){
         return [
           teachSlide("🎵", "乘法口诀",
             "一一得一，二二得四……口诀我们都背熟啦。"),
           teachSlide("➗", "除法初步",
             "平均分用除法，算除法想口诀。"),
           teachSlide("📏", "长度单位",
             "1米=100厘米，量长东西用米，量短东西用厘米。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genReview2Q, "g2", diff, 2);
       }},
      {id:"math-remainder", title:"有余数的除法", ico:"🍓",
       sub:"分不完，剩下的叫余数",
       teach:function(diff){
         return [
           teachSlide("🍓🍓🍓🍓🍓🍓🍓", "分一分",
             "7颗草莓平均分给2个小朋友，每人3颗，还剩1颗。"),
           teachSlide("➗", "写一写",
             "7÷2=3……1，3是商，1是余数。"),
           teachSlide("⚠️", "余数要小",
             "余数一定要比除数小。余数比除数大，说明还能再分。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genRemainderQ, "g2", diff, 2);
       }},
      {id:"math-bignum", title:"万以内数的认识", ico:"🔢",
       sub:"千位、百位、十位、个位",
       teach:function(diff){
         return [
           teachSlide("🔢", "数位",
             "1234里面有1个千、2个百、3个十和4个一。"),
           teachSlide("👆", "从右边数",
             "从右边数：个位、十位、百位、千位。"),
           teachSlide("🐊", "比大小",
             "比大小先看千位，千位一样再看百位。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genBigNumQ, "g2", diff, 2);
       }},
      {id:"math-weight", title:"克和千克", ico:"⚖️",
       sub:"轻的用克，重的用千克",
       teach:function(diff){
         return [
           teachSlide("🥚", "克",
             "鸡蛋很轻，大约50克。轻的东西用克做单位。"),
           teachSlide("🏋️", "千克",
             "小朋友的体重大约25千克。重的东西用千克做单位。"),
           teachSlide("🔄", "换一换",
             "1千克=1000克。2千克就是2000克。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genWeightQ, "unit", diff, 2);
       }},
      {id:"math-order", title:"混合运算", ico:"🧮",
       sub:"先乘除，后加减",
       teach:function(diff){
         return [
           teachSlide("✖️", "先乘除",
             "3×4+5，先算乘法3×4=12，再算12+5=17。"),
           teachSlide("➗", "后加减",
             "12÷3+4，先算除法12÷3=4，再算4+4=8。"),
           teachSlide("🔢", "小括号",
             "有小括号，先算小括号里面的。(2+3)×4，先算2+3=5，再算5×4=20。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genOrderQ, "oral", diff, 2);
       }},
      {id:"math-equation", title:"方程初步·方框填数", ico:"□",
       sub:"天平两边一样重",
       teach:function(diff){
         return [
           teachSlide("⚖️", "天平",
             "天平两边一样重，左边等于右边。□+3=8，方框里藏着一个数。"),
           teachSlide("🔄", "反过来想",
             "□+3=8，用减法想：8-3=5，□里填5。"),
           teachSlide("✅", "检查一下",
             "把5放回方框：5+3=8，对啦！"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genEquationQ, "oral", diff, 2);
       }},
      {id:"math-symmetry", title:"轴对称和平移", ico:"🦋",
       sub:"对折后两边一模一样",
       teach:function(diff){
         return [
           teachSlide("🦋", "轴对称",
             "蝴蝶对折后，左右两边一模一样，这叫轴对称。"),
           teachSlide("⭕", "对称轴",
             "圆的对称轴有无数条，正方形有4条，长方形有2条。"),
           teachSlide("🛗", "平移和旋转",
             "电梯上下移动是平移，风车转动是旋转。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genSymmetryQ, "shape", diff, 2);
       }},
      {id:"math-time2", title:"时、分、秒", ico:"⏱️",
       sub:"1时=60分，1分=60秒",
       teach:function(diff){
         return [
           teachSlide("🕐", "时和分",
             "1时=60分。分针走一圈是1时。"),
           teachSlide("⏱️", "分和秒",
             "1分=60秒。眨一下眼大约1秒。"),
           teachSlide("🏃", "比一比",
             "跑50米大约10秒，上一节课40分钟。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genTimeQ, "clock", diff, 2);
       }},
      {id:"math-data", title:"数据收集整理", ico:"📊",
       sub:"数一数，记一记，比一比",
       teach:function(diff){
         return [
           teachSlide("👆", "收集数据",
             "数一数每种东西有几个，记下来，就是收集数据。"),
           teachSlide("📊", "整理数据",
             "把数量画成图，哪一排最长，哪种就最多。"),
           teachSlide("🔢", "回答问题",
             "看图能知道哪种最多、一共有几个、谁比谁多几个。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genStatsQ, "shape", diff, 2);
       }},
      {id:"math-review-g2b", title:"二年级下册复习", ico:"🏆",
       sub:"有余数除法、万以内数大复习",
       teach:function(diff){
         return [
           teachSlide("➗", "有余数的除法",
             "余数要比除数小，算除法想口诀。"),
           teachSlide("🔢", "万以内的数",
             "千位、百位、十位、个位，比大小先看千位。"),
           teachSlide("⚖️", "克和千克",
             "1千克=1000克，轻的用克，重的用千克。"),
           teachSlide("⭐", "轮到你啦",
             "点一个答案，或者大声说出答案！")];
       },
       build:function(diff){
         return buildMathItems(genReview2Q, "g2", diff, 2);
       }}
    ]}
  ];




  /* 小白先修 bridging slides for every 基础教学 lesson:
     each existing basic lesson now opens with two extra
     from-zero slides — what to recall first (with a life
     example) and how to think about the questions — so a
     beginner is never dropped into a new topic cold. The
     🌱零基础起步 group itself is already from-zero and is
     not wrapped. */
  var MATH_BRIDGE = {
    "math-numbers":["先数一数：手指点一个说一个，最后数到几就是几个。数字排着队，往后数变大，往前数变小。",
      "看到15别慌：左边是1个十，右边是5个一。先看十位，再看个位，慢慢读。"],
    "math-compare":["比多少先数一数：哪一堆多，哪个数就大。5个苹果比3个苹果多，所以5比3大。",
      "符号像鳄鱼嘴巴：大口对大数，尖尖对小数。先比十位，十位一样再比个位。"],
    "math-add":["加法就是合起来：原来有几个，又来了几个，一共几个。变多了，想到加法。",
      "不会算就接着数：算4+3，从4往后数3个：5、6、7。手指帮忙，不丢人。"],
    "math-sub":["减法就是拿走：原来有几个，拿走几个，还剩几个。变少了，想到减法。",
      "不会算就倒着数：算7-3，从7往前数3个：6、5、4。还剩的数就是答案。"],
    "math-maketen":["先复习10的好朋友：1和9、2和8、3和7、4和6、5和5，合起来正好是10。",
      "算8+5，先想8还差2凑成10，把5分成2和3。先凑十，再加剩下的。"],
    "math-chain":["连加连减就是一步一步走：先算前两个数，把答案记在心里，再算下一步。",
      "像上楼梯，一次上一级。2+3+4，先算2+3=5，再算5+4=9，不跳步。"],
    "math-mixed":["一道题里有加有减，先看清每个符号：加号合起来，减号拿走，别看反。",
      "从左往右一步一步算。遇到方框，想一想：几加4等于9？用反过来的方法想。"],
    "math-missing":["方框里藏着一个小秘密数字。先读一遍算式：几加4等于9？",
      "加法填空用减法想，减法填空反过来想。填完把答案放回去算一遍检查。"],
    "math-foureq":["一幅图里有两部分：左边几个，右边几个，一共几个。先数清三个数。",
      "两部分合起来写两道加法，一共拿走一部分写两道减法，一共四道算式。"],
    "math-skipcount":["一个一个数太慢时，可以跳着数：2、4、6、8，每次多2，像小青蛙跳荷叶。",
      "先看相邻两个数相差几，每次就跳几。5、10、15，每次多5，下一个是20。"],
    "math-oddeven":["把东西两个两个配成对：袜子配成一双，没有剩下，就是双数。",
      "配完剩一个的是单数。看个位最快：个位是0、2、4、6、8的是双数。"],
    "math-mul":["乘法是加法的简便写法：3盘苹果每盘2个，2+2+2，就是3个2相加，写成2×3。",
      "先数清：每份几个，有几份。几个几相加，就能写成乘法，再想口诀。"],
    "math-shop":["买东西要付钱：每样几元，买几样，一共几元。付的钱比花的钱多，要找钱。",
      "先读题：买什么、每样几元、问什么。一共用加法或乘法，找钱用减法。"],
    "math-share":["平均分就是每人一样多：4颗草莓分给2人，每人2颗，谁也不多谁也不少。",
      "谁比谁多多少，用减法。先数清两个数，再想：多出来的部分是几？"],
    "math-money":["钱的单位有元、角、分：1元=10角。买东西先看价格牌上是几元几角。",
      "找回的钱=付的钱-花的钱。付10元花6元，10-6=4，找回4元。"],
    "math-life-word":["生活里到处是数学：上车变多，下车变少；看完的页数越多，剩下的越少。",
      "读题三步：看有什么、看数字、看问什么。先想变多还是变少，再列算式。"],
    "math-twostep-word":["有些故事要算两步：先发生一件事，再发生一件事。别急着写答案。",
      "先算第一步，把结果记下来，再算第二步。像走楼梯，一级一级来。"],
    "math-shapes":["图形就在身边：屋顶像三角形，书本像长方形，皮球圆圆的是圆形。",
      "认图形看边和角：三角形3条边，正方形4条边一样长，圆形没有角。"],
    "math-position":["位置词天天用：书在桌子上面，猫在桌子下面；写字的手是右手。",
      "说位置要说清跟谁比、从哪边数。第几个，要从头一个一个数。"],
    "math-pattern":["规律就是重复出现的秘密：红、蓝、红、蓝，一组一组排下去。",
      "数字规律看相差几，图形规律看一组有几个。先找重复的那一小组。"],
    "math-perim-area":["周长是围一圈有多长，像给花坛围篱笆；面积是占多大地方，像铺地砖。",
      "先分清问的是周长还是面积：围一圈用周长，铺满用面积，别混淆。"],
    "math-units":["量东西要用单位：铅笔短用厘米，教室长用米；硬币轻用克，体重用千克。",
      "先想东西的大小轻重，再选单位。1米=100厘米，1千克=1000克，1小时=60分钟。"],
    "math-clock":["钟面上有两根针：短短的是时针，长长的是分针。分针指12，就是整时。",
      "先看分针指哪里，再看时针指几。分针指6是半时，走一个大格是5分钟。"],
    "math-classify":["分类就是把一样的东西放一起：水果放一堆，文具放一堆，玩具放一堆。",
      "先想按什么分，再数要找的那一种。数一个做个记号，不重复不漏掉。"],
    "math-stats":["统计就是把数出来的数量画成图：一排越长，数量越多，一眼就能看出来。",
      "看图先数每一排有几个，再回答：哪种最多、一共几个、谁比谁多几个。"],
    "math-estimate":["估一估就是先猜个大约的数，不用准准确确：38大约是40，因为离40更近。",
      "想一想生活里的大小：一扇门大约2米高，一支铅笔大约18厘米长。"],
    "math-koujue":["口诀是乘法的小口诀：三四十二，就是3×4=12。先懂乘法是几个几相加，再背口诀。",
      "口诀先说小的数，再说大的数，最后说得数。得数小于10要加“得”字。"],
    "math-div":["除法就是平均分：6颗草莓平均分给2人，每人3颗，写成6÷2=3。",
      "算除法想口诀：12÷3，想三乘几等于12，三四十二，所以12÷3=4。"],
    "math-hundred":["两位数加减，个位对个位、十位对十位，从个位算起，像排队对齐。",
      "个位满十向十位进1，个位不够减向十位借1。一步一步，慢慢算。"],
    "math-length2":["量长东西用米，量短东西用厘米：1米=100厘米，一扇门大约2米高。",
      "换单位先想：几米就是几个100厘米。250厘米是2米50厘米。"],
    "math-muldiv-word":["每份一样多，求一共多少，用乘法；平均分求每份多少，用除法。",
      "先读题想一想：是合起来求一共，还是分开求每份？想清楚再列式。"]
  };
  (function(){
    var basicIds = ["math-oral", "math-word", "math-shape", "math-g2"];
    MATH_GROUPS.forEach(function(G){
      if(basicIds.indexOf(G.id) < 0) return;
      G.lessons.forEach(function(L){
        var bridge = MATH_BRIDGE[L.id];
        if(!bridge || L._bridged) return;
        L._bridged = true;
        var origTeach = L.teach;
        L.teach = function(diff){
          return [
            teachSlide("🌱", "小白先修：先想一想", bridge[0]),
            teachSlide("👀", "想一想：这样做题", bridge[1])
          ].concat(origTeach(diff));
        };
      });
    });
  })();


  /* ---------- grades 3-6 math lessons （沪教版数学） ----------
     14-15 lessons per semester, teach-first, generated questions;
     difficulty scales the number range within each grade. */
  var MATH36 = [{"id":"math-g3a-01","title":"万以内加法","sub":"三年级上册 · 三、四位数加法","ico":"➕","gen":"addBig","teach":["万以内加法和两位数加法一样：相同数位对齐，从个位加起，哪一位满十就向前一位进1。","比如365+278：个位5+8=13写3进1，十位6+7+1=14写4进1，百位3+2+1=6，结果是643。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-02","title":"万以内减法","sub":"三年级上册 · 三、四位数减法","ico":"➖","gen":"subBig","teach":["万以内减法：相同数位对齐，从个位减起，哪一位不够减就向前一位借1。","比如643-278：个位3不够减8，借1变成13-8=5，十位4借走1剩3，3不够减7再借，13-7=6，百位6借走1剩5，5-2=3，结果是365。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-03","title":"一位数乘两位数","sub":"三年级上册 · 把两位数拆开乘","ico":"✖️","gen":"mul1x2","teach":["一位数乘两位数，可以把两位数拆成整十数和一位数，分别乘再相加。","比如23×3：20×3=60，3×3=9，60+9=69。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-04","title":"一位数乘三位数","sub":"三年级上册 · 逐位相乘","ico":"✖️","gen":"mul1x3","teach":["一位数乘三位数，从个位乘起，哪一位乘得的积满几十就向前一位进几。","比如132×3：2×3=6，3×3=9，1×3=3，结果是396。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-05","title":"整十整百数乘一位数","sub":"三年级上册 · 先乘再添0","ico":"🔢","gen":"mulTens","teach":["整十、整百数乘一位数，先算0前面的数，再在积的末尾添上相同个数的0。","比如300×4：先算3×4=12，再添两个0，结果是1200。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-06","title":"一位数除两位数","sub":"三年级上册 · 平均分一分","ico":"➗","gen":"div1x2","teach":["一位数除两位数，从十位除起，商写在十位上，再把余下的和个位合起来继续除。","比如48÷4：十位4÷4=1，个位8÷4=2，结果是12。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-07","title":"一位数除三位数","sub":"三年级上册 · 逐位相除","ico":"➗","gen":"div1x3","teach":["一位数除三位数，从百位除起，一位一位往下除，商的数位要对齐。","比如369÷3：3÷3=1，6÷3=2，9÷3=3，结果是123。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-08","title":"有余数的除法","sub":"三年级上册 · 余数比除数小","ico":"➗","gen":"divRem","teach":["有余数的除法中，余数一定要比除数小。被除数=商×除数+余数。","比如17÷5：5×3=15，17-15=2，商是3，余数是2，2比5小。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-09","title":"倍的应用","sub":"三年级上册 · 求一个数是另一个数的几倍","ico":"🐰","gen":"times","teach":["求一个数是另一个数的几倍，用除法；求一个数的几倍是多少，用乘法。","比如12是4的几倍：12÷4=3。4的3倍是多少：4×3=12。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-10","title":"长方形和正方形的周长","sub":"三年级上册 · 围一圈的长度","ico":"📐","gen":"perim","teach":["长方形周长=（长+宽）×2，正方形周长=边长×4。","比如长6厘米、宽4厘米的长方形，周长是（6+4）×2=20厘米。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-11","title":"周长应用题","sub":"三年级上册 · 篱笆、铁丝问题","ico":"🏡","gen":"perimWord","teach":["求篱笆长、铁丝长，就是求图形的周长。靠墙围篱笆时，只围三条边。","比如正方形花坛边长5米，围一圈篱笆要5×4=20米。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-12","title":"分数的初步认识","sub":"三年级上册 · 几分之一","ico":"🍰","gen":"fracIntro","teach":["把一个整体平均分成几份，每份就是它的几分之一。分母表示平均分的份数，分子表示取的份数。","把一个蛋糕平均分成4份，每份是这个蛋糕的1/4。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-13","title":"分数大小比较","sub":"三年级上册 · 同分母比分子","ico":"⚖️","gen":"fracCmp","teach":["分母相同的分数，分子大的分数大；分子相同的分数，分母小的分数大。","比如3/5和2/5：分母相同，3比2大，所以3/5大。1/2和1/3：分子相同，分母2比3小，所以1/2大。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3a-14","title":"三年级上册复习","sub":"三年级上册 · 加减乘除、周长与分数","ico":"🏆","gen":"review","teach":["这一学期我们学了万以内加减法、一位数乘除多位数、周长和分数初步。","复习时先想清方法，再认真计算，算完检查一遍。"],"semGens":["addBig","subBig","mul1x2","mul1x3","mulTens","div1x2","div1x3","divRem","times","perim","perimWord","fracIntro","fracCmp","review"]},{"id":"math-g3b-01","title":"两位数乘两位数","sub":"三年级下册 · 拆开来乘","ico":"✖️","gen":"mul2x2","teach":["两位数乘两位数，把第二个乘数拆成整十数和一位数，分别乘再相加。","比如23×12：23×10=230，23×2=46，230+46=276。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-02","title":"三位数乘两位数","sub":"三年级下册 · 逐位相乘再相加","ico":"✖️","gen":"mul3x2","teach":["三位数乘两位数，先用个位上的数乘，再用十位上的数乘，最后把两次的积相加。","比如123×12：123×2=246，123×10=1230，246+1230=1476。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-03","title":"整十数除法","sub":"三年级下册 · 先除再添0","ico":"➗","gen":"divTens","teach":["整十、整百数除以一位数，先算0前面的数，再在商的末尾添0。","比如600÷3：先算6÷3=2，再添两个0，结果是200。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-04","title":"两位数除三位数","sub":"三年级下册 · 估一估商","ico":"➗","gen":"div2x3","teach":["两位数除三位数，先看被除数的前两位，估一估商是几，再试乘检查。","比如360÷30：36÷3=12，所以360÷30=12。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-05","title":"商中间有0的除法","sub":"三年级下册 · 不够除就商0","ico":"0️⃣","gen":"divZero","teach":["除法中哪一位不够除，就在那一位商0占位，不能漏掉。","比如408÷4：4÷4=1，0÷4=0，8÷4=2，结果是102。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-06","title":"年、月、日","sub":"三年级下册 · 大月小月与闰年","ico":"📅","gen":"date","teach":["一年有12个月，大月31天，小月30天，2月平年28天、闰年29天。","一、三、五、七、八、十、十二月是大月。记住歌诀：七个大月心中装。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-07","title":"24时计时法","sub":"三年级下册 · 下午3时是15时","ico":"🕐","gen":"time24","teach":["24时计时法：下午的时间加12。比如上午9时是9时，下午3时是15时。","晚上8时用24时计时法是20时，因为8+12=20。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-08","title":"面积的认识","sub":"三年级下册 · 物体表面的大小","ico":"🟦","gen":"areaIntro","teach":["物体表面或平面图形的大小，叫做面积。比较面积可以数方格。","边长1厘米的正方形，面积是1平方厘米。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-09","title":"长方形的面积","sub":"三年级下册 · 长乘宽","ico":"📐","gen":"areaRect","teach":["长方形面积=长×宽。数一数方格：每行几个，有几行，相乘就是面积。","比如长6厘米、宽4厘米的长方形，面积是6×4=24平方厘米。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-10","title":"正方形的面积","sub":"三年级下册 · 边长乘边长","ico":"⬛","gen":"areaSquare","teach":["正方形面积=边长×边长。","比如边长5厘米的正方形，面积是5×5=25平方厘米。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-11","title":"面积单位换算","sub":"三年级下册 · 平方厘米、平方分米、平方米","ico":"🔄","gen":"areaUnit","teach":["1平方米=100平方分米，1平方分米=100平方厘米。相邻面积单位进率是100。","比如3平方米=300平方分米，500平方厘米=5平方分米。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-12","title":"同分母分数加减","sub":"三年级下册 · 分母不变，分子相加减","ico":"🍰","gen":"fracAddSub","teach":["同分母分数相加减，分母不变，只把分子相加减。","比如2/5+1/5=3/5，4/7-1/7=3/7。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-13","title":"条形统计图","sub":"三年级下册 · 看图回答问题","ico":"📊","gen":"barChart","teach":["条形统计图用直条的长短表示数量。直条越长，数量越多。","看图先找横轴和纵轴，再读出每个直条表示的数。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g3b-14","title":"三年级下册复习","sub":"三年级下册 · 乘除、面积与时间","ico":"🏆","gen":"review","teach":["这一学期我们学了两位数乘法、除法、年月日、面积和统计图。","复习时先想清方法，再认真计算。"],"semGens":["mul2x2","mul3x2","divTens","div2x3","divZero","date","time24","areaIntro","areaRect","areaSquare","areaUnit","fracAddSub","barChart","review"]},{"id":"math-g4a-01","title":"亿以内数的认识","sub":"四年级上册 · 数位与计数单位","ico":"🔢","gen":"bigNum","teach":["数位从右往左：个、十、百、千、万、十万、百万、千万、亿。10个一万是十万，10个十万是一百万。","比如3050000读作三百零五万，3在百万位上，表示3个百万。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-02","title":"大数的读写","sub":"四年级上册 · 分级读写","ico":"✍️","gen":"bigRead","teach":["读大数先分级：亿级、万级、个级。每级按个级的读法读，再加级名。","比如12030000读作一千二百零三万。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-03","title":"大数比较与改写","sub":"四年级上册 · 改写成万作单位","ico":"⚖️","gen":"bigCmp","teach":["比较大数，先比位数，位数多的数大。整万数改写成用万作单位，去掉末尾4个0，加万字。","比如450000=45万，450000比440000大。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-04","title":"四舍五入求近似数","sub":"四年级上册 · 看下一位","ico":"🎯","gen":"roundNum","teach":["四舍五入：要保留的数位下一位小于5就舍去，大于或等于5就向前一位进1。","比如38400四舍五入到万位：千位是8，大于5进1，约是4万。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-05","title":"加法运算律","sub":"四年级上册 · 交换律与结合律","ico":"➕","gen":"addLaw","teach":["加法交换律：a+b=b+a。加法结合律：（a+b）+c=a+（b+c）。凑整能让计算简便。","比如36+48+64：先算36+64=100，再加48得148。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-06","title":"乘法运算律","sub":"四年级上册 · 交换、结合与分配","ico":"✖️","gen":"mulLaw","teach":["乘法交换律：a×b=b×a。乘法分配律：（a+b）×c=a×c+b×c。","比如25×17×4：先算25×4=100，再乘17得1700。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-07","title":"整数四则混合运算","sub":"四年级上册 · 先乘除后加减","ico":"🧮","gen":"mixedInt","teach":["四则混合运算：先算乘除，后算加减；有括号先算括号里面的。","比如3+4×5：先算4×5=20，再算3+20=23。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-08","title":"分数的初步认识（二）","sub":"四年级上册 · 几分之几","ico":"🍰","gen":"fracPart","teach":["把一个整体平均分成几份，取其中的几份，就是几分之几。","把一条绳子平均分成5份，取3份，就是这条绳子的3/5。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-09","title":"分数大小比较","sub":"四年级上册 · 同分母与同分子","ico":"⚖️","gen":"fracCmp","teach":["同分母分数比分子，分子大的大；同分子分数比分母，分母小的大。","比如5/8和3/8，5比3大，所以5/8大。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-10","title":"同分母分数加减法","sub":"四年级上册 · 分母不变","ico":"➕","gen":"fracAddSub","teach":["同分母分数加减，分母不变，分子相加减。结果能约分的要约分。","比如3/8+2/8=5/8，7/9-4/9=3/9=1/3。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-11","title":"线段、射线和直线","sub":"四年级上册 · 端点个数不同","ico":"📏","gen":"lineAngle","teach":["线段有两个端点，射线有一个端点，直线没有端点。线段可以量长度，射线和直线不能。","手电筒的光线可以看作射线，拉紧的线可以看作线段。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-12","title":"角的度量","sub":"四年级上册 · 量角器与角度","ico":"📐","gen":"angleMeasure","teach":["角的大小用度来量。直角是90度，平角是180度，周角是360度。","锐角小于90度，钝角大于90度小于180度。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-13","title":"平行与垂直","sub":"四年级上册 · 同一平面内的两条直线","ico":"🛤️","gen":"parallel","teach":["同一平面内，两条直线要么相交，要么平行。相交成直角时互相垂直。","铁轨的两条钢轨互相平行，十字路口的路互相垂直。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4a-14","title":"四年级上册复习","sub":"四年级上册 · 大数、运算律与分数","ico":"🏆","gen":"review","teach":["这一学期我们学了大数、运算律、四则混合运算、分数和角。","复习时先想清方法，再认真计算。"],"semGens":["bigNum","bigRead","bigCmp","roundNum","addLaw","mulLaw","mixedInt","fracPart","fracCmp","fracAddSub","lineAngle","angleMeasure","parallel","review"]},{"id":"math-g4b-01","title":"小数的意义","sub":"四年级下册 · 十分之几与百分之几","ico":"🔢","gen":"decMean","teach":["分母是10、100、1000的分数可以用小数表示。一位小数表示十分之几，两位小数表示百分之几。","比如0.3表示3/10，0.25表示25/100。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-02","title":"小数的读写与数位","sub":"四年级下册 · 小数点右边是小数部分","ico":"✍️","gen":"decRead","teach":["小数点左边是整数部分，右边依次是十分位、百分位、千分位。","比如3.14读作三点一四，1在十分位上。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-03","title":"小数大小比较","sub":"四年级下册 · 先比整数部分","ico":"⚖️","gen":"decCmp","teach":["比较小数，先比整数部分；整数部分相同，再比十分位、百分位。","比如2.5和2.45：整数部分相同，十分位5比4大，所以2.5大。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-04","title":"小数加法","sub":"四年级下册 · 小数点对齐","ico":"➕","gen":"decAdd","teach":["小数加法：小数点对齐，也就是相同数位对齐，再按整数加法计算。","比如2.5+1.3：十分位5+3=8，个位2+1=3，结果是3.8。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-05","title":"小数减法","sub":"四年级下册 · 小数点对齐","ico":"➖","gen":"decSub","teach":["小数减法：小数点对齐，不够减时向前一位借1。","比如5.2-1.8：十分位2不够减8，借1变成12-8=4，个位5借走1剩4，4-1=3，结果是3.4。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-06","title":"小数加减混合","sub":"四年级下册 · 从左往右算","ico":"🧮","gen":"decMixed","teach":["小数加减混合运算，从左往右依次计算，有括号先算括号。","比如3.5+1.2-0.7：先算3.5+1.2=4.7，再算4.7-0.7=4。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-07","title":"折线统计图","sub":"四年级下册 · 看变化趋势","ico":"📈","gen":"lineChart","teach":["折线统计图用折线的上升和下降表示数量的增减变化。","折线越陡，变化越大；折线上升表示数量增加。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-08","title":"平均数","sub":"四年级下册 · 移多补少","ico":"⚖️","gen":"average","teach":["平均数=总数÷份数。平均数能代表一组数据的整体水平。","比如3、5、7的平均数是（3+5+7）÷3=5。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-09","title":"轴对称再认识","sub":"四年级下册 · 对称轴","ico":"🦋","gen":"symmetry2","teach":["沿一条直线对折，两边完全重合的图形是轴对称图形，这条直线叫对称轴。","正方形有4条对称轴，长方形有2条，圆有无数条。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-10","title":"平移与旋转","sub":"四年级下册 · 位置与方向","ico":"🎡","gen":"movePos","teach":["平移是沿直线移动，旋转是绕一个点转动。平移和旋转都不改变图形的形状和大小。","电梯上下是平移，风车转动是旋转。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-11","title":"位置与数对","sub":"四年级下册 · 第几列第几行","ico":"📍","gen":"position","teach":["用数对表示位置：先列后行。比如（3，2）表示第3列第2行。","教室里小明的座位是第4列第3行，用数对表示是（4，3）。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-12","title":"小数与分数互化","sub":"四年级下册 · 十分之几写成一位小数","ico":"🔄","gen":"decFrac","teach":["分母是10的分数写成一位小数，分母是100的写成两位小数。","比如7/10=0.7，25/100=0.25，0.6=6/10。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-13","title":"运算律应用","sub":"四年级下册 · 简便计算","ico":"💡","gen":"lawApp","teach":["运用运算律凑整，能让计算简便。比如25×4=100，125×8=1000。","比如99×36+36=100×36=3600。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g4b-14","title":"四年级下册复习","sub":"四年级下册 · 小数、统计与图形","ico":"🏆","gen":"review","teach":["这一学期我们学了小数、统计图、平均数和图形的运动。","复习时先想清方法，再认真计算。"],"semGens":["decMean","decRead","decCmp","decAdd","decSub","decMixed","lineChart","average","symmetry2","movePos","position","decFrac","lawApp","review"]},{"id":"math-g5a-01","title":"小数乘整数","sub":"五年级上册 · 先按整数乘","ico":"✖️","gen":"decMulInt","teach":["小数乘整数，先按整数乘法算出积，再看因数有几位小数，就从积的右边起数出几位点上小数点。","比如2.5×3：25×3=75，因数有一位小数，结果是7.5。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-02","title":"小数乘小数","sub":"五年级上册 · 小数位数相加","ico":"✖️","gen":"decMul","teach":["小数乘小数，积的小数位数等于两个因数小数位数的和。","比如1.2×0.3：12×3=36，两个因数共两位小数，结果是0.36。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-03","title":"积的近似数","sub":"五年级上册 · 四舍五入保留小数","ico":"🎯","gen":"decRound","teach":["求积的近似数，先算出积，再按要求四舍五入保留小数位数。","比如2.4×1.5=3.6，保留整数约是4。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-04","title":"小数除以整数","sub":"五年级上册 · 商的小数点对齐","ico":"➗","gen":"decDivInt","teach":["小数除以整数，按整数除法计算，商的小数点要和被除数的小数点对齐。","比如7.5÷3：7÷3商2余1，15÷3=5，结果是2.5。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-05","title":"一个数除以小数","sub":"五年级上册 · 转化成整数除法","ico":"➗","gen":"decDiv","teach":["除数是小数时，把除数和被除数同时扩大相同的倍数，转化成除数是整数的除法。","比如7.5÷0.3：同时扩大10倍变成75÷3=25。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-06","title":"商的近似数","sub":"五年级上册 · 除到比保留位多一位","ico":"🎯","gen":"decRoundDiv","teach":["求商的近似数，要除到比需要保留的小数位数多一位，再四舍五入。","比如10÷3=3.33…，保留一位小数约是3.3。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-07","title":"循环小数","sub":"五年级上册 · 重复出现的数字","ico":"♾️","gen":"cycle","teach":["一个小数的小数部分从某一位起，一个或几个数字依次不断重复出现，这样的小数叫循环小数。","比如1÷3=0.333…，3不断重复，是循环小数。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-08","title":"简易方程（一）","sub":"五年级上册 · x加减几等于几","ico":"⚖️","gen":"equation1","teach":["含有未知数的等式叫方程。解方程时，等式两边同时加或减同一个数，等式仍成立。","比如x+5=12，两边同时减5，得x=7。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-09","title":"简易方程（二）","sub":"五年级上册 · 几倍的x等于几","ico":"⚖️","gen":"equation2","teach":["等式两边同时乘或除以同一个不为0的数，等式仍成立。","比如3x=18，两边同时除以3，得x=6。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-10","title":"列方程解应用题","sub":"五年级上册 · 找等量关系","ico":"🛒","gen":"equationWord","teach":["列方程解应用题：先设未知数，再找等量关系列方程，最后解方程并检验。","比如小明买3支笔共9元，设每支x元，3x=9，x=3。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-11","title":"平行四边形的面积","sub":"五年级上册 · 底乘高","ico":"▱","gen":"areaPara","teach":["平行四边形面积=底×高。高是底边到对边的垂直距离。","比如底6厘米、高4厘米的平行四边形，面积是6×4=24平方厘米。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-12","title":"三角形的面积","sub":"五年级上册 · 底乘高除以2","ico":"🔺","gen":"areaTri","teach":["三角形面积=底×高÷2。两个完全一样的三角形能拼成一个平行四边形。","比如底6厘米、高4厘米的三角形，面积是6×4÷2=12平方厘米。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-13","title":"梯形的面积","sub":"五年级上册 · 上底加下底乘高除以2","ico":"🪜","gen":"areaTrap","teach":["梯形面积=（上底+下底）×高÷2。","比如上底3厘米、下底5厘米、高4厘米的梯形，面积是（3+5）×4÷2=16平方厘米。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5a-14","title":"五年级上册复习","sub":"五年级上册 · 小数乘除、方程与面积","ico":"🏆","gen":"review","teach":["这一学期我们学了小数乘除法、简易方程和多边形面积。","复习时先想清方法，再认真计算。"],"semGens":["decMulInt","decMul","decRound","decDivInt","decDiv","decRoundDiv","cycle","equation1","equation2","equationWord","areaPara","areaTri","areaTrap","review"]},{"id":"math-g5b-01","title":"正数和负数","sub":"五年级下册 · 零上零下","ico":"🌡️","gen":"negNum","teach":["像+3、5这样的数是正数，像-2、-5这样的数是负数。0既不是正数也不是负数。","零上5度记作+5℃，零下3度记作-3℃。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-02","title":"数轴","sub":"五年级下册 · 在直线上表示数","ico":"📏","gen":"numberLine","teach":["数轴上，0的右边是正数，左边是负数。右边的数总比左边的数大。","在数轴上，-1在-3的右边，所以-1比-3大。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-03","title":"简易方程进阶","sub":"五年级下册 · ax加减b等于c","ico":"⚖️","gen":"equation3","teach":["解形如ax+b=c的方程，先把ax看作一个整体，求出ax，再求x。","比如2x+3=11：2x=8，x=4。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-04","title":"列方程解应用题进阶","sub":"五年级下册 · 两步等量关系","ico":"🛒","gen":"equationWord2","teach":["较复杂的应用题，先找等量关系，再列方程求解，最后检验。","比如3盒糖加5颗共35颗，设每盒x颗，3x+5=35，x=10。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-05","title":"长方体和正方体的认识","sub":"五年级下册 · 面、棱、顶点","ico":"🧊","gen":"cuboidKnow","teach":["长方体有6个面、12条棱、8个顶点。正方体是特殊的长方体，6个面都是正方形。","魔方是正方体，鞋盒是长方体。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-06","title":"长方体和正方体的表面积","sub":"五年级下册 · 六个面的面积和","ico":"📦","gen":"cuboidSurf","teach":["长方体表面积=（长×宽+长×高+宽×高）×2。正方体表面积=棱长×棱长×6。","比如棱长3厘米的正方体，表面积是3×3×6=54平方厘米。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-07","title":"长方体的体积","sub":"五年级下册 · 长乘宽乘高","ico":"🧱","gen":"cuboidVol","teach":["长方体体积=长×宽×高。体积表示物体所占空间的大小。","比如长5厘米、宽4厘米、高3厘米的长方体，体积是5×4×3=60立方厘米。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-08","title":"正方体的体积","sub":"五年级下册 · 棱长的立方","ico":"🎲","gen":"cubeVol","teach":["正方体体积=棱长×棱长×棱长。","比如棱长4厘米的正方体，体积是4×4×4=64立方厘米。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-09","title":"体积单位换算","sub":"五年级下册 · 立方米、立方分米、立方厘米","ico":"🔄","gen":"volUnit","teach":["1立方米=1000立方分米，1立方分米=1000立方厘米。相邻体积单位进率是1000。","比如2立方米=2000立方分米，3000立方厘米=3立方分米。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-10","title":"容积","sub":"五年级下册 · 能装多少","ico":"🥛","gen":"capacity","teach":["容器所能容纳物体的体积叫容积。1升=1000毫升，1升=1立方分米。","一瓶水500毫升，两瓶正好是1升。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-11","title":"可能性","sub":"五年级下册 · 一定、可能、不可能","ico":"🎲","gen":"possibility","teach":["有些事情一定发生，有些可能发生，有些不可能发生。数量多的，可能性大。","盒子里红球多，摸到红球的可能性就大。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-12","title":"因数和倍数","sub":"五年级下册 · 整除关系","ico":"🔢","gen":"factorMultiple","teach":["如果a÷b=c（都是整数），a是b的倍数，b是a的因数。一个数的因数个数有限，倍数个数无限。","比如12÷3=4，12是3的倍数，3是12的因数。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-13","title":"统计与可能性复习","sub":"五年级下册 · 平均数与可能性","ico":"📊","gen":"statsReview","teach":["平均数=总数÷份数。可能性大小与数量多少有关。","复习时把数据看清，再计算。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g5b-14","title":"五年级下册复习","sub":"五年级下册 · 负数、方程与体积","ico":"🏆","gen":"review","teach":["这一学期我们学了负数、方程、长方体和正方体、可能性。","复习时先想清方法，再认真计算。"],"semGens":["negNum","numberLine","equation3","equationWord2","cuboidKnow","cuboidSurf","cuboidVol","cubeVol","volUnit","capacity","possibility","factorMultiple","statsReview","review"]},{"id":"math-g6a-01","title":"整除与因数","sub":"六年级上册 · 谁能被谁整除","ico":"🔢","gen":"divisible","teach":["整数a除以整数b，商是整数且没有余数，就说a能被b整除。","比如12÷3=4，12能被3整除，3是12的因数。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-02","title":"质数和合数","sub":"六年级上册 · 因数的个数","ico":"🌟","gen":"prime","teach":["只有1和它本身两个因数的数叫质数；除了1和它本身还有别的因数的数叫合数。1既不是质数也不是合数。","2、3、5、7是质数，4、6、8、9是合数。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-03","title":"分解质因数","sub":"六年级上册 · 写成质数相乘","ico":"🧩","gen":"factorize","teach":["把一个合数写成几个质数相乘的形式，叫分解质因数。","比如12=2×2×3，18=2×3×3。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-04","title":"最大公因数","sub":"六年级上册 · 公因数中最大的","ico":"🤝","gen":"gcd","teach":["几个数公有的因数叫公因数，其中最大的叫最大公因数。","比如12和18的公因数有1、2、3、6，最大公因数是6。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-05","title":"最小公倍数","sub":"六年级上册 · 公倍数中最小的","ico":"🔁","gen":"lcm","teach":["几个数公有的倍数叫公倍数，其中最小的叫最小公倍数。","比如4和6的公倍数有12、24…，最小公倍数是12。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-06","title":"分数乘法","sub":"六年级上册 · 分子乘分子，分母乘分母","ico":"✖️","gen":"fracMul","teach":["分数乘分数，分子相乘作分子，分母相乘作分母。能约分的先约分。","比如2/3×3/4=6/12=1/2。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-07","title":"分数除法","sub":"六年级上册 · 乘除数的倒数","ico":"➗","gen":"fracDiv","teach":["分数除以一个数，等于乘这个数的倒数。","比如3/4÷1/2=3/4×2=3/2。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-08","title":"分数四则混合运算","sub":"六年级上册 · 先乘除后加减","ico":"🧮","gen":"fracMixed","teach":["分数四则混合运算顺序和整数一样：先乘除，后加减，有括号先算括号。","比如1/2+1/3×3：先算1/3×3=1，再算1/2+1=3/2。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-09","title":"百分数的认识","sub":"六年级上册 · 表示一个数是另一个数的百分之几","ico":"💯","gen":"percent","teach":["百分数表示一个数是另一个数的百分之几，也叫百分率。25%就是25/100。","比如出勤率98%表示出勤人数占总人数的98/100。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-10","title":"百分数应用","sub":"六年级上册 · 求百分率","ico":"📊","gen":"percentApp","teach":["求一个数是另一个数的百分之几，用除法，结果写成百分数。","比如50人中有40人及格，及格率是40÷50=80%。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-11","title":"折扣与利息","sub":"六年级上册 · 打折与存钱","ico":"🏷️","gen":"discount","teach":["几折就是十分之几，也就是百分之几十。利息=本金×利率×时间。","比如100元打八折是80元，存1000元年利率2%，一年利息20元。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-12","title":"圆的认识","sub":"六年级上册 · 圆心、半径、直径","ico":"⭕","gen":"circleKnow","teach":["圆中心的一点叫圆心，连接圆心和圆上任意一点的线段叫半径，通过圆心两端在圆上的线段叫直径。直径是半径的2倍。","比如半径3厘米的圆，直径是6厘米。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-13","title":"圆的周长","sub":"六年级上册 · 直径乘圆周率","ico":"⭕","gen":"circleC","teach":["圆的周长=直径×圆周率，圆周率约等于3.14。C=πd=2πr。","比如直径10厘米的圆，周长约是10×3.14=31.4厘米。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-14","title":"圆的面积与扇形","sub":"六年级上册 · 半径平方乘圆周率","ico":"🪭","gen":"circleA","teach":["圆的面积=圆周率×半径的平方，S=πr²。扇形是圆的一部分。","比如半径2厘米的圆，面积约是3.14×4=12.56平方厘米。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6a-15","title":"六年级上册复习","sub":"六年级上册 · 整除、分数、百分数与圆","ico":"🏆","gen":"review","teach":["这一学期我们学了数的整除、分数、百分数和圆。","复习时先想清方法，再认真计算。"],"semGens":["divisible","prime","factorize","gcd","lcm","fracMul","fracDiv","fracMixed","percent","percentApp","discount","circleKnow","circleC","circleA","review"]},{"id":"math-g6b-01","title":"有理数的认识","sub":"六年级下册 · 正数、负数与0","ico":"🔢","gen":"rationalKnow","teach":["整数和分数统称有理数。正数大于0，负数小于0。","比如-3、0、2.5、1/2都是有理数。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-02","title":"有理数加减法","sub":"六年级下册 · 同号相加，异号相减","ico":"➕","gen":"rationalAdd","teach":["同号两数相加，取相同符号，绝对值相加。异号两数相加，取绝对值较大的符号，绝对值相减。","比如-3+5=2，-3-2=-5，4-7=-3。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-03","title":"有理数乘除法","sub":"六年级下册 · 同号得正，异号得负","ico":"✖️","gen":"rationalMul","teach":["两数相乘，同号得正，异号得负，并把绝对值相乘。除法同理。","比如-2×3=-6，-6÷-2=3。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-04","title":"一元一次方程","sub":"六年级下册 · 只含一个未知数","ico":"⚖️","gen":"equationLin","teach":["只含有一个未知数，未知数的次数是1的方程叫一元一次方程。","比如2x+3=11，解得x=4。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-05","title":"一元一次方程应用","sub":"六年级下册 · 行程与工程问题","ico":"🚗","gen":"equationLinWord","teach":["列方程解应用题：设未知数，找等量关系，列方程，求解并检验。","比如汽车每小时行60千米，x小时行180千米，60x=180，x=3。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-06","title":"一元一次不等式初步","sub":"六年级下册 · 大于小于","ico":"⚖️","gen":"ineq","teach":["用不等号连接的式子叫不等式。解不等式和解方程类似，但乘除负数时不等号要改变方向。","比如x+3>7，解得x>4。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-07","title":"比的认识","sub":"六年级下册 · 两个数相除又叫比","ico":"⚖️","gen":"ratio","teach":["两个数相除又叫做两个数的比。比的前项除以后项所得的商叫比值。","比如3比2记作3:2，比值是1.5。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-08","title":"比例的意义","sub":"六年级下册 · 两个比相等","ico":"🔗","gen":"proportion","teach":["表示两个比相等的式子叫比例。在比例里，两个外项的积等于两个内项的积。","比如3:2=6:4，3×4=2×6。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-09","title":"正比例","sub":"六年级下册 · 比值一定","ico":"📈","gen":"directProp","teach":["两种相关联的量，比值一定，就成正比例。比如路程÷时间=速度（一定）。","买同样的笔，数量越多，总价越高，总价和数量成正比例。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-10","title":"反比例","sub":"六年级下册 · 乘积一定","ico":"📉","gen":"inverseProp","teach":["两种相关联的量，乘积一定，就成反比例。比如速度×时间=路程（一定）。","路程一定时，速度越快，用的时间越少。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-11","title":"比例尺","sub":"六年级下册 · 图上距离与实际距离","ico":"🗺️","gen":"scale","teach":["比例尺=图上距离:实际距离。比例尺1:100表示图上1厘米代表实际100厘米。","比如图上3厘米，比例尺1:1000，实际距离是3000厘米，也就是30米。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-12","title":"圆柱的表面积","sub":"六年级下册 · 侧面积加两个底面积","ico":"🥫","gen":"cylinderSurf","teach":["圆柱表面积=侧面积+两个底面积。侧面积=底面周长×高。","比如底面半径1厘米、高2厘米的圆柱，侧面积约是2×3.14×1×2=12.56平方厘米。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-13","title":"圆柱的体积","sub":"六年级下册 · 底面积乘高","ico":"🥫","gen":"cylinderVol","teach":["圆柱体积=底面积×高，V=πr²h。","比如底面半径1厘米、高2厘米的圆柱，体积约是3.14×1×2=6.28立方厘米。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-14","title":"圆锥的体积","sub":"六年级下册 · 底面积乘高除以3","ico":"🍦","gen":"coneVol","teach":["圆锥体积=底面积×高÷3，V=1/3πr²h。等底等高的圆锥体积是圆柱的1/3。","比如底面积9平方厘米、高6厘米的圆锥，体积是9×6÷3=18立方厘米。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g6b-15","title":"六年级下册复习","sub":"六年级下册 · 有理数、方程、比例与圆柱圆锥","ico":"🏆","gen":"review","teach":["这一学期我们学了有理数、方程、不等式、比例和圆柱圆锥。","复习时先想清方法，再认真计算。"],"semGens":["rationalKnow","rationalAdd","rationalMul","equationLin","equationLinWord","ineq","ratio","proportion","directProp","inverseProp","scale","cylinderSurf","cylinderVol","coneVol","review"]},{"id":"math-g5a-bsd-dec-nature","title":"小数的再认识","sub":"五年级上册 · 小数的意义和性质","ico":"🔢","gen":"decNature","teach":["小数点右边第一位是十分位，计数单位是0.1；第二位是百分位，计数单位是0.01。","比如0.35里面有35个0.01；小数末尾添上0或去掉0，小数大小不变。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-triangle-class","title":"三角形的分类","sub":"五年级上册 · 按角和按边分类","ico":"🔺","gen":"triangleClass","teach":["三角形按角分：三个角都是锐角的是锐角三角形，有一个直角的是直角三角形，有一个钝角的是钝角三角形。","按边分：两条边相等的是等腰三角形，三条边都相等的是等边三角形。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-triangle-angle","title":"三角形内角和","sub":"五年级上册 · 三个内角的和是180度","ico":"🔺","gen":"triangleAngleSum","teach":["任何三角形的三个内角加起来都是180度。","比如两个角是50度和60度，第三个角就是180-50-60=70度。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-triangle-sides","title":"三角形三边关系","sub":"五年级上册 · 两边之和大于第三边","ico":"🔺","gen":"triangleSides","teach":["三角形任意两边之和都大于第三边，这样三条边才能围起来。","比如3厘米、4厘米、8厘米：3+4小于8，不能围成三角形。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-designer","title":"小小设计师","sub":"五年级上册 · 轴对称、平移与旋转","ico":"🎨","gen":"designer","teach":["设计图案可以用轴对称、平移和旋转：对折重合是轴对称，沿直线移动是平移，绕中心转动是旋转。","比如花边常用平移重复，风车图案用了旋转。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-dec-mul-word","title":"小数乘法应用","sub":"五年级上册 · 用小数乘法解决问题","ico":"🛒","gen":"decMulWord","teach":["求几个相同小数的和，或者长方形面积，都可以用小数乘法。","比如每支笔2.5元，买4支就是2.5×4=10元。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-letter-expr","title":"用字母表示数","sub":"五年级上册 · 字母可以表示不确定的数","ico":"🔤","gen":"letterExpr","teach":["字母可以表示一个数。数字和字母相乘，乘号可以省略，数字写在字母前面。","比如5×b写成5b，a+a+a写成3a，x×x写成x²。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-letter-relation","title":"用字母表示数量关系","sub":"五年级上册 · 把关系写成式子","ico":"🔤","gen":"letterRelation","teach":["用字母能把数量关系写得简洁：每盒a颗，n盒就是na颗。","比如小明x岁，妈妈比他大28岁，妈妈就是(x+28)岁。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-letter-value","title":"含字母式子的值","sub":"五年级上册 · 把字母换成数再计算","ico":"🔤","gen":"letterValue","teach":["求含字母式子的值，先把字母换成给定的数，再按运算顺序计算。","比如a=5时，3a+2=3×5+2=17。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-area-combo","title":"组合图形的面积","sub":"五年级上册 · 分割或添补","ico":"🧩","gen":"areaCombo","teach":["组合图形可以分割成几个基本图形，分别算面积再相加；也可以先补成大图形再减去多余部分。","比如长方形加三角形，就把两部分面积加起来。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-area-estimate","title":"不规则图形面积估算","sub":"五年级上册 · 数方格估算","ico":"🍃","gen":"areaEstimate","teach":["不规则图形可以用方格纸估算：整格直接数，不满一格的按半格算。","比如整格10格、半格6格，面积大约是10+3=13平方厘米。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-chicken-rabbit","title":"鸡兔同笼","sub":"五年级上册 · 假设法","ico":"🐰","gen":"chickenRabbit","teach":["鸡有2条腿，兔有4条腿。假设全是鸡，腿数会比实际少，少掉的腿每只兔补2条。","比如头10个、腿28条：假设全是鸡有20条腿，多8条，兔有8÷2=4只。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-multiple-features","title":"2、3、5的倍数特征","sub":"五年级上册 · 看个位和数字和","ico":"🔢","gen":"multipleFeatures","teach":["2的倍数个位是0、2、4、6、8；5的倍数个位是0或5；3的倍数各位数字之和是3的倍数。","比如36：个位6是2的倍数，3+6=9，所以也是3的倍数。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-fair-game","title":"游戏公平性","sub":"五年级上册 · 可能性相等才公平","ico":"⚖️","gen":"fairGame","teach":["两种结果出现的可能性相等，游戏才是公平的。","比如抛硬币，正面和反面的可能性一样大。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-leaf-area","title":"多少落叶能铺满","sub":"五年级上册 · 估算与面积","ico":"🍂","gen":"leafArea","teach":["先估算一片落叶的面积，再乘落叶的片数，就能估算一共能铺多大。","比如一片落叶约20平方厘米，50片大约能铺1000平方厘米。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]},{"id":"math-g5a-bsd-review","title":"五年级上册复习","sub":"五年级上册 · 小数、三角形、字母、面积、倍数因数与可能性","ico":"🏆","gen":"review","teach":["这一学期北师大版学了小数的再认识和加减法、三角形的再认识、小数乘法、用字母表示、多边形的面积、图形的位置与运动、倍数与因数和可能性。","复习时先想清方法：小数点对齐、内角和180度、面积公式、倍数特征，再认真计算。"],"semGens":["decNature","decCmp","decAdd","decSub","decMixed","triangleClass","triangleAngleSum","triangleSides","designer","decMulInt","decMul","decRound","decMulWord","letterExpr","letterRelation","letterValue","areaPara","areaTri","areaTrap","areaCombo","areaEstimate","chickenRabbit","symmetry2","movePos","position","factorMultiple","multipleFeatures","prime","possibility","fairGame","leafArea","review"]}];
  MATH_GROUPS.push({id:"math-g36", title:"三至六年级", ico:"📚",
    sub:"沪教版三至六年级", lessons:MATH36.map(function(L){
      return {id:L.id, title:L.title, ico:L.ico, sub:L.sub,
        teach:function(diff){
          return [teachSlide(L.ico, L.title, L.teach[0]),
            teachSlide("💡", "想一想", L.teach[1]),
            teachSlide("⭐", "轮到你啦",
              "点一个答案，或者大声说出答案！")];
        },
        build:function(diff){
          var gm = /-g(\d)/.exec(L.id);
          return buildMath36Items(L.gen, diff, L.semGens,
            gm ? parseInt(gm[1], 10) : 4);
        }};
    })});



  /* ---------- grade 1 semester 1 math （沪教版数学一上） ----------
     Chapters follow the textbook contents page; each chapter is
     split into 2-3 sections reusing the generated-question
     builders, so numbers are fresh every attempt. */
  gen20SenseQ = function gen20SenseQ(R, diff){
    var type = pickOne(diff === "easy"
      ? ["count", "neighbor", "compose"]
      : ["compose", "neighbor", "order", "count", "tensOnes"]);
    var n = ri(11, diff === "easy" ? 15 : 20);
    if(type === "count"){
      var item = pickOne([
        {ico:"🍎", name:"苹果"}, {ico:"⭐", name:"星星"},
        {ico:"🍓", name:"草莓"}, {ico:"🌸", name:"花"}]);
      return mq({text:"数一数，一共有几个" + item.name + "？",
        pic:emojiRows(item.ico, n, 5), value:n,
        hint:"先数出10个圈起来，再接着数",
        explain:["先数10个，再数剩下的" + (n - 10) + "个",
          "一共有" + n + "个" + item.name]});
    }
    if(type === "neighbor"){
      var dir = Math.random() < 0.5 ? 1 : -1;
      if(n + dir > 20 || n + dir < 10) dir = -dir;
      return mq({text:"比" + n + (dir > 0 ? "大1" : "小1")
          + "的数是几？", big:true, value:n + dir,
        hint:dir > 0 ? "从" + n + "往后数一个" : "从" + n + "往前数一个",
        explain:[n + (dir > 0 ? "往后数一个是" : "往前数一个是")
          + (n + dir)]});
    }
    if(type === "order"){
      var nums = distinctNums(3, 11, 20);
      var sorted = nums.slice().sort(function(x, y){ return x - y; });
      var up = Math.random() < 0.5;
      return mq({text:"把" + nums.join("、") + "从"
          + (up ? "小到大" : "大到小") + "排，中间的数是几？",
        value:sorted[1],
        hint:"先找出最大的和最小的，剩下的就是中间的",
        explain:["从小到大排：" + sorted.join("、"),
          "中间的数是" + sorted[1]]});
    }
    /* ones is the ones digit: for 20 it is 0, not 10 */
    var tensDigit = Math.floor(n / 10), ones = n % 10;
    if(type === "tensOnes"){
      var askTens = Math.random() < 0.5;
      var digitAns = askTens ? tensDigit : ones;
      return mq({text:n + "的" + (askTens ? "十位" : "个位")
          + "上的数字是几？", big:true, value:digitAns,
        choices:digitChoices(digitAns),
        hint:"左边的数位是十位，右边的数位是个位",
        explain:[n + "的十位上的数字是" + tensDigit
            + "，个位上的数字是" + ones,
          n + "的" + (askTens ? "十位" : "个位")
            + "上的数字是" + digitAns],
        isCorrect:function(c){
          return parseInt(c, 10) === digitAns; }});
    }
    if(ones === 0)
      return mq({text:tensDigit + "个十合起来是多少？",
        big:true, value:n,
        hint:"1个十是10，" + tensDigit + "个十就是"
          + (tensDigit * 10),
        explain:[tensDigit + "个十是" + (tensDigit * 10),
          "合起来是" + n]});
    return mq({text:tensDigit + "个十和" + ones
        + "个一合起来是多少？",
      big:true, value:n,
      hint:tensDigit + "个十是" + (tensDigit * 10)
        + "，再加上" + ones + "个一",
      explain:[tensDigit + "个十是" + (tensDigit * 10),
        (tensDigit * 10) + "+" + ones + "=" + n]});
  };

  genWord20Q = function genWord20Q(R, diff){
    var name = pickOne(MATH_NAMES);
    var item = pickOne([
      {n:"贴纸", ico:"⭐"}, {n:"苹果", ico:"🍎"},
      {n:"气球", ico:"🎈"}, {n:"橘子", ico:"🍊"},
      {n:"铅笔", ico:"✏️"}]);
    if(Math.random() < 0.5){
      var a = ri(6, 9), b = ri(11 - a, 9), ans = a + b;
      return mq({text:name + "有" + a + "个" + item.n + "，妈妈又给了"
          + b + "个，现在一共有多少个？",
        value:ans, pic:item.ico,
        hint:"把原来的和新给的合起来，用加法",
        explain:["合起来用加法：" + a + "+" + b,
          "用凑十法：" + a + "+" + (10 - a) + "=10",
          "10+" + (b - (10 - a)) + "=" + ans,
          "现在一共有" + ans + "个"]});
    }
    var c = ri(11, 18), d = ri((c % 10) + 1, 9), left = c - d;
    return mq({text:name + "有" + c + "个" + item.n + "，送给小朋友"
        + d + "个，还剩多少个？",
      value:left, pic:item.ico,
      hint:"送走以后变少了，用减法",
      explain:["变少了用减法：" + c + "-" + d,
        "用破十法：" + c + "分成10和" + (c - 10),
        "10-" + d + "=" + (10 - d),
        (10 - d) + "+" + (c - 10) + "=" + left,
        "还剩" + left + "个"]});
  };

  MATH_GROUPS.push({id:"math-g1a-book", title:"一年级上册", ico:"📘",
    sub:"沪教版数学一年级上册", lessons:[
    {id:"math-g1a-shape-count", title:"数图形", ico:"🔺",
     sub:"数一数有几个图形",
     teach:function(diff){
       return [
         teachSlide("🔺🟦🔴", "认识图形",
           "三角形有3条边，正方形4条边一样长，圆形圆圆的没有角。"),
         teachSlide("👀", "数一数",
           "数图形的时候，一个一个数，数一个做个记号，不容易数错。"),
         teachSlide("⭐", "轮到你啦",
           "看清图形，点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(genShapeCountQ, "shape", diff);
     }},
    {id:"math-g1a-num20", title:"认识11到20", ico:"🔢",
     sub:"数一数，读一读",
     teach:function(diff){
       return [
         teachSlide("🍎🍎🍎🍎🍎🍎🍎🍎🍎🍎 🍎🍎🍎", "10个再加几个",
           "数到10以后再接着数：11、12、13……一直数到20。10个苹果再加3个，就是13个。"),
         teachSlide("🚶", "数的顺序",
           "11后面是12，12后面是13。往后数，数越来越大。"),
         teachSlide("⭐", "轮到你啦",
           "点一个答案，或者大声说出答案！")];
     },
     build:function(diff){
       return buildMathItems(gen20SenseQ, "oral", diff);
     }},
    {id:"math-g1a-place20", title:"几个十和几个一", ico:"🧮",
     sub:"十位和个位",
     teach:function(diff){
       return [
         teachSlide("🧮", "1个十和几个一",
           "15里面有1个十和5个一。左边的数位是十位，右边的数位是个位。"),
         teachSlide("🔢", "合起来",
           "1个十和8个一合起来是18。十位上写1，个位上写8。"),
         teachSlide("⭐", "轮到你啦",
           "想一想十位和个位，点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(gen20SenseQ, "oral", diff);
     }},
    {id:"math-g1a-compare20", title:"20以内比大小", ico:"🐊",
     sub:"谁大谁小，> < =",
     teach:function(diff){
       return [
         teachSlide("🐊", "大口对大数",
           "比大小的符号像鳄鱼的嘴巴：大口对着大数，尖尖对着小数。15>12，读作15大于12。"),
         teachSlide("🔢", "先比十位",
           "比20以内的数，先看十位，十位一样，再看个位。17和14，个位7比4大，所以17大。"),
         teachSlide("⭐", "轮到你啦",
           "点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(genCompareQ, "compare", diff);
     }},
    {id:"math-g1a-carry", title:"进位加法 · 凑十法", ico:"➕",
     sub:"9加几，8加几",
     teach:function(diff){
       return [
         teachSlide("🤝", "凑成10",
           "算9+5，9还差1就凑成10。把5分成1和4，9+1=10，10+4=14。"),
         teachSlide("🧮", "8加几也一样",
           "算8+6，8还差2凑成10。把6分成2和4，8+2=10，10+4=14。"),
         teachSlide("⭐", "轮到你啦",
           "用凑十法慢慢算，点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(genMakeTenQ, "oral", diff);
     }},
    {id:"math-g1a-break", title:"退位减法 · 破十法", ico:"➖",
     sub:"十几减几",
     teach:function(diff){
       return [
         teachSlide("💥", "破十法",
           "算13-8，把13分成10和3。10-8=2，2+3=5，所以13-8=5。"),
         teachSlide("🔄", "想加算减",
           "也可以想加法：8加几等于13？8+5=13，所以13-8=5。"),
         teachSlide("⭐", "轮到你啦",
           "用破十法慢慢算，点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(genSub20Q, "oral", diff);
     }},
    {id:"math-g1a-word20", title:"20以内应用题", ico:"🛒",
     sub:"合起来和还剩多少",
     teach:function(diff){
       return [
         teachSlide("👀", "读懂题目",
           "先看有什么，再看数字，最后看问什么。合起来用加法，还剩多少用减法。"),
         teachSlide("🍎", "举个例子",
           "有9个苹果，又买了5个。一共有多少个？9+5=14，一共有14个。"),
         teachSlide("⭐", "轮到你啦",
           "慢慢读题，点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(genWord20Q, "word", diff);
     }},
    {id:"math-g1a-review-b", title:"图形与位置复习", ico:"🏆",
     sub:"图形、位置和分类",
     teach:function(diff){
       return [
         teachSlide("🔺", "复习图形",
           "三角形、正方形、长方形、圆形，还有长方体、正方体、圆柱和球。"),
         teachSlide("🧭", "复习位置",
           "上下、前后、左右。说清谁在谁的哪一边。"),
         teachSlide("⭐", "轮到你啦",
           "点一个答案，或者说出答案！")];
     },
     build:function(diff){
       return buildMathItems(function(R, d){
         return pickOne([genShapeQ, genSolidQ, genPositionQ,
           genClassifyQ, genCompareQ])(R, d);
       }, "shape", diff);
     }}
  ]});

  /* ---------- 北师大版 math lessons ----------
     One lesson object per BSD_MATH entry, with its own id so
     stars / difficulty badges / completion are tracked apart
     from the 沪教版 track. The teach slides open with the
     北师大版 unit, then the matching topic's from-zero
     explanation; questions are that topic's generated set. */
  (function addBsdMathLessons(){
    function findSource(id){
      for(var g = 0; g < MATH_GROUPS.length; g++){
        var lessons = MATH_GROUPS[g].lessons || [];
        for(var i = 0; i < lessons.length; i++)
          if(lessons[i].id === id) return lessons[i];
      }
      return null;
    }
    var gradeNames = ["一年级", "二年级", "三年级",
      "四年级", "五年级", "六年级"];
    var group = {id:"math-bsd", title:"北师大版数学", ico:"📗",
      sub:"北京师范大学出版社 · 一至六年级", lessons:[]};
    [1, 2, 3, 4, 5, 6].forEach(function(grade){
      BSD_MATH[grade].forEach(function(units, si){
        var n = 0, semName = si ? "下册" : "上册";
        units.forEach(function(u){
          u[3].forEach(function(entry){
            n++;
            var id = entry[2] || ("bsd-g" + grade + (si ? "b" : "a") + "-"
              + (n < 10 ? "0" : "") + n);
            var title = entry[0], source = findSource(entry[1]);
            if(!source) return;
            (function(id, title, source, unitTitle, unitIco,
                unitSub, grade, semName){
              group.lessons.push({
                id:id, title:title, ico:source.ico || unitIco,
                sub:"北师大版" + gradeNames[grade - 1] + semName
                  + " · " + unitTitle,
                teach:function(diff){
                  return [teachSlide(unitIco,
                    "北师大版 · " + unitTitle,
                    "这是北师大版" + gradeNames[grade - 1]
                      + semName + "《" + unitTitle + "》："
                      + unitSub + "。先听Sunny讲一讲，再做练习！")]
                    .concat(source.teach(diff));
                },
                build:function(diff){ return source.build(diff); }
              });
            })(id, title, source, u[0], u[1], u[2], grade, semName);
          });
        });
      });
    });
    MATH_GROUPS.push(group);
  })();
  ZH_SUBJECTS.math = {
      name:"数学", en:"Math", ico:"🧮", groups:MATH_GROUPS,
      greetingText:"我们一起玩数学吧！选一节课！",
      greetingSpeak:"你好！我是Sunny！我们一起玩数学吧！选一节课！",
      diffDesc:{
        easy:"数字小一点，只听和点选，不用开口。",
        default:"按年级的正常难度，认真算。",
        hard:"数字大一点，挑战一下！"},
      diffSpeak:{
        easy:"简单模式！数字小一点，不用开口，点一点就好！星星是三分之一。",
        default:"默认模式！按年级的正常难度，星星正常计算。",
        hard:"挑战模式！数字大一点，星星翻倍！"},
      how:[["👀", "1. 先听Sunny讲"], ["🤔", "2. 想一想"],
        ["👆", "3. 点选或说出答案"]],
      grownups:"家长看这里：数学栏目顶部有两条并列的学习线——📚教材学习和🧱基础教学。基础教学是引入教材前的从零基础课：先🌱零基础起步6节（数一数一个对一个、认识0、分与合、认识符号+−=、认识10、看图说故事变多变少，专为没学过数学的孩子衔接，练习只练本课内容不跳题），再接数与运算、应用题、图形与单位、二年级，共37节；每课讲解都从小白先修开始（先想一想+生活例子+做题方法），越详细越好懂。不用选版本年级，点一组就能开始，完成标记和星星与教材共用。教材学习有两套教材可切换——沪教版（上海教育出版社）和北师大版（北京师范大学出版社），都在数学栏目顶部点选，切换后一至六年级、上册/下册和单元都按所选教材排，选好的教材和年级会记住，两套教材的完成标记分开记。北师大版按其单元顺序排课（如一年级上册生活中的数、比较、加与减、分类、位置与顺序……五年级上册照课本目录8单元：小数的再认识和加减法、三角形的再认识、小数乘法、用字母表示（一）、多边形的面积、图形的位置与运动（一）、倍数与因数、可能性，另有综合实践小小设计师、数学好玩鸡兔同笼、综合实践多少落叶能铺满和总复习……六年级下册圆柱与圆锥、比例、正比例与反比例），练习复用对应知识点的题库、数字每次新生成。Sunny朗读讲解和题目时，读到的字词会在正文里高亮放大，方便小朋友跟读。数学难度按数字范围分——简单10以内、"
        + "默认20以内、挑战50以内加减法（一二年级）；三至六年级每学期14-15节课，"
        + "覆盖多位数运算、分数与小数、面积与体积、方程、比和百分数、统计、圆与圆柱圆锥等，难度随年级和档位缩放。"
        + "覆盖沪教版各章节：认数与数位、分与合、0的认识、比大小、"
        + "加减乘除、凑十法与破十法、连加连减、加减填空、一图四式、"
        + "倍的认识、有余数的除法、万以内数的认识、混合运算、"
        + "方程初步（方框填数）、找规律、钱币找零、钟表与时分秒、"
        + "位置方向、分类整理、统计、图形几何（角、轴对称、周长面积）、"
        + "长度与克和千克、应用题和学期复习。"
        + "每节课先有基础说明（图画+例子），"
        + "再做10道题，其他题型会穿插出现，数字每次都不一样。"
        + "点选答案，或点 🎤 按钮说出数字（中文、英文都可以）；"
        + "只在点录音按钮后才录音，录音不保存，用完立即关闭麦克风；"
        + "导航、聊天、游戏都点按钮，不开麦克风。"
        + "简单模式只听和点选，不开麦克风、不校验读音。"
        + "每道题有两次机会：第一次答错只给提示，不公布答案；"
        + "第二次答对得半颗星（攒满两半换一颗），两次都错才讲解并记入错题本。"
        + "星星和英语、语文共用同一份按日期累计记录：简单×1/3、默认×1、挑战×2。"
        + "每节课都穿插易错题（进位退位陷阱、0的运算、单位换算、余数、分数小数、面积周长混淆、方程移项、应用题多余/隐藏条件、逆向题、找规律、逻辑推理），"
        + "干扰项是常见错误答案；每学期末还有一节易错题专项，挑战模式易错题更多。错题记入数学错题本并标注易错点。"
        + "Sunny用中文语音讲数学。"
    };
  addTrapLessons("math");

  }
})(window.SunnyScope);
