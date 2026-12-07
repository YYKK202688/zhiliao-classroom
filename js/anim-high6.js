/* 高中篇追加：导数与切线 / 等差数列 / 电磁感应 / 物质的量 / 分离定律 / 非谓语 / 文言句式 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 14. 导数与切线 ---------- */
  window.DRAW.derivative = function (ctx, t, p) {
    bg(ctx, '#FFF9F6', '#EFEAFB');
    txt(ctx, '导数：割线逼近出来的切线斜率', 44, 58, { size: 22, weight: 700, color: '#5B3E86' });
    txt(ctx, 'B 点越来越靠近 A 点，割线就变成切线', 44, 86, { size: 13, color: '#8A7AA8' });

    var a = clamp(p.a == null ? 1 : p.a, -3, 3);
    var f = function (x) { return 0.4 * x * x; };

    var ox = 420, oy = 342, ux = 54, uy = 40;
    var L = ox - 4 * ux, Rt = ox + 4 * ux, Tp = oy - 7 * uy, Bt = oy;

    for (var i = -4; i <= 4; i++) line(ctx, ox + i * ux, Tp, ox + i * ux, Bt, 'rgba(160,150,200,.18)', 1);
    for (var j = 0; j <= 7; j++) line(ctx, L, oy - j * uy, Rt, oy - j * uy, 'rgba(160,150,200,.18)', 1);
    arrow(ctx, L, oy, Rt + 4, oy, '#8A82B0', 1.8, 9, null);
    arrow(ctx, ox, Bt, ox, Tp - 6, '#8A82B0', 1.8, 9, null);
    txt(ctx, 'x', Rt - 2, oy + 22, { size: 14, color: '#8A82B0', align: 'right' });
    txt(ctx, 'y', ox + 12, Tp + 8, { size: 14, color: '#8A82B0' });

    var h = lerp(1.7, 0.05, ease(seg(t, 6, 16)));
    var ms = 0.4 * (2 * a + h);
    var mt = 0.8 * a;

    var ax = ox + a * ux, ay = oy - f(a) * uy;
    var bx = ox + (a + h) * ux, by = oy - f(a + h) * uy;

    ctx.save();
    ctx.beginPath();
    ctx.rect(L, Tp, Rt - L, Bt - Tp);
    ctx.clip();

    // 曲线
    ctx.save();
    ctx.strokeStyle = '#8A6FD1';
    ctx.lineWidth = 3.2;
    ctx.shadowColor = 'rgba(138,111,209,.3)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    for (var xi = -4; xi <= 4.001; xi += 0.05) {
      var px = ox + xi * ux, py = oy - f(xi) * uy;
      if (xi === -4) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 切线
    line(ctx, ax - 3.2 * ux, ay + ms * 3.2 * uy, ax + 3.2 * ux, ay - ms * 3.2 * uy,
      'rgba(47,143,122,.85)', 2.4, [7, 6]);

    // 割线
    if (h > 0.09) {
      line(ctx, ax, ay, bx, by, 'rgba(176,86,46,.9)', 2.6);
    }
    ctx.restore();

    circle(ctx, bx, by, 5, '#B0562E');
    txt(ctx, 'B', bx + 9, by - 6, { size: 13, weight: 700, color: '#B0562E', alpha: clamp(h * 2, 0.15, 1) });
    circle(ctx, ax, ay, 6, '#2F8F7A', '#FFFFFF', 2);
    txt(ctx, 'A', ax - 6, ay - 12, { size: 13, weight: 700, color: '#2F8F7A', align: 'center' });

    card(ctx, 656, 108, 282, 210);
    txt(ctx, 'A 点的斜率', 680, 138, { size: 11.5, color: '#9C93BE' });
    txt(ctx, h > 0.09 ? '割线斜率 ≈ ' + ms.toFixed(2) : '切线斜率 ＝ ' + mt.toFixed(2), 680, 176, {
      size: 19, weight: 700, color: h > 0.09 ? '#B0562E' : '#2F8F7A'
    });
    txt(ctx, 'A 的 x ＝ ' + a, 680, 210, { size: 13, color: '#6B6157' });
    txt(ctx, 'h ＝ ' + h.toFixed(2), 680, 236, { size: 13, color: '#6B6157' });
    txt(ctx, 'f′(x) ＝ ' + mt.toFixed(2), 680, 274, { size: 16, weight: 700, color: '#2F8F7A', alpha: seg(t, 15, 17) });

    txt(ctx, '口诀：导数就是切线斜率，割线无限逼近就是切线', 480, 500, {
      size: 14, weight: 700, color: '#5B3E86', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 15. 等差数列 ---------- */
  window.DRAW.sequence = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E9F0FB');
    txt(ctx, '等差数列：首项加（n−1）个公差', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '后一项减前一项，差总一样——这个差叫公差 d', 44, 86, { size: 13, color: '#6B87A0' });

    var a1 = clamp(Math.round(p.a1 || 2), 1, 6);
    var d = clamp(Math.round(p.d || 2), 1, 3);
    var base = 470, unit = 18;
    var xs = [130, 250, 370, 490, 610, 730];

    for (var i = 0; i < 6; i++) {
      var v = a1 + i * d;
      var yy = base - v * unit;
      var a = ease(seg(t, 1.2 + i * 1.6, 2.2 + i * 1.6));
      if (a <= 0.02) continue;
      ctx.save();
      ctx.globalAlpha = a;
      line(ctx, xs[i], base, xs[i], yy, 'rgba(120,150,190,.35)', 1.2, [4, 4]);
      circle(ctx, xs[i], yy, 7, '#4A7FE0');
      ctx.restore();
      txt(ctx, String(v), xs[i], yy - 14, { size: 15, weight: 700, color: '#2E5A8F', align: 'center', alpha: a });
      txt(ctx, 'a' + (i + 1), xs[i], base + 22, { size: 11.5, color: '#8AA0B8', align: 'center', alpha: a });
      if (i > 0 && a > 0.5) {
        arrow(ctx, xs[i - 1] + 10, (base - (a1 + (i - 1) * d) * unit) + 8, xs[i] - 10, yy + 8, 'rgba(217,138,61,.75)', 1.8, 8, null);
        txt(ctx, '+' + d, (xs[i - 1] + xs[i]) / 2, (base - v * unit + base - (a1 + (i - 1) * d) * unit) / 2 - 10, {
          size: 12, weight: 700, color: '#C67C2A', align: 'center', alpha: a
        });
      }
    }
    line(ctx, 100, base, 800, base, 'rgba(120,150,190,.5)', 1.6);

    var an = a1 + 5 * d;
    card(ctx, 452, 366, 486, 150);
    txt(ctx, '通项公式', 476, 396, { size: 11.5, color: '#8AA0B8' });
    txt(ctx, 'an ＝ a1 ＋ (n−1)d', 476, 428, { size: 19, weight: 700, color: '#2B2622' });
    txt(ctx, 'a1＝' + a1 + '，d＝' + d + ' → a6＝' + a1 + '＋5×' + d + '＝' + an, 476, 458, { size: 13, weight: 600, color: '#2E5A8F' });
    txt(ctx, 'S6 ＝ (a1＋a6)×6/2 ＝ ' + ((a1 + an) * 3), 476, 486, { size: 13, color: '#2F8F7A' });

    txt(ctx, '口诀：等差看公差，通项＝首项＋(n−1) 个 d', 480, 514, {
      size: 13.5, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 16. 电磁感应 ---------- */
  window.DRAW.induction = function (ctx, t, p) {
    bg(ctx, '#FFFDF6', '#F0EBDC');
    txt(ctx, '电磁感应：增反减同，来拒去留', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '磁通量一变，闭合线圈里就有感应电流', 44, 86, { size: 13, color: '#8A7458' });

    var insert = t > 2 && t < 10;
    var remove = t > 11 && t < 18;
    var mx;
    if (t <= 2) mx = 30;
    else if (t <= 10) mx = lerp(30, 268, ease(seg(t, 2, 9)));
    else if (t <= 11) mx = 268;
    else if (t <= 18) mx = lerp(268, 520, ease(seg(t, 11, 18)));
    else mx = 520;

    var deflect = insert ? 1 : remove ? -1 : 0;
    var needle = deflect * 0.62 * ease(seg(t, insert ? 2.4 : remove ? 11.4 : 0, insert ? 3.4 : remove ? 12.4 : 1));

    /* 线圈 */
    var cx0 = 240, cy0 = 240, cw = 176, chh = 120;
    ctx.save();
    ctx.strokeStyle = 'rgba(176,120,60,.75)';
    ctx.lineWidth = 5;
    rr(ctx, cx0, cy0, cw, chh, 16);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(176,120,60,.35)';
    ctx.lineWidth = 2;
    for (var q = 1; q < 5; q++) {
      rr(ctx, cx0 + 8 + q * 6, cy0 + 8, cw - 16 - q * 12, chh - 16, 10);
      ctx.stroke();
    }
    ctx.restore();
    txt(ctx, '线圈', cx0 + cw / 2, cy0 + chh + 22, { size: 12, color: '#8A7458', align: 'center' });

    line(ctx, cx0 + cw, cy0 + 40, gx - gr + 8, gy - 30, 'rgba(120,100,70,.5)', 2);
    line(ctx, cx0 + cw, cy0 + 80, gx - gr + 8, gy + 20, 'rgba(120,100,70,.5)', 2);
    /* 磁铁 */
    var mw = 140, mh = 52, my = 274;
    ctx.save();
    rr(ctx, mx, my, mw, mh, 10);
    ctx.fillStyle = '#E8734A';
    ctx.fill();
    rr(ctx, mx, my, mw, mh, 10);
    ctx.clip();
    ctx.fillStyle = '#4A7FE0';
    ctx.fillRect(mx + mw / 2, my, mw / 2, mh);
    ctx.restore();
    txt(ctx, 'N', mx + mw / 4, my + mh / 2 + 10, { size: 20, weight: 700, color: '#FFFFFF', align: 'center' });
    txt(ctx, 'S', mx + (mw * 3) / 4, my + mh / 2 + 10, { size: 20, weight: 700, color: '#FFFFFF', align: 'center' });

    /* 感应电流方向 */
    var ia = insert ? 1 : remove ? -1 : 0;
    if (ia !== 0) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      ctx.strokeStyle = '#2F8F7A';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx0 + cw / 2, cy0 + chh / 2, 98, -2.4, -1.2);
      ctx.stroke();
      var ea = -1.2, exx = cx0 + cw / 2 + Math.cos(ea) * 98, eyy = cy0 + chh / 2 + Math.sin(ea) * 98;
      poly(ctx, [[exx + 8, eyy - 2], [exx - 6, eyy - 9], [exx - 6, eyy + 7]], '#2F8F7A');
      ctx.restore();
    }

    /* 电流表 */
    var gx = 792, gy = 286, gr = 68;
    circle(ctx, gx, gy, gr, '#FFFFFF', '#D8CBB8', 3);
    circle(ctx, gx, gy, gr - 9, null, 'rgba(216,203,184,.8)', 1.2);
    for (var k = -2; k <= 2; k++) {
      var ka = -Math.PI / 2 + k * 0.4;
      line(ctx, gx + Math.cos(ka) * (gr - 18), gy + Math.sin(ka) * (gr - 18),
        gx + Math.cos(ka) * (gr - 10), gy + Math.sin(ka) * (gr - 10), '#B9A78E', 1.4);
    }
    var na = -Math.PI / 2 + needle;
    line(ctx, gx, gy, gx + Math.cos(na) * (gr - 24), gy + Math.sin(na) * (gr - 24), '#C24A38', 3, null, 'rgba(194,74,56,.35)');
    circle(ctx, gx, gy, 5, '#8A7458');
    txt(ctx, '0', gx, gy - gr - 6, { size: 12, color: '#B9A78E', align: 'center' });
    txt(ctx, '电流表', gx, gy + gr + 22, { size: 12, color: '#8A7458', align: 'center' });


    var t1 = insert ? 1 : remove ? 0 : seg(t, 19, 21);
    txt(ctx, '磁通增多 → 感应电流“来拒”', 480, 462, { size: 14, weight: 700, color: '#C24A38', align: 'center', alpha: insert ? 1 : 0 });
    txt(ctx, '磁通减少 → 感应电流“去留”', 480, 462, { size: 14, weight: 700, color: '#2F8F7A', align: 'center', alpha: remove ? 1 : 0 });
    if (!insert && !remove) {
      txt(ctx, '磁通不变，就没有感应电流', 480, 462, { size: 14, weight: 700, color: '#8A7458', align: 'center', alpha: t > 19 ? 1 : 0.9 });
    }

    txt(ctx, '口诀：增反减同，来拒去留', 480, 500, {
      size: 15, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 17. 物质的量 ---------- */
  window.DRAW.mole = function (ctx, t, p) {
    bg(ctx, '#F9F8FF', '#EBE8F8');
    txt(ctx, '物质的量：用“堆”来数微粒', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '1 摩尔就是一大堆：6.02 × 10²³ 个', 44, 86, { size: 13, color: '#7B72A3' });

    rr(ctx, 66, 128, 250, 330, 26);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,140,200,.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
    rr(ctx, 60, 118, 262, 34, 14);
    ctx.fillStyle = 'rgba(200,190,235,.5)';
    ctx.fill();

    for (var j = 0; j < 13; j++) {
      for (var i = 0; i < 15; i++) {
        var dx = 84 + i * 15 + (j % 2) * 7;
        var dy = 164 + j * 21;
        var a = seg(t, 0.4 + (i + j) * 0.06, 1.4 + (i + j) * 0.06) * 0.8;
        circle(ctx, dx, dy, 2.6, 'rgba(120,105,180,' + a.toFixed(2) + ')');
      }
    }
    txt(ctx, '数不完的微粒', 190, 486, { size: 12, color: '#8A7AA8', align: 'center', alpha: seg(t, 2, 4) });

    card(ctx, 356, 108, 566, 116);
    txt(ctx, '1 mol ＝ 6.02 × 10²³ 个微粒', 384, 152, { size: 24, weight: 700, color: '#453A78', alpha: seg(t, 5, 7) });
    txt(ctx, '（这个数叫阿伏加德罗常数，记作 NA）', 384, 186, { size: 12.5, color: '#7B72A3', alpha: seg(t, 7, 9) });

    var EX = [
      ['12 g 碳 C', 'M＝12 g/mol → 1 mol', '#2F8F7A'],
      ['18 g 水 H₂O', 'M＝18 g/mol → 1 mol', '#4A7FE0'],
      ['58.5 g 食盐 NaCl', 'M＝58.5 g/mol → 1 mol', '#D98A3D']
    ];
    for (var e = 0; e < EX.length; e++) {
      var ey = 254 + e * 52;
      var ea2 = seg(t, 10 + e * 2, 11.5 + e * 2);
      ctx.save();
      ctx.globalAlpha = ea2 * 0.95;
      rr(ctx, 356, ey - 22, 566, 44, 12);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      ctx.strokeStyle = EX[e][2] + '55';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, EX[e][0], 378, ey + 5, { size: 13.5, weight: 700, color: '#4A3B6E', alpha: ea2 });
      txt(ctx, EX[e][1], 640, ey + 5, { size: 13, color: EX[e][2], alpha: ea2 });
    }

    card(ctx, 356, 410, 566, 96);
    txt(ctx, 'n ＝ m / M', 384, 452, { size: 22, weight: 700, color: '#453A78', alpha: seg(t, 17, 19) });
    txt(ctx, 'n：物质的量（mol）　m：质量（g）　M：摩尔质量（g/mol）', 384, 484, {
      size: 12, color: '#7B72A3', alpha: seg(t, 19, 21)
    });

    txt(ctx, '口诀：摩尔是“堆数”，1 mol ＝ 6.02×10²³ 个', 480, 510, {
      size: 13.5, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 18. 分离定律 ---------- */
  function pea(ctx, x, baseY, h, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    line(ctx, x, baseY, x, baseY - h, '#5F8A4E', 4);
    ctx.save();
    ctx.translate(x, baseY - h * 0.45);
    ctx.rotate(-0.6);
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 9, 0, 0, TAU);
    ctx.fillStyle = 'rgba(120,175,110,.85)';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(x, baseY - h * 0.62);
    ctx.rotate(0.55);
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 8, 0, 0, TAU);
    ctx.fillStyle = 'rgba(120,175,110,.7)';
    ctx.fill();
    ctx.restore();
    circle(ctx, x, baseY - h - 8, 13, color);
    circle(ctx, x - 4, baseY - h - 12, 4.5, 'rgba(255,255,255,.4)');
    ctx.restore();
  }

  window.DRAW.mendel = function (ctx, t, p) {
    bg(ctx, '#FBFFFA', '#EAF5EC');
    txt(ctx, '基因分离定律：一对基因先分开', 44, 58, { size: 22, weight: 700, color: '#2F6B45' });
    txt(ctx, '孟德尔的豌豆实验：F2 显性:隐性 ＝ 3:1', 44, 86, { size: 13, color: '#6B8A76' });

    var a1 = ease(seg(t, 1, 3));
    pea(ctx, 120, 320, 118, '#C2608A', a1);
    pea(ctx, 292, 320, 62, '#4A7FE0', a1);
    txt(ctx, 'DD 高茎', 120, 348, { size: 13, weight: 700, color: '#8A3B60', align: 'center', alpha: a1 });
    txt(ctx, 'dd 矮茎', 292, 348, { size: 13, weight: 700, color: '#2E5A8F', align: 'center', alpha: a1 });
    txt(ctx, '×', 206, 250, { size: 26, weight: 700, color: '#8A7458', align: 'center', alpha: a1 });

    var a2 = ease(seg(t, 5, 7));
    arrow(ctx, 206, 372, 206, 402, 'rgba(120,100,70,.55)', 2, 10, null);
    pea(ctx, 206, 470, 100, '#C2608A', a2);
    txt(ctx, 'F1 全是 Dd（高茎）', 206, 496, { size: 12.5, weight: 700, color: '#8A3B60', align: 'center', alpha: a2 });

    txt(ctx, 'F1 自交 →', 352, 392, { size: 13, weight: 700, color: '#8A7458', align: 'center', alpha: seg(t, 8, 10) });

    var g0 = 600, gy0 = 200, cs = 96;
    var ga = seg(t, 9, 11);
    ctx.save();
    ctx.globalAlpha = ga;
    txt(ctx, 'F2 的配子组合（Dd × Dd）', 600, 164, { size: 12, color: '#6B8A76' });
    txt(ctx, 'D', g0 + cs / 2, gy0 - 12, { size: 15, weight: 700, color: '#C2608A', align: 'center' });
    txt(ctx, 'd', g0 + cs + cs / 2, gy0 - 12, { size: 15, weight: 700, color: '#4A7FE0', align: 'center' });
    txt(ctx, 'D', g0 - 18, gy0 + cs / 2 + 5, { size: 15, weight: 700, color: '#C2608A', align: 'center' });
    txt(ctx, 'd', g0 - 18, gy0 + cs + cs / 2 + 5, { size: 15, weight: 700, color: '#4A7FE0', align: 'center' });
    ctx.restore();

    var CELLS = [
      ['DD', '#C2608A', '高茎'], ['Dd', '#B0562E', '高茎'],
      ['Dd', '#B0562E', '高茎'], ['dd', '#4A7FE0', '矮茎']
    ];
    for (var c = 0; c < 4; c++) {
      var col = c % 2, row = Math.floor(c / 2);
      var ca = seg(t, 12 + c * 1.2, 13.2 + c * 1.2);
      var x = g0 + col * cs, y = gy0 + row * cs;
      ctx.save();
      ctx.globalAlpha = ca;
      rr(ctx, x + 2, y + 2, cs - 4, cs - 4, 10);
      ctx.fillStyle = CELLS[c][1] + '18';
      ctx.fill();
      ctx.strokeStyle = CELLS[c][1] + '66';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, CELLS[c][0], x + cs / 2, y + cs / 2 + 2, { size: 24, weight: 700, color: CELLS[c][1], align: 'center', alpha: ca });
      txt(ctx, CELLS[c][2], x + cs / 2, y + cs / 2 + 26, { size: 11, color: '#6B8A76', align: 'center', alpha: ca });
    }

    var ra = seg(t, 18, 20);
    txt(ctx, '高茎 : 矮茎 ＝ 3 : 1', 600, 470, { size: 17, weight: 700, color: '#2F6B45', alpha: ra });
    txt(ctx, '基因型 1 DD : 2 Dd : 1 dd', 600, 498, { size: 12, color: '#6B8A76', alpha: ra });

    txt(ctx, '口诀：一对基因先分离，配子只带其中一个；F2 显:隐＝3:1', 480, 516, {
      size: 13, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 21, 23)
    });
  };

  /* ---------- 19. 非谓语动词 ---------- */
  window.DRAW.nonfinite = function (ctx, t, p) {
    bg(ctx, '#FFF9FC', '#F3E7F2');
    txt(ctx, '非谓语动词：to do / doing / done', 44, 58, { size: 22, weight: 700, color: '#8A3B60' });
    txt(ctx, '一个句子只有一个谓语，其余动词要“变身”', 44, 86, { size: 13, color: '#A0708C' });

    var C = [
      {
        form: 'to do', color: '#4A7FE0', use: '目的 · 将来',
        en: ['I want', ' to go ', 'home.'],
        zh: '我想回家（还没回）',
        note: '表目的或将要发生'
      },
      {
        form: 'doing', color: '#2F8F7A', use: '主动 · 进行',
        en: ['He is ', 'reading', ' a book.'],
        zh: '他正在读一本书',
        note: '表主动、正在进行'
      },
      {
        form: 'done', color: '#B0562E', use: '被动 · 完成',
        en: ['the book ', 'written', ' by Lu Xun'],
        zh: '鲁迅写的（那本）书',
        note: '表被动、已经完成'
      }
    ];

    for (var i = 0; i < 3; i++) {
      var cx = 40 + i * 302, cy = 118, cw = 280, chh = 300;
      var on = (t > 2 && t < 9 && i === 0) || (t >= 9 && t < 16 && i === 1) || (t >= 16 && i === 2);
      ctx.save();
      if (on) {
        ctx.shadowColor = 'rgba(140,90,120,.18)';
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
      }
      rr(ctx, cx, cy, cw, chh, 20);
      ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,.75)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = on ? C[i].color : 'rgba(200,180,195,.45)';
      ctx.lineWidth = on ? 2.4 : 1.2;
      rr(ctx, cx, cy, cw, chh, 20);
      ctx.stroke();
      ctx.restore();

      rr(ctx, cx + 20, cy + 20, 106, 34, 10);
      ctx.fillStyle = C[i].color + '1F';
      ctx.fill();
      txt(ctx, C[i].form, cx + 73, cy + 44, { size: 16, weight: 700, color: C[i].color, align: 'center' });
      txt(ctx, C[i].use, cx + 140, cy + 44, { size: 12.5, weight: 600, color: '#8A6B84' });

      var ey = cy + 108;
      ctx.save();
      ctx.font = '700 15px ' + FAM;
      var xx = cx + 22;
      for (var s = 0; s < C[i].en.length; s++) {
        var part = C[i].en[s];
        var isHot = s === 1;
        txt(ctx, part, xx, ey, {
          size: 15, weight: isHot ? 700 : 400, color: isHot ? C[i].color : '#4A3B44'
        });
        if (isHot && on) {
          var w = ctx.measureText(part).width;
          line(ctx, xx, ey + 6, xx + w, ey + 6, C[i].color + '66', 2);
        }
        xx += ctx.measureText(part).width;
      }
      ctx.restore();

      txt(ctx, C[i].zh, cx + 22, ey + 34, { size: 12.5, color: '#8A6B84' });
      line(ctx, cx + 22, ey + 50, cx + cw - 22, ey + 50, 'rgba(200,180,195,.4)', 1);
      txt(ctx, C[i].note, cx + 22, ey + 76, { size: 12, color: on ? C[i].color : '#A08A9A' });
    }

    txt(ctx, '口诀：目的将来 to do，主动进行 doing，被动完成 done', 480, 480, {
      size: 14.5, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 18, 20)
    });
    txt(ctx, '例：The window broken by the boy is being repaired.', 480, 512, {
      size: 12, color: '#A0708C', align: 'center', alpha: seg(t, 21, 23)
    });
  };

  /* ---------- 20. 文言句式 ---------- */
  window.DRAW.classicalHigh = function (ctx, t, p) {
    bg(ctx, '#FFFCF3', '#F2EADB');
    txt(ctx, '文言特殊句式：判断、被动、倒装', 44, 56, { size: 21, weight: 700, color: '#6B4A2A' });
    txt(ctx, '看到标志词，就知道是哪种句式', 44, 84, { size: 13, color: '#8A7458' });

    var ROWS = [
      {
        tag: '判断句', color: '#2F8F7A',
        segs: [['陈胜', '#3A2E22'], ['者', '#2F8F7A'], ['，阳城人', '#3A2E22'], ['也', '#2F8F7A'], ['。', '#3A2E22']],
        zh: '陈胜是阳城人。', mark: '“……者，……也” 译为“是”'
      },
      {
        tag: '被动句', color: '#4A7FE0',
        segs: [['为', '#4A7FE0'], ['天下', '#3A2E22'], ['笑', '#3A2E22'], ['。', '#3A2E22']],
        zh: '（他）被天下人耻笑。', mark: '“为”“为……所……”表被动'
      },
      {
        tag: '倒装句', color: '#C2608A',
        segs: [['何陋', '#3A2E22'], ['之', '#C2608A'], ['有', '#3A2E22'], ['？', '#3A2E22']],
        zh: '有什么简陋的呢？（即“有何陋”）', mark: '“之”是宾语前置的标志'
      }
    ];

    for (var i = 0; i < 3; i++) {
      var r = ROWS[i];
      var y = 116 + i * 122;
      var a = ease(seg(t, 2 + i * 5, 3.4 + i * 5));
      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, 60, y, 840, 104, 16);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      ctx.strokeStyle = r.color + '44';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      rr(ctx, 78, y + 18, 84, 26, 8);
      ctx.fillStyle = r.color + '1F';
      ctx.fill();
      txt(ctx, r.tag, 120, y + 37, { size: 12.5, weight: 700, color: r.color, align: 'center', alpha: a });

      var x = 180;
      for (var s = 0; s < r.segs.length; s++) {
        var sv = r.segs[s][0];
        txt(ctx, sv, x, y + 46, { size: 26, font: KAI, color: r.segs[s][1], alpha: a });
        ctx.save();
        ctx.font = '400 26px ' + KAI;
        x += ctx.measureText(sv).width;
        ctx.restore();
      }

      txt(ctx, '译：' + r.zh, 180, y + 78, { size: 13, color: '#6B6157', alpha: a * seg(t, 3 + i * 5, 4.4 + i * 5) });
      txt(ctx, r.mark, 560, y + 78, { size: 12, color: r.color, alpha: a * seg(t, 4 + i * 5, 5.4 + i * 5) });
    }

    txt(ctx, '口诀：者也判断，为所被动，之乎倒装', 480, 498, {
      size: 15, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 20, 22)
    });
    txt(ctx, '（看到“者…也”先想判断句；看到“为”“见”先想被动）', 480, 524, {
      size: 11.5, color: '#8A7458', align: 'center', alpha: seg(t, 22, 24)
    });
  };
})();