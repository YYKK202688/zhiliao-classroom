/* 小学篇追加（一）：数一数与比大小 / 加减法竖式 / 除法与余数 / 混合运算 / 分数比较与约分 / 百分数 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function apple(ctx, x, y, r, a, color) {
    if (a <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = color || '#E4573D';
    ctx.beginPath();
    ctx.arc(x - r * 0.3, y, r * 0.76, 0, TAU);
    ctx.arc(x + r * 0.3, y, r * 0.76, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.38)';
    ctx.beginPath();
    ctx.arc(x - r * 0.42, y - r * 0.34, r * 0.22, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#8B5A2B';
    ctx.lineWidth = Math.max(1.2, r * 0.11);
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.6);
    ctx.quadraticCurveTo(x + r * 0.14, y - r * 0.92, x - r * 0.08, y - r * 1.02);
    ctx.stroke();
    ctx.fillStyle = '#5FA85B';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.3, y - r * 0.9, r * 0.3, r * 0.15, -0.5, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function stick(ctx, x, y, len, a) {
    if (a <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = '#D9A05B';
    rr(ctx, x, y, 7, len, 3.5);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,95,45,.5)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  function bundle(ctx, x, y, a) {
    if (a <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(232,196,140,.55)';
    rr(ctx, x, y, 34, 66, 8);
    ctx.fill();
    ctx.strokeStyle = '#B8813F';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (var i = 0; i < 5; i++) {
      ctx.strokeStyle = 'rgba(184,129,63,.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 5 + i * 6, y + 5);
      ctx.lineTo(x + 5 + i * 6, y + 61);
      ctx.stroke();
    }
    ctx.strokeStyle = '#C0392B';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 2, y + 30);
    ctx.lineTo(x + 36, y + 34);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- 1. 数一数与比大小 ---------- */
  window.DRAW.countNum = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FFE8D2');
    txt(ctx, '数一数，再比一比大小', 44, 58, { size: 23, weight: 700, color: '#8A4E2B' });
    txt(ctx, '一个一个地数，数到几就是几', 44, 84, { size: 13, color: '#A58565' });

    var n1 = clamp(Math.round(p.n1 == null ? 8 : p.n1), 3, 9);
    var n2 = clamp(Math.round(p.n2 == null ? 5 : p.n2), 2, 7);
    var y = 236, r = 20, i;

    txt(ctx, '第一组：' + n1 + ' 个', 62, 132, { size: 14, weight: 700, color: '#B0562E', alpha: seg(t, 0, 0.6) });
    txt(ctx, '第二组：' + n2 + ' 个', 566, 132, { size: 14, weight: 700, color: '#B07A22', alpha: seg(t, 8.6, 9.2) });

    for (i = 0; i < n1; i++) {
      var a1 = ease(seg(t, 1 + i * 0.8, 1.7 + i * 0.8));
      apple(ctx, 80 + i * 50, y, r, a1, '#E4573D');
      txt(ctx, String(i + 1), 80 + i * 50, y + 40, {
        size: 14, weight: 700, color: '#B0562E', align: 'center',
        alpha: seg(t, 1.7 + i * 0.8, 2.1 + i * 0.8)
      });
    }
    for (i = 0; i < n2; i++) {
      var a2 = ease(seg(t, 9.4 + i * 0.8, 10.1 + i * 0.8));
      apple(ctx, 580 + i * 50, y, r, a2, '#F2A03D');
      txt(ctx, String(i + 1), 580 + i * 50, y + 40, {
        size: 14, weight: 700, color: '#B07A22', align: 'center',
        alpha: seg(t, 10.1 + i * 0.8, 10.5 + i * 0.8)
      });
    }

    var cmpA = seg(t, 17, 18);
    if (cmpA > 0.01) {
      var sym = n1 > n2 ? '＞' : n1 < n2 ? '＜' : '＝';
      var col = n1 > n2 ? '#C24A38' : n1 < n2 ? '#2F7B54' : '#4A7FE0';
      txt(ctx, sym, 512, y + 16, { size: 46, weight: 700, color: col, align: 'center', alpha: cmpA });
    }
    if (t > 19.5) {
      var res = n1 > n2 ? (n1 + ' 比 ' + n2 + ' 多 ' + (n1 - n2) + ' 个')
        : n1 < n2 ? (n1 + ' 比 ' + n2 + ' 少 ' + (n2 - n1) + ' 个')
          : '两组一样多';
      card(ctx, 300, 440, 360, 62, 'rgba(255,255,255,.92)');
      txt(ctx, res, 480, 478, { size: 19, weight: 700, color: '#8A4E2B', align: 'center', alpha: seg(t, 19.5, 20.5) });
    }
    if (t > 22) {
      txt(ctx, '比大小：先数清个数，再比多少', 480, 524, { size: 12.5, color: '#A58565', align: 'center', alpha: seg(t, 22, 23) });
    }
  };

  /* ---------- 2. 加减法的意义与竖式 ---------- */
  window.DRAW.addSubVert = function (ctx, t, p) {
    bg(ctx, '#FBFDFB', '#E7F2EC');
    txt(ctx, '35 + 27：为什么要“满十进一”', 44, 58, { size: 22, weight: 700, color: '#2E6B4E' });
    txt(ctx, '把 35 和 27 合起来，先看单根的小棒', 44, 84, { size: 13, color: '#6C8C78' });

    var m = clamp(Math.round(p.a == null ? 5 : p.a), 2, 9);
    var n = clamp(Math.round(p.b == null ? 7 : p.b), 2, 9);
    var sumOnes = m + n;
    var carry = sumOnes >= 10 ? 1 : 0;
    var N1 = 30 + m, N2 = 20 + n;

    /* 左边：小棒演示 */
    txt(ctx, N1 + ' ＝ 3 捆 ＋ ' + m + ' 根', 56, 138, { size: 13.5, weight: 700, color: '#3F7A5C' });
    bundle(ctx, 62, 152, 1);
    bundle(ctx, 100, 152, 1);
    bundle(ctx, 138, 152, 1);
    var i;
    for (i = 0; i < m; i++) stick(ctx, 196 + i * 15, 152, 62, ease(seg(t, 0.6 + i * 0.12, 1.2 + i * 0.12)));

    var r2y = 268;
    txt(ctx, N2 + ' ＝ 2 捆 ＋ ' + n + ' 根', 56, r2y - 14, { size: 13.5, weight: 700, color: '#3F7A5C', alpha: seg(t, 2.2, 3) });
    bundle(ctx, 62, r2y, seg(t, 2.2, 3));
    bundle(ctx, 100, r2y, seg(t, 2.4, 3.2));
    for (i = 0; i < n; i++) stick(ctx, 196 + i * 15, r2y, 62, ease(seg(t, 2.8 + i * 0.1, 3.4 + i * 0.1)));

    /* 单根相加：满十捆成一捆 */
    var addA = seg(t, 6.4, 8);
    if (addA > 0.01) {
      txt(ctx, m + ' 根 ＋ ' + n + ' 根 ＝ ' + sumOnes + ' 根', 60, 396, {
        size: 15, weight: 700, color: '#C26740', alpha: addA
      });
    }
    if (t > 8.4) {
      txt(ctx, sumOnes >= 10 ? '满 10 根 → 捆成 1 捆，还剩 ' + (sumOnes - 10) + ' 根'
        : '不满 10 根，不用进位', 60, 422, {
        size: 14, weight: 600, color: '#B0562E', alpha: seg(t, 8.4, 9.2)
      });
    }
    if (t > 9.6 && sumOnes >= 10) {
      var bx = 330, by = 246;
      bundle(ctx, bx, by, ease(seg(t, 9.6, 10.6)));
      txt(ctx, '1 捆', bx + 17, by + 86, { size: 11.5, color: '#B8813F', align: 'center', alpha: seg(t, 10.2, 11) });
      for (i = 0; i < sumOnes - 10; i++) {
        stick(ctx, bx + 56 + i * 15, 246, 62, ease(seg(t, 10.4 + i * 0.15, 11 + i * 0.15)));
      }
    }

    /* 右边：竖式 */
    var vx1 = 690, vx2 = 750;
    card(ctx, 590, 130, 320, 300, 'rgba(255,255,255,.94)');
    var f = seg(t, 12, 13);
    txt(ctx, '3', vx1, 196, { size: 38, weight: 700, color: '#2B2622', align: 'center', alpha: f });
    txt(ctx, String(m), vx2, 196, { size: 38, weight: 700, color: '#2B2622', align: 'center', alpha: f });
    var g = seg(t, 13, 14);
    txt(ctx, '＋', 622, 262, { size: 26, weight: 700, color: '#6C8C78', align: 'center', alpha: g });
    txt(ctx, '2', vx1, 262, { size: 38, weight: 700, color: '#2B2622', align: 'center', alpha: g });
    txt(ctx, String(n), vx2, 262, { size: 38, weight: 700, color: '#2B2622', align: 'center', alpha: g });
    if (t > 14) {
      line(ctx, 660, 284, 800, 284, '#9AAFA2', 3, null, null);
    }
    if (carry) {
      txt(ctx, '1', vx1 + 22, 168, { size: 17, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 15, 15.8) });
    }
    txt(ctx, String(sumOnes % 10), vx2, 340, { size: 38, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 16, 16.8) });
    txt(ctx, String(5 + carry), vx1, 340, {
      size: 38, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 17, 17.8)
    });
    txt(ctx, N1 + ' ＋ ' + N2, 480, 452, { size: 15, weight: 700, color: '#2E6B4E', align: 'center', alpha: seg(t, 17.6, 18.4) });
    txt(ctx, '＝ ' + (N1 + N2), 480, 480, { size: 24, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 18.4, 19.2) });

    if (t > 20.4) {
      txt(ctx, '口诀：数位对齐，从个位算起，满十进一', 480, 512, { size: 13.5, weight: 700, color: '#2E6B4E', align: 'center', alpha: seg(t, 20.4, 21.2) });
    }
  };

  /* ---------- 3. 两位数除法与余数 ---------- */
  window.DRAW.divRemainder = function (ctx, t, p) {
    bg(ctx, '#FBF9FF', '#EDE7FA');
    txt(ctx, '23 ÷ 5：分不完的，就是“余数”', 44, 58, { size: 22, weight: 700, color: '#4B3A80' });
    txt(ctx, '每个盘子放同样多，剩下不够再放一份的，叫余数', 44, 84, { size: 12.5, color: '#8478A8' });

    var total = 23, groups = 5, per = Math.floor(total / groups), rest = total % groups;
    var px = [], i, k;

    /* 盘子 */
    for (i = 0; i < groups; i++) {
      var cx = 292 + i * 130;
      px.push(cx);
      ctx.save();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath();
      ctx.ellipse(cx, 330, 52, 15, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,106,178,.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    txt(ctx, '分给 5 个盘子', 292, 372, { size: 12, color: '#8478A8', align: 'center' });
    txt(ctx, '每盘 ' + per + ' 个', 292, 392, { size: 13, weight: 700, color: '#5B47A0', align: 'center', alpha: seg(t, 13.5, 14.3) });

    /* 逐个分发 */
    for (k = 0; k < per * groups; k++) {
      var gi = k % groups, rd = Math.floor(k / groups);
      var st = 3 + k * 0.42;
      var a = ease(seg(t, st, st + 0.5));
      if (a <= 0.01) continue;
      var tx = px[gi] - 15 + (rd % 2) * 30;
      var ty = 304 - Math.floor(rd / 2) * 26;
      var fx = lerp(140, tx, a), fy = lerp(330, ty, a);
      circle(ctx, fx, fy, 12, '#E4573D');
      circle(ctx, fx - 4, fy - 4, 4, 'rgba(255,255,255,.5)');
    }

    /* 剩下的 3 个 */
    var ra = seg(t, 13.4, 14.2);
    if (ra > 0.01) {
      for (i = 0; i < rest; i++) {
        circle(ctx, 116 + i * 26, 300, 12, 'rgba(228,87,61,' + (0.9 * ra) + ')');
      }
      txt(ctx, '剩 ' + rest + ' 个', 150, 340, { size: 12.5, weight: 700, color: '#C24A38', align: 'center', alpha: ra });
      txt(ctx, '不够再放一盘', 150, 360, { size: 11, color: '#A08080', align: 'center', alpha: ra });
    }

    /* 算式 */
    if (t > 15.5) {
      card(ctx, 120, 414, 720, 74, 'rgba(255,255,255,.94)');
      var s1 = seg(t, 15.5, 16.3), s2 = seg(t, 16.4, 17.2), s3 = seg(t, 17.3, 18.1);
      txt(ctx, total + ' ÷ ' + groups + ' ＝ ' + per, 150, 463, { size: 26, weight: 700, color: '#4B3A80', alpha: s1 });
      txt(ctx, '…… ' + rest, 400, 463, { size: 26, weight: 700, color: '#C24A38', alpha: s2 });
      txt(ctx, '（商 ' + per + '，余 ' + rest + '）', 560, 463, { size: 15, weight: 600, color: '#8478A8', alpha: s3 });
    }
    if (t > 20.5) {
      txt(ctx, '余数一定要比除数小：' + rest + ' ＜ ' + groups, 480, 516, { size: 13.5, weight: 700, color: '#5B47A0', align: 'center', alpha: seg(t, 20.5, 21.5) });
    }
  };

  /* ---------- 4. 混合运算与括号 ---------- */
  window.DRAW.mixedOps = function (ctx, t, p) {
    bg(ctx, '#FFFDF7', '#FFF0DC');
    txt(ctx, '先乘除、后加减；有括号，先算括号', 44, 58, { size: 21, weight: 700, color: '#8A5A22' });
    txt(ctx, '同样的数字，顺序不同，结果就不同', 44, 84, { size: 13, color: '#A8895F' });

    var rowA = 190, rowB = 340;

    function expr(x, y, parts, size) {
      ctx.save();
      ctx.font = '700 ' + size + 'px ' + FAM;
      var cx = x;
      parts.forEach(function (pt) {
        ctx.textAlign = 'left';
        ctx.fillStyle = pt[1] || '#2B2622';
        ctx.fillText(pt[0], cx, y);
        cx += ctx.measureText(pt[0]).width + 14;
      });
      ctx.restore();
      return cx;
    }

    /* 第一行：3 + 4 × 2 */
    var a1 = seg(t, 0.6, 1.4);
    var r1 = seg(t, 7.6, 8.6);
    txt(ctx, '①', 60, rowA, { size: 18, weight: 700, color: '#C26740', alpha: a1 });
    expr(110, rowA, r1 > 0.01 ? [['3'], ['+'], ['8'], ['=']] : [['3'], ['+'], ['4'], ['×'], ['2'], ['=']], 30);

    /* 高亮 4 × 2 */
    var hb = seg(t, 2, 2.8) * (1 - seg(t, 7.4, 8.2));
    if (hb > 0.01) {
      ctx.save();
      ctx.globalAlpha = hb;
      rr(ctx, 268, rowA - 42, 140, 58, 12);
      ctx.fillStyle = 'rgba(240,160,90,.22)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(194,103,64,.8)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    txt(ctx, '先算 4×2＝8', 430, rowA - 52, { size: 13, weight: 700, color: '#C26740', alpha: seg(t, 2.4, 3.2) * (1 - seg(t, 11, 12)) });

    if (r1 > 0.01) {
      txt(ctx, '11', 620, rowA, { size: 34, weight: 700, color: '#C24A38', alpha: r1 });
      txt(ctx, '再算 3+8＝11', 430, rowA - 52, { size: 13, weight: 700, color: '#2F7B54', alpha: seg(t, 8.2, 9) });
    }

    /* 第二行：(3 + 4) × 2 */
    var a2 = seg(t, 12.4, 13.2);
    var r2 = seg(t, 20.4, 21.4);
    txt(ctx, '②', 60, rowB, { size: 18, weight: 700, color: '#3F7A8C', alpha: a2 });
    expr(110, rowB, r2 > 0.01 ? [['7'], ['×'], ['2'], ['=']] : [['('], ['3'], ['+'], ['4'], [')'], ['×'], ['2'], ['=']], 30);

    var hb2 = seg(t, 14, 14.8) * (1 - seg(t, 20, 20.8));
    if (hb2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = hb2;
      rr(ctx, 108, rowB - 42, 190, 58, 12);
      ctx.fillStyle = 'rgba(90,180,190,.2)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(47,122,140,.8)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    txt(ctx, '有括号，先算 3+4＝7', 430, rowB - 52, { size: 13, weight: 700, color: '#2F7A8C', alpha: seg(t, 14.4, 15.2) * (1 - seg(t, 23, 24)) });

    if (r2 > 0.01) {
      txt(ctx, '14', 620, rowB, { size: 34, weight: 700, color: '#2F7A8C', alpha: r2 });
      txt(ctx, '再算 7×2＝14', 430, rowB - 52, { size: 13, weight: 700, color: '#2F7A8C', alpha: seg(t, 21, 21.8) });
    }

    if (t > 24) {
      card(ctx, 180, 430, 600, 62, 'rgba(255,255,255,.94)');
      txt(ctx, '同样 3、4、2：一个得 11，一个得 14', 480, 468, {
        size: 15, weight: 700, color: '#8A5A22', align: 'center', alpha: seg(t, 24, 25)
      });
    }
  };

  /* ---------- 5. 分数比较与约分 ---------- */
  window.DRAW.fracCompare = function (ctx, t, p) {
    bg(ctx, '#FFF9F5', '#F7E7DE');
    txt(ctx, '分数比大小，还能“约分”变简单', 44, 56, { size: 21, weight: 700, color: '#8A4E3A' });
    txt(ctx, '分子相同看分母：分母越大，每一份越小', 44, 82, { size: 12.5, color: '#A3806C' });

    function bar(ctx, x, y, w, h, parts, fill, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      rr(ctx, x, y, w, h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(150,120,100,.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = color;
      rr(ctx, x + 2, y + 2, (w - 4) * fill / parts, h - 4, 6);
      ctx.fill();
      for (var i = 1; i < parts; i++) {
        ctx.strokeStyle = 'rgba(150,120,100,.45)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x + (w * i) / parts, y + 2);
        ctx.lineTo(x + (w * i) / parts, y + h - 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* 上半：1/2 与 1/3 */
    var aA = seg(t, 0.8, 1.6);
    txt(ctx, '1', 84, 152, { size: 18, weight: 700, color: '#B0562E', align: 'center', alpha: aA });
    line(ctx, 74, 160, 96, 160, '#B0562E', 2);
    txt(ctx, '2', 84, 182, { size: 18, weight: 700, color: '#B0562E', align: 'center', alpha: aA });
    bar(ctx, 112, 128, 300, 48, 2, 1, '#E8734A', aA);

    var aB = seg(t, 3, 3.8);
    txt(ctx, '1', 84, 250, { size: 18, weight: 700, color: '#2F7B7A', align: 'center', alpha: aB });
    line(ctx, 74, 258, 96, 258, '#2F7B7A', 2);
    txt(ctx, '3', 84, 280, { size: 18, weight: 700, color: '#2F7B7A', align: 'center', alpha: aB });
    bar(ctx, 112, 226, 300, 48, 3, 1, '#3FA8A0', aB);

    if (t > 6) {
      txt(ctx, '＞', 440, 214, { size: 30, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 6, 6.8) });
      txt(ctx, '分母越大，分的份数越多，每份越小', 480, 208, { size: 13, color: '#8A6A56', alpha: seg(t, 6.6, 7.6) });
    }

    /* 下半：6/8 = 3/4 */
    var aC = seg(t, 11, 11.8);
    txt(ctx, '6/8', 74, 366, { size: 17, weight: 700, color: '#C2608A', align: 'center', alpha: aC });
    bar(ctx, 118, 340, 260, 40, 8, 6, '#D07AA6', aC);

    if (t > 14.5) {
      txt(ctx, '＝', 400, 368, { size: 26, weight: 700, color: '#8A5A6E', align: 'center', alpha: seg(t, 14.5, 15.3) });
      txt(ctx, '分子分母同时 ÷2', 480, 340, { size: 12.5, color: '#8A5A6E', alpha: seg(t, 15, 15.8) });
    }
    var aD = seg(t, 15.6, 16.4);
    txt(ctx, '3/4', 560, 366, { size: 17, weight: 700, color: '#8A5A6E', align: 'center', alpha: aD });
    bar(ctx, 604, 340, 260, 40, 4, 3, '#B06B90', aD);

    if (t > 19) {
      txt(ctx, '两根彩条涂色部分一样长 → 6/8 和 3/4 相等', 480, 412, { size: 13, weight: 600, color: '#8A4E3A', align: 'center', alpha: seg(t, 19, 20) });
    }
    if (t > 21.5) {
      card(ctx, 200, 440, 560, 66, 'rgba(255,255,255,.94)');
      txt(ctx, '约分：分子分母同除以一个相同的数，分数大小不变', 480, 468, {
        size: 14, weight: 700, color: '#8A4E3A', align: 'center', alpha: seg(t, 21.5, 22.5)
      });
      txt(ctx, '6/8 ÷ 2/2 ＝ 3/4', 480, 492, { size: 12.5, color: '#A3806C', align: 'center', alpha: seg(t, 22.5, 23.5) });
    }
  };

  /* ---------- 6. 百分数初步 ---------- */
  window.DRAW.percent = function (ctx, t, p) {
    bg(ctx, '#FFFDF4', '#FBF0D9');
    txt(ctx, '百分数：每一百份里占几份', 44, 58, { size: 22, weight: 700, color: '#7A5A1E' });
    txt(ctx, '写成“40%”，读作“百分之四十”', 44, 84, { size: 13, color: '#A08A55' });

    var gx = 74, gy = 132, cs = 26, i, j, n = 0;
    var pct = 40;
    for (j = 0; j < 10; j++) {
      for (i = 0; i < 10; i++) {
        var idx = j * 10 + i;
        var on = idx < pct;
        var ap = on ? ease(seg(t, 0.8 + idx * 0.055, 1.5 + idx * 0.055)) : 1;
        ctx.save();
        ctx.globalAlpha = on ? ap : 0.9;
        rr(ctx, gx + i * cs + 1, gy + j * cs + 1, cs - 2, cs - 2, 4);
        ctx.fillStyle = on ? 'rgba(232,115,74,.8)' : 'rgba(255,255,255,.9)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(180,150,110,.35)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }
    }
    txt(ctx, '100 个小格，涂色 40 格', gx, gy + 268, { size: 12, color: '#A08A55', align: 'left' });

    /* 右侧说明 */
    if (t > 4) {
      txt(ctx, '40%', 470, 176, { size: 40, weight: 700, color: '#C26740', alpha: seg(t, 4, 5) });
    }
    if (t > 6) {
      txt(ctx, '＝ 40/100', 470, 226, { size: 22, weight: 700, color: '#7A5A1E', alpha: seg(t, 6, 7) });
    }
    if (t > 9) {
      txt(ctx, '＝ 2/5', 470, 268, { size: 22, weight: 700, color: '#7A5A1E', alpha: seg(t, 9, 10) });
    }
    if (t > 12) {
      txt(ctx, '＝ 0.4', 470, 310, { size: 22, weight: 700, color: '#2F7B54', alpha: seg(t, 12, 13) });
    }

    if (t > 15.5) {
      card(ctx, 450, 340, 460, 116, 'rgba(255,255,255,.94)');
      txt(ctx, '例：80 的 50% 是多少？', 476, 372, { size: 14, weight: 700, color: '#7A5A1E', alpha: seg(t, 15.5, 16.4) });
      txt(ctx, '80 × 50% ＝ 80 × 0.5 ＝ 40', 476, 404, { size: 16, weight: 700, color: '#C26740', alpha: seg(t, 16.6, 17.5) });
      txt(ctx, '百分数化小数：去掉 %，小数点左移两位', 476, 436, { size: 12, color: '#A08A55', alpha: seg(t, 18, 19) });
    }

    if (t > 22) {
      txt(ctx, '百分数只表示“倍比关系”，不带单位', 480, 512, { size: 13, weight: 700, color: '#7A5A1E', align: 'center', alpha: seg(t, 22, 23) });
    }
  };

})();