/* Kids English AI Tutor — 数学/语文 shared lesson flow.
   Lazy-loaded by the core page on first entry to the column
   and cached in memory afterwards. Runs inside
   with(window.SunnyScope): bare identifiers resolve to the
   core closure bindings (state, speak, renderHome, ...),
   exactly as in the original single-file build.
   Bump CHUNK_VERSION in index.html when this file changes. */
(function(scope){
  with(scope){

  /* difficulty cards for the Chinese subjects: same selector,
     Chinese wording per subject (see ZH_SUBJECTS) */
  subjectDifficultyHTML = function subjectDifficultyHTML(lessonKey){
    var cfg = ZH_SUBJECTS[state.subject] || ZH_SUBJECTS.math;
    var st = lessonKey ? diffDoneState(lessonKey) : {};
    var locked = easyLockedFor(lessonKey);
    var eff = effectiveDifficulty(lessonKey);
    return '<div class="diff-grid" role="group" '
      + (lessonKey ? 'data-lesson-key="' + esc(lessonKey) + '" ' : "")
      + 'aria-label="选择难度">'
      + DIFFICULTIES.map(function(d){
          var off = locked && d.id === "easy";
          return '<button type="button" class="diff-card ' + d.id
            + '" data-diff="' + d.id + '" aria-pressed="'
            + (eff === d.id ? "true" : "false") + '"'
            + (off ? " disabled" : "")
            + ' aria-label="' + d.zh + "难度，" + cfg.diffDesc[d.id]
            + (off ? "。已关闭：五年级啦，低年级课程不用简单模式" : "")
            + " 星星 " + d.stars.replace("⭐ ", "")
            + (lessonKey
                ? (st[d.id] ? "，已完成" : "，未完成") : "") + '">'
            + '<span class="d-check" aria-hidden="true">选</span>'
            + '<span class="d-ico" aria-hidden="true">' + d.ico + "</span>"
            + '<span class="d-main"><span class="d-name">'
            + maybeRuby(d.zh)
            + '<span class="d-zh">' + d.name + "</span></span>"
            + '<span class="d-desc">' + maybeRuby(cfg.diffDesc[d.id])
            + "</span></span>"
            + '<span class="d-stars" aria-hidden="true">' + d.stars
            + "</span>"
            + (off
                ? '<span class="d-lock">🔒 ' + maybeRuby("五年级啦，低年级不用简单")
                  + "</span>"
                : "")
            + (lessonKey
                ? '<span class="d-done' + (st[d.id] ? "" : " todo")
                  + '" data-diff-done="' + d.id
                  + '" data-done-zh="' + d.zh + '✓ 已完成"'
                  + ' data-todo-zh="' + d.zh + ' 未完成">'
                  + d.ico + " "
                  + maybeRuby(d.zh)
                  + (st[d.id] ? "✓ " + maybeRuby("已完成")
                              : " " + maybeRuby("未完成"))
                  + "</span>"
                : "")
            + "</button>";
        }).join("")
      + "</div>";
  };

  bindSubjectDifficulty = function bindSubjectDifficulty(root){
    var cfg = ZH_SUBJECTS[state.subject] || ZH_SUBJECTS.math;
    Array.prototype.forEach.call(root.querySelectorAll("[data-diff]"),
      function(btn){
        btn.addEventListener("click", function(){
          if(btn.disabled) return;
          var id = btn.getAttribute("data-diff");
          setDifficulty(id, false);
          ding();
          speakZh(cfg.diffSpeak[id], 0.95);
        });
      });
  };

  parseZhNumeral = function parseZhNumeral(s){
    if(!s) return null;
    var units = {"十":10, "百":100, "千":1000, "万":10000};
    var total = 0, section = 0, digit = null, seen = false;
    for(var i = 0; i < s.length; i++){
      var ch = s.charAt(i);
      if(ch in ZH_DIGITS){ digit = ZH_DIGITS[ch]; seen = true; }
      else if(ch in units){
        var u = units[ch];
        if(u === 10000){
          section = (section + (digit || 0)) * u;
          total += section; section = 0;
        }else section += (digit === null ? 1 : digit) * u;
        digit = null; seen = true;
      }else return null;
    }
    if(!seen) return null;
    return total + section + (digit || 0);
  };

  var EN_NUM_WORDS = {zero:0, one:1, two:2, three:3, four:4, five:5,
    six:6, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12,
    thirteen:13, fourteen:14, fifteen:15, sixteen:16, seventeen:17,
    eighteen:18, nineteen:19, twenty:20, thirty:30, forty:40,
    fifty:50, sixty:60, seventy:70, eighty:80, ninety:90};
  parseEnNumbers = function parseEnNumbers(text){
    var words = String(text || "").toLowerCase().replace(/-/g, " ")
      .replace(/[^a-z ]/g, " ").split(/\s+/).filter(Boolean);
    var values = [], cur = null;
    function flush(){
      if(cur !== null){ values.push(cur); cur = null; }
    }
    for(var i = 0; i < words.length; i++){
      var w = words[i];
      if(w === "and" && cur !== null) continue;
      if(w in EN_NUM_WORDS){
        var v = EN_NUM_WORDS[w];
        if(cur === null) cur = v;
        else if(v < 20 && cur % 100 === 0 && cur > 0) cur += v;
        else if(v < 10 && cur % 10 === 0 && cur % 100 !== 0) cur += v;
        else if(v >= 20 && cur % 100 === 0 && cur > 0) cur += v;
        else { flush(); cur = v; }
      }else if(w === "hundred") cur = (cur === null ? 1 : cur) * 100;
      else if(w === "thousand") cur = (cur === null ? 1 : cur) * 1000;
      else flush();
    }
    flush();
    return values;
  };

  parseSpokenNumber = function parseSpokenNumber(text){
    var t = String(text || "");
    var digits = t.match(/\d+(?:\.\d+)?/g);
    if(digits && digits.length)
      return parseFloat(digits[digits.length - 1]);
    var zh = t.match(/[零幺一二两三四五六七八九十百千万]+/g);
    if(zh && zh.length){
      for(var i = zh.length - 1; i >= 0; i--){
        var v = parseZhNumeral(zh[i]);
        if(v !== null) return v;
      }
    }
    var en = parseEnNumbers(t);
    if(en.length) return en[en.length - 1];
    return null;
  };

  parseSpokenFraction = function parseSpokenFraction(text){
    var t = String(text || "");
    var slash = t.match(/(\d+)\s*\/\s*(\d+)/g);
    if(slash && slash.length){
      var p = slash[slash.length - 1].split("/");
      return {n:parseInt(p[0], 10), d:parseInt(p[1], 10)};
    }
    var dig = t.match(/(\d+)\s*分之\s*(\d+)/g);
    if(dig && dig.length){
      var q = dig[dig.length - 1].split("分之");
      return {n:parseInt(q[1], 10), d:parseInt(q[0], 10)};
    }
    var zh = t.match(/([零幺一二两三四五六七八九十百]+)分之([零幺一二两三四五六七八九十百]+)/g);
    if(zh && zh.length){
      var parts = zh[zh.length - 1].split("分之");
      var d = parseZhNumeral(parts[0]), n = parseZhNumeral(parts[1]);
      if(d && n !== null) return {n:n, d:d};
    }
    return null;
  };

  fracStr = function fracStr(n, d){ return n + "/" + d; };

  /* display text -> spoken Chinese: operators become words,
     fractions become 几分之几 */
  speakify = function speakify(s){
    return String(s)
      .replace(/(\d+)\s*\/\s*(\d+)/g, "$2分之$1")
      .replace(/×/g, "乘以").replace(/÷/g, "除以")
      .replace(/\+/g, "加").replace(/[−-]/g, "减")
      .replace(/=/g, "等于").replace(/□/g, "方框")
      .replace(/→/g, "，然后").replace(/…/g, "")
      .replace(/·/g, "").replace(/\s+/g, "");
  };


  /* math lessons: each starts with a from-zero explanation
     （基础说明： pictures + examples), then practice */
  /* quiz (optional): {q, choices, answer, hint} — a tap-to-answer
     小互动 on the teach slide itself, so listening turns into
     doing before the practice questions start. Never blocks
     下一步, never uses the microphone. */
  teachSlide = function teachSlide(pic, title, text, speak, quiz){
    return {pic:pic, title:title, text:text, quiz:quiz || null,
      speak:speak || (title + "。" + text
        + (quiz ? "小互动：" + quiz.q : ""))};
  };

  stripPunct = function stripPunct(s){
    return String(s || "").replace(/[，。！？、；：“”‘’·…—\s,.!?;:'"()（）]/g, "");
  };

  /* 易错题专项 lesson, added per subject when the
     math / chinese chunk loads */


  /* ---------- shared Chinese-subject lesson flow ----------
     Math and Chinese share: subject home, lesson start screen,
     from-zero teach slides, choice / read-aloud / speak items,
     stars, difficulty and the finish screen. */
  /* ---------- 易错题专项 lessons ----------
     One extra lesson at the end of every math / Chinese semester:
     only error-prone question types for that grade, generated
     fresh each attempt, Hard leaning on the trickiest traps.
     Clearly labelled as an extra unit after the textbook units. */
  addTrapLessons = function(subject){
    var gradeNames = ["一年级", "二年级", "三年级",
      "四年级", "五年级", "六年级"];
    [subject].forEach(function(subject){
      var group = {id:subject + "-traps", title:"易错题专项",
        ico:"🎯", sub:"最容易错的题型", lessons:[]};
      var groups = subject === "math" ? MATH_GROUPS : CHINESE_GROUPS;
      if(groups.some(function(g){ return g.id === group.id; }))
        return; /* chunk reloaded: traps already added */
      groups.push(group);
      for(var grade = 1; grade <= 6; grade++){
        (TEXTBOOK[subject].grades[grade] || [])
          .forEach(function(sem, si){
            var id = (subject === "math" ? "math" : "zh")
              + "-trap-g" + grade + (si ? "b" : "a");
            (function(grade, semName, id){
              group.lessons.push({
                id:id, title:"易错题专项", ico:"🎯",
                sub:gradeNames[grade - 1] + semName + " · 易错题",
                teach:function(diff){
                  if(subject === "math") return [
                    teachSlide("🎯", "易错题专项",
                      "这一课全是小朋友最容易错的题：进位退位、0的运算、单位换算、余数、面积周长、应用题里的多余条件……"),
                    teachSlide("👀", "先看清再算",
                      "做题前先看清：问的是什么？单位要不要换算？有没有多余条件？"),
                    teachSlide("⚠️", "错了有讲解",
                      "每道题有两次机会。答错了Sunny会指出易错点，错题会记进错题本。"),
                    teachSlide("⭐", "轮到你啦",
                      "点一个答案，或者点麦克风按钮说出答案！")];
                  return [
                    teachSlide("🎯", "易错题专项",
                      "这一课全是语文最容易错的题：形近字、同音字、多音字、量词、的得地、把字句被字句、修辞……"),
                    teachSlide("👀", "看清再选",
                      "形近字看偏旁，同音字想意思，多音字想词语。慢慢看，不着急。"),
                    teachSlide("⚠️", "错了有讲解",
                      "每道题有两次机会。答错了Sunny会指出易错点，错题会记进错题本。"),
                    teachSlide("⭐", "轮到你啦",
                      "点一个答案！")];
                },
                build:function(diff){
                  return subject === "math"
                    ? buildMathTrapItems(grade, diff, 10)
                    : buildZhTrapItems(grade, diff, 10);
                }});
              sem.units.push({
                title:"⭐ 易错题专项",
                sub:subject === "math"
                  ? "进位退位、0、单位、余数、面积周长、逆向与逻辑"
                  : "形近同音多音、量词、的得地、把被句、修辞阅读",
                ico:"🎯", lessons:[id]});
              if(subject === "math"
                  && TEXTBOOK.mathBSD.grades[grade]
                  && TEXTBOOK.mathBSD.grades[grade][si])
                TEXTBOOK.mathBSD.grades[grade][si].units.push({
                  title:"⭐ 易错题专项",
                  sub:"进位退位、0、单位、余数、面积周长、逆向与逻辑",
                  ico:"🎯", lessons:[id]});
            })(grade, sem.sem, id);
          });
      }
    });
  };

  /* per-subject configs register from the math /
     chinese chunks: ZH_SUBJECTS.math / .chinese */
  /* keep configs if this chunk is reloaded after math/chinese
     already registered theirs (chunk retry path) */
  if(!ZH_SUBJECTS) ZH_SUBJECTS = {};

  zhLessonList = function zhLessonList(subject){
    var out = [];
    ZH_SUBJECTS[subject].groups.forEach(function(G){
      G.lessons.forEach(function(L){ out.push(L); });
    });
    return out;
  };

  zhLessonById = function zhLessonById(subject, id){
    var list = zhLessonList(subject);
    for(var i = 0; i < list.length; i++)
      if(list[i].id === id) return list[i];
    return null;
  };

  /* 考拼音不注音 (sean, 2026-12-31): a question that tests
     pinyin/pronunciation must not carry pinyin ruby — over
     “音乐”的“乐” it literally printed the answer. Detected
     from the item itself, whatever builder made it: the
     answer/choices are pinyin (多音字/拼音是哪个/声母/韵母/
     拼读/声调）, the stem/bigText is pinyin and the choices
     are characters (读作哪个字/词）, 哪个字读“rì”, a 第几声
     question, or a 生字↔拼音连线 board. Concept questions
     about pinyin （拼音有什么用） and ordinary 识字/课文/易错
     questions keep their ruby. While such an item is being
     answered state.suppressRuby hides annotation screen-wide
     (stem, choices, header, bubble, hint); it is cleared when
     the answer is settled so the explanation is annotated. */
  var PINYIN_LIKE = /^[a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+( [a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+)*$/i;
  function isPinyinLike(v){
    return typeof v === "string" && PINYIN_LIKE.test(v.trim());
  }
  function isPinyinTest(item){
    if(!item) return false;
    var text = String(item.text || item.q || "");
    if(item.pairs)
      return item.pairs.some(function(p){
        return isPinyinLike(p[0]) || isPinyinLike(p[1]);
      });
    if(isPinyinLike(item.answer)) return true;
    var choices = item.choices || [];
    if(choices.length && choices.filter(isPinyinLike).length
        >= Math.ceil(choices.length / 2)) return true;
    if(isPinyinLike(item.bigText)) return true;
    if(/^[a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+( [a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+)*\s*(读作|是哪个)/i
        .test(text)) return true;
    if(/哪个字读\s*[“"][a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+[”"]/i
        .test(text)) return true;
    if(/第[一二三四]声/.test(String(item.answer || ""))
        && /第几声|声调/.test(text)) return true;
    return false;
  }

  zhTextHTML = function zhTextHTML(s){
    var chinese = !state.suppressRuby
      && (state.subject === "chinese"
      || (zhSession && zhSession.subject === "chinese"));
    return (chinese ? rubyHTML(s) : esc(String(s)))
      .replace(/(\d+)\/(\d+)/g,
        '<span class="frac"><span class="frac-n">$1</span>'
        + '<span class="frac-d">$2</span></span>')
      .replace(/□/g, '<span class="q-blank">□</span>');
  };

  /* ---------- lesson volume: ~50 stars / ~20 minutes ----------
     sean, 2026-12-31: 数学语文默认一节接近英语（约50星，
     上下浮动5），时长接近英语的18–24分钟。每题星星和难度
     倍数都不动，只增加题量：简单36题（×1/3≈12星），
     默认50题（≈50星），挑战50题（×2≈100星）。题目先用
     本课生成器反复生成去重，不够再用同年级易错题补，
     还不够就把前面的题换个选项顺序再练一遍（间隔复习），
     保证每节课都达到题量。其中4题换成连线题。 */
  var ZH_ITEM_TARGET = {easy:36, default:50, hard:50};
  var ZH_MATCH_COUNT = 4;
  gradeOfLesson = function gradeOfLesson(lesson){
    var id = (lesson && lesson.id) || "";
    var m = /-g(\d)/.exec(id);
    if(m) return parseInt(m[1], 10);
    var sub = (lesson && lesson.sub) || "";
    var names = ["一", "二", "三", "四", "五", "六"];
    for(var i = 0; i < names.length; i++)
      if(sub.indexOf(names[i] + "年级") > -1) return i + 1;
    return 2;
  };
  zhItemKey = function zhItemKey(item){
    return [item.kind || "choice", item.text || "",
      item.bigText || "", item.subText || "", item.pic || "",
      item.answer || "", item.model || ""].join("|");
  };
  expandZhItems = function expandZhItems(subject, L, diff){
    var target = ZH_ITEM_TARGET[diff] || 50;
    var grade = gradeOfLesson(L);
    var items = [], seen = {};
    function add(list){
      var added = 0;
      (list || []).forEach(function(item){
        if(!item || items.length >= target) return;
        var k = zhItemKey(item);
        if(seen[k]) return;
        seen[k] = 1;
        items.push(item);
        added++;
      });
      return added;
    }
    add(L.build(diff));
    var guard = 0;
    while(items.length < target && guard++ < 14){
      if(!add(L.build(diff))) break;
    }
    guard = 0;
    while(items.length < target && guard++ < 8){
      var traps = subject === "math"
        ? (typeof buildMathTrapItems === "function"
            ? buildMathTrapItems(grade, diff, 12) : [])
        : (typeof buildZhTrapItems === "function"
            ? buildZhTrapItems(grade, diff, 12) : []);
      if(!add(traps)) break;
    }
    /* spaced review: repeat earlier choice items with the
       options reshuffled, never the same question twice in
       a row, until the lesson reaches its volume */
    if(items.length && items.length < target){
      var pool = items.filter(function(item){
        return item.choices && item.answer !== undefined;
      });
      var src = pool.length ? pool : items;
      var order = shuffle(src.slice());
      var oi = 0;
      guard = 0;
      while(items.length < target && guard++ < target * 3){
        var base = order[oi % order.length]; oi++;
        if(zhItemKey(base) === zhItemKey(items[items.length - 1])
            && order.length > 1) continue;
        var copy = {};
        Object.keys(base).forEach(function(k){ copy[k] = base[k]; });
        if(copy.choices) copy.choices = shuffle(copy.choices.slice());
        items.push(copy);
      }
    }
    /* weave in 连线题： replace evenly spaced choice items so
       the star count stays exactly the target */
    var matchMakers = [];
    for(var mi = 0; mi < ZH_MATCH_COUNT; mi++){
      var maker = subject === "math"
        ? buildMathMatchItem(diff, grade)
        : buildChineseMatchItem(diff, grade);
      if(maker) matchMakers.push(maker);
    }
    if(matchMakers.length && items.length > matchMakers.length + 4){
      var step = Math.floor(items.length / (matchMakers.length + 1));
      matchMakers.forEach(function(mk, i){
        var pos = Math.min(items.length - 1, step * (i + 1));
        var tries = 0;
        while(pos < items.length - 1
            && items[pos].kind !== "choice"
            && items[pos].kind !== undefined
            && tries++ < items.length) pos++;
        if(items[pos].kind === "choice"
            || items[pos].kind === undefined)
          items[pos] = mk;
      });
    }
    /* 简单模式描红不再是题目 (sean, 2026-12-31: 开头就要把
       对应的生字描红，不要以题目的形式出现）: the question
       list stays pure questions (36题, stars unchanged) and
       the opening tracing is picked by zhEasyTraceCands and
       run before the teach slides in startZhLesson. */
    return items;
  };

  /* 语文简单模式开头描红的生字/拼音 (sean, 2026-12-31):
     pinyin lessons trace the pinyin they teach (with
     pronunciation), other lessons trace the lesson's own
     生字 — every one whose stroke order is verified in
     TRACE_SETS, never invented, in lesson order. Text/poem
     lessons with no single-生字 answers fall back to up to
     four verified 生字 that actually appear in the lesson's
     items. Default/Hard get no opening tracing.
     二年级及以上不要拼音描红，增加生字笔顺描红 (sean,
     2026-12-31): a lesson whose own grade is 2 or above
     never traces pinyin, whatever its title says; instead
     it traces the 生字 of its own 生字词 (the short word
     answers, up to six characters, in lesson order) — the
     grade 2-6 生字 are registered in TRACE_SETS by the
     Chinese chunk. Ungraded lessons （基础教学 / 拼音 /
     识字） and grade 1 keep pinyin tracing. */
  function zhLessonGrade(L){
    var m = /-g(\d)/.exec((L && L.id) || "");
    if(m) return parseInt(m[1], 10);
    var sub = (L && L.sub) || "";
    var names = ["一", "二", "三", "四", "五", "六"];
    for(var i = 0; i < names.length; i++)
      if(sub.indexOf(names[i] + "年级") > -1) return i + 1;
    return 0;
  }
  function zhEasyTraceCands(L, items){
    if(typeof traceHasChar !== "function") return [];
    var grade2Up = zhLessonGrade(L) >= 2;
    var pinyinLesson = !grade2Up
      && (/py-|initials|finals|whole|tones|blend|pinyin/
        .test(L.id || "")
        || /拼音|声母|韵母|声调|拼读/.test(L.title || ""));
    var cand = [], candSeen = {};
    function addCand(type, value, cap){
      var k = type + ":" + value;
      if(candSeen[k]) return;
      if(cap && cand.length >= cap) return;
      candSeen[k] = 1;
      cand.push({type:type, value:value});
    }
    items.forEach(function(item){
      if(!item) return;
      [item.answer, item.bigText].forEach(function(v){
        if(typeof v !== "string") return;
        v = v.trim();
        if(pinyinLesson){
          if(tracePinyinKnown(v)) addCand("pinyin", v);
          else if(/^[a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]+$/.test(v)
              && /[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(v))
            addCand("syllable", v);
        }else if(grade2Up){
          /* 本课生字词里的生字： short word answers only, so
             retell sentences do not flood the opening */
          if(v.length <= 4)
            for(var ci = 0; ci < v.length; ci++)
              if(traceHasChar(v.charAt(ci)))
                addCand("char", v.charAt(ci), 6);
        }else if(v.length === 1 && traceHasChar(v)){
          addCand("char", v);
        }
      });
    });
    if(!pinyinLesson && !cand.length){
      items.forEach(function(item){
        if(cand.length >= 4 || !item) return;
        var text = String(item.text || "")
          + String(item.bigText || "");
        for(var ci = 0; ci < text.length; ci++){
          if(traceHasChar(text.charAt(ci))){
            addCand("char", text.charAt(ci), 4);
            break;
          }
        }
      });
    }
    return cand;
  }

  /* 开头描红： trace the lesson's 生字/拼音 first, before the
     teach slides and before any question. Not a question: no
     第X题, no stars, no correct count — finishing the last
     glyph goes on to the lesson. */
  function renderZhOpeningTrace(cands, onDone){
    var entries = [];
    cands.forEach(function(c){
      var glyph = c.type === "char" ? traceCharGlyph(c.value)
        : c.type === "syllable"
          ? tracePinyinSyllableGlyph(c.value)
          : tracePinyinGlyph(c.value);
      if(glyph && glyph.strokes && glyph.strokes.length)
        entries.push({cand:c, glyph:glyph});
    });
    if(!entries.length){ onDone(); return; }
    if(zhSession) zhSession.stage = "trace-open";
    var isPinyin = entries[0].cand.type !== "char";
    setBubble(isPinyin ? "拼音描红" : "生字描红",
      isPinyin ? "先描拼音，再上课！先听发音，再跟着描红！🔊✍️"
        : "先描生字，再上课！先看Sunny写一遍，再跟着描红！✍️");
    renderTraceSequence("chinese",
      entries.map(function(e){ return e.glyph; }), {
      title:isPinyin ? "拼音描红" : "生字描红",
      phase:"zh",
      quietFinish:true,
      nextLabel:"开始上课 ➡",
      perGlyph:function(glyph, i, total){
        var e = entries[i], c = e.cand;
        return {
          title:(c.type === "char" ? "生字描红" : "拼音描红")
            + " " + (i + 1) + " / " + total,
          name:glyph.say || c.value,
          sub:glyph.sub || "",
          hearFn:function(){
            speakZh((glyph.say || c.value)
              + "。一共" + glyph.strokes.length + "笔："
              + glyph.strokes.map(function(st){
                  return st[0];
                }).join("、"));
          }
        };
      }
    }, function(){
      if(zhSession) zhSession.stage = "teach";
      onDone();
    });
  }

  /* ---------- 连线题 generators (math / chinese) ----------
     Every board passes validateMatchPairs: lefts all differ,
     rights all differ, so exactly one line per card is right. */
  buildMathMatchItem = function buildMathMatchItem(diff, grade){
    var pairs = [], guard = 0;
    while(pairs.length < 4 && guard++ < 200){
      var a, b, expr, ans;
      var mul = diff === "hard" && grade >= 2
        && Math.random() < 0.4;
      if(mul){
        a = ri(2, 9); b = ri(2, 9);
        expr = a + " × " + b; ans = a * b;
      }else if(Math.random() < 0.5){
        var cap = diff === "easy" ? 10 : diff === "hard" ? 50 : 20;
        a = ri(1, cap - 1); b = ri(1, cap - a);
        expr = a + " + " + b; ans = a + b;
      }else{
        var cap2 = diff === "easy" ? 10 : diff === "hard" ? 50 : 20;
        a = ri(2, cap2); b = ri(1, a - 1);
        expr = a + " − " + b; ans = a - b;
      }
      var dup = pairs.some(function(p){
        return p[0] === expr || p[1] === String(ans);
      });
      if(!dup) pairs.push([expr, String(ans)]);
    }
    pairs = validateMatchPairs(pairs);
    if(!pairs) return null;
    return {kind:"match",
      text:"连线题：把算式和它的得数连起来！",
      speak:"连线题！先算一算，再点一个算式，点它的得数，把它们连起来！",
      pairs:pairs,
      hint:"先算出得数，再点算式、点得数",
      explain:pairs.map(function(p){
        return p[0] + " = " + p[1];
      })};
  };
  var ZH_ANTONYMS = [["大","小"],["上","下"],["左","右"],["前","后"],
    ["里","外"],["多","少"],["长","短"],["高","矮"],["胖","瘦"],
    ["冷","热"],["快","慢"],["新","旧"],["开","关"],["笑","哭"],
    ["来","去"],["出","入"],["买","卖"],["问","答"],["黑","白"],
    ["远","近"],["深","浅"],["厚","薄"],["宽","窄"],["轻","重"],
    ["甜","苦"],["香","臭"],["忙","闲"],["干","湿"],["硬","软"],
    ["粗","细"],["升","降"],["胜","败"],["强","弱"],["美","丑"],
    ["真","假"],["动","静"],["进","退"],["聚","散"],["悲","喜"]];
  buildChineseMatchItem = function buildChineseMatchItem(diff, grade){
    var pairs = null, text, speak, hint;
    if(diff === "hard" || grade >= 3
        || typeof CHAR_LESSONS === "undefined"){
      var used = {}, picked = [];
      shuffle(ZH_ANTONYMS.slice()).forEach(function(p){
        if(picked.length >= 4) return;
        if(used[p[0]] || used[p[1]]) return;
        used[p[0]] = 1; used[p[1]] = 1;
        picked.push(p.slice());
      });
      pairs = validateMatchPairs(picked);
      text = "连线题：把词语和它的反义词连起来！";
      speak = "连线题！点一个词语，再点它的反义词，把它们连起来！";
      hint = "想一想意思相反的词";
    }else{
      var pool = [];
      CHAR_LESSONS.forEach(function(lesson){
        (lesson.chars || []).forEach(function(ch){
          pool.push([ch.c, ch.py]);
        });
      });
      pairs = validateMatchPairs(shuffle(pool).slice(0, 24));
      if(pairs) pairs = pairs.slice(0, 4);
      text = "连线题：把生字和它的拼音连起来！";
      speak = "连线题！点一个生字，再点它的拼音，把它们连起来！";
      hint = "读一读生字，想想它的拼音";
    }
    if(!pairs) return null;
    return {kind:"match", text:text, speak:speak, pairs:pairs,
      hint:hint,
      explain:pairs.map(function(p){
        return p[0] + " —— " + p[1];
      })};
  };
  renderZhMatchItem = function renderZhMatchItem(item){
    var s = zhSession;
    /* 生字↔拼音连线： ruby over the 生字 would print its pair */
    state.suppressRuby = s.subject === "chinese"
      && isPinyinTest(item);
    setBubble("第" + (s.idx + 1) + "题 · 连线题", "点一点，连一连！👆");
    var render = function(t){
      return s.subject === "chinese" && !state.suppressRuby
        ? rubyHTML(t) : esc(t);
    };
    main.innerHTML =
      '<section class="panel zh-q" aria-label="连线题">'
      + zhHeadHTML("第 " + (s.idx + 1) + " / " + s.items.length + " 题")
      + dotsHTML(s.items.length, s.idx)
      + '<p class="q-text">' + zhTextHTML(item.text) + "</p>"
      + matchBoardHTML(item.pairs, {
          aria:item.text, renderLeft:render, renderRight:render})
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p></section>';
    var wrongSpoken = false, recordedPairs = {};
    bindMatchBoard(main, item.pairs, function(mistakes){
      if(s.answered || s.stage !== "item") return;
      s.answered = true;
      state.suppressRuby = false; /* settled: annotation back */
      stopZhAwait();
      if(!mistakes && typeof creditZhMistake === "function")
        item.pairs.forEach(function(p){
          if(creditZhMistake(s.subject,
              {text:item.text + " " + p[0], answer:p[1]}))
            s.fixed = (s.fixed || 0) + 1;
        });
      if(!mistakes) state.streak++;
      else state.streak = 0;
      zhPraiseAdvance(pickZhPraise(),
        "连线全对：" + (item.explain || []).join("，") + "！",
        mistakes ? 0.5 : 1);
    }, function(mistakes, li, ri){
      state.streak = 0;
      sunnyReact("gentle");
      /* a wrong line is a mistake too: record the pair once */
      if(li !== undefined && !recordedPairs[li]
          && item.pairs[li] && item.pairs[ri]){
        recordedPairs[li] = true;
        recordZhMistake(s.subject, s.lesson,
          {text:item.text + " " + item.pairs[li][0],
           answer:item.pairs[li][1],
           trap:item.hint || ""},
          item.pairs[ri][1]);
      }
      var gentle = pickZhGentle();
      setFeedback(gentle + "！" + (item.hint || "再想一想")
        + "，再试一次！", "try");
      if(!wrongSpoken){
        wrongSpoken = true;
        speakZh(gentle + "！" + (item.hint || "再想一想")
          + "，再试一次！");
      }
    });
    beginAwait({
      lang:"zh", fun:true, voiceCheck:false,
      listenText:"点一点，连一连！👆",
      tapText:"点一点，连一连！👆",
      promptSpeak:item.speak,
      promptRate:0.92,
      check:function(){ return null; },
      idleFeedback:function(){
        return "Sunny 在等你哦！点一个，再点它连的那个！👀";
      },
      idleSpeak:function(stage){
        if(stage === 1) return "想一想，点一个，再点它应该连的那个哦！";
        return item.speak;
      },
      onCorrect:function(){}
    });
  };

  renderZhHome = function renderZhHome(subject){
    if(!auth || authExpired){
      renderLogin(authExpired ? "Please log in again. 请重新登录。" : "");
      return;
    }
    clearFlow(); cancelSpeech(); releaseMic(); relaxCleanup();
    state.inWarmup = false; state.inReview = false; state.inRecap = false;
    setPhase("home");
    setScene("home");
    paintSubjectChrome();
    var cfg = ZH_SUBJECTS[subject];
    var greetName = childName();
    if((subject === "math" && mathTrack === "basic")
        || (subject === "chinese" && chineseTrack === "basic"))
      sayZh("基础教学时间！🌱",
        "没学过也没关系，从🌱零基础起步开始，一步一步来！",
        "基础教学时间！没学过也没关系，先点开零基础起步，从第一课开始，一步一步来！");
    else if(subjectTrack(subject) === "trace")
      sayZh("笔顺描红时间！✍️",
        subject === "chinese" ? "选一个生字，先看笔顺，再跟着描红！"
          : subject === "math" ? "选一个数字，先看笔顺，再跟着描红！"
          : "选一个字母，先看笔顺，再跟着描红！",
        "笔顺描红时间！选一个"
          + (subject === "chinese" ? "生字" : "数字")
          + "，先看Sunny一笔一笔写，再跟着描红！");
    else if(subject === "chinese" && chineseTrack === "books")
      sayZh("绘本时间！🌈",
        "选一本绘本，Sunny读给你听！",
        "绘本时间！选一本绘本，点读每一页，Sunny读给你听！");
    else
      sayZh("你好！我是 Sunny！", cfg.greetingText,
        greetName
          ? cfg.greetingSpeak.replace("你好！", "你好，" + greetName + "！")
          : cfg.greetingSpeak);
    var doneMap = readDone();
    var sections = badgeLegendHTML(subject === "chinese")
      + gradeBarHTML(subject, doneMap)
      + textbookHTML(subject, doneMap, readHistory());
    paintStarPill();
    main.innerHTML =
      subjectSwitcherHTML()
      + sections
      + '<div id="' + subject + 'MistakeWrap">'
      + zhMistakeSectionHTML(subject) + "</div>"
      + '<div id="starWrap">' + starSectionHTML() + "</div>"
      + '<div class="how">'
      + cfg.how.map(function(h){
          return '<div><span class="big-ico">' + h[0] + "</span>"
            + subjectRuby(subject, h[1]) + "</div>";
        }).join("")
      + "</div>"
      + '<p class="grownups">' + subjectRuby(subject, cfg.grownups)
      + "</p>";
    bindSubjectSwitcher(main);
    bindStarSection();
    bindZhUserBar();
    bindZhMistakeSection(subject);
    Array.prototype.forEach.call(main.querySelectorAll("[data-zh-lesson]"),
      function(btn){
        btn.addEventListener("click", function(){
          renderZhStart(subject, btn.getAttribute("data-zh-lesson"));
        });
      });
    bindTextbook(main, subject);
  };

  renderMathHome = function renderMathHome(){ renderZhHome("math"); };

  renderChineseHome = function renderChineseHome(){ renderZhHome("chinese"); };


  renderZhStart = function renderZhStart(subject, id){
    var L = zhLessonById(subject, id);
    if(!L){ renderHome(); return; }
    clearFlow(); cancelSpeech(); relaxCleanup();
    setPhase("start");
    setScene("school", L);
    paintSubjectChrome();
    var cfg = ZH_SUBJECTS[subject];
    setBubble(L.title + "！", "先听Sunny讲一讲，再开始练习。选好难度，点开始！");
    speakZh(cfg.name + "课：" + L.title
      + "。先听Sunny讲一讲，再开始练习。选好难度，点开始！", 0.95);
    main.innerHTML =
      '<section class="panel"><div class="start-head">'
      + '<span class="start-ico" aria-hidden="true">' + L.ico + "</span>"
      + '<span class="group-titles"><span class="group-name">'
      + subjectRuby(subject, L.title)
      + '</span><span class="group-sub">'
      + subjectRuby(subject, L.sub)
      + "</span></span></div>"
      + '<div class="word-strip" style="margin:4px 0 18px">'
      + '<span class="word-chip">📖 ' + subjectRuby(subject, "先讲基础")
      + "</span>"
      + '<span class="word-chip">✏️ ' + subjectRuby(subject, "再做练习")
      + "</span>"
      + '<span class="word-chip">⭐ ' + subjectRuby(subject, "答对得星星")
      + "</span></div>"
      + repeatNoticeHTML(subject + ":" + id,
          effectiveDifficulty(subject + ":" + id))
      + "<h2>🎚️ " + subjectRuby(subject, "难度") + "</h2>"
      + '<p class="sub">'
      + (easyLockedFor(subject + ":" + id)
          ? "🔒 " + subjectRuby(subject, "五年级啦，低年级课程简单模式已关闭")
            + " · "
          : subjectRuby(subject, "简单") + " ⭐×1/3 · ")
      + subjectRuby(subject, "默认")
      + " ⭐×1 · " + subjectRuby(subject, "挑战") + " ⭐×2<br>"
      + subjectRuby(subject,
          "简单36题约12星 · 默认50题约50星 · 挑战50题约100星")
      + "</p>"
      + subjectDifficultyHTML(subject + ":" + id)
      + micBoxHTML("start", subject + ":" + id)
      + '<div class="action-row">'
      + '<button type="button" class="btn green big" id="zhStartBtn">'
      + "▶ " + subjectRuby(subject, "开始") + "</button>"
      + '<button type="button" class="btn big" id="zhStartHomeBtn">'
      + "🏠 " + subjectRuby(subject, "回主页")
      + "</button></div></section>";
    bindSubjectDifficulty(main);
    bindRepeatNotice(main, subject + ":" + id);
    paintMicBoxes();
    $("zhStartBtn").addEventListener("click", function(){
      ding(); startZhLesson(subject, id);
    });
    $("zhStartHomeBtn").addEventListener("click", function(){
      ding(); renderHome();
    });
  };


  var zhSession = null;
  startZhLesson = function startZhLesson(subject, id){
    var L = zhLessonById(subject, id);
    if(!L || state.starting) return;
    state.starting = true;
    ensureAudio();
    /* lock the difficulty in before any microphone decision, so
       Easy is recognised as no-mic from the very first step;
       Amelia's locked lower-grade lessons fall back to Default */
    var effDiff = effectiveDifficulty(subject + ":" + id);
    state.lessonDifficulty = effDiff;
    var begin = function(){
      state.starting = false;
      clearFlow(); cancelSpeech(); relaxCleanup();
      state.lessonDifficulty = effDiff;
      state.starCreditRaw = 0; state.starCreditAwarded = 0;
      state.sectionStarStart = 0;
      state.lessonStars = 0; state.streak = 0;
      beginRepeatRun(subject + ":" + L.id, state.lessonDifficulty);
      var diff = state.lessonDifficulty;
      var items = expandZhItems(subject, L, diff);
      var slides = L.teach(diff);
      /* uniqueness validation at generation, for every
         choice question in the lesson and every teach-slide
         quiz, whatever builder produced it (math mq already
         validates; Chinese static pools land here): exactly
         one correct answer among the choices, always. */
      items.forEach(function(item){
        if(item && item.choices
            && item.answer !== undefined
            && item.answer !== null)
          item.choices = validateChoices(item.answer,
            item.choices, item.isCorrect || null);
        if(item) delete item.isCorrect;
      });
      slides.forEach(function(slide){
        if(slide && slide.quiz && slide.quiz.choices
            && slide.quiz.answer !== undefined)
          slide.quiz.choices = validateChoices(
            slide.quiz.answer, slide.quiz.choices,
            slide.quiz.isCorrect || null);
        if(slide && slide.quiz) delete slide.quiz.isCorrect;
      });
      zhSession = {
        subject:subject, lesson:L,
        slides:slides, slideIdx:0,
        items:items, idx:0, correct:0, fixed:0,
        answered:false, stage:"teach"
      };
      state.unitsDone = 0;
      state.unitsTotal = items.length;
      dbgLog(subject + " lesson started: " + L.id
        + " difficulty " + diff + " items " + items.length);
      setScene("school", L);
      /* 语文简单模式开头先描红对应的生字/拼音，不是题目，
         描完才讲基础、做练习 (sean, 2026-12-31) */
      if(subject === "chinese" && diff === "easy"){
        var traceCands = zhEasyTraceCands(L, items);
        if(traceCands.length){
          renderZhOpeningTrace(traceCands, function(){
            renderTeachSlide();
          });
          return;
        }
      }
      renderTeachSlide();
    };
    if(effDiff === "easy"){
      /* Easy: listening + tap only — never ask for the
         microphone, no pronunciation/answer checking */
      releaseMic();
      begin();
    }else{
      primeMic(begin); /* Default/Hard: tap or speak, ASR checks */
    }
  };

  zhHeadHTML = function zhHeadHTML(label){
    var s = zhSession, dm = diffMeta(lessonDiff());
    return '<div class="q-head"><span class="stage-tag">'
      + s.lesson.ico + " " + subjectRuby(s.subject, s.lesson.title)
      + "</span>"
      + '<span class="q-count">' + subjectRuby(s.subject, label)
      + "</span>"
      + '<span class="stage-tag diff-' + dm.id + '">' + dm.ico + " "
      + subjectRuby(s.subject, dm.zh) + " · " + dm.stars
      + "</span></div>";
  };

  /* from-zero explanation slides before practice: Sunny teaches
     with a picture and an example; tap 下一步 to continue
     (Easy: Sunny also moves on by herself) — never any mic here */
  renderTeachSlide = function renderTeachSlide(){
    var s = zhSession;
    state.suppressRuby = false; /* teaching keeps its annotation */
    if(!s){ renderHome(); return; }
    if(s.slideIdx >= s.slides.length){ renderZhItem(); return; }
    s.stage = "teach";
    setPhase("zh");
    var slide = s.slides[s.slideIdx];
    /* a teach-slide mini-quiz that tests pinyin gets no ruby on
       its question/choices; the teaching text above keeps it */
    var quizPlain = s.subject === "chinese" && slide.quiz
      && isPinyinTest(slide.quiz);
    var quizRuby = function(t){
      return quizPlain ? esc(String(t))
        : subjectRuby(s.subject, t);
    };
    setBubble(slide.title, "听Sunny讲一讲 👀");
    main.innerHTML =
      '<section class="panel zh-q teach" aria-label="基础说明">'
      + zhHeadHTML("基础说明 " + (s.slideIdx + 1) + " / "
          + s.slides.length)
      + dotsHTML(s.slides.length, s.slideIdx)
      + (slide.pic
          ? '<div class="q-pic teach-pic" aria-hidden="true">'
            + slide.pic + "</div>"
          : "")
      + '<h2 class="teach-title">'
      + subjectRuby(s.subject, slide.title) + "</h2>"
      + '<p class="teach-text">' + zhTextHTML(easyNoMic()
          ? easySpeakText(slide.text) : slide.text) + "</p>"
      + (slide.quiz
          ? '<div class="teach-quiz"><p class="teach-quiz-q">'
            + "🙋 小互动：" + quizRuby(slide.quiz.q)
            + '</p><div class="teach-quiz-row">'
            + slide.quiz.choices.map(function(c, ci){
                return '<button type="button" class="teach-quiz-btn"'
                  + ' data-teach-quiz="' + ci + '">'
                  + quizRuby(String(c)) + "</button>";
              }).join("")
            + "</div></div>"
          : "")
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="teachAgainBtn">'
      + "🔊 " + subjectRuby(s.subject, "再听一遍") + "</button>"
      + '<button type="button" class="btn green big" id="teachNextBtn">'
      + subjectRuby(s.subject, s.slideIdx >= s.slides.length - 1
          ? "开始练习" : "下一步") + " ➜</button>"
      + '<button type="button" class="btn big" id="teachSkipBtn">'
      + subjectRuby(s.subject, "跳过讲解")
      + "</button></div></section>";
    if(slide.quiz){
      Array.prototype.forEach.call(
        main.querySelectorAll("[data-teach-quiz]"), function(btn){
          btn.addEventListener("click", function(){
            var picked = slide.quiz.choices[
              parseInt(btn.getAttribute("data-teach-quiz"), 10)];
            if(String(picked) === String(slide.quiz.answer)){
              if(slide.quiz._missed
                  && typeof creditZhMistake === "function"
                  && creditZhMistake(s.subject,
                      {text:slide.quiz.q,
                       answer:slide.quiz.answer}))
                s.fixed = (s.fixed || 0) + 1;
              slide.quiz._done = true;
              ding();
              btn.classList.add("correct");
              Array.prototype.forEach.call(
                main.querySelectorAll("[data-teach-quiz]"),
                function(b){ b.disabled = true; });
              setFeedback("🎉 答对啦！你真棒！点“下一步”继续！",
                "good");
              speakZh("答对啦！你真棒！", 0.95);
            }else{
              btn.classList.add("wrong");
              btn.disabled = true;
              if(!slide.quiz._missed){
                slide.quiz._missed = true;
                recordZhMistake(s.subject, s.lesson,
                  {text:slide.quiz.q, answer:slide.quiz.answer,
                   trap:slide.quiz.hint || ""}, picked);
              }
              setFeedback("💡 " + (slide.quiz.hint
                || "再想一想，点另一个试试！"), "try");
              if(quizPlain && $("feedback"))
                $("feedback").innerHTML = esc("💡 "
                  + (slide.quiz.hint
                    || "再想一想，点另一个试试！"));
            }
          });
        });
    }
    $("teachAgainBtn").addEventListener("click", function(){
      ding(); renderTeachSlide();
    });
    $("teachNextBtn").addEventListener("click", function(){
      ding(); advanceTeach();
    });
    $("teachSkipBtn").addEventListener("click", function(){
      ding(); skipTeach();
    });
    beginAwait({
      lang:"zh", fun:true, maxIdleRounds:3,
      listenText:"听完点“下一步”哦！👆",
      tapText:"听完点“下一步”哦！👆",
      easyTapText:slide.quiz
        ? "先答小互动，再点“下一步”哦！👆"
        : "听完啦，想一想，也可以点“下一步”哦！👆",
      /* 数学讲解跳步 (checklist 复跑): 有小互动的讲解页绝不
         自动跳步，必须等孩子答题/点下一步；无互动页也留足
         思考时间（讲完后6秒），不数秒连跳1→2→3。 */
      easyAutoMs:slide.quiz ? 0 : 6000,
      onEasyAuto:function(){
        if(slide.quiz && !slide.quiz._done) return;
        advanceTeach();
      },
      promptSpeak:slide.speak,
      promptRate:0.92,
      check:function(alts){
        var t = String(alts[0] || "");
        if(/下一步|继续|懂了|明白|好了|开始|next/i.test(t))
          return {ok:true, action:"next"};
        if(/再听|重复|再说/.test(t)) return {ok:true, action:"again"};
        return null;
      },
      wrongFeedback:function(){
        return "点“下一步”按钮哦！";
      },
      helpSpeak:function(){ return "点下面的下一步按钮！"; },
      idleFeedback:function(){
        return "听完啦？点“下一步”哦！👀";
      },
      idleSpeak:function(){
        return "听完了吗？点下一步哦！";
      },
      onIdleGiveUp:function(){
        /* 小互动没答不许因闲置被跳过 */
        if(slide.quiz && !slide.quiz._done){
          renderTeachSlide(); return;
        }
        advanceTeach();
      },
      onCorrect:function(matched){
        if(matched && matched.action === "again"){
          renderTeachSlide(); return;
        }
        advanceTeach();
      }
    });
  };

  stopZhAwait = function stopZhAwait(){
    if(state.await) state.await.done = true;
    state.await = null;
    clearIdle(); stopListening(); cancelSpeech();
    sunny.classList.remove("attract", "attract-bounce", "attract-spin");
  };

  advanceTeach = function advanceTeach(){
    var s = zhSession; if(!s) return;
    stopZhAwait();
    s.slideIdx++;
    if(s.slideIdx >= s.slides.length) renderZhItem();
    else renderTeachSlide();
  };

  skipTeach = function skipTeach(){
    var s = zhSession; if(!s) return;
    stopZhAwait();
    s.slideIdx = s.slides.length;
    renderZhItem();
  };


  renderZhItem = function renderZhItem(){
    var s = zhSession;
    state.suppressRuby = false; /* choice/match re-set it below */
    if(!s){ renderHome(); return; }
    if(s.idx >= s.items.length){ renderZhFinish(); return; }
    var item = s.items[s.idx];
    s.answered = false;
    s.attempts = 0; /* choice questions allow two tries */
    s.mistakeRecorded = false; /* this item already in 错题本 */
    s.stage = "item";
    state.unitsDone = s.idx;
    state.unitsTotal = s.items.length;
    setPhase("zh");
    if(item.kind === "read") renderZhReadItem(item);
    else if(item.kind === "speak") renderZhSpeakItem(item);
    else if(item.kind === "match") renderZhMatchItem(item);
    else renderZhChoiceItem(item);
  };

  nextZhItem = function nextZhItem(){
    var s = zhSession; if(!s){ renderHome(); return; }
    state.pendingNext = null;
    s.idx++;
    renderZhItem();
  };

  zhPraiseAdvance = function zhPraiseAdvance(praiseLine, confirmText, raw){
    var s = zhSession;
    if(raw === undefined || raw === null) raw = 1;
    /* Per-item stars at each course's own rate: 1 raw star
       per item, Hard double, Easy a third, all scaled in
       awardStars. Lesson volume (expandZhItems) makes a
       Default lesson ~50 items ≈ 50 stars, close to English.
       A second-try answer pays half (raw 0.5). Lesson time
       is only counted into the weekly balance statistics. */
    var half = raw < 1;
    /* answering a question that is in the mistake book
       correctly marks that mistake 已订正 (recorded, with the
       date) instead of leaving it looking unfinished forever */
    if(s && s.items[s.idx]
        && typeof creditZhMistake === "function"
        && creditZhMistake(s.subject, s.items[s.idx]))
      s.fixed = (s.fixed || 0) + 1;
    var earned = awardStars(raw);
    var creditNote = (typeof starCreditNote === "function")
      ? starCreditNote(earned) : "";
    ding();
    confetti(45 + Math.min(60, state.streak * 10));
    starBurst(4 + Math.min(10, state.streak * 2));
    setListen("done", "⭐", praiseLine);
    setFeedback("⭐ " + praiseLine
      + (half
          ? "  第二次答对，星星减半"
            + (earned > 0 ? "，+" + earned + " ⭐"
                : creditNote ? "，" + creditNote : "")
          : (earned > 0 ? "  +" + earned + " ⭐"
              : creditNote ? "  " + creditNote : ""))
      + (state.streak >= 2 ? "  🔥×" + state.streak : ""), "good");
    setBubble(praiseLine + " 🎉", confirmText || "太棒了！");
    state.pendingNext = function(){
      state.pendingNext = null; nextZhItem();
    };
    speakZh(praiseLine + "！" + (confirmText || ""), 0.95, function(){
      setTimeout(function(){
        if(state.pendingNext){ var f = state.pendingNext; f(); }
      }, 450);
    });
    /* 答对计数只算第一次答对；第二次/连错后答对单独计数，
       完成页不再把半星题也算成全对 */
    if(s){ if(half) s.halfCorrect = (s.halfCorrect || 0) + 1;
      else s.correct++; }
  };


  /* voice answer checking for choice items: numbers (Chinese,
     digits, English), fractions, choice labels and aliases */
  checkZhVoice = function checkZhVoice(item, text){
    if(!text) return null;
    if(item.matchVoice){
      var y = item.matchVoice(text);
      if(y !== null && y !== undefined)
        return {ok:true, yours:String(y),
          correct:String(y) === item.answer};
      return null;
    }
    if(item.frac){
      var f = parseSpokenFraction(text);
      if(!f) return null;
      return {ok:true, yours:fracStr(f.n, f.d),
        correct:f.n * item.frac.d === item.frac.n * f.d};
    }
    if(item.value !== null && item.value !== undefined){
      var v = parseSpokenNumber(text);
      if(v === null) return null;
      return {ok:true, yours:String(v), correct:v === item.value};
    }
    var t = String(text).replace(/\s+/g, "");
    var lower = String(text).toLowerCase();
    /* longest match wins, exact match beats everything, so
       saying "zh" is not heard as "z" and "ai" not as "a" */
    var best = null, bestScore = -1;
    for(var i = 0; i < item.choices.length; i++){
      var c = item.choices[i];
      var aliases = [c].concat(
        (item.voiceAliases && item.voiceAliases[c])
        || (SHAPE_ALIASES[c] ? [SHAPE_ALIASES[c]] : []));
      for(var j = 0; j < aliases.length; j++){
        var alias = String(aliases[j]);
        if(!alias) continue;
        var score = -1;
        if(t === alias || lower === alias.toLowerCase())
          score = 100 + alias.length;
        else if(t.indexOf(alias) > -1
            || lower.indexOf(alias.toLowerCase()) > -1)
          score = alias.length;
        if(score > bestScore){ bestScore = score; best = c; }
      }
    }
    if(best !== null)
      return {ok:true, yours:best, correct:best === item.answer};
    return null;
  };

  renderZhChoiceItem = function renderZhChoiceItem(item){
    var s = zhSession;
    state.suppressRuby = s.subject === "chinese"
      && isPinyinTest(item);
    setBubble("第" + (s.idx + 1) + "题", easyNoMic()
        || s.subject === "chinese"
      ? "点一个答案！👆" : "点一个答案，或者点 🎤 说出答案！");
    /* short options go in one row under the question on wide
       screens (see .q-choices.cols-*), so question + options
       stay on one screen in tablet landscape */
    var maxChoiceLen = 0;
    item.choices.forEach(function(c){
      maxChoiceLen = Math.max(maxChoiceLen, String(c).length);
    });
    var colsCls = maxChoiceLen <= 4
      ? " cols-" + Math.min(item.choices.length, 4) : "";
    main.innerHTML =
      '<section class="panel zh-q' + (item.bigText ? " has-big" : "")
      + '" aria-label="练习题">'
      + zhHeadHTML("第 " + (s.idx + 1) + " / " + s.items.length + " 题")
      + dotsHTML(s.items.length, s.idx)
      + (item.pic
          ? '<div class="q-pic" aria-hidden="true">' + item.pic + "</div>"
          : "")
      + (item.bigText
          ? '<p class="q-big">' + zhTextHTML(item.bigText) + "</p>"
          : "")
      + '<p class="q-text' + (item.big ? " equation" : "") + '">'
      + zhTextHTML(item.text) + "</p>"
      + '<div class="q-choices' + colsCls
      + '" role="group" aria-label="选择答案">'
      + item.choices.map(function(c){
          return '<button type="button" class="q-choice" data-choice="'
            + esc(c) + '" aria-label="答案 ' + esc(c) + '">'
            + zhTextHTML(c) + "</button>";
        }).join("")
      + "</div>"
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p>'
      + '<div class="q-explain" id="zhExplain" hidden></div>'
      + '<div class="action-row" id="zhNextRow" hidden>'
      + '<button type="button" class="btn green big" id="zhNextBtn">'
      + subjectRuby(s.subject, "下一题") + " ➜</button></div></section>";
    Array.prototype.forEach.call(main.querySelectorAll("[data-choice]"),
      function(btn){
        btn.addEventListener("click", function(){
          answerZhChoice(btn.getAttribute("data-choice"), null);
        });
      });
    $("zhNextBtn").addEventListener("click", function(){
      ding(); advanceZhExplain();
    });
    beginZhChoiceAwait(item, item.speak);
  };

  beginZhChoiceAwait = function beginZhChoiceAwait(item, promptSpeak){
    var easy = easyNoMic();
    /* math: spoken answer is a pronunciation check — allowed,
       but only after tapping 🎤. Chinese choice questions are
       tap-only (reading aloud is the Chinese voice practice). */
    var voice = zhSession && zhSession.subject === "math";
    beginAwait({
      lang:"zh", fun:true, voiceCheck:voice,
      recordLabel:"🎤 点这里说答案",
      tapRecordText:"点答案，或点 🎤 说！",
      listenText:easy || !voice ? "点一个答案！👆" : "我在听…说出你的答案！",
      tapText:"点一个答案！👆",
      promptSpeak:voice ? promptSpeak
        : String(promptSpeak).replace(/，?或者说出来[！。]?/g, "！")
            .replace(/或者大声读出来[！。]?/g, ""),
      promptRate:0.92,
      check:function(alts){ return checkZhVoice(item, alts[0]); },
      wrongFeedback:function(){
        return "我没听清，点 🎤 再说一遍，或者点一个答案！";
      },
      helpSpeak:function(){
        return "我没听清。点麦克风按钮再说一遍答案，或者点一个答案哦！";
      },
      idleFeedback:function(){
        return easy || !voice ? "Sunny 在等你哦！点一个答案！👀"
          : "Sunny 在等你哦！点一个答案，或者点 🎤 说出答案！👀";
      },
      idleSpeak:function(stage){
        if(stage === 1) return easy || !voice ? "想一想，点一个答案哦！"
          : "想一想，点一个答案，或者点麦克风说出答案哦！";
        if(stage === 2) return "题目是：" + item.speak + "慢慢想，你可以的！";
        return item.speak + (easy || !voice ? "点一个答案！"
          : "点一个答案，或者点麦克风说出来！");
      },
      onCorrect:function(matched){
        if(matched && matched.parent){ skipZhItem(); return; }
        answerZhChoice(matched.yours, matched);
      }
    });
  };

  /* choice questions (math + chinese) allow two tries: the
     first wrong answer gets a gentle hint only — the wrong
     option is marked and disabled, the correct answer and the
     explanation stay hidden. Second wrong reveals the answer
     with the step-by-step explanation and records the mistake.
     Stars: full on first try, half on second try. */
  var ZH_RETRY_HINTS = [
    "再想想，慢慢来，你可以的",
    "仔细看看题目，再试一次",
    "差一点点，换个想法试试"];
  answerZhChoice = function answerZhChoice(yours, matched){
    var s = zhSession;
    if(!s || s.answered || s.stage !== "item") return;
    var item = s.items[s.idx];
    var correct = matched ? !!matched.correct
      : String(yours) === item.answer;
    if(!correct && (s.attempts || 0) < 1){
      s.attempts = 1;
      state.streak = 0;
      /* record the mistake at the FIRST wrong answer: waiting
         for a second miss meant wrong-then-right (and wrong-
         then-quit) never reached the 错题本 at all. Answering
         it right on the second try then marks it 已订正. */
      if(!s.mistakeRecorded){
        s.mistakeRecorded = true;
        recordZhMistake(s.subject, s.lesson, item, yours);
      }
      stopZhAwait();
      Array.prototype.forEach.call(main.querySelectorAll("[data-choice]"),
        function(card){
          if(card.getAttribute("data-choice") === String(yours)){
            card.classList.add("wrong");
            card.disabled = true;
          }
        });
      setHeard("");
      sunnyReact("gentle");
      sillySound();
      var hint = item.hint || pickOne(ZH_RETRY_HINTS);
      var gentle = pickZhGentle();
      setListen("done", "💪", "再试一次！");
      setFeedback(gentle + "！" + hint + "，还有一次机会哦！", "try");
      setBubble(gentle + "！", hint + "，再试一次！");
      beginZhChoiceAwait(item,
        gentle + "！" + hint + "。还有一次机会，再试一次！");
      return;
    }
    s.answered = true;
    /* settled (right, or second miss): pinyin annotation comes
       back for the praise/explanation. A first miss above keeps
       it hidden so the hint cannot leak the answer. */
    state.suppressRuby = false;
    stopZhAwait();
    Array.prototype.forEach.call(main.querySelectorAll("[data-choice]"),
      function(card){
        card.disabled = true;
        var c = card.getAttribute("data-choice");
        if(c === item.answer) card.classList.add("correct");
        else if(c === String(yours)) card.classList.add("wrong");
      });
    setHeard("");
    if(correct){
      state.streak++;
      if((s.attempts || 0) >= 1)
        zhPraiseAdvance(pickZhPraise(),
          "答案是" + item.answer + "！第二次就答对啦！", 0.5);
      else
        zhPraiseAdvance(pickZhPraise(),
          "答案是" + item.answer + "，太棒了！", 1);
      return;
    }
    state.streak = 0;
    sunnyReact("gentle");
    if(!s.mistakeRecorded){
      s.mistakeRecorded = true;
      recordZhMistake(s.subject, s.lesson, item, yours);
    }
    var gentleLine = pickZhGentle();
    setListen("done", "💡", "听 Sunny 讲一讲");
    setFeedback(gentleLine + "！正确答案是 " + item.answer, "try");
    setBubble(gentleLine + "！", "没关系，听 Sunny 讲一讲！");
    var explain = $("zhExplain");
    explain.hidden = false;
    explain.innerHTML = '<p class="q-explain-title">💡 '
      + subjectRuby(s.subject, "这样想：") + "</p>"
      + '<ol class="q-steps">'
      + (item.explain || []).map(function(step){
          return "<li>" + zhTextHTML(step) + "</li>";
        }).join("")
      + '</ol><p class="q-explain-answer">'
      + subjectRuby(s.subject, "正确答案：") + "<b>"
      + zhTextHTML(item.answer) + "</b></p>";
    var nextRow = $("zhNextRow");
    nextRow.hidden = false;
    /* the explanation can make the panel scroll; bring the
       下一题 button into view so it is never stranded below */
    if(nextRow.scrollIntoView)
      nextRow.scrollIntoView({block:"nearest"});
    s.stage = "explain";
    var speakText = gentleLine + "。正确答案是" + speakify(item.answer)
      + "。我们一起想一想："
      + (item.explain || []).map(speakify).join("。") + "。";
    speakZh(speakText, 0.92, function(){
      if(!zhSession || zhSession !== s || s.stage !== "explain") return;
      beginZhNextListen(s);
    });
  };

  beginZhNextListen = function beginZhNextListen(s){
    var easy = easyNoMic();
    beginAwait({
      lang:"zh", fun:true, maxIdleRounds:3,
      listenText:"看完点“下一题”哦！👆",
      tapText:"看完点“下一题”哦！👆",
      easyTapText:"看完啦，马上自动下一题，也可以点“下一题”哦！👆",
      easyAutoMs:3000,
      onEasyAuto:function(){ nextZhItem(); },
      promptSpeak:easy ? "看完啦！点下一题，或者等一等，Sunny带你继续！"
        : "看完了吗？点下一题按钮！",
      promptRate:0.95,
      check:function(alts){
        var t = String(alts[0] || "");
        if(/下一|继续|好了|懂了|明白|next/i.test(t)) return {ok:true};
        return null;
      },
      wrongFeedback:function(){ return "点“下一题”按钮哦！"; },
      helpSpeak:function(){ return "点下面的下一题按钮！"; },
      idleFeedback:function(){
        return "看完讲解，点“下一题”哦！👀";
      },
      idleSpeak:function(){
        return "看完了吗？点下一题哦！";
      },
      onIdleGiveUp:function(){ nextZhItem(); },
      onCorrect:function(){ nextZhItem(); }
    });
  };

  advanceZhExplain = function advanceZhExplain(){
    if(!zhSession) return;
    stopZhAwait();
    nextZhItem();
  };

  skipZhItem = function skipZhItem(){
    if(!zhSession) return;
    state.streak = 0;
    stopZhAwait();
    nextZhItem();
  };

  zhSkip = function zhSkip(){
    if(state.traceSkipFn){ state.traceSkipFn(); return; }
    var s = zhSession; if(!s) return;
    dbgLog("Skip tapped in zh phase, stage " + s.stage);
    if(state.pendingNext){
      var f = state.pendingNext; state.pendingNext = null;
      clearIdle(); stopListening(); cancelSpeech(); f(); return;
    }
    if(s.stage === "teach"){ advanceTeach(); return; }
    if(s.stage === "explain"){ advanceZhExplain(); return; }
    skipZhItem();
  };


  /* read-aloud item （识字句子 / 古诗）: Sunny models, the child
     reads, ASR checks leniently; three misses and Sunny reads it
     together with the child and moves on — never stuck. In Easy
     there is no reading check at all: Sunny reads it aloud, the
     child just listens, then taps 我听完啦 (or Sunny moves on by
     herself) and still earns the star. */
  renderZhReadItem = function renderZhReadItem(item){
    var s = zhSession;
    var easy = easyNoMic();
    setBubble(easy ? "听一听" : "读一读", easy
      ? "听Sunny读，不用开口哦！👂" : "点 🎤 开始读，Sunny认真听！");
    main.innerHTML =
      '<section class="panel zh-q" aria-label="朗读练习">'
      + zhHeadHTML("第 " + (s.idx + 1) + " / " + s.items.length + " 题")
      + dotsHTML(s.items.length, s.idx)
      + (item.pic
          ? '<div class="q-pic" aria-hidden="true">' + item.pic + "</div>"
          : "")
      + '<p class="q-big">' + zhTextHTML(item.bigText) + "</p>"
      + (item.subText
          ? '<p class="q-sub">' + zhTextHTML(item.subText) + "</p>"
          : "")
      + '<p class="q-text">' + zhTextHTML(easy
          ? easySpeakText(item.text) : item.text) + "</p>"
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p>'
      + '<div class="action-row">'
      + '<button type="button" class="btn big" id="readAgainBtn">'
      + "🔊 " + subjectRuby(s.subject, "再听一遍") + "</button>"
      + (easy
          ? '<button type="button" class="btn green big" '
            + 'id="readDoneBtn">' + subjectRuby(s.subject, "我听完啦")
            + " ➜</button>"
          : "")
      + "</div></section>";
    $("readAgainBtn").addEventListener("click", function(){
      ding(); renderZhReadItem(item);
    });
    function finishEasyRead(){
      if(s.answered) return;
      s.answered = true;
      stopZhAwait();
      state.streak++;
      zhPraiseAdvance("听得真认真", "我们继续！");
    }
    if(easy) $("readDoneBtn").addEventListener("click", function(){
      ding(); finishEasyRead();
    });
    var cfg = {
      lang:"zh", fun:true, voiceCheck:!easy,
      recordLabel:"🎤 点这里开始读",
      tapRecordText:"准备好啦？点 🎤！",
      listenText:easy ? "听Sunny读，听完点“我听完啦”！👂"
        : "我在听…大声读出来！",
      tapText:easy ? "听Sunny读，听完点“我听完啦”！👂"
        : "点 🎤 按钮开始读，Sunny认真听！",
      easyTapText:"听Sunny读，听完马上自动继续，也可以点“我听完啦”！👂",
      easyAutoMs:3000,
      onEasyAuto:finishEasyRead,
      promptSpeak:item.speak,
      promptRate:0.9,
      check:function(alts){
        return item.checkText(alts[0]) ? {ok:true} : null;
      },
      wrongFeedback:function(attempts){
        return attempts >= 2
          ? "差一点点，再听Sunny读一遍，跟着读！"
          : "再试一次，大声一点！💪";
      },
      helpSpeak:function(){ return item.helpSpeak; },
      idleFeedback:function(){
        return easy ? "听Sunny读一读哦！👀" : "Sunny 在等你读哦！👀";
      },
      idleSpeak:function(stage){
        if(easy) return stage === 1 ? "听Sunny读一读！" : item.helpSpeak;
        if(stage === 1) return "大声读出来，我在听！";
        return item.helpSpeak;
      },
      onWrong:function(attempts){
        if(attempts >= 3){
          /* read it together and move on, no star, no scolding */
          cfg.done = true;
          if(state.await === cfg) state.await = null;
          clearIdle(); stopListening();
          state.streak = 0;
          recordZhMistake(s.subject, s.lesson,
            {text:item.text || item.bigText || "朗读",
             answer:item.bigText || item.helpSpeak || "",
             trap:"朗读没读对，多跟Sunny读几遍"},
            "没读对");
          setListen("done", "💡", "我们一起读");
          setFeedback("没关系，我们一起读一遍，下次就会啦！", "try");
          state.pendingNext = function(){
            state.pendingNext = null; nextZhItem();
          };
          speakZh("没关系，我们一起读：" + item.helpSpeak, 0.9,
            function(){
              setTimeout(function(){
                if(state.pendingNext){ var f = state.pendingNext; f(); }
              }, 450);
            });
          return true;
        }
        return false;
      },
      onCorrect:function(matched){
        if(matched && matched.parent){ skipZhItem(); return; }
        if(s.answered) return;
        s.answered = true;
        state.streak++;
        zhPraiseAdvance(item.praiseText || pickZhPraise(), "读得真好！");
      }
    };
    beginAwait(cfg);
  };


  /* speak-a-sentence item （看图说话）: any real sentence earns
     praise and a star; too short gets a gentle nudge, then a
     model sentence — always encouraging. In Easy Sunny says the
     model sentence and the child just listens and taps 我听完啦
     (or Sunny moves on by herself); nothing is recorded. */
  renderZhSpeakItem = function renderZhSpeakItem(item){
    var s = zhSession;
    var easy = easyNoMic();
    setBubble(easy ? "听一听" : "看图说话", easy
      ? "听Sunny说一句话！👂" : "把看到的说成一句话！");
    main.innerHTML =
      '<section class="panel zh-q" aria-label="看图说话">'
      + zhHeadHTML("第 " + (s.idx + 1) + " / " + s.items.length + " 幅图")
      + dotsHTML(s.items.length, s.idx)
      + '<div class="q-pic scene-pic" aria-hidden="true">' + item.pic
      + "</div>"
      + '<p class="q-text">' + zhTextHTML(easy
          ? "图上有什么？听Sunny说一说。" : item.text) + "</p>"
      + (easy
          ? '<p class="q-sub">' + zhTextHTML("可以这样说：" + item.model)
            + "</p>"
          : item.starter
            ? '<p class="q-sub">' + zhTextHTML(item.starter) + "</p>"
            : "")
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p>'
      + '<div class="action-row">'
      + '<button type="button" class="btn green big" id="speakDoneBtn">'
      + subjectRuby(s.subject, easy ? "我听完啦" : "我说完了")
      + " ➜</button></div></section>";
    function finishSpeakTap(){
      if(s.answered) return;
      if(state.micBlocked || easy){
        /* Easy never opens the mic (and a blocked mic cannot hear
           the child): trust the tap, no voice checking */
        s.answered = true;
        stopZhAwait();
        state.streak++;
        zhPraiseAdvance(easy ? "听得真好" : "说得真好！", item.model);
      }else{
        skipZhItem();
      }
    }
    $("speakDoneBtn").addEventListener("click", function(){
      ding(); finishSpeakTap();
    });
    var cfg = {
      lang:"zh", fun:true, voiceCheck:!easy,
      recordLabel:"🎤 点这里开始说",
      tapRecordText:"准备好啦？点 🎤！",
      listenText:easy ? "听Sunny说，听完点“我听完啦”！👂"
        : "我在听…说一句话！",
      tapText:easy ? "听Sunny说，听完点“我听完啦”！👂"
        : "点 🎤 按钮说一句话！",
      easyTapText:"听Sunny说，听完马上自动继续，也可以点“我听完啦”！👂",
      easyAutoMs:3000,
      onEasyAuto:finishSpeakTap,
      promptSpeak:easy
        ? "看这幅图。可以这样说：" + item.model
        : item.speak,
      promptRate:0.92,
      check:function(alts){
        var t = stripPunct(alts[0]);
        return t.length >= item.minChars ? {ok:true} : null;
      },
      wrongFeedback:function(){
        return "再多说一点：谁在哪里做什么？💪";
      },
      helpSpeak:function(){
        return "想一想：谁在哪里做什么？大声说出来！";
      },
      idleFeedback:function(){
        return easy ? "听Sunny说一句话哦！👀"
          : "Sunny 在等你说话哦！👀";
      },
      idleSpeak:function(stage){
        if(easy) return "可以这样说：" + item.model;
        if(stage === 1) return "看这幅图，说一句话吧！";
        return "谁在哪里做什么？说一句话！";
      },
      onWrong:function(attempts){
        if(attempts >= 2){
          cfg.done = true;
          if(state.await === cfg) state.await = null;
          clearIdle(); stopListening();
          state.streak = 0;
          recordZhMistake(s.subject, s.lesson,
            {text:item.text || "看图说话",
             answer:item.model || "",
             trap:"看图说话没说完整：谁在哪里做什么"},
            "没说完整");
          setListen("done", "💡", "听Sunny说一遍");
          setFeedback("可以这样说：" + item.model, "try");
          state.pendingNext = function(){
            state.pendingNext = null; nextZhItem();
          };
          speakZh("没关系，可以这样说：" + item.model
            + "下次你也试一试！", 0.92, function(){
              setTimeout(function(){
                if(state.pendingNext){ var f = state.pendingNext; f(); }
              }, 450);
            });
          return true;
        }
        return false;
      },
      onCorrect:function(matched){
        if(matched && matched.parent){ skipZhItem(); return; }
        if(s.answered) return;
        s.answered = true;
        state.streak++;
        zhPraiseAdvance("说得真完整！", "你说得真好！");
      }
    };
    beginAwait(cfg);
  };


  /* Finish: recommend the next mode up (Easy -> Normal,
     Normal -> Hard) on the same lesson, with Next lesson,
     current-mode again and Home beside it — the child picks. */
  renderZhFinish = function renderZhFinish(){
    var s = zhSession;
    if(!s){ renderHome(); return; }
    var easy = easyNoMic();
    var diff = lessonDiff();
    var nextDiff = diff === "easy" ? "default"
      : diff === "default" ? "hard" : null;
    var modeName = diff === "easy" ? "Easy"
      : diff === "default" ? "Normal" : "Hard";
    var recText = diff === "easy"
      ? "⭐ " + subjectRuby(s.subject, "推荐")
        + " Recommended: <b>Normal mode</b>（"
        + subjectRuby(s.subject, "默认模式") + "）— "
        + subjectRuby(s.subject, "同一节，现在开口说！") + "🦉"
      : diff === "default"
      ? "⭐ " + subjectRuby(s.subject, "推荐")
        + " Recommended: <b>Hard mode</b>（"
        + subjectRuby(s.subject, "挑战模式") + "）— "
        + subjectRuby(s.subject, "同一节，自己读、自己说！") + "🔥<br>"
        + subjectRuby(s.subject,
            "也可以选下一节或再练一遍，你自己选！") + "👆"
      : "⭐ " + subjectRuby(s.subject, "挑战完成，太厉害了！推荐")
        + " <b>" + subjectRuby(s.subject, "下一节")
        + "</b>，"
        + subjectRuby(s.subject, "继续往前学！") + "➜";
    s.stage = "finish";
    markLessonDone(s.subject + ":" + s.lesson.id);
    state.unitsDone = s.items.length;
    setPhase("done");
    sectionTopUp(); /* Easy: a finished lesson pays at least 1 star */
    var dm = diffMeta(lessonDiff());
    var ratio = s.items.length ? s.correct / s.items.length : 0;
    var celeb = ratio >= 0.9
      ? "太厉害了，"
        + (s.subject === "chinese" ? "语文小明星" : "数学小明星") + "！"
      : ratio >= 0.7 ? "做得真棒！"
      : ratio >= 0.5 ? "不错，继续加油！" : "完成啦，慢慢来！";
    setBubble(celeb + " 🎉",
      s.lesson.title + "完成！第一次答对 " + s.correct + " / "
      + s.items.length + "，得到 " + state.lessonStars + " 颗星星！");
    confetti(160);
    setTimeout(function(){ confetti(90); }, 650);
    var list = zhLessonList(s.subject);
    var next = list[(list.indexOf(s.lesson) + 1) % list.length];
    var starLine = "";
    for(var i = 0; i < Math.min(state.lessonStars, 10); i++)
      starLine += "⭐";
    main.innerHTML =
      '<section class="panel finish"><div class="finish-head">'
      + '<span class="trophy" aria-hidden="true">🏆</span>'
      + "<h2>" + subjectRuby(s.subject, celeb) + "</h2></div>"
      + '<p class="sub">' + s.lesson.ico + " "
      + subjectRuby(s.subject, s.lesson.title)
      + subjectRuby(s.subject, "完成！") + "</p>"
      + '<div class="star-line" aria-label="得到' + state.lessonStars
      + '颗星星">' + starLine + "</div>"
      + '<p class="sub">' + subjectRuby(s.subject, "第一次答对")
      + " <b>" + s.correct + " / " + s.items.length + "</b>"
      + (s.halfCorrect
          ? " · " + subjectRuby(s.subject, "第二次答对")
            + " <b>" + s.halfCorrect + "</b>" : "")
      + " · " + subjectRuby(s.subject, "得到")
      + " <b>" + state.lessonStars + " "
      + subjectRuby(s.subject, "颗星星") + "</b> · ⏰ "
      + subjectRuby(s.subject, "学习") + " <b>"
      + subjectRuby(s.subject, lessonDurationText())
      + "</b></p>"
      + '<p class="sub">' + dm.ico + " "
      + subjectRuby(s.subject, "难度") + " <b>"
      + subjectRuby(s.subject, dm.zh) + " "
      + dm.name + "</b> · " + subjectRuby(s.subject, "星星")
      + " " + dm.stars + "</p>"
      + (s.fixed
          ? '<p class="sub"><span class="m-done-badge">✓ '
            + subjectRuby(s.subject, "错题已订正")
            + " " + s.fixed + " "
            + subjectRuby(s.subject, "道，已记录到错题本")
            + "</span></p>"
          : "")
      + repeatFinishHTML()
      + balanceFinishHTML()
      + '<p class="sub">⭐ ' + subjectRuby(s.subject, "本节")
      + " <b>" + state.lessonStars
      + "</b> · " + subjectRuby(s.subject, "今日")
      + " <b>" + todayStars()
      + "</b> · " + subjectRuby(s.subject, "余额")
      + " <b>" + starBalance()
      + "</b> · " + subjectRuby(s.subject, "累计获得")
      + " <b>" + totalStars() + "</b></p>"
      + '<p class="rec-banner">' + recText + "</p>"
      + listenBarHTML()
      + '<p class="feedback" id="feedback" aria-live="polite"></p>'
      + '<p class="heard-text" id="heardText"></p>'
      + '<div class="action-row">'
      + (nextDiff
          ? '<button type="button" class="btn '
            + (nextDiff === "hard" ? "coral" : "purple")
            + ' big recommended pulse" id="zhUpgradeBtn">'
            + (nextDiff === "hard"
                ? "🔥 Hard mode " + subjectRuby(s.subject, "挑战模式")
                : "🦉 Normal mode " + subjectRuby(s.subject, "正常模式"))
            + ' <span class="rec-badge">⭐ '
            + subjectRuby(s.subject, "推荐") + "</span></button>"
          : "")
      + '<button type="button" class="btn green big'
      + (nextDiff ? "" : " recommended pulse")
      + '" id="zhNextLessonBtn">➜ '
      + subjectRuby(s.subject, "下一节")
      + '<span class="btn-sub">'
      + subjectRuby(s.subject, next.title) + "</span>"
      + (nextDiff ? "" : ' <span class="rec-badge">⭐ '
          + subjectRuby(s.subject, "推荐") + "</span>")
      + "</button>"
      + '<button type="button" class="btn teal big" id="zhAgainBtn">'
      + "🔁 " + modeName + " again "
      + subjectRuby(s.subject, "再练一遍") + "</button>"
      + '<button type="button" class="btn primary big" id="zhFinishHome">'
      + "🏠 " + subjectRuby(s.subject, "回主页")
      + "</button></div></section>";
    function choose(action){
      if(action === "upgrade" && nextDiff){
        setDifficulty(nextDiff, false); /* same lesson, one mode up */
        startZhLesson(s.subject, s.lesson.id);
      }else if(action === "again"){
        setDifficulty(diff, false); /* current mode again */
        startZhLesson(s.subject, s.lesson.id);
      }else if(action === "next"){
        setDifficulty(diff, false); /* next lesson, same mode */
        startZhLesson(s.subject, next.id);
      }else renderHome();
    }
    var choiceSpeak = diff === "easy"
      ? "推荐试试 Normal mode，正常模式！也可以选下一节、再练一遍，或者回主页，你自己选！"
      : diff === "default"
      ? "推荐试试 Hard mode，挑战模式！也可以选下一节、再练一遍，或者回主页，你自己选！"
      : "推荐下一节！也可以再练一遍，或者回主页，你自己选！";
    var cfg = {
      lang:"zh", fun:true,
      listenText:"点一个按钮吧，你自己选！👆",
      tapText:"点一个按钮吧，你自己选！👆",
      promptSpeak:celeb + "你得到" + state.lessonStars
        + "颗星星！" + choiceSpeak,
      promptRate:0.95,
      check:function(alts){
        var t = String(alts[0] || "");
        if(/主页|回家|home/i.test(t)) return {ok:true, action:"home"};
        if(nextDiff && /normal|hard|正常|默认|挑战/i.test(t))
          return {ok:true, action:"upgrade"};
        if(/下一|next/i.test(t)) return {ok:true, action:"next"};
        if(/再来|重来|再练|again/i.test(t)) return {ok:true, action:"again"};
        return null;
      },
      wrongFeedback:function(){
        return "点一个按钮吧，你自己选！💪";
      },
      helpSpeak:function(){ return choiceSpeak; },
      idleFeedback:function(){ return "Sunny 在等你哦！👀"; },
      idleSpeak:function(stage){
        if(stage === 1) return "点一个按钮吧，你自己选！";
        return "你还在吗？点一个按钮吧！";
      },
      onCorrect:function(matched){ choose(matched.action || "home"); }
    };
    function buttonChoose(action){
      if(state.await === cfg) cfg.done = true;
      state.await = null; clearIdle(); stopListening(); cancelSpeech();
      ding();
      choose(action);
    }
    if(nextDiff) $("zhUpgradeBtn").addEventListener("click", function(){
      buttonChoose("upgrade");
    });
    $("zhAgainBtn").addEventListener("click", function(){
      buttonChoose("again");
    });
    $("zhNextLessonBtn").addEventListener("click", function(){
      buttonChoose("next");
    });
    $("zhFinishHome").addEventListener("click", function(){
      buttonChoose("home");
    });
    beginAwait(cfg);
  };


  /* math + Chinese mistake books （错题本）: per account on this
     device, shown on the subject home screen for grown-ups.
     Every missed question lands here at its first wrong
     answer (choice, 连线， teach quiz, read/speak give-up)
     with its 易错点 so parents can see what to practise;
     answering it right later marks it 已订正. */
  var zhMistakeOpen = {math:false, chinese:false};
  zhMistakeKey = function zhMistakeKey(subject){
    return "sunny-" + subject + "-mistakes-v1:"
      + (auth ? String(auth.username).toLowerCase() : "");
  };

  readZhMistakes = function readZhMistakes(subject){
    try{
      var list = JSON.parse(
        window.localStorage.getItem(zhMistakeKey(subject)) || "[]");
      return Array.isArray(list)
        ? list.filter(function(m){ return m && m.q; }) : [];
    }catch(e){ return []; }
  };

  recordZhMistake = function recordZhMistake(subject, lesson, item, yours){
    if(!auth) return;
    var list = readZhMistakes(subject);
    var found = null;
    list.forEach(function(m){
      if(m.q === item.text && m.a === item.answer) found = m;
    });
    if(found){
      found.count = (found.count || 1) + 1;
      found.yours = String(yours);
      found.date = todayKey();
      found.done = false; /* missed again: needs correcting again */
      delete found.doneDate;
      found.lesson = lesson.title;
      if(item.trap) found.why = item.trap;
      list = [found].concat(list.filter(function(m){
        return m !== found;
      }));
    }else{
      list.unshift({q:item.text, a:item.answer, yours:String(yours),
        why:item.trap || "", lesson:lesson.title, ico:lesson.ico,
        date:todayKey(), count:1, done:false});
    }
    list = list.slice(0, 60);
    try{
      window.localStorage.setItem(zhMistakeKey(subject),
        JSON.stringify(list));
    }catch(e){}
    dbgLog(subject + " mistake recorded: " + item.text
      + " (book now " + list.length + ")");
  };

  /* a mistake-book question answered correctly later is
     recorded as 已订正 with its date (the row stays for
     parents, badged done); returns true only the first time */
  creditZhMistake = function creditZhMistake(subject, item){
    if(!auth || !item || item.answer === undefined
        || item.answer === null || !item.text) return false;
    var list = readZhMistakes(subject), hit = null;
    list.forEach(function(m){
      if(m.q === item.text
          && String(m.a) === String(item.answer)) hit = m;
    });
    if(!hit || hit.done) return false;
    hit.done = true;
    hit.doneDate = todayKey();
    try{
      window.localStorage.setItem(zhMistakeKey(subject),
        JSON.stringify(list));
    }catch(e){}
    dbgLog(subject + " mistake corrected and recorded: "
      + item.text);
    return true;
  };

  zhMistakeSectionHTML = function zhMistakeSectionHTML(subject){
    var name = subject === "math" ? "数学" : "语文";
    var open = zhMistakeOpen[subject];
    var list = readZhMistakes(subject);
    var doneCount = list.filter(function(m){
      return !!m.done;
    }).length;
    var rows = list.map(function(m){
      return '<div class="mistake-row">'
        + '<span class="m-pic" aria-hidden="true">'
        + (m.ico || (subject === "math" ? "🧮" : "📖"))
        + "</span>"
        + '<span class="m-main"><span class="m-word">'
        + zhTextHTML(m.q) + "</span>"
        + '<span class="m-sentence" style="display:block">正确答案 '
        + zhTextHTML(m.a) + " · 你答的是 " + zhTextHTML(m.yours || "")
        + "</span>"
        + (m.why
            ? '<span class="m-sentence" style="display:block">⚠️ '
              + zhTextHTML(m.why) + "</span>"
            : "")
        + '<span class="m-meta" style="display:block">'
        + esc(m.lesson || "") + (m.date ? " · " + m.date : "")
        + "</span>"
        + (m.done
            ? '<span class="m-done-badge">✓ 已订正'
              + (m.doneDate ? " · " + m.doneDate : "")
              + "</span>"
            : "")
        + "</span>"
        + '<span class="m-count">错 ×' + (m.count || 1)
        + "</span></div>";
    }).join("");
    return '<section class="panel group mistake-panel'
      + (open ? " open" : "") + '" aria-label="' + name + '错题本">'
      + '<button type="button" class="group-head" id="'
      + subject + 'MistakeHead"'
      + ' aria-expanded="' + (open ? "true" : "false") + '"'
      + ' aria-label="' + name + '错题本，' + list.length + '道错题。点一下'
      + (open ? "收起" : "展开") + '">'
      + '<span class="group-ico" aria-hidden="true">📒</span>'
      + '<span class="group-titles"><span class="group-name">'
      + name + '错题本</span><span class="group-sub">'
      + "给家长看 · 答错的题目和易错点都在这里</span></span>"
      + '<span class="group-count">' + list.length + " 道错题"
        + (doneCount ? " · ✓已订正 " + doneCount : "")
        + "</span>"
      + '<span class="group-chev" aria-hidden="true">▾</span></button>'
      + '<div class="mistake-list">'
      + (list.length ? rows
          : '<div class="mistake-empty">还没有错题。答错的' + name + '题'
            + "会自动记在这里，方便复习。</div>")
      + '<div class="mistake-foot"><p class="mistake-note">'
      + "错题保存在这台设备上这个账号里，最多记60道，"
      + "最新的在最前面。</p>"
      + (list.length
          ? '<button type="button" class="clear-mistakes" '
            + 'id="clear' + subject + 'Mistakes">清空错题</button>'
          : "")
      + "</div></div></section>";
  };

  bindZhMistakeSection = function bindZhMistakeSection(subject){
    var head = $(subject + "MistakeHead");
    function repaint(){
      var wrap = $(subject + "MistakeWrap");
      if(wrap){
        wrap.innerHTML = zhMistakeSectionHTML(subject);
        bindZhMistakeSection(subject);
      }
    }
    if(head) head.addEventListener("click", function(){
      zhMistakeOpen[subject] = !zhMistakeOpen[subject];
      repaint();
      ding();
    });
    var clear = $("clear" + subject + "Mistakes");
    if(clear) clear.addEventListener("click", function(){
      if(!clear.classList.contains("confirm")){
        clear.classList.add("confirm");
        clear.textContent = "再点一次清空";
        setTimeout(function(){
          if(document.body.contains(clear)){
            clear.classList.remove("confirm");
            clear.textContent = "清空错题";
          }
        }, 3500);
        return;
      }
      try{
        window.localStorage.removeItem(zhMistakeKey(subject));
      }catch(e){}
      dbgLog(subject + " mistake book cleared by grown-up");
      repaint();
      ding();
    });
  };

  }
})(window.SunnyScope);
