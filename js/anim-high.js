/* 高中篇动画：平抛运动 / 正弦函数 / 化学平衡 / DNA 复制 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 9. 平抛运动 ---------- */
  window.DRAW.proj = function (ctx, t, p) {
    bg(ctx, '#F7FAFF', '#E5EEFC');

    ctx.save();
    ctx.strokeStyle = 'rgba(120,150,200,.10)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (var gy = 0; gy < H; gy += 40) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }
    ctx.restore();

    txt(ctx, '平抛运动：水平匀速 ＋ 竖直自由落体', 44, 62, { size: 23, weight: 700, color: '#244A72' });
    txt(ctx, '两个方向互不影响，合成一条抛物线', 44, 90, { size: 13, color: '#6B87A0' });

    var v0 = clamp(p.v0 == null ? 6 : p.v0, 4, 12);
    var x0 = 178, y0 = 128, gy = 420;
    var gnd = 432;
    var gpx = 72;
    var vxpx = v0 * 18;
    var tFlight = Math.sqrt((2 * (gy - y0)) / gpx);

    ctx.save();
    ctx.fillStyle = '#D9E3F2';
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(x0 + 4, y0);
    ctx.lineTo(x0 + 4, 440);
    ctx.lineTo(0, 448);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#A9BDD8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '桌面', 84, y0 - 12, { size: 12, color: '#6B87A0' });

    line(ctx, 0, gnd, W, gnd, '#A9BDD8', 3);
    ctx.save();
    ctx.strokeStyle = 'rgba(140,170,200,.35)';
    ctx.lineWidth = 1.5;
    for (var hx = 24; hx < W; hx += 18) {
      ctx.beginPath();
      ctx.moveTo(hx, gnd);
      ctx.lineTo(hx - 9, gnd + 12);
      ctx.stroke();
    }
    ctx.restore();

    var tauAnim = seg(t, 4, 18) * tFlight;
    var bx = x0 + vxpx * tauAnim;
    var by = y0 + 0.5 * gpx * tauAnim * tauAnim;

    ctx.save();
    ctx.strokeStyle = 'rgba(74,127,224,.3)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 8]);
    ctx.beginPath();
    for (var i = 0; i <= 80; i++) {
      var tt = (i / 80) * tFlight;
      var px = x0 + vxpx * tt, py = y0 + 0.5 * gpx * tt * tt;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    for (var s = 0; s <= 9; s++) {
      var st = (s / 9) * tFlight;
      if (st > tauAnim) break;
      var spx = x0 + vxpx * st, spy = y0 + 0.5 * gpx * st * st;
      ctx.save();
      ctx.globalAlpha = 0.45;
      circle(ctx, spx, spy, 3.5, '#8FB0DE');
      ctx.restore();
    }

    var vxLen = 46;
    var vyLen = 0.9 * gpx * tauAnim * 0.5 + 6;

    if (tauAnim > 0) {
      arrow(ctx, bx, by, bx + vxLen, by, '#2F8F7A', 2.5, 9, 'rgba(47,143,122,.5)');
      arrow(ctx, bx, by, bx, by + vyLen, '#E8734A', 2.5, 9, 'rgba(232,115,74,.5)');
      arrow(ctx, bx, by, bx + vxLen, by + vyLen, '#4A7FE0', 2.5, 9, 'rgba(74,127,224,.5)');
      txt(ctx, 'v₀', bx + vxLen + 9, by + 4, { size: 12, color: '#25735F', weight: 600 });
      txt(ctx, 'vy', bx + 7, by + vyLen + 12, { size: 12, color: '#C26740', weight: 600 });
    }

    if (tauAnim > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(232,115,74,.5)';
      ctx.shadowBlur = 16;
      var ball = ctx.createRadialGradient(bx - 4, by - 5, 2, bx, by, 13);
      ball.addColorStop(0, '#FFB08C');
      ball.addColorStop(1, '#E3643A');
      circle(ctx, bx, by, 12, ball);
      ctx.restore();
    }

    card(ctx, 600, 118, 320, 118);
    txt(ctx, 'x = v₀ t', 626, 160, { size: 17, weight: 700, color: '#25735F' });
    txt(ctx, 'y = ½ g t²', 626, 192, { size: 17, weight: 700, color: '#C26740' });
    txt(ctx, '时间相同，落地时间由高度决定', 626, 218, { size: 11.5, color: '#6B87A0' });

    if (tauAnim >= tFlight - 0.02 && t > 17.8) {
      ctx.save();
      ctx.globalAlpha = ease(seg(t, 16, 17));
      txt(ctx, '落地！水平位移 x = v₀ t', 480, 500, { size: 15, weight: 600, color: '#244A72', align: 'center' });
      ctx.restore();
    }
  };

  /* ---------- 10. 正弦函数 ---------- */
  window.DRAW.sine = function (ctx, t, p) {
    bg(ctx, '#FFF9F5', '#F0E9FB');

    txt(ctx, '匀速转动，画出一条正弦曲线', 44, 62, { size: 23, weight: 700, color: '#5A4A80' });
    txt(ctx, '单位圆上一点的高度，随时间按正弦变化', 44, 90, { size: 13, color: '#8C7FA8' });

    var w = clamp(p.w == null ? 1 : p.w, 0.4, 2);
    var R = 100, cx = 196, cy = 286;
    var x0 = 372, sx = 42;

    var theta = clamp((t - 2) * 0.62 * w, 0, TAU * 2);
    var tipX = x0 + theta * sx;
    var tipY = cy - R * Math.sin(theta);

    line(ctx, 70, cy, 322, cy, 'rgba(120,110,150,.28)', 1.5);
    line(ctx, cx, 150, cx, 430, 'rgba(120,110,150,.28)', 1.5);

    circle(ctx, cx, cy, R, 'rgba(255,255,255,.7)', 'rgba(90,74,128,.45)', 2.5);
    txt(ctx, '1', cx + R + 12, cy + 4, { size: 12, color: '#8C7FA8' });
    txt(ctx, 'O', cx - 16, cy + 16, { size: 12, color: '#8C7FA8' });

    var ptx = cx + R * Math.cos(theta), pty = cy - R * Math.sin(theta);
    line(ctx, cx, cy, ptx, pty, '#E8734A', 3);
    ctx.save();
    ctx.shadowColor = 'rgba(232,115,74,.6)';
    ctx.shadowBlur = 14;
    circle(ctx, ptx, pty, 7, '#E8734A');
    ctx.restore();
    txt(ctx, 'θ', cx + 26, cy - 22, { size: 15, weight: 700, color: '#C26740' });

    line(ctx, x0, cy, x0 + 536, cy, 'rgba(90,74,128,.55)', 2);
    line(ctx, x0, 96, x0, 456, 'rgba(90,74,128,.55)', 2);
    txt(ctx, 'θ', x0 + 540, cy + 20, { size: 13, color: '#8C7FA8' });
    txt(ctx, 'y', x0 - 16, 104, { size: 13, color: '#8C7FA8' });

    var marks = [[Math.PI / 2, 'π/2'], [Math.PI, 'π'], [(3 * Math.PI) / 2, '3π/2'], [TAU, '2π'], [TAU * 2, '4π']];
    for (var mi = 0; mi < marks.length; mi++) {
      var mxp = x0 + marks[mi][0] * sx;
      line(ctx, mxp, cy - 5, mxp, cy + 5, 'rgba(90,74,128,.4)', 1.5);
      txt(ctx, marks[mi][1], mxp, cy + 24, { size: 11.5, color: '#8C7FA8', align: 'center' });
    }
    line(ctx, x0 - 6, cy - R, x0 + 6, cy - R, 'rgba(90,74,128,.4)', 1.5);
    txt(ctx, '1', x0 - 16, cy - R + 4, { size: 11, color: '#8C7FA8' });
    line(ctx, x0 - 6, cy + R, x0 + 6, cy + R, 'rgba(90,74,128,.4)', 1.5);

    if (theta > 0.002) {
      ctx.save();
      ctx.shadowColor = 'rgba(232,115,74,.4)';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#E8734A';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (var i = 0; i <= 300; i++) {
        var th2 = (theta * i) / 300;
        var px2 = x0 + th2 * sx;
        var py2 = cy - R * Math.sin(th2);
        if (i === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
      }
      ctx.stroke();
      ctx.restore();
      circle(ctx, tipX, tipY, 6, '#E8734A', '#FFF8F2', 2);
    }

    if (theta > 0.02) {
      line(ctx, ptx, pty, tipX, tipY, 'rgba(232,115,74,.55)', 1.5, [5, 5]);
      ctx.save();
      ctx.globalAlpha = 0.6;
      line(ctx, ptx, pty, cx, pty, 'rgba(90,74,128,.3)', 1.5, [4, 5]);
      ctx.restore();
    }

    card(ctx, 620, 432, 300, 58, 'rgba(255,255,255,.92)');
    txt(ctx, 'θ = ' + theta.toFixed(2) + ' rad', 644, 458, { size: 13, color: '#5A4A80' });
    txt(ctx, 'sin θ = ' + Math.sin(theta).toFixed(2), 644, 478, { size: 13, color: '#C26740', weight: 600 });
    txt(ctx, '周期 T = 2π / ω', 900, 468, { size: 12, color: '#8C7FA8', align: 'right' });

    txt(ctx, 'y = sin x', 760, 140, { size: 24, weight: 700, color: '#5A4A80', align: 'center' });
  };

  /* ---------- 11. 化学平衡 ---------- */
  window.DRAW.balance = function (ctx, t, p) {
    bg(ctx, '#FAF8FF', '#E9E4F9');

    txt(ctx, '化学平衡：反应没停，只是“进出相等”', 44, 62, { size: 23, weight: 700, color: '#4B3E7A' });
    txt(ctx, '正反应速率 = 逆反应速率，各物质浓度不再改变', 44, 90, { size: 13, color: '#8377A8' });

    var temp = clamp(p.temp == null ? 320 : p.temp, 300, 500);
    var eqB = clamp(0.42 - (temp - 300) * 0.0016, 0.1, 0.42);
    var prog = ease(seg(t, 2, 18));

    var bx = 96, by = 132, bw2 = 330, bh2 = 314;
    ctx.save();
    ctx.shadowColor = 'rgba(100,80,150,.14)';
    ctx.shadowBlur = 22;
    rr(ctx, bx, by, bw2, bh2, 20);
    ctx.fillStyle = 'rgba(255,255,255,.72)';
    ctx.fill();
    ctx.restore();
    rr(ctx, bx, by, bw2, bh2, 20);
    ctx.strokeStyle = 'rgba(120,100,170,.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    var total = 22;
    var nB = Math.round(eqB * total * prog);
    for (var i = 0; i < total; i++) {
      var px = bx + 30 + rnd(i) * (bw2 - 60);
      var py = by + 30 + rnd(i + 50) * (bh2 - 60);
      var jx = Math.sin(t * (0.7 + rnd(i + 3)) + i) * 10;
      var jy = Math.cos(t * (0.9 + rnd(i + 4)) + i * 1.4) * 10;
      var col = i < nB ? '#F09A5E' : '#7C93E8';
      ctx.save();
      ctx.globalAlpha = 0.92;
      circle(ctx, px + jx, py + jy, 9, col);
      ctx.restore();
    }

    txt(ctx, 'A（反应物）', bx + 16, by + bh2 - 12, { size: 11.5, color: '#6E86D4' });
    txt(ctx, 'B（生成物）', bx + bw2 - 16, by + bh2 - 12, { size: 11.5, color: '#D0804A', align: 'right' });

    var barX = 96, barY = 486, barW = 330;
    rr(ctx, barX, barY, barW, 18, 9);
    ctx.fillStyle = 'rgba(124,147,232,.22)';
    ctx.fill();
    rr(ctx, barX, barY, barW * eqB, 18, 9);
    ctx.fillStyle = 'rgba(240,154,94,.85)';
    ctx.fill();
    txt(ctx, '平衡时 B 约占 ' + Math.round(eqB * 100) + '%', barX + barW / 2, barY + 40, {
      size: 12, color: '#8377A8', align: 'center'
    });

    var gx = 548, gyy = 400, gw = 330, gh2 = 250;
    line(ctx, gx, gyy, gx + gw, gyy, 'rgba(90,74,128,.45)', 2);
    line(ctx, gx, gyy - gh2, gx, gyy, 'rgba(90,74,128,.45)', 2);
    txt(ctx, '时间', gx + gw, gyy + 22, { size: 11.5, color: '#8C7FA8', align: 'right' });
    txt(ctx, '速率', gx - 12, gyy - gh2 + 10, { size: 11.5, color: '#8C7FA8', align: 'right' });

    var eqT = 14;
    function vf(tt) { return 0.86 - 0.36 * ease(seg(tt, 0, eqT)); }
    function vb(tt) { return 0.16 + 0.34 * ease(seg(tt, 0, eqT)); }

    function curve(fn, color, upto) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (var q = 0; q <= 100; q++) {
        var tt = (q / 100) * upto;
        var px2 = gx + (tt / 22) * gw;
        var py2 = gyy - fn(tt) * gh2 * 0.86;
        if (q === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
      }
      ctx.stroke();
      ctx.restore();
    }

    var upto = clamp(t, 0, 22);
    curve(vf, '#4A7FE0', upto);
    curve(vb, '#E8734A', upto);

    var eqX = gx + (eqT / 22) * gw;
    if (t > eqT) {
      line(ctx, eqX, gyy - 6, eqX, gyy - gh2 + 20, 'rgba(47,143,122,.5)', 1.5, [5, 6]);
      ctx.save();
      ctx.globalAlpha = ease(seg(t, eqT, eqT + 1.5));
      txt(ctx, 'v正 = v逆', eqX + 12, gyy - gh2 * vf(eqT) - 12, { size: 12, weight: 700, color: '#2F8F7A' });
      ctx.restore();
    }

    txt(ctx, 'v正', gx + 8, gyy - gh2 * vf(0) * 0.86 - 8, { size: 12, color: '#4A7FE0', weight: 600 });
    txt(ctx, 'v逆', gx + 176, gyy - gh2 * vb(8) * 0.86 - 12, { size: 12, color: '#E8734A', weight: 600 });

    var fA = ease(seg(t, 16, 19));
    if (fA > 0.01) {
      ctx.save();
      ctx.globalAlpha = fA;
      card(ctx, 548, 440, 348, 84);
      txt(ctx, '动态平衡', 570, 468, { size: 13, weight: 700, color: '#4B3E7A' });
      txt(ctx, '反应仍在进行，只是正逆速率相等', 570, 490, { size: 11.5, color: '#8377A8' });
      txt(ctx, '温度改变 → 平衡会移动', 570, 510, { size: 11.5, color: '#C26740' });
      ctx.restore();
    }
  };

  /* ---------- 12. DNA 半保留复制 ---------- */
  window.DRAW.dna = function (ctx, t, p) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0A1224');
    g.addColorStop(0.6, '#101C31');
    g.addColorStop(1, '#080E1A');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    txt(ctx, 'DNA 复制：半保留复制', 44, 66, { size: 23, weight: 700, color: '#D6E6F5' });
    txt(ctx, '边解旋边复制，每个子代 DNA 都保留一条母链', 44, 94, { size: 13, color: 'rgba(180,205,228,.7)' });

    var amp = 58, cy = 288, kk = TAU / 188;
    var phase = t * 0.5 * (p.speed || 1);
    var forkBase = 300 + ease(seg(t, 5, 21)) * 500;

    function sOf(x) {
      return 1 - ease(clamp((x - (forkBase - 80)) / 160, 0, 1));
    }
    function yA(x) {
      var s = sOf(x);
      return cy + amp * Math.sin(kk * x - phase) * (1 - s) - 6 - 42 * s;
    }
    function yB(x) {
      var s = sOf(x);
      return cy - amp * Math.sin(kk * x - phase) * (1 - s) + 6 + 42 * s;
    }

    function strand(fn, color, width) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      for (var x = 130; x <= 840; x += 4) {
        var y = fn(x);
        if (x === 130) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }
    strand(yA, '#4FE0BE', 6);
    strand(yB, '#EED79F', 6);

    function newStrandInline(fn, offset, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.globalAlpha = 0.95;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      var started = false;
      for (var x = 130; x <= 840; x += 4) {
        var s = sOf(x);
        if (s < 0.25) continue;
        var y = fn(x) + offset;
        if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }
    newStrandInline(yA, 24, 'rgba(111,227,196,.9)');
    newStrandInline(yB, -24, 'rgba(255,214,150,.85)');

    var pairs = ['AT', 'GC', 'TA', 'CG'];
    var count = 0;
    for (var x = 138; x <= 838; x += 22) {
      var s = sOf(x);
      var pcol = pairs[count % 4];
      count++;
      var c1 = pcol[0] === 'A' ? '#FF8A7A' : pcol[0] === 'G' ? '#FFD166' : pcol[0] === 'T' ? '#7FB3FF' : '#B08CFF';
      var c2 = pcol[1] === 'T' ? '#7FB3FF' : pcol[1] === 'C' ? '#B08CFF' : pcol[1] === 'A' ? '#FF8A7A' : '#FFD166';

      if (s < 0.45) {
        ctx.save();
        ctx.globalAlpha = 0.6;
        line(ctx, x, yA(x), x, yB(x), c1, 3.4);
        circle(ctx, x, yA(x), 3, c1);
        circle(ctx, x, yB(x), 3, c2);
        ctx.restore();
      } else if (s > 0.55) {
        ctx.save();
        ctx.globalAlpha = 0.4 + 0.4 * s;
        line(ctx, x, yA(x), x, yA(x) + 24, c2, 2.6);
        line(ctx, x, yB(x), x, yB(x) - 24, c1, 2.6);
        circle(ctx, x, yA(x) + 24, 2.6, c2);
        circle(ctx, x, yB(x) - 24, 2.6, c1);
        ctx.restore();
      }
    }

    if (t > 4 && t < 22) {
      var fx = forkBase, fy = cy;
      line(ctx, fx, fy - 84, fx, fy + 84, 'rgba(255,240,200,.3)', 1.5, [4, 5]);
      txt(ctx, '复制叉', fx + 8, fy + 100, { size: 11.5, color: 'rgba(255,240,200,.5)' });
    }

    var l1 = ease(seg(t, 3, 6)), l2 = ease(seg(t, 9, 12));
    var l3 = ease(seg(t, 16, 19)), l4 = ease(seg(t, 21, 24));
    txt(ctx, '① 解旋', 186, 462, { size: 12.5, color: 'rgba(210,230,246,.85)', alpha: l1 });
    txt(ctx, '② 碱基互补配对', 360, 462, { size: 12.5, color: 'rgba(210,230,246,.85)', alpha: l2 });
    txt(ctx, '③ 两个子代 DNA', 560, 462, { size: 12.5, color: 'rgba(210,230,246,.85)', alpha: l3 });
    txt(ctx, '各含一条母链 = 半保留', 760, 462, { size: 12.5, color: 'rgba(255,214,150,.95)', alpha: l4 });

    txt(ctx, '母链', 790, 132, { size: 11, color: 'rgba(79,224,190,.9)', align: 'right' });
    txt(ctx, '新链', 790, 150, { size: 11, color: 'rgba(255,214,150,.9)', align: 'right' });
  };
})();