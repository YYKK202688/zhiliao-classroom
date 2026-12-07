/* 小学篇动画：分数 / 圆的周长 / 静夜思 / 水的三态 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 分数的初步认识 ---------- */
  window.DRAW.frac = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FFE7D0');
    var n = clamp(Math.round(p.n || 1), 1, 12);
    var kf = clamp(p.k || 0, 0, n);
    var k = Math.round(kf);
    var cx = 336, cy = 300, R = 172;

    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, R + 32 + i * 27, 0, TAU);
      ctx.strokeStyle = 'rgba(232,115,74,' + (0.09 - i * 0.025) + ')';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.save();
    ctx.shadowColor = 'rgba(176,104,56,.30)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 16;
    circle(ctx, cx, cy, R, '#F7C98F');
    ctx.restore();
    circle(ctx, cx, cy, R - 12, '#FFE1B3');

    for (var j = 0; j < n; j++) {
      var a0 = -Math.PI / 2 + (j * TAU) / n;
      var a1 = a0 + TAU / n;
      var f = clamp(kf - j, 0, 1);
      if (f <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = f;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R - 12, a0 + 0.02, a1 - 0.02);
      ctx.closePath();
      var g = ctx.createRadialGradient(cx - 40, cy - 46, 18, cx, cy, R);
      g.addColorStop(0, '#FFAC84');
      g.addColorStop(1, '#EC6836');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
    }

    if (n > 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,.92)';
      ctx.lineWidth = 3;
      for (var m = 0; m < n; m++) {
        var ang = -Math.PI / 2 + (m * TAU) / n;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * (R - 12), cy + Math.sin(ang) * (R - 12));
        ctx.stroke();
      }
      ctx.restore();
      circle(ctx, cx, cy, R - 12, null, 'rgba(255,255,255,.9)', 3);
    }

    if (n > 1 && n <= 9) {
      for (var q = 0; q < n; q++) {
        var mid = -Math.PI / 2 + (q * TAU) / n + TAU / (n * 2);
        var hi = clamp(kf - q, 0, 1);
        txt(ctx, '1/' + n, cx + Math.cos(mid) * R * 0.62, cy + Math.sin(mid) * R * 0.62 + 6, {
          size: 17, weight: 700, color: hi > 0.6 ? 'rgba(255,255,255,.96)' : 'rgba(150,92,55,.72)',
          align: 'center', glow: hi > 0.6 ? 'rgba(180,70,30,.5)' : null, blur: 8
        });
      }
    }

    if (n === 1) {
      txt(ctx, '1', cx, cy + 26, { size: 62, weight: 700, color: '#B0562E', align: 'center' });
      txt(ctx, '一整个圆 ＝ 1', cx, cy + 62, { size: 13, color: 'rgba(150,90,50,.8)', align: 'center' });
    }

    card(ctx, 600, 124, 304, 312);
    txt(ctx, '分 数', 752, 164, { size: 12, color: '#A08B78', align: 'center' });

    if (n === 1) {
      txt(ctx, '1', 752, 300, { size: 92, weight: 700, color: '#E8734A', align: 'center' });
      txt(ctx, '还没有平均分，就没有分数', 752, 352, { size: 12.5, color: '#A08B78', align: 'center' });
    } else {
      txt(ctx, String(k), 752, 264, { size: 62, weight: 700, color: '#E8734A', align: 'center' });
      ctx.save();
      ctx.strokeStyle = '#3A322C';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(688, 284);
      ctx.lineTo(816, 284);
      ctx.stroke();
      ctx.restore();
      txt(ctx, String(n), 752, 352, { size: 62, weight: 700, color: '#2F8F7A', align: 'center' });
      txt(ctx, '分子 ' + k + ' ｜ 取了 ' + k + ' 份', 752, 392, { size: 12.5, color: '#8A7A6A', align: 'center' });
      txt(ctx, '分母 ' + n + ' ｜ 平均分成 ' + n + ' 份', 752, 414, { size: 12.5, color: '#8A7A6A', align: 'center' });
    }

    txt(ctx, '把整体平均分，才有分数', 50, 72, { size: 23, weight: 700, color: '#8A4E2E' });
    txt(ctx, '每份一样大 · 分母是份数 · 分子是取的份数', 50, 100, { size: 13, color: '#A98164' });
  };

  /* ---------- 2. 圆的周长与 π ---------- */
  window.DRAW.circ = function (ctx, t, p) {
    bg(ctx, '#F6FBFF', '#DCEFFF');
    var r = clamp(p.r || 90, 40, 110);
    var gy = 366, x0 = 232;
    var C = TAU * r;
    var roll = ease(seg(t, 8, 20));
    var dist = C * roll;
    var cx = x0 + dist, cy = gy - r;

    txt(ctx, '圆滚一圈，正好滚过它的周长', 48, 70, { size: 23, weight: 700, color: '#25476B' });
    txt(ctx, '周长 ÷ 直径 = π，这个比值对任何圆都一样', 48, 98, { size: 13, color: '#6C8AA3' });

    line(ctx, 68, gy, 902, gy, '#A7C3D8', 3);
    ctx.save();
    ctx.strokeStyle = 'rgba(140,170,195,.4)';
    ctx.lineWidth = 1.5;
    for (var hx = 78; hx < 900; hx += 18) {
      ctx.beginPath();
      ctx.moveTo(hx, gy);
      ctx.lineTo(hx - 10, gy + 13);
      ctx.stroke();
    }
    ctx.restore();

    var barY = 138;
    ctx.save();
    ctx.shadowColor = 'rgba(232,115,74,.35)';
    ctx.shadowBlur = 16;
    rr(ctx, x0, barY, C, 15, 7.5);
    var bgd = ctx.createLinearGradient(x0, 0, x0 + C, 0);
    bgd.addColorStop(0, '#F6A468');
    bgd.addColorStop(1, '#E96334');
    ctx.fillStyle = bgd;
    ctx.fill();
    ctx.restore();
    txt(ctx, '把周长“拉直”成一条线段：C = 2πr', x0, barY - 14, { size: 13, color: '#6C8AA3' });

    if (dist > 1) {
      ctx.save();
      ctx.shadowColor = 'rgba(232,115,74,.5)';
      ctx.shadowBlur = 14;
      line(ctx, x0, gy + 2, cx, gy + 2, '#EF7A45', 6);
      ctx.restore();
    }

    if (roll > 0.02) {
      ctx.save();
      ctx.strokeStyle = 'rgba(47,143,122,.35)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 7]);
      ctx.beginPath();
      for (var i = 0; i <= 140; i++) {
        var phi = (dist / r) * (i / 140);
        var th = -Math.PI / 2 - phi;
        var px = x0 + r * phi + r * Math.cos(th);
        var py = gy - r + r * Math.sin(th);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.shadowColor = 'rgba(70,130,180,.28)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    circle(ctx, cx, cy, r, '#FFFFFF', '#2F8F7A', 5);
    ctx.restore();

    var rot = -Math.PI / 2 - dist / r;
    line(ctx, cx, cy, cx + Math.cos(rot) * r, cy + Math.sin(rot) * r, '#E8734A', 3);
    circle(ctx, cx, cy, 5, '#2F8F7A');
    circle(ctx, cx + Math.cos(rot) * r, cy + Math.sin(rot) * r, 7, '#E8734A', '#fff', 2.5);

    if (roll < 0.04) {
      var dy = cy;
      line(ctx, cx - r + 3, dy, cx + r - 3, dy, '#7FA6C0', 2.5);
      arrow(ctx, cx - 12, dy, cx - r + 6, dy, '#7FA6C0', 2, 8);
      arrow(ctx, cx + 12, dy, cx + r - 6, dy, '#7FA6C0', 2, 8);
      txt(ctx, 'd = 2r', cx, dy - 12, { size: 14, color: '#4E7695', align: 'center', weight: 600 });
      txt(ctx, 'r', cx + r * 0.55, cy - 8, { size: 14, color: '#C26740', align: 'center', weight: 600 });
    }

    txt(ctx, 'C = 2πr = πd ≈ 3.14 d', 70, 468, { size: 28, weight: 700, color: '#1F5578' });
    txt(ctx, 'π ≈ 3.14159…，是周长与直径的比值，与圆的大小无关', 70, 500, { size: 13, color: '#6C8AA3' });

    if (roll > 0.985) {
      txt(ctx, '✓ 滚过 1 圈 ＝ 1 个周长', 70, 198, { size: 15, weight: 700, color: '#2F8F7A' });
    }
  };

  /* ---------- 3. 静夜思 ---------- */
  window.DRAW.poem = function (ctx, t) {
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0C1425');
    g.addColorStop(0.52, '#16233D');
    g.addColorStop(1, '#080E19');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    for (var i = 0; i < 82; i++) {
      var sx = (i * 149.3) % 960;
      var sy = (i * 73.7) % 330;
      var sa = 0.16 + 0.4 * Math.abs(Math.sin(t * 0.9 + i * 1.7));
      circle(ctx, sx, sy, i % 11 === 0 ? 2 : 1.1, 'rgba(255,247,214,' + sa + ')');
    }

    var mx = 748, my = 126, mr = 58;
    var glow = ctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 3.7);
    glow.addColorStop(0, 'rgba(255,242,200,.30)');
    glow.addColorStop(0.45, 'rgba(255,238,192,.10)');
    glow.addColorStop(1, 'rgba(255,238,192,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(mx, my, mr * 3.7, 0, TAU);
    ctx.fill();

    var mg = ctx.createRadialGradient(mx - 18, my - 18, 6, mx, my, mr);
    mg.addColorStop(0, '#FFFCF0');
    mg.addColorStop(1, '#F5E1AD');
    circle(ctx, mx, my, mr, mg);

    ctx.save();
    ctx.globalAlpha = 0.45;
    circle(ctx, mx + 15, my - 12, 9, '#E8D297');
    circle(ctx, mx - 15, my + 15, 6, '#E8D297');
    circle(ctx, mx + 5, my + 25, 4, '#E8D297');
    ctx.restore();

    var lg = ctx.createLinearGradient(0, 290, 0, 540);
    lg.addColorStop(0, 'rgba(255,242,205,0)');
    lg.addColorStop(0.32, 'rgba(255,242,205,.06)');
    lg.addColorStop(1, 'rgba(255,242,205,.15)');
    ctx.fillStyle = lg;
    ctx.fillRect(0, 290, W, 250);

    ctx.save();
    ctx.globalAlpha = 0.3;
    for (var f = 0; f < 46; f++) {
      circle(ctx, 180 + ((f * 191) % 720), 432 + (f % 6) * 16, 1.5, '#FFF8DC');
    }
    ctx.restore();

    var wx = 64, wy = 246, ww = 202, wh = 254;
    ctx.save();
    ctx.strokeStyle = 'rgba(184,203,235,.20)';
    ctx.lineWidth = 7;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.strokeStyle = 'rgba(184,203,235,.15)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(wx + ww / 3, wy); ctx.lineTo(wx + ww / 3, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx + (ww * 2) / 3, wy); ctx.lineTo(wx + (ww * 2) / 3, wy + wh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx, wy + wh / 4); ctx.lineTo(wx + ww, wy + wh / 4); ctx.stroke();
    ctx.restore();

    txt(ctx, '静夜思', 74, 96, { size: 34, font: KAI, color: '#F6EDDA', glow: 'rgba(255,240,200,.4)', blur: 16 });
    txt(ctx, '唐 · 李白', 76, 126, { size: 13, color: 'rgba(240,228,200,.6)' });

    var lines = ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'];
    var starts = [3.2, 8.8, 14.4, 19.8];
    var cols = [512, 438, 364, 290];
    var lh = 45;
    for (var li = 0; li < 4; li++) {
      for (var ci = 0; ci < lines[li].length; ci++) {
        var t0 = starts[li] + ci * 0.4;
        var a = ease(seg(t, t0, t0 + 0.7));
        if (a <= 0.01) continue;
        var y = 244 + ci * lh - (1 - a) * 12;
        ctx.save();
        ctx.globalAlpha = a;
        txt(ctx, lines[li][ci], cols[li], y, {
          size: 37, font: KAI, color: '#F5ECDA', align: 'center',
          glow: 'rgba(255,238,196,.4)', blur: 16
        });
        ctx.restore();
      }
    }

    var fa = ease(seg(t, 23.5, 25.5));
    if (fa > 0.01) {
      ctx.save();
      ctx.globalAlpha = fa;
      txt(ctx, '由景入情：月光 → 疑霜 → 举头 → 低头，写尽思乡', 332, 512, {
        size: 13.5, color: 'rgba(244,236,216,.8)', align: 'left'
      });
      ctx.restore();
    }
  };

  /* ---------- 4. 水的三态变化 ---------- */
  window.DRAW.water = function (ctx, t, p) {
    bg(ctx, '#F3FBFF', '#DFF2FD');
    var temp = clamp(p.temp || 0, 0, 100);
    var m1 = ease(seg(temp, 0, 16));
    var m2 = ease(seg(temp, 58, 92));
    var bx = 150, by = 104, bw = 516, bh = 342;

    txt(ctx, '温度升高，水分子跑得越来越快', 44, 62, { size: 23, weight: 700, color: '#1E5276' });
    txt(ctx, '分子没变，改变的只是它们的“活动方式”', 44, 90, { size: 13, color: '#5E86A0' });

    ctx.save();
    ctx.shadowColor = 'rgba(90,150,190,.18)';
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 12;
    rr(ctx, bx, by, bw, bh, 24);
    ctx.fillStyle = 'rgba(255,255,255,.66)';
    ctx.fill();
    ctx.restore();
    rr(ctx, bx, by, bw, bh, 24);
    ctx.strokeStyle = 'rgba(118,176,212,.65)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.save();
    ctx.globalAlpha = 0.10 * (1 - m2);
    rr(ctx, bx + 8, by + bh * 0.4, bw - 16, bh * 0.6 - 8, 18);
    ctx.fillStyle = '#5BAFE2';
    ctx.fill();
    ctx.restore();

    var cols = 8, N = 56;
    var pos = [];
    for (var i = 0; i < N; i++) {
      var c = i % cols, row = Math.floor(i / cols);
      var ix = bx + 76 + c * 52, iy = by + bh - 50 - row * 39;
      var px = ix + Math.sin(t * 1.4 + i) * 2.2;
      var py = iy + Math.cos(t * 1.6 + i * 1.3) * 2.2;

      var sx = rnd(i) * (bw - 100) + bx + 50;
      var sy = rnd(i + 99) * (bh - 100) + by + 50;
      var lx = sx + Math.sin(t * 0.9 + i) * 13;
      var ly = sy + Math.cos(t * 1.1 + i) * 11;

      var up = (t * (55 + rnd(i + 7) * 75)) % (bh - 30);
      var gx = sx + Math.sin(t * 2 + i) * 15;
      var gy2 = by + bh - 16 - up;

      var x = lerp(px, lx, m1), y = lerp(py, ly, m1);
      x = lerp(x, gx, m2);
      y = lerp(y, gy2, m2);
      pos.push([x, y]);
    }

    if (m1 < 0.65) {
      ctx.save();
      ctx.strokeStyle = 'rgba(110,170,205,' + (0.5 * (1 - m1)) + ')';
      ctx.lineWidth = 2;
      for (var b = 0; b < N; b++) {
        if (b % cols !== cols - 1) {
          ctx.beginPath();
          ctx.moveTo(pos[b][0], pos[b][1]);
          ctx.lineTo(pos[b + 1][0], pos[b + 1][1]);
          ctx.stroke();
        }
        if (b + cols < N) {
          ctx.beginPath();
          ctx.moveTo(pos[b][0], pos[b][1]);
          ctx.lineTo(pos[b + cols][0], pos[b + cols][1]);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    for (var m = 0; m < N; m++) {
      var rad = lerp(7.4, 6.1, m1) - m2 * 0.9;
      var col = m2 > 0.5 ? 'rgba(150,212,240,.95)' : (m1 > 0.5 ? '#4B96C7' : '#8CBEDC');
      circle(ctx, pos[m][0], pos[m][1], rad, col);
      if (m1 < 0.5) {
        circle(ctx, pos[m][0] - rad * 0.3, pos[m][1] - rad * 0.3, rad * 0.3, 'rgba(255,255,255,.55)');
      }
    }

    var state, desc;
    if (temp < 8) { state = '冰（固态）'; desc = '分子排列整齐，只能原地振动'; }
    else if (temp < 78) { state = '水（液态）'; desc = '分子能滑动，但还挨在一起'; }
    else { state = '水蒸气（气态）'; desc = '分子挣脱束缚，几乎自由飞行'; }

    ctx.save();
    rr(ctx, bx + 18, by + 16, 186, 52, 14);
    ctx.fillStyle = 'rgba(255,255,255,.8)';
    ctx.fill();
    ctx.restore();
    txt(ctx, state, bx + 34, by + 41, { size: 15, weight: 700, color: '#1E5276' });
    txt(ctx, desc, bx + 34, by + 59, { size: 11, color: '#5E86A0' });

    var gx2 = 782, gyTop = 146, gh = 268;
    rr(ctx, gx2, gyTop, 24, gh, 12);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(118,176,212,.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    var fillH = gh * (temp / 100);
    ctx.save();
    ctx.beginPath();
    ctx.rect(gx2 + 3, gyTop + gh - fillH, 18, Math.max(0, fillH - 4));
    ctx.clip();
    var tg = ctx.createLinearGradient(0, gyTop + gh, 0, gyTop);
    tg.addColorStop(0, '#69B9E8');
    tg.addColorStop(0.55, '#F2A25E');
    tg.addColorStop(1, '#E4572E');
    ctx.fillStyle = tg;
    ctx.fillRect(gx2 + 3, gyTop, 18, gh);
    ctx.restore();

    circle(ctx, gx2 + 12, gyTop + gh + 12, 20, '#F7FBFE', 'rgba(118,176,212,.6)', 2);
    var bulb = ctx.createRadialGradient(gx2 + 8, gyTop + gh + 8, 2, gx2 + 12, gyTop + gh + 12, 18);
    bulb.addColorStop(0, '#F6B98C');
    bulb.addColorStop(1, temp > 60 ? '#E4572E' : '#7FC4E8');
    circle(ctx, gx2 + 12, gyTop + gh + 12, 15, bulb);

    txt(ctx, '100℃', 770, gyTop + 6, { size: 11, color: '#7E95A6', align: 'right' });
    txt(ctx, '0℃', 770, gyTop + gh, { size: 11, color: '#7E95A6', align: 'right' });
    txt(ctx, Math.round(temp) + ' ℃', 794, 496, { size: 26, weight: 700, color: '#C26740', align: 'center' });

    if (temp > 2 && temp < 12) {
      txt(ctx, '熔化中…', bx + bw - 20, by + 44, { size: 15, weight: 700, color: '#3E8FC4', align: 'right' });
    } else if (temp > 70 && temp < 95) {
      txt(ctx, '汽化中…', bx + bw - 20, by + 44, { size: 15, weight: 700, color: '#E4572E', align: 'right' });
    }
  };
})();