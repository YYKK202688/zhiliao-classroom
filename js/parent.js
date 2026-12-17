/* 家长看板：只读汇总本机学习数据，给家长/老师看进度 */
(function () {
  'use strict';
  var L = window.LESSONS || [];
  var T = window.TEACH || { semesters: [] };
  var $ = function (s) { return document.querySelector(s); };

  function json(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }
  var progress = json('zhiliao.progress.v1');
  var wrong = json('zhiliao.wrongbook.v1');
  var weekly = json('zhiliao.weekly.v1');
  var game = json('zhiliao.game.v1');
  var daily = json('zhiliao.daily.v1');
  var study = json('zhiliao.study.v1');
  var plan = json('zhiliao.plan');

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function dur(sec) {
    sec = Math.round(sec || 0);
    if (sec < 60) return sec + ' 秒';
    var m = Math.round(sec / 60);
    if (m < 60) return m + ' 分钟';
    return Math.floor(m / 60) + ' 小时 ' + (m % 60) + ' 分';
  }
  function esc(s) { return String(s).replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function level(xp) {
    var lv = 1, need = 100, acc = 0;
    while ((xp || 0) >= acc + need) { acc += need; lv++; need = 100 + (lv - 1) * 45; }
    return lv;
  }

  var done = {};
  L.forEach(function (l) { if (progress[l.id]) done[l.id] = true; });
  var doneN = Object.keys(done).length;
  var stars = 0;
  var sm = game.stars || {};
  Object.keys(sm).forEach(function (k) { stars += sm[k] || 0; });
  var wrongN = Object.keys(wrong).length;

  /* ---- 概览卡 ---- */
  var hero = [
    { v: doneN + '<small> / ' + L.length + '</small>', l: '已掌握知识点' },
    { v: 'Lv.' + level(game.xp), l: '闯关等级 · ' + (game.xp || 0) + ' 经验' },
    { v: stars, l: '累计星星' },
    { v: '🔥 ' + (game.streak || 0), l: '连续学习天数' },
    { v: dur(study.total), l: '累计学习时长' },
    { v: wrongN, l: '错题待巩固' }
  ];
  $('#pvHero').innerHTML = hero.map(function (h) {
    return '<div class="h"><div class="v">' + h.v + '</div><div class="l">' + h.l + '</div></div>';
  }).join('');

  /* ---- 本周学习计划 ---- */
  function schoolWeek() {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, start;
    if (m >= 9) start = new Date(y, 8, 1);
    else if (m === 1) start = new Date(y - 1, 8, 1);
    else start = new Date(y, 1, 17);
    return Math.max(1, Math.floor((now - start) / (7 * 86400000)) + 1);
  }
  var stage = plan.stage || '小学';
  var grade = plan.grade, sem = plan.sem;
  if (!grade || !sem) {
    var gs = [], ss = [];
    T.semesters.forEach(function (x) {
      if (x.stage !== stage) return;
      if (gs.indexOf(x.grade) < 0) gs.push(x.grade);
      if (ss.indexOf(x.sem) < 0) ss.push(x.sem);
    });
    grade = grade && gs.indexOf(grade) >= 0 ? grade : gs[0];
    var m2 = new Date().getMonth() + 1;
    sem = sem && ss.indexOf(sem) >= 0 ? sem : ((m2 >= 9 || m2 === 1) ? '上' : '下');
  }
  var semObj = T.semesters.filter(function (x) {
    return x.stage === stage && x.grade === grade && x.sem === sem;
  })[0];
  var wk = schoolWeek();
  if (semObj) {
    var nowUnits = [];
    semObj.subjects.forEach(function (sub) {
      var acc = 0;
      sub.units.forEach(function (u) {
        var w = +u.w || 0;
        if (wk > acc && wk <= acc + w) nowUnits.push({ s: sub.s, n: u.name, pts: u.pts, lv: u.lv, les: u.les });
        acc += w;
      });
    });
    if (nowUnits.length) {
      $('#pvPlan').innerHTML = '<div class="plan-line"><span class="plan-tag">' +
        esc(stage + grade + sem + ' · 第 ' + wk + ' 周') + '</span>本周重点：<b>' +
        nowUnits.map(function (u) { return esc(u.s + '·' + u.n); }).join('、') + '</b></div>' +
        '<div class="plan-line" style="margin-top:6px">' + nowUnits.slice(0, 3).map(function (u) {
          return '<div>· <b>' + esc(u.s) + '</b>：' + esc(String(u.pts || '').slice(0, 70)) +
            '　<span style="color:#9A8F82">' + esc(String(u.lv || '').slice(0, 40)) + '</span></div>';
        }).join('') + '</div>';
    } else {
      $('#pvPlan').innerHTML = '<div class="empty">本周为复习/假期，或学期周次已结束。</div>';
    }
  } else {
    $('#pvPlan').innerHTML = '<div class="empty">还没有选择年级学期，孩子在主应用「学期计划」里选一次即可显示。</div>';
  }

  /* ---- 学科掌握度 ---- */
  var subj = {};
  var COLORS = { 数学: '#E8734A', 语文: '#5B7FC7', 英语: '#C2608A', 物理: '#4A7FE0', 化学: '#8A6FD1', 生物: '#3FA37C', 科学: '#2F8F9A' };
  L.forEach(function (l) {
    if (!subj[l.subject]) subj[l.subject] = { t: 0, d: 0 };
    subj[l.subject].t++;
    if (done[l.id]) subj[l.subject].d++;
  });
  $('#pvSubjects').innerHTML = Object.keys(subj).map(function (k) {
    var s = subj[k], pct = s.t ? Math.round(s.d / s.t * 100) : 0;
    return '<div class="bar-row"><span class="nm">' + k + '</span>' +
      '<span class="bar-track"><i class="bar-fill" style="width:' + pct + '%;background:' + (COLORS[k] || '#E8734A') + '"></i></span>' +
      '<span class="num">' + s.d + '/' + s.t + '</span></div>';
  }).join('');

  /* ---- 近 7 天时长 ---- */
  var days = [], names = ['日', '一', '二', '三', '四', '五', '六'], t0 = new Date();
  for (var i = 6; i >= 0; i--) {
    var dt = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() - i);
    var key = todayKey(dt);
    days.push({ w: names[dt.getDay()], sec: (study.days && study.days[key]) || 0, today: i === 0 });
  }
  var max = Math.max.apply(null, days.map(function (d) { return d.sec; }).concat([1]));
  var weekSec = days.reduce(function (a, b) { return a + b.sec; }, 0);
  $('#pvStudy').innerHTML = weekSec > 0
    ? '<div class="days">' + days.map(function (d) {
        var h = Math.max(2, Math.round(d.sec / max * 100));
        return '<div class="day-col' + (d.today ? ' today' : '') + '">' +
          '<div class="day-bar-wrap"><i class="day-bar" style="height:' + h + '%"></i></div>' +
          '<div class="day-num">' + (d.sec > 0 ? Math.round(d.sec / 60) + 'm' : '') + '</div>' +
          '<div class="day-lbl">' + d.w + '</div></div>';
      }).join('') + '</div><div class="empty" style="margin-top:8px">本周合计 ' + dur(weekSec) + '，平均每天 ' + dur(weekSec / 7) + '</div>'
    : '<div class="empty">还没有学习时长记录。孩子播放一节课的动画后会自动累计。</div>';

  /* ---- 小卷趋势 ---- */
  var wkeys = Object.keys(weekly).sort(function (a, b) {
    return String((weekly[b] || {}).date || '').localeCompare(String((weekly[a] || {}).date || ''));
  }).slice(0, 8);
  if (!wkeys.length) {
    $('#pvTrend').innerHTML = '<div class="empty">还没有小卷成绩。在「学期计划」里做一张「本周小卷」即可看到趋势。</div>';
  } else {
    $('#pvTrend').innerHTML = wkeys.map(function (k) {
      var w = weekly[k], p = k.split('|');
      var pct = w.total ? Math.round(w.ok / w.total * 100) : 0;
      var cls = pct >= 80 ? 'good' : (pct >= 60 ? 'mid' : 'low');
      var col = pct >= 80 ? '#2F8F7A' : (pct >= 60 ? '#F0A93C' : '#DC5B4A');
      return '<div class="trend-row"><span class="tag">' + esc((p[1] || '') + (p[2] || '') + ' 第' + (p[3] || '?') + '周') + '</span>' +
        '<span class="trk"><i style="width:' + pct + '%;background:' + col + '"></i></span>' +
        '<span class="sc ' + cls + '">' + w.ok + '/' + w.total + '</span></div>';
    }).join('');
  }

  /* ---- 错题分布 ---- */
  var bySub = {}, totalW = 0;
  Object.keys(wrong).forEach(function (id) {
    for (var k = 0; k < L.length; k++) {
      if (L[k].id === id) { bySub[L[k].subject] = (bySub[L[k].subject] || 0) + 1; totalW++; break; }
    }
  });
  $('#pvWrong').innerHTML = totalW
    ? '<div>' + Object.keys(bySub).sort(function (a, b) { return bySub[b] - bySub[a]; }).map(function (k) {
        return '<span class="pill">' + esc(k) + ' ' + bySub[k] + ' 题</span>';
      }).join('') + '</div><div class="empty" style="margin-top:6px">合计 ' + totalW + ' 题待巩固，建议在闯关首页按学科专项复习。</div>'
    : '<div class="empty">错题本是空的，说明掌握得不错 👍</div>';

  /* ---- 给家长的话（基于真实数据，不编造） ---- */
  var advice = [];
  var pctAll = L.length ? Math.round(doneN / L.length * 100) : 0;
  advice.push('目前共掌握 <b>' + doneN + ' / ' + L.length + '</b> 个知识点（' + pctAll + '%），' +
    (pctAll >= 60 ? '进度不错，可以鼓励孩子继续按学期计划推进。' : '还有较大提升空间，建议每周固定 3–4 次、每次 15–20 分钟。'));
  advice.push('本周学习 <b>' + dur(weekSec) + '</b>' +
    (weekSec >= 1800 ? '，学习节奏比较稳定，值得表扬。' : '，如果希望更扎实，可以每天多安排 10 分钟动画微课。'));
  if (wrongN > 0) {
    var topSub = Object.keys(bySub).sort(function (a, b) { return bySub[b] - bySub[a]; })[0];
    advice.push('错题本有 <b>' + wrongN + ' 题</b>待巩固' + (topSub ? '，其中「' + esc(topSub) + '」最多' : '') +
      '。建议用闯关首页的学科按钮做一轮专项复习，答对就会自动移出。');
  } else {
    advice.push('错题本已清空，说明最近巩固得很好，可以适当增加新内容的学习量。');
  }
  advice.push('连续学习 <b>' + (game.streak || 0) + ' 天</b>' +
    ((game.streak || 0) >= 3 ? '，习惯正在形成，保持住很关键。' : '，连续性还不够，建议固定一个时间段（如晚饭后）来学。'));
  $('#pvAdvice').innerHTML = advice.map(function (a) { return '<p>' + a + '</p>'; }).join('');
})();
