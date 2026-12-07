/* 初中篇追加：一次函数 / 反比例函数 / 压强与浮力 / 原子结构 / 细胞 / 文言五字诀 / 被动语态 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 7. 一次函数 ---------- */
  window.DRAW.linear = function (ctx, t, p) {
    bg(ctx, '#FFFBF6', '#EEF4FB');
    txt(ctx, '一次函数：k 定方向，b 定位置', 44, 60, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, 'y ＝ kx ＋ b（k ≠ 0）的图像是一条直线', 44, 88, { size: 13, color: '#6B87A0' });

    var k = p.k == null ? 1 : clamp(p.k, -2, 2);
    var b = p.b == null ? 2 : clamp(p.b, -5, 5);
    if (Math.abs(k) < 0.25) k = k < 0 ? -0.5 : 0.5;

    var ox = 392, oy = 300, u = 40;
    var L = ox - 6 * u, Rt = ox + 6 * u, Tp = oy - 5 * u, Bt = oy + 5 * u;

    for (var i = -6; i <= 6; i++) line(ctx, ox + i * u, Tp, ox + i * u, Bt, 'rgba(150,180,210,.22)', 1);
    for (var j = -5; j <= 5; j++) line(ctx, L, oy + j * u, Rt, oy + j * u, 'rgba(150,180,210,.22)', 1);

    arrow(ctx, L, oy, Rt + 6, oy, '#7E96AF', 1.8, 9, null);
    arrow(ctx, ox, Bt, ox, Tp - 6, '#7E96AF', 1.8, 9, null);
    txt(ctx, 'x', Rt - 2, oy + 22, { size: 14, color: '#7E96AF', align: 'right' });
    txt(ctx, 'y', ox + 12, Tp + 8, { size: 14, color: '#7E96AF' });
    txt(ctx, 'O', ox - 12, oy + 20, { size: 13, color: '#A0B2C4' });

    ctx.save();
    ctx.beginPath();
    ctx.rect(L, Tp, Rt - L, Bt - Tp);
    ctx.clip();
    line(ctx, ox - 6 * u, oy - (k * -6 + b) * u, ox + 6 * u, oy - (k * 6 + b) * u, '#B0562E', 3.6, null, 'rgba(176,86,46,.22)');
    if (b <= 5 && b >= -5) {
      circle(ctx, ox, oy - b * u, 5.5, '#B0562E');
    }
    ctx.restore();

    if (b <= 5 && b >= -5) {
      txt(ctx, 'b ＝ ' + b, ox - 14, oy - b * u + 24, { size: 13, weight: 700, color: '#B0562E', align: 'right' });
    }

    // 斜率三角形
    var tri = seg(t, 4, 6);
    if (tri > 0.01 && b <= 5 && b >= -5 && Math.abs(k * u) < 220) {
      ctx.save();
      ctx.globalAlpha = tri;
      line(ctx, ox, oy - b * u, ox + u, oy - b * u, 'rgba(47,143,122,.8)', 1.8, [5, 4]);
      line(ctx, ox + u, oy - b * u, ox + u, oy - (k + b) * u, 'rgba(47,143,122,.8)', 1.8, [5, 4]);
      txt(ctx, '1', ox + u / 2, oy - b * u + (k > 0 ? 20 : -8), { size: 12, color: '#2F8F7A', align: 'center' });
      txt(ctx, 'k', ox + u + 16, oy - (k / 2 + b) * u - 2, { size: 12, weight: 700, color: '#2F8F7A' });
      ctx.restore();
    }

    var kStr = k === 1 ? 'x' : k === -1 ? '−x' : k + 'x';
    var bStr = b === 0 ? '' : b > 0 ? ' ＋ ' + b : ' − ' + Math.abs(b);

    card(ctx, 664, 108, 272, 234);
    txt(ctx, '函数式', 688, 138, { size: 11.5, color: '#8AA0B8' });
    txt(ctx, 'y ＝ ' + kStr + bStr, 688, 180, { size: 21, weight: 700, color: '#2B2622' });
    txt(ctx, 'k ＝ ' + k, 688, 216, { size: 14, weight: 600, color: '#2F8F7A' });
    txt(ctx, 'b ＝ ' + b, 688, 242, { size: 14, weight: 600, color: '#B0562E' });
    txt(ctx, k > 0 ? 'k＞0：y 随 x 增大而增大 ↑' : 'k＜0：y 随 x 增大而减小 ↓', 688, 278, {
      size: 13, weight: 600, color: k > 0 ? '#2F8F7A' : '#C24A38'
    });
    txt(ctx, '拖滑杆改 k、b，直线会跟着变', 664, 372, { size: 12, color: '#8A7458' });
    txt(ctx, '口诀：k 定方向，b 定位置', 664, 404, { size: 15, weight: 700, color: '#2E5A8F', alpha: seg(t, 19, 21) });
  };

  /* ---------- 8. 反比例函数 ---------- */
  window.DRAW.inverse = function (ctx, t, p) {
    bg(ctx, '#FBF8FF', '#EFEAFA');
    txt(ctx, '反比例函数：k 正一三，k 负二四', 44, 60, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, 'y ＝ k/x 的图像是双曲线，有两条分支', 44, 88, { size: 13, color: '#7B72A3' });

    var k = p.k == null ? 3 : clamp(p.k, -6, 6);
    if (k === 0) k = 3;

    var ox = 360, oy = 292, u = 42;
    var L = ox - 6 * u, Rt = ox + 6 * u, Tp = oy - 5 * u, Bt = oy + 5 * u;

    for (var i = -6; i <= 6; i++) line(ctx, ox + i * u, Tp, ox + i * u, Bt, 'rgba(160,150,200,.18)', 1);
    for (var j = -5; j <= 5; j++) line(ctx, L, oy + j * u, Rt, oy + j * u, 'rgba(160,150,200,.18)', 1);
    arrow(ctx, L, oy, Rt + 6, oy, '#8A82B0', 1.8, 9, null);
    arrow(ctx, ox, Bt, ox, Tp - 6, '#8A82B0', 1.8, 9, null);
    txt(ctx, 'x', Rt - 2, oy + 22, { size: 14, color: '#8A82B0', align: 'right' });
    txt(ctx, 'y', ox + 12, Tp + 8, { size: 14, color: '#8A82B0' });
    txt(ctx, 'O', ox - 12, oy + 20, { size: 13, color: '#A79FC4' });

    var f = ease(seg(t, 2, 11));
    ctx.save();
    ctx.beginPath();
    ctx.rect(L, Tp, Rt - L, Bt - Tp);
    ctx.clip();

    function branch(sign) {
      var pts = [];
      for (var n = 0; n <= 70; n++) {
        var xv = sign * lerp(0.42, 6, n / 70);
        pts.push([ox + xv * u, oy - (k / xv) * u]);
      }
      var cnt = Math.max(2, Math.round(f * 70));
      ctx.save();
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 3.4;
      ctx.shadowColor = 'rgba(138,111,209,.3)';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var q = 1; q <= cnt; q++) ctx.lineTo(pts[q][0], pts[q][1]);
      ctx.stroke();
      ctx.restore();
    }
    branch(1);
    branch(-1);
    ctx.restore();

    var q = k > 0 ? '一、三象限' : '二、四象限';
    card(ctx, 636, 116, 300, 236);
    txt(ctx, '函数式', 660, 146, { size: 11.5, color: '#9C93BE' });
    txt(ctx, 'y ＝ ' + k + ' / x', 660, 190, { size: 24, weight: 700, color: '#453A78' });
    txt(ctx, 'k ＝ ' + k + '（' + (k > 0 ? '正数' : '负数') + '）', 660, 222, { size: 14, weight: 600, color: '#8A6FD1' });
    txt(ctx, '图像在 ' + q, 660, 258, { size: 16, weight: 700, color: k > 0 ? '#2F8F7A' : '#C24A38' });
    txt(ctx, '两支永远不碰坐标轴', 660, 290, { size: 12.5, color: '#7B72A3' });
    txt(ctx, '拖滑杆换 k，图像会跳到另一组象限', 636, 380, { size: 12, color: '#8A7458' });
    txt(ctx, '口诀：k 正一三，k 负二四', 636, 412, { size: 15, weight: 700, color: '#453A78', alpha: seg(t, 19, 21) });
  };

  /* ---------- 9. 压强与浮力 ---------- */
  window.DRAW.pressure = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E9F1FA');
    txt(ctx, '压强与浮力：面积越小越大，浮力靠排开', 44, 58, { size: 21, weight: 700, color: '#244A72' });

    /* 左：压强 */
    card(ctx, 28, 96, 424, 366);
    txt(ctx, '压强　p ＝ F/S', 52, 130, { size: 16, weight: 700, color: '#2E5A8F' });
    var portrait = t > 6;
    var sink = portrait ? ease(seg(t, 7, 10)) * 34 : ease(seg(t, 2, 5)) * 10;

    rr(ctx, 52, 292, 376, 148, 12);
    ctx.fillStyle = '#F2E3C8';
    ctx.fill();
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (var j = 0; j < 6; j++) {
      for (var i2 = 0; i2 < 16; i2++) {
        circle(ctx, 66 + i2 * 23 + (j % 2) * 8, 306 + j * 22, 1.6, '#C9AE83');
      }
    }
    ctx.restore();

    var bTop = 292 - 150 + sink;
    if (!portrait) {
      rr(ctx, 255, 292 - 50 + sink, 150, 50, 6);
    } else {
      rr(ctx, 305, 292 - 150 + sink, 50, 150, 6);
    }
    ctx.fillStyle = '#C0705A';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,60,40,.35)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(52, 292, 376, sink + 3);
    ctx.clip();
    ctx.fillStyle = '#F2E3C8';
    ctx.fillRect(52, 292, 376, sink + 3);
    for (var dj = 0; dj < 3; dj++) {
      for (var di = 0; di < 16; di++) circle(ctx, 66 + di * 23 + (dj % 2) * 8, 300 + dj * 9, 1.6, '#C9AE83');
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.25;
    for (var l = 0; l < 3; l++) {
      if (!portrait) line(ctx, 255, 292 - 42 + sink + l * 15, 405, 292 - 42 + sink + l * 15, '#5B2E20', 1.2);
      else line(ctx, 315 + l * 14, 292 - 142 + sink, 315 + l * 14, 292 - 8 + sink, '#5B2E20', 1.2);
    }
    ctx.restore();

    txt(ctx, portrait ? '竖放：受力面积小' : '平放：受力面积大', 52, 178, {
      size: 15, weight: 700, color: portrait ? '#C24A38' : '#2E5A8F'
    });
    txt(ctx, 'F＝20 N', 52, 206, { size: 12.5, color: '#6B87A0' });
    txt(ctx, portrait ? 'S＝0.005 m² → p＝4000 Pa' : 'S＝0.02 m² → p＝1000 Pa', 52, 232, {
      size: 12.5, weight: 600, color: portrait ? '#C24A38' : '#2F8F7A'
    });
    txt(ctx, '陷得' + (portrait ? '更深' : '浅') + '：' + (portrait ? '压强更大' : '压强较小'), 52, 258, {
      size: 12, color: '#8A7458'
    });
    txt(ctx, '① 压强', 52, 452, { size: 12, color: '#A0B2C4' });

    /* 右：浮力 */
    card(ctx, 470, 96, 462, 366);
    txt(ctx, '浮力　F浮 ＝ ρ液 g V排', 494, 130, { size: 16, weight: 700, color: '#2F7B54' });

    var d = ease(seg(t, 14, 22));
    var waterY = 300;
    rr(ctx, 500, 262, 300, 178, 12);
    ctx.fillStyle = 'rgba(215,235,245,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,165,195,.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(500, waterY, 300, 140);
    ctx.clip();
    ctx.fillStyle = 'rgba(120,190,225,.42)';
    ctx.fillRect(500, waterY, 300, 140);
    ctx.restore();
    txt(ctx, '水', 512, 328, { size: 12, color: '#5FA0C0' });

    var blockTop = lerp(226, 330, d);
    // 测力计
    rr(ctx, 640, 140, 120, 52, 10);
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,150,180,.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    txt(ctx, '5.0 N', 700, 172, { size: 13, color: '#A0B2C4', align: 'center', alpha: 1 - d });
    txt(ctx, ((5 - 2 * d)).toFixed(1) + ' N', 700, 172, {
      size: (5 - 2 * d) < 4.99 ? 19 : 13, weight: 700, color: '#2F7B54', align: 'center', alpha: Math.max(d, 0.09)
    });
    line(ctx, 700, 192, 700, blockTop, '#8A8070', 2);

    rr(ctx, 660, blockTop, 80, 76, 8);
    ctx.fillStyle = '#C9A46A';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,50,.4)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    txt(ctx, '木块', 700, blockTop + 44, { size: 12, color: '#7A5B2E', align: 'center' });

    if (d > 0.12) {
      arrow(ctx, 610, blockTop + 40, 610, blockTop + 4, 'rgba(47,123,84,.9)', 2.6, 10, null);
      txt(ctx, 'F浮', 596, blockTop + 30, { size: 12, weight: 700, color: '#2F7B54', align: 'right' });
      arrow(ctx, 790, blockTop + 40, 790, blockTop + 76, 'rgba(120,110,100,.85)', 2.6, 10, null);
      txt(ctx, 'G', 802, blockTop + 66, { size: 12, weight: 700, color: '#8A8070' });
    }

    txt(ctx, 'G＝5 N，浸入后示数 3 N，F浮＝2 N', 494, 240, {
      size: 12.5, color: '#6B87A0', alpha: seg(t, 18, 20)
    });
    txt(ctx, '② 浮力', 494, 452, { size: 12, color: '#A0B2C4' });

    txt(ctx, '口诀：压力不变，面积越小压强越大；浮力＝排开液体的重力', 480, 506, {
      size: 14, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 23, 25)
    });
  };

  /* ---------- 10. 原子结构 ---------- */
  window.DRAW.atom = function (ctx, t, p) {
    bg(ctx, '#F7FBFF', '#E6EEF9');
    txt(ctx, '原子结构：核外电子分层排', 44, 60, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '先填满第一层 2 个，再填 8 个……', 44, 88, { size: 13, color: '#6B87A0' });

    var Z = clamp(Math.round(p.Z || 11), 1, 20);
    var NAMES = ['氢', '氦', '锂', '铍', '硼', '碳', '氮', '氧', '氟', '氖', '钠', '镁', '铝', '硅', '磷', '硫', '氯', '氩', '钾', '钙'];
    var SYMS = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
    var caps = [2, 8, 8, 2];
    var left = Z, dist = [];
    for (var s = 0; s < 4 && left > 0; s++) {
      var c = Math.min(caps[s], left);
      dist.push(c);
      left -= c;
    }

    var nx = 306, ny = 296;
    var RR = [64, 102, 140, 178];

    for (var si = 0; si < RR.length; si++) {
      circle(ctx, nx, ny, RR[si], null, 'rgba(160,180,205,.45)', 1.2);
    }

    for (var pi = 0; pi < Z; pi++) {
      var ang1 = pi * 2.399;
      var rr1 = 4 + 32 * Math.sqrt((pi + 0.5) / Z);
      circle(ctx, nx + Math.cos(ang1) * rr1, ny + Math.sin(ang1) * rr1, 4.4, '#E8734A');
      var ang2 = (pi + 0.5) * 2.399;
      var rr2 = 4 + 32 * Math.sqrt((pi + 0.5) / Z);
      circle(ctx, nx + Math.cos(ang2) * rr2, ny + Math.sin(ang2) * rr2, 4.4, '#7C93C9');
    }
    txt(ctx, '原子核', nx, ny + 4, { size: 10, weight: 700, color: 'rgba(255,255,255,.95)', align: 'center' });

    for (var sh = 0; sh < dist.length; sh++) {
      var cnt = dist[sh];
      for (var e = 0; e < cnt; e++) {
        var ang = t * 0.55 + sh * 0.7 + (e * TAU) / cnt;
        circle(ctx, nx + Math.cos(ang) * RR[sh], ny + Math.sin(ang) * RR[sh], 4, '#2F8F7A', null, 0);
        ctx.save();
        ctx.globalAlpha = 0.25;
        circle(ctx, nx + Math.cos(ang) * RR[sh], ny + Math.sin(ang) * RR[sh], 8, '#2F8F7A');
        ctx.restore();
      }
    }

    card(ctx, 540, 116, 394, 300);
    txt(ctx, '第 ' + Z + ' 号元素', 566, 148, { size: 11.5, color: '#8AA0B8' });
    txt(ctx, NAMES[Z - 1] + '  ' + SYMS[Z - 1], 566, 196, { size: 34, weight: 700, color: '#2B2622' });
    txt(ctx, '质子数 ＝ 电子数 ＝ ' + Z, 566, 232, { size: 14, weight: 600, color: '#2E5A8F' });
    txt(ctx, '电子排布：' + dist.join(', '), 566, 266, { size: 17, weight: 700, color: '#2F8F7A' });
    txt(ctx, '最外层电子数：' + dist[dist.length - 1], 566, 296, { size: 13, color: '#6B87A0' });
    txt(ctx, '（原子不带电：正负电荷相等）', 566, 322, { size: 11.5, color: '#A0B2C4' });

    txt(ctx, '拖动滑杆（或看动画），Z 从 1 变到 20', 540, 396, { size: 12, color: '#8A7458' });
    txt(ctx, '口诀：先填 2，再 8、8、2', 540, 430, { size: 15, weight: 700, color: '#2E5A8F', alpha: seg(t, 21, 23) });
    txt(ctx, '红＝质子　蓝＝中子　绿＝电子', 540, 462, { size: 11.5, color: '#8AA0B8' });
  };

  /* ---------- 11. 细胞结构 ---------- */
  function badge(ctx, x, y, n, color, a) {
    if (a <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = a;
    circle(ctx, x, y, 11, color);
    txt(ctx, String(n), x, y + 4, { size: 11, weight: 700, color: '#FFFFFF', align: 'center' });
    ctx.restore();
  }

  window.DRAW.cell = function (ctx, t, p) {
    bg(ctx, '#FBFFFA', '#E9F5EC');
    txt(ctx, '细胞结构：植物有壁有叶绿体', 44, 60, { size: 22, weight: 700, color: '#2F6B45' });
    txt(ctx, '动植物细胞都有细胞膜、细胞质、细胞核', 44, 88, { size: 13, color: '#6B8A76' });

    var px = 110, py = 138, pw = 316, ph = 236;
    txt(ctx, '植物细胞', px + pw / 2, 124, { size: 14, weight: 700, color: '#2F8F7A', align: 'center' });

    ctx.save();
    ctx.strokeStyle = '#8FB08A';
    ctx.lineWidth = 10;
    rr(ctx, px, py, pw, ph, 26);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    rr(ctx, px, py, pw, ph, 26);
    ctx.fillStyle = 'rgba(226,244,232,.85)';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = '#6B9A64';
    ctx.lineWidth = 1.8;
    rr(ctx, px + 9, py + 9, pw - 18, ph - 18, 20);
    ctx.stroke();
    ctx.restore();

    rr(ctx, 258, 176, 118, 140, 30);
    ctx.fillStyle = 'rgba(150,200,230,.35)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110,170,205,.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    circle(ctx, 190, 236, 38, 'rgba(190,165,225,.45)', '#A98BC9', 1.6);
    circle(ctx, 190, 236, 12, '#A98BC9');

    var chl = [[146, 316, -0.4], [330, 196, 0.3], [330, 330, -0.2]];
    for (var ci = 0; ci < chl.length; ci++) {
      ctx.save();
      ctx.translate(chl[ci][0], chl[ci][1]);
      ctx.rotate(chl[ci][2]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 11, 0, 0, TAU);
      ctx.fillStyle = 'rgba(95,164,99,.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,130,70,.5)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    }

    /* 动物细胞 */
    var ax = 700, ay = 258, ar = 118;
    txt(ctx, '动物细胞', ax, 124, { size: 14, weight: 700, color: '#C2608A', align: 'center' });
    ctx.save();
    ctx.shadowColor = 'rgba(190,140,160,.2)';
    ctx.shadowBlur = 18;
    circle(ctx, ax, ay, ar, 'rgba(255,240,246,.9)', '#E3A6B8', 2.4);
    ctx.restore();
    circle(ctx, ax, ay, ar - 7, null, 'rgba(227,166,184,.55)', 1.2);
    circle(ctx, ax - 6, ay - 26, 34, 'rgba(190,165,225,.4)', '#A98BC9', 1.6);
    circle(ctx, ax - 6, ay - 26, 11, '#A98BC9');
    for (var di = 0; di < 14; di++) {
      var dang = di * 1.9, dr = 40 + (di % 4) * 16;
      circle(ctx, ax + Math.cos(dang) * dr, ay + Math.sin(dang) * dr * 0.8 + 20, 2.4, 'rgba(200,150,170,.7)');
    }

    /* 编号 */
    badge(ctx, 114, 250, 1, '#2F8F7A', seg(t, 2, 3.2));           // 细胞壁
    badge(ctx, 300, 356, 2, '#4A7FE0', seg(t, 3.6, 4.8));         // 细胞膜
    badge(ctx, 190, 236, 3, '#8A6FD1', seg(t, 5.2, 6.4));         // 细胞核
    badge(ctx, 317, 246, 4, '#2F8F9A', seg(t, 6.8, 8));           // 液泡
    badge(ctx, 146, 316, 5, '#3FA37C', seg(t, 8.4, 9.6));         // 叶绿体
    badge(ctx, ax + 76, ay + 91, 6, '#4A7FE0', seg(t, 10, 11.2)); // 膜
    badge(ctx, ax - 6, ay - 26, 7, '#8A6FD1', seg(t, 11.6, 12.8));    // 核
    badge(ctx, ax + 44, ay + 58, 8, '#C9A46A', seg(t, 13.2, 14.4));   // 细胞质

    var leg = seg(t, 14.6, 16);
    if (leg > 0.01) {
      ctx.save();
      ctx.globalAlpha = leg;
      txt(ctx, '① 细胞壁', 60, 428, { size: 12.5, color: '#2F6B45' });
      txt(ctx, '② 细胞膜', 150, 428, { size: 12.5, color: '#2E5A8F' });
      txt(ctx, '③ 细胞核', 240, 428, { size: 12.5, color: '#5B3E86' });
      txt(ctx, '④ 液泡', 330, 428, { size: 12.5, color: '#2F6B74' });
      txt(ctx, '⑤ 叶绿体', 60, 452, { size: 12.5, color: '#2F8F7A' });
      txt(ctx, '⑥ 细胞膜　⑦ 细胞核　⑧ 细胞质', 500, 452, { size: 12.5, color: '#8A5C77' });
      ctx.restore();
    }

    txt(ctx, '口诀：植物多壁、液泡、叶绿体；动物只有膜、核、质', 480, 500, {
      size: 14, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 12. 文言翻译五字诀 ---------- */
  window.DRAW.classical = function (ctx, t, p) {
    bg(ctx, '#FFFCF4', '#F3EADA');
    txt(ctx, '文言翻译五字诀：留、删、补、换、调', 44, 58, { size: 21, weight: 700, color: '#6B4A2A' });
    txt(ctx, '先逐字对译，再调整语序', 44, 86, { size: 13, color: '#8A7458' });

    var TOK = [
      ['予', '我', '补', '#4A7FE0'],
      ['尝', '曾经', '换', '#D98A3D'],
      ['求', '探求', '换', '#D98A3D'],
      ['古仁人', '品德高尚的人', '留', '#2F8F7A'],
      ['之', '的', '换', '#D98A3D'],
      ['心', '心', '留', '#2F8F7A']
    ];

    var x = 70, y = 152;
    ctx.save();
    ctx.font = '400 34px ' + KAI;
    for (var i = 0; i < TOK.length; i++) {
      var tk = TOK[i];
      var w = ctx.measureText(tk[0]).width;
      var a = ease(seg(t, 3 + i * 2, 4 + i * 2));
      txt(ctx, tk[0], x, y, { size: 34, font: KAI, color: '#3A2E22' });
      txt(ctx, tk[1], x + w / 2, y + 46, { size: 14, color: '#6B6157', align: 'center', alpha: a });
      ctx.save();
      ctx.globalAlpha = a * 0.95;
      rr(ctx, x + w / 2 - 13, y + 58, 26, 20, 6);
      ctx.fillStyle = tk[3] + '26';
      ctx.fill();
      ctx.restore();
      txt(ctx, tk[2], x + w / 2, y + 73, { size: 12, weight: 700, color: tk[3], align: 'center', alpha: a });
      x += w + 14;
    }
    ctx.restore();

    card(ctx, 64, 244, 560, 76);
    txt(ctx, '连起来读：', 84, 274, { size: 12, color: '#8A7458' });
    txt(ctx, '我曾经探求古时品德高尚的人的心', 84, 304, { size: 19, weight: 700, font: KAI, color: '#6B4A2A', alpha: seg(t, 15, 17) });

    var RULES = [
      ['留', '人名、地名、年号照抄', '#2F8F7A'],
      ['删', '删掉没实义的虚词', '#8A6FD1'],
      ['补', '补出省略的主语宾语', '#4A7FE0'],
      ['换', '古今异义换现代说法', '#D98A3D'],
      ['调', '倒装句调整语序', '#C2608A']
    ];
    for (var r = 0; r < RULES.length; r++) {
      var ry = 340 + r * 32;
      ctx.save();
      ctx.globalAlpha = 0.95;
      rr(ctx, 660, ry - 20, 26, 26, 7);
      ctx.fillStyle = RULES[r][2] + '26';
      ctx.fill();
      ctx.restore();
      txt(ctx, RULES[r][0], 673, ry - 1, { size: 14, weight: 700, color: RULES[r][2], align: 'center' });
      txt(ctx, RULES[r][1], 696, ry - 1, { size: 12.5, color: '#6B6157' });
    }

    txt(ctx, '例：何陋之有 → 有何陋（调）', 64, 366, { size: 12.5, color: '#8A7458', alpha: seg(t, 18, 20) });
    txt(ctx, '例：夫战，勇气也 → 战，勇气也（删）', 64, 392, { size: 12.5, color: '#8A7458', alpha: seg(t, 20, 22) });

    txt(ctx, '口诀：留专名，删虚词，补省略，换古义，调语序', 480, 500, {
      size: 14, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 13. 被动语态 ---------- */
  window.DRAW.passive = function (ctx, t, p) {
    bg(ctx, '#FFF8FB', '#F6E8F0');
    txt(ctx, '被动语态：宾语提到前面，动词穿“外套”', 44, 58, { size: 21, weight: 700, color: '#8A3B60' });
    txt(ctx, '动作执行者不重要时，by 短语可以省略', 44, 86, { size: 13, color: '#A0708C' });

    function tok(s, x, y, fill, stroke, color, alpha, size) {
      size = size || 25;
      ctx.save();
      ctx.font = '700 ' + size + 'px ' + FAM;
      var w = ctx.measureText(s).width + 26;
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = alpha == null ? 1 : alpha;
      rr(ctx, x, y - 30, w, 44, 10);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
      txt(ctx, s, x + w / 2, y + 4, { size: size, weight: 700, color: color, align: 'center', alpha: alpha == null ? 1 : alpha });
      return w;
    }

    var move = ease(seg(t, 5, 11));
    var morph = ease(seg(t, 11, 15));

    // 主动句
    var aAct = 1 - 0.62 * morph;
    tok('Tom', 120, 170, 'rgba(194,96,138,.14)', 'rgba(194,96,138,.45)', '#8A3B60', aAct);
    tok('cleans', 300, 170, 'rgba(74,127,224,.14)', 'rgba(74,127,224,.45)', '#2E5A8F', aAct);
    tok('the room', 470, 170, 'rgba(194,96,138,.18)', 'rgba(194,96,138,.6)', '#8A3B60', aAct * (1 - 0.9 * move));

    // 被动句
    var pTom = ease(seg(t, 9, 11));
    tok('The room', 120, 260, 'rgba(194,96,138,.14)', 'rgba(194,96,138,.45)', '#8A3B60', move);
    tok('is cleaned', 330, 260, 'rgba(74,127,224,.14)', 'rgba(74,127,224,.45)', '#2E5A8F', morph);
    tok('by Tom', 520, 260, 'rgba(140,140,150,.14)', 'rgba(140,140,150,.4)', '#6B6157', pTom);

    txt(ctx, '主动：谁做了什么', 120, 132, { size: 12, color: '#A0708C', alpha: aAct });
    txt(ctx, '被动：什么被怎么样了', 120, 222, { size: 12, color: '#A0708C', alpha: seg(t, 4, 6) });

    if (morph > 0.05) {
      txt(ctx, 'be ＋ 过去分词', 330, 300, { size: 12, weight: 700, color: '#2E5A8F', alpha: morph });
      txt(ctx, '（cleans → is cleaned）', 330, 320, { size: 11.5, color: '#8A82A0', alpha: morph });
    }

    var note = seg(t, 16, 18);
    if (note > 0.01) {
      card(ctx, 60, 344, 840, 108);
      txt(ctx, '三步走', 84, 374, { size: 12, weight: 700, color: '#8A3B60' });
      txt(ctx, '① 宾语 the room 提到句首　② 动词变 be＋过去分词　③ 原主语用 by 引出', 84, 400, { size: 13.5, color: '#4A3B44' });
      txt(ctx, '一般过去时：The room was cleaned by Tom.', 84, 430, { size: 14, weight: 700, color: '#8A3B60' });
    }

    txt(ctx, '口诀：宾语提前，be＋过去分词，执行者用 by', 480, 500, {
      size: 14, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 19, 21)
    });
  };
})();