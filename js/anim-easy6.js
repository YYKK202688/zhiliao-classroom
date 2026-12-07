/* 小学篇追加：植树问题 / 声音的产生与传播 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 植树问题 ---------- */
  function tree(ctx, x, y, s) {
    if (s <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, s * 1.4);
    var h = 26 * s, r = 16 * s;
    rr(ctx, x - 4 * s, y - h, 8 * s, h, 2);
    ctx.fillStyle = '#B07A42';
    ctx.fill();
    circle(ctx, x, y - h - r * 0.5, r, '#5FA463', null, 0);
    circle(ctx, x - r * 0.75, y - h - r * 0.2, r * 0.75, '#6FB56F', null, 0);
    circle(ctx, x + r * 0.75, y - h - r * 0.2, r * 0.75, '#57A05C', null, 0);
    circle(ctx, x, y - h - r * 1.15, r * 0.8, '#7CC47C', null, 0);
    ctx.restore();
  }

  window.DRAW.plant = function (ctx, t) {
    bg(ctx, '#F7FBF2', '#E6F1DA');

    txt(ctx, '植树问题：先数段，再数树', 44, 60, { size: 22, weight: 700, color: '#3F6B37' });
    txt(ctx, '一条 20 米的路，每隔 5 米栽一棵，两端都栽', 44, 88, { size: 13.5, color: '#6B8A5C' });

    var roadY = 302, x0 = 100, sp = 190;
    line(ctx, 52, roadY, 908, roadY, '#CBB597', 7);
    ctx.save();
    ctx.setLineDash([14, 12]);
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(52, roadY);
    ctx.lineTo(908, roadY);
    ctx.stroke();
    ctx.restore();

    var i, x;
    for (i = 0; i < 5; i++) {
      x = x0 + i * sp;
      line(ctx, x, roadY - 8, x, roadY + 8, '#9A8465', 2.5);
      txt(ctx, (i * 5) + 'm', x, roadY + 28, { size: 12, color: '#8A7458', align: 'center' });
    }

    /* 段：橙色高亮 */
    for (i = 0; i < 4; i++) {
      var sa = seg(t, 10 + i * 0.7, 10.7 + i * 0.7);
      if (sa <= 0) continue;
      var sx = x0 + i * sp + 16, ex = x0 + (i + 1) * sp - 16;
      ctx.save();
      ctx.globalAlpha = 0.9 * sa;
      line(ctx, sx, roadY + 6, lerp(sx, ex, sa), roadY + 6, '#E8734A', 7);
      circle(ctx, sx, roadY + 6, 4.5, '#E8734A', null, 0);
      ctx.restore();
      if (sa > 0.6) txt(ctx, '第' + (i + 1) + '段', (sx + ex) / 2, roadY + 46, { size: 11.5, weight: 600, color: '#C26740', align: 'center' });
    }

    /* 树 */
    var tt = [2.6, 4.1, 5.6, 7.1, 8.6];
    for (i = 0; i < 5; i++) {
      var s = ease(seg(t, tt[i], tt[i] + 0.9));
      tree(ctx, x0 + i * sp, roadY - 4, s);
    }

    /* 计数 */
    if (t > 16.2) {
      txt(ctx, '4 ＋ 1 ＝ 5 (棵)', 60, 220, { size: 17, weight: 700, color: '#B0562E', alpha: seg(t, 16.2, 17.2) });
      txt(ctx, '（段数 4，棵数比段数多 1）', 60, 246, { size: 11.5, color: '#8A7458', alpha: seg(t, 16.6, 17.6) });
    }

    /* 算式卡 */
    card(ctx, 620, 96, 300, 106);
    txt(ctx, '20 ÷ 5 ＝ 4（段）', 644, 132, { size: 16, weight: 700, color: '#6B5A42', alpha: seg(t, 11.6, 12.6) });
    txt(ctx, '4 ＋ 1 ＝ 5（棵）', 644, 170, { size: 18, weight: 700, color: '#B0562E', alpha: seg(t, 15.2, 16.2) });

    /* 口诀 */
    card(ctx, 44, 104, 460, 88);
    txt(ctx, '口诀', 64, 130, { size: 11.5, color: '#8AA06B' });
    txt(ctx, '两端都栽：棵＝段＋1', 64, 154, { size: 15, weight: 700, color: '#3F6B37' });
    txt(ctx, '一端栽：棵＝段　｜　两端不栽：棵＝段−1', 64, 180, { size: 13.5, color: '#5C7A4C' });

    /* 三种情形 */
    var VAR = [
      ['只栽一端', '4 棵', 4, [0, 1, 2, 3]],
      ['两端不栽', '4 − 1 ＝ 3 棵', 3, [1, 2, 3]],
      ['两端都栽', '4 ＋ 1 ＝ 5 棵', 5, [0, 1, 2, 3, 4]]
    ];
    VAR.forEach(function (v, k) {
      var ca = seg(t, 18 + k * 0.8, 19 + k * 0.8);
      if (ca <= 0.01) return;
      var cx = 44 + k * 296;
      ctx.save();
      ctx.globalAlpha = ca;
      card(ctx, cx, 424, 280, 92);
      txt(ctx, v[0], cx + 20, 450, { size: 13, weight: 600, color: '#8A7458' });
      line(ctx, cx + 24, 476, cx + 256, 476, '#CBB597', 4);
      v[3].forEach(function (d) {
        circle(ctx, cx + 24 + d * 58, 476, 7, '#5FA463', null, 0);
      });
      line(ctx, cx + 24, 500, cx + 256, 500, 'rgba(232,115,74,.35)', 3);
      txt(ctx, v[1], cx + 20, 512 - 6, { size: 13.5, weight: 700, color: '#B0562E' });
      ctx.restore();
    });
  };

  /* ---------- 声音的产生与传播 ---------- */
  window.DRAW.sound = function (ctx, t) {
    bg(ctx, '#F3FAFB', '#DCEFF1');

    txt(ctx, '声音：振动产生，介质传播', 44, 60, { size: 22, weight: 700, color: '#2E6B74' });
    txt(ctx, '敲一敲音叉，声音是怎么跑出去的？', 44, 88, { size: 13.5, color: '#5E8A90' });

    var forkFade = 1 - seg(t, 18.5, 20);
    var amp = ease(seg(t, 1.2, 2.2)) * (1 - 0.4 * seg(t, 12, 18));

    if (forkFade > 0.01) {
      ctx.save();
      ctx.globalAlpha = forkFade;
      /* 音叉 */
      var fx = 210, baseY = 350;
      var wob = Math.sin(t * 46) * 3.2 * amp;
      line(ctx, fx - 6, baseY, fx - 6, baseY + 46, '#8A99A8', 8);
      rr(ctx, fx - 26, baseY - 2, 52, 12, 6);
      ctx.fillStyle = '#98A6B4';
      ctx.fill();
      ctx.strokeStyle = '#6E7E8E';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(fx - 22 + wob, baseY);
      ctx.lineTo(fx - 22 + wob, baseY - 82 - wob);
      ctx.lineTo(fx - 22 + wob, baseY - 82);
      ctx.moveTo(fx + 22 - wob, baseY);
      ctx.lineTo(fx + 22 - wob, baseY - 82);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(fx - 22, baseY);
      ctx.lineTo(fx - 10, baseY - 6);
      ctx.lineTo(fx + 10, baseY - 6);
      ctx.lineTo(fx + 22, baseY);
      ctx.stroke();
      /* 粒子振动 */
      for (var pi = 0; pi < 8; pi++) {
        var pr = 52 + rnd(pi) * 70, pa = rnd(pi + 3) * TAU;
        var jx = Math.sin(t * 34 + pi) * 2.5 * amp;
        circle(ctx, fx + Math.cos(pa) * pr + jx, baseY - 60 + Math.sin(pa) * 46, 2.6, 'rgba(46,107,116,.45)', null, 0);
      }
      /* 锤子 */
      if (t < 2.4) {
        var swing = ease(seg(t, 0.4, 1.2));
        var hx = lerp(fx - 150, fx - 44, swing), hy = lerp(baseY - 190, baseY - 96, swing);
        line(ctx, hx - 24, hy - 26, hx, hy, '#A08A6A', 7);
        rr(ctx, hx - 14, hy - 12, 30, 24, 6);
        ctx.fillStyle = '#C0392B';
        ctx.fill();
      }
      txt(ctx, '振动 → 声音', fx, baseY + 84, { size: 14, weight: 700, color: '#2E6B74', align: 'center', alpha: seg(t, 2.6, 3.6) });
      ctx.restore();
    }

    /* 声波圆弧 + 耳朵 */
    var arcA = seg(t, 6, 7) * (1 - seg(t, 12.4, 13.6));
    if (arcA > 0.01) {
      ctx.save();
      ctx.globalAlpha = arcA;
      for (var ak = 0; ak < 3; ak++) {
        var r = 60 + ((t - 6) * 88 + ak * 62) % 190;
        ctx.strokeStyle = 'rgba(46,107,116,' + (0.65 * (1 - r / 260)) + ')';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(230, 288, r, -0.85, 0.85);
        ctx.stroke();
      }
      /* 耳朵 */
      var ex = 800, ey = 250;
      ctx.strokeStyle = '#C98A6A';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(ex, ey, 34, -2.4, 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex - 6, ey, 16, -2.2, 1.4);
      ctx.stroke();
      txt(ctx, '耳朵收到啦', ex, ey + 62, { size: 12.5, color: '#8A6A55', align: 'center' });
      txt(ctx, '声波一圈圈传开', 470, 172, { size: 14, weight: 700, color: '#2E6B74', align: 'center' });
      ctx.restore();
    }

    /* 介质速度 */
    var barsA = seg(t, 13, 14) * (1 - seg(t, 18.4, 19.4));
    if (barsA > 0.01) {
      ctx.save();
      ctx.globalAlpha = barsA;
      txt(ctx, '传播速度：固 ＞ 液 ＞ 气', 240, 306, { size: 14.5, weight: 700, color: '#2E6B74' });
      var MED = [['钢铁', 400, '#5B8FD0', '5200 m/s'], ['水', 268, '#4BC0C0', '1500 m/s'], ['空气', 150, '#F0A05A', '340 m/s']];
      MED.forEach(function (m, mi) {
        var ba = seg(t, 13.4 + mi * 0.5, 14.4 + mi * 0.5);
        var by = 330 + mi * 38;
        txt(ctx, m[0], 150, by + 7, { size: 14, weight: 700, color: '#4A6A70', align: 'right' });
        rr(ctx, 170, by - 11, 460, 22, 11);
        ctx.fillStyle = 'rgba(255,255,255,.7)';
        ctx.fill();
        ctx.save();
        ctx.globalAlpha = barsA * ba;
        rr(ctx, 172, by - 9, lerp(0, m[1], ba), 18, 9);
        ctx.fillStyle = m[2];
        ctx.fill();
        ctx.restore();
        txt(ctx, m[3], 640, by + 5, { size: 12.5, weight: 600, color: '#6A8890', alpha: ba });
      });
      ctx.restore();
    }

    /* 真空罩 */
    var domeA = seg(t, 19, 20.2);
    if (domeA > 0.01) {
      ctx.save();
      ctx.globalAlpha = domeA;
      var cx = 520, cy = 250, R = 118;
      var air = 1 - ease(seg(t, 20.5, 23.2));
      /* 玻璃罩 */
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI, TAU);
      ctx.lineTo(cx + R, cy + 112);
      ctx.lineTo(cx - R, cy + 112);
      ctx.closePath();
      ctx.fillStyle = 'rgba(205,228,240,.18)';
      ctx.fill();
      ctx.strokeStyle = '#9FB8CC';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      rr(ctx, cx - R - 16, cy + 112, 2 * R + 32, 14, 7);
      ctx.fillStyle = '#A9B6C0';
      ctx.fill();
      /* 铃铛 */
      var swing = Math.sin(t * 4) * 4;
      ctx.strokeStyle = '#7A8894';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + swing, cy - 24);
      ctx.lineTo(cx + swing, cy + 26);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + swing, cy + 66, 30, Math.PI, TAU);
      ctx.closePath();
      ctx.fillStyle = '#D9C07A';
      ctx.fill();
      ctx.strokeStyle = '#A88A4A';
      ctx.lineWidth = 2;
      ctx.stroke();
      circle(ctx, cx + swing, cy + 74, 5, '#8A7440', null, 0);
      /* 空气粒子 */
      for (var ai = 0; ai < 12; ai++) {
        var ang = rnd(ai + 9) * Math.PI * 2, rad = 30 + rnd(ai + 2) * 76;
        if (Math.sin(ang) > 0.85) continue;
        circle(ctx, cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad * 0.8 + 20, 2.2, 'rgba(120,150,170,' + (0.55 * air) + ')', null, 0);
      }
      /* 声弧 */
      for (var sk = 0; sk < 2; sk++) {
        var sr = 26 + ((t * 70 + sk * 40) % 66);
        ctx.strokeStyle = 'rgba(200,120,90,' + (0.5 * air) + ')';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx + swing, cy + 66, sr, -1.1, 1.1);
        ctx.stroke();
      }
      /* 抽气泵 */
      rr(ctx, cx + R + 34, cy + 52, 86, 62, 10);
      ctx.fillStyle = '#E4E9EE';
      ctx.fill();
      ctx.strokeStyle = '#8A99A8';
      ctx.lineWidth = 2;
      ctx.stroke();
      line(ctx, cx + R, cy + 96, cx + R + 34, cy + 96, '#8A99A8', 3);
      txt(ctx, '抽气', cx + R + 77, cy + 90, { size: 12, weight: 600, color: '#6A7A88', align: 'center' });
      if (t > 23.2) {
        var sA = seg(t, 23.2, 24.2);
        ctx.save();
        ctx.globalAlpha = sA;
        rr(ctx, cx - 96, cy + 128, 192, 40, 20);
        ctx.fillStyle = 'rgba(217,80,64,.9)';
        ctx.fill();
        txt(ctx, '真空不能传声 ✗', cx, cy + 153, { size: 13.5, weight: 700, color: '#FFFFFF', align: 'center' });
        ctx.restore();
      }
      ctx.restore();
    }

    /* 口诀 */
    var ka = seg(t, 23.8, 25);
    if (ka > 0.01) {
      ctx.save();
      ctx.globalAlpha = ka;
      card(ctx, 44, 424, 400, 100);
      txt(ctx, '口诀', 64, 450, { size: 11.5, color: '#8AA0A8' });
      txt(ctx, '声音靠振动产生，传播要靠介质', 64, 474, { size: 13.5, weight: 700, color: '#2E6B74' });
      txt(ctx, '固快液次气最慢，真空里面传不动', 64, 496, { size: 13.5, weight: 700, color: '#2E6B74' });
      txt(ctx, '钢铁 5200 ＞ 水 1500 ＞ 空气 340（m/s）', 64, 516, { size: 11, color: '#6A8890' });
      ctx.restore();
    }
  };
})();