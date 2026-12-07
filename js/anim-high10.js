/* 高中物理：圆周运动 / 电场 / 磁场与洛伦兹力 / 交变电流 / 光学全反射 / 热学 / 玻尔模型 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 60, { size: 22, weight: 700, color: '#24406E' });
    txt(ctx, sub, 44, 88, { size: 13, color: '#6E87A8' });
  }

  function motto(ctx, s, color) {
    card(ctx, 44, 430, 420, 78);
    txt(ctx, '口诀', 66, 458, { size: 12, color: '#5F7FB0' });
    txt(ctx, s, 66, 486, { size: 15, weight: 700, color: color || '#2E5A8F' });
  }

  function formBox(ctx, x, y, w, h, tag, body, color) {
    card(ctx, x, y, w, h);
    rr(ctx, x, y, 6, h, 3);
    ctx.fillStyle = color;
    ctx.fill();
    txt(ctx, tag, x + 22, y + 30, { size: 12, color: color });
    txt(ctx, body, x + 22, y + 56, { size: 15, weight: 700, color: '#2C3A57' });
  }

  /* ---------- 1. 圆周运动 ---------- */
  window.DRAW.circMotion = function (ctx, t, p) {
    bg(ctx, '#F7FAFF', '#E6EEFA');
    head(ctx, '圆周运动：速度与向心加速度', '速度沿切线，加速度始终指向圆心');

    var r = clamp(p.r == null ? 110 : p.r, 70, 145);
    var cx = 330, cy = 270;
    var om = 1.15;
    var ang = t * om;

    /* 轨道 */
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.strokeStyle = 'rgba(74,127,224,.35)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    /* 半径虚线 */
    line(ctx, cx, cy, cx + r * Math.cos(ang), cy + r * Math.sin(ang), 'rgba(120,140,175,.6)', 1.5, [6, 5]);
    txt(ctx, 'r', cx + r * 0.5 * Math.cos(ang) - 6, cy + r * 0.5 * Math.sin(ang) - 8, { size: 13, weight: 700, color: '#6E87A8' });

    /* 运动残影 */
    for (var k = 1; k <= 4; k++) {
      var aa = ang - k * 0.16;
      circle(ctx, cx + r * Math.cos(aa), cy + r * Math.sin(aa), 7 - k, 'rgba(74,127,224,' + (0.22 - k * 0.04) + ')');
    }

    /* 小球 */
    var bx = cx + r * Math.cos(ang), by = cy + r * Math.sin(ang);
    circle(ctx, bx, by, 11, '#FFFFFF', '#2E5A8F', 3);

    /* 速度：切线 */
    var tx = -Math.sin(ang), ty = Math.cos(ang);
    arrow(ctx, bx, by, bx + tx * 72, by + ty * 72, '#2F8F7A', 3.5, 12, 1);
    txt(ctx, 'v（切向）', bx + tx * 92, by + ty * 92, { size: 12.5, weight: 700, color: '#227158', align: 'center' });

    /* 向心加速度 */
    var nx = -Math.cos(ang), ny = -Math.sin(ang);
    arrow(ctx, bx, by, bx + nx * 52, by + ny * 52, '#E8874A', 3.5, 12, 1);
    txt(ctx, 'a（指向圆心）', bx + nx * 78, by + ny * 78 + 4, { size: 12.5, weight: 700, color: '#B0562E', align: 'center' });

    /* 圆心标记 */
    circle(ctx, cx, cy, 4, '#6E87A8');

    /* 右侧公式 */
    formBox(ctx, 600, 130, 320, 92, '线速度', 'v ＝ ωr ＝ 2πr / T', '#2F8F7A');
    formBox(ctx, 600, 236, 320, 92, '向心加速度', 'a ＝ v² / r ＝ ω²r', '#E8874A');
    formBox(ctx, 600, 342, 320, 72, '向心力', 'F ＝ mv² / r', '#4A7FE0');
    txt(ctx, '速度方向每一刻都在变 → 一定有加速度', 600, 240 + 130, { size: 11.5, color: '#8A9AB0' });
    motto(ctx, '速度沿切线，加速度指圆心', '#2E5A8F');
  };

  /* ---------- 2. 电场 ---------- */
  window.DRAW.efield = function (ctx, t, p) {
    bg(ctx, '#FFF8F5', '#FBE9E2');
    head(ctx, '电场与电场线', '场线越密场强越大，正电荷顺场线受力');

    var qx = 300, qy = 290;
    var RA = 250;

    /* 场线：放射状 */
    var N = 12;
    for (var i = 0; i < N; i++) {
      var a0 = (i / N) * TAU + 0.13;
      var r0 = 40, r1 = 232;
      var grown = ease(seg(t, 0.4 + (i % 4) * 0.12, 1.4 + (i % 4) * 0.12));
      var x1 = qx + Math.cos(a0) * r0, y1 = qy + Math.sin(a0) * r0;
      var x2 = qx + Math.cos(a0) * lerp(r0, r1, grown), y2 = qy + Math.sin(a0) * lerp(r0, r1, grown);
      line(ctx, x1, y1, x2, y2, 'rgba(224,124,92,.55)', 1.6);
      if (grown > 0.9) {
        var ax = qx + Math.cos(a0) * (r1 - 4), ay = qy + Math.sin(a0) * (r1 - 4);
        var hx = Math.cos(a0), hy = Math.sin(a0);
        ctx.save();
        ctx.fillStyle = 'rgba(224,124,92,.75)';
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax - hx * 11 + hy * 5, ay - hy * 11 - hx * 5);
        ctx.lineTo(ax - hx * 11 - hy * 5, ay - hy * 11 + hx * 5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    /* 点电荷 */
    circle(ctx, qx, qy, 22, '#E8734A', '#C25532', 2);
    txt(ctx, '＋', qx, qy + 8, { size: 22, weight: 700, color: '#FFFFFF', align: 'center' });
    txt(ctx, '点电荷 Q', qx, qy + 48, { size: 12.5, weight: 700, color: '#B0562E', align: 'center' });

    /* 试探电荷 */
    var rq = clamp(p.r == null ? 150 : p.r, 80, 230);
    var tq = seg(t, 3, 4);
    var qpx = 620, qpy = 290;
    if (tq > 0.01) {
      ctx.save();
      ctx.globalAlpha = tq;
      line(ctx, qx, qy, qpx, qpy, 'rgba(140,120,110,.45)', 1.5, [6, 5]);
      txt(ctx, 'r', (qx + qpx) / 2, qy - 12, { size: 13, weight: 700, color: '#8A7A6E', align: 'center' });
      circle(ctx, qpx, qpy, 13, '#FFFFFF', '#4A7FE0', 2.5);
      txt(ctx, '＋q', qpx, qpy + 5, { size: 11, weight: 700, color: '#2E5A8F', align: 'center' });
      var fLen = clamp(9000 / (rq * rq) * 2.4, 16, 70);
      arrow(ctx, qpx, qpy, qpx + fLen + 14, qpy, '#4A7FE0', 3, 11, tq);
      txt(ctx, 'F 沿场线向外', qpx + 30, qpy - 18, { size: 12, weight: 700, color: '#2E5A8F', alpha: seg(t, 5, 6) });
      ctx.restore();
    }

    /* 公式与说明 */
    formBox(ctx, 600, 384, 320, 92, '场强', 'E ＝ kQ / r²，方向沿场线', '#B0562E');
    txt(ctx, '距离变成 2 倍，场强只剩 1/4', 600, 372, { size: 11.5, color: '#8A7A6E' });
    txt(ctx, '（负电荷受力方向与场线相反）', 600, 500, { size: 11.5, color: '#8A7A6E' });
    motto(ctx, '场线密处场强大，正电荷顺场线', '#B0562E');
  };

  /* ---------- 3. 磁场与洛伦兹力 ---------- */
  window.DRAW.mfield = function (ctx, t) {
    bg(ctx, '#F5F8FD', '#E4EAF6');
    head(ctx, '磁场与洛伦兹力', '电流的磁场环绕导线，洛伦兹力让粒子拐弯');

    /* 左：通电直导线的磁场（俯视透视椭圆） */
    var wx = 210, wy0 = 150, wy1 = 430;
    line(ctx, wx, wy0, wx, wy1, '#8A6F4E', 5);
    arrow(ctx, wx, 400, wx, 250, '#E8734A', 3, 10, 1);
    txt(ctx, 'I', wx - 18, 300, { size: 14, weight: 700, color: '#C25532', align: 'center' });

    for (var k = 0; k < 3; k++) {
      var ra = 46 + k * 34;
      var grow = ease(seg(t, 1 + k * 0.5, 2 + k * 0.5));
      ctx.save();
      ctx.globalAlpha = grow * 0.9;
      ctx.beginPath();
      ctx.ellipse(wx, 290, ra, ra * 0.42, 0, 0, TAU);
      ctx.strokeStyle = 'rgba(74,127,224,.6)';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      /* 环绕方向箭头 */
      var ea = 0.9 + t * 0.5;
      var ex = wx + ra * Math.cos(ea), ey = 290 + ra * 0.42 * Math.sin(ea);
      var dx2 = -ra * Math.sin(ea), dy2 = ra * 0.42 * Math.cos(ea);
      var dl = Math.hypot(dx2, dy2);
      arrow(ctx, ex, ey, ex + dx2 / dl * 16, ey + dy2 / dl * 16, '#4A7FE0', 2, 8, 1);
      ctx.restore();
    }
    txt(ctx, '磁感线是闭合的同心圆', 210, 470, { size: 12, color: '#6E87A8', align: 'center' });
    txt(ctx, '右手：拇指指电流，四指绕磁场', 210, 494, { size: 12, weight: 700, color: '#2E5A8F', align: 'center' });

    /* 右：匀强磁场中粒子偏转 */
    var bx0 = 470, bx1 = 900, by0 = 140, by1 = 400;
    for (var gx = bx0; gx <= bx1; gx += 42) {
      for (var gy = by0; gy <= by1; gy += 40) {
        txt(ctx, '×', gx, gy, { size: 13, color: 'rgba(120,135,175,.5)', align: 'center' });
      }
    }
    txt(ctx, 'B 垂直纸面向里', bx1 - 30, by0 - 12, { size: 12, weight: 700, color: '#5B6E96', align: 'right', alpha: seg(t, 3, 4) });

    /* 粒子轨迹：从上向下进入，向右偏转 */
    var cx2 = 800, cy2 = 232, R2 = 118;
    var prog = ease(seg(t, 4, 12));
    if (prog > 0.01) {
      var angEnd = Math.PI * 0.92 * prog;
      ctx.save();
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.arc(cx2, cy2, R2, Math.PI, Math.PI + angEnd);
      ctx.stroke();
      ctx.restore();

      var pa = Math.PI + angEnd;
      var px = cx2 + R2 * Math.cos(pa), py = cy2 + R2 * Math.sin(pa);
      /* 速度切向 */
      var vx = -Math.sin(pa), vy = Math.cos(pa);
      arrow(ctx, px, py, px + vx * 46, py + vy * 46, '#2F8F7A', 3, 10, 1);
      txt(ctx, 'v', px + vx * 60, py + vy * 60, { size: 13, weight: 700, color: '#227158', align: 'center' });
      /* 洛伦兹力指向圆心 */
      var fx = cx2 - px, fy = cy2 - py;
      var fl = Math.hypot(fx, fy);
      arrow(ctx, px, py, px + fx / fl * 44, py + fy / fl * 44, '#E8874A', 3, 10, 1);
      txt(ctx, 'F', px + fx / fl * 58, py + fy / fl * 58 + 4, { size: 13, weight: 700, color: '#B0562E', align: 'center' });
      circle(ctx, px, py, 9, '#FFFFFF', '#6B5FA8', 3);
      /* 直角标记 */
      txt(ctx, 'F ⊥ v', cx2 - 96, cy2 - 34, { size: 12, weight: 700, color: '#B0562E', align: 'center', alpha: seg(t, 9, 10) });
    }
    formBox(ctx, 470, 424, 430, 78, '洛伦兹力', 'F ＝ qvB（方向垂直 v 与 B）｜r ＝ mv / (qB)', '#6B5FA8');
    motto(ctx, '只改方向不改速率', '#2E5A8F');
  };

  /* ---------- 4. 交变电流 ---------- */
  window.DRAW.acCurrent = function (ctx, t, p) {
    bg(ctx, '#FFFBF2', '#F6EBDA');
    head(ctx, '交变电流：线圈转动产生正弦电', '线圈一转，正弦波就出来了');

    var om = clamp(p.om == null ? 1 : p.om, 0.4, 2.2);
    var th = t * om * 0.9;

    /* 左：磁场中的线圈 */
    var cx = 250, cy = 260;
    for (var gx = 100; gx <= 400; gx += 44) {
      for (var gy = 150; gy <= 380; gy += 42) {
        txt(ctx, '×', gx, gy, { size: 12, color: 'rgba(150,135,110,.42)', align: 'center' });
      }
    }
    txt(ctx, 'B', 112, 172, { size: 14, weight: 700, color: '#8A7450', align: 'left' });
    txt(ctx, '匀强磁场', 112, 140, { size: 12, weight: 700, color: '#9A8A6A' });

    /* 转轴（竖直虚点线） */
    line(ctx, cx, 130, cx, 400, 'rgba(150,140,120,.6)', 1.5, [5, 6]);
    /* 线圈：投影宽度随 cos 变化 */
    var half = 78 * Math.abs(Math.cos(th)) + 10;
    var tall = 92;
    ctx.save();
    ctx.strokeStyle = '#C25532';
    ctx.lineWidth = 4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.rect(cx - half, cy - tall, half * 2, tall * 2);
    ctx.stroke();
    ctx.restore();
    /* 边上的小箭头表示电流 */
    var sgn = Math.cos(th) >= 0 ? 1 : -1;
    var ia = seg(t, 6, 7);
    if (ia > 0.01) {
      arrow(ctx, cx - half, cy - tall + 18, cx - half, cy - tall + 56, '#2F8F7A', 2.5, 9, ia);
      arrow(ctx, cx + half, cy + tall - 18, cx + half, cy + tall - 56, '#2F8F7A', 2.5, 9, ia * Math.abs(sgn));
    }
    txt(ctx, '线圈绕轴匀速转动', cx, 420, { size: 12, color: '#9A8A6A', align: 'center' });

    /* 右：正弦波形 */
    var ox = 500, oy = 300, wv = 420, amp = 86;
    arrow(ctx, ox, oy, ox + wv + 12, oy, '#8A9AB0', 2, 10, 1);
    arrow(ctx, ox, oy + amp + 16, ox, oy - amp - 16, '#8A9AB0', 2, 10, 1);
    txt(ctx, 'e', ox - 16, oy - amp - 24, { size: 13, weight: 700, color: '#8A9AB0' });
    txt(ctx, 't', ox + wv + 18, oy + 4, { size: 13, weight: 700, color: '#8A9AB0' });
    line(ctx, ox, oy - amp, ox + wv, oy - amp, 'rgba(180,170,150,.4)', 1, [5, 5]);
    line(ctx, ox, oy + amp, ox + wv, oy + amp, 'rgba(180,170,150,.4)', 1, [5, 5]);
    txt(ctx, '＋E₀', ox - 30, oy - amp + 4, { size: 11.5, color: '#9A8A6A' });
    txt(ctx, '－E₀', ox - 30, oy + amp + 4, { size: 11.5, color: '#9A8A6A' });

    /* 曲线随 t 展开 */
    var spanT = 12;
    var uw = wv / spanT;
    ctx.save();
    ctx.strokeStyle = '#E8734A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    var tt0 = Math.max(0, t - spanT);
    var started = false;
    for (var s = tt0; s <= t; s += 0.04) {
      var xx = ox + (s - tt0) * uw;
      var yy = oy - Math.sin(s * om * 1.2) * amp;
      if (!started) { ctx.moveTo(xx, yy); started = true; }
      else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
    ctx.restore();

    /* 当前点 */
    var cxp = ox + (t - tt0) * uw;
    var cyp = oy - Math.sin(t * om * 1.2) * amp;
    circle(ctx, cxp, cyp, 7, '#E8734A', '#FFFFFF', 2);

    formBox(ctx, 600, 420, 300, 76, '瞬时电动势', 'e ＝ E₀ sin ωt，E₀ ＝ NBSω', '#B0562E');
    motto(ctx, '线圈一转，正弦波就来', '#8A5A1E');
  };

  /* ---------- 5. 光的折射与全反射 ---------- */
  window.DRAW.optics = function (ctx, t, p) {
    bg(ctx, '#F6FBFA', '#E2F0EE');
    head(ctx, '光的折射与全反射', '从密到疏，超过临界角就只剩反射');

    var angle = clamp(p.angle == null ? 30 : p.angle, 8, 82);
    var ix = 480, iy = 300;
    var n = 1.5;
    var crit = Math.asin(1 / n) * 180 / Math.PI;

    /* 两种介质 */
    ctx.fillStyle = 'rgba(96,160,190,.13)';
    ctx.fillRect(0, iy, W, H - iy);
    line(ctx, 0, iy, W, iy, '#6BA0B8', 2.5);
    txt(ctx, '空气 n ＝ 1', 50, iy - 16, { size: 12.5, weight: 700, color: '#4A7E6E' });
    txt(ctx, '玻璃 n ＝ 1.5', 50, iy + 28, { size: 12.5, weight: 700, color: '#3C7C92' });

    /* 法线 */
    line(ctx, ix, iy - 190, ix, iy + 190, 'rgba(120,140,150,.55)', 1.5, [7, 6]);
    txt(ctx, '法线', ix + 8, iy - 196, { size: 11.5, color: '#7A8E96' });

    var th = angle * Math.PI / 180;
    /* 入射光：从下方（介质内部）射向 O */
    var inLen = 210;
    var sx = ix - Math.sin(th) * inLen, sy = iy + Math.cos(th) * inLen;
    arrow(ctx, sx, sy, ix, iy, '#2F8F7A', 3.2, 12, 1);
    txt(ctx, '入射角 θ₁ ＝ ' + angle + '°', (sx + ix) / 2 - 84, (sy + iy) / 2 + 6, { size: 12.5, weight: 700, color: '#227158', align: 'left' });

    /* 反射光 */
    var rex = ix + Math.sin(th) * inLen, rey = iy + Math.cos(th) * inLen;
    arrow(ctx, ix, iy, rex, rey, 'rgba(47,143,122,.65)', 2.6, 11, 1);
    txt(ctx, '反射光', rex + 8, rey + 16, { size: 12, color: 'rgba(34,113,88,.85)' });

    /* 折射光 */
    var sin2 = n * Math.sin(th);
    var total = sin2 > 1;
    if (!total) {
      var th2 = Math.asin(sin2);
      var rx = ix + Math.sin(th2) * 190, ry = iy - Math.cos(th2) * 190;
      arrow(ctx, ix, iy, rx, ry, '#E8734A', 3.2, 12, 1);
      var deg2 = Math.round(th2 * 180 / Math.PI);
      txt(ctx, '折射角 θ₂ ＝ ' + deg2 + '°', rx - 6, ry - 14, { size: 12.5, weight: 700, color: '#B0562E', align: 'center' });
      txt(ctx, 'θ₂ ＞ θ₁：远离法线', ix + 120, iy - 216, { size: 11.5, color: '#B0562E', alpha: seg(t, 8, 9) });
    }

    /* 临界角标记 */
    var ca = crit * Math.PI / 180;
    var cxA = ix - Math.sin(ca) * 200, cyA = iy + Math.cos(ca) * 200;
    line(ctx, ix, iy, cxA, cyA, 'rgba(180,80,80,.4)', 1.5, [4, 6]);
    txt(ctx, '临界角 41.8°', ix - Math.sin(ca) * 120 - 4, iy + Math.cos(ca) * 120 - 8, { size: 11.5, color: 'rgba(180,80,80,.9)', align: 'right' });

    if (total) {
      var fa = seg(t, 6, 7.5);
      ctx.save();
      ctx.globalAlpha = fa;
      card(ctx, 560, 130, 360, 96, '#FFF4F2', '#F0BFAF');
      txt(ctx, '全反射！', 584, 166, { size: 18, weight: 700, color: '#C24A38' });
      txt(ctx, '入射角 ＞ 临界角，折射光消失', 584, 196, { size: 12.5, color: '#8A5A4E' });
      txt(ctx, '光全部被反射回玻璃里', 584, 220, { size: 12, color: '#8A5A4E' });
      ctx.restore();
    } else {
      txt(ctx, 'sinθ₁ / sinθ₂ ＝ n', 600, 500, { size: 13, weight: 700, color: '#3C7C92' });
    }
    motto(ctx, '密到疏，超过临界角就全反射', '#2E6B74');
  };

  /* ---------- 6. 热学：做功与内能 ---------- */
  window.DRAW.thermo = function (ctx, t, p) {
    bg(ctx, '#FFF9F6', '#F8E8E2');
    head(ctx, '做功与内能：热力学第一定律', '压缩气体做功，内能增加、温度升高');

    var pos = clamp(p.pos == null ? 50 : p.pos, 0, 100);   /* 0 = 最松，100 = 压到最小 */
    var x0 = 130, x1 = 360, yTop = 190, yBot = 420;
    var pistonX = lerp(360, 190, pos / 100);

    /* 气缸 */
    ctx.save();
    ctx.strokeStyle = '#8A7A6E';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x0 - 8, yTop);
    ctx.lineTo(x0, yTop);
    ctx.lineTo(x0, yBot);
    ctx.lineTo(x0 - 8, yBot);
    ctx.moveTo(x0, yBot);
    ctx.lineTo(x1 + 34, yBot);
    ctx.lineTo(x1 + 34, yTop);
    ctx.moveTo(x0, yTop);
    ctx.lineTo(x1 + 34, yTop);
    ctx.stroke();
    ctx.restore();

    /* 气体分子 */
    var speed = 0.5 + pos / 60;
    for (var i = 0; i < 16; i++) {
      var bx = rnd(i * 3.1);
      var by = rnd(i * 7.7 + 1.3);
      var px = x0 + 24 + ((bx * (pistonX - x0 - 40) + t * 40 * speed * (bx > 0.5 ? 1 : -1)) % (pistonX - x0 - 48) + (pistonX - x0 - 48)) % (pistonX - x0 - 48);
      var py = lerp(yTop + 22, yBot - 22, (by + t * 0.28 * speed) % 1);
      circle(ctx, px, py, 4.5, 'rgba(224,124,92,' + (0.55 + pos / 260) + ')');
    }

    /* 活塞 */
    ctx.save();
    ctx.fillStyle = 'rgba(140,125,115,.9)';
    ctx.fillRect(pistonX, yTop - 6, 14, yBot - yTop + 12);
    ctx.restore();
    txt(ctx, '活塞', pistonX + 8, yTop - 18, { size: 11.5, color: '#8A7A6E', align: 'center' });
    /* 压缩方向箭头 */
    if (pos > 6) {
      arrow(ctx, pistonX + 96, (yTop + yBot) / 2, pistonX + 22, (yTop + yBot) / 2, '#4A7FE0', 3, 11, 1);
      txt(ctx, '外界做功 W ＞ 0', pistonX + 100, (yTop + yBot) / 2 - 16, { size: 12, weight: 700, color: '#2E5A8F' });
    }

    /* 温度/内能条 */
    var barX = 560, barY = 200, barH = 190;
    txt(ctx, '内能 U', barX, barY - 16, { size: 12.5, weight: 700, color: '#B0562E' });
    rr(ctx, barX, barY, 46, barH, 10);
    ctx.strokeStyle = 'rgba(200,140,120,.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    var fillH = lerp(48, barH, pos / 100);
    ctx.save();
    rr(ctx, barX, barY + barH - fillH, 46, fillH, 10);
    ctx.fillStyle = 'rgba(232,115,74,.75)';
    ctx.fill();
    ctx.restore();
    txt(ctx, '温度 ' + Math.round(27 + pos * 0.9) + '℃', barX + 60, barY + barH - fillH + 20, { size: 12.5, weight: 700, color: '#B0562E' });
    txt(ctx, '分子平均速率变大', barX + 60, barY + barH - fillH + 44, { size: 11.5, color: '#9A8A80' });

    /* 公式 */
    formBox(ctx, 600, 404, 320, 100, '热力学第一定律', 'ΔU ＝ W ＋ Q', '#B0562E');
    txt(ctx, '压缩：W ＞ 0 → ΔU ＞ 0；膨胀：W ＜ 0 → ΔU ＜ 0', 620, 490, { size: 10.5, color: '#9A8A80' });
    motto(ctx, '压缩做功内能增，膨胀对外内能减', '#8A5A40');
  };

  /* ---------- 7. 玻尔模型 ---------- */
  window.DRAW.bohr = function (ctx, t) {
    bg(ctx, '#1D2233', '#2A2740');

    var g = ctx.createRadialGradient(200, 210, 20, 200, 210, 300);
    g.addColorStop(0, 'rgba(120,150,235,.16)');
    g.addColorStop(1, 'rgba(120,150,235,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    txt(ctx, '玻尔模型与能级跃迁', 44, 60, { size: 22, weight: 700, color: '#E6EBFF' });
    txt(ctx, '高能级跳到低能级，放出光子', 44, 88, { size: 13, color: 'rgba(200,212,245,.75)' });

    /* 原子核 */
    circle(ctx, 190, 268, 26, '#E8874A', '#C25532', 2);
    txt(ctx, '核', 190, 274, { size: 14, weight: 700, color: '#FFFFFF', align: 'center' });

    /* 能级线 */
    var levels = [[1, -13.6, 420], [2, -3.4, 340], [3, -1.51, 280], [4, -0.85, 240]];
    levels.forEach(function (lv) {
      var x1 = 330, x2 = 800;
      line(ctx, x1, lv[2], x2, lv[2], 'rgba(140,160,220,.45)', 2);
      txt(ctx, 'n＝' + lv[0], x1 - 16, lv[2] + 5, { size: 12.5, weight: 700, color: 'rgba(200,212,245,.9)', align: 'right' });
      txt(ctx, lv[1] + ' eV', x2 + 10, lv[2] + 5, { size: 11.5, color: 'rgba(170,186,225,.8)' });
    });

    /* 发射：n3 → n2 */
    var emit = ease(seg(t, 4, 5));
    var drop = ease(seg(t, 5, 6.5));
    var photon = seg(t, 6.5, 8);
    var e1y = lerp(280, 340, drop);
    var ex = 470;
    if (emit > 0.01) {
      ctx.save();
      ctx.globalAlpha = emit;
      circle(ctx, ex, e1y, 8, '#9BB0FF', '#6E86D8', 2);
      ctx.restore();
      if (drop > 0.02 && drop < 1) {
        line(ctx, ex, 280, ex, e1y, 'rgba(155,176,255,.7)', 2, [5, 5]);
      }
    }
    if (photon > 0.01) {
      /* 光子波包 */
      var ppx = lerp(ex, 860, photon);
      ctx.save();
      ctx.strokeStyle = 'rgba(255,120,110,.95)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (var w2 = 0; w2 <= 46; w2 += 1.5) {
        var yy2 = 310 + Math.sin(w2 / 4.2) * 9 * Math.min(1, w2 / 10);
        if (w2 === 0) ctx.moveTo(ppx + w2, yy2);
        else ctx.lineTo(ppx + w2, yy2);
      }
      ctx.stroke();
      ctx.restore();
      txt(ctx, '光子 hν ＝ 1.89 eV', 700, 368, { size: 12.5, weight: 700, color: '#FF9C8E', alpha: seg(t, 7, 8) });
    }

    /* 吸收：n1 → n3 */
    var abs1 = seg(t, 12, 13);
    var rise = ease(seg(t, 13, 15));
    if (abs1 > 0.01) {
      var ax = 760;
      var ay = lerp(420, 280, rise);
      ctx.save();
      ctx.globalAlpha = abs1;
      circle(ctx, ax, ay, 8, '#9BB0FF', '#6E86D8', 2);
      ctx.restore();
      if (rise > 0.02) {
        line(ctx, ax, 420, ax, ay, 'rgba(155,176,255,.55)', 2, [5, 5]);
      }
      if (rise > 0.55) {
        arrow(ctx, 700, 386, 700, 320, 'rgba(255,120,110,.9)', 2.5, 10, seg(t, 14, 15));
        txt(ctx, '吸收光子', 766, 400, { size: 12, weight: 700, color: '#FF9C8E', align: 'center', alpha: seg(t, 14, 15) });
      }
    }

    /* 说明区 */
    ctx.save();
    ctx.globalAlpha = seg(t, 2, 3);
    card(ctx, 330, 452, 590, 66, 'rgba(38,44,68,.85)', 'rgba(120,140,200,.35)');
    txt(ctx, 'Eₙ ＝ －13.6 / n² eV　｜　hν ＝ E高 － E低', 352, 480, { size: 13.5, weight: 700, color: '#D6DEF8' });
    txt(ctx, '第 2 阶段：n＝1 吸收光子跃迁到 n＝3', 352, 504, { size: 11.5, color: 'rgba(190,202,238,.8)' });
    ctx.restore();

    /* 口诀 */
    card(ctx, 44, 452, 260, 66, 'rgba(38,44,68,.85)', 'rgba(120,140,200,.35)');
    txt(ctx, '口诀', 66, 478, { size: 11, color: 'rgba(190,202,238,.7)' });
    txt(ctx, '高跳低放，低跳高吸', 66, 502, { size: 14, weight: 700, color: '#FFD9A8' });
  };
})();