/* 练习卷打印：三模式
   - mode=wrong（默认）：错题强化练习卷
   - mode=week&key=学段|年级|学期|周：本周练习卷
   - mode=book&key=学段|年级|学期：整册练习册（按单元分章，每章最多 5 题）
   - seed：选项顺序种子（同种子可复现；「换组顺序」换新种子） */
(function () {
  'use strict';

  var L = window.LESSONS || [];
  var T = window.TEACH || { semesters: [] };
  var $ = function (s) { return document.querySelector(s); };
  var QS = new URLSearchParams(location.search);
  var MODE = QS.get('mode') || 'wrong';
  var SEED0 = QS.get('seed') || todayStr();

  function lsJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function lessonByKey(k) {
    return L.filter(function (x) { return x.no === k || x.id === k; })[0];
  }
  function nums(s) {
    var m = String(s || '').match(/\d+/g) || [];
    return m.map(function (n) { return n.length < 2 ? ('0' + (+n)) : n; });
  }

  /* 可复现乱序 */
  function seededShuffle(arr, seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    function rnd() {
      h |= 0; h = (h + 0x6D2B79F5) | 0;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var a = arr.slice();
    for (var j = a.length - 1; j > 0; j--) {
      var k = Math.floor(rnd() * (j + 1));
      var tmp = a[j]; a[j] = a[k]; a[k] = tmp;
    }
    return a;
  }

  function findSem(stage, grade, sem) {
    return T.semesters.filter(function (s) {
      return s.stage === stage && s.grade === grade && s.sem === sem;
    })[0];
  }

  /* ---------- 组卷：返回 { title, sub, chapters:[{name, week, pts, ids}] } ---------- */
  function collect() {
    if (MODE === 'wrong') {
      var wrong = lsJson('zhiliao.wrongbook.v1');
      var ids = Object.keys(wrong).sort(function (a, b) {
        return ((wrong[b] && wrong[b].t) || 0) - ((wrong[a] && wrong[a].t) || 0);
      });
      return { title: '错题强化练习卷', sub: '来源：错题本（按最近答错优先）', chapters: [{ ids: ids }] };
    }

    var p = (QS.get('key') || '').split('|');
    var sem = findSem(p[0], p[1], p[2]);
    if (!sem) return { title: '练习卷', sub: '', chapters: [] };

    if (MODE === 'week') {
      var week = parseInt(p[3], 10) || 1;
      var picked = [], subjNames = [];
      function take(wk, only) {
        var acc = 0;
        sem.subjects.forEach(function (sub) {
          sub.units.forEach(function (u) {
            var uw = Math.max(1, Math.round(u.w || 1));
            if (wk >= acc + 1 && wk <= acc + uw) {
              if (only) subjNames.push(sub.s + '·' + (u.n || ''));
              picked = picked.concat(nums(u.les).filter(function (x) { return picked.indexOf(x) < 0; }));
            }
            acc += uw;
          });
        });
      }
      take(week, true);
      for (var d = 1; d <= 4 && picked.length < 10; d++) { take(week - d); take(week + d); }
      return {
        title: sem.stage + sem.grade + sem.sem + ' · 第 ' + week + ' 周练习卷',
        sub: '本周单元：' + (subjNames.join(' ｜ ') || '—'),
        chapters: [{ ids: picked.slice(0, 10), stage: sem.stage }]
      };
    }

    /* book：按单元分章 */
    var chapters = [], total = 0;
    sem.subjects.forEach(function (sub) {
      var acc = 0;
      sub.units.forEach(function (u) {
        var uw = Math.max(1, Math.round(u.w || 1));
        var fromW = Math.floor(acc) + 1;
        acc += uw;
        var ids2 = nums(u.les).filter(function (x) { return lessonByKey(x) && lessonByKey(x).quiz; });
        if (!ids2.length) return;
        chapters.push({
          name: sub.s + ' · ' + (u.n || ''),
          week: '约 ' + (u.w || 1) + ' 周 · 第 ' + fromW + ' 周起',
          pts: u.pts || '',
          ids: ids2.slice(0, 5)
        });
        total += Math.min(5, ids2.length);
      });
    });
    /* 本册综合：各科未被单元引用的课程补进来（每科最多 3 题），让练习册更有厚度 */
    var used = {};
    chapters.forEach(function (ch) { ch.ids.forEach(function (id) { used[id] = 1; }); });
    var subs = [];
    sem.subjects.forEach(function (sub) { subs.push(sub.s); });
    subs.forEach(function (subNm) {
      var extra = L.filter(function (x) {
        return x.stage === sem.stage && x.subject === subNm && x.quiz && !used[x.no];
      }).slice(0, 3);
      if (extra.length) {
        chapters.push({
          name: '本册综合 · ' + subNm,
          week: '补充练习',
          pts: '本册其它知识点串联',
          ids: extra.map(function (x) { return x.no; })
        });
        total += extra.length;
      }
    });

    return {
      title: sem.stage + sem.grade + sem.sem + ' · 整册练习册',
      sub: '共 ' + chapters.length + ' 章 · ' + total + ' 题 · 单元顺序 + 综合补充',
      chapters: chapters
    };
  }

  /* ---------- 渲染 ---------- */
  var seed = SEED0;

  function build() {
    var data = collect();
    var tip = $('#emptyTip');

    /* 展开成扁平题目列表（章内顺序），同时记录每题的章节归属 */
    var flat = [];   /* { l, chIdx } */
    var chMeta = []; /* 每题所属章的中文名 */
    data.chapters.forEach(function (ch, ci) {
      var st = ch.stage || (data.chapters[0] && data.chapters[0].stage);
      var qs0 = ch.ids.map(lessonByKey).filter(function (l) { return l && l.quiz; });
      /* 周卷不足 10 题时从同学段补足 */
      if (MODE === 'week' && st && qs0.length < 10) {
        var pool = seededShuffle(L.filter(function (x) { return x.stage === st && x.quiz; }), seed + '#fill');
        pool.forEach(function (l) {
          if (qs0.length < 10 && qs0.indexOf(l) < 0) qs0.push(l);
        });
      }
      qs0.forEach(function (l) { flat.push({ l: l, ci: ci }); chMeta.push(ch); });
    });

    if (!flat.length) {
      $('#paper').hidden = true;
      tip.hidden = false;
      tip.innerHTML = (MODE === 'wrong'
        ? '错题本现在是空的，太棒啦！🎉<br>答错的题会自动收进错题本，到时就能一键打印强化练习卷。'
        : (MODE === 'book'
          ? '这个学期还没有可出题的单元。请确认链接参数（mode=book&key=学段|年级|学期）与学生所用教材版本。'
          : '没有组出本周题目，请检查链接参数（mode=week&key=学段|年级|学期|周）。'));
      return;
    }

    /* 全卷乱序（保持章内题聚集感：章内小乱序，章序不变） */
    var ordered = [];
    var byCh = {};
    flat.forEach(function (it) { (byCh[it.ci] = byCh[it.ci] || []).push(it); });
    Object.keys(byCh).sort(function (a, b) { return +a - +b; }).forEach(function (ci) {
      seededShuffle(byCh[ci], seed + '#c' + ci).forEach(function (it) { ordered.push(it); });
    });

    var total = ordered.length;
    var letters = ['A', 'B', 'C', 'D'];

    /* 卷头 */
    var lastScore = '';
    if (MODE === 'week') {
      try {
        var wall = JSON.parse(localStorage.getItem('zhiliao.weekly.v1') || '{}') || {};
        var wr = wall[QS.get('key') || ''];
        if (wr && wr.total) lastScore = '上次成绩：' + wr.ok + '/' + wr.total + '（' + (wr.date || '') + '）';
      } catch (e) {}
    }
    var html = '<div class="paper-head">' +
      '<h1>知了课堂 · ' + data.title + '</h1>' +
      '<div class="meta"><span>日期：<b>' + todayStr() + '</b></span>' +
      '<span>' + data.sub + '</span>' +
      '<span>姓名：__________　得分：______</span></div>' +
      (lastScore ? '<div class="last-score">' + lastScore + '</div>' : '') +
      '</div>' +
      '<div class="paper-note">共 ' + total + ' 题 · 选项顺序随机（种子 ' + seed + '）' +
      (MODE === 'book' ? ' · 按单元分章，答案见末页' : '') + '</div>';

    /* 题目：章标题 + 连续编号 */
    var qNo = 0, curCh = -1;
    ordered.forEach(function (it) {
      if (it.ci !== curCh) {
        curCh = it.ci;
        var ch = data.chapters[it.ci] || {};
        var chTitle = (ch && ch.name) ? ch.name : '';
        if (MODE === 'book' && chTitle) {
          html += '<div class="chapter"><span class="ch-no">第 ' + (it.ci + 1) + ' 章</span>' + chTitle +
            (ch.week ? '　<small>' + ch.week + '</small>' : '') + '</div>';
          if (ch.pts) html += '<div class="ch-pts">' + ch.pts + '</div>';
        }
      }
      qNo++;
      var l = it.l;
      var shuf = seededShuffle(l.quiz.opts, seed + '#' + l.id);
      html += '<div class="q-item"><span class="src">' + l.no + ' · ' + l.title + '</span>' +
        '<div class="q">' + qNo + '. ' + String(l.quiz.q).replace(/<[^>]*>/g, '') + '</div>';
      shuf.forEach(function (o, i) {
        html += '<div class="opt"><b>' + letters[i] + '.</b>' + String(o).replace(/<[^>]*>/g, '') + '</div>';
      });
      html += '</div>';
    });
    $('#sheetQuiz').innerHTML = html;

    /* 答案页 */
    var ah = '<h2>参 考 答 案</h2>';
    qNo = 0;
    ordered.forEach(function (it) {
      qNo++;
      var l = it.l;
      var shuf = seededShuffle(l.quiz.opts, seed + '#' + l.id);
      var key = 'ABCD'[shuf.indexOf(l.quiz.opts[l.quiz.answer])];
      ah += '<div class="ans-item"><span class="no">' + qNo + '.</span>' +
        '<span class="key">' + key + '</span>' +
        '<span class="why">' + String(l.quiz.why).replace(/<[^>]*>/g, '') + '</span></div>';
    });
    ah += '<div class="ans-foot">答案页打印前可在工具条选择隐藏</div>';
    $('#sheetAns').innerHTML = ah;

    $('#tbTitle').textContent = data.title;
    document.title = data.title + ' · 知了课堂';
  }

  /* ---- 工具条 ---- */
  $('#tbPrint').addEventListener('click', function () {
    /* APK 内优先调用原生打印（WebView 的 window.print 在部分 ROM 上无响应） */
    try {
      if (window.ZhPrint && typeof window.ZhPrint.print === 'function') {
        window.ZhPrint.print();
        return;
      }
    } catch (e) {}
    window.print();
  });
  $('#tbShuffle').addEventListener('click', function () {
    seed = String(Date.now());
    build();
  });
  $('#tbAnswer').addEventListener('click', function () {
    var el = $('#sheetAns');
    var hidden = el.classList.toggle('hide');
    this.textContent = hidden ? '👁 答案页：隐藏' : '👁 答案页：显示';
  });

  if (MODE === 'week' || MODE === 'book') $('#tbBack').href = 'index.html';

  build();
})();