/* Kids English AI Tutor — 动画片 Cartoons column.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){
  var RELAX_CARTOONS = [
    {ico:"🐷", title:"小猪佩奇（英文版）", platform:"哔哩哔哩番剧",
     desc:"佩奇一家的快乐生活，顺便听英语",
     url:"https://www.bilibili.com/en/bangumi/play/ss48296"},
    {ico:"🐶", title:"汪汪队立大功", platform:"哔哩哔哩番剧",
     desc:"狗狗救援队出发，中文配音",
     url:"https://www.bilibili.com/en/bangumi/play/ep479598"},
    {ico:"👦", title:"新大头儿子和小头爸爸", platform:"CCTV少儿",
     desc:"央视少儿官方频道",
     url:"https://www.youtube.com/watch?v=aJibIvz70T4"},
    {ico:"📺", title:"央视网亲子动画", platform:"央视网",
     desc:"很多经典动画，正版免费看",
     url:"https://donghua.cctv.com/special/qzdhzt/shouye/"}
  ];
  /* ---------- home cartoons （家里动画） ----------
     Streams the family's cartoon library from the Raspberry Pi
     (nginx autoindex JSON at cartoon.seancartoon.dpdns.org).
     Only folders and mp4/webm/mkv videos are listed. Browsing
     and watching run on the same star-earned countdown as the
     games (10 stars = 1 minute, long-lived bank, no daily cap):
     when time runs
     out, lockRelax pauses the video and locks the module.
     Audio tracks: the Pi may expose /api/tracks?file=<rel path>
     listing the file's audio streams; picking one reloads the
     video from /api/play?file=...&audio=<index> (ffmpeg on the
     Pi) near the same position. No tracks API -> direct play.
     The picked track's language is remembered (this device) and
     re-applied to later episodes. When an episode ends, the
     next video in the same folder (natural sort: 2 before 10)
     auto-plays; a 下一集 button does the same by hand, and the
     last episode says so instead.

     Login gate: only a registered, approved account may browse
     or play. The page exchanges the account token at
     POST /api/token for a short-lived, cartoon-only play token,
     then uses only that play token ("?token=<play-token>") for
     the directory listing, /api/tracks, video files and
     /api/play. The account token itself never goes in a URL,
     where Pi/nginx logs or a copied link would capture a
     reusable account credential. This fails closed: no play
     token, no listing and no playback, and requests are never
     retried without a token.
     The exchange is a CORS simple request on purpose: the
     account token rides in a text/plain body (the Pi reads it
     from the body when no Authorization header is present),
     with no custom headers, so the browser sends no OPTIONS
     preflight — the Pi's auth gate answers preflights 401,
     which used to block the exchange before it was sent.
     Listing/tracks/video likewise use only the play-token
     query parameter, so nothing in this flow preflights. */
  var CARTOON_BASE = "https://cartoon.seancartoon.dpdns.org/";
  /* Warm DNS/TLS to the Pi tunnel before the child picks an
     episode, so the first video byte is not also paying the
     connection setup. Two hints: plain for the <video> media
     fetch, crossorigin for the CORS listing/tracks fetches. */
  /* iOS Safari is far stricter than Android Chrome about
     video: it only plays H.264 (+AAC/MP3/AC-3) in MP4/MOV
     or HLS. MKV and WebM (VP8/VP9/Opus) containers, and
     DTS/TrueHD/FLAC audio inside an MP4, simply do not
     play — those files must go through the Pi stream
     (/api/play), which at least re-encodes audio to AAC.
     It also refuses unmuted play() outside a user gesture,
     so an async start (tracks lookup / token exchange /
     auto-next episode) can be rejected with
     NotAllowedError; the player then shows a big tap-to-
     play button instead of a silent black box. */
  var CARTOON_IOS = /iPhone|iPad|iPod/i.test(navigator.userAgent || "")
    || (navigator.platform === "MacIntel"
        && navigator.maxTouchPoints > 1); /* iPadOS desktop UA */
  function cartoonNeedsStream(name){
    if(/\.mkv$/i.test(name)) return true;
    if(/\.webm$/i.test(name)){
      try{
        var probe = document.createElement("video");
        return !probe.canPlayType('video/webm; codecs="vp9, opus"')
          && !probe.canPlayType('video/webm; codecs="vp8, vorbis"');
      }catch(e){ return CARTOON_IOS; }
    }
    return false;
  }
  /* Audio codec the direct file would play, per the Pi
     tracks list: on iOS anything but AAC/MP3/AC-3/E-AC-3/
     ALAC (DTS, TrueHD, FLAC, Opus, Vorbis...) is silent or
     unplayable, so route it through the Pi stream instead. */
  function cartoonIosBadAudio(tracks, pick){
    if(!CARTOON_IOS || !tracks.length) return false;
    var t = tracks[pick >= 0 ? pick : 0];
    var c = String((t && t.codec) || "").toLowerCase();
    return !!c && !/^(aac|mp3|ac3|eac3|alac|mp4a)/.test(c);
  }
  function cartoonPreconnect(){
    [false, true].forEach(function(cors){
      var id = cors ? "cartoonPreconnectCors" : "cartoonPreconnect";
      if(document.getElementById(id)) return;
      var l = document.createElement("link");
      l.id = id; l.rel = "preconnect"; l.href = CARTOON_BASE;
      if(cors) l.crossOrigin = "anonymous";
      document.head.appendChild(l);
    });
  }
  function cartoonToken(){
    return (typeof auth !== "undefined" && auth && auth.token
      && !authExpired) ? String(auth.token) : "";
  }
  var cartoonPlayToken = "";   /* short-lived, cartoon-only */
  var cartoonPlayTokenExp = 0;
  var cartoonPlayTokenFor = ""; /* account the token was minted for */
  function cartoonAccountKey(){
    return (typeof auth !== "undefined" && auth && auth.username)
      ? String(auth.username).toLowerCase() : "";
  }
  function cartoonPlayTokenFresh(){
    return !!cartoonPlayToken
      && cartoonPlayTokenFor === cartoonAccountKey()
      && Date.now() < cartoonPlayTokenExp - 60000;
  }
  function clearCartoonPlayToken(){
    cartoonPlayToken = "";
    cartoonPlayTokenExp = 0;
    cartoonPlayTokenFor = "";
  }
  function cartoonWithToken(url){
    if(!cartoonPlayToken) return url;
    return url + (url.indexOf("?") > -1 ? "&" : "?")
      + "token=" + encodeURIComponent(cartoonPlayToken);
  }
  /* Exchange the account token for a play token. Fails closed:
     a 401/403 sends the family to login, and any other failure
     (Pi down, timeout, or the browser blocking the exchange)
     rejects so the caller shows the cannot-connect screen.
     Nothing is ever fetched or played without a play token. */
  function ensureCartoonPlayToken(){
    if(!cartoonToken()){
      clearCartoonPlayToken();
      paintCartoonLogin();
      return Promise.reject(new Error("login required"));
    }
    if(cartoonPlayTokenFresh())
      return Promise.resolve(cartoonPlayToken);
    clearCartoonPlayToken();
    var forAccount = cartoonAccountKey();
    /* Simple request: POST + text/plain body, no Authorization
       or other custom headers, so no CORS preflight. The Pi
       takes the account token from the body. */
    var opts = {method: "POST", cache: "no-store",
      headers: {"Content-Type": "text/plain"},
      body: cartoonToken()};
    var timer = null;
    if(window.AbortController){
      var ctl = new AbortController();
      opts.signal = ctl.signal;
      timer = setTimeout(function(){ ctl.abort(); }, 8000);
    }
    return fetch(CARTOON_BASE + "api/token", opts)
      .then(function(r){
        if(timer) clearTimeout(timer);
        if(r.status === 401 || r.status === 403){
          paintCartoonLogin(); throw new Error("login required");
        }
        if(!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      }).then(function(data){
        var token = String((data && data.token) || "");
        if(!token) throw new Error("no play token");
        if(cartoonAccountKey() !== forAccount)
          throw new Error("account changed");
        var ttl = Number(data && (data.expires_in || data.ttl)) || 7200;
        cartoonPlayToken = token;
        cartoonPlayTokenFor = forAccount;
        cartoonPlayTokenExp = Date.now() + ttl * 1000;
        return cartoonPlayToken;
      }).catch(function(err){
        if(timer) clearTimeout(timer);
        throw err;
      });
  }
  /* GET a Pi URL with the play token in the query string (a
     simple request: no Authorization header, so no CORS
     preflight). If the Pi rejects the token — a readable
     401/403, or a browser-level rejection because the Pi's
     401 carries no CORS headers — mint a fresh token and
     retry exactly once before giving up. */
  function cartoonFetch(url, opts, retried){
    opts = opts || {};
    var fetched = false;
    return ensureCartoonPlayToken().then(function(){
      var req = {cache: "no-store"};
      if(opts.signal) req.signal = opts.signal;
      fetched = true;
      return fetch(cartoonWithToken(url), req);
    }).then(function(r){
      if((r.status === 401 || r.status === 403) && !retried){
        clearCartoonPlayToken();
        return cartoonFetch(url, opts, true);
      }
      return r;
    }).catch(function(err){
      if(err && err.message === "login required") throw err;
      if(opts.signal && opts.signal.aborted) throw err;
      if(fetched && !retried){
        clearCartoonPlayToken();
        return cartoonFetch(url, opts, true);
      }
      throw err;
    });
  }
  function paintCartoonLogin(){
    clearFlow(); cancelSpeech(); relaxCleanup();
    setPhase("home"); setScene("home"); paintSubjectChrome();
    setBubble("家里动画 🔒", "登录注册账号后才能看哦！");
    speakZh("家里动画要登录注册账号后才能看哦！", 0.95);
    main.innerHTML =
      '<section class="panel relax-game" aria-label="家里动画需要登录">'
      + '<div class="q-head"><span class="stage-tag">📺 家里动画</span>'
      + '<button type="button" class="btn" id="cartoonHomeBtn">'
      + "⬅ 回动画片</button></div>"
      + '<p class="cartoon-msg">🔒 家里动画只对注册账号开放。</p>'
      + '<p class="sub" style="text-align:center">请家长先登录已批准的'
      + "账号，再回来选动画片。</p>"
      + '<div class="action-row"><button type="button" '
      + 'class="btn primary big" id="cartoonLoginBtn">👨‍👩‍👧 去登录</button>'
      + "</div></section>";
    $("cartoonHomeBtn").addEventListener("click", function(){
      ding(); renderRelaxHome();
    });
    $("cartoonLoginBtn").addEventListener("click", function(){
      ding(); renderLogin("家里动画只对注册账号开放，请先登录。");
    });
  }
  var cartoonPath = [];    /* decoded folder names, [] = root */
  var cartoonEntries = []; /* entries in the folder on screen */
  var cartoonReq = 0;      /* drops stale listing responses */
  /* Preferred audio language ("zh", "en", ...), or "#<n>" for
     the n-th track when the file carries no language tag. */
  var cartoonAudioPref = "";
  try{
    cartoonAudioPref = window.localStorage
      .getItem("sunny-cartoon-audio-lang") || "";
  }catch(e){}
  cartoonLangKey = function cartoonLangKey(t){
    var lang = String((t && (t.lang || t.language
      || t.language_code)) || "").toLowerCase();
    var canon = {chi: "zh", zho: "zh", zh: "zh", cn: "zh",
      "zh-cn": "zh", "zh-tw": "zh", "zh-hk": "zh",
      eng: "en", en: "en", jpn: "ja", ja: "ja",
      kor: "ko", ko: "ko", fra: "fr", fre: "fr", fr: "fr",
      deu: "de", ger: "de", de: "de", spa: "es", es: "es",
      rus: "ru", ru: "ru", ita: "it", it: "it"};
    if(canon[lang]) return canon[lang];
    var title = String((t && (t.title || t.name || t.label))
      || "").toLowerCase();
    if(/中文|国语|普通话|chinese|mandarin/.test(title)) return "zh";
    if(/英文|英语|english/.test(title)) return "en";
    if(/日文|日语|japanese/.test(title)) return "ja";
    if(/韩文|韩语|korean/.test(title)) return "ko";
    return "";
  };

  cartoonLangName = function cartoonLangName(key){
    var names = {zh: "中文", en: "英文", ja: "日文", ko: "韩文",
      fr: "法文", de: "德文", es: "西班牙文", ru: "俄文",
      it: "意大利文"};
    return names[key] || "";
  };

  cartoonURL = function cartoonURL(path){
    return CARTOON_BASE + path.map(function(s){
      return encodeURIComponent(s);
    }).join("/") + (path.length ? "/" : "");
  };

  fmtSize = function fmtSize(n){
    if(!isFinite(n) || n <= 0) return "";
    if(n >= 1073741824) return (n / 1073741824).toFixed(1) + " GB";
    return Math.max(1, Math.round(n / 1048576)) + " MB";
  };

  stopCartoonVideo = function stopCartoonVideo(){
    document.body.classList.remove("cartoon-playing");
    var v = document.getElementById("cartoonVideo");
    if(v){
      try{ v.pause(); v.removeAttribute("src"); v.load(); }catch(e){}
    }
  };

  openCartoonBrowser = function openCartoonBrowser(){
    cartoonPreconnect();
    if(!cartoonToken()){ paintCartoonLogin(); return; }
    if(relaxRemainingSec() <= 0){ lockRelax(); return; }
    clearFlow(); cancelSpeech(); relaxCleanup();
    setPhase("home");
    setScene("home");
    paintSubjectChrome();
    cartoonPath = [];
    setBubble("家里动画 📺", "选一集动画片看吧！");
    speakZh("家里动画！选一集动画片看吧！", 0.95);
    main.innerHTML =
      '<section class="panel relax-game" aria-label="家里动画">'
      + '<div class="q-head"><span class="stage-tag">📺 家里动画</span>'
      + '<span class="stage-tag relax-clock-tag">剩余 '
      + '<span class="relax-clock">⏰ ' + fmtClock(relaxRemainingSec())
      + "</span></span>"
      + '<button type="button" class="btn" id="cartoonHomeBtn">'
      + "⬅ 回动画片</button></div>"
      + '<div id="cartoonBox"></div></section>';
    $("cartoonHomeBtn").addEventListener("click", function(){
      ding(); renderRelaxHome();
    });
    loadCartoonFolder();
    startRelaxTimer();
  };

  cartoonCrumb = function cartoonCrumb(){
    return cartoonPath.length ? cartoonPath.join(" / ") : "全部动画";
  };

  cartoonPathBarHTML = function cartoonPathBarHTML(){
    return '<div class="cartoon-path">'
      + (cartoonPath.length
          ? '<button type="button" class="btn" id="cartoonUpBtn">'
            + "⬆ 返回上级</button>"
          : "")
      + '<span class="cartoon-crumb">📁 ' + esc(cartoonCrumb())
      + "</span></div>";
  };

  bindCartoonUp = function bindCartoonUp(){
    var up = $("cartoonUpBtn");
    if(up) up.addEventListener("click", function(){
      ding();
      cartoonPath.pop();
      loadCartoonFolder();
    });
  };

  loadCartoonFolder = function loadCartoonFolder(){
    var box = $("cartoonBox");
    if(!box) return;
    var req = ++cartoonReq;
    box.innerHTML = cartoonPathBarHTML()
      + '<p class="cartoon-msg">⏳ 正在打开动画柜…</p>';
    bindCartoonUp();
    if(!window.fetch){ paintCartoonError(box); return; }
    cartoonFetch(cartoonURL(cartoonPath))
      .then(function(r){
        if(r.status === 401 || r.status === 403){
          paintCartoonLogin(); throw new Error("login required");
        }
        if(!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function(list){
        if(req !== cartoonReq || !$("cartoonBox")) return;
        cartoonEntries = (Array.isArray(list) ? list : [])
          .filter(function(e){
            if(!e || !e.name) return false;
            if(e.type === "directory") return true;
            return e.type === "file"
              && /\.(mp4|webm|mkv)$/i.test(e.name);
          })
          .sort(function(a, b){
            var da = a.type === "directory", db = b.type === "directory";
            if(da !== db) return da ? -1 : 1;
            return a.name.localeCompare(b.name, undefined,
              {numeric: true, sensitivity: "base"});
          });
        paintCartoonList(box);
      })
      .catch(function(err){
        if(req !== cartoonReq || !$("cartoonBox")) return;
        if(err && err.message === "login required") return;
        paintCartoonError(box);
      });
  };

  paintCartoonError = function paintCartoonError(box){
    box.innerHTML = cartoonPathBarHTML()
      + '<p class="cartoon-msg">😢 连不上家里的动画柜。</p>'
      + '<p class="sub" style="text-align:center">请家长看看树莓派'
      + "开着没、家里的网络通不通，再试一次。</p>"
      + '<div class="action-row"><button type="button" '
      + 'class="btn primary big" id="cartoonRetryBtn">🔁 再试一次</button>'
      + "</div>";
    bindCartoonUp();
    $("cartoonRetryBtn").addEventListener("click", function(){
      ding();
      clearCartoonPlayToken();
      loadCartoonFolder();
    });
  };

  paintCartoonList = function paintCartoonList(box){
    var rows = cartoonEntries.map(function(e, i){
      var isDir = e.type === "directory";
      var label = isDir ? e.name
        : e.name.replace(/\.(mp4|webm|mkv)$/i, "");
      return '<button type="button" class="lesson-row cartoon-row" '
        + 'data-cartoon-i="' + i + '">'
        + '<span class="row-ico" aria-hidden="true">'
        + (isDir ? "📁" : "🎬") + "</span>"
        + '<span class="row-title">' + esc(label) + "</span>"
        + (!isDir && fmtSize(e.size)
            ? '<span class="cartoon-size">' + fmtSize(e.size) + "</span>"
            : "")
        + '<span class="row-go" aria-hidden="true">▶</span></button>';
    }).join("");
    box.innerHTML = cartoonPathBarHTML()
      + (rows
          ? '<div class="cartoon-list">' + rows + "</div>"
          : '<p class="cartoon-msg">这里还没有动画哦，'
            + "返回上级看看吧。</p>");
    bindCartoonUp();
    Array.prototype.forEach.call(
      box.querySelectorAll("[data-cartoon-i]"), function(btn){
        btn.addEventListener("click", function(){
          var e = cartoonEntries[
            parseInt(btn.getAttribute("data-cartoon-i"), 10)];
          if(!e) return;
          ding();
          if(e.type === "directory"){
            cartoonPath.push(e.name);
            loadCartoonFolder();
            window.scrollTo(0, 0);
          }else{
            playCartoon(e);
          }
        });
      });
  };

  cartoonTrackLabel = function cartoonTrackLabel(t, i){
    var lang = String((t && (t.lang || t.language
      || t.language_code)) || "").toLowerCase();
    var names = {chi: "中文", zho: "中文", zh: "中文", cn: "中文",
      "zh-cn": "中文", "zh-tw": "中文", eng: "英文", en: "英文",
      jpn: "日文", ja: "日文", kor: "韩文", ko: "韩文",
      fra: "法文", fre: "法文", fr: "法文", deu: "德文",
      ger: "德文", de: "德文", spa: "西班牙文", es: "西班牙文",
      rus: "俄文", ru: "俄文", ita: "意大利文", it: "意大利文"};
    var label = names[lang] || "";
    var title = String((t && (t.title || t.name || t.label))
      || "").trim();
    if(title && title.toLowerCase() !== lang)
      label = label ? label + " · " + title : title;
    return label || ("音轨 " + (i + 1));
  };

  /* Refresh the play token before playback so a long browse or
     a previous episode cannot leave an expired token in the
     video URL. No token, no playback. */
  playCartoon = function playCartoon(entry, autoNext){
    if(relaxRemainingSec() <= 0){ lockRelax(); return; }
    if(!$("cartoonBox")) return;
    if(cartoonPlayTokenFresh()){ playCartoonNow(entry, autoNext); return; }
    ensureCartoonPlayToken().then(function(){
      if($("cartoonBox")) playCartoonNow(entry, autoNext);
    }).catch(function(err){
      var box = $("cartoonBox");
      if(box && (!err || err.message !== "login required"))
        paintCartoonError(box);
    });
  };

  function playCartoonNow(entry, autoNext){
    if(relaxRemainingSec() <= 0){ lockRelax(); return; }
    var box = $("cartoonBox");
    if(!box) return;
    var req = ++cartoonReq;
    cancelSpeech();
    var relPath = cartoonPath.concat([entry.name]).join("/");
    if(!cartoonToken()){ paintCartoonLogin(); return; }
    var directUrl = cartoonWithToken(cartoonURL(cartoonPath)
      + encodeURIComponent(entry.name));
    var needsStream = cartoonNeedsStream(entry.name);
    var title = entry.name.replace(/\.(mp4|webm|mkv)$/i, "");
    /* Same-folder episodes in natural order (2 before 10),
       for the 下一集 button and auto-play on ended. */
    var siblings = cartoonEntries.filter(function(e){
      return e && e.type === "file";
    }).sort(function(a, b){
      return a.name.localeCompare(b.name, undefined,
        {numeric: true, sensitivity: "base"});
    });
    var epIndex = -1;
    siblings.forEach(function(e, i){
      if(e.name === entry.name) epIndex = i;
    });
    var nextEntry = epIndex >= 0 && epIndex + 1 < siblings.length
      ? siblings[epIndex + 1] : null;
    var nextTitle = nextEntry
      ? nextEntry.name.replace(/\.(mp4|webm|mkv)$/i, "") : "";
    setBubble(autoNext ? "下一集来啦！🍿" : "开始啦！🍿",
      autoNext ? title : "好好看，时间到会提醒你哦！");
    /* freeze the animated scene behind the video (see CSS):
       decoding video + full-screen filtered animation is what
       weak tablet GPUs crash on */
    document.body.classList.add("cartoon-playing");
    box.innerHTML =
      '<div class="cartoon-path">'
      + '<button type="button" class="btn" id="cartoonListBtn">'
      + "⬅ 返回列表</button>"
      + '<span class="cartoon-crumb">📁 ' + esc(cartoonCrumb())
      + "</span></div>"
      + '<p class="cartoon-now">🎬 ' + esc(title) + "</p>"
      + '<div class="cartoon-tracks" id="cartoonTracks" hidden></div>'
      + '<div class="cartoon-next" id="cartoonNextBar">'
      + (nextEntry
          ? '<button type="button" class="btn primary" '
            + 'id="cartoonNextBtn" aria-label="播放下一集：'
            + esc(nextTitle) + '">⏭ 下一集</button>'
            + '<span class="cartoon-next-title">下一集：'
            + esc(nextTitle)
            + (epIndex >= 0
                ? "（第 " + (epIndex + 1) + " / "
                  + siblings.length + " 集）" : "")
            + "</span>"
          : '<span class="cartoon-next-title" id="cartoonLastNote">'
            + "🏁 这是这个文件夹的最后一集啦"
            + (epIndex >= 0
                ? "（第 " + (epIndex + 1) + " / "
                  + siblings.length + " 集）" : "")
            + "</span>")
      + "</div>"
      /* no src yet: startPlayback below picks direct vs the
         Pi stream once, so the browser never downloads the
         file twice. preload="metadata", not "auto": aggressive
         buffering of a huge file over the tunnel competed with
         playback itself on the tablet. */
      + '<div class="cartoon-video-wrap">'
      + '<video class="cartoon-video" id="cartoonVideo" controls '
      + 'playsinline webkit-playsinline x-webkit-airplay="allow" '
      + 'preload="metadata"></video>'
      /* iOS blocks unmuted play() that is not inside the tap
         (async tracks/token lookup, auto-next episode): this
         button puts play() back inside a real gesture. */
      + '<button type="button" class="cartoon-tap-play" '
      + 'id="cartoonTapPlay" hidden>▶<span>点这里播放</span>'
      + "</button></div>"
      + '<p class="cartoon-msg" id="cartoonBufferMsg" '
      + 'aria-live="polite">⏳ 正在缓冲…</p>'
      + '<p class="cartoon-msg" id="cartoonVideoMsg" hidden></p>';
    $("cartoonListBtn").addEventListener("click", function(){
      ding(); stopCartoonVideo(); loadCartoonFolder();
    });
    var advanced = false; /* ended + button must not double-fire */
    function goNextEpisode(){
      if(advanced || !nextEntry) return;
      if($("cartoonVideo") && $("cartoonVideo") !== v) return;
      advanced = true;
      stopCartoonVideo();
      playCartoon(nextEntry, true);
    }
    var nextBtn = $("cartoonNextBtn");
    if(nextBtn) nextBtn.addEventListener("click", function(){
      ding(); goNextEpisode();
    });
    var v = $("cartoonVideo"), msg = $("cartoonVideoMsg");
    var activeAudio = null;  /* chosen track index, null = direct */
    var currentTracks = [];  /* this file's audio tracks, if known */
    var switching = false;
    var switchAt = 0;        /* position when the switch began */
    var srcGen = 0;          /* bumped on every src change */
    function freshDirectUrl(){
      return cartoonWithToken(cartoonURL(cartoonPath)
        + encodeURIComponent(entry.name));
    }
    var tapBtn = $("cartoonTapPlay");
    function showTapPlay(){
      if(!tapBtn || $("cartoonVideo") !== v || v.ended) return;
      tapBtn.hidden = false;
      setBuffering(false);
    }
    function hideTapPlay(){ if(tapBtn) tapBtn.hidden = true; }
    /* play() with the iOS gesture rule handled: a
       NotAllowedError (start was async, so the tap no
       longer counts) shows the big tap-to-play button
       instead of being swallowed into a black box. */
    function tryPlay(){
      var p, gen = srcGen;
      try{ p = v.play(); }catch(e){ showTapPlay(); return; }
      if(p && p.catch) p.catch(function(err){
        if(err && err.name === "NotAllowedError") showTapPlay();
      });
      /* Older iOS play() returns no promise and fails
         silently: still paused shortly after asking to
         play (buffering keeps paused=false) means the
         gesture rule blocked it. */
      setTimeout(function(){
        if(gen === srcGen && $("cartoonVideo") === v
            && v.paused && !v.ended && !v.error)
          showTapPlay();
      }, 600);
    }
    if(tapBtn) tapBtn.addEventListener("click", function(){
      hideTapPlay();
      bufferSince = Date.now();
      setBuffering(true);
      tryPlay();
    });
    function restorePosition(at, wasPaused){
      var gen = srcGen, done = false;
      function seek(){
        if(done || gen !== srcGen || $("cartoonVideo") !== v) return;
        done = true;
        if(at > 1){
          /* The Pi stream is a chunked fragmented MP4 with
             no Range support: seeking in it makes iOS stall
             or restart anyway, so only seek when the media
             reports a finite seekable range (direct file). */
          var seekEnd = 0;
          try{
            if(v.seekable && v.seekable.length)
              seekEnd = v.seekable.end(v.seekable.length - 1);
          }catch(e){}
          if(isFinite(seekEnd) && at <= seekEnd
              && !(CARTOON_IOS && activeAudio !== null)){
            try{ v.currentTime = at; }catch(e){}
          }
        }
        if(!wasPaused) tryPlay();
      }
      if(v.readyState >= 1) seek();
      else v.addEventListener("loadedmetadata", seek, {once: true});
    }
    /* ---- fast, honest startup ----
       Buffering used to be a silent black box (22s with no
       picture and no explanation), and two paths downloaded
       the episode twice: a remembered audio language always
       restarted playback through the Pi stream even when the
       direct file already played that (first/default) track,
       and an .mkv started direct — a container many browsers
       cannot play — then stalled. Now: a buffering line with
       elapsed seconds + buffered %, exactly one start (direct
       or stream, decided after a short tracks lookup when a
       language preference or an .mkv makes it matter), and a
       watchdog that falls back to the other path if nothing
       has played in 18 seconds. */
    var started = false, everPlayed = false, buffering = true;
    var bufferSince = Date.now(), watchdogTried = false;
    var msgUntilPlay = false, tracksRetried = false;
    var recoveries = 0, lastRecoveryAt = 0;
    var bufMsg = $("cartoonBufferMsg");
    function trackIndex(t, i){
      return (t.index != null ? t.index
        : (t.id != null ? t.id : i));
    }
    function prefPick(tracks){
      if(!cartoonAudioPref) return -1;
      if(cartoonAudioPref.charAt(0) === "#"){
        var nth = parseInt(cartoonAudioPref.slice(1), 10);
        return (nth >= 0 && nth < tracks.length) ? nth : -1;
      }
      var pick = -1;
      tracks.forEach(function(t, i){
        if(pick < 0 && cartoonLangKey(t) === cartoonAudioPref)
          pick = i;
      });
      return pick;
    }
    function streamUrl(idx){
      return cartoonWithToken(CARTOON_BASE + "api/play?file="
        + encodeURIComponent(relPath)
        + "&audio=" + encodeURIComponent(idx));
    }
    var lastBufPaint = "";
    function paintBuffering(){
      if(!bufMsg) return;
      if(!buffering){
        if(lastBufPaint !== "off"){
          lastBufPaint = "off"; bufMsg.hidden = true;
        }
        return;
      }
      var secs = Math.max(0,
        Math.round((Date.now() - bufferSince) / 1000));
      var pct = "";
      try{
        if(v.duration && isFinite(v.duration)
            && v.buffered.length){
          var end = v.buffered.end(v.buffered.length - 1);
          pct = "（已缓冲 " + Math.min(100,
            Math.round(end / v.duration * 100)) + "%）";
        }
      }catch(e){}
      var text = "⏳ 正在缓冲…" + pct
        + (secs >= 3 ? "已经等了 " + secs + " 秒，马上就好" : "");
      /* writing the DOM every second also woke the core
         MutationObserver every second during playback */
      if(text !== lastBufPaint){
        lastBufPaint = text;
        bufMsg.hidden = false;
        bufMsg.textContent = text;
      }
    }
    var bufferTimer = setInterval(function(){
      if($("cartoonVideo") !== v){
        clearInterval(bufferTimer); return;
      }
      paintBuffering();
      /* mid-episode stall: 20s of waiting with no picture is a
         dead connection (or an expired play token), not slow
         buffering — reload the same episode at the same spot */
      if(buffering && everPlayed && !v.paused && !v.ended
          && Date.now() - bufferSince > 20000)
        recoverPlayback();
    }, 1000);
    function setBuffering(on){
      if(on && !buffering) bufferSince = Date.now();
      buffering = on;
      paintBuffering();
    }
    function recoverPlayback(){
      if($("cartoonVideo") !== v || v.ended) return;
      if(recoveries >= 3){
        setBuffering(false);
        msg.hidden = false;
        msg.textContent = "😢 这一集加载不出来了，可能是家里的"
          + "网络断了，返回列表再试一次吧。";
        return;
      }
      recoveries++;
      lastRecoveryAt = Date.now();
      var at = v.currentTime || 0;
      msg.hidden = false;
      msgUntilPlay = true;
      msg.textContent = "⏳ 网络有点慢，正在重新加载这一集…";
      bufferSince = Date.now();
      setBuffering(true);
      function reload(){
        if($("cartoonVideo") !== v) return;
        directUrl = freshDirectUrl();
        srcGen++;
        v.src = activeAudio !== null
          ? streamUrl(activeAudio) : directUrl;
        restorePosition(at, false);
      }
      if(cartoonPlayTokenFresh()) reload();
      else{
        clearCartoonPlayToken();
        ensureCartoonPlayToken().then(reload).catch(function(){
          if($("cartoonVideo") === v) stopCartoonVideo();
        });
      }
    }
    function markTrack(pos){
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-audio]"), function(b, i){
          var on = i === pos;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
    }
    function startPlayback(url, audioIdx){
      if(started) return;
      started = true;
      activeAudio = audioIdx;
      bufferSince = Date.now();
      setBuffering(true);
      srcGen++;
      v.src = url;
      tryPlay();
    }
    /* First start, once the tracks are known: stream only
       when it changes something — an .mkv container, or a
       remembered language that is not the first (default)
       track the direct file already plays. */
    function decideStart(tracks){
      var pick = prefPick(tracks);
      if(needsStream || (tracks.length && pick > 0)
          || cartoonIosBadAudio(tracks, pick)){
        var pos = pick >= 0 ? pick : 0;
        var idx = tracks.length ? trackIndex(tracks[pos], pos) : 0;
        switching = true; /* stream error -> direct fallback */
        startPlayback(streamUrl(idx), idx);
        markTrack(pos);
        if(pick > 0 && cartoonLangName(cartoonAudioPref)){
          msg.hidden = false;
          msgUntilPlay = true;
          msg.textContent = "🔊 按上次选的"
            + cartoonLangName(cartoonAudioPref)
            + "声音播放，稍等一下…";
        }
        return;
      }
      startPlayback(directUrl, null);
      if(pick === 0) markTrack(0);
    }
    /* Tracks arrived after playback already started direct
       (the short lookup timed out): switch only if the
       remembered language is a different track — never
       restart for the track already playing. */
    function maybeAutoSwitch(tracks){
      if(activeAudio !== null) return;
      var pick = prefPick(tracks);
      /* Direct file started before the tracks landed, but
         its audio codec cannot play on iOS (DTS etc.):
         switch to the Pi stream, which re-encodes to AAC,
         unless well into the episode — the stream cannot
         seek on iOS, so a late switch would restart it. */
      if(cartoonIosBadAudio(tracks, pick)
          && (!everPlayed || (v.currentTime || 0) < 20)){
        var badBtns = box.querySelectorAll("[data-audio]");
        var badPos = pick >= 0 ? pick : 0;
        switchTrack(trackIndex(tracks[badPos], badPos),
          badBtns[badPos] || null, true,
          "⏳ 这个声音格式在这个设备上播不了，正在转换…");
        return;
      }
      if(!cartoonAudioPref) return;
      if(pick > 0){
        var btns = box.querySelectorAll("[data-audio]");
        switchTrack(trackIndex(tracks[pick], pick),
          btns[pick] || null, true);
      }else if(pick === 0){
        markTrack(0);
      }else if(cartoonLangName(cartoonAudioPref)
          && tracks.length >= 2){
        msg.hidden = false;
        msg.textContent = "🔊 这一集没有"
          + cartoonLangName(cartoonAudioPref)
          + "声音，先播默认声音，可以在上面换。";
      }
    }
    /* No next-episode preload: a second hidden <video> meant a
       second decoder plus a competing download of a huge file
       (Range is ignored, so "metadata" could pull far more) —
       on the tablet that read as 播放闪退. */
    function paintTrackButtons(tracks){
      var row = $("cartoonTracks");
      if(!row) return;
      var labels = tracks.map(cartoonTrackLabel);
      var seen = {};
      labels = labels.map(function(label){
        seen[label] = (seen[label] || 0) + 1;
        return seen[label] > 1 ? label + " " + seen[label] : label;
      });
      row.innerHTML = '<span class="cartoon-tracks-label">'
        + "🔊 声音：</span>"
        + tracks.map(function(t, i){
            var idx = (t.index != null ? t.index
              : (t.id != null ? t.id : i));
            return '<button type="button" class="btn" '
              + 'data-audio="' + esc(String(idx)) + '" '
              + 'aria-pressed="false">'
              + esc(labels[i]) + "</button>";
          }).join("");
      row.hidden = false;
      Array.prototype.forEach.call(
        row.querySelectorAll("[data-audio]"), function(btn){
          btn.addEventListener("click", function(){
            switchTrack(btn.getAttribute("data-audio"), btn, false);
          });
        });
      /* The remembered-language decision lives in
         decideStart / maybeAutoSwitch, not here: painting
         buttons must never restart a stream by itself. */
    }
    function switchTrack(idx, btn, auto, noteText){
      if(String(idx) === String(activeAudio)) return;
      if(!auto){
        ding();
        /* Remember this language for the next episodes. Files
           without a language tag fall back to track position. */
        var pos = -1;
        currentTracks.forEach(function(t, i){
          var ti = (t.index != null ? t.index
            : (t.id != null ? t.id : i));
          if(String(ti) === String(idx)) pos = i;
        });
        var key = pos >= 0 ? cartoonLangKey(currentTracks[pos]) : "";
        cartoonAudioPref = key || (pos >= 0 ? "#" + pos : "");
        try{
          window.localStorage.setItem("sunny-cartoon-audio-lang",
            cartoonAudioPref);
        }catch(e){}
      }
      activeAudio = idx;
      switching = true;
      switchAt = v.currentTime || 0;
      var wasPaused = v.paused;
      Array.prototype.forEach.call(
        box.querySelectorAll("[data-audio]"), function(b){
          var on = b === btn;
          b.classList.toggle("on", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      msg.hidden = false;
      msgUntilPlay = true;
      msg.textContent = noteText
        || (auto && cartoonLangName(cartoonAudioPref)
          ? "🔊 按上次选的" + cartoonLangName(cartoonAudioPref)
            + "声音播放，稍等一下…"
          : "⏳ 正在切换声音，稍等一下…");
      bufferSince = Date.now();
      setBuffering(true);
      srcGen++;
      v.src = streamUrl(idx);
      /* Start inside the tap when there is one: waiting for
         loadedmetadata in restorePosition loses the iOS
         user gesture and play() gets rejected. */
      if(!wasPaused) tryPlay();
      restorePosition(switchAt, wasPaused);
    }
    function loadTracks(){
      if(!window.fetch){
        if(!started) startPlayback(directUrl, null);
        return;
      }
      var opts = {};
      var timer = null;
      if(window.AbortController){
        var ctl = new AbortController();
        opts.signal = ctl.signal;
        timer = setTimeout(function(){ ctl.abort(); }, 8000);
      }
      cartoonFetch(CARTOON_BASE + "api/tracks?file="
          + encodeURIComponent(relPath), opts)
        .then(function(r){
          if(timer) clearTimeout(timer);
          if(!r.ok) throw new Error("HTTP " + r.status);
          return r.json();
        })
        .then(function(data){
          if(req !== cartoonReq || $("cartoonVideo") !== v) return;
          var list = Array.isArray(data) ? data
            : (data && (data.tracks || data.audio
                || data.audio_tracks || data.streams)) || [];
          var tracks = (Array.isArray(list) ? list : [])
            .filter(function(t){ return t && typeof t === "object"; });
          currentTracks = tracks;
          /* One track needs no choice, unless direct play is
             unlikely to work (mkv/webm on iOS, DTS audio)
             and /api/play can fix it. */
          if(tracks.length >= 2
              || (tracks.length === 1
                  && (needsStream
                      || cartoonIosBadAudio(tracks,
                           prefPick(tracks)))))
            paintTrackButtons(tracks);
          if(!started){
            decideStart(tracks);
          }else if(!everPlayed && activeAudio === null
              && tracks.length && needsStream){
            /* direct file has not produced a picture: the
               container is the problem, go through the Pi
               stream instead of waiting it out */
            var pick = prefPick(tracks);
            var pos = pick >= 0 ? pick : 0;
            var btns = box.querySelectorAll("[data-audio]");
            switchTrack(trackIndex(tracks[pos], pos),
              btns[pos] || null, true,
              "⏳ 换个方式加载这一集，稍等一下…");
          }else{
            maybeAutoSwitch(tracks);
          }
        })
        .catch(function(err){
          if(timer) clearTimeout(timer);
          if(err && err.message === "login required"){
            stopCartoonVideo();
            return;
          }
          if(started) return;
          if(needsStream){
            /* direct play of this container is exactly what
               fails/crashes on iOS and some tablets: retry
               the tracks lookup once, then say so plainly
               instead of hard-playing it */
            if(!tracksRetried){
              tracksRetried = true;
              msg.hidden = false;
              msgUntilPlay = true;
              msg.textContent = "⏳ 这一集需要转换一下格式，"
                + "正在准备…";
              setTimeout(function(){
                if($("cartoonVideo") === v && !started) loadTracks();
              }, 1500);
            }else{
              setBuffering(false);
              msg.hidden = false;
              msg.textContent = "😢 这一集的格式在这个设备上"
                + "播不了，返回列表换一集试试吧。";
            }
            return;
          }
          /* Tracks lookup failed: direct playback it is. */
          startPlayback(directUrl, null);
        });
    }
    v.addEventListener("playing", function(){
      if($("cartoonVideo") !== v) return;
      everPlayed = true;
      if(Date.now() - lastRecoveryAt > 60000) recoveries = 0;
      hideTapPlay();
      setBuffering(false);
      if(switching || msgUntilPlay){
        switching = false; msgUntilPlay = false;
        msg.hidden = true;
      }
    });
    v.addEventListener("waiting", function(){
      if($("cartoonVideo") === v && !v.paused && !v.ended)
        setBuffering(true);
    });
    v.addEventListener("stalled", function(){
      if($("cartoonVideo") === v && !v.paused && !v.ended)
        setBuffering(true);
    });
    v.addEventListener("error", function(){
      if($("cartoonVideo") !== v) return;
      if(activeAudio !== null && switching && needsStream){
        /* Stream failed and the direct container cannot
           play here either (mkv/webm on iOS): falling back
           to direct would just fail again. The usual cause
           is the Pi copying the video codec as-is
           (-c:v copy: HEVC/VP9 stays HEVC/VP9) instead of
           re-encoding to H.264 for iOS. */
        switching = false;
        hideTapPlay();
        setBuffering(false);
        msg.hidden = false;
        msg.textContent = CARTOON_IOS
          ? "😢 这一集的格式 iPhone/iPad 播不了：iOS 只支持"
            + " H.264 + AAC 的 MP4，MKV/WebM/HEVC 需要树莓派"
            + "先转成 H.264。先返回列表换一集试试吧。"
          : "😢 这一集的格式在这个设备上播不了，"
            + "返回列表换一集试试吧。";
        return;
      }
      if(activeAudio !== null && switching){
        /* Track stream failed to start: fall back to direct. */
        activeAudio = null;
        switching = false;
        Array.prototype.forEach.call(
          box.querySelectorAll("[data-audio]"), function(b){
            b.classList.remove("on");
            b.setAttribute("aria-pressed", "false");
          });
        msg.hidden = false;
        msgUntilPlay = true;
        msg.textContent = "😢 这个声音播不了，已切回默认声音。";
        bufferSince = Date.now();
        setBuffering(true);
        directUrl = freshDirectUrl();
        srcGen++;
        v.src = directUrl;
        restorePosition(switchAt, false);
        return;
      }
      if(everPlayed && recoveries < 3){
        /* died mid-episode (network drop / token expiry):
           reload at the same spot instead of giving up */
        recoverPlayback();
        return;
      }
      hideTapPlay();
      setBuffering(false);
      msg.hidden = false;
      var errCode = v.error && v.error.code;
      msg.textContent = (CARTOON_IOS && errCode === 4)
        ? "😢 这一集的格式 iPhone/iPad 播不了：iOS 只支持"
          + " H.264 + AAC 的 MP4（MKV/WebM/HEVC/DTS 都不行），"
          + "需要树莓派先转码。先返回列表换一集试试吧。"
        : "😢 这一集在这个设备上播不了"
          + "（可能是格式不支持），返回列表换一集试试吧。";
    });
    v.addEventListener("ended", function(){
      setBuffering(false);
      if($("cartoonVideo") !== v) return; /* already left player */
      if(nextEntry){ goNextEpisode(); return; }
      /* Last episode in this folder: say so, don't loop. */
      msg.hidden = false;
      msg.textContent = "🎉 全部看完啦！这是最后一集，"
        + "返回列表再选别的动画吧。";
      var note = $("cartoonLastNote");
      if(note) note.textContent = "🎉 全部看完啦！这是最后一集。";
      setBubble("全部看完啦！🎉", "这是最后一集，返回列表再选别的动画吧！");
      speakZh("全部看完啦！这是最后一集！", 0.95);
      if(msg.scrollIntoView)
        msg.scrollIntoView({block: "nearest"});
    });
    /* Start exactly once. Plain direct files start now; when
       a remembered language or an .mkv container makes the
       direct-vs-stream choice matter, give the tracks lookup
       up to 3 seconds to decide first — starting direct and
       then restarting through the stream was the slow path.
       If the lookup is slower than that, start direct and
       maybeAutoSwitch handles the language when it lands. */
    cartoonPreconnect();
    paintBuffering();
    if(cartoonAudioPref || needsStream){
      setTimeout(function(){
        if($("cartoonVideo") === v && !started && !needsStream)
          startPlayback(directUrl, null);
      }, 3000);
    }else{
      startPlayback(directUrl, null);
    }
    loadTracks();
    /* Watchdog: nothing has played after 18s on the direct
       file — try the Pi stream once instead of spinning
       forever; after 40s say so plainly either way. */
    setTimeout(function(){
      if($("cartoonVideo") !== v || everPlayed || v.paused) return;
      if(activeAudio === null && currentTracks.length
          && !watchdogTried){
        watchdogTried = true;
        var pick = prefPick(currentTracks);
        var pos = pick >= 0 ? pick : 0;
        var btns = box.querySelectorAll("[data-audio]");
        switchTrack(trackIndex(currentTracks[pos], pos),
          btns[pos] || null, true,
          "⏳ 直接加载太慢，换个方式试试…");
      }
    }, 18000);
    setTimeout(function(){
      if($("cartoonVideo") !== v || everPlayed) return;
      if(tapBtn && !tapBtn.hidden) return; /* waiting for a tap */
      msg.hidden = false;
      msg.textContent = "😢 加载得有点慢，可能是家里的网络忙。"
        + "可以再等一会儿，或返回列表换一集。";
    }, 40000);
    window.scrollTo(0, 0);
  };

  }
})(window.SunnyScope);
