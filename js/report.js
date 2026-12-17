/* 学习报告：汇总本地学习数据（掌握度 / 星星 / 时长 / 错题 / 小卷趋势 / 徽章） */
(function () {
  'use strict';

  var L = window.LESSONS || [];
  var $ = function (s) { return document.querySelector(s); };

  function lsJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }

  var progress = lsJson('zhiliao.progress.v1');
  var wrong = lsJson('zhiliao.wrongbook.v1');
  var weekly = lsJson('zhiliao.weekly.v1');
  var game = lsJson('zhiliao.game.v1');
  var daily = lsJson('zhiliao.daily.v1');
  var study = lsJson('zhiliao.study.v1');

  /* ---- 日期 ---- */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function keyOf(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  var today = new Date();
  $('#rpDate').textContent = keyOf(today);

  /* ---- 掌握情况 ---- */
  var done = {};
  L.forEach(function (l) { if (progress[l.id]) done[l.id] = true; });
  var doneCount = Object.keys(done).length;

  var subj = {};
  L.forEach(function (l) {
    if (!subj[l.subject]) subj[l.subject] = { total: 0, done: 0, color: l.color };
    subj[l.subject].total++;
    if (done[l.id]) subj[l.subject].done++;
  });

  var stageMap = {};
  L.forEach(function (l) {
    if (!stageMap[l.stage]) stageMap[l.stage] = { total: 0, done: 0 };
    stageMap[l.stage].total++;
    if (done[l.id]) stageMap[l.stage].done++;
  });

  /* ---- 时长 ---- */
  function fmtDur(sec) {
    sec = Math.round(sec || 0);
    if (sec < 60) return sec + ' 秒';
    var m = Math.round(sec / 60);
    if (m < 60) return m + ' 分钟';
    return Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分钟';
  }

  var dayList = [];
  var dayNames = ['日', '一', '二', '三', '四', '五', '六'];
  for (var di = 6; di >= 0; di--) {
    var dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - di);
    var k = keyOf(dt);
    dayList.push({ key: k, w: dayNames[dt.getDay()], sec: (study.days && study.days[k]) || 0, isToday: di === 0 });
  }
  var weekStudy = dayList.reduce(function (a, b) { return a + b.sec; }, 0);
  var maxDay = Math.max.apply(null, dayList.map(function (d) { return d.sec; }).concat([1]));

  /* ---- 等级 / 星星（与闯关同源算法） ---- */
  function levelInfo(xp) {
    var lv = 1, need = 100, acc = 0;
    while ((xp || 0) >= acc + need) { acc += need; lv++; need = 100 + (lv - 1) * 45; }
    return { lv: lv, cur: (xp || 0) - acc, need: need };
  }
  var li = levelInfo(game.xp);
  var starMap = game.stars || {};
  var stars = 0;
  Object.keys(starMap).forEach(function (k) { stars += (starMap[k] || 0); });

  /* ---- 概览卡片 ---- */
  var cards = [
    { v: doneCount + '<span style="font-size:14px;color:#9A8F82"> / ' + L.length + '</span>', l: '已掌握知识点', s: '完成小测即计入' },
    { v: 'Lv.' + li.lv, l: '闯关等级', s: (game.xp || 0) + ' 经验' },
    { v: stars, l: '累计星星', s: '最高连击 ' + (game.bestCombo || 0) + (game.badges ? ' · 徽章 ' + game.badges.length + '/8' : '') },
    { v: '🔥 ' + (game.streak || 0), l: '连续学习天数', s: (daily.done ? '今日挑战已完成' : '今日挑战未完成') },
    { v: fmtDur(weekStudy), l: '本周学习时长', s: '累计 ' + fmtDur(study.total || 0) }
  ];
  $('#rpCards').innerHTML = cards.map(function (c) {
    return '<div class="card"><div class="v">' + c.v + '</div><div class="l">' + c.l + '</div><div class="s">' + c.s + '</div></div>';
  }).join('');

  /* ---- 学科条形 ---- */
  var order = ['数学', '语文', '英语', '物理', '化学', '生物', '科学'];
  var barsHtml = order.filter(function (k) { return subj[k]; }).map(function (k) {
    var s = subj[k];
    var pct = s.total ? Math.round(s.done / s.total * 100) : 0;
    return '<div class="bar-row"><span class="nm">' + k + '</span>' +
      '<span class="bar-track"><i class="bar-fill" style="width:' + pct + '%;background:' + s.color + '"></i></span>' +
      '<span class="num">' + s.done + '/' + s.total + '</span></div>';
  }).join('');
  $('#rpSubjects').innerHTML = barsHtml || '<div class="empty">还没有学习记录，去看一节课吧。</div>';

  /* ---- 学段进度 ---- */
  var stageHtml = ['小学', '初中', '高中'].filter(function (k) { return stageMap[k]; }).map(function (k) {
    var s = stageMap[k];
    var pct = s.total ? Math.round(s.done / s.total * 100) : 0;
    return '<div class="stage-chip"><div class="st">' + k + '</div>' +
      '<div class="big">' + pct + '%</div>' +
      '<div class="sub">' + s.done + ' / ' + s.total + ' 节已掌握</div></div>';
  }).join('');
  $('#rpStages').innerHTML = stageHtml || '<div class="empty">暂无数据</div>';

  /* ---- 最近 7 天 ---- */
  var hasStudy = weekStudy > 0;
  var dayBars = dayList.map(function (d) {
    var h = maxDay ? Math.round(d.sec / maxDay * 100) : 0;
    var label = d.sec > 0 ? Math.round(d.sec / 60) + 'm' : '';
    return '<div class="day-col' + (d.isToday ? ' today' : '') + '">' +
      '<div class="day-bar-wrap"><i class="day-bar" style="height:' + Math.max(h, d.sec > 0 ? 6 : 2) + '%"></i></div>' +
      '<div class="day-num">' + label + '</div>' +
      '<div class="day-lbl">' + d.w + '</div></div>';
  }).join('');
  $('#rpStudy').innerHTML = hasStudy
    ? '<div class="days">' + dayBars + '</div><div class="empty" style="margin-top:8px">最近 7 天合计 ' + fmtDur(weekStudy) + '，平均每天 ' + fmtDur(weekStudy / 7) + '</div>'
    : '<div class="empty">还没有学习时长记录。播放任意一节课的动画，时长会自动累计。</div>';

  /* ---- 小卷正确率趋势 ---- */
  var wkKeys = Object.keys(weekly);
  (function () {
    var box = $('#rpTrend');
    if (!wkKeys.length) {
      box.innerHTML = '<div class="empty">做完第一张小卷后，这里会显示正确率的变化。</div>';
      return;
    }
    var rows = wkKeys.map(function (k) {
      var w = weekly[k], p = k.split('|');
      var pct = w && w.total ? Math.round(w.ok / w.total * 100) : 0;
      return { pct: pct, date: (w && w.date) || '', p: p };
    }).sort(function (a, b) {
      if (a.date === b.date) return 0;
      return a.date > b.date ? 1 : -1;
    }).slice(-8);

    var avg = Math.round(rows.reduce(function (a, r) { return a + r.pct; }, 0) / rows.length);
    box.innerHTML = rows.map(function (r) {
      var cls = r.pct >= 80 ? 'good' : (r.pct >= 60 ? 'mid' : 'low');
      return '<div class="tr-row">' +
        '<span class="tr-tag">第 ' + r.p[3] + ' 周</span>' +
        '<span class="tr-track"><i class="tr-fill ' + cls + '" style="width:' + Math.max(r.pct, 3) + '%"></i></span>' +
        '<span class="tr-num">' + r.pct + '%</span></div>';
    }).join('') +
      '<div class="empty" style="margin-top:8px">最近 ' + rows.length + ' 次小卷平均正确率 ' + avg + '%（≥80% 绿 · ≥60% 金 · 其余红）</div>';
  })();

  /* ---- 错题本 ---- */
  var bySubj = {}, list = [];
  Object.keys(wrong).forEach(function (id) {
    var l = L.filter(function (x) { return x.id === id; })[0];
    if (!l) return;
    bySubj[l.subject] = (bySubj[l.subject] || 0) + 1;
    list.push({ l: l, n: (wrong[id] && wrong[id].n) || 1, t: (wrong[id] && wrong[id].t) || 0 });
  });
  list.sort(function (a, b) { return b.t - a.t; });
  var pills = Object.keys(bySubj).map(function (k) {
    return '<span class="w-pill">' + k + ' ' + bySubj[k] + '</span>';
  }).join('');
  var items = list.slice(0, 8).map(function (it) {
    return '<div class="w-item"><a href="index.html#' + it.l.id + '">' + it.l.no + ' ' + it.l.title + '</a>' +
      '<span class="cnt">错 ' + it.n + ' 次</span></div>';
  }).join('');
  $('#rpWrong').innerHTML = list.length
    ? '<div class="wrong-line">' + pills + '</div>' + items +
      (list.length > 8 ? '<div class="empty">还有 ' + (list.length - 8) + ' 道题在错题本里，去闯关 → 错题本 巩固吧。</div>' : '')
    : '<div class="empty">错题本是空的，很棒！继续保持 👍</div>';

  /* ---- 小卷历史 ---- */
  if (!wkKeys.length) {
    $('#rpWeekly').innerHTML = '<div class="empty">还没有做过本周小卷。在「学期计划」里点「本周小卷 · 10 题」开始第一张吧。</div>';
  } else {
    $('#rpWeekly').innerHTML = wkKeys.map(function (k) {
      var w = weekly[k], p = k.split('|');
      return { k: k, w: w, p: p };
    }).sort(function (a, b) {
      return (a.w.date || '') > (b.w.date || '') ? -1 : 1;
    }).slice(0, 10).map(function (r) {
      var pct = r.w && r.w.total ? Math.round(r.w.ok / r.w.total * 100) : 0;
      var cls = pct >= 80 ? 'good' : (pct >= 60 ? 'mid' : '');
      return '<div class="wk-row"><span class="tag">第 ' + r.p[3] + ' 周</span>' +
        '<span class="name">' + r.p[0] + ' ' + r.p[1] + r.p[2] + '</span>' +
        '<span class="score ' + cls + '">' + r.w.ok + '/' + r.w.total + '</span>' +
        '<span style="color:#9A8F82;font-size:11px">' + (r.w.date || '') + '</span></div>';
    }).join('');
  }

  /* ---- 徽章（与闯关同源） ---- */
  var BADGES = [
    { id: 'first', ico: '🐣', name: '初出茅庐' },
    { id: 'perfect', ico: '🎯', name: '三星达成' },
    { id: 'combo5', ico: '🔥', name: '连击大师' },
    { id: 'island', ico: '🏝️', name: '岛屿征服' },
    { id: 'streak3', ico: '📅', name: '坚持三天' },
    { id: 'lv5', ico: '⭐', name: '五级学徒' },
    { id: 'star30', ico: '🌟', name: '摘星三十' },
    { id: 'star100', ico: '👑', name: '百星学者' }
  ];
  var got = {};
  (game.badges || []).forEach(function (id) { got[id] = true; });
  $('#rpBadges').innerHTML = BADGES.map(function (b) {
    return '<span class="badge' + (got[b.id] ? ' on' : '') + '">' + b.ico + ' ' + b.name + '</span>';
  }).join('');
})();