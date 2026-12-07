/* 小学技巧：凑十法 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line;
  var card = A.card, circle = A.circle;

  function cellPos(x0, y0, idx, cs) {
    var col = idx % 5, row = Math.floor(idx / 5);
    return [x0 + col * cs + cs / 2, y0 + row * cs + cs / 2];
  }

  function frame(ctx, x0, y0, cs, fill) {
    rr(ctx, x0 - 8, y0 - 8, cs * 5 + 16, cs * 2 + 16, 14);
    ctx.fillStyle = fill;
    ctx.fill();
    for (var i = 0; i < 10; i++) {
      var p = cellPos(x0, y0, i, cs);
      rr(ctx, p[0] - cs / 2 + 3, p[1] - cs / 2 + 3, cs - 6, cs - 6, 8);
      ctx.strokeStyle = 'rgba(150,130,110,.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  function dot(ctx, x, y, color, r) {
    ctx.save();
    ctx.shadowColor = color + '66';
    ctx.shadowBlur = 10;
    circle(ctx, x, y, r || 13, color);
    ctx.restore();
    circle(ctx, x - 4, y - 4, (r || 13) * 0.28, 'rgba(255,255,255,.6)');
  }

  window.DRAW.makeTen = function (ctx, t) {
    bg(ctx, '#FFF9F0', '#FFE9D2');

    txt(ctx, '凑十法：先把大数凑成 10', 46, 62, { size: 22, weight: 700, color: '#8A4E2E' });
    txt(ctx, '看大数，拆小数，凑成十，加剩数', 46, 90, { size: 13, color: '#A98164' });

    var cs = 46;
    var ax = 130, ay = 168, bx = 452, by = 168;

    frame(ctx, ax, ay, cs, 'rgba(255,255,255,.75)');
    frame(ctx, bx, by, cs, 'rgba(255,255,255,.75)');

    txt(ctx, '8', ax + cs * 2.5, ay + cs * 2 + 34, { size: 16, color: '#B0562E', align: 'center', weight: 700 });
    txt(ctx, '5', bx + cs * 2.5, by + cs * 2 + 34, { size: 16, color: '#2F8F7A', align: 'center', weight: 700 });

    var fly = ease(seg(t, 5, 9));

    // A 框里已有的 8 个
    for (var i = 0; i < 8; i++) {
      var p = cellPos(ax, ay, i, cs);
      dot(ctx, p[0], p[1], '#7FB0DE', 13);
    }
    // 飞过去的 2 个
    for (var f = 0; f < 2; f++) {
      var from = cellPos(bx, by, f, cs);
      var to = cellPos(ax, ay, 8 + f, cs);
      var k = ease(seg(t, 5 + f * 0.7, 7.4 + f * 0.7));
      if (k <= 0) { dot(ctx, from[0], from[1], '#F2A25E', 13); continue; }
      if (k >= 1) { dot(ctx, to[0], to[1], '#F2A25E', 13); continue; }
      var mx = lerp(from[0], to[0], k);
      var my = lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * 46;
      dot(ctx, mx, my, '#F2A25E', 13);
      ctx.save();
      ctx.globalAlpha = 0.35 * (1 - k);
      line(ctx, from[0], from[1], mx, my, '#F2A25E', 2, [5, 6]);
      ctx.restore();
    }
    // B 框剩下的 3 个
    for (var r = 2; r < 5; r++) {
      var q = cellPos(bx, by, r, cs);
      var stay = ease(seg(t, 8.5, 9.5));
      if (stay > 0) dot(ctx, q[0], q[1] + (1 - stay) * 0, '#F2A25E', 13);
    }

    txt(ctx, '8 + 2', ax + cs * 2.5, ay - 24, { size: 13, color: '#C26740', align: 'center', weight: 600, alpha: fly });

    // 数字变化过程
    var s1 = '8 + 5 = ?';
    var s2 = '8 + 2 + 3';
    var s3 = '10 + 3 = 13';
    var stage2 = ease(seg(t, 9.5, 10.5));
    var stage3 = ease(seg(t, 14, 15));
    txt(ctx, s1, 480, 330, {
      size: 34, weight: 700, color: '#3A322C', align: 'center',
      alpha: 1 - stage2
    });
    if (stage2 > 0.01 && stage3 < 0.99) {
      txt(ctx, s2, 480, 330, { size: 34, weight: 700, color: '#C26740', align: 'center', alpha: stage2 * (1 - stage3) });
    }
    if (stage3 > 0.01) {
      txt(ctx, s3, 480, 330, { size: 34, weight: 700, color: '#2F8F7A', align: 'center', alpha: stage3 });
    }

    // 结果卡
    var ra = ease(seg(t, 15, 16.5));
    if (ra > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra;
      card(ctx, 756, 132, 168, 150);
      txt(ctx, '8 + 5 =', 840, 176, { size: 16, color: '#8A7A6A', align: 'center' });
      txt(ctx, '13', 840, 238, { size: 56, weight: 700, color: '#E8734A', align: 'center' });
      ctx.restore();
    }

    // 口诀
    var ka = ease(seg(t, 20, 22));
    if (ka > 0.01) {
      ctx.save();
      ctx.globalAlpha = ka;
      card(ctx, 90, 408, 780, 104);
      txt(ctx, '口诀', 118, 444, { size: 13, weight: 700, color: '#C26740' });
      txt(ctx, '看大数 · 拆小数 · 凑成十 · 加剩数', 118, 486, { size: 22, weight: 700, color: '#B0562E' });
      ctx.restore();
    }
  };
})();