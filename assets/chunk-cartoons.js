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
     POST /api/token (Authorization: Bearer <account-token>) for
     a short-lived, cartoon-only play token, then uses only that
     play token ("?token=<play-token>") for the directory
     listing, /api/tracks, video files and /api/play. The
     account token itself never goes in a URL, where Pi/nginx
     logs or a copied link would capture a reusable account
     credential. This fails closed: no play token, no listing
     and no playback, and requests are never retried without a
     token.
     Pi-side enforcement was installed 2026-12-30 (unauthenticated
     requests now get 401). One Pi-side piece is still missing,
     checked the same evening: the browser's CORS preflight
     (OPTIONS /api/token, which by design carries no
     Authorization header) is itself answered 401 with no CORS
     headers, so the browser blocks the token exchange before
     it is sent and the cabinet shows the cannot-connect screen
     even for a logged-in account. The Pi must let OPTIONS
     preflight for /api/token through without auth and answer
     it with Access-Control-Allow-Origin for this site plus
     Allow-Headers: Authorization. Listing/tracks/video use the
     play-token query parameter (simple requests, no preflight),
     so that one preflight is the only browser gate left. */
  var CARTOON_BASE = "https://cartoon.seancartoon.dpdns.org/";
  function cartoonToken(){
    return (typeof auth !== "undefined" && auth && auth.token
      && !authExpired) ? String(auth.token) : "";
  }
  function cartoonAuthHeaders(){
    var t = cartoonToken();
    return t ? {"Authorization": "Bearer " + t} : {};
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
    var opts = {method: "POST", cache: "no-store",
      headers: cartoonAuthHeaders()};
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
    var v = document.getElementById("cartoonVideo");
    if(v){
      try{ v.pause(); v.removeAttribute("src"); v.load(); }catch(e){}
    }
  };

  openCartoonBrowser = function openCartoonBrowser(){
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
      + '<video class="cartoon-video" id="cartoonVideo" controls '
      + 'playsinline preload="metadata" src="' + directUrl
      + '"></video>'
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
    function restorePosition(at, wasPaused){
      var done = false;
      function seek(){
        if(done) return;
        done = true;
        if(at > 1){
          try{ v.currentTime = at; }catch(e){}
        }
        if(!wasPaused){
          var p = v.play();
          if(p && p.catch) p.catch(function(){});
        }
      }
      if(v.readyState >= 1) seek();
      else v.addEventListener("loadedmetadata", seek, {once: true});
    }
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
      /* Keep the language picked on an earlier episode: switch
         to this file's matching track without being asked. */
      if(cartoonAudioPref && activeAudio === null){
        var pick = -1;
        if(cartoonAudioPref.charAt(0) === "#"){
          var nth = parseInt(cartoonAudioPref.slice(1), 10);
          if(nth >= 0 && nth < tracks.length) pick = nth;
        }else{
          tracks.forEach(function(t, i){
            if(pick < 0 && cartoonLangKey(t) === cartoonAudioPref)
              pick = i;
          });
        }
        if(pick >= 0){
          var btns = row.querySelectorAll("[data-audio]");
          if(btns[pick])
            switchTrack(btns[pick].getAttribute("data-audio"),
              btns[pick], true);
        }else if(cartoonLangName(cartoonAudioPref)
            && tracks.length >= 2){
          msg.hidden = false;
          msg.textContent = "🔊 这一集没有"
            + cartoonLangName(cartoonAudioPref)
            + "声音，先播默认声音，可以在上面换。";
        }
      }
    }
    function switchTrack(idx, btn, auto){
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
      msg.textContent = auto && cartoonLangName(cartoonAudioPref)
        ? "🔊 按上次选的" + cartoonLangName(cartoonAudioPref)
          + "声音播放，稍等一下…"
        : "⏳ 正在切换声音，稍等一下…";
      v.src = cartoonWithToken(CARTOON_BASE + "api/play?file="
        + encodeURIComponent(relPath)
        + "&audio=" + encodeURIComponent(idx));
      restorePosition(switchAt, wasPaused);
    }
    function loadTracks(){
      if(!window.fetch) return;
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
             unlikely to work (mkv) and /api/play can fix it. */
          if(tracks.length >= 2
              || (tracks.length === 1 && /\.mkv$/i.test(entry.name)))
            paintTrackButtons(tracks);
        })
        .catch(function(err){
          if(timer) clearTimeout(timer);
          if(err && err.message === "login required"){
            stopCartoonVideo();
            return;
          }
          /* Tracks lookup failed: keep direct playback. */
        });
    }
    v.addEventListener("playing", function(){
      if(switching){ switching = false; msg.hidden = true; }
    });
    v.addEventListener("error", function(){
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
        msg.textContent = "😢 这个声音播不了，已切回默认声音。";
        v.src = directUrl;
        restorePosition(switchAt, false);
        return;
      }
      msg.hidden = false;
      msg.textContent = "😢 这一集在这个设备上播不了"
        + "（可能是格式不支持），返回列表换一集试试吧。";
    });
    v.addEventListener("ended", function(){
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
    var p = v.play();
    if(p && p.catch) p.catch(function(){ /* tap play to start */ });
    loadTracks();
    window.scrollTo(0, 0);
  };

  }
})(window.SunnyScope);
