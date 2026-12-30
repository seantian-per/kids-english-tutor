/* Kids English AI Tutor — 游戏 Games column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){
  var RELAX_GAMES = [
    {id:"memory", ico:"🃏", title:"记忆翻牌", sub:"翻开两张一样的牌"},
    {id:"whack", ico:"🦉", title:"打地鼠", sub:"Sunny冒头，快点它"},
    {id:"draw", ico:"🎨", title:"画画板", sub:"涂涂画画，保存作品"},
    {id:"snake", ico:"🐍", title:"贪吃蛇", sub:"吃苹果，越长越长"},
    {id:"g2048", ico:"🔢", title:"数字大合并", sub:"相同数字碰一碰变大"},
    {id:"blocks", ico:"🧱", title:"方块掉落", sub:"摆好方块，消掉一整行"},
    {id:"bubble", ico:"🫧", title:"戳泡泡", sub:"泡泡飘上来，快戳破"},
    {id:"puzzle", ico:"🧩", title:"拼图", sub:"拼一整张完整图片"},
    {id:"color", ico:"🖍️", title:"数字涂色", sub:"按数字涂上颜色"},
    {id:"rhythm", ico:"🎵", title:"跟着节拍点", sub:"音符到圈圈里就点"},
    {id:"maze", ico:"🗺️", title:"走迷宫", sub:"带Sunny找到小星星"},
    {id:"fish", ico:"🎣", title:"钓鱼", sub:"放下鱼钩，钓大鱼"},
    {id:"spot", ico:"🔍", title:"找不同", sub:"左右两图，找3处不同"},
    {id:"hide", ico:"🌿", title:"Sunny躲猫猫", sub:"猜猜Sunny躲在哪片草丛"},
    {id:"catch", ico:"🧺", title:"接星星", sub:"拖动篮子，接住星星和月亮"},
    {id:"count", ico:"🔢", title:"数一数大挑战", sub:"数清有几个，点对数字"},
    {id:"listenpick", ico:"👂", title:"听音选图", sub:"听Sunny说英语，点对图画"}
  ];
  openRelaxGame = function openRelaxGame(id){
    if(relaxRemainingSec() <= 0){ lockRelax(); return; }
    var game = null;
    RELAX_GAMES.forEach(function(g){ if(g.id === id) game = g; });
    if(!game) return;
    clearFlow(); cancelSpeech(); relaxCleanup();
    setPhase("home");
    setScene("home");
    paintSubjectChrome();
    setBubble(game.title + " " + game.ico, game.sub + "！");
    speakZh(game.title + "！" + game.sub + "！", 0.95);
    main.innerHTML =
      '<section class="panel relax-game" aria-label="' + game.title + '">'
      + '<div class="q-head"><span class="stage-tag">' + game.ico + " "
      + game.title + "</span>"
      + '<span class="stage-tag relax-clock-tag">剩余 '
      + '<span class="relax-clock">⏰ ' + fmtClock(relaxRemainingSec())
      + "</span></span>"
      + '<button type="button" class="btn" id="relaxBackBtn">'
      + "⬅ 回游戏</button></div>"
      + '<div id="relaxGameBox"></div></section>';
    $("relaxBackBtn").addEventListener("click", function(){
      ding(); renderRelaxHome();
    });
    var box = $("relaxGameBox");
    if(id === "memory") relaxGameCleanup = initMemoryGame(box);
    else if(id === "whack") relaxGameCleanup = initWhackGame(box);
    else if(id === "draw") relaxGameCleanup = initDrawGame(box);
    else if(id === "snake") relaxGameCleanup = initSnakeGame(box);
    else if(id === "g2048") relaxGameCleanup = init2048Game(box);
    else if(id === "blocks") relaxGameCleanup = initBlocksGame(box);
    else if(id === "bubble") relaxGameCleanup = initBubbleGame(box);
    else if(id === "puzzle") relaxGameCleanup = initPuzzleGame(box);
    else if(id === "color") relaxGameCleanup = initColorGame(box);
    else if(id === "rhythm") relaxGameCleanup = initRhythmGame(box);
    else if(id === "maze") relaxGameCleanup = initMazeGame(box);
    else if(id === "fish") relaxGameCleanup = initFishGame(box);
    else if(id === "spot") relaxGameCleanup = initSpotGame(box);
    else if(id === "hide") relaxGameCleanup = initHideGame(box);
    else if(id === "catch") relaxGameCleanup = initCatchGame(box);
    else if(id === "count") relaxGameCleanup = initCountGame(box);
    else if(id === "listenpick")
      relaxGameCleanup = initListenPickGame(box);
    startRelaxTimer();
  };

  /* 数一数大挑战： count the pictures (tap each one to mark it),
     then tap the right number; rounds grow from 10 to 20 */
  initCountGame = function initCountGame(box){
    var round = 0, score = 0, answer = 0, marked = {}, done = false;
    var THINGS = ["🍎","⭐","🐥","🎈","🍓","🦋","🐠","🌸","🍬","🚗"];
    function setup(){
      round++; marked = {}; done = false;
      var maxN = round <= 3 ? 10 : round <= 6 ? 15 : 20;
      answer = ri(3, maxN);
      var thing = pickOne(THINGS);
      var cells = [];
      for(var i = 0; i < answer; i++) cells.push(thing);
      var choices = [answer];
      while(choices.length < 4){
        var c = answer + pickOne([-3,-2,-1,1,2,3]);
        if(c >= 1 && choices.indexOf(c) < 0) choices.push(c);
      }
      /* exactly one correct number, validated like every
         other choice question */
      choices = validateChoices(answer, choices)
        .map(function(c){ return parseInt(c, 10); });
      box.innerHTML =
        '<p class="game-status" id="countStatus"></p>'
        + '<div class="count-grid">'
        + cells.map(function(e, i){
            return '<button type="button" class="count-cell"'
              + ' data-i="' + i + '" aria-label="第' + (i + 1)
              + '个">' + e + "</button>";
          }).join("")
        + '</div><div class="teach-quiz-row" style="margin-top:14px">'
        + shuffle(choices).map(function(c){
            return '<button type="button" class="teach-quiz-btn"'
              + ' data-count="' + c + '">' + c + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="countAgain">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll(".count-cell"), function(btn){
          btn.addEventListener("click", function(){
            var i = btn.getAttribute("data-i");
            if(marked[i]){ delete marked[i];
              btn.classList.remove("marked"); }
            else{ marked[i] = true;
              btn.classList.add("marked"); ding(); }
            paint();
          });
        });
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-count]"), function(btn){
          btn.addEventListener("click", function(){
            pick(parseInt(btn.getAttribute("data-count"), 10), btn);
          });
        });
      $("countAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint();
    }
    function paint(){
      var el = $("countStatus");
      if(!el || done) return;
      var n = Object.keys(marked).length;
      el.textContent = "🔢 第 " + round + " 题：一共有几个？"
        + "点一点数一数（已点 " + n + " 个），再点下面的数字！"
        + "答对 " + score + " 题";
    }
    function pick(c, btn){
      if(done) return;
      if(c === answer){
        done = true; score++;
        btn.classList.add("correct"); ding(); confetti(60);
        var el = $("countStatus");
        if(el) el.textContent = "🎉 答对啦！一共 " + answer
          + " 个！已经答对 " + score + " 题，点“换一题”继续！";
        speakZh("答对啦！一共有" + answer + "个！", 0.95);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        var el2 = $("countStatus");
        if(el2) el2.textContent = "💡 不对哦，一个一个点着数，"
          + "数到几就是几个，再试试！";
      }
    }
    setup();
    return function(){};
  };

  /* 听音选图： Sunny says an English word, tap the matching
     picture; the word is shown after a correct tap */
  initListenPickGame = function initListenPickGame(box){
    var round = 0, score = 0, target = null, done = false;
    var WORDS = [
      ["apple","🍎"],["banana","🍌"],["cat","🐱"],["dog","🐶"],
      ["bird","🐦"],["fish","🐠"],["rabbit","🐰"],["duck","🦆"],
      ["pig","🐷"],["cow","🐮"],["horse","🐴"],["bear","🐻"],
      ["sun","☀️"],["moon","🌙"],["star","⭐"],["tree","🌳"],
      ["flower","🌸"],["bus","🚌"],["car","🚗"],["train","🚂"],
      ["book","📖"],["pencil","✏️"],["ball","⚽"],["cake","🎂"],
      ["milk","🥛"],["egg","🥚"],["hat","🎩"],["shoe","👟"],
      ["red","🔴"],["blue","🔵"],["yellow","🟡"],["green","🟢"],
      ["monkey","🐵"],["elephant","🐘"],["tiger","🐯"],["frog","🐸"],
      ["butterfly","🦋"],["kite","🪁"],["boat","⛵"],["plane","✈️"]];
    function setup(){
      round++; done = false;
      var pool = shuffle(WORDS.slice()).slice(0, 4);
      target = pickOne(pool);
      box.innerHTML =
        '<p class="game-status" id="listenStatus"></p>'
        + '<div class="count-grid listen-grid">'
        + pool.map(function(w){
            return '<button type="button" class="count-cell"'
              + ' data-word="' + w[0] + '" aria-label="图画">'
              + w[1] + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="listenAgain">'
        + "🔊 再听一遍</button>"
        + '<button type="button" class="btn big" id="listenNext">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-word]"), function(btn){
          btn.addEventListener("click", function(){
            pick(btn.getAttribute("data-word"), btn);
          });
        });
      $("listenAgain").addEventListener("click", function(){
        ding(); say();
      });
      $("listenNext").addEventListener("click", function(){
        ding(); setup(); say();
      });
      paint("👂 第 " + round + " 题：听Sunny说，点对图画！"
        + "答对 " + score + " 题");
    }
    function say(){
      speak("Find the " + target[0] + "!", 0.9);
    }
    function paint(msg){
      var el = $("listenStatus");
      if(el) el.textContent = msg;
    }
    function pick(word, btn){
      if(done) return;
      if(word === target[0]){
        done = true; score++;
        btn.classList.add("marked"); ding(); confetti(60);
        paint("🎉 答对啦！" + target[1] + " " + target[0]
          + "！已经答对 " + score + " 题！");
        speak("Yes! " + target[0] + "! Great job!", 0.95);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        paint("💡 不是这个哦，再听一遍，想一想！");
        say();
      }
    }
    setup();
    say();
    return function(){};
  };

  /* 找不同： two emoji scenes, tap the 3 cells that differ */
  initSpotGame = function initSpotGame(box){
    var round = 0, found = {}, wrong = 0, diffs = [];
    var THEMES = [
      ["🍎","🍐","🍊","🍋","🍉","🍇","🍓","🍒","🍑","🥭","🍍","🥝","🍅","🥕","🌽","🍄"],
      ["🐶","🐱","🐰","🦊","🐼","🐨","🐯","🦁","🐸","🐵","🐷","🐮","🐔","🦆","🐢","🐠"],
      ["🌸","🌼","🌻","🌷","🌹","🌺","🍀","🌿","🍁","🌲","🌳","🌴","🌵","🍄","🌰","🍂"],
      ["🚗","🚌","🚲","✈️","🚂","⛵","🚀","🎈","🪁","⚽","🏀","🎾","🎸","🎺","🥁","🎨"]];
    function setup(){
      round++;
      found = {}; wrong = 0;
      var pool = shuffle(pickOne(THEMES).slice());
      var left = pool.slice(0, 16);
      var right = left.slice();
      diffs = shuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])
        .slice(0, 3);
      diffs.forEach(function(i){
        var alt = pickOne(pool.slice(16).concat(
          ["⭐","🌙","❤️","🔔","🎁","🍬"]));
        if(alt === right[i]) alt = "⭐";
        right[i] = alt;
      });
      function gridHTML(cells, side){
        return '<div class="spot-grid" role="group" aria-label="'
          + (side === "L" ? "左图" : "右图") + '">'
          + cells.map(function(e, i){
              return '<button type="button" class="spot-cell" '
                + 'data-side="' + side + '" data-i="' + i
                + '" aria-label="' + (side === "L" ? "左图" : "右图")
                + "第" + (i + 1) + '格">' + e + "</button>";
            }).join("") + "</div>";
      }
      box.innerHTML =
        '<p class="game-status" id="spotStatus"></p>'
        + '<div class="spot-wrap">' + gridHTML(left, "L")
        + gridHTML(right, "R") + "</div>"
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="spotAgain">🔁 换一幅图</button></div>';
      Array.prototype.forEach.call(box.querySelectorAll(".spot-cell"),
        function(btn){
          btn.addEventListener("click", function(){
            tap(parseInt(btn.getAttribute("data-i"), 10), btn);
          });
        });
      $("spotAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint();
    }
    function paint(){
      var el = $("spotStatus");
      if(!el) return;
      var n = Object.keys(found).length;
      el.textContent = n >= 3
        ? "🎉 全找到啦！第 " + round + " 幅图完成，点错 "
          + wrong + " 次！"
        : "🔍 第 " + round + " 幅图：左右两图有 3 处不同，"
          + "找到 " + n + " / 3，点不同的格子！";
    }
    function tap(i, btn){
      if(found[i]) return;
      if(diffs.indexOf(i) > -1){
        found[i] = true;
        ding();
        Array.prototype.forEach.call(
          box.querySelectorAll('.spot-cell[data-i="' + i + '"]'),
          function(c){ c.classList.add("found"); });
        if(Object.keys(found).length >= 3){
          confetti(80);
          speakZh("全找到啦，你的眼睛真厉害！", 0.95);
        }
      }else{
        wrong++;
        sillySound();
        btn.classList.remove("shake");
        void btn.offsetWidth;
        btn.classList.add("shake");
      }
      paint();
    }
    setup();
    return function(){};
  };

  /* Sunny躲猫猫： guess the bush, Sunny hints direction and
     warmer/colder after every tap */
  initHideGame = function initHideGame(box){
    var round = 0, hidden = 0, tries = 0, lastDist = null, done = false;
    function setup(){
      round++; tries = 0; lastDist = null; done = false;
      hidden = ri(0, 11);
      box.innerHTML =
        '<p class="game-status" id="hideStatus"></p>'
        + '<div class="hide-grid">'
        + [0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){
            return '<button type="button" class="hide-bush" data-i="'
              + i + '" aria-label="草丛' + (i + 1) + '">🌿</button>';
          }).join("") + "</div>"
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="hideAgain">🔁 再躲一次</button></div>';
      Array.prototype.forEach.call(box.querySelectorAll(".hide-bush"),
        function(btn){
          btn.addEventListener("click", function(){
            guess(parseInt(btn.getAttribute("data-i"), 10), btn);
          });
        });
      $("hideAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint("🦉 Sunny躲进草丛啦！点一点，猜猜它在哪儿？");
    }
    function paint(msg){
      var el = $("hideStatus");
      if(el) el.textContent = msg;
    }
    function guess(i, btn){
      if(done || btn.disabled) return;
      tries++;
      if(i === hidden){
        done = true;
        btn.textContent = "🦉";
        btn.classList.add("found");
        ding();
        confetti(80);
        paint("🎉 找到Sunny啦！第 " + round + " 局用了 "
          + tries + " 次！");
        speakZh("找到我啦！你真聪明！", 0.95);
        return;
      }
      btn.disabled = true;
      btn.textContent = "🍃";
      sillySound();
      var hx = hidden % 4, hy = Math.floor(hidden / 4);
      var gx = i % 4, gy = Math.floor(i / 4);
      var dist = Math.abs(hx - gx) + Math.abs(hy - gy);
      var dir = "";
      if(hx < gx) dir += "往左";
      else if(hx > gx) dir += "往右";
      if(hy < gy) dir += (dir ? "、" : "") + "往上";
      else if(hy > gy) dir += (dir ? "、" : "") + "往下";
      var warm = lastDist === null ? ""
        : dist < lastDist ? "，越来越近啦🔥"
        : dist > lastDist ? "，有点远了🧊" : "，距离差不多";
      lastDist = dist;
      paint("不在这里哦，Sunny在" + dir + "找" + warm
        + "（猜了 " + tries + " 次）");
    }
    setup();
    return function(){};
  };

  /* 接星星： slide the basket (drag or tap left/right) to catch
     falling stars; moons are worth 3, clouds cost 1 */
  initCatchGame = function initCatchGame(box){
    var score = 0, timeLeft = 45, playing = true;
    var basketX = 50, items = [], timer = null, tick = 0;
    function setup(){
      score = 0; timeLeft = 45; playing = true;
      basketX = 50; items = []; tick = 0;
      box.innerHTML =
        '<p class="game-status" id="catchStatus"></p>'
        + '<div class="catch-area" id="catchArea">'
        + '<div class="catch-basket" id="catchBasket">🧺</div></div>'
        + '<div class="game-row">'
        + '<button type="button" class="btn big" id="catchLeft">⬅ 左移</button>'
        + '<button type="button" class="btn big" id="catchRight">右移 ➡</button>'
        + '<button type="button" class="btn big" id="catchAgain">🔁 再来一局</button>'
        + "</div>"
        + '<p class="sub" style="text-align:center">'
        + "也可以用手指拖动篮子哦！⭐ +1 · 🌙 +3 · ☁️ -1</p>";
      var area = $("catchArea");
      function moveTo(clientX){
        var r = area.getBoundingClientRect();
        basketX = Math.max(6, Math.min(94,
          (clientX - r.left) / r.width * 100));
        paintBasket();
      }
      area.addEventListener("pointerdown", function(e){
        moveTo(e.clientX);
      });
      area.addEventListener("pointermove", function(e){
        if(e.buttons) moveTo(e.clientX);
      });
      $("catchLeft").addEventListener("click", function(){
        basketX = Math.max(6, basketX - 12); paintBasket();
      });
      $("catchRight").addEventListener("click", function(){
        basketX = Math.min(94, basketX + 12); paintBasket();
      });
      $("catchAgain").addEventListener("click", function(){
        ding(); stop(); setup();
      });
      paintBasket();
      paint();
      timer = setInterval(step, 50);
    }
    function paintBasket(){
      var b = $("catchBasket");
      if(b) b.style.left = basketX + "%";
    }
    function paint(){
      var el = $("catchStatus");
      if(el) el.textContent = playing
        ? "⭐ 接住掉下来的星星！得分 " + score
          + " · 还剩 " + timeLeft + " 秒"
        : "🎉 时间到！你接到了 " + score + " 分的星星！";
    }
    function step(){
      if(!playing || document.hidden) return;
      tick++;
      if(tick % 20 === 0){
        timeLeft--;
        paint();
        if(timeLeft <= 0){ finish(); return; }
      }
      var area = $("catchArea");
      if(!area){ stop(); return; }
      if(tick % 14 === 0){
        var r = Math.random();
        var kind = r < 0.68 ? "⭐" : r < 0.85 ? "🌙" : "☁️";
        var el = document.createElement("span");
        el.className = "catch-item";
        el.textContent = kind;
        var x = ri(5, 95);
        el.style.left = x + "%";
        el.style.top = "-8%";
        area.appendChild(el);
        items.push({el:el, x:x, y:-8, kind:kind,
          speed:1.1 + Math.random() * 0.9 + (45 - timeLeft) * 0.012});
      }
      items = items.filter(function(it){
        it.y += it.speed;
        it.el.style.top = it.y + "%";
        if(it.y >= 82 && it.y <= 96
            && Math.abs(it.x - basketX) <= 9){
          score += it.kind === "⭐" ? 1
            : it.kind === "🌙" ? 3 : -1;
          if(score < 0) score = 0;
          if(it.kind === "☁️") sillySound(); else ding();
          it.el.remove();
          paint();
          return false;
        }
        if(it.y > 104){ it.el.remove(); return false; }
        return true;
      });
    }
    function finish(){
      playing = false;
      stop();
      paint();
      confetti(70);
      speakZh("时间到啦！你接到了" + score + "分的星星！", 0.95);
    }
    function stop(){
      if(timer){ clearInterval(timer); timer = null; }
    }
    setup();
    return stop;
  };


  initMemoryGame = function initMemoryGame(box){
    var emojis = ["🍎", "🐶", "🌻", "🚗", "🐱", "🍓"];
    var cards, open, matched, moves, lock;
    function setup(){
      cards = shuffle(emojis.concat(emojis));
      open = []; matched = 0; moves = 0; lock = false;
      box.innerHTML =
        '<p class="game-status" id="memStatus">翻开两张一样的牌！</p>'
        + '<div class="memory-grid">'
        + cards.map(function(e, i){
            return '<button type="button" class="memory-card" data-i="'
              + i + '" aria-label="第' + (i + 1) + '张牌">'
              + '<span class="mem-face">❓</span></button>';
          }).join("")
        + "</div>"
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="memAgain">🔁 重新洗牌</button></div>';
      Array.prototype.forEach.call(box.querySelectorAll(".memory-card"),
        function(btn){
          btn.addEventListener("click", function(){
            flip(parseInt(btn.getAttribute("data-i"), 10), btn);
          });
        });
      $("memAgain").addEventListener("click", function(){
        ding(); setup();
      });
    }
    function flip(i, btn){
      if(lock || btn.classList.contains("flipped")
          || btn.classList.contains("matched")) return;
      btn.classList.add("flipped");
      btn.querySelector(".mem-face").textContent = cards[i];
      ding();
      open.push({i:i, btn:btn});
      if(open.length < 2) return;
      moves++;
      var a = open[0], b = open[1];
      open = [];
      if(cards[a.i] === cards[b.i]){
        a.btn.classList.add("matched");
        b.btn.classList.add("matched");
        matched++;
        chime();
        $("memStatus").textContent = matched >= emojis.length
          ? "🎉 全部找到啦！一共翻了 " + moves + " 次！"
          : "找到一对！还剩 " + (emojis.length - matched) + " 对";
        if(matched >= emojis.length){
          confetti(90);
          speakZh("全部找到啦！你的记性真好！", 0.95);
        }
      }else{
        lock = true;
        $("memStatus").textContent = "不一样，再想想它们在哪儿…";
        setTimeout(function(){
          [a, b].forEach(function(x){
            x.btn.classList.remove("flipped");
            x.btn.querySelector(".mem-face").textContent = "❓";
          });
          lock = false;
        }, 800);
      }
    }
    setup();
    return function(){};
  };

  initWhackGame = function initWhackGame(box){
    var score, timeLeft, moleAt, spawnTimer, tickTimer, playing;
    function setup(){
      score = 0; timeLeft = 45; moleAt = -1; playing = true;
      box.innerHTML =
        '<p class="game-status" id="whackStatus">Sunny冒头就点它！'
        + "得分 0 · 还剩 45 秒</p>"
        + '<div class="whack-grid">'
        + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function(i){
            return '<button type="button" class="whack-hole" data-i="'
              + i + '" aria-label="洞' + (i + 1) + '">'
              + '<span class="whack-face">🕳️</span></button>';
          }).join("")
        + "</div>"
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="whackAgain">🔁 再来一局</button></div>';
      Array.prototype.forEach.call(box.querySelectorAll(".whack-hole"),
        function(btn){
          btn.addEventListener("click", function(){
            hit(parseInt(btn.getAttribute("data-i"), 10), btn);
          });
        });
      $("whackAgain").addEventListener("click", function(){
        ding(); stop(); setup();
      });
      spawn();
      tickTimer = setInterval(function(){
        if(!playing) return;
        timeLeft--;
        paint();
        if(timeLeft <= 0) finish();
      }, 1000);
    }
    function paint(){
      var el = $("whackStatus");
      if(el) el.textContent = playing
        ? "Sunny冒头就点它！得分 " + score + " · 还剩 " + timeLeft + " 秒"
        : "🎉 时间到！你打中了 " + score + " 次！";
    }
    function spawn(){
      if(!playing) return;
      var holes = box.querySelectorAll(".whack-hole");
      holes.forEach(function(h){
        h.classList.remove("mole");
        h.querySelector(".whack-face").textContent = "🕳️";
      });
      moleAt = ri(0, 8);
      var hole = holes[moleAt];
      if(hole){
        hole.classList.add("mole");
        hole.querySelector(".whack-face").textContent = "🦉";
      }
      var delay = Math.max(480, 950 - score * 22);
      spawnTimer = setTimeout(spawn, delay);
    }
    function hit(i, btn){
      if(!playing) return;
      if(i === moleAt){
        score++;
        ding();
        btn.classList.remove("mole");
        btn.querySelector(".whack-face").textContent = "⭐";
        moleAt = -1;
        paint();
      }else{
        sillySound();
      }
    }
    function finish(){
      playing = false;
      stop();
      paint();
      confetti(70);
      speakZh("时间到！你打中了" + score + "次，手真快！", 0.95);
    }
    function stop(){
      if(spawnTimer){ clearTimeout(spawnTimer); spawnTimer = null; }
      if(tickTimer){ clearInterval(tickTimer); tickTimer = null; }
    }
    setup();
    return function(){ playing = false; stop(); };
  };

  initDrawGame = function initDrawGame(box){
    var colors = ["#25304d", "#ff6b6b", "#ff9f1c", "#ffc93c",
      "#3ecf6f", "#12b5a5", "#4dabf7", "#7c5cff", "#ff8fab"];
    box.innerHTML =
      '<div class="draw-tools" role="group" aria-label="画笔颜色">'
      + colors.map(function(c, i){
          return '<button type="button" class="draw-color'
            + (i === 0 ? " on" : "") + '" data-color="' + c
            + '" style="background:' + c + '" aria-label="颜色'
            + (i + 1) + '"></button>';
        }).join("")
      + '<button type="button" class="btn draw-tool" id="drawSize">'
      + "笔粗：中</button>"
      + '<button type="button" class="btn draw-tool" id="drawClear">'
      + "🧹 清空</button>"
      + '<button type="button" class="btn draw-tool" id="drawSave">'
      + "💾 保存图画</button></div>"
      + '<canvas id="drawCanvas" width="880" height="560" '
      + 'aria-label="画画板"></canvas>';
    var canvas = $("drawCanvas");
    var ctx2 = canvas.getContext("2d");
    ctx2.fillStyle = "#ffffff";
    ctx2.fillRect(0, 0, canvas.width, canvas.height);
    ctx2.lineCap = "round";
    ctx2.lineJoin = "round";
    var color = colors[0], sizes = [5, 12, 24], sizeIdx = 1;
    var sizeNames = ["细", "中", "粗"];
    var drawing = false, last = null;
    function pos(ev){
      var r = canvas.getBoundingClientRect();
      return {
        x:(ev.clientX - r.left) * canvas.width / r.width,
        y:(ev.clientY - r.top) * canvas.height / r.height
      };
    }
    function down(ev){
      ev.preventDefault();
      drawing = true;
      last = pos(ev);
      ctx2.strokeStyle = color;
      ctx2.lineWidth = sizes[sizeIdx];
      ctx2.beginPath();
      ctx2.moveTo(last.x, last.y);
      ctx2.lineTo(last.x + 0.1, last.y + 0.1);
      ctx2.stroke();
    }
    function move(ev){
      if(!drawing) return;
      ev.preventDefault();
      var p = pos(ev);
      ctx2.strokeStyle = color;
      ctx2.lineWidth = sizes[sizeIdx];
      ctx2.beginPath();
      ctx2.moveTo(last.x, last.y);
      ctx2.lineTo(p.x, p.y);
      ctx2.stroke();
      last = p;
    }
    function up(){ drawing = false; }
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    Array.prototype.forEach.call(box.querySelectorAll(".draw-color"),
      function(btn){
        btn.addEventListener("click", function(){
          color = btn.getAttribute("data-color");
          Array.prototype.forEach.call(
            box.querySelectorAll(".draw-color"),
            function(b){ b.classList.toggle("on", b === btn); });
          ding();
        });
      });
    $("drawSize").addEventListener("click", function(){
      sizeIdx = (sizeIdx + 1) % sizes.length;
      this.textContent = "笔粗：" + sizeNames[sizeIdx];
      ding();
    });
    $("drawClear").addEventListener("click", function(){
      ctx2.fillStyle = "#ffffff";
      ctx2.fillRect(0, 0, canvas.width, canvas.height);
      ding();
    });
    $("drawSave").addEventListener("click", function(){
      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "sunny-drawing.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      ding();
    });
    return function(){
      window.removeEventListener("pointerup", up);
    };
  };

  initSnakeGame = function initSnakeGame(box){
    var N = 18, cell = 20;
    box.innerHTML =
      '<p class="game-status" id="snakeStatus">吃苹果，别撞墙！得分 0</p>'
      + '<canvas id="snakeCanvas" width="' + (N * cell)
      + '" height="' + (N * cell) + '" aria-label="贪吃蛇"></canvas>'
      + '<div class="snake-pad" role="group" aria-label="方向">'
      + '<span></span><button type="button" class="btn snake-btn" '
      + 'data-dir="up" aria-label="上">⬆️</button><span></span>'
      + '<button type="button" class="btn snake-btn" data-dir="left" '
      + 'aria-label="左">⬅️</button>'
      + '<button type="button" class="btn snake-btn" data-dir="down" '
      + 'aria-label="下">⬇️</button>'
      + '<button type="button" class="btn snake-btn" data-dir="right" '
      + 'aria-label="右">➡️</button></div>'
      + '<div class="action-row"><button type="button" '
      + 'class="btn big" id="snakeAgain">🔁 重新开始</button></div>';
    var canvas = $("snakeCanvas");
    var ctx2 = canvas.getContext("2d");
    var snake, dir, nextDir, food, score, timer, alive;
    function placeFood(){
      do{
        food = {x:ri(0, N - 1), y:ri(0, N - 1)};
      }while(snake.some(function(p){
        return p.x === food.x && p.y === food.y;
      }));
    }
    function draw(){
      ctx2.fillStyle = "#eaffef";
      ctx2.fillRect(0, 0, canvas.width, canvas.height);
      ctx2.font = (cell - 2) + "px serif";
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText("🍎", food.x * cell + cell / 2,
        food.y * cell + cell / 2 + 1);
      snake.forEach(function(p, i){
        ctx2.fillStyle = i === 0 ? "#12b5a5" : "#3ecf6f";
        ctx2.beginPath();
        ctx2.arc(p.x * cell + cell / 2, p.y * cell + cell / 2,
          cell / 2 - 1.5, 0, Math.PI * 2);
        ctx2.fill();
      });
      if(!alive){
        ctx2.fillStyle = "rgba(37,48,77,.55)";
        ctx2.fillRect(0, 0, canvas.width, canvas.height);
        ctx2.fillStyle = "#ffffff";
        ctx2.font = "900 34px sans-serif";
        ctx2.fillText("游戏结束", canvas.width / 2, canvas.height / 2);
      }
    }
    function paint(){
      var el = $("snakeStatus");
      if(el) el.textContent = alive
        ? "吃苹果，别撞墙！得分 " + score
        : "🎉 游戏结束！你吃了 " + score + " 个苹果！";
    }
    function step(){
      if(!alive) return;
      dir = nextDir;
      var head = {x:snake[0].x + dir.x, y:snake[0].y + dir.y};
      if(head.x < 0 || head.y < 0 || head.x >= N || head.y >= N
          || snake.some(function(p){
            return p.x === head.x && p.y === head.y;
          })){
        alive = false;
        sillySound();
        draw(); paint();
        speakZh("游戏结束！你吃了" + score + "个苹果！", 0.95);
        return;
      }
      snake.unshift(head);
      if(head.x === food.x && head.y === food.y){
        score++;
        ding();
        placeFood();
        paint();
      }else snake.pop();
      draw();
    }
    function setDir(name){
      var dirs = {up:{x:0, y:-1}, down:{x:0, y:1},
        left:{x:-1, y:0}, right:{x:1, y:0}};
      var d = dirs[name];
      if(!d) return;
      if(snake.length > 1 && d.x === -dir.x && d.y === -dir.y) return;
      nextDir = d;
    }
    function onKey(ev){
      var map = {ArrowUp:"up", ArrowDown:"down",
        ArrowLeft:"left", ArrowRight:"right"};
      if(map[ev.key]){ ev.preventDefault(); setDir(map[ev.key]); }
    }
    function setup(){
      snake = [{x:8, y:9}, {x:7, y:9}, {x:6, y:9}];
      dir = {x:1, y:0}; nextDir = dir;
      score = 0; alive = true;
      placeFood();
      draw(); paint();
      if(timer) clearInterval(timer);
      timer = setInterval(step, 170);
    }
    Array.prototype.forEach.call(box.querySelectorAll("[data-dir]"),
      function(btn){
        btn.addEventListener("click", function(){
          setDir(btn.getAttribute("data-dir"));
        });
      });
    $("snakeAgain").addEventListener("click", function(){
      ding(); setup();
    });
    document.addEventListener("keydown", onKey);
    setup();
    return function(){
      if(timer) clearInterval(timer);
      document.removeEventListener("keydown", onKey);
    };
  };



  /* ----- extra relax games (all in-page, no stars) ----- */
  init2048Game = function init2048Game(box){
    var ICONS = {2:"🍒", 4:"🍓", 8:"🍎", 16:"🍊", 32:"🍋", 64:"🍇",
      128:"🍉", 256:"🍍", 512:"🥭", 1024:"🍑", 2048:"👑", 4096:"🌈"};
    var COLORS = {2:"#ffe9f3", 4:"#ffc7dd", 8:"#ffb3b3", 16:"#ffd0a3",
      32:"#ffe3a3", 64:"#d3b8ff", 128:"#a3e6b8", 256:"#8fe388",
      512:"#7ed6ff", 1024:"#b8a3ff", 2048:"#ffc93c", 4096:"#ff8fab"};
    var grid, score, over, celebrated, lastSpawn;
    box.innerHTML =
      '<p class="game-status" id="g2048Status"></p>'
      + '<div class="g2048-grid" id="g2048Grid" aria-label="数字大合并棋盘"></div>'
      + '<div class="game-pad" role="group" aria-label="方向">'
      + '<span></span><button type="button" class="btn game-btn" '
      + 'data-gdir="up" aria-label="上">⬆️</button><span></span>'
      + '<button type="button" class="btn game-btn" data-gdir="left" '
      + 'aria-label="左">⬅️</button>'
      + '<button type="button" class="btn game-btn" data-gdir="down" '
      + 'aria-label="下">⬇️</button>'
      + '<button type="button" class="btn game-btn" data-gdir="right" '
      + 'aria-label="右">➡️</button></div>'
      + '<div class="action-row"><button type="button" '
      + 'class="btn big" id="g2048Again">🔁 新游戏</button></div>';
    function spawn(){
      var empty = [];
      grid.forEach(function(v, i){ if(!v) empty.push(i); });
      if(!empty.length){ lastSpawn = -1; return; }
      lastSpawn = pickOne(empty);
      grid[lastSpawn] = Math.random() < 0.9 ? 2 : 4;
    }
    function biggest(){
      return Math.max.apply(null, grid);
    }
    function render(){
      $("g2048Grid").innerHTML = grid.map(function(v, i){
        if(!v) return '<div class="g2048-cell"></div>';
        return '<div class="g2048-cell'
          + (i === lastSpawn ? " pop" : "")
          + '" style="background:' + (COLORS[v] || "#ffc93c") + '">'
          + '<span class="g-ico">' + (ICONS[v] || "⭐") + "</span>"
          + '<span class="g-num">' + v + "</span></div>";
      }).join("");
      var big = biggest();
      $("g2048Status").textContent = over
        ? "🎉 棋盘满啦！你合出了 " + big + " " + (ICONS[big] || "")
          + "，得分 " + score + "！"
        : "滑动或点箭头，相同数字碰一碰！得分 " + score
          + " · 最大 " + big + " " + (ICONS[big] || "");
    }
    function lineIndices(dir, n){
      var idx = [], i;
      for(i = 0; i < 4; i++){
        if(dir === "left") idx.push(n * 4 + i);
        else if(dir === "right") idx.push(n * 4 + (3 - i));
        else if(dir === "up") idx.push(i * 4 + n);
        else idx.push((3 - i) * 4 + n);
      }
      return idx;
    }
    function canMove(){
      var i, r, c;
      for(i = 0; i < 16; i++) if(!grid[i]) return true;
      for(r = 0; r < 4; r++) for(c = 0; c < 4; c++){
        if(c < 3 && grid[r * 4 + c] === grid[r * 4 + c + 1]) return true;
        if(r < 3 && grid[r * 4 + c] === grid[(r + 1) * 4 + c]) return true;
      }
      return false;
    }
    function move(dir){
      if(over) return;
      var changed = false, gained = 0, n, i;
      for(n = 0; n < 4; n++){
        var idx = lineIndices(dir, n);
        var vals = idx.map(function(i){ return grid[i]; })
          .filter(function(v){ return v; });
        var out = [];
        for(i = 0; i < vals.length; i++){
          if(i + 1 < vals.length && vals[i] === vals[i + 1]){
            out.push(vals[i] * 2);
            gained += vals[i] * 2;
            i++;
          }else out.push(vals[i]);
        }
        while(out.length < 4) out.push(0);
        idx.forEach(function(cell, k){
          if(grid[cell] !== out[k]) changed = true;
          grid[cell] = out[k];
        });
      }
      if(!changed){ sillySound(); return; }
      score += gained;
      if(gained) ding();
      spawn();
      var big = biggest();
      [128, 256, 512, 1024, 2048].forEach(function(m){
        if(big >= m && !celebrated[m]){
          celebrated[m] = true;
          confetti(90);
          speakZh("太厉害啦！你合出了" + m + "！", 0.95);
        }
      });
      if(!canMove()){
        over = true;
        confetti(70);
        speakZh("棋盘满啦！你合出了" + big + "，真棒！", 0.95);
      }
      render();
    }
    function setup(){
      grid = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0];
      score = 0; over = false; celebrated = {};
      spawn(); spawn();
      render();
    }
    Array.prototype.forEach.call(box.querySelectorAll("[data-gdir]"),
      function(btn){
        btn.addEventListener("click", function(){
          move(btn.getAttribute("data-gdir"));
        });
      });
    $("g2048Again").addEventListener("click", function(){
      ding(); setup();
    });
    var touchStart = null;
    var gridEl = $("g2048Grid");
    function onDown(ev){ touchStart = {x:ev.clientX, y:ev.clientY}; }
    function onUp(ev){
      if(!touchStart) return;
      var dx = ev.clientX - touchStart.x;
      var dy = ev.clientY - touchStart.y;
      touchStart = null;
      if(Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      move(Math.abs(dx) > Math.abs(dy)
        ? (dx > 0 ? "right" : "left")
        : (dy > 0 ? "down" : "up"));
    }
    gridEl.addEventListener("pointerdown", onDown);
    gridEl.addEventListener("pointerup", onUp);
    function onKey(ev){
      var map = {ArrowUp:"up", ArrowDown:"down",
        ArrowLeft:"left", ArrowRight:"right"};
      if(map[ev.key]){ ev.preventDefault(); move(map[ev.key]); }
    }
    document.addEventListener("keydown", onKey);
    setup();
    return function(){
      document.removeEventListener("keydown", onKey);
    };
  };

  initBlocksGame = function initBlocksGame(box){
    var COLS = 10, ROWS = 16, CELL = 26;
    var SHAPES = [
      {s:[[1,1,1,1]], c:"#4dabf7"},
      {s:[[1,1],[1,1]], c:"#ffc93c"},
      {s:[[0,1,0],[1,1,1]], c:"#7c5cff"},
      {s:[[0,1,1],[1,1,0]], c:"#3ecf6f"},
      {s:[[1,1,0],[0,1,1]], c:"#ff6b6b"},
      {s:[[1,0,0],[1,1,1]], c:"#ff9f1c"},
      {s:[[0,0,1],[1,1,1]], c:"#ff8fab"}
    ];
    box.innerHTML =
      '<p class="game-status" id="blocksStatus"></p>'
      + '<div class="blocks-wrap">'
      + '<canvas id="blocksCanvas" width="' + (COLS * CELL)
      + '" height="' + (ROWS * CELL) + '" aria-label="方块掉落"></canvas>'
      + '<div class="blocks-side"><div class="blocks-next">下一个'
      + '<canvas id="blocksNext" width="88" height="88"></canvas></div>'
      + '<button type="button" class="btn big" id="blocksAgain">'
      + "🔁 重新开始</button></div></div>"
      + '<div class="game-row" role="group" aria-label="方块控制">'
      + '<button type="button" class="btn" data-bact="left" '
      + 'aria-label="左移">⬅️</button>'
      + '<button type="button" class="btn" data-bact="right" '
      + 'aria-label="右移">➡️</button>'
      + '<button type="button" class="btn" data-bact="rotate" '
      + 'aria-label="旋转">🔄 转一转</button>'
      + '<button type="button" class="btn" data-bact="drop" '
      + 'aria-label="直接落下">⬇️ 落下</button></div>';
    var canvas = $("blocksCanvas"), ctx2 = canvas.getContext("2d");
    var nextCanvas = $("blocksNext"), nctx = nextCanvas.getContext("2d");
    var board, piece, nextPiece, score, lines, over, timer;
    function randomPiece(){
      var p = pickOne(SHAPES);
      return {s:p.s.map(function(row){ return row.slice(); }), c:p.c,
        x:Math.floor((COLS - p.s[0].length) / 2), y:-1};
    }
    function collide(shape, px, py){
      for(var r = 0; r < shape.length; r++)
        for(var c = 0; c < shape[r].length; c++){
          if(!shape[r][c]) continue;
          var x = px + c, y = py + r;
          if(x < 0 || x >= COLS || y >= ROWS) return true;
          if(y >= 0 && board[y][x]) return true;
        }
      return false;
    }
    function drawCell(g, x, y, size, color){
      g.fillStyle = color;
      g.fillRect(x * size + 1, y * size + 1, size - 2, size - 2);
      g.fillStyle = "rgba(255,255,255,.35)";
      g.fillRect(x * size + 4, y * size + 4, size - 8, 6);
    }
    function draw(){
      ctx2.fillStyle = "#25304d";
      ctx2.fillRect(0, 0, canvas.width, canvas.height);
      ctx2.strokeStyle = "rgba(255,255,255,.08)";
      ctx2.lineWidth = 1;
      var i;
      for(i = 1; i < COLS; i++){
        ctx2.beginPath();
        ctx2.moveTo(i * CELL, 0);
        ctx2.lineTo(i * CELL, canvas.height);
        ctx2.stroke();
      }
      for(i = 1; i < ROWS; i++){
        ctx2.beginPath();
        ctx2.moveTo(0, i * CELL);
        ctx2.lineTo(canvas.width, i * CELL);
        ctx2.stroke();
      }
      board.forEach(function(row, y){
        row.forEach(function(color, x){
          if(color) drawCell(ctx2, x, y, CELL, color);
        });
      });
      if(piece && !over){
        piece.s.forEach(function(row, r){
          row.forEach(function(v, c){
            if(v && piece.y + r >= 0)
              drawCell(ctx2, piece.x + c, piece.y + r, CELL, piece.c);
          });
        });
      }
      if(over){
        ctx2.fillStyle = "rgba(37,48,77,.6)";
        ctx2.fillRect(0, 0, canvas.width, canvas.height);
        ctx2.fillStyle = "#ffffff";
        ctx2.font = "900 30px sans-serif";
        ctx2.textAlign = "center";
        ctx2.textBaseline = "middle";
        ctx2.fillText("堆满啦！", canvas.width / 2, canvas.height / 2);
      }
      nctx.clearRect(0, 0, 88, 88);
      if(nextPiece){
        var w = nextPiece.s[0].length, h = nextPiece.s.length;
        var ox = (4 - w) / 2, oy = (4 - h) / 2;
        nextPiece.s.forEach(function(row, r){
          row.forEach(function(v, c){
            if(v) drawCell(nctx, ox + c, oy + r, 22, nextPiece.c);
          });
        });
      }
      var el = $("blocksStatus");
      if(el) el.textContent = over
        ? "🎉 游戏结束！得分 " + score + "，消掉了 " + lines + " 行！"
        : "把方块摆好，填满一整行就消掉！得分 " + score
          + " · 消掉 " + lines + " 行";
    }
    function spawnPiece(){
      piece = nextPiece;
      nextPiece = randomPiece();
      if(collide(piece.s, piece.x, piece.y + 1)
          && collide(piece.s, piece.x, piece.y)){
        over = true;
        confetti(60);
        speakZh("方块堆满啦！你消掉了" + lines + "行，真棒！", 0.95);
      }
    }
    function lockPiece(){
      var topped = false;
      piece.s.forEach(function(row, r){
        row.forEach(function(v, c){
          if(!v) return;
          var y = piece.y + r, x = piece.x + c;
          if(y < 0) topped = true;
          else board[y][x] = piece.c;
        });
      });
      if(topped){
        over = true;
        confetti(60);
        speakZh("方块堆满啦！你消掉了" + lines + "行，真棒！", 0.95);
        draw();
        return;
      }
      var cleared = 0;
      board = board.filter(function(row){
        if(row.every(function(v){ return v; })){ cleared++; return false; }
        return true;
      });
      while(board.length < ROWS)
        board.unshift(new Array(COLS).fill(null));
      if(cleared){
        lines += cleared;
        score += [0, 10, 30, 60, 100][cleared] || cleared * 25;
        chime();
        if(cleared >= 2) confetti(50);
      }else ding();
      spawnPiece();
      draw();
    }
    function speed(){
      return Math.max(320, 720 - Math.floor(lines / 5) * 60);
    }
    function tick(){
      if(over) return;
      if(!collide(piece.s, piece.x, piece.y + 1)){
        piece.y++;
        draw();
      }else lockPiece();
      if(!over) timer = setTimeout(tick, speed());
    }
    function act(name){
      if(over || !piece) return;
      if(name === "left" && !collide(piece.s, piece.x - 1, piece.y))
        piece.x--;
      else if(name === "right"
          && !collide(piece.s, piece.x + 1, piece.y)) piece.x++;
      else if(name === "rotate"){
        var rotated = piece.s[0].map(function(_, c){
          return piece.s.map(function(row){ return row[c]; }).reverse();
        });
        var kicks = [0, -1, 1, -2, 2], done = false;
        for(var i = 0; i < kicks.length && !done; i++){
          if(!collide(rotated, piece.x + kicks[i], piece.y)){
            piece.s = rotated;
            piece.x += kicks[i];
            done = true;
          }
        }
        if(done) ding();
      }
      else if(name === "drop"){
        while(!collide(piece.s, piece.x, piece.y + 1)) piece.y++;
        lockPiece();
        return;
      }
      draw();
    }
    function setup(){
      board = [];
      for(var y = 0; y < ROWS; y++)
        board.push(new Array(COLS).fill(null));
      score = 0; lines = 0; over = false;
      nextPiece = randomPiece();
      spawnPiece();
      draw();
      if(timer) clearTimeout(timer);
      timer = setTimeout(tick, speed());
    }
    Array.prototype.forEach.call(box.querySelectorAll("[data-bact]"),
      function(btn){
        btn.addEventListener("click", function(){
          act(btn.getAttribute("data-bact"));
        });
      });
    $("blocksAgain").addEventListener("click", function(){
      ding(); setup();
    });
    function onKey(ev){
      var map = {ArrowLeft:"left", ArrowRight:"right",
        ArrowUp:"rotate", ArrowDown:"drop"};
      if(map[ev.key]){ ev.preventDefault(); act(map[ev.key]); }
    }
    document.addEventListener("keydown", onKey);
    setup();
    return function(){
      if(timer) clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  };


  initBubbleGame = function initBubbleGame(box){
    var TREATS = ["🐠", "⭐", "❤️", "🌸", "🦋", "🐚"];
    var score, popped, timeLeft, playing, spawnTimer, tickTimer;
    function setup(){
      score = 0; popped = 0; timeLeft = 45; playing = true;
      box.innerHTML =
        '<p class="game-status" id="bubbleStatus"></p>'
        + '<div class="bubble-stage" id="bubbleStage" '
        + 'aria-label="戳泡泡"></div>'
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="bubbleAgain">🔁 再来一局</button></div>';
      $("bubbleAgain").addEventListener("click", function(){
        ding(); stop(); setup();
      });
      paint();
      spawn();
      spawnTimer = setInterval(spawn, 620);
      tickTimer = setInterval(function(){
        if(!playing) return;
        timeLeft--;
        paint();
        if(timeLeft <= 0) finish();
      }, 1000);
    }
    function paint(){
      var el = $("bubbleStatus");
      if(el) el.textContent = playing
        ? "泡泡飘上来，快戳破它！得分 " + score
          + " · 还剩 " + timeLeft + " 秒"
        : "🎉 时间到！你戳破了 " + popped + " 个泡泡，得分 "
          + score + "！";
    }
    function spawn(){
      if(!playing) return;
      var stage = $("bubbleStage");
      if(!stage || stage.childElementCount >= 14) return;
      var size = ri(56, 96);
      var treat = Math.random() < 0.35 ? pickOne(TREATS) : "";
      var b = document.createElement("button");
      b.type = "button";
      b.className = "bubble";
      b.textContent = treat;
      b.setAttribute("aria-label", "泡泡");
      b.style.width = size + "px";
      b.style.height = size + "px";
      b.style.left = ri(2, 88) + "%";
      b.style.animationDuration = (ri(32, 55) / 10) + "s";
      b.addEventListener("animationend", function(){
        if(b.parentNode) b.parentNode.removeChild(b);
      });
      b.addEventListener("pointerdown", function(ev){
        ev.preventDefault();
        if(!playing || b.classList.contains("popped")) return;
        popped++;
        score += treat ? 2 : 1;
        if(treat) chime(); else ding();
        b.classList.add("popped");
        b.textContent = "💥";
        paint();
        setTimeout(function(){
          if(b.parentNode) b.parentNode.removeChild(b);
        }, 230);
      });
      stage.appendChild(b);
    }
    function finish(){
      playing = false;
      stop();
      paint();
      confetti(70);
      speakZh("时间到！你戳破了" + popped + "个泡泡，手真快！", 0.95);
    }
    function stop(){
      if(spawnTimer){ clearInterval(spawnTimer); spawnTimer = null; }
      if(tickTimer){ clearInterval(tickTimer); tickTimer = null; }
    }
    setup();
    return function(){ playing = false; stop(); };
  };

  /* 拼图：拼一整张完整图片 — one whole illustration sliced
     into tiles (background-position), every piece present, no
     blank. Tap a piece, then tap another to swap them; the
     small preview shows the complete picture. Solved, the
     gaps close so the finished image shows whole. */
  initPuzzleGame = function initPuzzleGame(box){
    var SCENES = [
      {name:"Sunny的花园", img:"assets/puzzle-owl.jpg"},
      {name:"海底世界", img:"assets/puzzle-sea.jpg"},
      {name:"小火车过桥", img:"assets/puzzle-train.jpg"}
    ];
    var sceneIdx = 0, n = 3, order, selected, moves, solved;
    function shuffled(){
      var a = [], i, j, tmp, fixed;
      for(i = 0; i < n * n; i++) a.push(i);
      do{
        for(i = a.length - 1; i > 0; i--){
          j = Math.floor(Math.random() * (i + 1));
          tmp = a[i]; a[i] = a[j]; a[j] = tmp;
        }
        fixed = a.filter(function(v, k){ return v === k; }).length;
      }while(fixed > 1);
      return a;
    }
    function setup(){
      var scene = SCENES[sceneIdx];
      order = shuffled();
      selected = -1; moves = 0; solved = false;
      box.innerHTML =
        '<p class="game-status" id="puzzleStatus"></p>'
        + '<div class="puzzle-wrap"><div class="puzzle-grid" '
        + 'id="puzzleGrid" style="grid-template-columns:repeat('
        + n + ',minmax(0,1fr))" aria-label="拼图，拼一整张完整图片">'
        + '</div>'
        + '<div class="puzzle-target">拼成这一整张 👇'
        + '<img class="puzzle-preview" src="' + scene.img
        + '" alt="完整图片：' + scene.name + '"></div></div>'
        + '<div class="action-row">'
        + '<button type="button" class="btn big" id="puzzleShuffle">'
        + "🔁 重新打乱</button>"
        + '<button type="button" class="btn big" id="puzzleSize">'
        + (n === 3 ? "🧩 挑战 4×4" : "🧩 简单 3×3") + "</button>"
        + '<button type="button" class="btn big" id="puzzleNext">'
        + "🖼️ 换一幅图</button></div>";
      $("puzzleShuffle").addEventListener("click", function(){
        ding(); setup();
      });
      $("puzzleSize").addEventListener("click", function(){
        ding(); n = (n === 3 ? 4 : 3); setup();
      });
      $("puzzleNext").addEventListener("click", function(){
        ding();
        sceneIdx = (sceneIdx + 1) % SCENES.length;
        setup();
        speakZh("这一幅是" + SCENES[sceneIdx].name + "！", 0.95);
      });
      render();
    }
    function isSolved(){
      return order.every(function(v, i){ return v === i; });
    }
    function render(){
      var scene = SCENES[sceneIdx];
      var gridEl = $("puzzleGrid");
      if(!gridEl) return;
      gridEl.classList.toggle("solved", solved);
      gridEl.innerHTML = order.map(function(tileIdx, pos){
        var col = tileIdx % n, row = Math.floor(tileIdx / n);
        var px = (n === 1 ? 0 : col / (n - 1) * 100);
        var py = (n === 1 ? 0 : row / (n - 1) * 100);
        return '<button type="button" class="puzzle-tile'
          + (pos === selected ? " sel" : "") + '" data-pos="' + pos
          + '" aria-label="图片块" style="background-image:url('
          + scene.img + ');background-size:' + (n * 100) + '% '
          + (n * 100) + '%;background-position:' + px + '% '
          + py + '%"></button>';
      }).join("");
      Array.prototype.forEach.call(
        gridEl.querySelectorAll(".puzzle-tile"), function(btn){
          btn.addEventListener("click", function(){
            tap(parseInt(btn.getAttribute("data-pos"), 10));
          });
        });
      var el = $("puzzleStatus");
      if(el) el.textContent = solved
        ? "🎉 拼好啦！《" + scene.name + "》一整张完整图片！"
          + "一共换了 " + moves + " 次！"
        : "点一块，再点另一块，交换位置，拼出《" + scene.name
          + "》一整张图！已经换了 " + moves + " 次"
          + (selected >= 0 ? "（已选一块，再点要换的那块）" : "");
    }
    function tap(pos){
      if(solved) return;
      if(selected < 0){ selected = pos; ding(); render(); return; }
      if(selected === pos){ selected = -1; render(); return; }
      var tmp = order[selected];
      order[selected] = order[pos];
      order[pos] = tmp;
      selected = -1;
      moves++;
      ding();
      if(isSolved()){
        solved = true;
        confetti(90);
        chime();
        speakZh("拼好啦！你拼出了" + SCENES[sceneIdx].name
          + "一整张完整图片！", 0.95);
      }
      render();
    }
    setup();
    return function(){};
  };


  initColorGame = function initColorGame(box){
    var PALETTE = [
      {n:1, c:"#ff6b6b", name:"红色"}, {n:2, c:"#ff9f1c", name:"橙色"},
      {n:3, c:"#ffc93c", name:"黄色"}, {n:4, c:"#3ecf6f", name:"绿色"},
      {n:5, c:"#4dabf7", name:"蓝色"}, {n:6, c:"#7c5cff", name:"紫色"},
      {n:7, c:"#ff8fab", name:"粉色"}
    ];
    function R(n, s, x, y, fs){ return {n:n, s:s, x:x, y:y, fs:fs || 21}; }
    var PICTURES = [
      {name:"小鱼游泳", regions:[
        R(5, '<rect x="0" y="0" width="400" height="300"/>', 34, 36),
        R(3, '<ellipse cx="200" cy="294" rx="215" ry="44"/>', 200, 284),
        R(4, '<path d="M40,300 C30,250 55,235 42,195 C60,235 62,262 58,300 Z"/>', 48, 264),
        R(4, '<path d="M352,300 C342,255 365,240 354,205 C370,240 372,266 368,300 Z"/>', 360, 270),
        R(7, '<path d="M300,300 C295,272 282,268 278,248 C292,258 298,262 302,250 C306,264 316,266 322,252 C326,272 318,282 318,300 Z"/>', 300, 286, 17),
        R(2, '<polygon points="122,150 62,100 62,200"/>', 90, 157),
        R(1, '<ellipse cx="205" cy="150" rx="95" ry="62"/>', 178, 118),
        R(3, '<path d="M238,96 C252,128 252,172 238,204 L262,196 C274,166 274,134 262,104 Z"/>', 252, 157, 17),
        R(6, '<polygon points="188,166 224,166 206,206"/>', 206, 184, 16),
        R(6, '<circle cx="260" cy="130" r="14"/>', 260, 136, 15),
        R(7, '<circle cx="324" cy="86" r="17"/>', 324, 92, 16),
        R(7, '<circle cx="352" cy="52" r="12"/>', 352, 57, 14),
        R(7, '<circle cx="306" cy="42" r="10"/>', 306, 47, 13),
        R(2, '<polygon points="110,254 115,265 127,265 117,272 121,284 110,277 99,284 103,272 93,265 105,265"/>', 110, 275, 13)
      ]},
      {name:"火箭飞上天", regions:[
        R(6, '<rect x="0" y="0" width="400" height="300"/>', 34, 36),
        R(3, '<circle cx="332" cy="58" r="30"/>', 332, 65),
        R(3, '<polygon points="62,44 67,57 81,57 70,65 74,79 62,71 50,79 54,65 43,57 57,57"/>', 62, 68, 15),
        R(3, '<polygon points="120,26 124,36 135,36 126,42 129,53 120,46 111,53 114,42 105,36 116,36"/>', 120, 44, 13),
        R(3, '<polygon points="300,126 304,136 315,136 306,142 309,153 300,146 291,153 294,142 285,136 296,136"/>', 300, 144, 13),
        R(2, '<ellipse cx="82" cy="240" rx="54" ry="16"/>', 44, 246, 15),
        R(4, '<circle cx="82" cy="232" r="30"/>', 82, 239),
        R(7, '<circle cx="338" cy="238" r="21"/>', 338, 245, 16),
        R(1, '<path d="M200,40 C233,84 241,130 237,184 L163,184 C159,130 167,84 200,40 Z"/>', 200, 92),
        R(5, '<circle cx="200" cy="130" r="24"/>', 200, 137),
        R(2, '<path d="M166,148 C139,176 131,205 136,226 L168,207 Z"/>', 150, 198, 16),
        R(2, '<path d="M234,148 C261,176 269,205 264,226 L232,207 Z"/>', 250, 198, 16),
        R(2, '<path d="M178,188 C184,224 192,248 200,270 C208,248 216,224 222,188 Z"/>', 185, 216, 14),
        R(3, '<path d="M190,192 C194,216 197,230 200,244 C203,230 206,216 210,192 Z"/>', 200, 220, 13)
      ]},
      {name:"我的小房子", regions:[
        R(5, '<rect x="0" y="0" width="400" height="300"/>', 366, 36),
        R(3, '<circle cx="54" cy="54" r="29"/>', 54, 61),
        R(7, '<ellipse cx="306" cy="54" rx="47" ry="24"/>', 300, 61),
        R(7, '<ellipse cx="348" cy="70" rx="34" ry="19"/>', 348, 77, 16),
        R(4, '<rect x="0" y="232" width="400" height="68"/>', 36, 274),
        R(2, '<rect x="322" y="176" width="18" height="60"/>', 331, 212, 15),
        R(4, '<circle cx="331" cy="138" r="43"/>', 331, 145),
        R(4, '<circle cx="298" cy="164" r="28"/>', 298, 171),
        R(6, '<rect x="246" y="82" width="26" height="46"/>', 259, 110, 15),
        R(7, '<rect x="128" y="152" width="144" height="88"/>', 150, 228, 17),
        R(1, '<polygon points="110,158 200,84 290,158"/>', 200, 134),
        R(2, '<rect x="186" y="188" width="32" height="52"/>', 202, 220),
        R(5, '<rect x="142" y="174" width="30" height="30"/>', 157, 196, 16),
        R(5, '<rect x="230" y="174" width="30" height="30"/>', 245, 196, 16),
        R(1, '<circle cx="82" cy="254" r="14"/>', 82, 260, 14),
        R(3, '<circle cx="282" cy="262" r="14"/>', 282, 268, 14),
        R(6, '<circle cx="112" cy="272" r="12"/>', 112, 277, 13)
      ]}
    ];
    var picIdx = 0, selected = 1, filled, done;
    function colorOf(n){
      var found = PALETTE[0];
      PALETTE.forEach(function(p){ if(p.n === n) found = p; });
      return found;
    }
    function setup(){
      var pic = PICTURES[picIdx];
      filled = {}; done = false;
      box.innerHTML =
        '<p class="game-status" id="colorStatus"></p>'
        + '<div class="color-palette" role="group" aria-label="选颜色">'
        + PALETTE.map(function(p){
            return '<button type="button" class="color-chip'
              + (p.n === selected ? " on" : "") + '" data-cn="' + p.n
              + '" style="background:' + p.c + '" aria-label="'
              + p.n + "号" + p.name + '">' + p.n + "</button>";
          }).join("")
        + "</div>"
        + '<svg id="colorSvg" viewBox="0 0 400 300" role="img" '
        + 'aria-label="' + pic.name + '涂色图">'
        + pic.regions.map(function(r, i){
            return r.s.replace("/>",
              ' class="color-region" data-i="' + i + '"/>');
          }).join("")
        + pic.regions.map(function(r, i){
            return '<text class="color-num" data-i="' + i + '" x="'
              + r.x + '" y="' + r.y + '" font-size="' + r.fs + '">'
              + r.n + "</text>";
          }).join("")
        + "</svg>"
        + '<div class="action-row">'
        + '<button type="button" class="btn big" id="colorNext">'
        + "🖼️ 换一幅图</button>"
        + '<button type="button" class="btn big" id="colorReset">'
        + "🧹 重新涂</button>"
        + '<button type="button" class="btn big" id="colorSave">'
        + "💾 保存图画</button></div>";
      var svg = $("colorSvg");
      Array.prototype.forEach.call(
        svg.querySelectorAll(".color-region"), function(el){
          el.setAttribute("fill", "#ffffff");
          el.setAttribute("stroke", "#25304d");
          el.setAttribute("stroke-width", "4");
          el.setAttribute("stroke-linejoin", "round");
          el.addEventListener("click", function(){
            tapRegion(parseInt(el.getAttribute("data-i"), 10), el);
          });
        });
      Array.prototype.forEach.call(
        svg.querySelectorAll(".color-num"), function(el){
          el.setAttribute("text-anchor", "middle");
          el.setAttribute("font-family", '"Baloo 2", sans-serif');
          el.setAttribute("font-weight", "800");
          el.setAttribute("fill", "#25304d");
          el.setAttribute("stroke", "#ffffff");
          el.setAttribute("stroke-width", "4");
          el.setAttribute("style",
            "paint-order:stroke;pointer-events:none;");
        });
      Array.prototype.forEach.call(box.querySelectorAll(".color-chip"),
        function(btn){
          btn.addEventListener("click", function(){
            selected = parseInt(btn.getAttribute("data-cn"), 10);
            Array.prototype.forEach.call(
              box.querySelectorAll(".color-chip"), function(b){
                b.classList.toggle("on", b === btn);
              });
            ding();
            paint();
          });
        });
      $("colorNext").addEventListener("click", function(){
        ding();
        picIdx = (picIdx + 1) % PICTURES.length;
        setup();
        speakZh("这一幅是" + PICTURES[picIdx].name + "！", 0.95);
      });
      $("colorReset").addEventListener("click", function(){
        ding(); setup();
      });
      $("colorSave").addEventListener("click", savePicture);
      paint();
    }
    function filledCount(){
      return Object.keys(filled).length;
    }
    function paint(hint){
      var el = $("colorStatus");
      if(!el) return;
      var total = PICTURES[picIdx].regions.length;
      el.textContent = done
        ? "🎉 涂好啦！《" + PICTURES[picIdx].name + "》真漂亮！"
        : (hint || ("先选颜色，再点相同数字的地方！现在选的是 "
            + selected + " 号" + colorOf(selected).name
            + " · 已涂 " + filledCount() + "/" + total));
    }
    function tapRegion(i, el){
      if(done || filled[i]) return;
      var region = PICTURES[picIdx].regions[i];
      if(region.n !== selected){
        sillySound();
        paint("这里是 " + region.n + " 号，要用 " + region.n + " 号"
          + colorOf(region.n).name + "哦，找找上面的 " + region.n
          + " 号颜色！");
        return;
      }
      filled[i] = true;
      el.setAttribute("fill", colorOf(region.n).c);
      var label = $("colorSvg").querySelector(
        '.color-num[data-i="' + i + '"]');
      if(label) label.setAttribute("display", "none");
      ding();
      if(filledCount() >= PICTURES[picIdx].regions.length){
        done = true;
        confetti(90);
        chime();
        speakZh("涂好啦！" + PICTURES[picIdx].name + "真漂亮！", 0.95);
      }
      paint();
    }
    function savePicture(){
      var svg = $("colorSvg");
      if(!svg) return;
      var clone = svg.cloneNode(true);
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", "800");
      clone.setAttribute("height", "600");
      var blob = new Blob(
        [new XMLSerializer().serializeToString(clone)],
        {type:"image/svg+xml"});
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "sunny-coloring.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 2000);
      ding();
    }
    setup();
    return function(){};
  };


  initRhythmGame = function initRhythmGame(box){
    var LANE_ICONS = ["🌸", "⭐", "🍀"];
    var NOTE_ICONS = ["🎵", "🎶", "🎼"];
    var PITCHES = [523, 659, 784];
    var score, combo, bestCombo, hits, timeLeft, playing;
    var notes, spawnTimer, tickTimer, rafId, lastTs, lastLane, feedbackTimer;
    function setup(){
      score = 0; combo = 0; bestCombo = 0; hits = 0;
      timeLeft = 45; playing = true; notes = []; lastLane = -1;
      box.innerHTML =
        '<p class="game-status" id="rhythmStatus"></p>'
        + '<div class="rhythm-stage" id="rhythmStage">'
        + [0, 1, 2].map(function(lane){
            return '<button type="button" class="rhythm-lane lane'
              + lane + '" data-lane="' + lane + '" aria-label="第'
              + (lane + 1) + '列">'
              + '<span class="rhythm-target">' + LANE_ICONS[lane]
              + "</span></button>";
          }).join("")
        + '<div class="rhythm-feedback" id="rhythmFeedback"></div></div>'
        + '<div class="action-row"><button type="button" '
        + 'class="btn big" id="rhythmAgain">🔁 再来一局</button></div>';
      Array.prototype.forEach.call(box.querySelectorAll(".rhythm-lane"),
        function(btn){
          btn.addEventListener("pointerdown", function(ev){
            ev.preventDefault();
            tapLane(parseInt(btn.getAttribute("data-lane"), 10));
          });
        });
      $("rhythmAgain").addEventListener("click", function(){
        ding(); stop(); setup();
      });
      paint();
      spawnTimer = setInterval(spawn, 620);
      tickTimer = setInterval(function(){
        if(!playing) return;
        timeLeft--;
        paint();
        if(timeLeft <= 0) finish();
      }, 1000);
      lastTs = 0;
      rafId = requestAnimationFrame(frame);
    }
    function paint(){
      var el = $("rhythmStatus");
      if(el) el.textContent = playing
        ? "音符落到圈圈里就点那一列！得分 " + score
          + (combo >= 3 ? " · 连对 " + combo + " 次🔥" : "")
          + " · 还剩 " + timeLeft + " 秒"
        : "🎉 时间到！得分 " + score + "，点中 " + hits
          + " 个音符，最多连对 " + bestCombo + " 次！";
    }
    function feedback(text){
      var el = $("rhythmFeedback");
      if(!el) return;
      el.textContent = text;
      if(feedbackTimer) clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(function(){
        var f = $("rhythmFeedback");
        if(f) f.textContent = "";
      }, 650);
    }
    function spawn(){
      if(!playing) return;
      var lane = ri(0, 2);
      if(lane === lastLane && Math.random() < 0.6)
        lane = (lane + ri(1, 2)) % 3;
      lastLane = lane;
      var laneEl = box.querySelector(
        '.rhythm-lane[data-lane="' + lane + '"]');
      if(!laneEl) return;
      var el = document.createElement("span");
      el.className = "rhythm-note";
      el.textContent = NOTE_ICONS[lane];
      el.style.top = "-60px";
      laneEl.appendChild(el);
      notes.push({el:el, lane:lane, y:-40, state:"falling"});
      tone(196, 196, 0.06, "sine", 0.1, 0);
    }
    function frame(ts){
      if(!playing) return;
      var stage = $("rhythmStage");
      if(!stage) return;
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      var targetY = stage.clientHeight - 50;
      var speed = (targetY + 60) / 1.9;
      notes = notes.filter(function(note){
        if(note.state === "hit") return false;
        note.y += speed * dt;
        note.el.style.top = (note.y - 27) + "px";
        if(note.state === "falling" && note.y > targetY + 64){
          note.state = "missed";
          note.el.classList.add("missed");
          combo = 0;
          feedback("加油！💪");
          paint();
        }
        if(note.y > stage.clientHeight + 50){
          if(note.el.parentNode)
            note.el.parentNode.removeChild(note.el);
          return false;
        }
        return true;
      });
      rafId = requestAnimationFrame(frame);
    }
    function tapLane(lane){
      if(!playing) return;
      var stage = $("rhythmStage");
      if(!stage) return;
      var targetY = stage.clientHeight - 50;
      var best = null, bestDist = 999;
      notes.forEach(function(note){
        if(note.lane !== lane || note.state !== "falling") return;
        var d = Math.abs(note.y - targetY);
        if(d < bestDist){ bestDist = d; best = note; }
      });
      if(!best || bestDist > 50){
        feedback("等音符到圈圈里哦！");
        return;
      }
      best.state = "hit";
      if(best.el.parentNode) best.el.parentNode.removeChild(best.el);
      hits++;
      combo++;
      bestCombo = Math.max(bestCombo, combo);
      var perfect = bestDist <= 24;
      score += perfect ? 10 : 5;
      tone(PITCHES[lane], PITCHES[lane], 0.22, "sine", 0.45, 0);
      if(perfect) tone(PITCHES[lane] * 2, PITCHES[lane] * 2,
        0.18, "sine", 0.3, 0.05);
      feedback(perfect ? "完美！🌟" : "很好！👍");
      paint();
    }
    function finish(){
      playing = false;
      stop();
      notes.forEach(function(note){
        if(note.el.parentNode) note.el.parentNode.removeChild(note.el);
      });
      notes = [];
      paint();
      confetti(80);
      speakZh("时间到！你点中了" + hits + "个音符，节奏感真好！", 0.95);
    }
    function stop(){
      if(spawnTimer){ clearInterval(spawnTimer); spawnTimer = null; }
      if(tickTimer){ clearInterval(tickTimer); tickTimer = null; }
      if(feedbackTimer){ clearTimeout(feedbackTimer); feedbackTimer = null; }
      if(rafId){ cancelAnimationFrame(rafId); rafId = null; }
    }
    setup();
    return function(){ playing = false; stop(); };
  };

  initMazeGame = function initMazeGame(box){
    var level = 1, size, cells, pos, goal, steps, won, trail;
    box.innerHTML =
      '<p class="game-status" id="mazeStatus"></p>'
      + '<canvas id="mazeCanvas" width="468" height="468" '
      + 'aria-label="走迷宫"></canvas>'
      + '<div class="game-pad" role="group" aria-label="方向">'
      + '<span></span><button type="button" class="btn game-btn" '
      + 'data-mdir="up" aria-label="上">⬆️</button><span></span>'
      + '<button type="button" class="btn game-btn" data-mdir="left" '
      + 'aria-label="左">⬅️</button>'
      + '<button type="button" class="btn game-btn" data-mdir="down" '
      + 'aria-label="下">⬇️</button>'
      + '<button type="button" class="btn game-btn" data-mdir="right" '
      + 'aria-label="右">➡️</button></div>'
      + '<div class="action-row"><button type="button" '
      + 'class="btn big" id="mazeAgain">🔁 新迷宫</button></div>';
    var canvas = $("mazeCanvas"), ctx2 = canvas.getContext("2d");
    var DIRS = [
      {name:"up", dx:0, dy:-1, wall:0, opp:2},
      {name:"right", dx:1, dy:0, wall:1, opp:3},
      {name:"down", dx:0, dy:1, wall:2, opp:0},
      {name:"left", dx:-1, dy:0, wall:3, opp:1}
    ];
    function generate(){
      size = 9 + Math.min(level - 1, 2) * 2;
      cells = [];
      var i;
      for(i = 0; i < size * size; i++)
        cells.push({walls:[true, true, true, true], seen:false});
      var stack = [0];
      cells[0].seen = true;
      while(stack.length){
        var cur = stack[stack.length - 1];
        var cx = cur % size, cy = Math.floor(cur / size);
        var opts = DIRS.filter(function(d){
          var nx = cx + d.dx, ny = cy + d.dy;
          return nx >= 0 && ny >= 0 && nx < size && ny < size
            && !cells[ny * size + nx].seen;
        });
        if(!opts.length){ stack.pop(); continue; }
        var d = pickOne(opts);
        var next = (cy + d.dy) * size + (cx + d.dx);
        cells[cur].walls[d.wall] = false;
        cells[next].walls[d.opp] = false;
        cells[next].seen = true;
        stack.push(next);
      }
      pos = {x:0, y:0};
      goal = {x:size - 1, y:size - 1};
      steps = 0; won = false;
      trail = {"0,0":true};
    }
    function draw(){
      var cell = canvas.width / size;
      ctx2.fillStyle = "#ffffff";
      ctx2.fillRect(0, 0, canvas.width, canvas.height);
      ctx2.fillStyle = "#e4ffe9";
      Object.keys(trail).forEach(function(key){
        var parts = key.split(",");
        ctx2.beginPath();
        ctx2.arc((+parts[0] + 0.5) * cell, (+parts[1] + 0.5) * cell,
          cell * 0.16, 0, Math.PI * 2);
        ctx2.fill();
      });
      ctx2.strokeStyle = "#25304d";
      ctx2.lineWidth = 5;
      ctx2.lineCap = "round";
      cells.forEach(function(c, i){
        var x = (i % size) * cell, y = Math.floor(i / size) * cell;
        ctx2.beginPath();
        if(c.walls[0]){ ctx2.moveTo(x, y); ctx2.lineTo(x + cell, y); }
        if(c.walls[1]){
          ctx2.moveTo(x + cell, y); ctx2.lineTo(x + cell, y + cell);
        }
        if(c.walls[2]){
          ctx2.moveTo(x, y + cell); ctx2.lineTo(x + cell, y + cell);
        }
        if(c.walls[3]){ ctx2.moveTo(x, y); ctx2.lineTo(x, y + cell); }
        ctx2.stroke();
      });
      ctx2.font = Math.floor(cell * 0.72) + "px serif";
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText("⭐", (goal.x + 0.5) * cell, (goal.y + 0.54) * cell);
      ctx2.fillText("🦉", (pos.x + 0.5) * cell, (pos.y + 0.54) * cell);
      var el = $("mazeStatus");
      if(el) el.textContent = won
        ? "🎉 走出迷宫啦！第 " + level + " 关用了 " + steps
          + " 步，点「新迷宫」挑战下一关！"
        : "带Sunny🦉找到小星星⭐！第 " + level + " 关 · 走了 "
          + steps + " 步";
    }
    function move(name){
      if(won) return;
      var d = null;
      DIRS.forEach(function(x){ if(x.name === name) d = x; });
      if(!d) return;
      var cellNow = cells[pos.y * size + pos.x];
      if(cellNow.walls[d.wall]){ sillySound(); return; }
      pos.x += d.dx;
      pos.y += d.dy;
      steps++;
      trail[pos.x + "," + pos.y] = true;
      tone(660, 880, 0.1, "sine", 0.25, 0);
      if(pos.x === goal.x && pos.y === goal.y){
        won = true;
        confetti(90);
        chime();
        speakZh("走出迷宫啦！你用了" + steps + "步，真聪明！", 0.95);
      }
      draw();
    }
    function setup(){
      generate();
      draw();
    }
    Array.prototype.forEach.call(box.querySelectorAll("[data-mdir]"),
      function(btn){
        btn.addEventListener("click", function(){
          move(btn.getAttribute("data-mdir"));
        });
      });
    $("mazeAgain").addEventListener("click", function(){
      ding();
      if(won) level++;
      setup();
    });
    var touchStart = null;
    function onDown(ev){ touchStart = {x:ev.clientX, y:ev.clientY}; }
    function onUp(ev){
      if(!touchStart) return;
      var dx = ev.clientX - touchStart.x;
      var dy = ev.clientY - touchStart.y;
      touchStart = null;
      if(Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      move(Math.abs(dx) > Math.abs(dy)
        ? (dx > 0 ? "right" : "left")
        : (dy > 0 ? "down" : "up"));
    }
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    function onKey(ev){
      var map = {ArrowUp:"up", ArrowDown:"down",
        ArrowLeft:"left", ArrowRight:"right"};
      if(map[ev.key]){ ev.preventDefault(); move(map[ev.key]); }
    }
    document.addEventListener("keydown", onKey);
    setup();
    return function(){
      document.removeEventListener("keydown", onKey);
    };
  };

  initFishGame = function initFishGame(box){
    var W = 720, H = 440, WATER = 150;
    var KINDS = [
      {ico:"🐠", pts:1, w:34}, {ico:"🐟", pts:2, w:26},
      {ico:"🐡", pts:3, w:16}, {ico:"🦀", pts:3, w:12},
      {ico:"🐙", pts:5, w:7}, {ico:"👢", pts:0, w:5}
    ];
    box.innerHTML =
      '<p class="game-status" id="fishStatus"></p>'
      + '<canvas id="fishCanvas" width="' + W + '" height="' + H
      + '" aria-label="钓鱼"></canvas>'
      + '<div class="game-row" role="group" aria-label="钓鱼控制">'
      + '<button type="button" class="btn" id="fishLeft" '
      + 'aria-label="船向左">⬅️</button>'
      + '<button type="button" class="btn primary" id="fishCast">'
      + "🎣 放钩</button>"
      + '<button type="button" class="btn" id="fishRight" '
      + 'aria-label="船向右">➡️</button></div>'
      + '<div class="action-row"><button type="button" '
      + 'class="btn big" id="fishAgain">🔁 再来一局</button></div>';
    var canvas = $("fishCanvas"), ctx2 = canvas.getContext("2d");
    var boatX, hook, fishes, caught, score, caughtCount;
    var timeLeft, playing, tickTimer, rafId, lastTs, message;
    function randomKind(){
      var total = 0, roll = Math.random() * 100, i;
      for(i = 0; i < KINDS.length; i++){
        total += KINDS[i].w;
        if(roll < total) return KINDS[i];
      }
      return KINDS[0];
    }
    function newFish(fromEdge){
      var kind = randomKind();
      var dir = Math.random() < 0.5 ? -1 : 1;
      return {
        ico:kind.ico, pts:kind.pts,
        x:fromEdge ? (dir > 0 ? -50 : W + 50) : ri(60, W - 60),
        y:ri(WATER + 55, H - 45),
        vx:dir * ri(38, 82),
        phase:Math.random() * 6.28,
        size:ri(38, 52)
      };
    }
    function setup(){
      boatX = W / 2;
      hook = {state:"idle", y:WATER + 10};
      fishes = [];
      for(var i = 0; i < 7; i++) fishes.push(newFish(false));
      caught = null; score = 0; caughtCount = 0;
      timeLeft = 60; playing = true; message = "";
      paintCast();
      paint();
      if(tickTimer) clearInterval(tickTimer);
      tickTimer = setInterval(function(){
        if(!playing) return;
        timeLeft--;
        paint();
        if(timeLeft <= 0) finish();
      }, 1000);
      lastTs = 0;
      if(rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(frame);
    }
    function paintCast(){
      var btn = $("fishCast");
      if(btn) btn.textContent = hook.state === "idle"
        ? "🎣 放钩" : (hook.state === "drop" ? "🎣 收钩" : "🎣 收钩中…");
    }
    function paint(){
      var el = $("fishStatus");
      if(el) el.textContent = playing
        ? "移动小船，放下鱼钩钓大鱼！得分 " + score
          + " · 钓到 " + caughtCount + " 条 · 还剩 " + timeLeft + " 秒"
          + (message ? " " + message : "")
        : "🎉 时间到！你钓到了 " + caughtCount + " 条鱼，得分 "
          + score + "！";
    }
    function hookX(){ return boatX + 26; }
    function update(dt, ts){
      fishes.forEach(function(f){
        if(f === caught) return;
        f.x += f.vx * dt;
        if(f.x < -60) f.x = W + 55;
        if(f.x > W + 60) f.x = -55;
      });
      if(hook.state === "drop"){
        hook.y += 200 * dt;
        if(hook.y >= H - 24){ hook.y = H - 24; hook.state = "rise"; }
      }else if(hook.state === "rise"){
        hook.y -= 280 * dt;
        if(hook.y <= WATER + 10){
          hook.y = WATER + 10;
          hook.state = "idle";
          if(caught) landCatch();
        }
      }
      if(caught){
        caught.x = hookX();
        caught.y = hook.y + 26;
      }else if(hook.state !== "idle"){
        for(var i = 0; i < fishes.length; i++){
          var f = fishes[i];
          var fy = f.y + Math.sin(ts / 420 + f.phase) * 4;
          if(Math.abs(f.x - hookX()) < 38
              && Math.abs(fy - hook.y) < 32){
            caught = f;
            hook.state = "rise";
            tone(880, 1320, 0.18, "sine", 0.4, 0);
            message = "钓到了！快收钩！";
            paint();
            break;
          }
        }
      }
      paintCast();
    }
    function landCatch(){
      var f = caught;
      caught = null;
      var idx = fishes.indexOf(f);
      if(idx >= 0) fishes[idx] = newFish(true);
      if(f.pts > 0){
        score += f.pts;
        caughtCount++;
        message = "钓到 " + f.ico + " +" + f.pts + " 分！";
        chime();
        if(f.pts >= 5) confetti(50);
      }else{
        message = "哎呀，钓到一只旧靴子👢！";
        sillySound();
      }
      paint();
    }
    function draw(ts){
      var sky = ctx2.createLinearGradient(0, 0, 0, WATER);
      sky.addColorStop(0, "#7ed6ff");
      sky.addColorStop(1, "#d9f6ff");
      ctx2.fillStyle = sky;
      ctx2.fillRect(0, 0, W, WATER);
      ctx2.fillStyle = "#ffc93c";
      ctx2.beginPath();
      ctx2.arc(64, 56, 30, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.fillStyle = "rgba(255,255,255,.92)";
      [[180, 48], [520, 38], [640, 74]].forEach(function(c){
        ctx2.beginPath();
        ctx2.ellipse(c[0], c[1], 44, 17, 0, 0, Math.PI * 2);
        ctx2.ellipse(c[0] + 30, c[1] + 5, 32, 14, 0, 0, Math.PI * 2);
        ctx2.fill();
      });
      var sea = ctx2.createLinearGradient(0, WATER, 0, H);
      sea.addColorStop(0, "#4dabf7");
      sea.addColorStop(1, "#1971c2");
      ctx2.fillStyle = sea;
      ctx2.fillRect(0, WATER, W, H - WATER);
      ctx2.strokeStyle = "rgba(255,255,255,.65)";
      ctx2.lineWidth = 3;
      ctx2.beginPath();
      for(var x = 0; x <= W; x += 8){
        var y = WATER + 4 + Math.sin(x / 34 + ts / 380) * 3;
        if(x === 0) ctx2.moveTo(x, y); else ctx2.lineTo(x, y);
      }
      ctx2.stroke();
      ctx2.font = "34px serif";
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      [70, 250, 470, 655].forEach(function(x){
        ctx2.fillText("🌿", x, H - 22);
      });
      fishes.forEach(function(f){
        var fy = f.y + Math.sin(ts / 420 + f.phase) * 4;
        ctx2.save();
        ctx2.translate(f.x, fy);
        if(f.vx > 0 && f !== caught) ctx2.scale(-1, 1);
        ctx2.font = f.size + "px serif";
        ctx2.fillText(f.ico, 0, 0);
        ctx2.restore();
      });
      ctx2.strokeStyle = "#25304d";
      ctx2.lineWidth = 3;
      ctx2.beginPath();
      ctx2.moveTo(hookX(), WATER - 34);
      ctx2.lineTo(hookX(), hook.y);
      ctx2.stroke();
      ctx2.font = "30px serif";
      ctx2.fillText("🪝", hookX(), hook.y + 8);
      ctx2.font = "56px serif";
      ctx2.fillText("⛵", boatX, WATER - 26);
      ctx2.font = "34px serif";
      ctx2.fillText("🦉", boatX - 34, WATER - 40);
      if(!playing){
        ctx2.fillStyle = "rgba(37,48,77,.45)";
        ctx2.fillRect(0, 0, W, H);
        ctx2.fillStyle = "#ffffff";
        ctx2.font = "900 40px sans-serif";
        ctx2.fillText("钓鱼结束啦！", W / 2, H / 2);
      }
    }
    function frame(ts){
      var dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0.016;
      lastTs = ts;
      if(playing) update(dt, ts);
      draw(ts);
      rafId = requestAnimationFrame(frame);
    }
    function finish(){
      playing = false;
      if(tickTimer){ clearInterval(tickTimer); tickTimer = null; }
      paint();
      confetti(80);
      speakZh("时间到！你钓到了" + caughtCount + "条鱼，真厉害！", 0.95);
    }
    function moveBoat(dx){
      boatX = Math.max(70, Math.min(W - 70, boatX + dx));
    }
    $("fishLeft").addEventListener("click", function(){ moveBoat(-52); });
    $("fishRight").addEventListener("click", function(){ moveBoat(52); });
    $("fishCast").addEventListener("click", function(){
      if(!playing) return;
      if(hook.state === "idle"){
        hook.state = "drop";
        message = "";
        ding();
        paint();
      }else if(hook.state === "drop"){
        hook.state = "rise";
        ding();
      }
      paintCast();
    });
    $("fishAgain").addEventListener("click", function(){
      ding(); setup();
    });
    function onDrag(ev){
      if(ev.type === "pointerdown" || ev.buttons){
        var r = canvas.getBoundingClientRect();
        boatX = Math.max(70, Math.min(W - 70,
          (ev.clientX - r.left) * W / r.width));
      }
    }
    canvas.addEventListener("pointerdown", onDrag);
    canvas.addEventListener("pointermove", onDrag);
    function onKey(ev){
      if(ev.key === "ArrowLeft"){ ev.preventDefault(); moveBoat(-52); }
      else if(ev.key === "ArrowRight"){
        ev.preventDefault(); moveBoat(52);
      }else if(ev.key === " "){
        ev.preventDefault();
        $("fishCast").click();
      }
    }
    document.addEventListener("keydown", onKey);
    setup();
    return function(){
      playing = false;
      if(tickTimer) clearInterval(tickTimer);
      if(rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("keydown", onKey);
    };
  };

  }
})(window.SunnyScope);
