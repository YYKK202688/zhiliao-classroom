/* 初中篇追加：凸透镜成像 / 杠杆平衡 / 金属活动性 / 酸碱中和与 pH */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function ray(ctx, x1, y1, x2, y2, color, w, dash, alpha) {
    ctx.save();
    if (alpha != null) ctx.globalAlpha = alpha;
    line(ctx, x1, y1, x2, y2, color, w, dash);
    ctx.restore();
  }
  function extY(x1, y1, x2, y2, xT) {
    if (Math.abs(x2 - x1) < 0.001) return y1;
    return y1 + (xT - x1) * (y2 - y1) / (x2 - x1);
  }
  function lerpColor(c1, c2, k) {
    function ph(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
    var a = ph(c1), b = ph(c2);
    return 'rgb(' + Math.round(lerp(a[0], b[0], k)) + ',' + Math.round(lerp(a[1], b[1], k)) + ',' + Math.round(lerp(a[2], b[2], k)) + ')';
  }

  /* ---------- 凸透镜成像规律 ---------- */
  window.DRAW.lens = function (ctx, t, p) {
    bg(ctx, '#F5FAFF', '#E2ECFA');

    txt(ctx, '凸透镜成像规律', 44, 60, { size: 22, weight: 700, color: '#2E5A8F' });
    txt(ctx, '拖动滑杆移动物体，看像怎么变', 44, 88, { size: 13, color: '#6B87A0' });

    var f = 10, s = 6.5, lensX = 520, axisY = 290, hpx = 70, topY = axisY - hpx;
    var u = clamp(p.u || 34, 8, 40);
    var near = Math.abs(u - f) < 0.35;
    var v = f * u / (u - f);
    var m = v / u;
    var imgX = lensX + v * s;
    var drawH = clamp(m * hpx, -232, 232);
    var clamped = Math.abs(m * hpx) > 232;
    var imgTopY = axisY + drawH;
    var xo = lensX - u * s;

    /* 分区 */
    var zone = near ? 3 : (u < f ? 4 : (u > 2 * f + 0.2 ? 0 : (u < 2 * f - 0.2 ? 2 : 1)));
    var ZT = [
      ['倒立 · 缩小 · 实像', '应用：照相机', '#4A7FE0'],
      ['倒立 · 等大 · 实像', 'u ＝ 2f（分大小）', '#2F8F7A'],
      ['倒立 · 放大 · 实像', '应用：投影仪', '#D98A3D'],
      ['u ＝ f：不成像', '平行光射出', '#8A93A0'],
      ['正立 · 放大 · 虚像', '应用：放大镜', '#8A6FD1']
    ][zone];
    card(ctx, 610, 66, 310, 66);
    circle(ctx, 634, 90, 6, ZT[2], null, 0);
    txt(ctx, ZT[0], 650, 96, { size: 15.5, weight: 700, color: ZT[2] });
    txt(ctx, ZT[1], 650, 120, { size: 12.5, color: '#7A8698' });

    /* 光轴与刻度 */
    line(ctx, 40, axisY, 930, axisY, '#A9BDD8', 2.5);
    ctx.save();
    ctx.strokeStyle = 'rgba(140,170,200,.4)';
    ctx.lineWidth = 1.5;
    for (var hx = 60; hx < 920; hx += 34) {
      ctx.beginPath(); ctx.moveTo(hx, axisY + 3); ctx.lineTo(hx - 9, axisY + 13); ctx.stroke();
    }
    ctx.restore();
    [[-2 * f, '2F'], [-f, 'F'], [f, 'F'], [2 * f, '2F']].forEach(function (mk) {
      var mx = lensX + mk[0] * s;
      circle(ctx, mx, axisY, 4.5, '#FFFFFF', '#4A7FE0', 2);
      txt(ctx, mk[1], mx, axisY + 24, { size: 12, weight: 700, color: '#4A7FE0', align: 'center' });
    });

    /* 透镜 */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lensX, axisY - 88);
    ctx.quadraticCurveTo(lensX + 26, axisY, lensX, axisY + 88);
    ctx.quadraticCurveTo(lensX - 26, axisY, lensX, axisY - 88);
    ctx.closePath();
    ctx.fillStyle = 'rgba(110,160,225,.16)';
    ctx.fill();
    ctx.strokeStyle = '#7FA8DC';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    /* 物体（蜡烛） */
    var objA = seg(t, 0.5, 2);
    ctx.save();
    if (objA < 1) { ctx.globalAlpha = objA; }
    arrow(ctx, xo, axisY - 5, xo, topY, '#E8734A', 4, 12);
    ctx.save();
    ctx.shadowColor = 'rgba(240,160,90,.7)';
    ctx.shadowBlur = 12;
    circle(ctx, xo, topY - 9, 6, '#F5B04A', null, 0);
    ctx.restore();
    ctx.restore();
    txt(ctx, 'u = ' + (Math.round(u * 10) / 10), xo, axisY + 44, { size: 12.5, weight: 600, color: '#B0562E', align: 'center' });
    txt(ctx, '物体', xo, topY - 20, { size: 12, color: '#B0562E', align: 'center' });

    /* 光线 */
    var rA1 = seg(t, 2, 3.4), rA2 = seg(t, 3.2, 4.6), rB = seg(t, 4.4, 5.8);
    if (rA1 > 0) ray(ctx, xo, topY, lerp(xo, lensX, rA1), topY, '#E8A13D', 2.5, null, 0.95);
    if (!near) {
      var fpx = lensX + f * s;
      if (rA2 > 0) {
        if (v > 0) {
          var endX = imgX, endY = imgTopY;
          if (rA2 < 1) { endX = lerp(lensX, imgX, rA2); endY = extY(lensX, topY, fpx, axisY, endX); }
          ray(ctx, lensX, topY, endX, endY, '#E8A13D', 2.5, null, 0.95);
        } else {
          var fy = extY(lensX, topY, fpx, axisY, 950);
          if (fy > 540) fy = 540;
          var fxEnd = lensX + (950 - lensX) * rA2;
          ray(ctx, lensX, topY, fxEnd, extY(lensX, topY, fpx, axisY, fxEnd), '#E8A13D', 2.5, null, 0.95);
          if (rA2 >= 1) ray(ctx, lensX, topY, imgX, imgTopY, '#E8A13D', 2, [6, 6], 0.75);
        }
      }
      if (rB > 0) {
        var slope = (axisY - topY) / (lensX - xo);
        if (v > 0) {
          var bX = lerp(xo, imgX, rB);
          ray(ctx, xo, topY, bX, topY + (bX - xo) * slope, '#5B8FD0', 2.5, null, 0.95);
        } else {
          var bx = lerp(xo, 700, rB);
          var by = topY + (bx - xo) * slope;
          if (by > 540) { by = 540; bx = xo + (540 - topY) / slope; }
          ray(ctx, xo, topY, bx, by, '#5B8FD0', 2.5, null, 0.95);
          if (rB >= 1) ray(ctx, lensX, axisY, imgX, imgTopY, '#5B8FD0', 2, [6, 6], 0.75);
        }
      }
    } else {
      if (rA2 > 0) ray(ctx, lensX, topY, lerp(lensX, 940, rA2), topY, '#E8A13D', 2.5, null, 0.95);
      if (rB > 0) {
        var slope2 = (axisY - topY) / (lensX - xo);
        var bx2 = lerp(xo, xo + 240, rB);
        var by2 = topY + (bx2 - xo) * slope2;
        if (by2 > 540) { by2 = 540; bx2 = xo + (540 - topY) / slope2; }
        ray(ctx, xo, topY, bx2, by2, '#5B8FD0', 2.5, null, 0.95);
      }
      txt(ctx, '两束光平行射出 —— 屏上什么都没有', 700, 250, { size: 13, weight: 600, color: '#8A93A0', align: 'center', alpha: seg(t, 5, 7) });
    }

    /* 像 */
    if (!near) {
      var imgA = seg(t, 5.5, 7);
      if (imgA > 0) {
        ctx.save();
        ctx.globalAlpha = imgA;
        var dash = v < 0 ? [7, 5] : null;
        ctx.save();
        if (dash) ctx.setLineDash(dash);
        line(ctx, imgX, axisY, imgX, imgTopY, '#2F9B6B', 4);
        ctx.restore();
        var d = drawH > 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(imgX, imgTopY);
        ctx.lineTo(imgX - 8, imgTopY - 12 * d);
        ctx.lineTo(imgX + 8, imgTopY - 12 * d);
        ctx.closePath();
        ctx.fillStyle = '#2F9B6B';
        ctx.fill();
        txt(ctx, v < 0 ? '虚像' : '实像', imgX + 30, (axisY + imgTopY) / 2 + 5, { size: 13, weight: 700, color: '#2F9B6B' });
        txt(ctx, 'v = ' + (Math.round(v * 10) / 10), imgX, axisY + 44, { size: 12.5, weight: 600, color: '#2F7B54', align: 'center' });
        if (clamped) txt(ctx, '像特别大！', imgX - 10, imgTopY + (d > 0 ? -6 : 16), { size: 12, weight: 700, color: '#C24A38', align: 'right' });
        ctx.restore();
      }
    }

    /* 口诀 */
    card(ctx, 44, 428, 320, 78);
    txt(ctx, '口诀', 66, 454, { size: 11.5, color: '#8AA06B' });
    txt(ctx, '一倍焦距分虚实，二倍焦距分大小', 66, 478, { size: 14, weight: 700, color: '#2E5A8F' });
    txt(ctx, '物近像远像变大（实像）', 66, 500, { size: 14, weight: 700, color: '#B0562E' });
    if (v < 0 && imgX < 30) {
      txt(ctx, '虚像太远，跑出画面啦', 380, 200, { size: 13, weight: 600, color: '#8A6FD1', align: 'center', alpha: seg(t, 5.5, 7) });
    }
  };

  /* ---------- 杠杆平衡条件 ---------- */
  window.DRAW.lever = function (ctx, t, p) {
    bg(ctx, '#FFFBF3', '#F3E9D8');

    txt(ctx, '杠杆平衡条件', 44, 60, { size: 22, weight: 700, color: '#8A5527' });
    txt(ctx, '挪动钩码个数和距离，看跷跷板怎么动', 44, 88, { size: 13, color: '#9A8465' });

    var n1 = clamp(Math.round(p.n1 || 3), 1, 6);
    var d1 = clamp(Math.round(p.d1 || 4), 1, 6);
    var n2 = 4, d2 = 3;
    var torL = n1 * d1, torR = n2 * d2, diff = torL - torR;

    if (window.DRAW._la == null) window.DRAW._la = 0;
    var targetA = clamp(diff, -8, 8) * 0.02;
    window.DRAW._la += (targetA - window.DRAW._la) * 0.14;
    var a = window.DRAW._la;

    var fx = 480, fy = 322, tick = 40;
    var cosA = Math.cos(a), sinA = Math.sin(a);
    function attachPt(dx) {
      return [fx + dx * cosA + 9 * sinA, fy + dx * sinA - 9 * cosA];
    }

    /* 支架 */
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,50,.18)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    circle(ctx, fx, fy + 96, 62, 'rgba(210,190,160,.35)', null, 0);
    ctx.restore();
    poly(ctx, [[fx - 36, fy + 78], [fx + 36, fy + 78], [fx, fy - 4]], '#C9803F', '#A86428', 2.5);
    rr(ctx, fx - 86, fy + 78, 172, 14, 7);
    ctx.fillStyle = '#B07038';
    ctx.fill();

    /* 横梁 */
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(a);
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,50,.2)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    rr(ctx, -268, -9, 536, 18, 9);
    ctx.fillStyle = Math.abs(diff) < 0.01 ? '#E7F5EC' : '#F5E3C8';
    ctx.fill();
    ctx.strokeStyle = Math.abs(diff) < 0.01 ? '#3FA06B' : '#C9A05A';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
    for (var ti = 1; ti <= 6; ti++) {
      [[-1, ''], [1, '']].forEach(function (sd) {
        var tx = sd[0] * ti * tick;
        line(ctx, tx, -9, tx, 9, '#B99755', 2);
        txt(ctx, String(ti), tx, 30, { size: 11, color: '#A88A55', align: 'center' });
      });
    }
    circle(ctx, 0, 0, 5, '#8A5527', null, 0);
    ctx.restore();

    /* 两侧钩码 */
    function side(dx, n, color) {
      var pt = attachPt(dx);
      line(ctx, pt[0], pt[1], pt[0], pt[1] + 26, '#8A8070', 2);
      for (var bi = 0; bi < n; bi++) {
        ctx.save();
        ctx.shadowColor = 'rgba(120,80,50,.14)';
        ctx.shadowBlur = 8;
        rr(ctx, pt[0] - 17, pt[1] + 28 + bi * 19, 34, 16, 5);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.restore();
      }
    }
    side(-d1 * tick, n1, '#5B8FD0');
    side(d2 * tick, n2, '#F0A05A');

    /* 平衡状态 */
    if (Math.abs(diff) < 0.01) {
      ctx.save();
      ctx.shadowColor = 'rgba(63,160,107,.6)';
      ctx.shadowBlur = 16;
      circle(ctx, fx, fy - 22, 15, 'rgba(63,160,107,.16)', '#3FA06B', 2.5);
      ctx.restore();
      txt(ctx, '✓', fx, fy - 16, { size: 17, weight: 700, color: '#2F8F5B', align: 'center' });
    } else {
      var sinkL = diff > 0;
      txt(ctx, sinkL ? '左边沉 ↓' : '右边沉 ↓', fx, fy - 30, { size: 15, weight: 700, color: sinkL ? '#3E7ABF' : '#D9822B', align: 'center', alpha: 0.6 + 0.4 * Math.sin(t * 5) });
    }

    /* 卡片 */
    card(ctx, 56, 438, 300, 74);
    txt(ctx, '左边：' + n1 + ' 个 × ' + d1 + ' 格', 76, 464, { size: 13, color: '#A08860' });
    txt(ctx, '乘积 ＝ ' + torL, 76, 496, { size: 21, weight: 700, color: '#3E7ABF' });
    card(ctx, 380, 438, 200, 74);
    var bal = Math.abs(diff) < 0.01;
    txt(ctx, bal ? '平衡 ✓' : (diff > 0 ? '左边沉' : '右边沉'), 480, 482, { size: 19, weight: 700, color: bal ? '#2F8F5B' : '#C9702E', align: 'center' });
    card(ctx, 604, 438, 300, 74);
    txt(ctx, '右边：' + n2 + ' 个 × ' + d2 + ' 格', 624, 464, { size: 13, color: '#A08860' });
    txt(ctx, '乘积 ＝ ' + torR, 624, 496, { size: 21, weight: 700, color: '#D9822B' });

    card(ctx, 610, 96, 310, 84);
    txt(ctx, '口诀', 632, 122, { size: 11.5, color: '#A08860' });
    txt(ctx, '动力×动力臂＝阻力×阻力臂', 632, 148, { size: 14.5, weight: 700, color: '#8A5527' });
    txt(ctx, '乘积大的一边往下沉', 632, 170, { size: 13.5, weight: 600, color: '#B0562E' });
  };

  /* ---------- 金属活动性顺序 ---------- */
  window.DRAW.activity = function (ctx, t) {
    bg(ctx, '#FBF7EF', '#EFE6D6');

    txt(ctx, '金属活动性顺序', 44, 56, { size: 22, weight: 700, color: '#8A5527' });
    txt(ctx, '越靠前越活泼，越靠后越稳定', 44, 84, { size: 13.5, color: '#9A8465' });

    var ELS = ['K', 'Ca', 'Na', 'Mg', 'Al', 'Zn', 'Fe', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au'];
    var CNS = ['钾', '钙', '钠', '镁', '铝', '锌', '铁', '锡', '铅', '氢', '铜', '汞', '银', '铂', '金'];
    var ladA = 1 - 0.72 * ease(seg(t, 11, 13.5));
    var expA = ease(seg(t, 11, 13.5));

    ctx.save();
    ctx.globalAlpha = ladA;
    for (var i = 0; i < 15; i++) {
      var x = 34 + i * 61.5, y = 100 + i * 16.5;
      var k = i / 14;
      var col = lerpColor('#D95440', '#4A7FD0', k);
      var hot = (i === 0 && t > 4.5) || (i === 14 && t > 7);
      ctx.save();
      if (hot) { ctx.shadowColor = col; ctx.shadowBlur = 14; }
      rr(ctx, x, y, 56, 46, 10);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      if (i === 9) {
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#D98A3D';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      ctx.restore();
      txt(ctx, ELS[i], x + 28, y + 20, { size: 15, weight: 700, color: col, align: 'center' });
      txt(ctx, CNS[i], x + 28, y + 38, { size: 10, color: '#8A7A62', align: 'center' });
      if (i === 0 && t > 5) txt(ctx, '最活泼！', x + 28, y - 8, { size: 11, weight: 700, color: '#D95440', align: 'center', alpha: seg(t, 5, 6) });
      if (i === 14 && t > 7.5) txt(ctx, '最稳定', x + 28, y + 60, { size: 11, weight: 700, color: '#4A7FD0', align: 'center', alpha: seg(t, 7.5, 8.5) });
      if (i === 9) txt(ctx, '分界线', x + 28, y - 8, { size: 10.5, weight: 700, color: '#D98A3D', align: 'center', alpha: ladA });
    }
    var arrA = ladA * seg(t, 3, 5);
    if (arrA > 0) {
      ctx.save();
      ctx.globalAlpha = arrA;
      arrow(ctx, 44, 388, 900, 388, '#B0846A', 4.5, 13);
      txt(ctx, '活动性：强', 44, 412, { size: 12.5, weight: 700, color: '#D95440' });
      txt(ctx, '弱', 880, 412, { size: 12.5, weight: 700, color: '#4A7FD0' });
      ctx.restore();
    }
    ctx.restore();

    if (t > 8.5 && t < 12) {
      ctx.save();
      ctx.globalAlpha = seg(t, 8.5, 9.5) * (1 - seg(t, 11, 12));
      rr(ctx, 180, 420, 600, 46, 23);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = '#D9A53D';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, '排在前面的金属，能把排在后面的从盐溶液里“挤”出来', 480, 450, { size: 15, weight: 700, color: '#8A5527', align: 'center' });
      ctx.restore();
    }

    /* 实验① 铁换铜 */
    if (expA > 0.01) {
      ctx.save();
      ctx.globalAlpha = expA;
      ctx.translate(0, (1 - expA) * 30);
      txt(ctx, '① 前排换后排', 96, 216, { size: 14, weight: 700, color: '#4E7A3A' });
      txt(ctx, '铁 → 硫酸铜溶液', 96, 238, { size: 12.5, color: '#5A7A5C' });
      line(ctx, 122, 276, 122, 470, '#7A8794', 3);
      line(ctx, 402, 276, 402, 470, '#7A8794', 3);
      line(ctx, 122, 470, 402, 470, '#7A8794', 3);
      var sol = lerpColor('#6FB7E0', '#A9C98F', ease(seg(t, 13, 18)));
      ctx.save();
      ctx.globalAlpha = 0.85;
      rr(ctx, 126, 304, 272, 162, 4);
      ctx.fillStyle = sol;
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.ellipse(262, 306, 136, 7, 0, 0, TAU);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.fill();
      /* 铁钉 */
      rr(ctx, 236, 248, 30, 14, 5);
      ctx.fillStyle = '#7E8994';
      ctx.fill();
      rr(ctx, 242, 258, 18, 116, 5);
      ctx.fillStyle = '#98A2AC';
      ctx.fill();
      ctx.strokeStyle = '#7E8994';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      var hCu = 104 * ease(seg(t, 14, 18));
      if (hCu > 2) {
        ctx.save();
        ctx.shadowColor = 'rgba(192,57,43,.4)';
        ctx.shadowBlur = 10;
        rr(ctx, 242, 374 - hCu, 18, hCu, 5);
        ctx.fillStyle = '#C0392B';
        ctx.fill();
        ctx.restore();
      }
      if (t > 14 && t < 18) {
        for (var bb = 0; bb < 4; bb++) {
          var bt = (t * 0.7 + bb * 0.25) % 1;
          circle(ctx, 200 + rnd(bb) * 180, 460 - bt * 140, 2.5, 'rgba(255,255,255,.55)', null, 0);
        }
      }
      rr(ctx, 96, 486, 320, 42, 12);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = '#3FA06B';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, 'Fe ＋ CuSO₄ → FeSO₄ ＋ Cu', 100, 514, { size: 15, weight: 700, color: '#2F7B54' });

      /* 实验② 铜不换铁 */
      txt(ctx, '② 反例：排在后面', 536, 216, { size: 14, weight: 700, color: '#A05038' });
      txt(ctx, '铜 → 硫酸亚铁溶液', 536, 238, { size: 12.5, color: '#8A7A5C' });
      line(ctx, 562, 276, 562, 470, '#7A8794', 3);
      line(ctx, 842, 276, 842, 470, '#7A8794', 3);
      line(ctx, 562, 470, 842, 470, '#7A8794', 3);
      ctx.save();
      ctx.globalAlpha = 0.85;
      rr(ctx, 566, 304, 272, 162, 4);
      ctx.fillStyle = '#A9C98F';
      ctx.fill();
      ctx.restore();
      ctx.beginPath();
      ctx.ellipse(702, 306, 136, 7, 0, 0, TAU);
      ctx.fillStyle = 'rgba(255,255,255,.35)';
      ctx.fill();
      rr(ctx, 696, 248, 26, 12, 5);
      ctx.fillStyle = '#C0392B';
      ctx.fill();
      rr(ctx, 702, 256, 14, 118, 4);
      ctx.fillStyle = '#C0392B';
      ctx.fill();
      if (t > 19) {
        var sa = seg(t, 19, 20);
        ctx.save();
        ctx.globalAlpha = sa;
        ctx.strokeStyle = '#D95040';
        ctx.lineWidth = 4;
        circle(ctx, 702, 380, 34, 'rgba(255,255,255,.75)', '#D95040', 4);
        ctx.beginPath();
        ctx.moveTo(682, 360); ctx.lineTo(722, 400);
        ctx.moveTo(722, 360); ctx.lineTo(682, 400);
        ctx.stroke();
        txt(ctx, '不反应', 702, 432, { size: 13, weight: 700, color: '#C0392B', align: 'center' });
        ctx.restore();
      }
      rr(ctx, 436, 486, 420, 42, 12);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = '#C07040';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, 'Cu ＋ FeSO₄ → 不反应 ✗', 440, 514, { size: 15, weight: 700, color: '#A05038' });
      ctx.restore();
    }

    /* 口诀横幅 */
    if (t > 22.5) {
      var ka = ease(seg(t, 22.5, 24));
      ctx.save();
      ctx.globalAlpha = ka;
      rr(ctx, 100, 96, 760, 96, 20);
      ctx.fillStyle = 'rgba(255,253,248,.97)';
      ctx.fill();
      ctx.strokeStyle = '#D9A53D';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      txt(ctx, '钾钙钠镁铝，锌铁锡铅氢，铜汞银铂金', 480, 138, { size: 21, weight: 700, color: '#B0562E', align: 'center' });
      txt(ctx, '前排换后排，氢前换酸', 480, 170, { size: 16, weight: 700, color: '#4E7A3A', align: 'center' });
      ctx.restore();
    }
  };

  /* ---------- 酸碱中和与 pH ---------- */
  var PAL = [
    [0, 217, 64, 54], [3, 232, 112, 63], [5, 240, 181, 74],
    [7, 92, 184, 92], [9, 78, 155, 216], [11, 74, 95, 196], [14, 122, 79, 184]
  ];
  function pHColor(v) {
    v = clamp(v, 0, 14);
    for (var i = 0; i < PAL.length - 1; i++) {
      if (v <= PAL[i + 1][0]) {
        var k = (v - PAL[i][0]) / (PAL[i + 1][0] - PAL[i][0]);
        return 'rgb(' + Math.round(lerp(PAL[i][1], PAL[i + 1][1], k)) + ',' + Math.round(lerp(PAL[i][2], PAL[i + 1][2], k)) + ',' + Math.round(lerp(PAL[i][3], PAL[i + 1][3], k)) + ')';
      }
    }
    return 'rgb(122,79,184)';
  }

  window.DRAW.ph = function (ctx, t, p) {
    bg(ctx, '#F7FAFF', '#E6EEF8');

    txt(ctx, '酸碱中和与 pH', 44, 60, { size: 22, weight: 700, color: '#2E5A8F' });
    txt(ctx, '一滴一滴加碱，看 pH 怎么走', 44, 88, { size: 13, color: '#6B87A0' });

    var add = clamp(p.add || 0, 0, 16);
    var pH = add < 10 ? 1 + 6 * (add / 10) : 7 + 6 * clamp((add - 10) / 6, 0, 1);
    var neut = Math.abs(pH - 7) < 0.25;

    /* 滴管 */
    rr(ctx, 296, 88, 30, 92, 8);
    ctx.fillStyle = 'rgba(222,233,244,.9)';
    ctx.fill();
    ctx.strokeStyle = '#7FA8DC';
    ctx.lineWidth = 2;
    ctx.stroke();
    poly(ctx, [[301, 180], [321, 180], [311, 196]], 'rgba(222,233,244,.9)', '#7FA8DC', 2);
    txt(ctx, 'NaOH 溶液', 311, 78, { size: 11.5, weight: 600, color: '#4A6FA8', align: 'center' });
    var dropping = (t > 3.2 && t < 10.8) || (t > 15.2 && t < 20.8);
    if (dropping) {
      var dt = t % 1.3;
      if (dt < 0.3) circle(ctx, 311, 200 + (dt / 0.3) * 44, 5.5, '#4E7FD0', null, 0);
    }

    /* 烧杯 */
    line(ctx, 88, 214, 88, 470, '#7A8794', 3);
    line(ctx, 352, 214, 352, 470, '#7A8794', 3);
    line(ctx, 88, 470, 352, 470, '#7A8794', 3);
    ctx.save();
    ctx.globalAlpha = 0.88;
    rr(ctx, 92, 248, 256, 218, 4);
    ctx.fillStyle = pHColor(pH);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.ellipse(220, 250, 128, 7, 0, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,.35)';
    ctx.fill();

    /* 离子 */
    var nH = Math.max(0, Math.round((7 - pH) * 2.6));
    var nOH = Math.max(0, Math.round((pH - 7) * 2.2));
    var nNa = Math.round(add * 0.75), nCl = 12;
    function ionDot(k, color, r) {
      var ix = 104 + rnd(k) * 226, iy = 262 + rnd(k + 31.7) * 190;
      circle(ctx, ix, iy, r || 4, color, null, 0);
    }
    for (var ih = 0; ih < nH; ih++) ionDot(ih * 3.1, '#D94838');
    for (var io = 0; io < nOH; io++) ionDot(200 + io * 3.1, '#3E6FC8');
    for (var ina = 0; ina < nNa; ina++) ionDot(400 + ina * 3.3, '#9AA3AD');
    for (var icl = 0; icl < nCl; icl++) ionDot(600 + icl * 3.3, '#7FA88F');

    if (neut && t > 9) {
      ctx.save();
      ctx.shadowColor = 'rgba(63,160,107,.7)';
      ctx.shadowBlur = 14;
      circle(ctx, 220, 360, 13 + 3 * Math.sin(t * 5), 'rgba(63,160,107,.2)', '#3FA06B', 2.5);
      ctx.restore();
      txt(ctx, '恰好中和！', 220, 336, { size: 14, weight: 700, color: '#2F8F5B', align: 'center' });
    }

    /* 图例 */
    var LEG = [['H⁺', '#D94838'], ['OH⁻', '#3E6FC8'], ['Na⁺', '#9AA3AD'], ['Cl⁻', '#7FA88F']];
    LEG.forEach(function (lg, li) {
      var lx = 96 + li * 66;
      circle(ctx, lx, 494, 5, lg[1], null, 0);
      txt(ctx, lg[0], lx + 12, 499, { size: 12, color: '#5A6B7A' });
    });

    /* 中间卡片 */
    card(ctx, 380, 288, 238, 84);
    txt(ctx, '酸 ＋ 碱 → 盐 ＋ 水', 400, 318, { size: 15.5, weight: 700, color: '#2E5A8F', alpha: seg(t, 2, 4) });
    txt(ctx, 'HCl ＋ NaOH → NaCl ＋ H₂O', 400, 350, { size: 13.5, weight: 600, color: '#5A7A9A', alpha: seg(t, 11, 13) });
    card(ctx, 380, 388, 238, 74);
    txt(ctx, '口诀', 400, 410, { size: 11.5, color: '#8AA0B5' });
    txt(ctx, '7 是分界线', 400, 434, { size: 15, weight: 700, color: '#2F8F5B' });
    txt(ctx, '小于 7 是酸，大于 7 是碱', 400, 456, { size: 12.5, color: '#5A7A9A' });

    /* pH 标尺 */
    var bx = 640, bw = 54, by0 = 84, bh = 386;
    for (var sj = 0; sj < 14; sj++) {
      ctx.save();
      ctx.globalAlpha = 0.92;
      rr(ctx, bx, by0 + sj * (bh / 14), bw, bh / 14 + 1, 0);
      ctx.fillStyle = pHColor(13 - sj + 0.5);
      ctx.fill();
      ctx.restore();
    }
    rr(ctx, bx, by0, bw, bh, 8);
    ctx.strokeStyle = 'rgba(90,110,140,.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (var nv = 0; nv <= 14; nv += 2) {
      var ny = by0 + (14 - nv) / 14 * bh;
      txt(ctx, String(nv), bx - 8, ny + 4, { size: 11, color: '#8A93A0', align: 'right' });
    }
    var yM = by0 + (14 - pH) / 14 * bh;
    arrow(ctx, 712, yM, 698, yM, '#2B3A4A', 3, 9);
    txt(ctx, 'pH = ' + (Math.round(pH * 10) / 10).toFixed(1), 722, yM + 6, { size: 17, weight: 700, color: '#2B3A4A' });
    txt(ctx, '酸性', 806, by0 + (14 - 2.5) / 14 * bh + 4, { size: 12.5, weight: 600, color: '#B0562E' });
    txt(ctx, '中性', 806, by0 + (14 - 7) / 14 * bh + 4, { size: 12.5, weight: 600, color: '#2F8F5B' });
    txt(ctx, '碱性', 806, by0 + (14 - 11.5) / 14 * bh + 4, { size: 12.5, weight: 600, color: '#4A6FA8' });
    if (neut) {
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 6);
      ctx.strokeStyle = '#3FA06B';
      ctx.lineWidth = 3;
      circle(ctx, bx + bw / 2, yM, 15, null, '#3FA06B', 3);
      ctx.restore();
    }
    txt(ctx, add > 10.1 ? '碱过量' : (add < 9.9 ? '酸剩余' : '正好中和'), bx + 8, by0 - 12, { size: 12.5, weight: 700, color: '#5A7A9A' });
  };
})();
