/* 知了闯关 · 游戏化学习逻辑
   把 200 节课的课后题变成关卡：连击加成、星级解锁、XP 升级、宝箱、徽章。
   纯原生 JS，无依赖；配音复用 audio/<id>/quiz.mp3 与 why.mp3。 */
(function () {
  'use strict';

  var LESSONS = window.LESSONS || [];
  var STAGES = ['小学', '初中', '高中'];

  var ICONS = { 数学: '📐', 语文: '📖', 英语: '🔤', 物理: '⚛️', 化学: '🧪', 生物: '🌱', 科学: '🔬' };
  var COLORS = {
    数学: '#E8734A', 语文: '#5B7FC7', 英语: '#C2608A', 物理: '#4A7FE0',
    化学: '#8A6FD1', 生物: '#3FA37C', 科学: '#2F8F9A'
  };

  /* ---------------- 工具 ---------------- */

  function $(s) { return document.querySelector(s); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function dayDiff(a, b) {
    if (!a || !b) return 999;
    var pa = a.split('-'), pb = b.split('-');
    var da = new Date(+pa[0], +pa[1] - 1, +pa[2]);
    var db = new Date(+pb[0], +pb[1] - 1, +pb[2]);
    return Math.round((db - da) / 86400000);
  }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------------- 存档 ---------------- */

  var SKEY = 'zhiliao.game.v1';

  var S = {
    xp: 0,
    stars: {},
    starsEarned: 0,
    chestsOpened: 0,
    streak: 0,
    lastDay: '',
    badges: [],
    totalQ: 0,
    totalOk: 0,
    bestCombo: 0,
    muted: false
  };

  (function loadSave() {
    var raw = load(SKEY);
    if (!raw) return;
    try {
      var o = JSON.parse(raw);
      Object.keys(S).forEach(function (k) {
        if (o[k] !== undefined) S[k] = o[k];
      });
      if (!S.stars || typeof S.stars !== 'object') S.stars = {};
    } catch (e) {}
  })();

  function save() { store(SKEY, JSON.stringify(S)); }

  /* ---------------- 错题本（与主应用小测共用存储） ---------------- */

  var WKEY = 'zhiliao.wrongbook.v1';

  function loadWrong() {
    try { return JSON.parse(load(WKEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function wrongList() {
    var w = loadWrong(), out = [];
    for (var k in w) if (w[k]) out.push(k);
    return out;
  }
  function wrongCount() { return wrongList().length; }

  /* ---------------- 每日挑战 ---------------- */

  var DKEY = 'zhiliao.daily.v1';

  function dailyInfo() {
    try { return JSON.parse(load(DKEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function dailyDone() {
    var d = dailyInfo();
    return d.date === todayStr() && !!d.done;
  }
  function saveDaily(ok, total) {
    store(DKEY, JSON.stringify({ date: todayStr(), done: true, ok: ok, total: total }));
  }
  function shuffleArr(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function buildDailyQs() {
    var pool = LESSONS.filter(function (l) { return l.quiz; });
    var picked = [], used = {};
    var wpool = [];
    wrongList().forEach(function (id) {
      var l = pool.filter(function (x) { return x.id === id; })[0];
      if (l) wpool.push(l);
    });
    shuffleArr(wpool).slice(0, 2).forEach(function (l) {
      picked.push({ id: l.id, title: l.title, notes: l.notes || [], quiz: l.quiz, fromWrong: true });
      used[l.id] = 1;
    });
    var rest = shuffleArr(pool.filter(function (l) { return !used[l.id]; }));
    for (var i = 0; picked.length < 5 && i < rest.length; i++) {
      var l2 = rest[i];
      picked.push({ id: l2.id, title: l2.title, notes: l2.notes || [], quiz: l2.quiz, fromWrong: false });
    }
    return picked;
  }
  function startDaily() {
    if (dailyDone()) return;
    var qs = buildDailyQs();
    if (!qs.length) return;
    G = {
      level: { id: 'daily', stage: '每日挑战', subject: '5 题快练', idx: 0, qs: qs },
      i: 0, hearts: 99, wrong: 0, combo: 0, maxCombo: 0,
      ok: 0, marks: [], shuf: null, startTs: Date.now(), locked: false, qStart: 0, daily: true
    };
    backStack = ['home'];
    renderQuizChrome();
    go('quiz', true);
    renderQuestion();
  }
  function finishDaily() {
    var total = G.level.qs.length;
    var ok = G.ok;
    var perfect = ok === total;
    var bonus = perfect ? 30 : 0;
    if (bonus) addXP(bonus);
    saveDaily(ok, total);
    save();
    try { Sound.chest(); } catch (e) {}

    var mask = document.createElement('div');
    mask.className = 'reward-mask';
    mask.innerHTML =
      '<div class="reward-card">' +
        '<div class="r-ico">' + (perfect ? '🏆' : '⚡') + '</div>' +
        '<h3>' + (perfect ? '全对！今天状态很好' : '每日挑战完成') + '</h3>' +
        '<p>答对 <b>' + ok + ' / ' + total + '</b> 题。' +
          (perfect ? '明天再来保持手感～' : '答错的题已收进错题本，可以强化复习。') + '</p>' +
        (perfect ? '<div class="levelup-banner" style="margin-bottom:14px">+30 全对奖励</div>' : '') +
        '<button class="btn-main" style="width:100%">收下</button>' +
      '</div>';
    document.body.appendChild(mask);
    mask.querySelector('.btn-main').addEventListener('click', function () {
      mask.remove();
      renderHome();
      go('home', true);
    });
  }
  function bumpWrong(id) {
    var w = loadWrong();
    if (!w[id]) w[id] = { n: 0, t: 0 };
    w[id].n++;
    w[id].t = Date.now();
    store(WKEY, JSON.stringify(w));
    renderWrongCard();
  }
  function touchWrong(id) {
    var w = loadWrong();
    if (w[id]) { w[id].n++; w[id].t = Date.now(); store(WKEY, JSON.stringify(w)); }
  }
  function clearWrong(id) {
    var w = loadWrong();
    if (w[id]) { delete w[id]; store(WKEY, JSON.stringify(w)); }
    renderWrongCard();
  }

  /* 选项乱序：每次出题打乱，正确答案不再固定落在 A */
  function shuffleOpts(quiz) {
    var order = [];
    for (var i = 0; i < quiz.opts.length; i++) order.push(i);
    for (var j = order.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = order[j]; order[j] = order[k]; order[k] = t;
    }
    return { opts: order.map(function (x) { return quiz.opts[x]; }), answer: order.indexOf(quiz.answer) };
  }

  /* ---------------- 等级 ---------------- */

  function levelInfo(xp) {
    var lv = 1, need = 100, acc = 0;
    while (xp >= acc + need) { acc += need; lv++; need = 100 + (lv - 1) * 45; }
    return { lv: lv, cur: xp - acc, need: need };
  }

  /* ---------------- 世界（关卡） ---------------- */

  function splitLevels(list) {
    var n = list.length;
    if (!n) return [];
    var k = Math.max(1, Math.round(n / 3.5));
    var base = Math.floor(n / k), extra = n % k;
    var out = [], p = 0;
    for (var j = 0; j < k; j++) {
      var size = base + (j < extra ? 1 : 0);
      out.push(list.slice(p, p + size));
      p += size;
    }
    return out;
  }

  function buildWorld() {
    var stages = [];
    STAGES.forEach(function (st) {
      var pool = LESSONS.filter(function (l) { return l.stage === st && l.quiz; });
      if (!pool.length) return;

      var order = [], map = {};
      pool.forEach(function (l) {
        if (!map[l.subject]) { map[l.subject] = []; order.push(l.subject); }
        map[l.subject].push(l);
      });

      var subjects = order.map(function (sub) {
        var list = map[sub];
        var groups = splitLevels(list);
        return {
          stage: st,
          subject: sub,
          icon: ICONS[sub] || '📚',
          color: COLORS[sub] || '#E8734A',
          levels: groups.map(function (g, i) {
            return {
              id: st + '|' + sub + '|' + i,
              stage: st,
              subject: sub,
              idx: i,
              qs: g.map(function (l) {
                return { id: l.id, title: l.title, notes: l.notes || [], quiz: l.quiz };
              })
            };
          })
        };
      });

      stages.push({ stage: st, subjects: subjects });
    });
    return { stages: stages };
  }

  var WORLD = buildWorld();

  function findSubject(stage, subject) {
    var st = WORLD.stages.filter(function (x) { return x.stage === stage; })[0];
    if (!st) return null;
    return st.subjects.filter(function (s) { return s.subject === subject; })[0] || null;
  }

  function subjectStars(sj) {
    var t = 0;
    sj.levels.forEach(function (l) { t += (S.stars[l.id] || 0); });
    return t;
  }
  function subjectMaxStars(sj) { return sj.levels.length * 3; }

  function totalStars() {
    var t = 0;
    WORLD.stages.forEach(function (st) {
      st.subjects.forEach(function (sj) {
        sj.levels.forEach(function (l) { t += (S.stars[l.id] || 0); });
      });
    });
    return t;
  }

  function isUnlocked(sj, idx) {
    if (idx === 0) return true;
    var prev = sj.levels[idx - 1];
    return (S.stars[prev.id] || 0) >= 1;
  }

  /* ---------------- 音效（Web Audio 合成，无素材） ---------------- */

  var Sound = (function () {
    var ac = null;
    function ctx() {
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC();
      }
      if (ac.state === 'suspended') { try { ac.resume(); } catch (e) {} }
      return ac;
    }
    function tone(freq, delay, dur, type, gain) {
      if (S.muted) return;
      var c = ctx();
      if (!c) return;
      var t0 = c.currentTime + delay;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(gain == null ? 0.16 : gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.06);
    }
    return {
      tap: function () { tone(880, 0, 0.05, 'sine', 0.06); },
      correct: function (combo) {
        var base = 523.25 * Math.pow(2, Math.min(combo, 6) / 12);
        tone(base, 0, 0.11, 'triangle', 0.15);
        tone(base * 1.26, 0.06, 0.15, 'triangle', 0.12);
        if (combo >= 3) tone(base * 1.5, 0.12, 0.16, 'triangle', 0.1);
      },
      wrong: function () {
        tone(233, 0, 0.15, 'sine', 0.13);
        tone(190, 0.1, 0.24, 'sine', 0.11);
      },
      star: function (i) { tone(659 + i * 110, i * 0.14, 0.16, 'triangle', 0.12); },
      levelup: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.09, 0.3, 'triangle', 0.11); }); },
      chest: function () { [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, i * 0.075, 0.26, 'sine', 0.1); }); },
      fail: function () { [392, 330, 262].forEach(function (f, i) { tone(f, i * 0.13, 0.28, 'sine', 0.11); }); }
    };
  })();

  /* ---------------- 粒子与飘字 ---------------- */

  function burst(x, y, color, n) {
    n = n || 10;
    for (var i = 0; i < n; i++) {
      (function (i) {
        var s = document.createElement('i');
        s.className = 'spark';
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        s.style.background = color;
        var a = Math.random() * Math.PI * 2;
        var d = 40 + Math.random() * 76;
        s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
        s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
        s.style.animationDelay = (Math.random() * 0.07).toFixed(2) + 's';
        document.body.appendChild(s);
        setTimeout(function () { s.remove(); }, 1000);
      })(i);
    }
  }

  function floatText(x, y, text, color) {
    var d = document.createElement('div');
    d.className = 'float-xp';
    d.textContent = text;
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    if (color) d.style.color = color;
    document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 950);
  }

  /* ---------------- 配音 ---------------- */

  var voiceAudio = null;

  function playVoice(path) {
    if (S.muted) return;
    try {
      if (voiceAudio) { voiceAudio.pause(); voiceAudio = null; }
      voiceAudio = new Audio(path);
      voiceAudio.volume = 0.95;
      var p = voiceAudio.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function stopVoice() {
    if (voiceAudio) { try { voiceAudio.pause(); } catch (e) {} voiceAudio = null; }
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---------------- HUD ---------------- */

  function renderHUD() {
    var li = levelInfo(S.xp);
    $('#lvNum').textContent = 'Lv.' + li.lv;
    $('#xpText').textContent = li.cur + ' / ' + li.need;
    $('#xpFill').style.width = Math.min(100, (li.cur / li.need) * 100) + '%';
    $('#streakNum').textContent = S.streak;

    /* 每日挑战状态 */
    var dcSub = $('#dailySub'), dcBadge = $('#dailyBadge');
    if (dcSub) {
      var di = dailyInfo();
      if (di.date === todayStr() && di.done) {
        dcBadge.hidden = false;
        dcSub.textContent = '今日 ' + di.ok + '/' + di.total + ' 正确 · 明日再来';
      } else {
        dcBadge.hidden = true;
        dcSub.textContent = '每天 5 题 · 全对 +30 XP · 错题加倍';
      }
    }
    $('#starNum').textContent = totalStars();
    updateLimitToggle();
  }

  /* ---------------- 屏幕切换 ---------------- */

  var curScreen = 'home';
  var backStack = [];

  function go(name, noPush) {
    document.querySelectorAll('.screen').forEach(function (s) { s.classList.remove('on'); });
    var el = $('#screen' + name.charAt(0).toUpperCase() + name.slice(1));
    if (el) el.classList.add('on');
    if (!noPush && curScreen !== name) backStack.push(curScreen);
    curScreen = name;
    $('#backBtn').hidden = (name === 'home');
    if (name !== 'quiz') stopTimer();
    window.scrollTo(0, 0);
  }

  function goBack() {
    Sound.tap();
    var prev = backStack.pop();
    if (!prev) { go('home', true); return; }
    if (prev === 'levels' && curSubject) { renderLevels(curSubject, true); go('levels', true); return; }
    if (prev === 'map') { renderMap(); go('map', true); return; }
    if (prev === 'home') { renderHome(); go('home', true); return; }
    go(prev, true);
  }

  /* ---------------- 首页 ---------------- */

  var BADGES = [
    { id: 'first', ico: '🐣', name: '初出茅庐', test: function () { return totalStars() >= 1; } },
    { id: 'perfect', ico: '🎯', name: '三星达成', test: function () { return Object.keys(S.stars).some(function (k) { return S.stars[k] >= 3; }); } },
    { id: 'combo5', ico: '🔥', name: '连击大师', test: function () { return S.bestCombo >= 5; } },
    { id: 'island', ico: '🏝️', name: '岛屿征服', test: islandConquered },
    { id: 'streak3', ico: '📅', name: '坚持三天', test: function () { return S.streak >= 3; } },
    { id: 'lv5', ico: '⭐', name: '五级学徒', test: function () { return levelInfo(S.xp).lv >= 5; } },
    { id: 'star30', ico: '🌟', name: '摘星三十', test: function () { return totalStars() >= 30; } },
    { id: 'star100', ico: '👑', name: '百星学者', test: function () { return totalStars() >= 100; } }
  ];

  function islandConquered() {
    for (var i = 0; i < WORLD.stages.length; i++) {
      var subs = WORLD.stages[i].subjects;
      for (var j = 0; j < subs.length; j++) {
        var sj = subs[j];
        var all = sj.levels.length > 1 && sj.levels.every(function (l) { return (S.stars[l.id] || 0) >= 1; });
        if (all) return true;
      }
    }
    return false;
  }

  function checkBadges() {
    var got = [];
    BADGES.forEach(function (b) {
      if (S.badges.indexOf(b.id) < 0) {
        try { if (b.test()) { S.badges.push(b.id); got.push(b); } } catch (e) {}
      }
    });
    if (got.length) save();
    return got;
  }

  function renderHome() {
    renderHUD();

    // 打卡
    var t = todayStr();
    var diff = dayDiff(S.lastDay, t);
    if (!S.lastDay) {
      S.lastDay = t; S.streak = 1; save();
    } else if (diff >= 1) {
      S.streak = (diff === 1) ? S.streak + 1 : 1;
      S.lastDay = t;
      save();
    }
    $('#streakNum').textContent = S.streak;

    var li = levelInfo(S.xp);
    $('#dayFlame').textContent = S.streak >= 3 ? '🔥' : '🌱';
    if (S.streak >= 3) {
      $('#dayTitle').textContent = '连续学习 ' + S.streak + ' 天，火苗旺起来了';
      $('#daySub').textContent = '保持下去，别让火苗灭掉哦';
    } else if (S.streak >= 2) {
      $('#dayTitle').textContent = '连续学习 ' + S.streak + ' 天';
      $('#daySub').textContent = '再坚持一天就能点亮火苗';
    } else {
      $('#dayTitle').textContent = '今天已打卡';
      $('#daySub').textContent = '每天来玩一关，连续天数会累计';
    }

    var box = $('#badgeBox');
    box.innerHTML = '';
    BADGES.forEach(function (b) {
      var on = S.badges.indexOf(b.id) >= 0;
      var d = document.createElement('div');
      d.className = 'badge' + (on ? ' on' : '');
      d.innerHTML = '<div class="ic">' + b.ico + '</div><div class="nm">' + b.name + '</div>';
      box.appendChild(d);
    });

    renderWrongCard();
  }

  /* ---------------- 地图 ---------------- */

  var curStage = '小学';

  function renderMap() {
    renderHUD();

    var tabs = $('#stageTabs');
    tabs.innerHTML = '';
    WORLD.stages.forEach(function (st) {
      var total = 0, got = 0;
      st.subjects.forEach(function (sj) { total += subjectMaxStars(sj); got += subjectStars(sj); });
      var b = document.createElement('button');
      b.className = st.stage === curStage ? 'on' : '';
      b.innerHTML = st.stage + '<span class="st-sub">' + got + ' / ' + total + ' ★</span>';
      b.addEventListener('click', function () {
        Sound.tap();
        curStage = st.stage;
        renderMap();
      });
      tabs.appendChild(b);
    });

    var box = $('#islandBox');
    box.innerHTML = '';
    var stObj = WORLD.stages.filter(function (x) { return x.stage === curStage; })[0];
    if (!stObj) return;

    stObj.subjects.forEach(function (sj) {
      var got = subjectStars(sj), max = subjectMaxStars(sj);
      var pct = max ? got / max : 0;
      var started = sj.levels.some(function (l) { return (S.stars[l.id] || 0) > 0; });

      var card = document.createElement('div');
      card.className = 'island';
      card.style.setProperty('--ic', sj.color);
      card.style.setProperty('--icbg', hexA(sj.color, 0.12));

      var circ = 2 * Math.PI * 19;
      card.innerHTML =
        '<div class="ico">' + sj.icon + '</div>' +
        '<div class="info">' +
          '<h3>' + sj.subject + '</h3>' +
          '<p>' + sj.levels.length + ' 关 · ' + (started ? '进行中' : '未开始') + '</p>' +
        '</div>' +
        '<div class="ring">' +
          '<svg viewBox="0 0 46 46">' +
            '<circle cx="23" cy="23" r="19" fill="none" stroke="#F2E6D6" stroke-width="4"></circle>' +
            '<circle cx="23" cy="23" r="19" fill="none" stroke="' + sj.color + '" stroke-width="4" ' +
              'stroke-linecap="round" stroke-dasharray="' + circ.toFixed(1) + '" ' +
              'stroke-dashoffset="' + (circ * (1 - pct)).toFixed(1) + '"></circle>' +
          '</svg>' +
          '<div class="txt">' + got + '/' + max + '</div>' +
        '</div>';

      card.addEventListener('click', function () {
        Sound.tap();
        curSubject = sj;
        renderLevels(sj);
        go('levels');
      });
      box.appendChild(card);
    });

    // 宝箱
    var cw = $('#chestWrap');
    var pending = chestPending();
    if (pending > 0) {
      cw.innerHTML = '';
      var row = document.createElement('div');
      row.className = 'chest-row';
      row.innerHTML =
        '<div class="ci">🎁</div>' +
        '<div class="ct"><b>有 ' + pending + ' 个宝箱等你开</b><span>每攒 5 颗星解锁一个</span></div>' +
        '<div class="cnt">开</div>';
      row.addEventListener('click', function () { Sound.tap(); openChest(); });
      cw.appendChild(row);
    } else {
      var next = 5 - (S.starsEarned % 5);
      cw.innerHTML = '<div class="chest-row" style="cursor:default;background:#FBF7F0;border-color:#EEE2D2">' +
        '<div class="ci" style="filter:grayscale(1);opacity:.6">🎁</div>' +
        '<div class="ct"><b style="color:#8A8072">再攒 ' + next + ' 颗星就有宝箱</b>' +
        '<span style="color:#A69C8C">已累计 ' + S.starsEarned + ' 颗星</span></div></div>';
    }
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  /* ---------------- 关卡列表 ---------------- */

  var curSubject = null;

  function renderLevels(sj, noScroll) {
    renderHUD();
    curSubject = sj;

    var got = subjectStars(sj), max = subjectMaxStars(sj);
    $('#levelsHead').innerHTML =
      '<div class="big" style="background:' + hexA(sj.color, 0.13) + '">' + sj.icon + '</div>' +
      '<div><h2>' + sj.stage + ' · ' + sj.subject + '</h2>' +
      '<p>' + sj.levels.length + ' 关 · 已得 ' + got + ' / ' + max + ' ★</p></div>';

    var box = $('#levelBox');
    box.innerHTML = '';

    sj.levels.forEach(function (lv, i) {
      var unlocked = isUnlocked(sj, i);
      var stars = S.stars[lv.id] || 0;
      var node = document.createElement('div');
      node.className = 'lv-node' + (unlocked ? '' : ' locked') + (stars > 0 ? ' done' : '');
      var starHtml = [0, 1, 2].map(function (k) {
        return '<span class="' + (k < stars ? 'on' : '') + '">★</span>';
      }).join('');
      node.innerHTML =
        (unlocked ? '' : '<div class="lock">🔒</div>') +
        '<div class="num">' + (i + 1) + '</div>' +
        '<div class="stars">' + starHtml + '</div>' +
        '<div class="qcount">' + lv.qs.length + ' 题</div>';

      node.addEventListener('click', function () {
        if (!unlocked) {
          Sound.wrong();
          floatText(window.innerWidth / 2, window.innerHeight / 2, '先通过上一关', '#B0A394');
          return;
        }
        Sound.tap();
        startLevel(lv);
      });
      box.appendChild(node);
    });

    if (!noScroll) window.scrollTo(0, 0);
  }

  /* ---------------- 答题 ---------------- */

  var G = null;

  function startLevel(lv) {
    G = {
      level: lv,
      i: 0,
      hearts: 3,
      wrong: 0,
      combo: 0,
      maxCombo: 0,
      ok: 0,
      marks: [],
      shuf: null,
      startTs: Date.now(),
      locked: false,
      qStart: 0
    };
    backStack = ['levels'];
    renderQuizChrome();
    go('quiz', true);
    renderQuestion();
  }

  function renderQuizChrome() {
    var hb = $('#hearts');
    hb.style.visibility = G && G.daily ? 'hidden' : 'visible';
    if (G.weekly) {
      hb.innerHTML = '<span class="rev-tag wb-tag">📝 本周小卷 第 ' + (G.i + 1) + ' / ' + G.queue.length + ' 题</span>';
    } else if (G.review) {
      hb.innerHTML = '<span class="rev-tag">📕 ' + (G.reviewSub ? ('错题复习 · ' + G.reviewSub) : '错题强化复习') + ' ' + (G.i + 1) + '/' + G.queue.length + '</span>';
    } else {
      hb.innerHTML = '';
      for (var i = 0; i < 3; i++) {
        var s = document.createElement('span');
        s.className = 'h' + (i < G.hearts ? ' on' : '');
        s.textContent = '♥';
        s.dataset.i = i;
        hb.appendChild(s);
      }
    }
    var db = $('#qDots');
    db.innerHTML = '';
    var total = (G.review || G.weekly) ? G.queue.length : G.level.qs.length;
    for (var j = 0; j < total; j++) {
      var d = document.createElement('i');
      if (j === G.i) d.className = 'on';
      else if ((G.review || G.weekly) && j < G.i) d.className = G.marks[j] ? 'ok' : 'bad';
      db.appendChild(d);
    }
    var cb = $('#comboBox');
    if (G.combo >= 2) {
      cb.classList.add('on');
      $('#comboNum').textContent = G.combo;
    } else {
      cb.classList.remove('on');
    }
    renderHUD();
  }

  function curQ() {
    if (G.review || G.weekly) return G.queue[G.i];
    return G.level.qs[G.i];
  }

  /* ---------------- 限时（每日挑战 / 本周小卷） ---------------- */

  var LIMITKEY = 'zhiliao.limit.off';
  var limitOff = false;
  try { limitOff = (load(LIMITKEY) === '1'); } catch (e) {}

  var timerInt = null;
  var TIME_LIMIT = 15;

  function updateLimitToggle() {
    var b = $('#limitToggle');
    if (!b) return;
    b.textContent = limitOff ? '⏱ 限时：关（不限时间）' : '⏱ 限时：开（每题 15 秒）';
    if (limitOff) b.classList.add('off'); else b.classList.remove('off');
  }

  function stopTimer() {
    if (timerInt) { clearInterval(timerInt); timerInt = null; }
    var bar = $('#qTimer');
    if (bar) { bar.classList.remove('on'); bar.classList.remove('warn'); }
  }

  function startTimer() {
    stopTimer();
    if (!G || !(G.daily || G.weekly) || limitOff) return;
    var wrap = $('#qTimer');
    var fill = $('#qTimerBar');
    if (!wrap || !fill) return;
    wrap.classList.add('on');
    fill.style.width = '100%';
    var end = Date.now() + TIME_LIMIT * 1000;
    timerInt = setInterval(function () {
      if (!G || G.locked) return;
      var left = end - Date.now();
      var pct = Math.max(0, left / (TIME_LIMIT * 1000));
      fill.style.width = (pct * 100).toFixed(1) + '%';
      if (pct <= 0.34) wrap.classList.add('warn');
      if (left <= 0) { stopTimer(); timeoutPick(); }
    }, 60);
  }

  function timeoutPick() {
    if (!G || G.locked) return;
    var wrongIdx = (G.shuf.answer + 1) % G.shuf.opts.length;
    pick(wrongIdx, null, true);
  }

  /* ---------------- 本周小卷（按周进度组卷） ---------------- */

  var WKKEY = 'zhiliao.weekly.v1';

  function pad2n(n) { return (n < 10 ? '0' : '') + n; }

  function collectWeekLessons(sem, week) {
    var picked = [], subjects = [];
    function take(wk, only) {
      var acc = 0;
      sem.subjects.forEach(function (sub) {
        sub.units.forEach(function (u) {
          var uw = Math.max(1, Math.round(u.w || 1));
          var hit = wk >= acc + 1 && wk <= acc + uw;
          if (hit && only) subjects.push(sub.s + '·' + u.name);
          if (hit) {
            var nums = String(u.les || '').match(/\d+/g) || [];
            nums.forEach(function (n) {
              var no = n.length < 2 ? pad2n(+n) : n;
              if (picked.indexOf(no) < 0) picked.push(no);
            });
          }
          acc += uw;
        });
      });
    }
    take(week, true);
    for (var d = 1; d <= 4 && picked.length < 10; d++) { take(week - d); take(week + d); }
    return { ids: picked, subjects: subjects };
  }

  function startWeekly(key) {
    var T = window.TEACH;
    if (!T || !T.semesters) return;
    var parts = String(key).split('|');
    var sem = T.semesters.filter(function (x) {
      return x.stage === parts[0] && x.grade === parts[1] && x.sem === parts[2];
    })[0];
    if (!sem) return;
    var week = parseInt(parts[3], 10) || 1;

    var col = collectWeekLessons(sem, week);
    var ids = col.ids.slice(0, 10);
    if (ids.length < 10) {
      var pool = LESSONS.filter(function (l) { return l.stage === sem.stage && l.quiz; });
      while (ids.length < 10 && pool.length) {
        var l0 = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        if (ids.indexOf(l0.no) < 0) ids.push(l0.no);
      }
    }
    var queue = ids.map(function (no) {
      var l = LESSONS.filter(function (x) { return x.no === no; })[0];
      if (!l || !l.quiz) return null;
      return { id: l.id, title: l.title, quiz: l.quiz };
    }).filter(Boolean);
    if (!queue.length) return;

    G = {
      queue: queue, i: 0, hearts: 99, wrong: 0, combo: 0, maxCombo: 0,
      ok: 0, marks: [], shuf: null, timeouts: 0,
      startTs: Date.now(), locked: false, qStart: 0,
      weekly: true,
      weeklyKey: sem.stage + '|' + sem.grade + '|' + sem.sem + '|' + week,
      weeklySubj: col.subjects
    };
    backStack = ['home'];
    renderQuizChrome();
    go('quiz', true);
    renderQuestion();
    updateLimitToggle();
  }

  function finishWeekly() {
    stopVoice();
    stopTimer();
    var ok = G.ok, total = G.queue.length, miss = total - ok, touts = G.timeouts || 0;
    var all = {};
    try { all = JSON.parse(load(WKKEY) || '{}') || {}; } catch (e) {}
    var prev = all[G.weeklyKey];
    all[G.weeklyKey] = {
      ok: Math.max(ok, prev ? prev.ok : 0), total: total,
      date: todayStr(), tries: (prev ? (prev.tries || 1) : 0) + 1
    };
    store(WKKEY, JSON.stringify(all));
    if (ok === total) addXP(20);
    save();
    Sound.chest();

    var mask = document.createElement('div');
    mask.className = 'reward-mask';
    mask.innerHTML =
      '<div class="reward-card">' +
        '<div class="r-ico">📝</div>' +
        '<h3>' + (ok === total ? '满分小卷！' : '小卷完成') + '</h3>' +
        '<div class="reward-sub">' + ok + ' / ' + total + ' 正确' + (ok === total ? ' · 全对 +20 经验' : '') + '</div>' +
        (touts ? '<div class="reward-sub">其中 ' + touts + ' 题超时，下次快一点～</div>' : '') +
        '<div class="reward-sub">' + (miss ? '答错的 ' + miss + ' 题已收进错题本' : '本周学得很扎实，继续保持！') + '</div>' +
        '<button class="btn-main" id="wkAgain">↻ 再来一组</button>' +
        '<button class="btn-main ghost" id="wkReview">📕 错题本</button>' +
        '<button class="btn-main ghost" id="wkHome">返回</button>' +
      '</div>';
    document.body.appendChild(mask);
    var k = G.weeklyKey;
    mask.querySelector('#wkAgain').addEventListener('click', function () {
      mask.remove(); G = null; startWeekly(k);
    });
    mask.querySelector('#wkReview').addEventListener('click', function () {
      mask.remove(); G = null; startReview(); go('quiz', true);
    });
    mask.querySelector('#wkHome').addEventListener('click', function () {
      mask.remove(); G = null; renderHome(); go('home', true);
    });
  }

  /* 乱序后用系统语音读题，避免预生成音频的“选项A/B”与画面不一致 */
  function speakQuiz(q) {
    if (S.muted) return;
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
      window.speechSynthesis.cancel();
      var letters = ['A', 'B', 'C', 'D'];
      var u = new SpeechSynthesisUtterance(
        '小测题目。' + String(q.quiz.q).replace(/<[^>]*>/g, '') + '。' +
        G.shuf.opts.map(function (o, i) {
          return '选项 ' + letters[i] + '，' + String(o).replace(/<[^>]*>/g, '');
        }).join('。') + '。'
      );
      u.lang = 'zh-CN';
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function renderQuestion() {
    var q = curQ();
    G.shuf = shuffleOpts(q.quiz);
    $('#qTag').textContent = q.title;
    $('#qText').textContent = q.quiz.q;

    var box = $('#optBox');
    box.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    G.shuf.opts.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.className = 'opt';
      b.innerHTML = '<span class="k">' + letters[i] + '</span><span>' + opt + '</span>';
      b.addEventListener('click', function () { pick(i, b); });
      box.appendChild(b);
    });

    $('#explainWrap').innerHTML = '';
    renderQuizChrome();
    G.locked = false;
    G.qStart = Date.now();

    var sameOrder = G.shuf.answer === q.quiz.answer &&
      G.shuf.opts.every(function (o, i) { return o === q.quiz.opts[i]; });
    if (sameOrder) playVoice('audio/' + q.id + '/quiz.mp3');
    else speakQuiz(q);

    startTimer();
  }

  function pick(idx, btn, timedOut) {
    if (!G || G.locked) return;
    G.locked = true;
    stopTimer();
    if (timedOut) G.timeouts = (G.timeouts || 0) + 1;

    var q = curQ();
    var right = idx === G.shuf.answer;
    var btns = document.querySelectorAll('#optBox .opt');

    btns.forEach(function (b, i) {
      b.disabled = true;
      if (i === G.shuf.answer) b.classList.add('right');
      else if (i === idx) b.classList.add('wrong');
      else b.classList.add('dim');
    });

    var dots = document.querySelectorAll('#qDots i');
    if (dots[G.i]) dots[G.i].className = right ? 'ok' : 'bad';

    var rect = (btn && btn.getBoundingClientRect) ? btn.getBoundingClientRect() : { left: 220, top: 360, width: 0, height: 0 };
    var cx = rect.left + rect.width / 2;
    var cy = rect.top + rect.height / 2;

    S.totalQ++;

    if (right) {
      G.ok++;
      S.totalOk++;
      G.combo++;
      if (G.combo > G.maxCombo) G.maxCombo = G.combo;
      if (G.combo > S.bestCombo) S.bestCombo = G.combo;

      var fast = (Date.now() - G.qStart) < 6000;
      var comboBonus = G.combo >= 4 ? 10 : G.combo === 3 ? 6 : G.combo === 2 ? 3 : 0;
      var gain = 10 + comboBonus + (fast ? 5 : 0);
      if (G.daily && q.fromWrong) gain += 5;

      if (G.review) {
        G.marks.push(true);
        clearWrong(q.id);
      }

      Sound.correct(G.combo);
      burst(cx, cy, '#34A87C', 12);
      if (fast) burst(cx, cy, '#F0A93C', 6);
      floatText(cx, cy - 10, '+' + gain + (fast ? ' 快!' : ''));

      addXP(gain);
      save();

      var wrap = $('#explainWrap');
      wrap.innerHTML = '<div class="q-explain"><b>答对啦～</b>' + q.quiz.why +
        (G.review ? '<span class="fb-wb">✓ 答对了，已从错题本移出</span>' : '') + '</div>';
      renderQuizChrome();

      setTimeout(function () {
        if (!G) return;
        var last = (G.review || G.weekly) ? (G.i >= G.queue.length - 1) : (G.i >= G.level.qs.length - 1);
        if (last) { if (G.review) finishReview(); else if (G.daily) finishDaily(); else if (G.weekly) finishWeekly(); else finishLevel(false); return; }
        G.i++;
        renderQuestion();
      }, 1500);
    } else {
      G.wrong++;
      G.combo = 0;
      if (G.marks) G.marks.push(false);
      if (G.review) touchWrong(q.id);
      else bumpWrong(q.id);

      Sound.wrong();
      burst(cx, cy, '#DC5B4A', 8);
      renderQuizChrome();

      var w = $('#explainWrap');
      w.innerHTML = '<div class="q-explain bad"><b>再想想～</b>' +
        String(q.quiz.why).replace(/<b>.*?<\/b>/g, '') +
        '<span class="fb-wb">' +
        (G.review ? '📕 还留在错题本里，下轮复习再来' : '📕 已收进错题本，回首页可强化复习') +
        '</span></div>';
      playVoice('audio/' + q.id + '/why.mp3');

      var btnNext = document.createElement('button');
      btnNext.className = 'q-next';
      if (G.review) {
        btnNext.textContent = G.i >= G.queue.length - 1 ? '看结果' : '继续';
        btnNext.addEventListener('click', function () {
          if (!G) return;
          Sound.tap();
          if (G.i >= G.queue.length - 1) { finishReview(); return; }
          G.i++;
          renderQuestion();
        });
      } else {
        var hearts = document.querySelectorAll('#hearts .h');
        if (G.daily) {
          btnNext.textContent = G.i >= G.level.qs.length - 1 ? '看结果' : '继续';
          btnNext.addEventListener('click', function () {
            Sound.tap();
            if (G.i >= G.level.qs.length - 1) { finishDaily(); return; }
            G.i++;
            renderQuestion();
          });
        } else {
          if (hearts[3 - G.hearts]) hearts[3 - G.hearts].classList.add('pop');
          G.hearts--;
          var isLast = (G.review || G.weekly) ? (G.i >= G.queue.length - 1) : (G.i >= G.level.qs.length - 1);
          btnNext.textContent = G.hearts <= 0 ? '看看哪里没懂' : (isLast ? '看结果' : '继续');
          btnNext.addEventListener('click', function () {
            Sound.tap();
            if (G.hearts <= 0) { finishLevel(true); return; }
            if (isLast) {
              if (G.review) finishReview();
              else if (G.daily) finishDaily();
              else if (G.weekly) finishWeekly();
              else finishLevel(false);
              return;
            }
            G.i++;
            renderQuestion();
          });
        }
      }
      w.appendChild(btnNext);

      save();
    }
  }

  var pendingLevelUp = 0;

  function addXP(n) {
    var before = levelInfo(S.xp).lv;
    S.xp += n;
    var after = levelInfo(S.xp).lv;
    if (after > before) pendingLevelUp = after;
    renderHUD();
  }

  /* ---------------- 结算 ---------------- */

  function finishLevel(failed) {
    stopVoice();
    var lv = G.level;
    var answered = G.ok + G.wrong;
    var stars = failed ? 0 : (G.wrong === 0 ? 3 : G.wrong === 1 ? 2 : G.wrong === 2 ? 1 : 0);

    var oldStars = S.stars[lv.id] || 0;
    if (stars > oldStars) {
      S.stars[lv.id] = stars;
      S.starsEarned += (stars - oldStars);
    }

    var bonus = stars * 15;
    if (stars > 0) addXP(bonus);
    save();

    var lvUp = pendingLevelUp;
    pendingLevelUp = 0;

    var newBadges = checkBadges();

    var nextLv = null;
    if (curSubject) {
      var i = curSubject.levels.indexOf(lv);
      if (i >= 0 && i + 1 < curSubject.levels.length) nextLv = curSubject.levels[i + 1];
    }

    var box = $('#screenResult');
    box.innerHTML = '';

    var card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML =
      '<h2>' + (failed ? '这关有点难' : (stars === 3 ? '完美通关！' : stars === 2 ? '通过啦！' : '勉强通过')) + '</h2>' +
      '<div class="sub">' + lv.stage + ' · ' + lv.subject + ' · 第 ' + (lv.idx + 1) + ' 关</div>' +
      '<div class="big-stars">' + [0, 1, 2].map(function (k) {
        return '<i class="' + (k < stars ? 'on' : '') + '">★</i>';
      }).join('') + '</div>' +
      '<div class="result-stats">' +
        '<div><div class="v">' + G.ok + '/' + answered + '</div><div class="l">答对</div></div>' +
        '<div><div class="v">' + G.maxCombo + '</div><div class="l">最高连击</div></div>' +
        '<div><div class="v">+' + bonus + '</div><div class="l">星级经验</div></div>' +
      '</div>';

    if (lvUp) {
      var b = document.createElement('div');
      b.className = 'levelup-banner';
      b.textContent = '🎉 升级啦！现在是 Lv.' + lvUp;
      card.appendChild(b);
    }
    if (newBadges.length) {
      var bb = document.createElement('div');
      bb.className = 'levelup-banner';
      bb.style.marginTop = '9px';
      bb.textContent = '🏅 解锁徽章：' + newBadges.map(function (x) { return x.ico + ' ' + x.name; }).join('、');
      card.appendChild(bb);
    }

    var acts = document.createElement('div');
    acts.className = 'result-actions';
    acts.style.marginTop = '18px';

    if (failed) {
      var btnReview = document.createElement('button');
      btnReview.className = 'btn-main';
      btnReview.textContent = '先看这节的动画（' + lv.qs[0].title + '）';
      btnReview.addEventListener('click', function () {
        location.href = 'index.html#' + lv.qs[0].id;
      });
      acts.appendChild(btnReview);

      var btnRetry = document.createElement('button');
      btnRetry.className = 'btn-ghost';
      btnRetry.textContent = '我再试一次';
      btnRetry.addEventListener('click', function () {
        Sound.tap();
        startLevel(lv);
      });
      acts.appendChild(btnRetry);
    } else {
      if (nextLv) {
        var btnNext = document.createElement('button');
        btnNext.className = 'btn-main';
        btnNext.textContent = '下一关 →';
        btnNext.addEventListener('click', function () {
          Sound.tap();
          startLevel(nextLv);
        });
        acts.appendChild(btnNext);
      }
      var btnRe = document.createElement('button');
      btnRe.className = 'btn-ghost';
      btnRe.textContent = stars === 3 ? '再玩一遍（刷分）' : '再来一次（冲三星）';
      btnRe.addEventListener('click', function () {
        Sound.tap();
        startLevel(lv);
      });
      acts.appendChild(btnRe);
    }

    var btnMap = document.createElement('button');
    btnMap.className = 'btn-ghost';
    btnMap.textContent = '回到地图';
    btnMap.addEventListener('click', function () {
      Sound.tap();
      if (curSubject) { renderMap(); go('map'); } else { renderHome(); go('home'); }
    });
    acts.appendChild(btnMap);

    card.appendChild(acts);
    box.appendChild(card);

    backStack = ['levels'];
    go('result', true);

    // 星星音效与动画
    setTimeout(function () {
      for (var k = 0; k < stars; k++) {
        setTimeout(function (kk) { return function () { Sound.star(kk); }; }(k), k * 150);
      }
      if (stars > 0) {
        var r = card.getBoundingClientRect();
        burst(window.innerWidth / 2, r.top + 150, '#F0A93C', 14);
      }
    }, 120);

    if (failed) setTimeout(function () { Sound.fail(); }, 220);
    if (lvUp) setTimeout(function () { Sound.levelup(); }, 700);

    G = null;
  }

  /* ---------------- 错题强化复习 ---------------- */

  function renderWrongCard() {
    var badge = $('#wbBadge');
    if (!badge) return;
    var n = wrongCount();
    badge.hidden = n === 0;
    badge.textContent = n;
    $('#wrongSub').textContent = n ? n + ' 题待巩固，点击开始强化复习' : '还没有错题，太棒啦';

    /* 学科分组 chips：专攻某一科 */
    var box = $('#wbSubjects');
    if (!box) return;
    if (!n) { box.hidden = true; box.innerHTML = ''; return; }
    var subs = wrongSubjects();
    box.hidden = subs.length <= 1;   /* 只有一科时不用分组，点卡片即可 */
    box.innerHTML = subs.map(function (x) {
      return '<button class="wb-sub" type="button" data-subject="' + x.subject + '">' +
        x.subject + ' <span class="wn">' + x.count + '</span></button>';
    }).join('') +
    '<button class="wb-sub all" type="button" data-subject="">全部 ' + n + '</button>';
  }

  function wrongSubjects() {
    var w = loadWrong();
    var by = {};
    Object.keys(w).forEach(function (id) {
      for (var i = 0; i < LESSONS.length; i++) {
        if (LESSONS[i].id === id) {
          var k = LESSONS[i].subject;
          by[k] = (by[k] || 0) + 1;
          break;
        }
      }
    });
    return Object.keys(by).map(function (k) { return { subject: k, count: by[k] }; })
      .sort(function (a, b) { return b.count - a.count; });
  }

  function startReview(subject) {
    var ids = wrongList();
    if (!ids.length) return;
    var w = loadWrong();
    if (subject) {
      ids = ids.filter(function (id) {
        for (var i = 0; i < LESSONS.length; i++) {
          if (LESSONS[i].id === id) return LESSONS[i].subject === subject;
        }
        return false;
      });
      if (!ids.length) { renderWrongCard(); return; }
    }
    var queue = ids
      .sort(function (a, b) { return (w[b].t || 0) - (w[a].t || 0); })
      .map(function (id) {
        var l = null;
        for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) { l = LESSONS[i]; break; }
        if (!l || !l.quiz) return null;
        return { id: l.id, title: l.title, notes: l.notes || [], quiz: l.quiz };
      })
      .filter(Boolean);
    if (!queue.length) { renderWrongCard(); return; }

    G = {
      review: true,
      reviewSub: subject || '',
      queue: queue,
      i: 0,
      marks: [],
      ok: 0,
      wrong: 0,
      combo: 0,
      maxCombo: 0,
      startTs: Date.now(),
      locked: false,
      qStart: 0,
      shuf: null
    };
    backStack = ['home'];
    go('quiz', true);
    renderQuestion();
  }

  function finishReview() {
    stopVoice();
    var allClear = G.wrong === 0;
    var bonus = allClear ? 20 : 0;
    if (bonus) addXP(bonus);
    save();

    var lvUp = pendingLevelUp;
    pendingLevelUp = 0;
    var newBadges = checkBadges();

    var box = $('#screenResult');
    box.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML =
      '<h2>' + (allClear ? '错题清零，太厉害啦！' : '复习完成，继续加油') + '</h2>' +
      '<div class="sub">错题强化复习</div>' +
      '<div class="result-stats">' +
        '<div><div class="v">' + G.ok + '/' + (G.ok + G.wrong) + '</div><div class="l">巩固答对</div></div>' +
        '<div><div class="v">' + G.maxCombo + '</div><div class="l">最高连击</div></div>' +
        '<div><div class="v">-' + G.ok + '</div><div class="l">移出错题本</div></div>' +
      '</div>' +
      (allClear ? '<div class="levelup-banner">🎉 错题本清空，+' + bonus + ' 经验</div>' : '') +
      (lvUp ? '<div class="levelup-banner">🎉 升级啦！现在是 Lv.' + lvUp + '</div>' : '') +
      (newBadges.length ? '<div class="levelup-banner" style="margin-top:9px">🏅 解锁徽章：' + newBadges.map(function (x) { return x.ico + ' ' + x.name; }).join('、') + '</div>' : '');

    var acts = document.createElement('div');
    acts.className = 'result-actions';
    acts.style.marginTop = '18px';

    if (!allClear) {
      var btnAgain = document.createElement('button');
      btnAgain.className = 'btn-main';
      btnAgain.textContent = '继续巩固剩余 ' + G.wrong + ' 题';
      btnAgain.addEventListener('click', function () {
        Sound.tap();
        startReview();
      });
      acts.appendChild(btnAgain);
    }

    var btnHome = document.createElement('button');
    btnHome.className = 'btn-ghost';
    btnHome.textContent = allClear ? '去闯关刷星星' : '回首页';
    btnHome.addEventListener('click', function () {
      Sound.tap();
      renderHome();
      go('home');
    });
    acts.appendChild(btnHome);

    card.appendChild(acts);
    box.appendChild(card);

    backStack = ['home'];
    go('result', true);

    if (allClear) {
      setTimeout(function () {
        Sound.levelup();
        var r = card.getBoundingClientRect();
        burst(window.innerWidth / 2, r.top + 150, '#F0A93C', 16);
      }, 160);
    }

    G = null;
    renderWrongCard();
  }

  /* ---------------- 宝箱 ---------------- */

  var FACTS = [
    '为什么 0 不能作除数？因为除法是"平均分"，分给 0 个人没有意义。',
    'π 的小数位已经算到 100 万亿位以上，但日常用 3.14 就完全够啦。',
    '阳光从太阳到地球要走 8 分 20 秒，你看到的阳光其实是"过去"的。',
    '蜜蜂跳"8 字舞"是在告诉同伴花蜜的方向和距离。',
    '水在 4℃ 时密度最大，所以冰会浮在水面上，鱼才能过冬。',
    '一个成年人体内的血管连起来，长度可以绕地球两三圈。',
    '黄金能被拉成比头发丝还细很多倍的丝，1 克能拉几公里。',
    '古代"半斤八两"是一样重，因为旧制 1 斤 = 16 两。',
    '汉字"的"是现代汉语里使用频率最高的字之一。',
    '声音在钢铁里跑得比在空气里快十几倍，所以趴在铁轨上能更早听到火车。',
    'DNA 如果全部展开，一个人的所有 DNA 连起来能从地球到太阳往返很多次。',
    '闪电的温度比太阳表面还高，大约 3 万摄氏度。',
    '"人"字只有两笔，却是汉字里最像"互相支撑"的字。',
    '函数 y = 1/x 的图像永远碰不到坐标轴，这叫"无限接近但不相交"。',
    '自然界里很多花的花瓣数是斐波那契数：3、5、8、13、21……',
    '把一张纸对折 42 次，厚度可以超过地球到月球的距离（理论上）。',
    '地球上约 71% 的表面被水覆盖，但可饮用的淡水不到 3%。',
    '在标准大气压下，水到 100℃ 才沸腾；海拔越高，沸点越低。',
    '蚂蚁能搬起自身体重几十倍的东西，是名副其实的"大力士"。',
    '零下 40 度时，摄氏度和华氏度的数值正好相等。',
    '圆周率 π 的数字里，总有一天会出现你的生日（几乎必然）。',
    '光年是长度单位，不是时间——1 光年约 9.46 万亿公里。',
    '人体最长的骨头是大腿骨，最短的是耳朵里的镫骨，只有几毫米。',
    '汉字的"赢"字有 17 画，常被用来考验笔顺。'
  ];

  function chestPending() {
    return Math.floor(S.starsEarned / 5) - S.chestsOpened;
  }

  function openChest() {
    if (chestPending() <= 0) return;
    S.chestsOpened++;
    var fact = FACTS[Math.floor(Math.random() * FACTS.length)];
    var xpGain = 50;
    addXP(xpGain);
    save();
    Sound.chest();

    var mask = document.createElement('div');
    mask.className = 'reward-mask';
    mask.innerHTML =
      '<div class="reward-card">' +
        '<div class="r-ico">🎁</div>' +
        '<h3>宝箱打开啦</h3>' +
        '<p>' + fact + '</p>' +
        '<div class="levelup-banner" style="margin-bottom:14px">+' + xpGain + ' 经验</div>' +
        '<button class="btn-main" style="width:100%">收下</button>' +
      '</div>';
    document.body.appendChild(mask);
    var left = chestPending();
    if (left > 0) {
      var again = document.createElement('button');
      again.className = 'btn-ghost';
      again.style.cssText = 'width:100%;margin-top:9px';
      again.textContent = '还有一个宝箱（' + left + '）';
      again.addEventListener('click', function () {
        Sound.tap();
        mask.remove();
        setTimeout(openChest, 120);
      });
      mask.querySelector('.reward-card').appendChild(again);
    }
    mask.querySelector('.btn-main').addEventListener('click', function () {
      Sound.tap();
      mask.remove();
      renderMap();
    });
    mask.addEventListener('click', function (e) {
      if (e.target === mask) mask.remove();
    });
    renderHUD();
  }

  /* ---------------- 事件 ---------------- */

  $('#backBtn').addEventListener('click', goBack);

  $('#playBtn').addEventListener('click', function () {
    Sound.tap();
    renderMap();
    go('map');
  });

  var wbBox = $('#wbSubjects');
  if (wbBox) {
    wbBox.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('.wb-sub') : null;
      if (!btn) return;
      Sound.tap();
      startReview(btn.dataset.subject || '');
    });
  }

  $('#wrongCard').addEventListener('click', function () {
    Sound.tap();
    if (wrongCount() <= 0) {
      var sub = $('#wrongSub');
      sub.textContent = '太棒啦，继续保持！';
      setTimeout(renderWrongCard, 1200);
      return;
    }
    startReview();
  });

  var ltBtn = $('#limitToggle');
  if (ltBtn) {
    ltBtn.addEventListener('click', function () {
      Sound.tap();
      limitOff = !limitOff;
      store(LIMITKEY, limitOff ? '1' : '0');
      updateLimitToggle();
    });
  }

  $('#dailyCard').addEventListener('click', function () {
    Sound.tap();
    if (dailyDone()) return;
    startDaily();
  });

  document.addEventListener('keydown', function (e) {
    if (curScreen !== 'quiz' || !G) return;
    var k = e.key.toLowerCase();
    var idx = ['1', 'a', '2', 'b', '3', 'c', '4', 'd'].indexOf(k);
    if (idx < 0) return;
    var real = idx % 4;
    var btns = document.querySelectorAll('#optBox .opt');
    if (btns[real] && !btns[real].disabled) btns[real].click();
  });

  /* ---------------- 启动 ---------------- */

  if (!LESSONS.length) {
    $('#app').innerHTML = '<div class="empty">课程数据没有加载成功，请确认 js/lessons.js 与 game.html 在同一目录。</div>';
    return;
  }

  var weeklyStarted = (function () {
    try {
      var h = decodeURIComponent((location.hash || '').replace(/^#/, ''));
      var m = h.match(/^weekly=(.+)$/);
      if (m) { startWeekly(m[1]); return true; }
    } catch (e) { console.error('[hash] ' + (e && e.message)); }
    return false;
  })();

  if (!weeklyStarted) {
    renderHome();
  }
  checkBadges();
  renderHUD();

  // 首次进入欢迎提示
  if (!load('zhiliao.game.welcomed')) {
    store('zhiliao.game.welcomed', '1');
  }

  /* 自动化测试钩子（不影响正常功能） */
  window.__ZL_TEST__ = { shuffleOpts: shuffleOpts, wrongCount: wrongCount, loadWrong: loadWrong, startWeekly: startWeekly, collectWeekLessons: collectWeekLessons, getG: function () { return G; } };

})();
