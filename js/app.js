/* 知了课堂 · 播放器与交互（原生 DOM） */
(function () {
  'use strict';

  var L_ALL = window.LESSONS || window.LESSONS;
  var DRAW = window.DRAW || {};
  var $ = function (s) { return document.querySelector(s); };

  var canvas = $('#board');
  var ctx = canvas.getContext('2d');
  var stageWrap = document.querySelector('.canvas-wrap');
  var hint = $('#playHint');

  var state = {
    stage: '小学',
    subject: '全部',
    lesson: null,
    t: 0,
    playing: false,
    speed: 1,
    params: {},
    manual: {},
    scale: 1
  };

  var dirty = true;
  var lastTs = performance.now();
  var stepIndex = -1;

  /* ---------------- 语音解说（Web Speech API，离线可用） ---------------- */
  var Voice = (function () {
    var supported = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
    var enabled = true;
    var zhVoice = null;

    try { enabled = localStorage.getItem('zhiliao.voice') !== 'off'; } catch (e) {}

    function pick() {
      try {
        var vs = speechSynthesis.getVoices() || [];
        if (!vs.length) return;
        var zh = vs.filter(function (v) { return /^zh/i.test(v.lang || ''); });
        if (!zh.length) { zhVoice = null; return; }
        var pref = ['Xiaoxiao', '晓晓', 'Huihui', '慧慧', 'Kangkang', '康康', 'Yaoyao', 'Ting', '婷', 'Google'];
        for (var p = 0; p < pref.length; p++) {
          for (var i = 0; i < zh.length; i++) {
            if (zh[i].name.indexOf(pref[p]) >= 0) { zhVoice = zh[i]; return; }
          }
        }
        zhVoice = zh[0];
      } catch (e) {}
    }
    if (supported) {
      pick();
      try { speechSynthesis.onvoiceschanged = pick; } catch (e) {}
    }

    function strip(s) {
      return String(s || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    }

    function speak(text, rate) {
      if (!supported || !enabled) return;
      text = strip(text);
      if (!text) return;
      try {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(text);
        if (zhVoice) u.voice = zhVoice;
        u.lang = (zhVoice && zhVoice.lang) || 'zh-CN';
        u.rate = Math.max(0.5, Math.min(2, rate || 1));
        speechSynthesis.speak(u);
      } catch (e) {}
    }

    function stop() {
      if (!supported) return;
      try { speechSynthesis.cancel(); } catch (e) {}
    }

    return {
      supported: supported,
      isEnabled: function () { return enabled; },
      setEnabled: function (on) {
        enabled = !!on;
        try { localStorage.setItem('zhiliao.voice', on ? 'on' : 'off'); } catch (e) {}
        if (!on) stop();
      },
      isSpeaking: function () {
        if (!supported) return false;
        try { return speechSynthesis.speaking; } catch (e) { return false; }
      },
      speak: speak,
      stop: stop
    };
  })();

  /* ---------------- 预生成配音（微软神经网络语音） ---------------- */
  var Narrator = (function () {
    var manifest = window.AUDIO_MANIFEST || {};
    var pool = {};            // src -> Audio（预载池：提前缓冲，切步零等待）
    var active = null;        // 当前正在播的 Audio
    var awaiting = null;
    var broken = false;
    var MAX_POOL = 8;

    function has(lid, rel) {
      if (broken) return false;
      var m = manifest[lid];
      if (!m) return false;
      if (rel === 'quiz') return !!m.quiz;
      if (rel === 'why') return !!m.why;
      return true;
    }

    function srcOf(lid, rel) { return 'audio/' + lid + '/' + rel + '.mp3'; }

    function trim(path) {
      var keys = Object.keys(pool);
      for (var i = 0; i < keys.length && Object.keys(pool).length > MAX_POOL; i++) {
        var k = keys[i];
        if (k === path || pool[k] === active) continue;
        try { pool[k].pause(); pool[k].removeAttribute('src'); } catch (e) {}
        delete pool[k];
      }
    }

    function get(path) {
      var a = pool[path];
      if (a) return a;
      try {
        a = new Audio();
        a.preload = 'auto';
        a.addEventListener('error', function () {
          if (pool[path] === a) delete pool[path];
          if (active === a && awaiting) { var f = awaiting; awaiting = null; f(); }
        });
        a.src = path;
        try { a.load(); } catch (e) {}
      } catch (e) {
        return null;
      }
      pool[path] = a;
      trim(path);
      return a;
    }

    /* 预载：把接下来要播的步骤提前缓冲好 */
    function preload(lid, rel) {
      if (broken || !has(lid, rel)) return;
      get(srcOf(lid, rel));
    }

    function play(lid, rel, rate, onFail) {
      if (!has(lid, rel)) return false;
      var path = srcOf(lid, rel);
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
      var a = get(path);
      if (!a) return false;
      try {
        if (active && active !== a) { try { active.pause(); } catch (e) {} }
        active = a;
        try { a.currentTime = 0; } catch (e) {}
        a.playbackRate = Math.max(0.5, Math.min(2, rate || 1));
        awaiting = onFail || null;
        var p = a.play();
        if (p && p.catch) p.catch(function () {
          if (active === a && awaiting) { var f = awaiting; awaiting = null; f(); }
        });
        return true;
      } catch (e) {
        return false;
      }
    }

    function stop() {
      awaiting = null;
      try { if (active) { active.pause(); active.currentTime = 0; } } catch (e) {}
      Object.keys(pool).forEach(function (k) {
        try { if (pool[k] !== active) pool[k].pause(); } catch (e) {}
      });
    }

    function setRate(r) {
      try { if (active) active.playbackRate = Math.max(0.5, Math.min(2, r || 1)); } catch (e) {}
    }

    return { play: play, stop: stop, setRate: setRate, has: has, preload: preload };
  })();

  function speakStep(idx, force) {
    if (!state.lesson || !state.playing || !Voice.isEnabled()) return;
    var st = state.lesson.steps[idx];
    if (!st) return;
    var nextT = idx + 1 < state.lesson.steps.length ? state.lesson.steps[idx + 1].t : state.lesson.duration;
    if (!force && nextT - state.t < 1.2) return; // 本步快播完了，等读下一步
    stepIndex = idx;
    var lid = state.lesson.id;
    // 优先用预生成配音，没有则回退到系统语音
    if (Narrator.play(lid, String(idx), state.speed, function () { Voice.speak(st.text, state.speed); })) {
      // 提前缓冲后面两步，切步时不再等待
      Narrator.preload(lid, String(idx + 1));
      Narrator.preload(lid, String(idx + 2));
      return;
    }
    Voice.speak(st.text, state.speed);
  }

  function speakCurrent(force) {
    if (!state.lesson) return;
    var idx = -1;
    for (var i = 0; i < state.lesson.steps.length; i++) {
      if (state.t >= state.lesson.steps[i].t) idx = i;
    }
    if (idx >= 0) speakStep(idx, force);
  }

  /* ---------------- 进度 ---------------- */
  var PKEY = 'zhiliao.progress.v1';
  var progress = {};
  try {
    progress = JSON.parse(localStorage.getItem(PKEY) || '{}') || {};
  } catch (e) { progress = {}; }

  function saveProgress() {
    try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {}
  }

  function doneCount() {
    return L_ALL.filter(function (l) { return progress[l.id]; }).length;
  }

  /* ---------------- 尺寸 ---------------- */
  function fit() {
    var w = stageWrap.clientWidth;
    if (!w) return;
    if (document.fullscreenElement === stageWrap) {
      var lim = stageWrap.clientHeight * 16 / 9;
      if (lim > 0 && lim < w) w = lim;
    }
    var h = w * 9 / 16;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    state.scale = (w * dpr) / 960;
    dirty = true;
  }

  /* ---------------- 侧栏 ---------------- */
  var STAGES = ['小学', '初中', '高中'];

  function subjectsOf(stage) {
    var set = [];
    L_ALL.forEach(function (l) {
      if (l.stage === stage && set.indexOf(l.subject) < 0) set.push(l.subject);
    });
    return set;
  }

  function renderStageTabs() {
    var box = $('#stageTabs');
    box.innerHTML = '';
    STAGES.forEach(function (st) {
      var b = document.createElement('button');
      b.textContent = st;
      if (st === state.stage) b.classList.add('on');
      b.addEventListener('click', function () {
        if (state.stage === st) return;
        state.stage = st;
        state.subject = '全部';
        renderStageTabs();
        renderSubjectTabs();
        var first = L_ALL.filter(function (l) { return l.stage === st; })[0];
        if (first) load(first.id);
        renderList();
      });
      box.appendChild(b);
    });
  }

  function renderSubjectTabs() {
    var box = $('#subjectTabs');
    box.innerHTML = '';
    var subs = ['全部'].concat(subjectsOf(state.stage));
    subs.forEach(function (sb) {
      var b = document.createElement('button');
      b.textContent = sb;
      if (sb === state.subject) b.classList.add('on');
      b.addEventListener('click', function () {
        state.subject = sb;
        renderSubjectTabs();
        renderList();
        var first = filtered()[0];
        if (first) load(first.id);
      });
      box.appendChild(b);
    });
  }

  function filtered() {
    return L_ALL.filter(function (l) {
      return l.stage === state.stage && (state.subject === '全部' || l.subject === state.subject);
    });
  }

  function renderList() {
    var box = $('#lessonList');
    box.innerHTML = '';
    applyVersionOrder(filtered()).forEach(function (l) {
      var b = document.createElement('button');
      b.className = 'lesson-card' +
        (state.lesson && l.id === state.lesson.id ? ' on' : '') +
        (progress[l.id] ? ' done' : '');
      b.dataset.id = l.id;
      b.innerHTML =
        '<span class="num" style="background:' + l.color + '1f;color:' + l.color + '">' + l.no + '</span>' +
        '<span class="lc-body"><span class="lc-title">' + l.title + '</span>' +
        '<span class="lc-sub">' + l.subject + ' · ' + l.duration + ' 秒</span></span>' +
        '<span class="lc-done" aria-hidden="true">✓</span>';
      b.addEventListener('click', function () { load(l.id); });
      box.appendChild(b);
    });
    var active = box.querySelector('.lesson-card.on');
    if (active) active.scrollIntoView({ block: 'nearest' });
  }

  function renderProgress() {
    var n = doneCount();
    $('#doneCount').textContent = n;
    $('#ringText').textContent = n + ' / ' + L_ALL.length;
    var arc = $('#ringArc');
    var C = 2 * Math.PI * 26;
    arc.style.strokeDashoffset = String(C * (1 - n / L_ALL.length));
  }

  /* ---------------- 课程 ---------------- */
  function kfVal(kfs, t) {
    if (!kfs || !kfs.length) return 0;
    if (t <= kfs[0][0]) return kfs[0][1];
    for (var i = 0; i < kfs.length - 1; i++) {
      var a = kfs[i], b = kfs[i + 1];
      if (t >= a[0] && t <= b[0]) {
        if (b[0] === a[0]) return b[1];
        return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]);
      }
    }
    return kfs[kfs.length - 1][1];
  }

  function resetParams() {
    state.params = {};
    state.manual = {};
    (state.lesson.params || []).forEach(function (pm) {
      state.params[pm.key] = kfVal(pm.keyframes, 0);
    });
  }

  function load(id) {
    var l = L_ALL.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    state.lesson = l;
    state.t = 0;
    state.playing = false;
    Voice.stop();
    Narrator.stop();
    /* 选课即预载前两步，点播放立刻出声 */
    Narrator.preload(l.id, '0');
    Narrator.preload(l.id, '1');
    stepIndex = -1;
    resetParams();

    $('#stageTag').textContent = l.stage;
    $('#subjectTag').textContent = l.subject;
    $('#durationTag').textContent = l.duration + ' 秒动画';
    $('#lessonTitle').textContent = l.title;
    $('#lessonSub').textContent = l.sub;
    $('#timeTotal').textContent = fmt(l.duration);
    $('#timeCur').textContent = '00:00';

    var seek = $('#seek');
    seek.max = String(l.duration);
    seek.value = '0';

    $('#quizBtn').textContent = progress[l.id] ? '已掌握 ✓' : '课后小测';

    renderParams();
    renderSteps();
    renderNotes();
    var firstStep = (l.steps && l.steps[0]) ? l.steps[0].text : '准备好了吗？点击播放吧。';
    $('#stepBadge').textContent = '第 1 步';
    $('#captionText').textContent = firstStep;

    hint.classList.remove('hide');
    hint.textContent = '▶ 点击播放，跟着动画学一遍';
    setPlayIcon(false);

    renderList();
    renderProgress();
    fit();
    dirty = true;
  }

  function fmtParam(v, pm) {
    if (pm.step >= 1) return String(Math.round(v));
    return Number(v).toFixed(1);
  }

  function renderParams() {
    var box = $('#params');
    box.innerHTML = '';
    var list = state.lesson.params || [];
    if (!list.length) { box.hidden = true; return; }
    box.hidden = false;

    list.forEach(function (pm) {
      var el = document.createElement('div');
      el.className = 'param';
      el.innerHTML =
        '<label>' + pm.label + '　<b><span data-val>0</span>' + (pm.unit ? ' ' + pm.unit : '') + '</b></label>' +
        '<input type="range" min="' + pm.min + '" max="' + pm.max + '" step="' + pm.step + '" value="' + pm.value + '">';

      var input = el.querySelector('input');
      var valSpan = el.querySelector('[data-val]');
      pm._el = { input: input, val: valSpan };

      input.addEventListener('input', function () {
        state.manual[pm.key] = true;
        state.params[pm.key] = parseFloat(input.value);
        valSpan.textContent = fmtParam(state.params[pm.key], pm);
        if (state.lesson.id === 'frac' && pm.key === 'n') {
          var kp = state.lesson.params.filter(function (x) { return x.key === 'k'; })[0];
          if (kp && kp._el) {
            var n = Math.round(state.params.n);
            kp._el.input.max = String(n);
            if (state.params.k > n) {
              state.params.k = n;
              kp._el.input.value = String(n);
              kp._el.val.textContent = String(n);
            }
          }
        }
        dirty = true;
      });

      input.value = String(state.params[pm.key]);
      valSpan.textContent = fmtParam(state.params[pm.key], pm);
      box.appendChild(el);
    });

    if (state.lesson.id === 'frac') {
      var kp2 = list.filter(function (x) { return x.key === 'k'; })[0];
      if (kp2 && kp2._el) {
        var n2 = Math.round(state.params.n);
        kp2._el.input.max = String(n2);
        if (state.params.k > n2) {
          state.params.k = n2;
          kp2._el.input.value = String(n2);
        }
      }
    }
  }

  function syncParams() {
    (state.lesson.params || []).forEach(function (pm) {
      if (!pm._el) return;

      if (state.lesson.id === 'frac' && pm.key === 'k') {
        var nm = Math.max(1, Math.round(state.params.n));
        pm._el.input.max = String(nm);
        if (state.params.k > nm) state.params.k = nm;
      }

      if (!state.manual[pm.key]) {
        var v = kfVal(pm.keyframes, state.t);
        state.params[pm.key] = v;
        pm._el.val.textContent = fmtParam(v, pm);
        pm._el.input.value = String(v);
      }
    });
  }

  function renderSteps() {
    var box = $('#stepList');
    box.innerHTML = '';
    state.lesson.steps.forEach(function (st, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.className = 'step-btn';
      b.innerHTML = '<span class="n">' + (i + 1) + '</span><span>' + st.text + '</span>';
      b.addEventListener('click', function () {
        state.t = Math.min(st.t, state.lesson.duration);
        state.manual = {};
        $('#seek').value = String(state.t);
        stepIndex = -1;
        setPlaying(true);
        dirty = true;
      });
      li.appendChild(b);
      box.appendChild(li);
    });
  }

  function renderNotes() {
    var box = $('#notes');
    box.innerHTML = '';
    state.lesson.notes.forEach(function (n) {
      var li = document.createElement('li');
      li.innerHTML = n;
      box.appendChild(li);
    });
    $('#formula').innerHTML = state.lesson.formula || '';
  }

  /* ---------------- 播放 ---------------- */
  function fmt(s) {
    s = Math.max(0, Math.round(s));
    var m = Math.floor(s / 60);
    var ss = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function setPlayIcon(playing) {
    var svg = $('#playIcon');
    if (!svg) return;
    svg.innerHTML = playing
      ? '<path d="M8 5h3v14H8zM13 5h3v14h-3z"></path>'
      : '<path d="M8 5.5v13a1 1 0 0 0 1.5.87l10-6.5a1 1 0 0 0 0-1.74l-10-6.5A1 1 0 0 0 8 5.5z"></path>';
  }

  function setPlaying(p) {
    if (!state.lesson) return;
    if (p && state.t >= state.lesson.duration - 0.02) {
      state.t = 0;
      state.manual = {};
    }
    state.playing = p;
    setPlayIcon(p);
    if (p) {
      hint.classList.add('hide');
      speakCurrent(false);
    } else {
      Voice.stop();
      Narrator.stop();
    }
    dirty = true;
  }

  function onEnd() {
    state.playing = false;
    Voice.stop();
    Narrator.stop();
    setPlayIcon(false);
    hint.classList.remove('hide');
    hint.textContent = '这一课学完啦 · 点“课后小测”检查一下';
    toast(progress[state.lesson.id] ? '已经掌握过啦，再听一遍也很好' : '学完啦，做个小测巩固一下');
  }

  function tick(now) {
    var dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    if (state.lesson && state.playing) {
      state.t += dt * state.speed;
      if (state.t >= state.lesson.duration) {
        state.t = state.lesson.duration;
        onEnd();
      }
      dirty = true;
    }

    if (state.lesson) {
      syncParams();
      updateUi();
      if (dirty) {
        ctx.setTransform(state.scale, 0, 0, state.scale, 0, 0);
        ctx.clearRect(0, 0, 960, 540);
        if (DRAW[state.lesson.id]) DRAW[state.lesson.id](ctx, state.t, state.params);
        dirty = false;
      }
    }
    requestAnimationFrame(tick);
  }

  function updateUi() {
    var L = state.lesson;
    var seek = $('#seek');
    if (document.activeElement !== seek) seek.value = String(state.t);
    $('#timeCur').textContent = fmt(state.t);

    var idx = 0;
    for (var i = 0; i < L.steps.length; i++) {
      if (state.t >= L.steps[i].t) idx = i;
    }
    if (idx !== stepIndex) {
      stepIndex = idx;
      $('#stepBadge').textContent = '第 ' + (idx + 1) + ' 步';
      $('#captionText').textContent = L.steps[idx].text;
      var btns = $('#stepList').querySelectorAll('.step-btn');
      for (var j = 0; j < btns.length; j++) {
        btns[j].classList.toggle('on', j === idx);
        btns[j].classList.toggle('done', j < idx);
      }
      if (state.playing) speakStep(idx, false);
    }
  }

  /* ---------------- 事件 ---------------- */
  $('#playBtn').addEventListener('click', function () {
    if (!state.lesson) return;
    if (!state.playing && state.t >= state.lesson.duration - 0.02) {
      state.t = 0;
      state.manual = {};
    }
    setPlaying(!state.playing);
  });

  canvas.addEventListener('click', function () {
    if (!state.lesson) return;
    setPlaying(!state.playing);
  });

  $('#seek').addEventListener('input', function () {
    if (!state.lesson) return;
    state.t = parseFloat(this.value);
    state.manual = {};
    stepIndex = -1;
    dirty = true;
  });

  $('#speed').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    state.speed = parseFloat(b.dataset.s);
    var all = $('#speed').querySelectorAll('button');
    for (var i = 0; i < all.length; i++) all[i].classList.toggle('on', all[i] === b);
    if (state.playing && Voice.isSpeaking()) speakCurrent(true);
    Narrator.setRate(state.speed);
  });

  $('#fsBtn').addEventListener('click', function () {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen();
        return;
      }
      var p = stageWrap.requestFullscreen();
      if (p && p.then) {
        p.then(function () {
          if (screen.orientation && screen.orientation.lock) {
            var lock = screen.orientation.lock('landscape');
            if (lock && lock.catch) lock.catch(function () {});
          }
        }).catch(function () {});
      }
    } catch (e) {}
  });

  document.addEventListener('fullscreenchange', function () {
    setTimeout(fit, 60);
  });

  $('#replayBtn').addEventListener('click', function () {
    if (!state.lesson) return;
    state.t = 0;
    state.manual = {};
    resetParams();
    renderParams();
    hint.classList.remove('hide');
    hint.textContent = '▶ 点击播放，跟着动画学一遍';
    $('#seek').value = '0';
    stepIndex = -1;
    setPlaying(true);
  });

  /* ---------------- 语音开关 ---------------- */
  var voiceBtn = $('#voiceBtn');
  if (Voice.supported && voiceBtn) {
    var syncVoiceBtn = function () {
      var on = Voice.isEnabled();
      voiceBtn.textContent = on ? '🔊' : '🔇';
      voiceBtn.classList.toggle('off', !on);
      voiceBtn.title = on ? '关闭语音解说' : '开启语音解说';
    };
    syncVoiceBtn();
    voiceBtn.addEventListener('click', function () {
      Voice.setEnabled(!Voice.isEnabled());
      if (!Voice.isEnabled()) Narrator.stop();
      syncVoiceBtn();
      toast(Voice.isEnabled() ? '语音解说已开启' : '语音解说已关闭');
      if (Voice.isEnabled() && state.playing) speakCurrent(true);
    });
  } else if (voiceBtn) {
    voiceBtn.hidden = true;
  }

  /* ---------------- iOS 安装提示 ---------------- */

  (function () {
    var hint = $('#iosHint');
    if (!hint) return;
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    var standalone = window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;
    var closed = false;
    try { closed = localStorage.getItem('zhiliao.ioshint.closed') === '1'; } catch (e) {}
    if (!isIOS || standalone || closed) return;
    hint.hidden = false;
    var closeBtn = $('#iosHintClose');
    if (closeBtn) closeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      hint.hidden = true;
      try { localStorage.setItem('zhiliao.ioshint.closed', '1'); } catch (err) {}
    });
  })();

  /* ---------------- 测验 ---------------- */
  function speakQuizQuestion() {
    var l = state.lesson;
    if (!l) return;
    if (!Voice.isEnabled()) return;
    /* 乱序后顺序与原序不同时，预生成音频的“选项A/B”会对不上，改用系统语音按画面顺序读 */
    var sameOrder = !quizShuf || (quizShuf.answer === l.quiz.answer &&
      quizShuf.opts.every(function (o, i) { return o === l.quiz.opts[i]; }));
    if (sameOrder && Narrator.play(l.id, 'quiz', 1, null)) return;
    var letters = ['A', 'B', 'C', 'D'];
    var q = l.quiz.q || '';
    var opts = quizShuf ? quizShuf.opts : l.quiz.opts;
    var parts = opts.map(function (opt, i) {
      return '选项 ' + letters[i] + '，' + String(opt).replace(/<[^>]*>/g, '');
    });
    Voice.speak('小测题目。' + q.replace(/<[^>]*>/g, '') + '。' + parts.join('。') + '。', state.speed);
  }

  function speakQuizResult(right, why) {
    var l = state.lesson;
    if (!Voice.isEnabled()) return;
    if (l && Narrator.play(l.id, 'why', 1, null)) return;
    Voice.speak((right ? '答对啦！' : '再想想。') + String(why || '').replace(/<[^>]*>/g, ''), state.speed);
  }

  /* ---------------- 错题本（与闯关模式共用存储） ---------------- */

  var WKEY = 'zhiliao.wrongbook.v1';
  function wrongMap() {
    try { return JSON.parse(localStorage.getItem(WKEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function recordWrong(id) {
    var w = wrongMap();
    if (!w[id]) w[id] = { n: 0, t: 0 };
    w[id].n++;
    w[id].t = Date.now();
    try { localStorage.setItem(WKEY, JSON.stringify(w)); } catch (e) {}
  }
  function inWrong(id) { return !!wrongMap()[id]; }
  /* 选项乱序：正确答案不再固定落在 A */
  function shuffleQuizOpts(quiz) {
    var order = [];
    for (var i = 0; i < quiz.opts.length; i++) order.push(i);
    for (var j = order.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var t = order[j]; order[j] = order[k]; order[k] = t;
    }
    return { opts: order.map(function (x) { return quiz.opts[x]; }), answer: order.indexOf(quiz.answer) };
  }
  var quizShuf = null;

  function openQuiz() {
    var l = state.lesson;
    if (!l) return;
    state.playing = false;
    setPlayIcon(false);

    quizShuf = shuffleQuizOpts(l.quiz);
    $('#quizQ').textContent = l.quiz.q;
    var box = $('#quizOptions');
    box.innerHTML = '';
    var letters = ['A', 'B', 'C', 'D'];
    var fb = $('#quizFeedback');
    fb.hidden = true;
    fb.className = 'feedback';

    quizShuf.opts.forEach(function (opt, i) {
      var b = document.createElement('button');
      b.innerHTML = '<span class="k">' + letters[i] + '</span><span>' + opt + '</span>';
      b.addEventListener('click', function () {
        if (b.dataset.locked === '1') return;
        fb.hidden = false;
        if (i === quizShuf.answer) {
          b.classList.add('right');
          for (var q = 0; q < box.children.length; q++) box.children[q].dataset.locked = '1';
          fb.className = 'feedback';
          fb.innerHTML = '<b>答对啦～</b>' + l.quiz.why +
            (inWrong(l.id) ? '<span class="fb-wb">📕 这题还在错题本里，去闯关模式的错题本复习巩固后就会移出</span>' : '');
          speakQuizResult(true, l.quiz.why);
          markDone(l);
        } else {
          b.classList.add('wrong');
          fb.className = 'feedback bad';
          fb.innerHTML = '<b>再想想～</b>' + l.quiz.why.replace(/<b>.*?<\/b>/g, '') +
            '<span class="fb-wb">📕 已收进错题本，去闯关模式的「错题本」强化复习</span>';
          speakQuizResult(false, l.quiz.why);
          recordWrong(l.id);
        }
      });
      box.appendChild(b);
    });

    $('#modal').hidden = false;
    Narrator.preload(l.id, 'quiz');
    Narrator.preload(l.id, 'why');
    speakQuizQuestion();
  }

  function closeQuiz() {
    $('#modal').hidden = true;
    Voice.stop();
    Narrator.stop();
  }

  $('#quizBtn').addEventListener('click', openQuiz);

  /* 闯关模式入口 */
  function goGame() { location.href = 'game.html'; }
  var ge = $('#gameEntry');
  if (ge) {
    ge.addEventListener('click', goGame);
    ge.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goGame(); }
    });
  }
  var gb = $('#gameBtn');
  if (gb) gb.addEventListener('click', goGame);

  /* ---------------- 教材版本（深圳北师大数学序） ---------------- */

  var VERKEY = 'zhiliao.ver';
  var ver = 'common';
  try { ver = localStorage.getItem(VERKEY) || 'common'; } catch (e) {}

  function applyVersionOrder(list) {
    if (ver !== 'sz' || state.stage !== '初中' || !window.TEACH || !TEACH.bjsdMath) return list;
    var idx = {};
    TEACH.bjsdMath.forEach(function (no, i) { idx[no] = i; });
    return list.slice().sort(function (a, b) {
      var ia = idx[a.no] != null ? idx[a.no] : 999;
      var ib = idx[b.no] != null ? idx[b.no] : 999;
      return ia - ib;
    });
  }

  var verSel = $('#verSel');
  if (verSel) {
    verSel.value = /^(sz|gz|fs|dg)$/.test(ver) ? ver : 'common';
    verSel.addEventListener('change', function () {
      ver = verSel.value;
      try { localStorage.setItem(VERKEY, ver); } catch (e) {}
      renderList();
      updateExamCard();
      var vname = { sz: '深圳 630 分 · 北师大序', gz: '广州 2027 新分值 · 人教序',
        fs: '佛山 · 省命题 · 北师大序', dg: '东莞 · 省命题 · 人教序' };
      toast(ver === 'common' ? '已切换通用版：按人教序排列' : '已切换 ' + (vname[ver] || ver));
    });
  }

  /* ---------------- 首页本周摘要 + 深圳考情卡 ---------------- */

  function renderPlanBtn() {
    var T = window.TEACH;
    var el = planBtn && planBtn.querySelector('.pb-sub');
    if (!T || !T.semesters || !el) return;

    var stage = plan.stage || state.stage || '小学';
    var grade = plan.grade, sem = plan.sem;
    if (!grade || !sem) {
      var grades = [], sems = [];
      T.semesters.forEach(function (x) {
        if (x.stage !== stage) return;
        if (grades.indexOf(x.grade) < 0) grades.push(x.grade);
        if (sems.indexOf(x.sem) < 0) sems.push(x.sem);
      });
      if (!grade || grades.indexOf(grade) < 0) grade = grades[0];
      var m = new Date().getMonth() + 1;
      var defSem = (m >= 9 || m === 1) ? '上' : '下';
      if (!sem || sems.indexOf(sem) < 0) sem = defSem;
    }

    var semObj = T.semesters.filter(function (x) {
      return x.stage === stage && x.grade === grade && x.sem === sem;
    })[0];
    if (!semObj) { el.textContent = '按年级·学期学'; return; }

    var wk = schoolWeek();
    var semWeeks = 0;
    semObj.subjects[0].units.forEach(function (u) { semWeeks += +u.w || 0; });
    if (wk > semWeeks) {
      el.textContent = '假期中 · ' + grade + sem + ' 共 ' + semWeeks + ' 周';
      return;
    }

    var now = [];
    semObj.subjects.forEach(function (sub) {
      var acc = 0;
      sub.units.forEach(function (u) {
        var w = +u.w || 0;
        if (wk > acc && wk <= acc + w) now.push(sub.s + '·' + u.n);
        acc += w;
      });
    });
    if (!now.length) { el.textContent = '按年级·学期学'; return; }
    var line = '本周第 ' + wk + ' 周：' + now.slice(0, 2).join('、') +
      (now.length > 2 ? ' 等 ' + now.length + ' 科' : '');

    /* 周卷成绩 */
    try {
      var wall = JSON.parse(localStorage.getItem('zhiliao.weekly.v1') || '{}') || {};
      var wres = wall[stage + '|' + grade + '|' + sem + '|' + wk];
      if (wres && wres.total) {
        line += ' · 小卷 ' + wres.ok + '/' + wres.total;
      }
    } catch (e) {}

    el.textContent = line;
  }

  function updateExamCard() {
    var c = $('#examCard');
    if (!c) return;
    var D = window.EXAM_DATA || {};
    var data = D[ver];
    if (!data) { c.hidden = true; c.innerHTML = ''; return; }
    c.hidden = false;
    c.className = 'exam-card ' + ver + (data.verified ? '' : ' pending');
    c.innerHTML = data.lines.join('<br>');
  }

  /* ---------------- 学期计划 ---------------- */

  var PKEY2 = 'zhiliao.plan';
  var plan = { stage: null, grade: null, sem: null };
  try {
    plan = JSON.parse(localStorage.getItem(PKEY2) || '{}') || plan;
  } catch (e) {}

  function savePlan() { try { localStorage.setItem(PKEY2, JSON.stringify(plan)); } catch (e) {} }

  function openPlan() {
    var T = window.TEACH;
    if (!T || !T.semesters) return;
    var stages = [];
    T.semesters.forEach(function (s) {
      if (stages.indexOf(s.stage) < 0) stages.push(s.stage);
    });
    var st = $('#planStage');
    st.innerHTML = '';
    stages.forEach(function (x) {
      var o = document.createElement('option');
      o.value = x; o.textContent = x;
      st.appendChild(o);
    });
    if (stages.indexOf(plan.stage) < 0) plan.stage = state.stage || stages[0];
    st.value = plan.stage;
    fillPlanGrade();
    fillPlanSem();
    fillPlanWeek(currentSem());
    renderPlan();
    $('#planOverlay').hidden = false;
  }

  function closePlan() {
    $('#planOverlay').hidden = true;
    renderPlanBtn();
  }

  function gradesOf(stage) {
    var out = [];
    window.TEACH.semesters.forEach(function (s) {
      if (s.stage === stage && out.indexOf(s.grade) < 0) out.push(s.grade);
    });
    return out;
  }

  function fillPlanGrade() {
    var g = $('#planGrade');
    g.innerHTML = '';
    gradesOf(plan.stage).forEach(function (x) {
      var o = document.createElement('option');
      o.value = x; o.textContent = x;
      g.appendChild(o);
    });
    if (gradesOf(plan.stage).indexOf(plan.grade) < 0) plan.grade = gradesOf(plan.stage)[0];
    g.value = plan.grade;
  }

  function fillPlanSem() {
    var sems = [];
    window.TEACH.semesters.forEach(function (s) {
      if (s.stage === plan.stage && s.grade === plan.grade && sems.indexOf(s.sem) < 0) sems.push(s.sem);
    });
    var el = $('#planSem');
    el.innerHTML = '';
    sems.forEach(function (x) {
      var o = document.createElement('option');
      o.value = x; o.textContent = x + '学期';
      el.appendChild(o);
    });
    if (sems.indexOf(plan.sem) < 0) plan.sem = sems[0];
    el.value = plan.sem;
  }

  /* 当前周（按校历估算：第一学期 9/1 开学，第二学期 2/17 开学） */
  function schoolWeek() {
    var now = new Date();
    var y = now.getFullYear(), m = now.getMonth() + 1;
    var start;
    if (m >= 9) start = new Date(y, 8, 1);
    else if (m === 1) start = new Date(y - 1, 8, 1);
    else start = new Date(y, 1, 17);
    var wk = Math.floor((now - start) / (7 * 86400000)) + 1;
    return Math.max(1, Math.min(22, wk));
  }

  function maxWeeks(sem) {
    var m = 1;
    sem.subjects.forEach(function (sj) {
      var sum = sj.units.reduce(function (a, u) { return a + (+u.w || 0); }, 0);
      m = Math.max(m, Math.ceil(sum));
    });
    return Math.min(24, m);
  }

  function currentSem() {
    return (window.TEACH.semesters || []).filter(function (s) {
      return s.stage === plan.stage && s.grade === plan.grade && s.sem === plan.sem;
    })[0];
  }

  function fillPlanWeek(sem) {
    var el = $('#planWeek');
    if (!el) return;
    var auto = schoolWeek();
    var max = sem ? maxWeeks(sem) : 20;
    el.innerHTML = '';
    var o0 = document.createElement('option');
    o0.value = 'auto';
    o0.textContent = '自动（第 ' + auto + ' 周）';
    el.appendChild(o0);
    for (var i = 1; i <= max; i++) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = '第 ' + i + ' 周';
      el.appendChild(o);
    }
    if (!plan.week) plan.week = 'auto';
    if (plan.week !== 'auto' && parseInt(plan.week, 10) > max) plan.week = 'auto';
    el.value = plan.week;
  }

  function renderPlan() {
    var T = window.TEACH;
    var sem = T.semesters.filter(function (s) {
      return s.stage === plan.stage && s.grade === plan.grade && s.sem === plan.sem;
    })[0];
    var box = $('#planBody');
    box.innerHTML = '';
    if (!sem) return;

    var auto = schoolWeek();
    var wk = plan.week === 'auto' || !plan.week ? auto : parseInt(plan.week, 10);

    /* 先算出各科本周覆盖的单元 */
    var nowUnits = [];
    sem.subjects.forEach(function (sub) {
      var acc = 0;
      sub.units.forEach(function (u) {
        var w = +u.w || 0;
        if (wk > acc && wk <= acc + w) nowUnits.push(mkNow(sub.s, u));
        acc += w;
      });
    });

    var focus = document.createElement('div');
    focus.className = 'plan-focus';
    focus.innerHTML = '<b>学情重点</b>' + sem.focus;
    box.appendChild(focus);

    var sm = document.createElement('div');
    sm.className = 'pl-summary';
    sm.innerHTML = '<span class="sm-tag">第 ' + wk + ' 周' +
      (plan.week === 'auto' || !plan.week ? '·自动' : '') + '</span>' +
      (nowUnits.length
        ? '<b>本周进度：</b>' + nowUnits.join('　｜　')
        : '本周没有对应单元（可能在假期或已超出该学期周数）');
    box.appendChild(sm);

    /* 本周小卷入口（按本周单元组卷 10 题，在闯关模式里作答） */
    var wkKey = plan.stage + '|' + plan.grade + '|' + plan.sem + '|' + wk;
    var wbest = null;
    try {
      var wall = JSON.parse(localStorage.getItem('zhiliao.weekly.v1') || '{}') || {};
      wbest = wall[wkKey] || null;
    } catch (e) {}
    var wrap = document.createElement('div');
    wrap.innerHTML = weeklyEntryHtml(wkKey, wbest);
    var wbBtn = wrap.querySelector('#weeklyBtn');
    if (wbBtn) wbBtn.addEventListener('click', function () {
      location.href = 'game.html#weekly=' + encodeURIComponent(wkKey);
    });
    while (wrap.firstChild) box.appendChild(wrap.firstChild);

    sem.subjects.forEach(function (sub) {
      var h = document.createElement('div');
      h.className = 'pl-subject';
      h.textContent = sub.s + '（' + sub.units.length + ' 个单元）';
      box.appendChild(h);

      var acc = 0;
      sub.units.forEach(function (u) {
        var w = +u.w || 0;
        var isNow = wk > acc && wk <= acc + w;
        var fromW = Math.floor(acc) + 1;
        acc += w;

        var d = document.createElement('div');
        d.className = 'pl-unit' + (isNow ? ' now' : '');
        var head = '<div class="u-head"><span class="u-name">' + u.n + '</span>' +
          (isNow ? '<span class="pl-now-badge">本周</span>' : '') +
          '<span class="u-week">约 ' + u.w + ' 周 · 第 ' + fromW + ' 周起</span></div>' +
          '<div class="u-pts">' + u.pts + '</div>' +
          '<div class="u-lv">分层：' + u.lv + '</div>';
        d.innerHTML = head;
        if (u.les && u.les.length) {
          var chips = document.createElement('div');
          chips.className = 'pl-chips';
          var cl = document.createElement('span');
          cl.className = 'cl';
          cl.textContent = '微课：';
          chips.appendChild(cl);
          u.les.forEach(function (no) {
            var key = no < 10 ? '0' + no : '' + no;
            var lesson = L_ALL.filter(function (l) { return l.no === key; })[0];
            if (!lesson) return;
            var chip = document.createElement('button');
            chip.className = 'pl-chip';
            chip.type = 'button';
            chip.textContent = no + ' ' + lesson.title;
            chip.title = '点开学习：' + lesson.title;
            chip.addEventListener('click', function () {
              closePlan();
              state.stage = lesson.stage;
              state.subject = '全部';
              renderStageTabs();
              renderSubjectTabs();
              load(lesson.id);
            });
            chips.appendChild(chip);
          });
          d.appendChild(chips);
        }
        box.appendChild(d);
      });
    });

    if (nowUnits.length) {
      var first = box.querySelector('.pl-unit.now');
      if (first) first.scrollIntoView({ block: 'nearest' });
    }
  }

  function mkNow(subject, u) {
    return subject + '·' + u.n;
  }

  function weeklyEntryHtml(wkKey, wbest) {
    var sub = wbest
      ? '已测：最高 ' + wbest.ok + '/' + wbest.total + '（' + wbest.date + '）· 再测一轮'
      : '按本周单元出题 · 错题自动进错题本';
    /* 单文件版没有 print.html，不显示打印入口 */
    var isSingle = (document.body.getAttribute('data-single') === '1');
    var printLink = isSingle ? '' :
      '<a class="weekly-btn wk-print" href="print.html?mode=week&key=' + encodeURIComponent(wkKey) + '">' +
      '<span class="wk-ico">🖨</span>' +
      '<span class="wk-txt"><b>打印本周练习卷</b>' +
      '<span class="wk-sub">A4 卷面 · 含参考答案页 · 可另存 PDF</span></span>' +
      '<span class="wk-go wk-go-green">打开</span></a>' +
      '<a class="weekly-btn wk-book" href="print.html?mode=book&key=' + encodeURIComponent(wkKey.split('|').slice(0, 3).join('|')) + '">' +
      '<span class="wk-ico">📚</span>' +
      '<span class="wk-txt"><b>打印整册练习册</b>' +
      '<span class="wk-sub">按单元分章 · 每章最多 5 题 · 末页统一答案</span></span>' +
      '<span class="wk-go wk-go-purple">生成</span></a>';
    return '<button class="weekly-btn" id="weeklyBtn" type="button">' +
      '<span class="wk-ico">📝</span>' +
      '<span class="wk-txt"><b>本周小卷 · 10 题</b>' +
      '<span class="wk-sub">' + sub + '</span></span>' +
      '<span class="wk-go">开始</span></button>' + printLink;
  }

  var planBtn = $('#planBtn');
  if (planBtn) planBtn.addEventListener('click', openPlan);
  var planClose = $('#planClose');
  if (planClose) planClose.addEventListener('click', closePlan);
  var po = $('#planOverlay');
  if (po) {
    po.addEventListener('click', function (e) {
      if (e.target === po) closePlan();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !po.hidden) closePlan();
    });
  }
  $('#planStage').addEventListener('change', function () {
    plan.stage = this.value; savePlan(); fillPlanGrade(); fillPlanSem();
    fillPlanWeek(currentSem()); renderPlan();
  });
  $('#planGrade').addEventListener('change', function () {
    plan.grade = this.value; savePlan(); fillPlanSem();
    fillPlanWeek(currentSem()); renderPlan();
  });
  $('#planSem').addEventListener('change', function () {
    plan.sem = this.value; savePlan();
    var sem = window.TEACH.semesters.filter(function (s) {
      return s.stage === plan.stage && s.grade === plan.grade && s.sem === plan.sem;
    })[0];
    fillPlanWeek(sem);
    renderPlan();
  });
  var pw = $('#planWeek');
  if (pw) pw.addEventListener('change', function () {
    plan.week = this.value; savePlan(); renderPlan();
  });
  $('#closeModal').addEventListener('click', closeQuiz);
  $('#quizReadBtn').addEventListener('click', speakQuizQuestion);
  $('#modal').addEventListener('click', function (e) {
    if (e.target === $('#modal')) closeQuiz();
  });

  function markDone(l) {
    if (progress[l.id]) return;
    progress[l.id] = true;
    saveProgress();
    renderProgress();
    renderList();
    $('#quizBtn').textContent = '已掌握 ✓';
    toast('又拿下一个知识点，真厉害呀');
  }

  var toastTimer = 0;
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2500);
  }

  document.addEventListener('keydown', function (e) {
    if (!$('#modal').hidden) {
      if (e.key === 'Escape') closeQuiz();
      return;
    }
    if (!state.lesson) return;
    if (e.code === 'Space') {
      e.preventDefault();
      setPlaying(!state.playing);
    } else if (e.key === 'ArrowRight') {
      state.t = Math.min(state.lesson.duration, state.t + 2);
      state.manual = {};
      stepIndex = -1;
      dirty = true;
    } else if (e.key === 'ArrowLeft') {
      state.t = Math.max(0, state.t - 2);
      state.manual = {};
      stepIndex = -1;
      dirty = true;
    }
  });

  /* ---------------- 启动 ---------------- */
  window.addEventListener('resize', function () {
    clearTimeout(window.__fitTimer);
    window.__fitTimer = setTimeout(fit, 80);
  });

  function applyHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (!h) return false;
    var params = h.split('&');
    var lessonPart = params[0];
    /* ver=sz / ver=common 深链：切换教材版本并记住 */
    params.slice(1).forEach(function (p) {
      var m = p.match(/^ver=(\w+)$/);
      if (m && /^(sz|gz|fs|dg|common)$/.test(m[1])) {
        ver = m[1];
        try { localStorage.setItem(VERKEY, ver); } catch (e) {}
        if (verSel) verSel.value = /^(sz|gz|fs|dg)$/.test(ver) ? ver : 'common';
      }
    });
    var parts = lessonPart.split('@');
    var l = L_ALL.filter(function (x) { return x.id === parts[0]; })[0];
    if (!l) return false;
    state.stage = l.stage;
    state.subject = '全部';
    renderStageTabs();
    renderSubjectTabs();
    load(l.id);
    var tm = parseFloat(parts[1]);
    if (!isNaN(tm)) {
      state.t = Math.min(tm, l.duration);
      $('#seek').value = String(state.t);
      stepIndex = -1;
      dirty = true;
    }
    hint.classList.add('hide');
    return true;
  }

  renderStageTabs();
  renderSubjectTabs();
  renderProgress();
  if (!applyHash()) load(L_ALL[0].id);
  renderPlanBtn();
  updateExamCard();
  lastTs = performance.now();
  requestAnimationFrame(tick);
})();