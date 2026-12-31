/* Kids English AI Tutor — 游戏 Games column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){
  /* 30 games in five tidy groups of six; the games page
     renders one group head + equal-height card grid per group */
  var RELAX_GAMES = [
    {id:"memory", cat:"brain", ico:"🃏", title:"记忆翻牌", sub:"翻开两张一样的牌"},
    {id:"puzzle", cat:"brain", ico:"🧩", title:"拼图", sub:"把一整张图片拼完整"},
    {id:"g2048", cat:"brain", ico:"🔢", title:"数字大合并", sub:"相同数字碰一碰变大"},
    {id:"maze", cat:"brain", ico:"🗺️", title:"走迷宫", sub:"带Sunny找到小星星"},
    {id:"spot", cat:"brain", ico:"🔍", title:"找不同", sub:"左右两图找3处不同"},
    {id:"pattern", cat:"brain", ico:"🔁", title:"找规律", sub:"看一看，下一个是什么"},
    {id:"whack", cat:"fast", ico:"🦉", title:"打地鼠", sub:"Sunny冒头，快点它"},
    {id:"bubble", cat:"fast", ico:"🫧", title:"戳泡泡", sub:"泡泡飘上来，快戳破"},
    {id:"catch", cat:"fast", ico:"🧺", title:"接星星", sub:"拖动篮子接星星月亮"},
    {id:"rhythm", cat:"fast", ico:"🎵", title:"跟着节拍点", sub:"音符到圈圈里就点"},
    {id:"snake", cat:"fast", ico:"🐍", title:"贪吃蛇", sub:"吃苹果，越长越长"},
    {id:"blocks", cat:"fast", ico:"🧱", title:"方块掉落", sub:"摆好方块，消掉一整行"},
    {id:"listenpick", cat:"learn", ico:"👂", title:"听音选图", sub:"听英语，点对图画"},
    {id:"count", cat:"learn", ico:"🔢", title:"数一数大挑战", sub:"数清有几个，点对数字"},
    {id:"letter", cat:"learn", ico:"🔤", title:"字母找一找", sub:"听字母，点对它"},
    {id:"shape", cat:"learn", ico:"🔷", title:"形状配对", sub:"听形状，点对它"},
    {id:"mathrace", cat:"learn", ico:"🚀", title:"口算小火箭", sub:"答对题目，飞向月亮"},
    {id:"clock", cat:"learn", ico:"🕐", title:"时钟小达人", sub:"看表针，点对时间"},
    {id:"draw", cat:"make", ico:"🎨", title:"画画板", sub:"涂涂画画，保存作品"},
    {id:"color", cat:"make", ico:"🖍️", title:"数字涂色", sub:"按数字涂上颜色"},
    {id:"fish", cat:"make", ico:"🎣", title:"钓鱼", sub:"放下鱼钩，钓大鱼"},
    {id:"hide", cat:"make", ico:"🌿", title:"Sunny躲猫猫", sub:"猜猜Sunny躲在哪里"},
    {id:"piano", cat:"make", ico:"🎹", title:"小钢琴", sub:"点琴键，弹小曲子"},
    {id:"sticker", cat:"make", ico:"🌈", title:"贴纸乐园", sub:"选贴纸，贴满画面"},
    {id:"gomoku", cat:"board", ico:"⚫", title:"五子棋", sub:"人机/双人，先连五子"},
    {id:"reversi", cat:"board", ico:"🔘", title:"黑白棋", sub:"人机/双人，翻转棋子"},
    {id:"xiangqi", cat:"board", ico:"🐘", title:"中国象棋", sub:"人机/双人，红黑对弈"},
    {id:"go", cat:"board", ico:"⭕", title:"围棋", sub:"人机/双人，围住地盘"},
    {id:"tictactoe", cat:"board", ico:"❌", title:"井字棋", sub:"人机/双人，三子连线"},
    {id:"flight", cat:"board", ico:"✈️", title:"飞行棋", sub:"人机/双人，掷骰子飞行"}
  ];

  /* ---------- 游戏记录保存 (sean, 2026-12-31) ----------
     默认保留每个游戏的记录：玩的过程中自动保存（状态变化
     后约 0.3 秒、每 2 秒兜底检查、切后台/关页面/放松时间
     到期锁定/每日时长到上限之前都会先保存），异常退出
     （刷新、崩溃、没电）后重新打开同一个游戏就恢复上次
     局面接着玩。每个游戏在 box.__sunnySave 里给出自己的
     状态，init 函数第二个参数收到上次保存的状态（没有则
     null）。记录按账号分开存在本机 localStorage（和星星
     缓存、完成标记同一套本机存储），互不串号。游戏页有
     「保存记录」「重置记录」按钮：保存是手动立即存，
     重置是清掉这局记录重新开始（点两次确认，防误触）。
     没动过的全新一局不写记录，避免游戏列表里到处是
     「有上次记录」。 */
  var GAME_SAVE_PREFIX = "sunny-game-save-v1:";
  var activeGameSave = null;
  function gameSaveKey(id){
    var user = (typeof auth !== "undefined" && auth && auth.username)
      ? String(auth.username).toLowerCase() : "guest";
    return GAME_SAVE_PREFIX + user + ":" + id;
  }
  function readGameSave(id){
    try{
      var raw = window.localStorage.getItem(gameSaveKey(id));
      if(!raw) return null;
      var rec = JSON.parse(raw);
      if(rec && rec.v === 1 && rec.state
          && typeof rec.state === "object") return rec;
    }catch(e){}
    return null;
  }
  function writeGameSave(id, state){
    try{
      window.localStorage.setItem(gameSaveKey(id), JSON.stringify(
        {v:1, savedAt:Date.now(), state:state}));
      return true;
    }catch(e){ return false; }
  }
  function clearGameSave(id){
    try{ window.localStorage.removeItem(gameSaveKey(id)); }
    catch(e){}
  }
  function gameSaveTimeText(ts){
    var d = new Date(ts || Date.now());
    function p2(n){ return (n < 10 ? "0" : "") + n; }
    return p2(d.getHours()) + ":" + p2(d.getMinutes())
      + ":" + p2(d.getSeconds());
  }
  function paintGameSaveStatus(text){
    var el = document.getElementById("gameSaveStatus");
    if(el) el.textContent = text;
  }
  function startGameSaveSession(id, box, hadSave, savedJson){
    /* 恢复的记录先记为已保存状态：没动过就不重写，
       「已恢复上次记录」提示也不会被自动保存文案冲掉 */
    var lastJson = savedJson || null;
    var initialJson = savedJson || null;
    var timer = null, observer = null, debounce = null;
    var disposed = false;
    function snapshot(){
      try{
        if(box.__sunnySave) return box.__sunnySave();
      }catch(e){}
      return null;
    }
    function save(force, manual){
      if(disposed) return false;
      var st = snapshot();
      if(!st || typeof st !== "object") return false;
      var json;
      try{ json = JSON.stringify(st); }catch(e){ return false; }
      if(initialJson === null) initialJson = json;
      if(!force && json === lastJson) return false;
      if(!force && !hadSave && json === initialJson) return false;
      if(writeGameSave(id, st)){
        lastJson = json;
        hadSave = true;
        paintGameSaveStatus(manual
          ? "✅ 已保存记录 " + gameSaveTimeText(Date.now())
            + "，下次打开接着玩"
          : "💾 已自动保存 " + gameSaveTimeText(Date.now()));
        return true;
      }
      paintGameSaveStatus("⚠️ 保存失败（本机存储空间不足），"
        + "请清理后再点「保存记录」");
      return false;
    }
    function schedule(){
      if(disposed) return;
      if(debounce) clearTimeout(debounce);
      debounce = setTimeout(function(){
        debounce = null; save(false);
      }, 300);
    }
    if(window.MutationObserver){
      observer = new MutationObserver(schedule);
      observer.observe(box, {childList:true, subtree:true,
        attributes:true, characterData:true});
    }
    box.addEventListener("click", schedule);
    box.addEventListener("pointerup", schedule);
    box.addEventListener("keyup", schedule);
    timer = setInterval(function(){ save(false); }, 2000);
    var session = {
      save: save,
      dispose: function(saveFirst){
        if(disposed) return;
        if(saveFirst) save(false);
        disposed = true;
        if(timer) clearInterval(timer);
        if(debounce) clearTimeout(debounce);
        if(observer) observer.disconnect();
        box.removeEventListener("click", schedule);
        box.removeEventListener("pointerup", schedule);
        box.removeEventListener("keyup", schedule);
        if(activeGameSave === session) activeGameSave = null;
      }
    };
    activeGameSave = session;
    return session;
  }
  /* 异常退出兜底：切后台、关页面、刷新前先保存当前记录
     （只保存不销毁会话，从后台回来还能继续自动保存） */
  if(!window.__sunnyGameSaveHooked){
    window.__sunnyGameSaveHooked = true;
    var flushGameSave = function(){
      if(activeGameSave) activeGameSave.save(false);
    };
    window.addEventListener("pagehide", flushGameSave);
    window.addEventListener("beforeunload", flushGameSave);
    document.addEventListener("visibilitychange", function(){
      if(document.hidden) flushGameSave();
    });
  }
  /* 核心层 relaxCleanup 在拆游戏之前调用：先保存再清理，
     所以放松时间到期、每日时长到上限、回游戏列表、
     切换账号都不会把这局记录弄丢 */
  window.SunnyGameSaveFlush = function(){
    if(activeGameSave) activeGameSave.dispose(true);
  };
  window.SunnyGameSave = {
    exists: function(id){ return !!readGameSave(id); },
    read: readGameSave,
    clear: clearGameSave
  };

  openRelaxGame = function openRelaxGame(id, opts){
    if(relaxRemainingSec() <= 0){ lockRelax(); return; }
    var game = null;
    RELAX_GAMES.forEach(function(g){ if(g.id === id) game = g; });
    if(!game) return;
    var saved = (opts && opts.fresh) ? null : readGameSave(id);
    clearFlow(); cancelSpeech(); relaxCleanup();
    setPhase("home");
    setScene("home");
    paintSubjectChrome();
    setBubble(game.title + " " + game.ico,
      game.sub + "！" + (saved ? "已恢复上次记录，接着玩！" : ""));
    speakZh(game.title + "！" + game.sub + "！"
      + (saved ? "已恢复上次的记录，接着玩！" : ""), 0.95);
    main.innerHTML =
      '<section class="panel relax-game" aria-label="' + game.title + '">'
      + '<div class="q-head"><span class="stage-tag">' + game.ico + " "
      + game.title + "</span>"
      + '<span class="stage-tag relax-clock-tag">剩余 '
      + '<span class="relax-clock">⏰ ' + fmtClock(relaxRemainingSec())
      + "</span></span>"
      + '<button type="button" class="btn" id="relaxBackBtn">'
      + "⬅ 回游戏</button></div>"
      + '<div class="game-save-row">'
      + '<button type="button" class="btn green" id="gameSaveBtn">'
      + "💾 保存记录</button>"
      + '<button type="button" class="btn" id="gameResetBtn">'
      + "🗑️ 重置记录</button>"
      + '<span id="gameSaveStatus" role="status">'
      + (saved
          ? "▶ 已恢复上次记录（保存于 "
            + gameSaveTimeText(saved.savedAt) + "），接着玩吧！"
          : "💾 记录会自动保存，异常退出或时间到也不会丢")
      + "</span></div>"
      + '<div id="relaxGameBox"></div></section>';
    $("relaxBackBtn").addEventListener("click", function(){
      ding(); renderRelaxHome();
    });
    var box = $("relaxGameBox");
    function attempt(rec){
      var st = rec ? rec.state : null;
      box.__sunnySave = null;
      if(id === "memory") relaxGameCleanup = initMemoryGame(box, st);
      else if(id === "whack") relaxGameCleanup = initWhackGame(box, st);
      else if(id === "draw") relaxGameCleanup = initDrawGame(box, st);
      else if(id === "snake") relaxGameCleanup = initSnakeGame(box, st);
      else if(id === "g2048") relaxGameCleanup = init2048Game(box, st);
      else if(id === "blocks") relaxGameCleanup = initBlocksGame(box, st);
      else if(id === "bubble") relaxGameCleanup = initBubbleGame(box, st);
      else if(id === "puzzle") relaxGameCleanup = initPuzzleGame(box, st);
      else if(id === "color") relaxGameCleanup = initColorGame(box, st);
      else if(id === "rhythm") relaxGameCleanup = initRhythmGame(box, st);
      else if(id === "maze") relaxGameCleanup = initMazeGame(box, st);
      else if(id === "fish") relaxGameCleanup = initFishGame(box, st);
      else if(id === "spot") relaxGameCleanup = initSpotGame(box, st);
      else if(id === "hide") relaxGameCleanup = initHideGame(box, st);
      else if(id === "catch") relaxGameCleanup = initCatchGame(box, st);
      else if(id === "count") relaxGameCleanup = initCountGame(box, st);
      else if(id === "listenpick")
        relaxGameCleanup = initListenPickGame(box, st);
      else if(id === "pattern") relaxGameCleanup = initPatternGame(box, st);
      else if(id === "letter") relaxGameCleanup = initLetterGame(box, st);
      else if(id === "shape") relaxGameCleanup = initShapeGame(box, st);
      else if(id === "mathrace")
        relaxGameCleanup = initMathRaceGame(box, st);
      else if(id === "clock") relaxGameCleanup = initClockGame(box, st);
      else if(id === "piano") relaxGameCleanup = initPianoGame(box, st);
      else if(id === "sticker") relaxGameCleanup = initStickerGame(box, st);
      else if(id === "gomoku") relaxGameCleanup = initGomokuGame(box, st);
      else if(id === "reversi") relaxGameCleanup = initReversiGame(box, st);
      else if(id === "xiangqi") relaxGameCleanup = initXiangqiGame(box, st);
      else if(id === "go") relaxGameCleanup = initGoGame(box, st);
      else if(id === "tictactoe")
        relaxGameCleanup = initTicTacToeGame(box, st);
      else if(id === "flight") relaxGameCleanup = initFlightGame(box, st);
    }
    try{
      attempt(saved);
    }catch(e){
      /* 记录损坏/不兼容时不许卡住：清掉记录开新局 */
      if(!saved) throw e;
      clearGameSave(id);
      saved = null;
      try{ relaxCleanup(); }catch(e2){}
      box = $("relaxGameBox");
      attempt(null);
      paintGameSaveStatus("💾 上次记录已损坏，已重新开始，"
        + "新记录会自动保存");
    }
    var session = startGameSaveSession(id, box, !!saved,
      saved ? JSON.stringify(saved.state) : null);
    session.save(false); /* 记下初始局面，没动过不写记录 */
    if(saved) paintGameSaveStatus("▶ 已恢复上次记录（保存于 "
      + gameSaveTimeText(saved.savedAt) + "），接着玩吧！");
    $("gameSaveBtn").addEventListener("click", function(){
      ding();
      session.save(true, true);
    });
    var resetArmed = false, resetTimer = null;
    $("gameResetBtn").addEventListener("click", function(){
      var btn = this;
      if(!resetArmed){
        resetArmed = true;
        btn.textContent = "⚠️ 再点一次，清空这局记录";
        paintGameSaveStatus("重置会清掉这局记录重新开始，"
          + "再点一次「重置记录」确认");
        if(resetTimer) clearTimeout(resetTimer);
        resetTimer = setTimeout(function(){
          resetArmed = false;
          btn.textContent = "🗑️ 重置记录";
        }, 4000);
        return;
      }
      if(resetTimer) clearTimeout(resetTimer);
      ding();
      session.dispose(false); /* 重置不保存旧局面 */
      clearGameSave(id);
      openRelaxGame(id, {fresh:true});
    });
    startRelaxTimer();
  };

  /* 数一数大挑战： count the pictures (tap each one to mark it),
     then tap the right number; rounds grow from 10 to 20 */
  initCountGame = function initCountGame(box, saved){
    var round = 0, score = 0, answer = 0, marked = {}, done = false;
    var thing = "", choices = [], pending = saved || null;
    var THINGS = ["🍎","⭐","🐥","🎈","🍓","🦋","🐠","🌸","🍬","🚗"];
    function setup(){
      if(pending && pending.answer > 0 && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        answer = pending.answer;
        thing = pending.thing || THINGS[0];
        choices = pending.choices || [answer];
        marked = pending.marked || {};
        done = false;
        pending = null;
      }else{
        if(pending){ /* 上次已答对：接着下一题，分数保留 */
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; marked = {}; done = false;
        var maxN = round <= 3 ? 10 : round <= 6 ? 15 : 20;
        answer = ri(3, maxN);
        thing = pickOne(THINGS);
        choices = [answer];
        while(choices.length < 4){
          var c = answer + pickOne([-3,-2,-1,1,2,3]);
          if(c >= 1 && choices.indexOf(c) < 0) choices.push(c);
        }
        /* exactly one correct number, validated like every
           other choice question */
        choices = validateChoices(answer, choices)
          .map(function(c){ return parseInt(c, 10); });
        choices = shuffle(choices);
      }
      var cells = [];
      for(var i = 0; i < answer; i++) cells.push(thing);
      box.innerHTML =
        '<p class="game-status" id="countStatus"></p>'
        + '<div class="count-grid">'
        + cells.map(function(e, i){
            return '<button type="button" class="count-cell"'
              + ' data-i="' + i + '" aria-label="第' + (i + 1)
              + '个">' + e + "</button>";
          }).join("")
        + '</div><div class="teach-quiz-row" style="margin-top:14px">'
        + choices.map(function(c){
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
      Array.prototype.forEach.call(
        box.querySelectorAll(".count-cell"), function(btn){
          if(marked[btn.getAttribute("data-i")])
            btn.classList.add("marked");
        });
      paint();
    }
    box.__sunnySave = function(){
      return {round:round, score:score, answer:answer,
        thing:thing, choices:choices, marked:marked, done:done};
    };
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
  initListenPickGame = function initListenPickGame(box, saved){
    var round = 0, score = 0, target = null, done = false;
    var pool = [], pending = saved || null;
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
      if(pending && pending.pool && pending.pool.length
          && pending.target && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        pool = pending.pool;
        target = pending.target;
        done = false;
        pending = null;
      }else{
        if(pending){
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; done = false;
        pool = shuffle(WORDS.slice()).slice(0, 4);
        target = pickOne(pool);
      }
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
    box.__sunnySave = function(){
      return {round:round, score:score, pool:pool,
        target:target, done:done};
    };
    setup();
    say();
    return function(){};
  };

  /* 找不同： two emoji scenes, tap the 3 cells that differ */
  initSpotGame = function initSpotGame(box, saved){
    var round = 0, found = {}, wrong = 0, diffs = [];
    var left = [], right = [], pending = saved || null;
    var THEMES = [
      ["🍎","🍐","🍊","🍋","🍉","🍇","🍓","🍒","🍑","🥭","🍍","🥝","🍅","🥕","🌽","🍄"],
      ["🐶","🐱","🐰","🦊","🐼","🐨","🐯","🦁","🐸","🐵","🐷","🐮","🐔","🦆","🐢","🐠"],
      ["🌸","🌼","🌻","🌷","🌹","🌺","🍀","🌿","🍁","🌲","🌳","🌴","🌵","🍄","🌰","🍂"],
      ["🚗","🚌","🚲","✈️","🚂","⛵","🚀","🎈","🪁","⚽","🏀","🎾","🎸","🎺","🥁","🎨"]];
    function setup(){
      if(pending && pending.left && pending.left.length === 16
          && pending.right && pending.right.length === 16){
        round = pending.round || 1;
        left = pending.left; right = pending.right;
        diffs = pending.diffs || [];
        found = pending.found || {};
        wrong = pending.wrong || 0;
        pending = null;
      }else{
        pending = null;
        round++;
        found = {}; wrong = 0;
        var pool = shuffle(pickOne(THEMES).slice());
        left = pool.slice(0, 16);
        right = left.slice();
        diffs = shuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15])
          .slice(0, 3);
        diffs.forEach(function(i){
          var alt = pickOne(pool.slice(16).concat(
            ["⭐","🌙","❤️","🔔","🎁","🍬"]));
          if(alt === right[i]) alt = "⭐";
          right[i] = alt;
        });
      }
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
      Object.keys(found).forEach(function(i){
        Array.prototype.forEach.call(
          box.querySelectorAll('.spot-cell[data-i="' + i + '"]'),
          function(c){ c.classList.add("found"); });
      });
      paint();
    }
    box.__sunnySave = function(){
      return {round:round, left:left, right:right,
        diffs:diffs, found:found, wrong:wrong};
    };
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
  initHideGame = function initHideGame(box, saved){
    var round = 0, hidden = 0, tries = 0, lastDist = null, done = false;
    var guessed = [], pending = saved || null;
    function setup(){
      if(pending && typeof pending.hidden === "number"
          && !pending.done){
        round = pending.round || 1;
        hidden = pending.hidden;
        tries = pending.tries || 0;
        lastDist = (pending.lastDist === undefined
          ? null : pending.lastDist);
        guessed = pending.guessed || [];
        done = false;
        pending = null;
      }else{
        if(pending){ round = pending.round || 0; pending = null; }
        round++; tries = 0; lastDist = null; done = false;
        guessed = [];
        hidden = ri(0, 11);
      }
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
      guessed.forEach(function(i){
        var btn = box.querySelector(
          '.hide-bush[data-i="' + i + '"]');
        if(btn){ btn.disabled = true; btn.textContent = "🍃"; }
      });
      paint(tries
        ? "🦉 接着猜！Sunny还躲在草丛里（已猜 " + tries + " 次）"
        : "🦉 Sunny躲进草丛啦！点一点，猜猜它在哪儿？");
    }
    box.__sunnySave = function(){
      return {round:round, hidden:hidden, tries:tries,
        lastDist:lastDist, guessed:guessed, done:done};
    };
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
      guessed.push(i);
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
  initCatchGame = function initCatchGame(box, saved){
    var score = 0, timeLeft = 45, playing = true;
    var basketX = 50, items = [], timer = null, tick = 0;
    var pending = saved || null;
    function setup(){
      if(pending && typeof pending.score === "number"){
        score = pending.score;
        timeLeft = Math.max(0, pending.timeLeft || 0);
        basketX = pending.basketX || 50;
        playing = !!pending.playing && timeLeft > 0;
        pending = null;
      }else{
        pending = null;
        score = 0; timeLeft = 45; playing = true;
        basketX = 50;
      }
      items = []; tick = 0;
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
      if(playing) timer = setInterval(step, 50);
    }
    box.__sunnySave = function(){
      return {score:score, timeLeft:timeLeft,
        basketX:Math.round(basketX), playing:playing};
    };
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


  initMemoryGame = function initMemoryGame(box, saved){
    var emojis = ["🍎", "🐶", "🌻", "🚗", "🐱", "🍓"];
    var cards, open, matched, moves, lock;
    var matchedSet = {}, pending = saved || null;
    function setup(){
      if(pending && pending.cards
          && pending.cards.length === emojis.length * 2){
        cards = pending.cards;
        matchedSet = pending.matchedSet || {};
        matched = Object.keys(matchedSet).length / 2;
        moves = pending.moves || 0;
        open = [];
        lock = false;
        var openIdx = pending.openIdx || [];
        pending = null;
        renderBoard();
        openIdx.forEach(function(i){
          if(matchedSet[i]) return;
          var btn = box.querySelector(
            '.memory-card[data-i="' + i + '"]');
          if(btn && open.length < 1){
            btn.classList.add("flipped");
            btn.querySelector(".mem-face").textContent = cards[i];
            open.push({i:i, btn:btn});
          }
        });
        paintStatus();
        return;
      }
      pending = null;
      cards = shuffle(emojis.concat(emojis));
      matchedSet = {};
      open = []; matched = 0; moves = 0; lock = false;
      renderBoard();
    }
    function paintStatus(){
      var el = $("memStatus");
      if(!el) return;
      el.textContent = matched >= emojis.length
        ? "🎉 全部找到啦！一共翻了 " + moves + " 次！"
        : matched > 0
          ? "找到 " + matched + " 对！还剩 "
            + (emojis.length - matched) + " 对（翻了 "
            + moves + " 次）"
          : "翻开两张一样的牌！";
    }
    function renderBoard(){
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
      Object.keys(matchedSet).forEach(function(i){
        var btn = box.querySelector(
          '.memory-card[data-i="' + i + '"]');
        if(btn){
          btn.classList.add("flipped", "matched");
          btn.querySelector(".mem-face").textContent = cards[i];
        }
      });
    }
    box.__sunnySave = function(){
      return {cards:cards, matchedSet:matchedSet, moves:moves,
        openIdx:open.map(function(o){ return o.i; })};
    };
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
        matchedSet[a.i] = true;
        matchedSet[b.i] = true;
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

  initWhackGame = function initWhackGame(box, saved){
    var score, timeLeft, moleAt, spawnTimer, tickTimer, playing;
    var pending = saved || null;
    function setup(){
      if(pending && typeof pending.score === "number"){
        score = pending.score;
        timeLeft = Math.max(0, pending.timeLeft || 0);
        playing = !!pending.playing && timeLeft > 0;
        pending = null;
      }else{
        pending = null;
        score = 0; timeLeft = 45; playing = true;
      }
      moleAt = -1;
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
      paint();
      if(playing){
        spawn();
        tickTimer = setInterval(function(){
          if(!playing) return;
          timeLeft--;
          paint();
          if(timeLeft <= 0) finish();
        }, 1000);
      }
    }
    box.__sunnySave = function(){
      return {score:score, timeLeft:timeLeft, playing:playing};
    };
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

  initDrawGame = function initDrawGame(box, saved){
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
    var cachedImg = null, imgDirty = true;
    if(saved && saved.img){
      cachedImg = saved.img;
      imgDirty = false;
      var restoreImg = new Image();
      restoreImg.onload = function(){
        ctx2.drawImage(restoreImg, 0, 0,
          canvas.width, canvas.height);
      };
      restoreImg.src = saved.img;
    }
    if(saved && saved.color && colors.indexOf(saved.color) > -1){
      color = saved.color;
      Array.prototype.forEach.call(
        box.querySelectorAll(".draw-color"), function(b){
          b.classList.toggle("on",
            b.getAttribute("data-color") === color);
        });
    }
    if(saved && typeof saved.sizeIdx === "number"
        && sizes[saved.sizeIdx]){
      sizeIdx = saved.sizeIdx;
      $("drawSize").textContent = "笔粗：" + sizeNames[sizeIdx];
    }
    box.__sunnySave = function(){
      if(imgDirty){
        try{ cachedImg = canvas.toDataURL("image/png"); }
        catch(e){ cachedImg = null; }
        imgDirty = false;
      }
      return {img:cachedImg, color:color, sizeIdx:sizeIdx};
    };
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
    function up(){
      if(drawing) imgDirty = true;
      drawing = false;
    }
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
      imgDirty = true;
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

  initSnakeGame = function initSnakeGame(box, saved){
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
    var pending = saved || null;
    function setup(){
      if(pending && pending.snake && pending.snake.length
          && pending.food){
        snake = pending.snake;
        dir = pending.dir || {x:1, y:0};
        nextDir = pending.nextDir || dir;
        food = pending.food;
        score = pending.score || 0;
        alive = !!pending.alive;
        pending = null;
      }else{
        pending = null;
        snake = [{x:8, y:9}, {x:7, y:9}, {x:6, y:9}];
        dir = {x:1, y:0}; nextDir = dir;
        score = 0; alive = true;
        placeFood();
      }
      draw(); paint();
      if(timer) clearInterval(timer);
      timer = setInterval(step, 170);
    }
    box.__sunnySave = function(){
      return {snake:snake, dir:dir, nextDir:nextDir,
        food:food, score:score, alive:alive};
    };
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
  init2048Game = function init2048Game(box, saved){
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
    var pending = saved || null;
    function setup(){
      if(pending && pending.grid && pending.grid.length === 16){
        grid = pending.grid;
        score = pending.score || 0;
        over = !!pending.over;
        celebrated = pending.celebrated || {};
        lastSpawn = (typeof pending.lastSpawn === "number"
          ? pending.lastSpawn : -1);
        pending = null;
      }else{
        pending = null;
        grid = [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0];
        score = 0; over = false; celebrated = {};
        spawn(); spawn();
      }
      render();
    }
    box.__sunnySave = function(){
      return {grid:grid, score:score, over:over,
        celebrated:celebrated, lastSpawn:lastSpawn};
    };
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

  initBlocksGame = function initBlocksGame(box, saved){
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
    var pending = saved || null;
    function setup(){
      if(timer){ clearTimeout(timer); timer = null; }
      if(pending && pending.board
          && pending.board.length === ROWS && pending.piece
          && pending.nextPiece){
        board = pending.board;
        piece = pending.piece;
        nextPiece = pending.nextPiece;
        score = pending.score || 0;
        lines = pending.lines || 0;
        over = !!pending.over;
        pending = null;
      }else{
        pending = null;
        board = [];
        for(var y = 0; y < ROWS; y++)
          board.push(new Array(COLS).fill(null));
        score = 0; lines = 0; over = false;
        nextPiece = randomPiece();
        spawnPiece();
      }
      draw();
      if(!over) timer = setTimeout(tick, speed());
    }
    box.__sunnySave = function(){
      return {board:board, piece:piece, nextPiece:nextPiece,
        score:score, lines:lines, over:over};
    };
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


  initBubbleGame = function initBubbleGame(box, saved){
    var TREATS = ["🐠", "⭐", "❤️", "🌸", "🦋", "🐚"];
    var score, popped, timeLeft, playing, spawnTimer, tickTimer;
    var pending = saved || null;
    function setup(){
      if(pending && typeof pending.score === "number"){
        score = pending.score;
        popped = pending.popped || 0;
        timeLeft = Math.max(0, pending.timeLeft || 0);
        playing = !!pending.playing && timeLeft > 0;
        pending = null;
      }else{
        pending = null;
        score = 0; popped = 0; timeLeft = 45; playing = true;
      }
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
      if(playing){
        spawn();
        spawnTimer = setInterval(spawn, 620);
        tickTimer = setInterval(function(){
          if(!playing) return;
          timeLeft--;
          paint();
          if(timeLeft <= 0) finish();
        }, 1000);
      }
    }
    box.__sunnySave = function(){
      return {score:score, popped:popped,
        timeLeft:timeLeft, playing:playing};
    };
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
  initPuzzleGame = function initPuzzleGame(box, saved){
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
    var pending = saved || null;
    function setup(){
      if(pending && pending.order
          && (pending.n === 3 || pending.n === 4)
          && pending.order.length === pending.n * pending.n){
        sceneIdx = Math.min(SCENES.length - 1,
          Math.max(0, pending.sceneIdx || 0));
        n = pending.n;
        order = pending.order;
        moves = pending.moves || 0;
        solved = !!pending.solved;
        selected = -1;
        pending = null;
      }else{
        pending = null;
        order = shuffled();
        selected = -1; moves = 0; solved = false;
      }
      var scene = SCENES[sceneIdx];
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
    box.__sunnySave = function(){
      return {sceneIdx:sceneIdx, n:n, order:order,
        moves:moves, solved:solved};
    };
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


  initColorGame = function initColorGame(box, saved){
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
    var pending = saved || null;
    if(pending){
      picIdx = Math.min(PICTURES.length - 1,
        Math.max(0, pending.picIdx || 0));
      if(pending.selected) selected = pending.selected;
    }
    function colorOf(n){
      var found = PALETTE[0];
      PALETTE.forEach(function(p){ if(p.n === n) found = p; });
      return found;
    }
    function setup(){
      var pic = PICTURES[picIdx];
      if(pending && pending.filled){
        filled = pending.filled;
        done = !!pending.done;
        pending = null;
      }else{
        pending = null;
        filled = {}; done = false;
      }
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
      Object.keys(filled).forEach(function(i){
        var region = pic.regions[i];
        if(!region) return;
        var el = svg.querySelector(
          '.color-region[data-i="' + i + '"]');
        if(el) el.setAttribute("fill", colorOf(region.n).c);
        var label = svg.querySelector(
          '.color-num[data-i="' + i + '"]');
        if(label) label.setAttribute("display", "none");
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
    box.__sunnySave = function(){
      return {picIdx:picIdx, selected:selected,
        filled:filled, done:done};
    };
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


  initRhythmGame = function initRhythmGame(box, saved){
    var LANE_ICONS = ["🌸", "⭐", "🍀"];
    var NOTE_ICONS = ["🎵", "🎶", "🎼"];
    var PITCHES = [523, 659, 784];
    var score, combo, bestCombo, hits, timeLeft, playing;
    var notes, spawnTimer, tickTimer, rafId, lastTs, lastLane, feedbackTimer;
    var pending = saved || null;
    function setup(){
      if(pending && typeof pending.score === "number"){
        score = pending.score;
        combo = pending.combo || 0;
        bestCombo = pending.bestCombo || 0;
        hits = pending.hits || 0;
        timeLeft = Math.max(0, pending.timeLeft || 0);
        playing = !!pending.playing && timeLeft > 0;
        pending = null;
      }else{
        pending = null;
        score = 0; combo = 0; bestCombo = 0; hits = 0;
        timeLeft = 45; playing = true;
      }
      notes = []; lastLane = -1;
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
      if(playing){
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
    }
    box.__sunnySave = function(){
      return {score:score, combo:combo, bestCombo:bestCombo,
        hits:hits, timeLeft:timeLeft, playing:playing};
    };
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

  initMazeGame = function initMazeGame(box, saved){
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
    var pending = saved || null;
    function setup(){
      if(pending && pending.cells && pending.size
          && pending.cells.length === pending.size * pending.size
          && pending.pos && pending.goal){
        level = pending.level || 1;
        size = pending.size;
        cells = pending.cells.map(function(w){
          return {walls:w, seen:true};
        });
        pos = pending.pos;
        goal = pending.goal;
        steps = pending.steps || 0;
        won = !!pending.won;
        trail = pending.trail || {};
        pending = null;
      }else{
        pending = null;
        generate();
      }
      draw();
    }
    box.__sunnySave = function(){
      return {level:level, size:size,
        cells:cells.map(function(c){ return c.walls; }),
        pos:pos, goal:goal, steps:steps, won:won, trail:trail};
    };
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

  initFishGame = function initFishGame(box, saved){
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
    var pending = saved || null;
    function setup(){
      hook = {state:"idle", y:WATER + 10};
      fishes = [];
      for(var i = 0; i < 7; i++) fishes.push(newFish(false));
      caught = null;
      if(pending && typeof pending.score === "number"){
        boatX = pending.boatX || W / 2;
        score = pending.score;
        caughtCount = pending.caughtCount || 0;
        timeLeft = Math.max(0, pending.timeLeft || 0);
        playing = !!pending.playing && timeLeft > 0;
        message = pending.message || "";
        pending = null;
      }else{
        pending = null;
        boatX = W / 2;
        score = 0; caughtCount = 0;
        timeLeft = 60; playing = true; message = "";
      }
      paintCast();
      paint();
      if(tickTimer) clearInterval(tickTimer);
      if(playing) tickTimer = setInterval(function(){
        if(!playing) return;
        timeLeft--;
        paint();
        if(timeLeft <= 0) finish();
      }, 1000);
      lastTs = 0;
      if(rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(frame);
    }
    box.__sunnySave = function(){
      return {score:score, caughtCount:caughtCount,
        timeLeft:timeLeft, playing:playing,
        boatX:Math.round(boatX), message:message};
    };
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


  /* 找规律： what comes next in the pattern? (emoji patterns,
     growing counts and number steps; exactly one right answer) */
  initPatternGame = function initPatternGame(box, saved){
    var round = 0, score = 0, answer = "", done = false;
    var seq = [], choices = [], pending = saved || null;
    var PAIRS = [["🍎","🍌"],["🐶","🐱"],["⭐","🌙"],["🔴","🔵"],
      ["🌸","🌼"],["🚗","🚌"],["🍓","🍇"],["🐥","🦋"]];
    var TRIOS = [["🍎","🍌","🍇"],["🐶","🐱","🐰"],
      ["🔴","🟡","🔵"],["🌸","🌻","🌷"]];
    function build(){
      var kind = ri(0, 3), seq = [], i;
      if(kind === 0){
        var p = pickOne(PAIRS);
        for(i = 0; i < 6; i++) seq.push(p[i % 2]);
        return {seq:seq, ans:p[0],
          pool:PAIRS.reduce(function(a, x){ return a.concat(x); }, [])};
      }
      if(kind === 1){
        var q = pickOne(PAIRS), pat = [q[0], q[0], q[1]];
        for(i = 0; i < 6; i++) seq.push(pat[i % 3]);
        return {seq:seq, ans:pat[0],
          pool:PAIRS.reduce(function(a, x){ return a.concat(x); }, [])};
      }
      if(kind === 2){
        var t = pickOne(TRIOS);
        for(i = 0; i < 6; i++) seq.push(t[i % 3]);
        return {seq:seq, ans:t[0],
          pool:TRIOS.reduce(function(a, x){ return a.concat(x); }, [])};
      }
      if(Math.random() < 0.5){
        var thing = pickOne(["⭐","🍎","🎈","🐥","🍬"]);
        var start = ri(1, 3);
        for(i = 0; i < 4; i++){
          var s = "";
          for(var k = 0; k < start + i; k++) s += thing;
          seq.push(s);
        }
        var ansN = start + 4, ansS = "";
        for(i = 0; i < ansN; i++) ansS += thing;
        var pool = [];
        [ansN - 2, ansN - 1, ansN + 1, ansN + 2].forEach(function(n){
          if(n < 1) return;
          var s2 = "";
          for(var k2 = 0; k2 < n; k2++) s2 += thing;
          pool.push(s2);
        });
        return {seq:seq, ans:ansS, pool:pool};
      }
      var step = pickOne([2, 3, 5, 10]), first = ri(1, 9);
      for(i = 0; i < 4; i++) seq.push(String(first + step * i));
      var ansNum = first + step * 4;
      return {seq:seq, ans:String(ansNum),
        pool:[ansNum - step, ansNum + step, ansNum + 1, ansNum - 1]
          .filter(function(n){ return n > 0; })
          .map(function(n){ return String(n); })};
    }
    function setup(){
      if(pending && pending.seq && pending.seq.length
          && pending.answer && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        seq = pending.seq;
        answer = pending.answer;
        choices = pending.choices || [answer];
        done = false;
        pending = null;
      }else{
        if(pending){
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; done = false;
        var item = build();
        seq = item.seq;
        answer = item.ans;
        choices = [answer];
        shuffle(item.pool.slice()).forEach(function(c){
          if(choices.length < 4 && choices.indexOf(c) < 0)
            choices.push(c);
        });
        choices = shuffle(validateChoices(answer, choices));
      }
      box.innerHTML =
        '<p class="game-status" id="patternStatus"></p>'
        + '<div class="pattern-row">'
        + seq.map(function(e){
            return '<span class="pattern-cell">' + e + "</span>";
          }).join("")
        + '<span class="pattern-cell q" id="patternQ">?</span></div>'
        + '<div class="teach-quiz-row" style="margin-top:16px">'
        + choices.map(function(c){
            return '<button type="button" class="teach-quiz-btn"'
              + ' data-pattern="' + c + '">' + c + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="patternAgain">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-pattern]"), function(btn){
          btn.addEventListener("click", function(){
            pick(btn.getAttribute("data-pattern"), btn);
          });
        });
      $("patternAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint("🔁 第 " + round + " 题：看看规律，下一个是什么？"
        + "答对 " + score + " 题");
    }
    box.__sunnySave = function(){
      return {round:round, score:score, seq:seq,
        answer:answer, choices:choices, done:done};
    };
    function paint(msg){
      var el = $("patternStatus");
      if(el) el.textContent = msg;
    }
    function pick(c, btn){
      if(done) return;
      if(c === answer){
        done = true; score++;
        btn.classList.add("correct"); ding(); confetti(60);
        var q = $("patternQ");
        if(q){ q.textContent = answer; q.classList.remove("q"); }
        paint("🎉 答对啦！下一个就是 " + answer
          + "！已经答对 " + score + " 题！");
        speakZh("答对啦！你找到规律啦！", 0.95);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        paint("💡 不是这个哦，再看看前面的顺序，想一想！");
      }
    }
    setup();
    return function(){};
  };

  /* 字母找一找： hear the letter, tap it (with a word for each) */
  initLetterGame = function initLetterGame(box, saved){
    var round = 0, score = 0, target = "", done = false;
    var pool = [], pending = saved || null;
    var WORDS = {A:["apple","🍎"],B:["bear","🐻"],C:["cat","🐱"],
      D:["dog","🐶"],E:["egg","🥚"],F:["fish","🐠"],G:["grape","🍇"],
      H:["hat","🎩"],I:["ice cream","🍦"],J:["juice","🧃"],
      K:["kite","🪁"],L:["lion","🦁"],M:["moon","🌙"],N:["nose","👃"],
      O:["orange","🍊"],P:["pig","🐷"],Q:["queen","👸"],
      R:["rabbit","🐰"],S:["sun","☀️"],T:["tiger","🐯"],
      U:["umbrella","☂️"],V:["violin","🎻"],W:["water","💧"],
      X:["box","📦"],Y:["yellow","🟡"],Z:["zebra","🦓"]};
    var LETTERS = Object.keys(WORDS);
    function setup(){
      if(pending && pending.pool && pending.pool.length
          && pending.target && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        pool = pending.pool;
        target = pending.target;
        done = false;
        pending = null;
      }else{
        if(pending){
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; done = false;
        pool = shuffle(LETTERS.slice()).slice(0, 4);
        target = pickOne(pool);
      }
      box.innerHTML =
        '<p class="game-status" id="letterStatus"></p>'
        + '<div class="count-grid listen-grid">'
        + pool.map(function(L){
            return '<button type="button" class="count-cell"'
              + ' data-letter="' + L + '" aria-label="字母">'
              + '<span class="letter-pair">' + L
              + '<small>' + L.toLowerCase() + "</small></span></button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="letterAgain">'
        + "🔊 再听一遍</button>"
        + '<button type="button" class="btn big" id="letterNext">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-letter]"), function(btn){
          btn.addEventListener("click", function(){
            pick(btn.getAttribute("data-letter"), btn);
          });
        });
      $("letterAgain").addEventListener("click", function(){
        ding(); say();
      });
      $("letterNext").addEventListener("click", function(){
        ding(); setup(); say();
      });
      paint("🔤 第 " + round + " 题：听Sunny说，点对字母！"
        + "答对 " + score + " 题");
    }
    box.__sunnySave = function(){
      return {round:round, score:score, pool:pool,
        target:target, done:done};
    };
    function say(){ speak("Find the letter " + target + "!", 0.85); }
    function paint(msg){
      var el = $("letterStatus");
      if(el) el.textContent = msg;
    }
    function pick(L, btn){
      if(done) return;
      if(L === target){
        done = true; score++;
        btn.classList.add("marked"); ding(); confetti(60);
        paint("🎉 答对啦！" + target + " " + target.toLowerCase()
          + "，" + target + " is for " + WORDS[target][0] + " "
          + WORDS[target][1] + "！答对 " + score + " 题！");
        speak("Yes! " + target + "! " + target + " is for "
          + WORDS[target][0] + "!", 0.9);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        paint("💡 不是这个字母哦，再听一遍！");
        say();
      }
    }
    setup();
    say();
    return function(){};
  };

  /* 形状配对： hear the shape name, tap the shape */
  initShapeGame = function initShapeGame(box, saved){
    var round = 0, score = 0, target = null, done = false;
    var pool = [], poolColors = [], pending = saved || null;
    var SHAPES2 = [
      {id:"circle", zh:"圆形", en:"circle"},
      {id:"square", zh:"正方形", en:"square"},
      {id:"triangle", zh:"三角形", en:"triangle"},
      {id:"rectangle", zh:"长方形", en:"rectangle"},
      {id:"star", zh:"星形", en:"star"},
      {id:"heart", zh:"心形", en:"heart"},
      {id:"diamond", zh:"菱形", en:"diamond"},
      {id:"oval", zh:"椭圆形", en:"oval"}];
    var COLORS = ["#ff6b81","#ffa502","#2ed573","#1e90ff",
      "#a55eea","#ff7f50","#12cbc4","#fd79a8"];
    function svgFor(id, color){
      var inner = "";
      if(id === "circle")
        inner = '<circle cx="50" cy="50" r="38"/>';
      else if(id === "square")
        inner = '<rect x="14" y="14" width="72" height="72" rx="6"/>';
      else if(id === "triangle")
        inner = '<polygon points="50,12 90,86 10,86"/>';
      else if(id === "rectangle")
        inner = '<rect x="8" y="26" width="84" height="48" rx="6"/>';
      else if(id === "star")
        inner = '<polygon points="50,6 61,38 95,38 67,58 78,92'
          + ' 50,71 22,92 33,58 5,38 39,38"/>';
      else if(id === "heart")
        inner = '<path d="M50 88 C20 62 10 44 10 30 C10 16 20 8'
          + ' 32 8 C42 8 48 14 50 20 C52 14 58 8 68 8 C80 8 90 16'
          + ' 90 30 C90 44 80 62 50 88 Z"/>';
      else if(id === "diamond")
        inner = '<polygon points="50,6 88,50 50,94 12,50"/>';
      else
        inner = '<ellipse cx="50" cy="50" rx="44" ry="30"/>';
      return '<svg class="shape-svg" viewBox="0 0 100 100"'
        + ' aria-hidden="true"><g fill="' + color
        + '" stroke="#25304d" stroke-width="4"'
        + ' stroke-linejoin="round">' + inner + "</g></svg>";
    }
    function setup(){
      if(pending && pending.pool && pending.pool.length
          && pending.target && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        pool = pending.pool;
        poolColors = pending.poolColors || COLORS;
        target = pending.target;
        done = false;
        pending = null;
      }else{
        if(pending){
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; done = false;
        /* category overlap: a square is also a rectangle and a
           diamond, a circle is a special oval — never offer those
           pairs together or two taps are both right */
        var overlap = {square:["rectangle", "diamond"],
          rectangle:["square"], diamond:["square"],
          oval:["circle"], circle:["oval"]};
        target = pickOne(SHAPES2);
        var banned = overlap[target.id] || [];
        pool = shuffle([target].concat(shuffle(SHAPES2.filter(
          function(s){
            return s.id !== target.id && banned.indexOf(s.id) < 0;
          })).slice(0, 3)));
        poolColors = shuffle(COLORS.slice());
      }
      var colors = poolColors;
      box.innerHTML =
        '<p class="game-status" id="shapeStatus"></p>'
        + '<div class="count-grid listen-grid">'
        + pool.map(function(s, i){
            return '<button type="button" class="count-cell"'
              + ' data-shape="' + s.id + '" aria-label="形状">'
              + svgFor(s.id, colors[i]) + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="shapeAgain">'
        + "🔊 再听一遍</button>"
        + '<button type="button" class="btn big" id="shapeNext">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-shape]"), function(btn){
          btn.addEventListener("click", function(){
            pick(btn.getAttribute("data-shape"), btn);
          });
        });
      $("shapeAgain").addEventListener("click", function(){
        ding(); say();
      });
      $("shapeNext").addEventListener("click", function(){
        ding(); setup(); say();
      });
      paint("🔷 第 " + round + " 题：点一点" + target.zh + "（"
        + target.en + "）！答对 " + score + " 题");
    }
    box.__sunnySave = function(){
      return {round:round, score:score, pool:pool,
        poolColors:poolColors, target:target, done:done};
    };
    function say(){
      speakZh("请点一点" + target.zh + "！", 0.95);
    }
    function paint(msg){
      var el = $("shapeStatus");
      if(el) el.textContent = msg;
    }
    function pick(id, btn){
      if(done) return;
      if(id === target.id){
        done = true; score++;
        btn.classList.add("marked"); ding(); confetti(60);
        paint("🎉 答对啦！这就是" + target.zh + "（" + target.en
          + "）！答对 " + score + " 题！");
        speakZh("答对啦！这就是" + target.zh + "！", 0.95);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        paint("💡 不是这个形状哦，再想一想" + target.zh
          + "是什么样子的！");
      }
    }
    setup();
    say();
    return function(){};
  };

  /* 口算小火箭： answer 10 sums to fly the rocket to the moon */
  initMathRaceGame = function initMathRaceGame(box, saved){
    var round = 0, score = 0, answer = 0, done = false, finished = false;
    var GOAL = 10;
    var a = 0, b = 0, sign = "+", choices = [];
    var pending = saved || null;
    function setup(){
      if(pending && typeof pending.a === "number"
          && pending.choices && pending.choices.length){
        round = pending.round || 1;
        score = pending.score || 0;
        a = pending.a; b = pending.b; sign = pending.sign;
        answer = pending.answer;
        choices = pending.choices;
        done = !!pending.done;
        finished = !!pending.finished;
        pending = null;
      }else{
        pending = null;
        if(finished){ finished = false; score = 0; round = 0; }
        round++; done = false;
        var maxN = round <= 5 ? 10 : 20;
        if(Math.random() < 0.55){
          a = ri(2, maxN - 2); b = ri(2, maxN - a); sign = "+";
          answer = a + b;
        }else{
          a = ri(4, maxN); b = ri(1, a - 1); sign = "−";
          answer = a - b;
        }
        choices = [answer];
        shuffle([1, -1, 2, -2, 3, -3, 10, -10]).forEach(function(d){
          var c = answer + d;
          if(choices.length < 4 && c >= 0 && choices.indexOf(c) < 0)
            choices.push(c);
        });
        choices = shuffle(validateChoices(answer, choices)
          .map(function(c){ return parseInt(c, 10); }));
      }
      box.innerHTML =
        '<p class="game-status" id="raceStatus"></p>'
        + '<div class="rocket-track" aria-hidden="true">'
        + '<span class="rocket-home">🌍</span>'
        + '<span class="rocket-ship" id="raceShip">🚀</span>'
        + '<span class="rocket-moon">🌙</span></div>'
        + '<p class="teach-quiz-q">' + a + " " + sign + " " + b
        + " = ?</p>"
        + '<div class="teach-quiz-row">'
        + choices.map(function(c){
            return '<button type="button" class="teach-quiz-btn"'
              + ' data-race="' + c + '">' + c + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="raceAgain">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-race]"), function(btn){
          btn.addEventListener("click", function(){
            pick(parseInt(btn.getAttribute("data-race"), 10), btn);
          });
        });
      $("raceAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint();
    }
    box.__sunnySave = function(){
      return {round:round, score:score, a:a, b:b, sign:sign,
        answer:answer, choices:choices, done:done,
        finished:finished};
    };
    function paint(){
      var el = $("raceStatus"), ship = $("raceShip");
      if(ship)
        ship.style.left = "calc(" + (4 + score / GOAL * 84)
          + "% )";
      if(!el) return;
      el.textContent = finished
        ? "🎉 火箭飞到月亮啦！你答对了 " + GOAL
          + " 道题，真厉害！点“换一题”再飞一次！"
        : "🚀 第 " + round + " 题：算一算，答对火箭就往前飞！"
          + "已经飞了 " + score + " / " + GOAL;
    }
    function pick(c, btn){
      if(done) return;
      if(c === answer){
        done = true; score++;
        btn.classList.add("correct"); ding();
        if(score >= GOAL){
          finished = true;
          confetti(120);
          speakZh("太棒啦！火箭飞到月亮啦！", 0.95);
        }else{
          confetti(40);
          speakZh("答对啦！火箭往前飞啦！", 0.95);
        }
        paint();
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        var el = $("raceStatus");
        if(el) el.textContent = "💡 不对哦，再算一算，"
          + "可以用手指帮忙数一数！";
      }
    }
    setup();
    return function(){};
  };

  /* 时钟小达人： read the clock hands, tap the right time */
  initClockGame = function initClockGame(box, saved){
    var round = 0, score = 0, answer = "", done = false;
    var h = 12, m = 0, choices = [], pending = saved || null;
    function fmt(h, m){
      return h + ":" + (m < 10 ? "0" : "") + m;
    }
    function clockSVG(h, m){
      var hourA = ((h % 12) + m / 60) * 30;
      var minA = m * 6;
      var ticks = "";
      for(var i = 0; i < 12; i++){
        var a = i * 30 * Math.PI / 180;
        var big = i % 3 === 0;
        var r1 = big ? 74 : 80;
        ticks += '<line x1="' + (100 + r1 * Math.sin(a)).toFixed(1)
          + '" y1="' + (100 - r1 * Math.cos(a)).toFixed(1)
          + '" x2="' + (100 + 86 * Math.sin(a)).toFixed(1)
          + '" y2="' + (100 - 86 * Math.cos(a)).toFixed(1)
          + '" stroke="#25304d" stroke-width="'
          + (big ? 5 : 3) + '" stroke-linecap="round"/>';
      }
      function hand(angle, len, width, color){
        var a = angle * Math.PI / 180;
        return '<line x1="100" y1="100" x2="'
          + (100 + len * Math.sin(a)).toFixed(1) + '" y2="'
          + (100 - len * Math.cos(a)).toFixed(1) + '" stroke="'
          + color + '" stroke-width="' + width
          + '" stroke-linecap="round"/>';
      }
      return '<svg class="clock-svg" viewBox="0 0 200 200"'
        + ' role="img" aria-label="时钟">'
        + '<circle cx="100" cy="100" r="94" fill="#fff6d8"'
        + ' stroke="#25304d" stroke-width="6"/>' + ticks
        + '<text x="100" y="42" class="clock-num">12</text>'
        + '<text x="166" y="108" class="clock-num">3</text>'
        + '<text x="100" y="178" class="clock-num">6</text>'
        + '<text x="34" y="108" class="clock-num">9</text>'
        + hand(hourA, 48, 10, "#25304d")
        + hand(minA, 72, 6, "#e84393")
        + '<circle cx="100" cy="100" r="8" fill="#25304d"/></svg>';
    }
    function setup(){
      if(pending && pending.h && pending.choices
          && pending.choices.length && !pending.done){
        round = pending.round || 1;
        score = pending.score || 0;
        h = pending.h; m = pending.m || 0;
        answer = pending.answer || fmt(h, m);
        choices = pending.choices;
        done = false;
        pending = null;
      }else{
        if(pending){
          round = pending.round || 0;
          score = pending.score || 0;
          pending = null;
        }
        round++; done = false;
        h = ri(1, 12);
        m = round > 3 && Math.random() < 0.5 ? 30 : 0;
        answer = fmt(h, m);
        choices = [answer];
        var guard = 0;
        while(choices.length < 4 && guard++ < 60){
          var c = fmt(ri(1, 12),
            round > 3 && Math.random() < 0.5 ? 30 : 0);
          if(choices.indexOf(c) < 0) choices.push(c);
        }
        choices = shuffle(validateChoices(answer, choices));
      }
      box.innerHTML =
        '<p class="game-status" id="clockStatus"></p>'
        + '<div class="clock-wrap">' + clockSVG(h, m) + "</div>"
        + '<div class="teach-quiz-row" style="margin-top:14px">'
        + choices.map(function(c){
            return '<button type="button" class="teach-quiz-btn"'
              + ' data-clock="' + c + '">' + c + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="clockAgain">'
        + "🔁 换一题</button></div>";
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-clock]"), function(btn){
          btn.addEventListener("click", function(){
            pick(btn.getAttribute("data-clock"), btn);
          });
        });
      $("clockAgain").addEventListener("click", function(){
        ding(); setup();
      });
      paint("🕐 第 " + round + " 题：短针是时针，长针是分针，"
        + "现在是几点？答对 " + score + " 题");
    }
    box.__sunnySave = function(){
      return {round:round, score:score, h:h, m:m,
        answer:answer, choices:choices, done:done};
    };
    function paint(msg){
      var el = $("clockStatus");
      if(el) el.textContent = msg;
    }
    function pick(c, btn){
      if(done) return;
      if(c === answer){
        done = true; score++;
        btn.classList.add("correct"); ding(); confetti(60);
        paint("🎉 答对啦！现在是 " + answer + "！答对 "
          + score + " 题！");
        speakZh("答对啦！现在是" + answer.replace(":00", "点整")
          .replace(":30", "点半") + "！", 0.95);
      }else{
        btn.classList.add("wrong"); btn.disabled = true;
        sillySound();
        paint("💡 不对哦，先看短针指着几，再看长针！");
      }
    }
    setup();
    return function(){};
  };

  /* 小钢琴： tap the rainbow keys; hear Twinkle Twinkle */
  initPianoGame = function initPianoGame(box, saved){
    var NOTES = [
      {name:"do", zh:"哆", freq:261.63, color:"#ffd6dd"},
      {name:"re", zh:"来", freq:293.66, color:"#ffe3c2"},
      {name:"mi", zh:"咪", freq:329.63, color:"#fff3bf"},
      {name:"fa", zh:"发", freq:349.23, color:"#d3f9d8"},
      {name:"sol", zh:"索", freq:392.00, color:"#c5f6fa"},
      {name:"la", zh:"拉", freq:440.00, color:"#d0ebff"},
      {name:"si", zh:"西", freq:493.88, color:"#e5dbff"},
      {name:"do", zh:"哆", freq:523.25, color:"#ffd6dd"}];
    var timers = [], playing = false;
    var melody = (saved && saved.melody) ? saved.melody.slice(-64) : [];
    box.innerHTML =
      '<p class="game-status" id="pianoStatus">🎹 点一点琴键，'
      + "弹一首你自己的小曲子吧！</p>"
      + '<div class="piano-keys" role="group" aria-label="琴键">'
      + NOTES.map(function(n, i){
          return '<button type="button" class="piano-key"'
            + ' data-note="' + i + '" style="background:'
            + n.color + '" aria-label="' + n.name + '">'
            + '<span class="piano-zh">' + n.zh + "</span>"
            + '<span class="piano-name">' + n.name
            + "</span></button>";
        }).join("")
      + '</div><div class="action-row">'
      + '<button type="button" class="btn big" id="pianoSong">'
      + "⭐ 听小星星</button></div>";
    box.__sunnySave = function(){
      return {melody:melody};
    };
    function press(i, record){
      var n = NOTES[i];
      if(record){
        melody.push(i);
        if(melody.length > 64) melody = melody.slice(-64);
      }
      tone(n.freq, n.freq, 1.1, "triangle", 0.5, 0);
      var btn = box.querySelector('[data-note="' + i + '"]');
      if(btn){
        btn.classList.add("on");
        timers.push(setTimeout(function(){
          btn.classList.remove("on");
        }, 320));
      }
      var el = $("pianoStatus");
      if(el && !playing)
        el.textContent = "🎵 " + n.zh + "（" + n.name + "）";
    }
    Array.prototype.forEach.call(
      box.querySelectorAll("[data-note]"), function(btn){
        btn.addEventListener("click", function(){
          press(parseInt(btn.getAttribute("data-note"), 10), true);
        });
      });
    if(melody.length){
      var el0 = $("pianoStatus");
      if(el0) el0.textContent = "🎹 上次弹了："
        + melody.slice(-12).map(function(i){
            return NOTES[i].zh;
          }).join(" ")
        + "，接着弹吧！";
    }
    $("pianoSong").addEventListener("click", function(){
      if(playing) return;
      playing = true;
      var el = $("pianoStatus");
      if(el) el.textContent = "⭐ 一闪一闪亮晶晶，满天都是小星星…";
      /* 1 1 5 5 6 6 5- 4 4 3 3 2 2 1- */
      var song = [0,0,4,4,5,5,4,-1,3,3,2,2,1,1,0,-1];
      song.forEach(function(n, i){
        timers.push(setTimeout(function(){
          if(n >= 0) press(n);
          if(i === song.length - 1){
            playing = false;
            if(el) el.textContent = "🎹 好听吗？现在你来弹一弹吧！";
          }
        }, i * 460));
      });
    });
    return function(){
      timers.forEach(function(t){ clearTimeout(t); });
      timers = [];
    };
  };

  /* 贴纸乐园： pick a sticker, tap the scene to stick it */
  initStickerGame = function initStickerGame(box, saved){
    var STICKERS = ["⭐","🌈","🦉","🐰","🦋","🌸","🍓","🚀",
      "🎈","🐠","🍦","❤️"];
    var SCENES = [
      {name:"🌿 草地", cls:"scene-grass"},
      {name:"🏖️ 海边", cls:"scene-sea"},
      {name:"🌌 星空", cls:"scene-night"}];
    var picked = STICKERS[0], scene = 0, placed = [];
    if(saved){
      if(saved.picked && STICKERS.indexOf(saved.picked) > -1)
        picked = saved.picked;
      if(typeof saved.scene === "number")
        scene = Math.min(SCENES.length - 1,
          Math.max(0, saved.scene));
    }
    box.innerHTML =
      '<p class="game-status" id="stickerStatus"></p>'
      + '<div class="sticker-palette" role="group"'
      + ' aria-label="选贴纸">'
      + STICKERS.map(function(s){
          return '<button type="button" class="sticker-pick"'
            + ' data-sticker="' + s + '" aria-label="贴纸 ' + s
            + '">' + s + "</button>";
        }).join("")
      + '</div><div class="sticker-stage ' + SCENES[scene].cls + '"'
      + ' id="stickerStage" role="button" tabindex="0"'
      + ' aria-label="贴纸画面，点一点贴上贴纸"></div>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="stickerScene">'
      + "🖼️ 换背景</button>"
      + '<button type="button" class="btn big" id="stickerUndo">'
      + "↩️ 拿掉一张</button>"
      + '<button type="button" class="btn big" id="stickerClear">'
      + "🧹 全部拿掉</button></div>";
    var stage = $("stickerStage");
    function paint(){
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-sticker]"), function(btn){
          btn.classList.toggle("on",
            btn.getAttribute("data-sticker") === picked);
        });
      var el = $("stickerStatus");
      if(el) el.textContent = "🌈 选好贴纸 " + picked
        + "，点一点画面贴上去！已经贴了 " + placed.length
        + " 张（背景：" + SCENES[scene].name + "）";
    }
    Array.prototype.forEach.call(
      box.querySelectorAll("[data-sticker]"), function(btn){
        btn.addEventListener("click", function(){
          picked = btn.getAttribute("data-sticker");
          ding(); paint();
        });
      });
    function addSticker(s, x, y, rot){
      var item = document.createElement("span");
      item.className = "sticker-item";
      item.textContent = s;
      item.style.left = x + "%";
      item.style.top = y + "%";
      item.style.transform = "translate(-50%,-50%) rotate("
        + rot + "deg)";
      stage.appendChild(item);
      placed.push({el:item, s:s, x:x, y:y, rot:rot});
    }
    if(saved && saved.placed){
      saved.placed.forEach(function(p){
        addSticker(p.s, p.x, p.y, p.rot || 0);
      });
    }
    box.__sunnySave = function(){
      return {picked:picked, scene:scene,
        placed:placed.map(function(p){
          return {s:p.s, x:Math.round(p.x * 10) / 10,
            y:Math.round(p.y * 10) / 10, rot:p.rot};
        })};
    };
    stage.addEventListener("click", function(ev){
      var r = stage.getBoundingClientRect();
      if(!r.width || !r.height) return;
      var x = Math.max(4, Math.min(96,
        (ev.clientX - r.left) / r.width * 100));
      var y = Math.max(6, Math.min(94,
        (ev.clientY - r.top) / r.height * 100));
      addSticker(picked, x, y, ri(-18, 18));
      ding();
      if(placed.length === 10) confetti(70);
      paint();
    });
    $("stickerScene").addEventListener("click", function(){
      scene = (scene + 1) % SCENES.length;
      stage.className = "sticker-stage " + SCENES[scene].cls;
      ding(); paint();
    });
    $("stickerUndo").addEventListener("click", function(){
      var p = placed.pop();
      if(p && p.el.parentNode) p.el.parentNode.removeChild(p.el);
      ding(); paint();
    });
    $("stickerClear").addEventListener("click", function(){
      placed.forEach(function(p){
        if(p.el.parentNode) p.el.parentNode.removeChild(p.el);
      });
      placed = [];
      ding(); paint();
    });
    paint();
    return function(){};
  };

  /* ---------- 棋牌对战 (two players, same screen) ---------- */

  /* 棋类对战模式 (sean, 2026-12-31): 每种棋都有人机对战
     （孩子先手，Sunny 自动走棋）和双人对战（同一台设备
     轮流下）两种模式。默认人机。
     切换模式清盘 (checklist 2026-12-31 复跑): switching
     used to setup() a fresh board and autosave overwrote
     the single save slot, so an in-progress AI game was
     silently lost (and the list still said 有上次记录).
     Modes now keep separate slots: switching snapshots the
     current board into slots[currentMode] (persisted inside
     the game's save state as state.slots), restores the
     other mode's slot if it has one, and clicking the
     already-selected mode does nothing instead of clearing
     the board. 重置记录 still clears both modes. */
  function boardModeHTML(mode){
    return '<div class="board-mode-row" role="group"'
      + ' aria-label="对战模式">'
      + '<button type="button" class="board-mode-btn"'
      + ' data-board-mode="ai" aria-pressed="'
      + (mode === "ai") + '">🤖 人机对战（和Sunny下）</button>'
      + '<button type="button" class="board-mode-btn"'
      + ' data-board-mode="duo" aria-pressed="'
      + (mode === "duo") + '">👥 双人对战</button></div>';
  }
  /* 模式高亮 (checklist 2026-12-31 复跑): the canvas games
     （五子棋/围棋/中国象棋）render the mode row once and
     setup() only redraws the board, so clicking 双人对战
     switched the mode but the highlight/aria-pressed stayed
     on 人机对战. Paint the pressed state here, in the one
     place every board game binds through, before setMode
     runs — and syncBoardMode re-asserts it from setup() so
     restore/restart can never leave it stale either. */
  function syncBoardMode(box, mode){
    Array.prototype.forEach.call(
      box.querySelectorAll("[data-board-mode]"), function(btn){
        btn.setAttribute("aria-pressed",
          btn.getAttribute("data-board-mode") === mode
            ? "true" : "false");
      });
  }
  function bindBoardMode(box, setMode){
    Array.prototype.forEach.call(
      box.querySelectorAll("[data-board-mode]"), function(btn){
        btn.addEventListener("click", function(){
          ding();
          var m = btn.getAttribute("data-board-mode");
          syncBoardMode(box, m);
          setMode(m);
        });
      });
  }
  function boardModeSlots(saved){
    return (saved && saved.slots
      && typeof saved.slots === "object") ? saved.slots : {};
  }
  /* apply(newMode, slotOrNull) sets mode/pending and setup()s */
  function switchBoardMode(box, curMode, slots, m, apply){
    if(m === curMode) return; /* 已选中: 不清盘 */
    try{
      var snap = box.__sunnySave ? box.__sunnySave() : null;
      if(snap){
        snap = JSON.parse(JSON.stringify(snap));
        delete snap.slots; /* slots live on the outer state */
        slots[curMode] = snap;
      }
    }catch(e){}
    var slot = slots[m] || null;
    apply(m, slot);
    paintGameSaveStatus(slot
      ? "▶ 已切到" + (m === "ai" ? "人机" : "双人")
        + "对战，恢复上次局面；另一模式的棋盘已保存"
      : "💾 已切到" + (m === "ai" ? "人机" : "双人")
        + "对战开新局；另一模式的棋盘已保存，切回来接着下");
  }

  /* 井字棋： tic-tac-toe, 人机 (Sunny minimax) or two players */
  initTicTacToeGame = function initTicTacToeGame(box, saved){
    var board, turn, over, starter = "❌", mode = "ai";
    var aiTimer = null;
    var wins = {"❌":0, "⭕":0, draw:0};
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    if(pending){
      if(pending.mode === "duo") mode = "duo";
      if(pending.starter) starter = pending.starter;
      if(pending.wins) wins = pending.wins;
    }
    var LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],
      [2,5,8],[0,4,8],[2,4,6]];
    function winnerOf(b){
      var w = null;
      LINES.forEach(function(L){
        if(b[L[0]] && b[L[0]] === b[L[1]]
          && b[L[1]] === b[L[2]]) w = b[L[0]];
      });
      return w;
    }
    /* Sunny (⭕) minimax: win > draw > lose, random among best */
    function aiBest(){
      function score(b, t, depth){
        var w = winnerOf(b);
        if(w === "⭕") return 10 - depth;
        if(w === "❌") return depth - 10;
        if(b.every(function(c){ return c; })) return 0;
        var best = t === "⭕" ? -99 : 99;
        for(var i = 0; i < 9; i++){
          if(b[i]) continue;
          b[i] = t;
          var v = score(b, t === "⭕" ? "❌" : "⭕", depth + 1);
          b[i] = "";
          best = t === "⭕" ? Math.max(best, v)
            : Math.min(best, v);
        }
        return best;
      }
      var bestV = -99, cands = [];
      for(var i = 0; i < 9; i++){
        if(board[i]) continue;
        board[i] = "⭕";
        var v = score(board, "❌", 0);
        board[i] = "";
        if(v > bestV){ bestV = v; cands = [i]; }
        else if(v === bestV) cands.push(i);
      }
      return cands.length
        ? cands[Math.floor(Math.random() * cands.length)] : -1;
    }
    function maybeAi(){
      if(mode !== "ai" || over || turn !== "⭕") return;
      paint("🤖 Sunny 想一想…");
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== "⭕") return;
        var i = aiBest();
        if(i >= 0) tap(i, null, true);
      }, 480);
    }
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && pending.board && pending.board.length === 9){
        board = pending.board;
        turn = pending.turn || starter;
        over = !!pending.over;
        pending = null;
      }else{
        pending = null;
        board = ["","","","","","","","",""];
        turn = starter; over = false;
      }
      box.innerHTML = boardModeHTML(mode)
        + '<p class="game-status" id="tttStatus"></p>'
        + '<div class="ttt-grid" role="group" aria-label="井字棋棋盘">'
        + board.map(function(_, i){
            return '<button type="button" class="ttt-cell"'
              + ' data-ttt="' + i + '" aria-label="第' + (i + 1)
              + '格"></button>';
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="tttAgain">'
        + "🔁 再来一局</button></div>"
        + '<p class="game-rules">'
        + (mode === "ai"
            ? "你下 ❌，Sunny 下 ⭕，先连成一条线的人获胜。"
            : "两个人轮流下，先连成一条线的人获胜。")
        + "</p>";
      bindBoardMode(box, function(m){
        switchBoardMode(box, mode, modeSlots, m,
          function(nm, slot){
            mode = nm;
            starter = (slot && slot.starter) || "❌";
            pending = slot; setup();
          });
      });
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-ttt]"), function(btn){
          btn.addEventListener("click", function(){
            tap(parseInt(btn.getAttribute("data-ttt"), 10),
              btn, false);
          });
        });
      $("tttAgain").addEventListener("click", function(){
        starter = starter === "❌" ? "⭕" : "❌";
        ding(); setup();
      });
      board.forEach(function(v, i){
        if(!v) return;
        var c = box.querySelector('[data-ttt="' + i + '"]');
        if(c) c.textContent = v;
      });
      if(over){
        var w = winnerOf(board);
        if(w) LINES.forEach(function(L){
          if(board[L[0]] === w && board[L[1]] === w
              && board[L[2]] === w)
            L.forEach(function(j){
              var c = box.querySelector('[data-ttt="' + j + '"]');
              if(c) c.classList.add("win");
            });
        });
        paint(w ? "🎉 " + w + " 连成一条线，赢啦！"
          : "🤝 棋盘下满啦，平局！点“再来一局”继续！");
      }else paint();
      maybeAi();
    }
    box.__sunnySave = function(){
      return {board:board, turn:turn, over:over,
        starter:starter, mode:mode, wins:wins, slots:modeSlots};
    };
    function paint(msg){
      var el = $("tttStatus");
      if(!el) return;
      el.textContent = (msg || ("轮到 " + turn + " 下啦！"))
        + "（❌ 赢 " + wins["❌"] + " 局 · ⭕ 赢 " + wins["⭕"]
        + " 局 · 平局 " + wins.draw + " 局）";
    }
    function tap(i, btn, byAi){
      if(over || board[i]) return;
      if(mode === "ai" && !byAi && turn === "⭕") return;
      board[i] = turn;
      btn = btn || box.querySelector('[data-ttt="' + i + '"]');
      if(btn) btn.textContent = turn;
      ding();
      var line = null;
      LINES.forEach(function(L){
        if(board[L[0]] && board[L[0]] === board[L[1]]
          && board[L[1]] === board[L[2]]) line = L;
      });
      if(line){
        over = true;
        wins[turn]++;
        line.forEach(function(j){
          var c = box.querySelector('[data-ttt="' + j + '"]');
          if(c) c.classList.add("win");
        });
        confetti(90);
        paint("🎉 " + turn + " 连成一条线，赢啦！"
          + (mode === "ai"
              ? (turn === "❌" ? "你赢了 Sunny！" : "Sunny 赢啦，再来一局！")
              : ""));
        speakZh(turn === "❌" ? "叉叉赢啦！" : "圈圈赢啦！", 0.95);
        return;
      }
      if(board.every(function(c){ return c; })){
        over = true;
        wins.draw++;
        paint("🤝 棋盘下满啦，平局！点“再来一局”继续！");
        return;
      }
      turn = turn === "❌" ? "⭕" : "❌";
      paint();
      maybeAi();
    }
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  /* 五子棋： gomoku 15x15, 人机 (Sunny 白棋) or two players */
  initGomokuGame = function initGomokuGame(box, saved){
    var N = 15, board, turn, history, over, last;
    var mode = (saved && saved.mode === "duo") ? "duo" : "ai";
    var aiTimer = null;
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    box.innerHTML = boardModeHTML(mode)
      + '<p class="game-status" id="gomokuStatus"></p>'
      + '<canvas id="gomokuCanvas" class="board-canvas"'
      + ' width="720" height="720" aria-label="五子棋棋盘"></canvas>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="gomokuUndo">'
      + "↩️ 悔棋</button>"
      + '<button type="button" class="btn big" id="gomokuAgain">'
      + "🔁 重新开始</button></div>"
      + '<p class="game-rules" id="gomokuRules"></p>';
    var canvas = $("gomokuCanvas"), ctx2 = canvas.getContext("2d");
    var M = 40, STEP = (720 - M * 2) / (N - 1);
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && pending.board
          && pending.board.length === N * N){
        board = pending.board;
        turn = pending.turn || 1;
        history = pending.history || [];
        over = !!pending.over;
        last = (typeof pending.last === "number"
          ? pending.last : -1);
        pending = null;
      }else{
        pending = null;
        board = [];
        for(var i = 0; i < N * N; i++) board.push(0);
        turn = 1; history = []; over = false; last = -1;
      }
      syncBoardMode(box, mode);
      var rules = $("gomokuRules");
      if(rules) rules.textContent = mode === "ai"
        ? "你下 ⚫ 黑棋先下，Sunny 下 ⚪ 白棋。先把五颗棋子连成一条线（横、竖、斜都可以）的人获胜。点棋盘的交叉点落子。"
        : "两个人轮流下：⚫ 黑棋先下，先把五颗棋子连成一条线（横、竖、斜都可以）的人获胜。点棋盘的交叉点落子。";
      draw();
      if(over && last >= 0 && isWin(last, board[last]))
        paint("🎉 " + (board[last] === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 连成五子，赢啦！");
      else if(over) paint("🤝 棋盘下满啦，平局！");
      else paint();
      maybeAi();
    }
    box.__sunnySave = function(){
      return {board:board, turn:turn, history:history,
        over:over, last:last, mode:mode, slots:modeSlots};
    };
    bindBoardMode(box, function(m){
      switchBoardMode(box, mode, modeSlots, m,
        function(nm, slot){ mode = nm; pending = slot; setup(); });
    });
    function paint(msg){
      var el = $("gomokuStatus");
      if(!el) return;
      el.textContent = msg || (over ? ""
        : mode === "ai" && turn === 2
          ? "🤖 Sunny 想一想…（已下 " + history.length + " 手）"
          : "轮到 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
            + " 下啦！（已下 " + history.length + " 手）");
    }
    function draw(){
      ctx2.fillStyle = "#f3d9a4";
      ctx2.fillRect(0, 0, 720, 720);
      ctx2.strokeStyle = "#8a6d3b";
      ctx2.lineWidth = 2;
      for(var i = 0; i < N; i++){
        ctx2.beginPath();
        ctx2.moveTo(M + i * STEP, M);
        ctx2.lineTo(M + i * STEP, 720 - M);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(M, M + i * STEP);
        ctx2.lineTo(720 - M, M + i * STEP);
        ctx2.stroke();
      }
      [3, 7, 11].forEach(function(x){
        [3, 7, 11].forEach(function(y){
          ctx2.fillStyle = "#8a6d3b";
          ctx2.beginPath();
          ctx2.arc(M + x * STEP, M + y * STEP, 6, 0, Math.PI * 2);
          ctx2.fill();
        });
      });
      board.forEach(function(v, i){
        if(!v) return;
        var x = M + (i % N) * STEP, y = M + Math.floor(i / N) * STEP;
        ctx2.beginPath();
        ctx2.arc(x, y, STEP * 0.44, 0, Math.PI * 2);
        ctx2.fillStyle = v === 1 ? "#25304d" : "#ffffff";
        ctx2.fill();
        ctx2.strokeStyle = "#25304d";
        ctx2.lineWidth = 3;
        ctx2.stroke();
        if(i === last){
          ctx2.fillStyle = "#e84393";
          ctx2.beginPath();
          ctx2.arc(x, y, 6, 0, Math.PI * 2);
          ctx2.fill();
        }
      });
    }
    function isWin(i, v){
      var x = i % N, y = Math.floor(i / N);
      var dirs = [[1,0],[0,1],[1,1],[1,-1]];
      return dirs.some(function(d){
        var count = 1, s, nx, ny;
        for(s = 1; s < 5; s++){
          nx = x + d[0] * s; ny = y + d[1] * s;
          if(nx < 0 || ny < 0 || nx >= N || ny >= N
            || board[ny * N + nx] !== v) break;
          count++;
        }
        for(s = 1; s < 5; s++){
          nx = x - d[0] * s; ny = y - d[1] * s;
          if(nx < 0 || ny < 0 || nx >= N || ny >= N
            || board[ny * N + nx] !== v) break;
          count++;
        }
        return count >= 5;
      });
    }
    /* Sunny 白棋: score every empty point near existing stones
       by attack (own lines) + defence (block 黑棋 lines);
       five / open-four / four / open-three dominate. */
    function pointScore(i, v){
      var x = i % N, y = Math.floor(i / N), total = 0;
      [[1,0],[0,1],[1,1],[1,-1]].forEach(function(d){
        var count = 1, open = 0, s2, nx, ny;
        for(s2 = 1; s2 < 5; s2++){
          nx = x + d[0] * s2; ny = y + d[1] * s2;
          if(nx < 0 || ny < 0 || nx >= N || ny >= N) break;
          if(board[ny * N + nx] === v) count++;
          else{ if(!board[ny * N + nx]) open++; break; }
        }
        for(s2 = 1; s2 < 5; s2++){
          nx = x - d[0] * s2; ny = y - d[1] * s2;
          if(nx < 0 || ny < 0 || nx >= N || ny >= N) break;
          if(board[ny * N + nx] === v) count++;
          else{ if(!board[ny * N + nx]) open++; break; }
        }
        if(count >= 5) total += 1000000;
        else if(count === 4) total += open === 2 ? 120000
          : open === 1 ? 12000 : 0;
        else if(count === 3) total += open === 2 ? 6000
          : open === 1 ? 600 : 0;
        else if(count === 2) total += open === 2 ? 300
          : open === 1 ? 40 : 0;
        else total += open * 6;
      });
      return total;
    }
    function aiMove(){
      if(!history.length) return 7 * N + 7;
      var near = {};
      history.forEach(function(i){
        var x = i % N, y = Math.floor(i / N);
        for(var dx = -2; dx <= 2; dx++)
          for(var dy = -2; dy <= 2; dy++){
            var nx = x + dx, ny = y + dy;
            if(nx >= 0 && ny >= 0 && nx < N && ny < N
                && !board[ny * N + nx]) near[ny * N + nx] = 1;
          }
      });
      var best = -1, bestScore = -1;
      Object.keys(near).forEach(function(k){
        var i = Number(k);
        var sc = pointScore(i, 2) * 1.05
          + pointScore(i, 1)
          + (14 - Math.abs(i % N - 7)
             - Math.abs(Math.floor(i / N) - 7))
          + Math.random() * 8;
        if(sc > bestScore){ bestScore = sc; best = i; }
      });
      return best;
    }
    function maybeAi(){
      if(mode !== "ai" || over || turn !== 2) return;
      paint();
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== 2) return;
        var i = aiMove();
        if(i >= 0 && !board[i]) place(i);
      }, 520);
    }
    function place(i){
      board[i] = turn;
      history.push(i);
      last = i;
      ding();
      if(isWin(i, turn)){
        over = true;
        draw();
        paint("🎉 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 连成五子，赢啦！"
          + (mode === "ai"
              ? (turn === 1 ? "你赢了 Sunny！" : "Sunny 赢啦，再来一局！")
              : ""));
        confetti(110);
        speakZh(turn === 1 ? "黑棋赢啦！" : "白棋赢啦！", 0.95);
        return;
      }
      if(history.length >= N * N){
        over = true;
        draw();
        paint("🤝 棋盘下满啦，平局！");
        return;
      }
      turn = turn === 1 ? 2 : 1;
      draw(); paint();
      maybeAi();
    }
    canvas.addEventListener("click", function(ev){
      if(over) return;
      if(mode === "ai" && turn === 2) return;
      var r = canvas.getBoundingClientRect();
      if(!r.width) return;
      var px = (ev.clientX - r.left) * 720 / r.width;
      var py = (ev.clientY - r.top) * 720 / r.height;
      var x = Math.round((px - M) / STEP);
      var y = Math.round((py - M) / STEP);
      if(x < 0 || y < 0 || x >= N || y >= N) return;
      if(Math.abs(px - (M + x * STEP)) > STEP / 2
        || Math.abs(py - (M + y * STEP)) > STEP / 2) return;
      var i = y * N + x;
      if(board[i]){ sillySound(); return; }
      place(i);
    });
    $("gomokuUndo").addEventListener("click", function(){
      if(aiTimer) return; /* Sunny 正在想，先等它下完 */
      /* 人机悔棋退一轮（Sunny + 你），双人退一手 */
      var pops = mode === "ai" ? 2 : 1, i;
      while(pops-- > 0){
        i = history.pop();
        if(i === undefined) break;
        board[i] = 0;
      }
      if(i === undefined && !history.length) return;
      /* turn follows move parity (the winning move never
         switched the turn, so toggling would be wrong) */
      turn = history.length % 2 === 0 ? 1 : 2;
      over = false;
      last = history.length ? history[history.length - 1] : -1;
      ding(); draw(); paint();
    });
    $("gomokuAgain").addEventListener("click", function(){
      ding(); setup();
    });
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  /* 黑白棋： reversi, 人机 (Sunny 白棋) or two players */
  initReversiGame = function initReversiGame(box, saved){
    var board, turn, over, history;
    var mode = (saved && saved.mode === "duo") ? "duo" : "ai";
    var aiTimer = null;
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    var DIRS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    function flipsFor(i, v, b){
      if(b[i]) return [];
      var x = i % 8, y = Math.floor(i / 8), out = [];
      DIRS.forEach(function(d){
        var line = [], nx = x + d[0], ny = y + d[1];
        while(nx >= 0 && ny >= 0 && nx < 8 && ny < 8
          && b[ny * 8 + nx] === (v === 1 ? 2 : 1)){
          line.push(ny * 8 + nx);
          nx += d[0]; ny += d[1];
        }
        if(line.length && nx >= 0 && ny >= 0 && nx < 8 && ny < 8
          && b[ny * 8 + nx] === v)
          out = out.concat(line);
      });
      return out;
    }
    function legal(v, b){
      var out = [];
      for(var i = 0; i < 64; i++)
        if(flipsFor(i, v, b).length) out.push(i);
      return out;
    }
    function counts(){
      var c = {1:0, 2:0};
      board.forEach(function(v){ if(v) c[v]++; });
      return c;
    }
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && pending.board && pending.board.length === 64){
        board = pending.board;
        turn = pending.turn || 1;
        over = !!pending.over;
        history = pending.history || [];
        pending = null;
        if(over){
          var c = counts();
          render(c[1] === c[2]
            ? "🤝 下满啦，⚫⚪ 一样多，平局！"
            : "🎉 下满啦！" + (c[1] > c[2] ? "⚫ 黑棋" : "⚪ 白棋")
              + " 棋子更多，赢啦！");
        }else render();
      }else{
        pending = null;
        board = [];
        for(var i = 0; i < 64; i++) board.push(0);
        board[27] = 2; board[28] = 1; board[35] = 1; board[36] = 2;
        turn = 1; over = false; history = [];
        render();
      }
      maybeAi();
    }
    box.__sunnySave = function(){
      return {board:board, turn:turn, over:over,
        history:history, mode:mode, slots:modeSlots};
    };
    function render(msg){
      var c = counts();
      var moves = over ? [] : legal(turn, board);
      box.innerHTML = boardModeHTML(mode)
        + '<p class="game-status" id="reversiStatus">'
        + (msg || ("轮到 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 下啦！点有小圆点的地方落子。"))
        + "<br>⚫ " + c[1] + " 子 · ⚪ " + c[2] + " 子</p>"
        + '<div class="reversi-grid" role="group"'
        + ' aria-label="黑白棋棋盘">'
        + board.map(function(v, i){
            var hint = moves.indexOf(i) > -1;
            return '<button type="button" class="reversi-cell"'
              + ' data-reversi="' + i + '" aria-label="第'
              + (Math.floor(i / 8) + 1) + "行第" + (i % 8 + 1)
              + '列' + (hint ? "，可以落子" : "") + '">'
              + (v ? '<span class="reversi-stone '
                  + (v === 1 ? "black" : "white") + '"></span>'
                : hint ? '<span class="reversi-hint"></span>' : "")
              + "</button>";
          }).join("")
        + '</div><div class="action-row">'
        + '<button type="button" class="btn big" id="reversiUndo">'
        + "↩️ 悔棋</button>"
        + '<button type="button" class="btn big" id="reversiAgain">'
        + "🔁 重新开始</button></div>"
        + '<p class="game-rules">'
        + (mode === "ai"
            ? "你下 ⚫ 黑棋先下，Sunny 下 ⚪ 白棋。"
            : "两个人轮流下：⚫ 黑棋先下。")
        + "落子要夹住对方的棋子，被夹住的棋子会翻成你的颜色。"
        + "没地方下就跳过一轮；下满后棋子多的人获胜。</p>";
      bindBoardMode(box, function(m){
      switchBoardMode(box, mode, modeSlots, m,
        function(nm, slot){ mode = nm; pending = slot; setup(); });
    });
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-reversi]"), function(btn){
          btn.addEventListener("click", function(){
            tap(parseInt(btn.getAttribute("data-reversi"), 10));
          });
        });
      $("reversiUndo").addEventListener("click", function(){
        if(aiTimer) return;
        /* 人机悔棋退一轮（Sunny + 你） */
        var prev = history.pop();
        if(!prev) return;
        if(mode === "ai" && history.length
            && prev.turn === 2) prev = history.pop() || prev;
        board = prev.board; turn = prev.turn; over = false;
        ding(); render();
      });
      $("reversiAgain").addEventListener("click", function(){
        ding(); setup();
      });
    }
    /* Sunny 白棋: corners first, avoid giving corners away,
       prefer mobility (few 黑棋 replies) + flips. */
    function aiMove(){
      var moves = legal(2, board);
      if(!moves.length) return -1;
      var W = [120,-25,20,5,5,20,-25,120,
        -25,-40,-5,-5,-5,-5,-40,-25,
        20,-5,15,3,3,15,-5,20,
        5,-5,3,2,2,3,-5,5,
        5,-5,3,2,2,3,-5,5,
        20,-5,15,3,3,15,-5,20,
        -25,-40,-5,-5,-5,-5,-40,-25,
        120,-25,20,5,5,20,-25,120];
      var best = moves[0], bestScore = -1e9;
      moves.forEach(function(i){
        var flips = flipsFor(i, 2, board);
        var next = board.slice();
        next[i] = 2;
        flips.forEach(function(j){ next[j] = 2; });
        var sc = W[i] + flips.length * 2
          - legal(1, next).length * 3
          + Math.random() * 2;
        if(sc > bestScore){ bestScore = sc; best = i; }
      });
      return best;
    }
    function maybeAi(){
      if(mode !== "ai" || over || turn !== 2) return;
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== 2) return;
        var i = aiMove();
        if(i >= 0) tap(i, true);
      }, 560);
    }
    function tap(i, byAi){
      if(over) return;
      if(mode === "ai" && !byAi && turn === 2) return;
      var flips = flipsFor(i, turn, board);
      if(!flips.length){ sillySound(); return; }
      history.push({board:board.slice(), turn:turn});
      board[i] = turn;
      flips.forEach(function(j){ board[j] = turn; });
      ding();
      var next = turn === 1 ? 2 : 1;
      if(legal(next, board).length){
        turn = next;
        render();
      }else if(legal(turn, board).length){
        render("💡 " + (next === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 没地方下，跳过一轮，还是 "
          + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋") + " 下！");
      }else{
        over = true;
        var c = counts();
        var msg = c[1] === c[2]
          ? "🤝 下满啦，⚫⚪ 一样多，平局！"
          : "🎉 下满啦！" + (c[1] > c[2] ? "⚫ 黑棋" : "⚪ 白棋")
            + " 棋子更多，赢啦！";
        render(msg);
        confetti(110);
        speakZh(c[1] === c[2] ? "平局啦！"
          : (c[1] > c[2] ? "黑棋赢啦！" : "白棋赢啦！"), 0.95);
      }
      maybeAi();
    }
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  /* 围棋： 9x9 go, 人机 (Sunny 白棋) or two players;
     captures, ko, pass, area scoring */
  initGoGame = function initGoGame(box, saved){
    var N = 9, board, turn, over, history, positions, passes, last;
    var captured = {1:0, 2:0};
    var mode = (saved && saved.mode === "duo") ? "duo" : "ai";
    var aiTimer = null;
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    box.innerHTML = boardModeHTML(mode)
      + '<p class="game-status" id="goStatus"></p>'
      + '<canvas id="goCanvas" class="board-canvas"'
      + ' width="720" height="720" aria-label="围棋棋盘"></canvas>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="goPass">'
      + "⏭️ 停一手</button>"
      + '<button type="button" class="btn big" id="goUndo">'
      + "↩️ 悔棋</button>"
      + '<button type="button" class="btn big" id="goResign">'
      + "🏳️ 认输</button>"
      + '<button type="button" class="btn big" id="goAgain">'
      + "🔁 重新开始</button></div>"
      + '<p class="game-rules" id="goRules"></p>';
    var canvas = $("goCanvas"), ctx2 = canvas.getContext("2d");
    var M = 60, STEP = (720 - M * 2) / (N - 1);
    function neighbors(i){
      var x = i % N, y = Math.floor(i / N), out = [];
      if(x > 0) out.push(i - 1);
      if(x < N - 1) out.push(i + 1);
      if(y > 0) out.push(i - N);
      if(y < N - 1) out.push(i + N);
      return out;
    }
    function groupAndLiberties(i, b){
      var v = b[i], group = [], libs = {}, seen = {}, stack = [i];
      seen[i] = true;
      while(stack.length){
        var cur = stack.pop();
        group.push(cur);
        neighbors(cur).forEach(function(j){
          if(!b[j]) libs[j] = true;
          else if(b[j] === v && !seen[j]){
            seen[j] = true;
            stack.push(j);
          }
        });
      }
      return {group:group, liberties:Object.keys(libs).length};
    }
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && pending.board
          && pending.board.length === N * N){
        board = pending.board;
        turn = pending.turn || 1;
        over = !!pending.over;
        positions = pending.positions || [board.join("")];
        /* 保存时去掉了每步快照里的 positions（太大），
           恢复时按步数重建，悔棋照样能用 */
        history = (pending.history || []).map(function(h, idx){
          return {board:h.board, turn:h.turn, passes:h.passes,
            last:h.last, captured:h.captured,
            positions:positions.slice(0, idx + 1)};
        });
        passes = pending.passes || 0;
        last = (typeof pending.last === "number"
          ? pending.last : -1);
        captured = pending.captured || {1:0, 2:0};
        pending = null;
      }else{
        pending = null;
        board = [];
        for(var i = 0; i < N * N; i++) board.push(0);
        turn = 1; over = false; history = [];
        positions = [board.join("")];
        passes = 0; last = -1;
        captured = {1:0, 2:0};
      }
      syncBoardMode(box, mode);
      var rules = $("goRules");
      if(rules) rules.textContent = "9 路棋盘，"
        + (mode === "ai"
            ? "你下 ⚫ 黑棋先下，Sunny 下 ⚪ 白棋。"
            : "两个人轮流下：⚫ 黑棋先下。")
        + "没有气的棋子会被提掉，不能下在没气的地方（禁着点），"
        + "也不能马上回提（劫）。双方连续停一手就数子："
        + "棋子加围住的空，白棋贴 3.5 目。";
      draw();
      if(over) paint("🏁 这一局下完啦，点「重新开始」再来一局！");
      else paint();
      maybeAi();
    }
    box.__sunnySave = function(){
      return {board:board, turn:turn, over:over,
        positions:positions, passes:passes, last:last,
        captured:captured, mode:mode, slots:modeSlots,
        history:history.map(function(h){
          return {board:h.board, turn:h.turn, passes:h.passes,
            last:h.last, captured:h.captured};
        })};
    };
    bindBoardMode(box, function(m){
      switchBoardMode(box, mode, modeSlots, m,
        function(nm, slot){ mode = nm; pending = slot; setup(); });
    });
    function paint(msg){
      var el = $("goStatus");
      if(!el) return;
      el.textContent = msg || (mode === "ai" && turn === 2
        ? "🤖 Sunny 想一想…（⚫ 提子 " + captured[1]
          + " · ⚪ 提子 " + captured[2] + "）"
        : "轮到 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 下啦！（⚫ 提子 " + captured[1] + " · ⚪ 提子 "
          + captured[2] + "）");
    }
    function draw(){
      ctx2.fillStyle = "#f3d9a4";
      ctx2.fillRect(0, 0, 720, 720);
      ctx2.strokeStyle = "#8a6d3b";
      ctx2.lineWidth = 2;
      for(var i = 0; i < N; i++){
        ctx2.beginPath();
        ctx2.moveTo(M + i * STEP, M);
        ctx2.lineTo(M + i * STEP, 720 - M);
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(M, M + i * STEP);
        ctx2.lineTo(720 - M, M + i * STEP);
        ctx2.stroke();
      }
      [2, 4, 6].forEach(function(x){
        [2, 4, 6].forEach(function(y){
          if((x === 4) !== (y === 4)) return;
          ctx2.fillStyle = "#8a6d3b";
          ctx2.beginPath();
          ctx2.arc(M + x * STEP, M + y * STEP, 7, 0, Math.PI * 2);
          ctx2.fill();
        });
      });
      board.forEach(function(v, i){
        if(!v) return;
        var x = M + (i % N) * STEP, y = M + Math.floor(i / N) * STEP;
        var r = STEP * 0.46;
        /* 围棋白子 (checklist 2026-12-31 复跑): a flat white
           disc with a thin outline on the pale board, plus a
           big pink hollow last-move ring, read as a pink
           empty circle — the white stone itself was nearly
           invisible. Stones are now solid shaded discs with
           a thick dark outline and a soft shadow, and the
           last move is a small filled dot in the centre
           (same marker as gomoku), so a white stone always
           looks like a white stone. */
        ctx2.save();
        ctx2.shadowColor = "rgba(37,48,77,.45)";
        ctx2.shadowBlur = 6;
        ctx2.shadowOffsetY = 3;
        var grad = ctx2.createRadialGradient(
          x - r * 0.35, y - r * 0.35, r * 0.15, x, y, r);
        if(v === 1){
          grad.addColorStop(0, "#5a6a94");
          grad.addColorStop(1, "#141c33");
        }else{
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.75, "#f4f6fb");
          grad.addColorStop(1, "#c3cbdd");
        }
        ctx2.beginPath();
        ctx2.arc(x, y, r, 0, Math.PI * 2);
        ctx2.fillStyle = grad;
        ctx2.fill();
        ctx2.restore();
        ctx2.beginPath();
        ctx2.arc(x, y, r, 0, Math.PI * 2);
        ctx2.strokeStyle = "#25304d";
        ctx2.lineWidth = 5;
        ctx2.stroke();
        if(i === last){
          ctx2.fillStyle = "#e84393";
          ctx2.beginPath();
          ctx2.arc(x, y, STEP * 0.11, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.strokeStyle = "#ffffff";
          ctx2.lineWidth = 2;
          ctx2.stroke();
        }
      });
    }
    function snapshot(){
      return {board:board.slice(), turn:turn, passes:passes,
        last:last, captured:{1:captured[1], 2:captured[2]},
        positions:positions.slice()};
    }
    function scoreGame(){
      var score = {1:0, 2:3.5}, seen = {};
      board.forEach(function(v, i){
        if(v){ score[v]++; return; }
        if(seen[i]) return;
        var region = [], touches = {}, stack = [i];
        seen[i] = true;
        while(stack.length){
          var cur = stack.pop();
          region.push(cur);
          neighbors(cur).forEach(function(j){
            if(board[j]) touches[board[j]] = true;
            else if(!seen[j]){ seen[j] = true; stack.push(j); }
          });
        }
        var colors = Object.keys(touches);
        if(colors.length === 1)
          score[colors[0]] += region.length;
      });
      return score;
    }
    function finishByScore(){
      over = true;
      var s = scoreGame();
      var blackWin = s[1] > s[2];
      paint("🏁 数子啦：⚫ 黑棋 " + s[1] + " 子 · ⚪ 白棋 "
        + s[2] + " 子（含贴目 3.5）——"
        + (blackWin ? "⚫ 黑棋" : "⚪ 白棋") + " 赢啦！");
      confetti(110);
      speakZh(blackWin ? "黑棋赢啦！" : "白棋赢啦！", 0.95);
      draw();
    }
    /* simulate a move for side v; null when illegal
       （禁着点/劫/已有子） */
    function tryMove(i, v){
      if(board[i]) return null;
      var next = board.slice();
      next[i] = v;
      var foe = v === 1 ? 2 : 1, taken = 0;
      neighbors(i).forEach(function(j){
        if(next[j] === foe){
          var g = groupAndLiberties(j, next);
          if(g.liberties === 0){
            g.group.forEach(function(k){
              if(next[k] === foe){ next[k] = 0; taken++; }
            });
          }
        }
      });
      if(groupAndLiberties(i, next).liberties === 0) return null;
      if(positions.length >= 2
          && next.join("") === positions[positions.length - 2])
        return null;
      return {next:next, taken:taken};
    }
    function place(i){
      var r = tryMove(i, turn);
      if(!r) return false;
      history.push(snapshot());
      board = r.next;
      captured[turn] += r.taken;
      positions.push(board.join(""));
      passes = 0;
      last = i;
      var who = turn;
      turn = turn === 1 ? 2 : 1;
      ding(); draw();
      paint(r.taken ? "🎉 " + (who === 1 ? "⚫ 黑棋" : "⚪ 白棋")
          + " 提掉对方 " + r.taken + " 颗棋子！"
          + (mode === "ai" && turn === 2 ? "Sunny 想一想…"
             : "轮到 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
               + " 下啦！")
        : undefined);
      maybeAi();
      return true;
    }
    function doPass(){
      history.push(snapshot());
      passes++;
      positions.push(board.join(""));
      last = -1;
      var who = turn === 1 ? "⚫ 黑棋" : "⚪ 白棋";
      turn = turn === 1 ? 2 : 1;
      ding(); draw();
      if(passes >= 2) finishByScore();
      else{
        paint("⏭️ " + who + " 停一手，"
          + (mode === "ai" && turn === 2 ? "Sunny 想一想…"
             : "轮到 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋")
               + " 下啦！"));
        maybeAi();
      }
    }
    /* Sunny 白棋: 提子 > 救打吃的子 > 打吃对方 > 靠近已有子
       占地；不填自己的眼；棋盘快满且无好点就停一手数子。 */
    function aiChoose(){
      var best = -1, bestScore = -1e9, stones = 0;
      board.forEach(function(v){ if(v) stones++; });
      for(var i = 0; i < N * N; i++){
        if(board[i]) continue;
        var r = tryMove(i, 2);
        if(!r) continue;
        var ns = neighbors(i);
        var ownNear = 0, foeNear = 0, emptyNear = 0;
        ns.forEach(function(j){
          if(board[j] === 2) ownNear++;
          else if(board[j] === 1) foeNear++;
          else emptyNear++;
        });
        if(!r.taken && ownNear === ns.length) continue; /* own eye */
        var sc = r.taken * 30 + Math.random() * 3;
        ns.forEach(function(j){
          if(board[j] === 2){
            var g = groupAndLiberties(j, board);
            if(g.liberties === 1) sc += 12 + g.group.length * 6;
          }else if(board[j] === 1){
            var g2 = groupAndLiberties(j, r.next);
            if(g2.liberties === 1) sc += 8 + g2.group.length * 4;
          }
        });
        sc += groupAndLiberties(i, r.next).liberties * 1.5;
        sc += foeNear * 4 + ownNear * 2 + emptyNear;
        var x = i % N, y = Math.floor(i / N);
        if(x === 0 || y === 0 || x === N - 1 || y === N - 1)
          sc -= stones < 20 ? 4 : 1;
        if((x === 2 || x === 6) && (y === 2 || y === 6)) sc += 3;
        if(sc > bestScore){ bestScore = sc; best = i; }
      }
      if(best < 0) return -1;
      if(stones > 58 && bestScore < 14) return -1; /* pass, count */
      return best;
    }
    function maybeAi(){
      if(mode !== "ai" || over || turn !== 2) return;
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== 2) return;
        var i = aiChoose();
        if(i >= 0) place(i);
        else doPass();
      }, 560);
    }
    canvas.addEventListener("click", function(ev){
      if(over) return;
      if(mode === "ai" && turn === 2) return;
      var r = canvas.getBoundingClientRect();
      if(!r.width) return;
      var px = (ev.clientX - r.left) * 720 / r.width;
      var py = (ev.clientY - r.top) * 720 / r.height;
      var x = Math.round((px - M) / STEP);
      var y = Math.round((py - M) / STEP);
      if(x < 0 || y < 0 || x >= N || y >= N) return;
      var i = y * N + x;
      if(board[i]){ sillySound(); return; }
      if(!place(i)){
        sillySound();
        paint("💡 这里不能下（禁着点或劫），换个地方吧！"
          + "还是 " + (turn === 1 ? "⚫ 黑棋" : "⚪ 白棋") + " 下。");
      }
    });
    $("goPass").addEventListener("click", function(){
      if(over) return;
      if(mode === "ai" && turn === 2) return;
      doPass();
    });
    $("goUndo").addEventListener("click", function(){
      if(aiTimer) return;
      var prev = history.pop();
      if(!prev) return;
      if(mode === "ai" && history.length && prev.turn === 2)
        prev = history.pop() || prev;
      board = prev.board; turn = prev.turn; passes = prev.passes;
      last = prev.last; captured = prev.captured;
      positions = prev.positions;
      over = false;
      ding(); draw(); paint();
    });
    $("goResign").addEventListener("click", function(){
      if(over) return;
      if(mode === "ai" && turn === 2) return;
      over = true;
      var loser = turn === 1 ? "⚫ 黑棋" : "⚪ 白棋";
      var winner = turn === 1 ? "⚪ 白棋" : "⚫ 黑棋";
      paint("🏳️ " + loser + " 认输啦，" + winner + " 赢啦！");
      confetti(90);
      speakZh(turn === 1 ? "白棋赢啦！" : "黑棋赢啦！", 0.95);
    });
    $("goAgain").addEventListener("click", function(){
      ding(); setup();
    });
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  /* 中国象棋： xiangqi, 人机 (Sunny 黑棋) or two players;
     legal moves are dotted, moves that leave your general
     in check are not allowed */
  initXiangqiGame = function initXiangqiGame(box, saved){
    var pieces, turn, selected, over, history, lastFrom, lastTo;
    var mode = (saved && saved.mode === "duo") ? "duo" : "ai";
    var aiTimer = null;
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    var CHARS = {
      r:{R:"俥", N:"傌", B:"相", A:"仕", K:"帥", C:"炮", P:"兵"},
      b:{R:"車", N:"馬", B:"象", A:"士", K:"將", C:"炮", P:"卒"}};
    box.innerHTML = boardModeHTML(mode)
      + '<p class="game-status" id="xqStatus"></p>'
      + '<canvas id="xqCanvas" class="board-canvas xq-canvas"'
      + ' width="720" height="795" aria-label="中国象棋棋盘"></canvas>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="xqUndo">'
      + "↩️ 悔棋</button>"
      + '<button type="button" class="btn big" id="xqResign">'
      + "🏳️ 认输</button>"
      + '<button type="button" class="btn big" id="xqAgain">'
      + "🔁 重新开始</button></div>"
      + '<p class="game-rules" id="xqRules"></p>';
    var canvas = $("xqCanvas"), ctx2 = canvas.getContext("2d");
    var M = 60, STEP = 75;
    function px(x){ return M + x * STEP; }
    function py(y){ return M + y * STEP; }
    function at(list, x, y){
      var found = null;
      list.forEach(function(p){
        if(p.x === x && p.y === y) found = p;
      });
      return found;
    }
    function initial(){
      var list = [];
      var back = ["R","N","B","A","K","A","B","N","R"];
      back.forEach(function(t, x){
        list.push({t:t, side:"b", x:x, y:0});
        list.push({t:t, side:"r", x:x, y:9});
      });
      [1, 7].forEach(function(x){
        list.push({t:"C", side:"b", x:x, y:2});
        list.push({t:"C", side:"r", x:x, y:7});
      });
      [0, 2, 4, 6, 8].forEach(function(x){
        list.push({t:"P", side:"b", x:x, y:3});
        list.push({t:"P", side:"r", x:x, y:6});
      });
      return list;
    }
    function inPalace(side, x, y){
      if(x < 3 || x > 5) return false;
      return side === "b" ? (y >= 0 && y <= 2)
        : (y >= 7 && y <= 9);
    }
    /* pseudo-legal destinations (may leave own general in check) */
    function pseudoMoves(p, list, forAttack){
      var out = [];
      function add(x, y){
        if(x < 0 || y < 0 || x > 8 || y > 9) return;
        var q = at(list, x, y);
        if(!q || q.side !== p.side) out.push({x:x, y:y});
      }
      var x = p.x, y = p.y, i, q, screens;
      if(p.t === "R" || p.t === "C"){
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
          screens = 0;
          for(i = 1; i < 10; i++){
            var nx = x + d[0] * i, ny = y + d[1] * i;
            if(nx < 0 || ny < 0 || nx > 8 || ny > 9) break;
            q = at(list, nx, ny);
            if(p.t === "R"){
              if(!q) out.push({x:nx, y:ny});
              else{
                if(q.side !== p.side) out.push({x:nx, y:ny});
                break;
              }
            }else{
              if(!q){
                if(screens === 0) out.push({x:nx, y:ny});
              }else if(screens === 0){
                screens = 1;
              }else{
                if(q.side !== p.side) out.push({x:nx, y:ny});
                break;
              }
            }
          }
        });
      }else if(p.t === "N"){
        [[1,-2,0,-1],[-1,-2,0,-1],[1,2,0,1],[-1,2,0,1],
         [2,-1,1,0],[2,1,1,0],[-2,-1,-1,0],[-2,1,-1,0]]
        .forEach(function(m){
          if(!at(list, x + m[2], y + m[3]))
            add(x + m[0], y + m[1]);
        });
      }else if(p.t === "B"){
        [[2,-2],[2,2],[-2,-2],[-2,2]].forEach(function(m){
          var nx = x + m[0], ny = y + m[1];
          if(p.side === "b" && ny > 4) return;
          if(p.side === "r" && ny < 5) return;
          if(!at(list, x + m[0] / 2, y + m[1] / 2)) add(nx, ny);
        });
      }else if(p.t === "A"){
        [[1,-1],[1,1],[-1,-1],[-1,1]].forEach(function(m){
          if(inPalace(p.side, x + m[0], y + m[1]))
            add(x + m[0], y + m[1]);
        });
      }else if(p.t === "K"){
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(m){
          if(inPalace(p.side, x + m[0], y + m[1]))
            add(x + m[0], y + m[1]);
        });
        if(forAttack){
          /* flying generals: the generals may not face each
             other on an open file */
          var dir = p.side === "b" ? 1 : -1;
          for(i = 1; i < 10; i++){
            q = at(list, x, y + dir * i);
            if(q){
              if(q.t === "K" && q.side !== p.side)
                out.push({x:x, y:y + dir * i});
              break;
            }
          }
        }
      }else if(p.t === "P"){
        var fwd = p.side === "b" ? 1 : -1;
        add(x, y + fwd);
        var crossed = p.side === "b" ? y >= 5 : y <= 4;
        if(crossed){ add(x - 1, y); add(x + 1, y); }
      }
      return out;
    }
    function generalOf(side, list){
      var g = null;
      list.forEach(function(p){
        if(p.t === "K" && p.side === side) g = p;
      });
      return g;
    }
    function inCheck(side, list){
      var g = generalOf(side, list);
      if(!g) return true;
      return list.some(function(p){
        if(p.side === side) return false;
        return pseudoMoves(p, list, true).some(function(m){
          return m.x === g.x && m.y === g.y;
        });
      });
    }
    function legalMoves(p, list){
      return pseudoMoves(p, list, false).filter(function(m){
        /* the general is never captured in xiangqi: the game
           ends when a side has no legal move （将死/困毙）.
           Allowing K captures let the AI "eat the 帥" from a
           restored/edge position instead of checkmating
           （象棋AI违规， checklist 2026-12-31) */
        var dest = at(list, m.x, m.y);
        if(dest && dest.t === "K") return false;
        var next = list.filter(function(q){
          return q !== p && !(q.x === m.x && q.y === m.y);
        }).map(function(q){
          return {t:q.t, side:q.side, x:q.x, y:q.y};
        });
        next.push({t:p.t, side:p.side, x:m.x, y:m.y});
        return !inCheck(p.side, next);
      });
    }
    function anyLegal(side, list){
      return list.some(function(p){
        return p.side === side && legalMoves(p, list).length > 0;
      });
    }
    /* a restored record must be a position reachable in a
       real game; anything else (duplicate squares, missing
       or doubled generals, pieces where they can never
       stand, the side that just moved leaving the opponent
       general capturable) is discarded for a fresh game
       instead of letting the AI move illegally from it */
    function validPosition(list, sideToMove){
      if(!list || !list.length || list.length > 32) return false;
      if(sideToMove !== "r" && sideToMove !== "b") return false;
      var cap = {R:2, N:2, B:2, A:2, K:1, C:2, P:5};
      var seenSq = {}, counts = {};
      for(var i = 0; i < list.length; i++){
        var q = list[i];
        if(!q || !cap[q.t]) return false;
        if(q.side !== "r" && q.side !== "b") return false;
        if(q.x % 1 || q.y % 1 || q.x < 0 || q.x > 8
            || q.y < 0 || q.y > 9) return false;
        var sq = q.x + "," + q.y;
        if(seenSq[sq]) return false;
        seenSq[sq] = 1;
        var ck = q.side + q.t;
        counts[ck] = (counts[ck] || 0) + 1;
        if(counts[ck] > cap[q.t]) return false;
        if((q.t === "K" || q.t === "A")
            && !inPalace(q.side, q.x, q.y)) return false;
        if(q.t === "B" && (q.side === "b" ? q.y > 4 : q.y < 5))
          return false;
        if(q.t === "P" && (q.side === "b" ? q.y < 3 : q.y > 6))
          return false;
      }
      if(counts.rK !== 1 || counts.bK !== 1) return false;
      /* the side NOT to move just moved, and a legal move
         never leaves your own general en prise (including
         generals facing on an open file): if the mover is
         in check here, this position was never reached by
         legal play */
      var mover = sideToMove === "r" ? "b" : "r";
      if(inCheck(mover, list)) return false;
      return true;
    }
    function validMark(mk){
      return mk && mk.x % 1 === 0 && mk.y % 1 === 0
        && mk.x >= 0 && mk.x <= 8 && mk.y >= 0 && mk.y <= 9
        ? {x:mk.x, y:mk.y} : null;
    }
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && validPosition(pending.pieces,
          pending.turn || "r")){
        pieces = cloneList(pending.pieces);
        turn = pending.turn || "r";
        selected = null;
        over = !!pending.over || !anyLegal(turn, pieces);
        history = (pending.history || []).filter(function(h){
          return h && validPosition(h.pieces, h.turn);
        }).map(function(h){
          return {pieces:cloneList(h.pieces), turn:h.turn,
            lastFrom:validMark(h.lastFrom),
            lastTo:validMark(h.lastTo)};
        });
        lastFrom = validMark(pending.lastFrom);
        lastTo = validMark(pending.lastTo);
        pending = null;
      }else{
        pending = null;
        pieces = initial();
        turn = "r"; selected = null; over = false;
        history = []; lastFrom = null; lastTo = null;
      }
      syncBoardMode(box, mode);
      var rules = $("xqRules");
      if(rules) rules.textContent = mode === "ai"
        ? "你下 🔴 红棋先下，Sunny 下 ⚫ 黑棋。点自己的棋子，会显示能走的位置，再点位置走棋。把对方将（帥）困住、让对方无棋可走的人获胜。"
        : "两个人轮流下：🔴 红棋先下。点自己的棋子，会显示能走的位置，再点位置走棋。把对方将（帥）困住、让对方无棋可走的人获胜。";
      draw();
      if(over) paint("🏁 这一局下完啦，点「重新开始」再来一局！");
      else paint();
      maybeAi();
    }
    box.__sunnySave = function(){
      return {pieces:pieces, turn:turn, over:over,
        history:history, lastFrom:lastFrom, lastTo:lastTo,
        mode:mode, slots:modeSlots};
    };
    bindBoardMode(box, function(m){
      switchBoardMode(box, mode, modeSlots, m,
        function(nm, slot){ mode = nm; pending = slot; setup(); });
    });
    function paint(msg){
      var el = $("xqStatus");
      if(!el) return;
      el.textContent = msg || (mode === "ai" && turn === "b"
        ? "🤖 Sunny 想一想…"
        : "轮到 " + (turn === "r" ? "🔴 红棋" : "⚫ 黑棋")
          + " 下啦！"
          + (selected ? "点有圆点的位置走棋。" : "点自己的棋子。"));
    }
    function draw(){
      ctx2.fillStyle = "#f3d9a4";
      ctx2.fillRect(0, 0, 720, 795);
      ctx2.strokeStyle = "#8a6d3b";
      ctx2.lineWidth = 2;
      var i;
      for(i = 0; i < 10; i++){
        ctx2.beginPath();
        ctx2.moveTo(px(0), py(i));
        ctx2.lineTo(px(8), py(i));
        ctx2.stroke();
      }
      for(i = 0; i < 9; i++){
        ctx2.beginPath();
        if(i === 0 || i === 8){
          ctx2.moveTo(px(i), py(0));
          ctx2.lineTo(px(i), py(9));
        }else{
          ctx2.moveTo(px(i), py(0));
          ctx2.lineTo(px(i), py(4));
          ctx2.moveTo(px(i), py(5));
          ctx2.lineTo(px(i), py(9));
        }
        ctx2.stroke();
      }
      /* palace diagonals */
      [[3,0,5,2],[5,0,3,2],[3,7,5,9],[5,7,3,9]].forEach(function(l){
        ctx2.beginPath();
        ctx2.moveTo(px(l[0]), py(l[1]));
        ctx2.lineTo(px(l[2]), py(l[3]));
        ctx2.stroke();
      });
      ctx2.fillStyle = "#8a6d3b";
      ctx2.font = "bold 44px serif";
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText("楚 河", px(2), (py(4) + py(5)) / 2);
      ctx2.fillText("汉 界", px(6), (py(4) + py(5)) / 2);
      if(selected && !over){
        legalMoves(selected, pieces).forEach(function(m){
          ctx2.fillStyle = "rgba(46,204,113,.85)";
          ctx2.beginPath();
          ctx2.arc(px(m.x), py(m.y), 13, 0, Math.PI * 2);
          ctx2.fill();
          ctx2.strokeStyle = "#25304d";
          ctx2.lineWidth = 2;
          ctx2.stroke();
        });
      }
      pieces.forEach(function(p){
        var cx = px(p.x), cy = py(p.y);
        ctx2.beginPath();
        ctx2.arc(cx, cy, 33, 0, Math.PI * 2);
        ctx2.fillStyle = "#fff8e7";
        ctx2.fill();
        ctx2.strokeStyle = p.side === "r" ? "#d63031" : "#25304d";
        ctx2.lineWidth = p === selected ? 7 : 4;
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.arc(cx, cy, 26, 0, Math.PI * 2);
        ctx2.lineWidth = 2;
        ctx2.stroke();
        ctx2.fillStyle = p.side === "r" ? "#d63031" : "#25304d";
        ctx2.font = "bold 36px serif";
        ctx2.fillText(CHARS[p.side][p.t], cx, cy + 2);
      });
      if(lastTo){
        ctx2.strokeStyle = "#e84393";
        ctx2.lineWidth = 4;
        ctx2.strokeRect(px(lastTo.x) - 38, py(lastTo.y) - 38, 76, 76);
      }
    }
    function cloneList(list){
      return list.map(function(p){
        return {t:p.t, side:p.side, x:p.x, y:p.y};
      });
    }
    function applyTo(list, piece, m){
      var next = list.filter(function(q){
        return q !== piece && !(q.x === m.x && q.y === m.y);
      }).map(function(q){
        return {t:q.t, side:q.side, x:q.x, y:q.y};
      });
      next.push({t:piece.t, side:piece.side, x:m.x, y:m.y});
      return next;
    }
    /* Sunny 黑棋: material + pawn advance, 2-ply (own move,
       then 红棋's best reply) over the 14 best first moves. */
    function evalList(list){
      var V = {R:600, N:270, C:300, B:120, A:120, K:100000,
        P:60};
      var sc = 0;
      list.forEach(function(p){
        var v = V[p.t];
        if(p.t === "P"){
          var crossed = p.side === "b" ? p.y >= 5 : p.y <= 4;
          if(crossed) v += 70;
          v += (p.side === "b" ? p.y : 9 - p.y) * 4;
        }
        if(p.t === "N" || p.t === "C")
          v += (4 - Math.abs(p.x - 4)) * 3;
        sc += p.side === "b" ? v : -v;
      });
      return sc;
    }
    function allMoves(side, list){
      var out = [];
      list.forEach(function(p){
        if(p.side !== side) return;
        legalMoves(p, list).forEach(function(m){
          out.push({piece:p, m:m});
        });
      });
      return out;
    }
    function aiChoose(){
      var moves = allMoves("b", pieces);
      if(!moves.length) return null;
      moves.forEach(function(mv){
        mv.next = applyTo(pieces, mv.piece, mv.m);
        mv.score = evalList(mv.next)
          + (inCheck("r", mv.next) ? 40 : 0)
          + Math.random() * 6;
      });
      /* 象棋AI炮违规 (checklist 2026-12-31 复跑, twice): on
         move one Sunny's cannon captured the red horse on
         the back rank. That capture is in fact legal — the
         red cannon is exactly one screen （炮架子） between
         them, which is how a cannon captures — but it trades
         cannon for horse into the rook recapture, and to a
         child (and a checklist tester) it reads as the cannon
         jumping a whole file illegally. Sunny no longer makes
         a losing defended capture like that (attacker worth
         more than the victim, destination defended) when any
         other move exists; the status line also explains the
         one-screen rule whenever a cannon does capture. */
      if(!inCheck("b", pieces)){
        var VAL = {R:600, N:270, C:300, B:120, A:120, K:100000,
          P:60};
        var kept = moves.filter(function(mv){
          var victim = at(pieces, mv.m.x, mv.m.y);
          if(!victim || VAL[mv.piece.t] <= VAL[victim.t])
            return true;
          var defended = mv.next.some(function(q){
            return q.side === "r" && q.t !== "K"
              && pseudoMoves(q, mv.next, true).some(function(m){
                return m.x === mv.m.x && m.y === mv.m.y;
              });
          });
          return !defended;
        });
        if(kept.length) moves = kept;
      }
      moves.sort(function(a, b){ return b.score - a.score; });
      var best = moves[0], bestScore = -1e18;
      moves.slice(0, 14).forEach(function(mv){
        var replies = allMoves("r", mv.next);
        var worst = mv.score;
        if(!replies.length) worst = 1e9; /* 红棋无棋可走 */
        replies.forEach(function(rp){
          var v = evalList(applyTo(mv.next, rp.piece, rp.m));
          if(v < worst) worst = v;
        });
        if(worst > bestScore){ bestScore = worst; best = mv; }
      });
      return best;
    }
    function doMove(piece, x, y){
      /* last line of defence （象棋AI违规）: no caller -- human
         tap, AI timer, restored record -- may move a piece
         that is not on the board, move out of turn, capture
         the general, or play a move legalMoves rejects */
      if(over || !piece || pieces.indexOf(piece) < 0
          || piece.side !== turn) return false;
      var destOk = legalMoves(piece, pieces).some(function(m){
        return m.x === x && m.y === y;
      });
      if(!destOk) return false;
      var target = at(pieces, x, y);
      if(target && target.t === "K") return false;
      /* independent cannon/rook path check （象棋AI炮违规）,
         counted from scratch here rather than trusting
         pseudoMoves: a cannon captures over exactly one
         screen and moves over none; a rook's path is clear.
         Even if move generation regresses, an illegal cannon
         capture can never be played. */
      if(piece.t === "C" || piece.t === "R"){
        if(piece.x !== x && piece.y !== y) return false;
        var sx = Math.sign(x - piece.x),
          sy = Math.sign(y - piece.y), screens = 0,
          cx = piece.x + sx, cy = piece.y + sy;
        while(cx !== x || cy !== y){
          if(at(pieces, cx, cy)) screens++;
          cx += sx; cy += sy;
        }
        if(piece.t === "C"
            && screens !== (target ? 1 : 0)) return false;
        if(piece.t === "R" && screens !== 0) return false;
      }
      var moverT = piece.t;
      history.push({pieces:cloneList(pieces), turn:turn,
        lastFrom:lastFrom, lastTo:lastTo});
      lastFrom = {x:piece.x, y:piece.y};
      lastTo = {x:x, y:y};
      pieces = pieces.filter(function(p){ return p !== target; });
      piece.x = x; piece.y = y;
      selected = null;
      turn = turn === "r" ? "b" : "r";
      ding();
      draw();
      if(!anyLegal(turn, pieces)){
        over = true;
        var winner = turn === "r" ? "⚫ 黑棋" : "🔴 红棋";
        paint("🎉 " + (turn === "r" ? "🔴 红棋" : "⚫ 黑棋")
          + " 无棋可走，" + winner + " 赢啦！"
          + (mode === "ai"
              ? (winner === "🔴 红棋" ? "你赢了 Sunny！"
                 : "Sunny 赢啦，再来一局！") : ""));
        confetti(120);
        speakZh(turn === "r" ? "黑棋赢啦！" : "红棋赢啦！", 0.95);
      }else if(inCheck(turn, pieces)){
        paint("⚔️ 将军！" + (turn === "r" ? "🔴 红棋" : "⚫ 黑棋")
          + " 快想办法应将！");
        speakZh("将军！", 0.95);
        maybeAi();
      }else{
        paint(target
          ? "💥 吃掉对方的" + CHARS[target.side][target.t]
            + "！" + (moverT === "C"
                ? "炮吃子要隔一个棋子（炮架子），刚才正好隔一子。"
                : "")
            + (mode === "ai" && turn === "b"
                ? "Sunny 想一想…"
                : "轮到 " + (turn === "r" ? "🔴 红棋" : "⚫ 黑棋")
                  + " 下啦！")
          : undefined);
        maybeAi();
      }
      return true;
    }
    function maybeAi(){
      if(mode !== "ai" || over || turn !== "b" || aiTimer) return;
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== "b") return;
        var mv = aiChoose();
        /* re-validate against the live board before playing:
           if the chosen move is somehow no longer legal,
           choose again once; never play an illegal move and
           never stall with black to move */
        if(mv && !doMove(mv.piece, mv.m.x, mv.m.y)){
          mv = aiChoose();
          if(mv) doMove(mv.piece, mv.m.x, mv.m.y);
        }
        if(!over && turn === "b"){
          if(!anyLegal("b", pieces)){
            over = true; selected = null; draw();
            paint("🎉 ⚫ 黑棋 无棋可走，🔴 红棋 赢啦！你赢了 Sunny！");
          }else paint();
        }
      }, 560);
    }
    canvas.addEventListener("click", function(ev){
      if(over) return;
      if(mode === "ai" && turn === "b") return;
      var r = canvas.getBoundingClientRect();
      if(!r.width) return;
      var cx = (ev.clientX - r.left) * 720 / r.width;
      var cy = (ev.clientY - r.top) * 795 / r.height;
      var x = Math.round((cx - M) / STEP);
      var y = Math.round((cy - M) / STEP);
      if(x < 0 || y < 0 || x > 8 || y > 9) return;
      var target = at(pieces, x, y);
      if(selected){
        var ok = legalMoves(selected, pieces).some(function(m){
          return m.x === x && m.y === y;
        });
        if(ok){ doMove(selected, x, y); return; }
      }
      if(target && target.side === turn){
        selected = target;
        ding(); draw(); paint();
      }else{
        selected = null;
        sillySound(); draw(); paint();
      }
    });
    $("xqUndo").addEventListener("click", function(){
      /* undoing while Sunny is thinking cancels its move
         instead of being silently ignored; in 人机 mode one
         undo takes back a full round （人+机） and always
         lands on red to move -- landing on black with no AI
         timer used to stall the game （象棋AI违规/卡住） */
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      var prev = history.pop();
      if(!prev) return;
      if(mode === "ai"){
        while(prev.turn === "b" && history.length)
          prev = history.pop();
      }
      pieces = prev.pieces;
      turn = prev.turn;
      lastFrom = prev.lastFrom; lastTo = prev.lastTo;
      selected = null; over = false;
      ding(); draw(); paint();
      maybeAi();
    });
    $("xqResign").addEventListener("click", function(){
      if(over) return;
      if(mode === "ai" && turn === "b") return;
      over = true;
      selected = null;
      paint("🏳️ " + (turn === "r" ? "🔴 红棋" : "⚫ 黑棋")
        + " 认输啦，" + (turn === "r" ? "⚫ 黑棋" : "🔴 红棋")
        + " 赢啦！");
      draw();
      confetti(90);
      speakZh(turn === "r" ? "黑棋赢啦！" : "红棋赢啦！", 0.95);
    });
    $("xqAgain").addEventListener("click", function(){
      ding(); setup();
    });
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  /* 飞行棋： dice race, 人机 (Sunny 蓝飞机自动掷骰)
     or two players */
  initFlightGame = function initFlightGame(box, saved){
    var FINISH = 30;
    var STAR = {5:3, 14:3, 23:3};
    var SWIRL = {9:-3, 19:-3};
    var pos, turn, over, dice;
    var mode = (saved && saved.mode === "duo") ? "duo" : "ai";
    var aiTimer = null;
    var pending = saved || null;
    var modeSlots = boardModeSlots(saved);
    var DICE_FACE = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    function setup(){
      if(aiTimer){ clearTimeout(aiTimer); aiTimer = null; }
      if(pending && pending.pos && pending.pos.length === 2){
        pos = pending.pos;
        turn = pending.turn || 0;
        over = !!pending.over;
        dice = pending.dice || 0;
        pending = null;
        render(over
          ? "🎉 " + (pos[0] >= FINISH ? "🔴 红飞机" : "🔵 蓝飞机")
            + " 到达终点，赢啦！点「重新开始」再来一局！"
          : undefined);
      }else{
        pending = null;
        pos = [0, 0]; turn = 0; over = false; dice = 0;
        render();
      }
      maybeAi();
    }
    box.__sunnySave = function(){
      return {pos:pos, turn:turn, over:over, dice:dice,
        mode:mode, slots:modeSlots};
    };
    function maybeAi(){
      if(mode !== "ai" || over || turn !== 1) return;
      aiTimer = setTimeout(function(){
        aiTimer = null;
        if(mode !== "ai" || over || turn !== 1) return;
        roll(true);
      }, 750);
    }
    function cellHTML(n){
      var marks = "";
      if(pos[0] === n) marks += "🔴";
      if(pos[1] === n) marks += "🔵";
      var icon = n === FINISH ? "🏁"
        : STAR[n] ? "⭐" : SWIRL[n] ? "🌀" : "";
      return '<div class="flight-cell'
        + (n === FINISH ? " finish" : "") + '">'
        + '<span class="flight-num">' + n + "</span>"
        + '<span class="flight-icon">' + icon + "</span>"
        + '<span class="flight-tokens">' + marks + "</span></div>";
    }
    function render(msg){
      var rows = [];
      for(var row = 0; row < 5; row++){
        var cells = [];
        for(var col = 0; col < 6; col++){
          var n = row % 2 === 0
            ? row * 6 + col + 1
            : row * 6 + (6 - col);
          cells.push(cellHTML(n));
        }
        rows.push(cells.join(""));
      }
      box.innerHTML = boardModeHTML(mode)
        + '<p class="game-status" id="flightStatus">'
        + (msg || ("轮到 " + (turn === 0 ? "🔴 红飞机" : "🔵 蓝飞机")
          + " 掷骰子啦！"))
        + "<br>🔴 在第 " + pos[0] + " 格 · 🔵 在第 " + pos[1]
        + " 格" + (dice ? " · 骰子 " + DICE_FACE[dice] : "")
        + "</p>"
        + '<div class="flight-track" aria-label="飞行棋棋盘">'
        + rows.join("") + "</div>"
        + '<div class="action-row">'
        + '<button type="button" class="btn big primary"'
        + ' id="flightRoll"' + (over ? " disabled" : "")
        + ">🎲 掷骰子</button>"
        + '<button type="button" class="btn big" id="flightAgain">'
        + "🔁 重新开始</button></div>"
        + '<p class="game-rules">'
        + (mode === "ai"
            ? "你开 🔴 红飞机先飞，Sunny 开 🔵 蓝飞机自动掷骰子。"
            : "两个人轮流掷骰子：🔴 红飞机先飞。")
        + "踩到 ⭐ 前进 3 格，踩到 🌀 后退 3 格；"
        + "落到对方飞机上，对方要回到起点；"
        + "掷到 6 可以再掷一次；正好到达 🏁 第 30 格获胜，"
        + "走过头要往回退。</p>";
      bindBoardMode(box, function(m){
      switchBoardMode(box, mode, modeSlots, m,
        function(nm, slot){ mode = nm; pending = slot; setup(); });
    });
      $("flightRoll").addEventListener("click", function(){
        roll(false);
      });
      $("flightAgain").addEventListener("click", function(){
        ding(); setup();
      });
    }
    function roll(byAi){
      if(over) return;
      if(mode === "ai" && !byAi && turn === 1) return;
      dice = ri(1, 6);
      var me = turn, foe = turn === 0 ? 1 : 0;
      var name = me === 0 ? "🔴 红飞机" : "🔵 蓝飞机";
      var next = pos[me] + dice;
      var note = name + " 掷到 " + dice + "，";
      if(next > FINISH){
        next = FINISH - (next - FINISH);
        note += "走过头啦，往回退到第 " + next + " 格！";
      }else if(next === FINISH){
        pos[me] = FINISH;
        over = true;
        ding();
        render("🎉 " + note + "正好到达终点，" + name + " 赢啦！"
          + (mode === "ai"
              ? (me === 0 ? "你赢了 Sunny！" : "Sunny 赢啦，再来一局！")
              : ""));
        confetti(120);
        speakZh(me === 0 ? "红飞机赢啦！" : "蓝飞机赢啦！", 0.95);
        return;
      }else{
        note += "飞到第 " + next + " 格";
        if(STAR[next]){
          next = Math.min(FINISH - 1, next + STAR[next]);
          note += "，踩到星星，前进到第 " + next + " 格";
        }else if(SWIRL[next]){
          next = Math.max(0, next + SWIRL[next]);
          note += "，踩到漩涡，后退到第 " + next + " 格";
        }
        note += "！";
      }
      pos[me] = next;
      if(next > 0 && next === pos[foe]){
        pos[foe] = 0;
        note += "💥 把对方撞回起点啦！";
      }
      ding();
      if(dice === 6){
        render(note + "掷到 6，" + name + " 再掷一次！");
      }else{
        turn = foe;
        render(note + (mode === "ai" && turn === 1
          ? "Sunny 掷骰子…"
          : "轮到 " + (turn === 0 ? "🔴 红飞机" : "🔵 蓝飞机")
            + "。"));
      }
      maybeAi();
    }
    setup();
    return function(){
      if(aiTimer) clearTimeout(aiTimer);
    };
  };

  }
})(window.SunnyScope);
