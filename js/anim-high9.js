/* 高中数学：数列求和 / 立体几何 / 圆锥曲线 / 排列组合与二项式 / 概率统计 / 复数 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 60, { size: 22, weight: 700, color: '#3A3560' });
    txt(ctx, sub, 44, 88, { size: 13, color: '#8A8298' });
  }

  function chip(ctx, s, x, y, w, h, fill, border, color, size, alpha) {
    if (alpha == null) alpha = 1;
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, w, h, 10);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
    txt(ctx, s, x + w / 2, y + h / 2 + size * 0.36, { size: size, weight: 700, color: color, align: 'center', alpha: alpha });
  }

  function motto(ctx, s, color) {
    card(ctx, 44, 428, 430, 80);
    txt(ctx, '口诀', 66, 456, { size: 12, color: '#B08A50' });
    txt(ctx, s, 66, 484, { size: 15, weight: 700, color: color || '#7A5220' });
  }

  /* ---------- 1. 数列求和：裂项相消 ---------- */
  window.DRAW.sumSeries = function (ctx, t) {
    bg(ctx, '#FFF9F0', '#F2E8D8');
    head(ctx, '数列求和：裂项相消', '中间项手拉手抵消，只剩首尾');

    var rows = ['1/(1·2)', '1/(2·3)', '1/(3·4)', '1/(4·5)'];
    var split = [['1/1', '1/2'], ['1/2', '1/3'], ['1/3', '1/4'], ['1/4', '1/5']];
    var sa = ease(seg(t, 9, 11));
    var arcA = seg(t, 15, 16.5);
    var vanish = seg(t, 17.5, 19.5);
    var fin = seg(t, 20, 22);

    /* 裂项公式卡 */
    if (t > 4) {
      ctx.save();
      ctx.globalAlpha = seg(t, 4, 5);
      card(ctx, 560, 130, 340, 96);
      txt(ctx, '裂项公式', 582, 158, { size: 12, color: '#B08A50' });
      txt(ctx, '1/(n(n＋1)) ＝ 1/n － 1/(n＋1)', 582, 190, { size: 15.5, weight: 700, color: '#7A5220' });
      txt(ctx, '一拆成“一减一加”，正负配对', 582, 214, { size: 11.5, color: '#8A8298' });
      ctx.restore();
    }

    for (var i = 0; i < 4; i++) {
      var y = 156 + i * 62;
      if (1 - sa > 0.01) {
        chip(ctx, rows[i], 110, y, 150, 44, '#FFFFFF', '#D8C8A8', '#6B5A38', 16, 1 - sa);
        if (i < 3) txt(ctx, '＋', 278, y + 24, { size: 16, weight: 700, color: '#9A8F82', align: 'center', alpha: 1 - sa });
      }
      if (sa > 0.01) {
        var keepRed = i === 0, keepGreen = i === 3;
        var aR = keepRed ? 1 : (1 - vanish) * sa;
        var aG = keepGreen ? 1 : (1 - vanish) * sa;
        chip(ctx, split[i][0], 330, y, 108, 44, 'rgba(232,115,74,.12)', '#E8734A', '#B0562E', 16, aR);
        txt(ctx, '＋', 452, y + 24, { size: 14, weight: 700, color: '#9A8F82', align: 'center', alpha: aR });
        chip(ctx, '－' + split[i][1], 470, y, 108, 44, 'rgba(47,143,122,.12)', '#2F8F7A', '#227158', 16, aG);
      }
    }

    /* 中间项配对弧线 */
    for (var k = 0; k < 3; k++) {
      var aArc = arcA * (1 - vanish);
      if (aArc <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = aArc;
      ctx.strokeStyle = '#B08A50';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      var x1 = 470 + 54, y1 = 156 + k * 62 + 22;
      var x2 = 330 + 54, y2 = 156 + (k + 1) * 62 + 22;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(x1 + 70, (y1 + y2) / 2, x2, y2);
      ctx.stroke();
      ctx.restore();
      txt(ctx, split[k][1] + ' 抵消', 560, (y1 + y2) / 2 + 4, { size: 11, color: '#B08A50', alpha: aArc });
    }

    /* 结果 */
    if (fin > 0.01) {
      txt(ctx, '＝ 1 － 1/5 ＝ 4/5', 620, 330, { size: 24, weight: 700, color: '#B0562E', alpha: fin });
      txt(ctx, '剩下的只有“首”和“尾”', 620, 362, { size: 12.5, color: '#8A8298', alpha: seg(t, 21.5, 23) });
    }
    motto(ctx, '裂项相消，只剩首尾');
  };

  /* ---------- 2. 立体几何：线面关系 ---------- */
  window.DRAW.solidGeo = function (ctx, t) {
    bg(ctx, '#F6FAFF', '#E4EBF7');
    head(ctx, '立体几何：线面平行与线面垂直', '两种判定定理，正方体里看得见');

    var dim = seg(t, 17, 18) * 0.55;
    var P = { A: [170, 406], B: [400, 406], C: [480, 320], D: [250, 320] };
    var up = 168;
    var A2 = [P.A[0], P.A[1] - up], B2 = [P.B[0], P.B[1] - up],
        C2 = [P.C[0], P.C[1] - up], D2 = [P.D[0], P.D[1] - up];

    function E(p1, p2, col, w2, dash, alpha) {
      line(ctx, p1[0], p1[1], p2[0], p2[1], col, w2, dash, alpha == null ? 1 - dim : alpha);
    }

    /* 底面 */
    var ph = seg(t, 5, 6);
    if (ph > 0.01) {
      ctx.save();
      ctx.globalAlpha = ph * (1 - dim);
      poly(ctx, [P.A, P.B, P.C, P.D], 'rgba(110,145,215,.12)', 'rgba(110,145,215,.5)', 1.5);
      ctx.restore();
      txt(ctx, 'α（底面）', 300, 392, { size: 12, color: '#5B7FC7', alpha: ph * (1 - dim) });
    }

    /* 棱：后棱虚线 */
    var grey = '#9AA6BC';
    E(P.A, P.D, grey, 1.5, [5, 5]);
    E(P.D, P.C, grey, 1.5, [5, 5]);
    E(D2, P.D, grey, 1.5, [5, 5]);
    E(P.A, P.B, '#7E8CA6', 2);
    E(P.B, P.C, '#7E8CA6', 2);
    E(A2, B2, '#7E8CA6', 2);
    E(B2, C2, '#7E8CA6', 2);
    E(C2, D2, '#7E8CA6', 2);
    E(D2, A2, '#7E8CA6', 2);
    E(P.B, B2, '#7E8CA6', 2);
    E(P.C, C2, '#7E8CA6', 2);
    E(P.A, A2, '#7E8CA6', 2);

    /* 阶段一：A′B′ ∥ 底面 */
    if (t > 5.5) {
      var fade1 = 1 - seg(t, 16.5, 17.5);
      var a1 = seg(t, 5.5, 6.5) * (1 - seg(t, 11, 12)) * fade1;
      E(A2, B2, '#E8874A', 4, null, a1);
      E(P.A, P.B, '#3FA37C', 3.5, null, a1);
      txt(ctx, 'A′B′ ∥ AB，AB ⊂ α', 620, 190, { size: 14, weight: 700, color: '#B0562E', alpha: a1 });
      txt(ctx, 'A′B′ 在平面外，与底面没有公共点', 620, 216, { size: 12, color: '#5C6B7A', alpha: a1 });
      txt(ctx, '→ A′B′ ∥ α', 620, 242, { size: 15, weight: 700, color: '#3FA37C', alpha: seg(t, 8, 9) * (1 - seg(t, 11, 12)) * fade1 });
    }

    /* 阶段二：A′A ⊥ 底面 */
    if (t > 12) {
      var fade2 = 1 - seg(t, 16.5, 17.5);
      var a2 = seg(t, 12, 13) * fade2;
      E(P.A, A2, '#D95A6A', 4, null, a2);
      E(P.A, P.B, '#3FA37C', 3, null, a2);
      E(P.A, P.D, '#3FA37C', 3, null, a2);
      /* 直角符号 */
      ctx.save();
      ctx.globalAlpha = a2;
      ctx.strokeStyle = '#3FA37C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(P.A[0] + 26, P.A[1]);
      ctx.lineTo(P.A[0] + 26, P.A[1] - 26);
      ctx.lineTo(P.A[0], P.A[1] - 26);
      ctx.stroke();
      ctx.restore();
      txt(ctx, 'AA′ ⊥ AB 且 AA′ ⊥ AD（两条相交直线）', 620, 190, { size: 13, weight: 700, color: '#B0562E', alpha: a2 });
      txt(ctx, 'AB ⊂ α，AD ⊂ α，AB ∩ AD ＝ A', 620, 216, { size: 12, color: '#5C6B7A', alpha: a2 });
      txt(ctx, '→ AA′ ⊥ α', 620, 242, { size: 15, weight: 700, color: '#D95A6A', alpha: seg(t, 15, 16) * fade2 });
    }

    /* 顶点标签 */
    var lbl = [[P.A, 'A', 14, 22], [P.B, 'B', 0, 22], [P.C, 'C', 16, 12], [P.D, 'D', -8, 12],
               [A2, 'A′', 14, -10], [B2, 'B′', 0, -10], [C2, 'C′', 16, -4], [D2, 'D′', -8, -4]];
    lbl.forEach(function (L2) {
      txt(ctx, L2[1], L2[0][0] + L2[2], L2[0][1] + L2[3], { size: 13, weight: 700, color: '#4A5468', alpha: 1 - dim });
    });

    /* 判定定理卡 */
    if (t > 17.2) {
      var ka = seg(t, 17.2, 18.4);
      card(ctx, 560, 120, 348, 118);
      txt(ctx, '线面平行判定', 582, 148, { size: 13, weight: 700, color: '#B0562E', alpha: ka });
      txt(ctx, '平面外一条直线，与平面内', 582, 176, { size: 12.5, color: '#4A5468', alpha: ka });
      txt(ctx, '一条直线平行 → 线面平行', 582, 200, { size: 12.5, color: '#4A5468', alpha: ka });
      txt(ctx, '关键词：无公共点', 582, 224, { size: 11, color: '#8A8298', alpha: ka });

      card(ctx, 560, 256, 348, 118);
      txt(ctx, '线面垂直判定', 582, 284, { size: 13, weight: 700, color: '#D95A6A', alpha: ka });
      txt(ctx, '直线垂直于平面内两条', 582, 312, { size: 12.5, color: '#4A5468', alpha: ka });
      txt(ctx, '相交直线 → 线面垂直', 582, 336, { size: 12.5, color: '#4A5468', alpha: ka });
      txt(ctx, '关键词：相交、两条都垂直', 582, 360, { size: 11, color: '#8A8298', alpha: ka });
    }

    motto(ctx, '无交点找平行，垂直要两线相交');
  };

  /* ---------- 3. 圆锥曲线 ---------- */
  window.DRAW.conic = function (ctx, t) {
    bg(ctx, '#F9F7FC', '#EBE6F5');

    var e1 = seg(t, 0, 1) * (1 - seg(t, 10.5, 11.5));
    var e2 = seg(t, 11, 12) * (1 - seg(t, 16.5, 17.5));
    var e3 = seg(t, 17, 18) * (1 - seg(t, 22.5, 23.5));
    var e4 = seg(t, 23, 24);

    /* —— 椭圆：和为定值 —— */
    if (e1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e1;
      txt(ctx, '椭圆：|PF₁| ＋ |PF₂| ＝ 2a（定值）', 44, 60, { size: 22, weight: 700, color: '#4A3A78' });
      txt(ctx, '到两个定点的距离之和不变', 44, 88, { size: 13, color: '#8A8298' });
      var cx = 480, cy = 280, ax = 145, bx = 100;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ax, bx, 0, 0, TAU);
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      circle(ctx, cx - 100, cy, 7, '#4A7FE0', '#FFFFFF', 2);
      circle(ctx, cx + 100, cy, 7, '#E8734A', '#FFFFFF', 2);
      txt(ctx, 'F₁', cx - 100, cy + 26, { size: 13, weight: 700, color: '#4A7FE0', align: 'center' });
      txt(ctx, 'F₂', cx + 100, cy + 26, { size: 13, weight: 700, color: '#E8734A', align: 'center' });
      var th = 1.2 + t * 0.9;
      var px = cx + ax * Math.cos(th), py = cy + bx * Math.sin(th);
      line(ctx, px, py, cx - 100, cy, '#4A7FE0', 2);
      line(ctx, px, py, cx + 100, cy, '#E8734A', 2);
      circle(ctx, px, py, 8, '#FFFFFF', '#6B5FA8', 2.5);
      var d1 = Math.hypot(px - cx + 100, py - cy), d2 = Math.hypot(px - cx - 100, py - cy);
      txt(ctx, '|PF₁| ＝ ' + Math.round(d1), 150, 180, { size: 13, weight: 700, color: '#4A7FE0' });
      txt(ctx, '|PF₂| ＝ ' + Math.round(d2), 150, 208, { size: 13, weight: 700, color: '#E8734A' });
      txt(ctx, '和 ≈ 280 ＝ 2a 恒定', 150, 244, { size: 16, weight: 700, color: '#4A3A78' });
      txt(ctx, 'P 沿椭圆运动，和始终不变', 150, 272, { size: 12, color: '#8A8298' });
      ctx.restore();
    }

    /* —— 双曲线：差为定值 —— */
    if (e2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e2;
      txt(ctx, '双曲线：|PF₁| － |PF₂| ＝ 2a（定值）', 44, 60, { size: 22, weight: 700, color: '#4A3A78' });
      txt(ctx, '到两个定点的距离之差不变', 44, 88, { size: 13, color: '#8A8298' });
      var fx1 = 370, fx2 = 590, cc = 280;
      circle(ctx, fx1, cc, 7, '#4A7FE0', '#FFFFFF', 2);
      circle(ctx, fx2, cc, 7, '#E8734A', '#FFFFFF', 2);
      txt(ctx, 'F₁', fx1, cc + 26, { size: 13, weight: 700, color: '#4A7FE0', align: 'center' });
      txt(ctx, 'F₂', fx2, cc + 26, { size: 13, weight: 700, color: '#E8734A', align: 'center' });
      for (var br = 0; br < 2; br++) {
        ctx.beginPath();
        for (var u = -1.35; u <= 1.35; u += 0.04) {
          var xx = 480 + (br ? 60 : -60) * Math.cosh(u);
          var yy = cc + 92 * Math.sinh(u) * (br ? 1 : 1) * (0.9);
          if (u <= -1.35 + 0.001) ctx.moveTo(xx, yy);
          else ctx.lineTo(xx, yy);
        }
        ctx.strokeStyle = '#8A6FD1';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      var s = 0.45 * Math.sin(t * 0.8);
      var qx = 480 + 60 * Math.cosh(s), qy = cc + 92 * Math.sinh(s) * 0.9;
      line(ctx, qx, qy, fx1, cc, '#4A7FE0', 2);
      line(ctx, qx, qy, fx2, cc, '#E8734A', 2);
      circle(ctx, qx, qy, 8, '#FFFFFF', '#6B5FA8', 2.5);
      var w1 = Math.hypot(qx - fx1, qy - cc), w2 = Math.hypot(qx - fx2, qy - cc);
      txt(ctx, '|PF₁| － |PF₂| ＝ ' + Math.round(w1 - w2) + ' ＝ 2a 恒定', 130, 190, { size: 16, weight: 700, color: '#4A3A78' });
      txt(ctx, '左支取负号，差的绝对值不变', 130, 220, { size: 12, color: '#8A8298' });
      ctx.restore();
    }

    /* —— 抛物线：到焦点与准线等距 —— */
    if (e3 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e3;
      txt(ctx, '抛物线：到焦点 ＝ 到准线', 44, 60, { size: 22, weight: 700, color: '#4A3A78' });
      txt(ctx, '一个定点、一条定直线，距离永远相等', 44, 88, { size: 13, color: '#8A8298' });
      var vx = 480, vy = 323;
      line(ctx, 330, 386, 630, 386, '#D95A6A', 2.5, [7, 6]);
      txt(ctx, '准线', 640, 390, { size: 13, weight: 700, color: '#D95A6A' });
      circle(ctx, 480, 260, 7, '#4A7FE0', '#FFFFFF', 2);
      txt(ctx, '焦点 F', 480, 240, { size: 13, weight: 700, color: '#4A7FE0', align: 'center' });
      ctx.beginPath();
      for (var dx = -95; dx <= 95; dx += 3) {
        var cy2 = vy - dx * dx / 252;
        if (dx <= -92) ctx.moveTo(vx + dx, cy2);
        else ctx.lineTo(vx + dx, cy2);
      }
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      var mx = 80 * Math.sin(t * 0.85), my = vy - mx * mx / 252;
      line(ctx, mx, my, 480, 260, '#4A7FE0', 2);
      line(ctx, mx, my, mx, 386, '#D95A6A', 2, [5, 5]);
      circle(ctx, mx, my, 8, '#FFFFFF', '#6B5FA8', 2.5);
      var df = Math.hypot(mx - 480, my - 260), dd = 386 - my;
      txt(ctx, '|PF| ＝ ' + df.toFixed(0), 130, 200, { size: 14, weight: 700, color: '#4A7FE0' });
      txt(ctx, '到准线 ＝ ' + dd.toFixed(0), 130, 230, { size: 14, weight: 700, color: '#D95A6A' });
      txt(ctx, '两个距离始终相等', 130, 262, { size: 13, weight: 700, color: '#4A3A78' });
      ctx.restore();
    }

    /* —— 汇总 —— */
    if (e4 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e4;
      txt(ctx, '三种曲线，三句口诀', 44, 60, { size: 22, weight: 700, color: '#4A3A78' });
      var defs = [
        ['椭圆', '和为定值 2a', 'c² ＝ a² － b²，0 ＜ e ＜ 1', '#8A6FD1'],
        ['双曲线', '差为定值 2a', 'c² ＝ a² ＋ b²，e ＞ 1', '#4A7FE0'],
        ['抛物线', '到焦点 ＝ 到准线', 'y² ＝ 2px，e ＝ 1', '#E8734A']
      ];
      defs.forEach(function (d2, i) {
        var y0 = 130 + i * 84;
        card(ctx, 110, y0, 700, 66);
        rr(ctx, 110, y0, 8, 66, 4);
        ctx.fillStyle = d2[3];
        ctx.fill();
        txt(ctx, d2[0], 140, y0 + 40, { size: 17, weight: 700, color: d2[3] });
        txt(ctx, d2[1], 260, y0 + 40, { size: 14, weight: 700, color: '#3A3560' });
        txt(ctx, d2[2], 460, y0 + 40, { size: 13, color: '#8A8298' });
      });
      ctx.restore();
      motto(ctx, '椭圆和定，双曲差定，抛物线等距', '#4A3A78');
    }
  };

  /* ---------- 4. 排列组合与二项式 ---------- */
  window.DRAW.permComb = function (ctx, t) {
    bg(ctx, '#F5F9F4', '#E2EFE0');
    head(ctx, '排列、组合与二项式定理', '有序排列无序组，二项系数杨辉里');

    var ppl = ['甲', '乙', '丙'];
    var px = [150, 240, 330], py = 210;
    var stage3 = seg(t, 16, 17);
    var pplA = 1 - stage3;

    if (pplA > 0.01) {
      ctx.save();
      ctx.globalAlpha = pplA;
      ppl.forEach(function (nm, i) {
        circle(ctx, px[i], py, 34, '#FFFFFF', '#7FAF8C', 2.5);
      });
      ctx.restore();
      ppl.forEach(function (nm, i) {
        txt(ctx, nm, px[i], py + 8, { size: 18, weight: 700, color: '#3E6B4E', align: 'center', alpha: pplA });
      });
      /* 组合：不分顺序 */
      var combos = [['甲', '乙'], ['甲', '丙'], ['乙', '丙']];
      combos.forEach(function (cb, i) {
        var a2 = seg(t, 1 + i * 1.6, 2.2 + i * 1.6) * pplA;
        chip(ctx, cb[0] + cb[1] + '（一组）', 470, 140 + i * 52, 170, 40, 'rgba(63,163,124,.10)', '#3FA37C', '#2E7B58', 14, a2);
      });
      txt(ctx, '组合 C(3,2) ＝ 3　不分顺序', 470, 320, { size: 14, weight: 700, color: '#2E7B58', alpha: seg(t, 6, 7) * pplA });

      /* 排列：有顺序 */
      var perms = ['甲乙', '乙甲', '甲丙', '丙甲', '乙丙', '丙乙'];
      perms.forEach(function (pm, i) {
        var col = i % 3, row = Math.floor(i / 3);
        var a3 = seg(t, 8.5 + i * 0.9, 9.3 + i * 0.9) * pplA;
        chip(ctx, pm + ' 排队', 470 + col * 180, 356 + row * 48, 160, 38, 'rgba(74,127,224,.10)', '#4A7FE0', '#2E5A8F', 13.5, a3);
      });
      txt(ctx, '排列 A(3,2) ＝ 3×2 ＝ 6　有顺序', 470, 316, { size: 13, weight: 700, color: '#2E5A8F', alpha: seg(t, 14, 15) * pplA });
    }

    /* 杨辉三角 + 二项式 */
    if (stage3 > 0.01) {
      ctx.save();
      ctx.globalAlpha = stage3;
      var tri = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]];
      for (var r = 0; r < 5; r++) {
        var ra = seg(t, 17 + r * 1.1, 18 + r * 1.1);
        if (ra <= 0.01) continue;
        var y0 = 150 + r * 56;
        for (var c = 0; c <= r; c++) {
          var x0 = 250 + (c - r / 2) * 72;
          var hot = r === 3;
          var ca = hot ? seg(t, 21, 22) : ra;
          circle(ctx, x0, y0, 20, hot && ca > 0.5 ? 'rgba(232,115,74,.16)' : '#FFFFFF', hot ? '#E8734A' : '#B9C4B4', 1.5);
          txt(ctx, String(tri[r][c]), x0, y0 + 6, { size: 15, weight: 700, color: hot ? '#B0562E' : '#5C6B5A', align: 'center', alpha: ca });
        }
      }
      txt(ctx, '杨辉三角（第 3 行 1 3 3 1）', 250, 122, { size: 12.5, color: '#8A8298', align: 'center', alpha: seg(t, 21, 22) });

      var terms = ['a³', '＋ 3a²b', '＋ 3ab²', '＋ b³'];
      terms.forEach(function (tm, i) {
        var a4 = seg(t, 22 + i * 0.6, 22.6 + i * 0.6);
        chip(ctx, tm, 620, 160 + i * 54, 190, 42, i === 1 || i === 2 ? 'rgba(232,115,74,.10)' : 'rgba(74,127,224,.10)',
          i === 1 || i === 2 ? '#E8734A' : '#4A7FE0', i === 1 || i === 2 ? '#B0562E' : '#2E5A8F', 16, a4);
      });
      txt(ctx, '(a＋b)³ 的系数 ＝ 杨辉三角第 3 行', 620, 388, { size: 13, weight: 700, color: '#3E6B4E', align: 'center', alpha: seg(t, 24, 25) });
      ctx.restore();
      motto(ctx, '有序排列无序组，系数就在杨辉中', '#3E6B4E');
    } else {
      motto(ctx, '先问顺序：要 → 排列，不要 → 组合', '#3E6B4E');
    }
  };

  /* ---------- 5. 概率统计：古典概型 ---------- */
  window.DRAW.probStat = function (ctx, t) {
    bg(ctx, '#FDF6EC', '#F4E6D6');
    head(ctx, '古典概型：掷两枚骰子', '36 种等可能结果，数格子就能算概率');

    var gx = 105, gy = 140, cs = 48;
    var listA = seg(t, 10, 11), calcA = seg(t, 15, 16), cmpA = seg(t, 20, 21);

    for (var r = 0; r < 6; r++) {
      for (var c = 0; c < 6; c++) {
        var wave = seg(t, 0.6 + (r + c) * 0.32, 1.7 + (r + c) * 0.32);
        if (wave <= 0.01) continue;
        var s = r + c + 2;
        var is7 = (r + c === 5);
        var x0 = gx + c * cs, y0 = gy + r * cs;
        rr(ctx, x0, y0, cs - 5, cs - 5, 8);
        ctx.fillStyle = is7 ? 'rgba(232,115,74,' + 0.9 * wave + ')' : 'rgba(255,255,255,' + 0.9 * wave + ')';
        ctx.fill();
        ctx.strokeStyle = is7 ? '#C25532' : '#E2D2BC';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        txt(ctx, String(s), x0 + (cs - 5) / 2, y0 + (cs - 5) / 2 + 6, {
          size: 15, weight: 700, color: is7 ? '#FFFFFF' : '#6B5A38', align: 'center', alpha: wave
        });
      }
    }
    for (var n2 = 0; n2 < 6; n2++) {
      var la = seg(t, 6, 7);
      txt(ctx, String(n2 + 1), gx + n2 * cs + 23, gy - 12, { size: 12, weight: 700, color: '#9A8F82', align: 'center', alpha: la });
      txt(ctx, String(n2 + 1), gx - 16, gy + n2 * cs + 30, { size: 12, weight: 700, color: '#9A8F82', align: 'center', alpha: la });
    }
    txt(ctx, '骰子 ①', gx + 130, gy - 38, { size: 13, weight: 700, color: '#8A6F4A', align: 'center', alpha: seg(t, 6, 7) });
    txt(ctx, '骰子 ②', gx - 42, gy + 130, { size: 13, weight: 700, color: '#8A6F4A', align: 'center', alpha: seg(t, 6, 7) });
    txt(ctx, '共 6×6 ＝ 36 种等可能结果', 700, 122, { size: 13.5, weight: 700, color: '#8A6F4A', align: 'center', alpha: seg(t, 7, 8) });

    /* 右侧：和为 7 的六种组合 */
    if (listA > 0.01) {
      txt(ctx, '和为 7 的 6 种：', 545, 150, { size: 15, weight: 700, color: '#B0562E', alpha: listA });
      var prs = ['1＋6', '2＋5', '3＋4', '4＋3', '5＋2', '6＋1'];
      prs.forEach(function (pr, i) {
        var col = i % 3, row = Math.floor(i / 3);
        chip(ctx, pr, 545 + col * 118, 168 + row * 50, 106, 40, 'rgba(232,115,74,.10)', '#E8734A', '#B0562E', 15, seg(t, 10.3 + i * 0.7, 11 + i * 0.7));
      });
    }
    if (calcA > 0.01) {
      txt(ctx, 'P(和＝7) ＝ 6/36 ＝ 1/6 ≈ 16.7%', 545, 300, { size: 18, weight: 700, color: '#7A5220', alpha: calcA });
      txt(ctx, '所有点数里“和为 7”的可能性最大', 545, 332, { size: 12.5, color: '#8A8298', alpha: seg(t, 16.5, 17.5) });
    }
    if (cmpA > 0.01) {
      txt(ctx, '对比：P(和＝2) ＝ 1/36，最小——只有 1＋1 一种', 545, 368, { size: 12.5, color: '#8A8298', alpha: cmpA });
    }
    motto(ctx, '等可能时：P ＝ 符合数 ÷ 总数');
  };

  /* ---------- 6. 复数与复平面 ---------- */
  window.DRAW.complexNum = function (ctx, t, p) {
    bg(ctx, '#F7F8FD', '#E7E9F5');
    var a = clamp(Math.round(p.a == null ? 3 : p.a), -4, 4);
    var b = clamp(Math.round(p.b == null ? 2 : p.b), -4, 4);
    head(ctx, '复数 z ＝ a ＋ bi 与复平面', '实部横轴、虚部纵轴，复数是一个点（向量）');

    var ox = 430, oy = 300, u = 52;
    var axA = seg(t, 0, 1), zA = seg(t, 5, 6), mA = seg(t, 10, 11), cjA = seg(t, 15, 16), rotA = seg(t, 19, 20);
    var ang = ease(seg(t, 20, 23.5)) * Math.PI / 2;

    /* 网格与轴 */
    ctx.save();
    ctx.globalAlpha = axA;
    ctx.strokeStyle = 'rgba(120,125,165,.18)';
    ctx.lineWidth = 1;
    for (var gi = -4; gi <= 4; gi++) {
      if (gi === 0) continue;
      line(ctx, ox + gi * u, oy - 4 * u, ox + gi * u, oy + 4 * u, 'rgba(120,125,165,.18)', 1);
      line(ctx, ox - 4 * u, oy + gi * u, ox + 4 * u, oy + gi * u, 'rgba(120,125,165,.18)', 1);
    }
    ctx.restore();
    arrow(ctx, ox - 4.3 * u, oy, ox + 4.5 * u, oy, '#6E7694', 2, 10, axA);
    arrow(ctx, ox, oy + 4.3 * u, ox, oy - 4.5 * u, '#6E7694', 2, 10, axA);
    txt(ctx, '实轴 a', ox + 4.5 * u, oy - 14, { size: 13, weight: 700, color: '#6E7694', alpha: axA });
    txt(ctx, '虚轴 bi', ox + 12, oy - 4.5 * u - 6, { size: 13, weight: 700, color: '#6E7694', alpha: axA });

    /* z 点与向量 */
    var zx = ox + a * u, zy = oy - b * u;
    if (zA > 0.01) {
      arrow(ctx, ox, oy, lerp(ox, zx, zA), lerp(oy, zy, zA), '#E8874A', 3.5, 12, 1);
      circle(ctx, zx, zy, 9, '#E8874A', '#FFFFFF', 2);
      txt(ctx, 'z(' + a + ', ' + b + ')', zx + (a >= 0 ? 14 : -14), zy + (b >= 0 ? -14 : 20), {
        size: 14, weight: 700, color: '#B0562E', align: a >= 0 ? 'left' : 'right'
      });
      chip(ctx, 'z ＝ ' + a + ' ＋ ' + b + 'i', 620, 150, 220, 46, 'rgba(232,135,74,.12)', '#E8874A', '#B0562E', 18, zA);
    }

    /* 模 */
    if (mA > 0.01) {
      line(ctx, ox, oy, zx, oy, '#9AA0C8', 2, [6, 6]);
      line(ctx, zx, oy, zx, zy, '#9AA0C8', 2, [6, 6]);
      txt(ctx, 'a ＝ ' + a, (ox + zx) / 2, oy + 20, { size: 12, color: '#6E7694', align: 'center', alpha: mA });
      txt(ctx, 'b ＝ ' + b, zx - 12, (oy + zy) / 2 + 4, { size: 12, color: '#6E7694', align: 'right', alpha: mA });
      var mod2 = a * a + b * b;
      txt(ctx, '|z| ＝ √(' + a + '²＋' + b + '²) ＝ √' + mod2 + ' ≈ ' + Math.sqrt(mod2).toFixed(2), 620, 224, {
        size: 14.5, weight: 700, color: '#B0562E', alpha: mA
      });
      txt(ctx, '模就是向量长度', 620, 252, { size: 11.5, color: '#8A8298', alpha: mA });
    }

    /* 共轭 */
    var cy2 = oy + b * u;
    if (cjA > 0.01) {
      line(ctx, ox - 4 * u, oy, ox + 4 * u, oy, 'rgba(74,127,224,' + 0.5 * cjA + ')', 2.5);
      circle(ctx, zx, cy2, 8, '#4A7FE0', '#FFFFFF', 2);
      txt(ctx, 'z̄(' + a + ', ' + (-b) + ')', zx + (a >= 0 ? 14 : -14), cy2 + (b >= 0 ? 18 : -12), {
        size: 13, weight: 700, color: '#2E5A8F', align: a >= 0 ? 'left' : 'right'
      });
      txt(ctx, '共轭 z̄ ＝ ' + a + ' － ' + b + 'i，关于实轴对称', 620, 288, { size: 12.5, color: '#2E5A8F', alpha: cjA });
    }

    /* 乘 i 旋转 */
    if (rotA > 0.01) {
      var cur = ang;
      var rx = ox + (a * Math.cos(cur) + b * Math.sin(cur)) * u;
      var ry = oy - (-a * Math.sin(cur) + b * Math.cos(cur)) * u;
      arrow(ctx, ox, oy, rx, ry, '#8A6FD1', 3, 11, rotA);
      circle(ctx, ox - b * u, oy - a * u, 7, '#8A6FD1', '#FFFFFF', 2);
      txt(ctx, 'z·i ＝ ' + (-b) + ' ＋ ' + a + 'i', ox - b * u + (b <= 0 ? 12 : -12), oy - a * u + (a >= 0 ? -12 : 18), {
        size: 13, weight: 700, color: '#6B5FA8', align: b <= 0 ? 'left' : 'right', alpha: seg(t, 23, 24)
      });
      txt(ctx, '乘 i ＝ 逆时针旋转 90°', 620, 326, { size: 13, weight: 700, color: '#6B5FA8', alpha: seg(t, 23, 24) });
    }

    motto(ctx, '实横虚纵定位置，模是长度乘 i 转弯', '#4A3A78');
  };
})();
