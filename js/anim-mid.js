/* 初中篇动画：光的反射 / 勾股定理 / 质量守恒 / 光合作用 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 5. 光的反射 ---------- */
  window.DRAW.reflect = function (ctx, t, p) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0A1121');
    g.addColorStop(1, '#131E32');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = 'rgba(120,170,220,.06)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    ctx.restore();

    txt(ctx, '光的反射：两角永远相等', 46, 70, { size: 23, weight: 700, color: '#DCE9F7' });
    txt(ctx, '入射光线、反射光线和法线在同一平面内', 46, 98, { size: 13, color: 'rgba(190,212,235,.72)' });

    var O = { x: 470, y: 372 };
    var deg = clamp(p.angle == null ? 45 : p.angle, 5, 80);
    var th = (deg * Math.PI) / 180;
    var L = 292;

    ctx.save();
    ctx.shadowColor = 'rgba(140,220,255,.65)';
    ctx.shadowBlur = 22;
    var mg = ctx.createLinearGradient(90, 0, 870, 0);
    mg.addColorStop(0, 'rgba(140,185,225,.22)');
    mg.addColorStop(0.5, 'rgba(226,244,255,.95)');
    mg.addColorStop(1, 'rgba(140,185,225,.22)');
    line(ctx, 96, O.y, 862, O.y, mg, 5);
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(150,190,225,.30)';
    ctx.lineWidth = 2;
    for (var hx = 108; hx < 850; hx += 22) {
      ctx.beginPath();
      ctx.moveTo(hx, O.y + 5);
      ctx.lineTo(hx - 15, O.y + 26);
      ctx.stroke();
    }
    ctx.restore();
    txt(ctx, '平面镜', 852, O.y + 52, { size: 13, color: 'rgba(190,215,240,.6)', align: 'right' });

    line(ctx, O.x, O.y, O.x, O.y - 322, 'rgba(200,220,240,.4)', 2, [8, 8]);
    txt(ctx, '法线', O.x + 12, O.y - 306, { size: 13, color: 'rgba(200,220,240,.68)' });

    var k = ease(seg(t, 2, 5));
    var ix = O.x - L * Math.sin(th), iy = O.y - L * Math.cos(th);
    var rx = O.x + L * Math.sin(th), ry = iy;

    arrow(ctx, ix, iy, lerp(ix, O.x, k), lerp(iy, O.y, k), '#FFD166', 3, 13, 'rgba(255,209,102,.9)');
    arrow(ctx, O.x, O.y, lerp(O.x, rx, k), lerp(O.y, ry, k), '#6FE3C4', 3, 13, 'rgba(111,227,196,.9)');

    ctx.save();
    ctx.shadowColor = 'rgba(255,255,255,.8)';
    ctx.shadowBlur = 18;
    circle(ctx, O.x, O.y, 6, '#FFFFFF');
    ctx.restore();

    ctx.save();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,209,102,.75)';
    ctx.beginPath();
    ctx.arc(O.x, O.y, 74, -Math.PI / 2 - th, -Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(111,227,196,.75)';
    ctx.beginPath();
    ctx.arc(O.x, O.y, 74, -Math.PI / 2, -Math.PI / 2 + th);
    ctx.stroke();
    ctx.restore();

    var m1 = -Math.PI / 2 - th / 2, m2 = -Math.PI / 2 + th / 2;
    txt(ctx, 'θ₁', O.x + 96 * Math.cos(m1), O.y + 96 * Math.sin(m1) + 5, {
      size: 15, color: '#FFD166', align: 'center', weight: 700
    });
    txt(ctx, 'θ₂', O.x + 130 * Math.cos(m2), O.y + 130 * Math.sin(m2) + 5, {
      size: 15, color: '#6FE3C4', align: 'center', weight: 700
    });
    txt(ctx, 'θ₁ ＝ θ₂ ＝ ' + deg + '°', 46, 142, {
      size: 21, color: '#FFD166', weight: 700
    });

    txt(ctx, '入射光线', ix + 8, iy - 18, { size: 12.5, color: 'rgba(255,209,102,.9)' });
    txt(ctx, '反射光线', rx - 8, ry - 18, { size: 12.5, color: 'rgba(111,227,196,.9)', align: 'right' });

    txt(ctx, '① 三线共面     ② 法线两侧     ③ 反射角 = 入射角', 480, 508, {
      size: 16, color: 'rgba(214,232,246,.85)', align: 'center'
    });
  };

  /* ---------- 6. 勾股定理 ---------- */
  window.DRAW.pyth = function (ctx, t) {
    bg(ctx, '#FFFCF6', '#F7EAD7');

    txt(ctx, '勾三股四弦五', 52, 70, { size: 23, weight: 700, color: '#8A4E2E' });
    txt(ctx, '两个小正方形的面积，正好拼成大正方形', 52, 98, { size: 13, color: '#A98164' });

    var s = 26;
    var P = { x: 300, y: 330 }, Q = { x: 378, y: 330 }, R = { x: 300, y: 226 };

    var triA = ease(seg(t, 0, 2));
    if (triA > 0.01) {
      ctx.save();
      ctx.globalAlpha = triA;
      poly(ctx, [[P.x, P.y], [Q.x, Q.y], [R.x, R.y]], 'rgba(232,115,74,.12)', '#E8734A', 3);
      ctx.strokeStyle = '#C26740';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(P.x + 18, P.y);
      ctx.lineTo(P.x + 18, P.y - 18);
      ctx.lineTo(P.x, P.y - 18);
      ctx.stroke();
      ctx.restore();
    }

    function cells(ox, oy, ux, uy, count, progress, color) {
      for (var i = 0; i < count; i++) {
        for (var j = 0; j < count; j++) {
          var idx = i * count + j;
          var a = clamp(progress * (count * count) - idx, 0, 1);
          if (a <= 0.01) continue;
          var x = ox + ux[0] * i * s + uy[0] * j * s;
          var y = oy + ux[1] * i * s + uy[1] * j * s;
          ctx.save();
          ctx.globalAlpha = a;
          poly(ctx, [
            [x, y],
            [x + ux[0] * s, y + ux[1] * s],
            [x + ux[0] * s + uy[0] * s, y + ux[1] * s + uy[1] * s],
            [x + uy[0] * s, y + uy[1] * s]
          ], color, 'rgba(255,255,255,.7)', 1.5);
          ctx.restore();
        }
      }
    }

    var pA = ease(seg(t, 3, 7));
    if (pA > 0.01) {
      ctx.save();
      ctx.globalAlpha = pA;
      poly(ctx, [[P.x, P.y], [Q.x, Q.y], [Q.x, Q.y + 78], [P.x, P.y + 78]], 'rgba(232,115,74,.08)', 'rgba(232,115,74,.5)', 2);
      ctx.restore();
      cells(P.x, P.y, [1, 0], [0, 1], 3, pA, 'rgba(232,115,74,.22)');
      txt(ctx, '9', (P.x + Q.x) / 2, P.y + 48, { size: 20, weight: 700, color: '#B0562E', align: 'center', alpha: pA });
      txt(ctx, 'a²', (P.x + Q.x) / 2, P.y + 98, { size: 13, color: '#B0562E', align: 'center', alpha: pA });
    }

    var pB = ease(seg(t, 7, 11));
    if (pB > 0.01) {
      ctx.save();
      ctx.globalAlpha = pB;
      poly(ctx, [[P.x, P.y], [P.x, R.y], [P.x - 104, R.y], [P.x - 104, P.y]], 'rgba(47,143,122,.08)', 'rgba(47,143,122,.5)', 2);
      ctx.restore();
      cells(P.x, P.y, [0, -1], [-1, 0], 4, pB, 'rgba(47,143,122,.20)');
      txt(ctx, '16', P.x - 52, P.y - 52, { size: 20, weight: 700, color: '#25735F', align: 'center', alpha: pB });
      txt(ctx, 'b²', P.x - 52, R.y - 14, { size: 13, color: '#25735F', align: 'center', alpha: pB });
    }

    var pC = ease(seg(t, 11, 17));
    if (pC > 0.01) {
      var ux = [0.6, 0.8];
      var uy = [0.8, -0.6];
      ctx.save();
      ctx.globalAlpha = pC;
      poly(ctx, [
        [Q.x, Q.y],
        [Q.x + uy[0] * 130, Q.y + uy[1] * 130],
        [R.x + uy[0] * 130, R.y + uy[1] * 130],
        [R.x, R.y]
      ], 'rgba(74,127,224,.08)', 'rgba(74,127,224,.55)', 2);
      ctx.restore();
      cells(R.x, R.y, ux, uy, 5, pC, 'rgba(74,127,224,.18)');
      txt(ctx, '25', 388, 206, { size: 20, weight: 700, color: '#2C5AA8', align: 'center', alpha: pC });
      txt(ctx, 'c²', 440, 300, { size: 14, color: '#2C5AA8', align: 'center', alpha: pC });
    }

    // 三角形覆描，保证边线清楚
    ctx.save();
    ctx.globalAlpha = 0.95 * triA;
    poly(ctx, [[P.x, P.y], [Q.x, Q.y], [R.x, R.y]], null, '#D95E36', 3);
    ctx.restore();

    var eA = ease(seg(t, 18, 20));
    if (eA > 0.01) {
      ctx.save();
      ctx.globalAlpha = eA;
      card(ctx, 620, 120, 306, 132);
      txt(ctx, 'a² + b² = c²', 773, 172, { size: 30, weight: 700, color: '#3A322C', align: 'center' });
      txt(ctx, '9 + 16 = 25', 773, 214, { size: 20, weight: 700, color: '#E8734A', align: 'center' });
      ctx.restore();
    }

    var tipA = ease(seg(t, 22, 24));
    if (tipA > 0.01) {
      txt(ctx, '只要三角形有一个直角，三边就满足这个关系', 480, 470, {
        size: 15, color: '#8A6A52', align: 'center', alpha: tipA
      });
    }
  };

  /* ---------- 7. 质量守恒定律 ---------- */
  window.DRAW.reaction = function (ctx, t) {
    bg(ctx, '#F8F6FF', '#EAE4FA');

    txt(ctx, '化学反应：原子重新组合，一个都不少', 44, 62, { size: 23, weight: 700, color: '#453A78' });
    txt(ctx, '分子拆开、原子重组，所以反应前后质量相等', 44, 90, { size: 13, color: '#7B72A3' });

    var eqY = 142;
    txt(ctx, '2H₂', 150, eqY, { size: 26, weight: 700, color: '#3A3560' });
    txt(ctx, '+', 222, eqY, { size: 22, color: '#8A84A8' });
    txt(ctx, 'O₂', 262, eqY, { size: 26, weight: 700, color: '#3A3560' });
    arrow(ctx, 312, eqY - 9, 372, eqY - 9, '#8A84A8', 2, 9);
    txt(ctx, '点燃', 342, eqY - 18, { size: 11, color: '#8A84A8', align: 'center' });
    txt(ctx, '2H₂O', 390, eqY, { size: 26, weight: 700, color: '#3A3560' });

    var atoms = [
      { type: 'H', from: [186, 218], to: [626, 178], d: 0 },
      { type: 'H', from: [212, 218], to: [674, 178], d: 0.3 },
      { type: 'H', from: [168, 322], to: [764, 338], d: 0.6 },
      { type: 'H', from: [194, 322], to: [812, 338], d: 0.9 },
      { type: 'O', from: [324, 268], to: [650, 208], d: 0.15 },
      { type: 'O', from: [366, 268], to: [788, 368], d: 0.75 }
    ];

    var bondOut = 1 - ease(seg(t, 5, 8));
    var bondIn = ease(seg(t, 16, 19.5));

    ctx.save();
    ctx.globalAlpha = bondOut;
    line(ctx, 186, 218, 212, 218, '#A9A3C6', 3);
    line(ctx, 168, 322, 194, 322, '#A9A3C6', 3);
    line(ctx, 324, 262, 366, 262, '#C9A0E0', 2.5);
    line(ctx, 324, 274, 366, 274, '#C9A0E0', 2.5);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = bondOut * 0.9;
    txt(ctx, '氢气 H₂', 200, 190, { size: 12.5, color: '#7B72A3', align: 'center' });
    txt(ctx, '氢气 H₂', 181, 352, { size: 12.5, color: '#7B72A3', align: 'center' });
    txt(ctx, '氧气 O₂', 345, 238, { size: 12.5, color: '#7B72A3', align: 'center' });
    ctx.restore();

    for (var i = 0; i < atoms.length; i++) {
      var at = atoms[i];
      var pr = ease(seg(t, 8 + at.d, 14.5 + at.d));
      var x = lerp(at.from[0], at.to[0], pr);
      var y = lerp(at.from[1], at.to[1], pr) - Math.sin(pr * Math.PI) * 42;

      if (pr > 0.05 && pr < 0.98) {
        for (var k = 1; k <= 3; k++) {
          var pp = clamp(pr - k * 0.05, 0, 1);
          var tx2 = lerp(at.from[0], at.to[0], pp);
          var ty2 = lerp(at.from[1], at.to[1], pp) - Math.sin(pp * Math.PI) * 42;
          ctx.save();
          ctx.globalAlpha = 0.16 / k;
          circle(ctx, tx2, ty2, at.type === 'H' ? 8 : 12, at.type === 'H' ? '#FFFFFF' : '#F07B63');
          ctx.restore();
        }
      }

      if (at.type === 'H') {
        ctx.save();
        ctx.shadowColor = 'rgba(90,100,150,.28)';
        ctx.shadowBlur = 10;
        circle(ctx, x, y, 11, '#FFFFFF', '#AEB6CE', 2);
        ctx.restore();
        txt(ctx, 'H', x, y + 4, { size: 10, weight: 700, color: '#6E7694', align: 'center' });
      } else {
        var og = ctx.createRadialGradient(x - 4, y - 4, 2, x, y, 15);
        og.addColorStop(0, '#FF9E86');
        og.addColorStop(1, '#E4593C');
        circle(ctx, x, y, 14, og);
        txt(ctx, 'O', x, y + 5, { size: 11, weight: 700, color: '#FFF7F3', align: 'center' });
      }
    }

    ctx.save();
    ctx.globalAlpha = bondIn;
    line(ctx, 650, 208, 626, 178, '#A9A3C6', 3);
    line(ctx, 650, 208, 674, 178, '#A9A3C6', 3);
    line(ctx, 788, 368, 764, 338, '#A9A3C6', 3);
    line(ctx, 788, 368, 812, 338, '#A9A3C6', 3);
    txt(ctx, '水 H₂O', 650, 150, { size: 13, color: '#453A78', align: 'center', weight: 600 });
    txt(ctx, '水 H₂O', 788, 412, { size: 13, color: '#453A78', align: 'center', weight: 600 });
    ctx.restore();

    var midA = ease(seg(t, 5.4, 7.5)) * (1 - ease(seg(t, 15, 17)));
    if (midA > 0.01) {
      ctx.save();
      ctx.globalAlpha = midA;
      txt(ctx, '分子拆成原子', 480, 440, { size: 16, weight: 700, color: '#7A5FB5', align: 'center' });
      ctx.restore();
    }

    var cA = ease(seg(t, 19, 21));
    if (cA > 0.01) {
      ctx.save();
      ctx.globalAlpha = cA;
      rr(ctx, 110, 444, 740, 84, 16);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(122,95,181,.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      txt(ctx, '反应前', 136, 470, { size: 12, color: '#7B72A3' });
      txt(ctx, '4 个 H ＋ 2 个 O', 136, 492, { size: 14, weight: 700, color: '#3A3560' });
      txt(ctx, '反应后', 370, 470, { size: 12, color: '#7B72A3' });
      txt(ctx, '4 个 H ＋ 2 个 O', 370, 492, { size: 14, weight: 700, color: '#3A3560' });
      txt(ctx, '原子种类、数目、质量都不变', 812, 478, { size: 12.5, weight: 600, color: '#2F8F7A', align: 'right' });
      txt(ctx, '→ 质量守恒', 812, 500, { size: 13.5, weight: 700, color: '#2F8F7A', align: 'right' });
      ctx.restore();
    }
  };

  /* ---------- 8. 光合作用 ---------- */
  window.DRAW.photo = function (ctx, t, p) {
    bg(ctx, '#F1FBF5', '#DBF1E4');
    var light = clamp(p.light == null ? 60 : p.light, 0, 100);
    var flow = 0.35 + light / 65;

    txt(ctx, '光合作用：把光能存进葡萄糖', 44, 62, { size: 23, weight: 700, color: '#1F6046' });
    txt(ctx, '6CO₂ + 6H₂O  —光能、叶绿体→  C₆H₁₂O₆ + 6O₂', 44, 92, { size: 13, color: '#5C8874' });

    var sx = 812, sy = 100, sr = 40;
    var sg = ctx.createRadialGradient(sx, sy, 6, sx, sy, sr * 3);
    sg.addColorStop(0, 'rgba(255,235,150,.85)');
    sg.addColorStop(0.35, 'rgba(255,225,130,.26)');
    sg.addColorStop(1, 'rgba(255,225,130,0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(sx, sy, sr * 3, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.strokeStyle = 'rgba(240,190,80,.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var i = 0; i < 12; i++) {
      var a = t * 0.22 + (i * TAU) / 12;
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(a) * (sr + 10), sy + Math.sin(a) * (sr + 10));
      ctx.lineTo(sx + Math.cos(a) * (sr + 26), sy + Math.sin(a) * (sr + 26));
      ctx.stroke();
    }
    ctx.restore();
    circle(ctx, sx, sy, sr, '#FFD868');

    ctx.save();
    ctx.strokeStyle = 'rgba(255,214,104,' + (0.10 + light / 400) + ')';
    ctx.lineWidth = 3;
    ctx.setLineDash([9, 9]);
    ctx.lineDashOffset = -t * 30;
    for (var r2 = 0; r2 < 4; r2++) {
      ctx.beginPath();
      ctx.moveTo(sx - 30 + r2 * 8, sy + 34);
      ctx.lineTo(520 + r2 * 34, 210 + r2 * 22);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    var lgd = ctx.createLinearGradient(270, 160, 580, 440);
    lgd.addColorStop(0, '#86D29B');
    lgd.addColorStop(0.5, '#4FB174');
    lgd.addColorStop(1, '#2C8A5C');
    ctx.beginPath();
    ctx.moveTo(242, 300);
    ctx.bezierCurveTo(300, 152, 556, 142, 664, 296);
    ctx.bezierCurveTo(556, 450, 300, 448, 242, 300);
    ctx.closePath();
    ctx.fillStyle = lgd;
    ctx.fill();
    ctx.strokeStyle = 'rgba(24,84,56,.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = 'rgba(238,255,244,.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, 300);
    ctx.bezierCurveTo(360, 268, 520, 288, 656, 296);
    ctx.stroke();
    for (var v = 1; v <= 6; v++) {
      var vx = 300 + v * 52;
      ctx.beginPath();
      ctx.moveTo(vx, 292 + Math.sin(v) * 4);
      ctx.lineTo(vx + 34, 226 + v * 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(vx, 296 + Math.sin(v) * 4);
      ctx.lineTo(vx + 30, 366 - v * 3);
      ctx.stroke();
    }
    ctx.restore();

    for (var c = 0; c < 7; c++) {
      var cxp = 330 + rnd(c) * 230, cyp = 234 + rnd(c + 40) * 130;
      ctx.save();
      ctx.translate(cxp, cyp);
      ctx.rotate(rnd(c + 9) * Math.PI);
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 8, 0, 0, TAU);
      ctx.fillStyle = 'rgba(24,90,58,' + (0.34 + 0.1 * Math.sin(t * 1.6 + c)) + ')';
      ctx.fill();
      ctx.restore();
    }

    arrow(ctx, 60, 236, 268, 282, '#4A7FE0', 3, 12, 'rgba(74,127,224,.5)');
    txt(ctx, 'CO₂', 60, 216, { size: 17, weight: 700, color: '#3A63B8' });

    arrow(ctx, 362, 508, 392, 430, '#2F8F7A', 3, 12, 'rgba(47,143,122,.5)');
    txt(ctx, 'H₂O', 318, 512, { size: 17, weight: 700, color: '#25735F' });

    arrow(ctx, 636, 356, 880, 356, '#E8734A', 3, 12, 'rgba(232,115,74,.45)');
    txt(ctx, 'O₂', 858, 390, { size: 17, weight: 700, color: '#C26740' });

    function flowDot(x1, y1, x2, y2, count, color, speed, id) {
      for (var q = 0; q < count; q++) {
        var pr = ((t * speed + q / count + id * 0.17) % 1 + 1) % 1;
        var fx = lerp(x1, x2, pr), fy = lerp(y1, y2, pr);
        ctx.save();
        ctx.globalAlpha = 0.25 + 0.6 * Math.sin(pr * Math.PI);
        circle(ctx, fx, fy, 3.2, color);
        ctx.restore();
      }
    }
    flowDot(70, 240, 262, 280, 5, '#4A7FE0', 0.18 * flow, 1);
    flowDot(370, 502, 392, 438, 4, '#2F8F7A', 0.2 * flow, 2);
    flowDot(640, 356, 872, 356, 5, '#E8734A', 0.22 * flow, 3);

    var sugar = Math.min(3, Math.floor(t / 7) + 1);
    for (var gI = 0; gI < sugar; gI++) {
      var gx3 = 424 + gI * 52, gy3 = 322;
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      for (var pI = 0; pI < 6; pI++) {
        var ang = (pI * TAU) / 6 - Math.PI / 6;
        var px3 = gx3 + Math.cos(ang) * 13, py3 = gy3 + Math.sin(ang) * 13;
        if (pI === 0) ctx.moveTo(px3, py3); else ctx.lineTo(px3, py3);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(255,250,235,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,140,80,.7)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
    txt(ctx, '葡萄糖', 470, 372, { size: 13, weight: 600, color: '#7A5330', align: 'center' });

    txt(ctx, '气孔进 CO₂ · 根吸水 · 叶绿体吸光', 480, 476, {
      size: 12.5, color: '#5C8874', align: 'center'
    });
  };
})();