/* 初中篇追加：不等式 / 相似三角形 / 垂径定理 / 二力平衡 / 串并联 / 溶解度 / 消化 / 比较级 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 不等式与数轴 ---------- */
  window.DRAW.inequality = function (ctx, t, p) {
    bg(ctx, '#FFFBF6', '#EEF4FB');
    txt(ctx, '一元一次不等式：解集在数轴上', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '两边同乘或同除负数，不等号要变向', 44, 86, { size: 13, color: '#6B87A0' });

    var s1 = seg(t, 2, 4), s2 = seg(t, 6, 8), s3 = seg(t, 10, 12.5);

    txt(ctx, '2x ＋ 1 ＞ 5', 80, 150, { size: 24, weight: 700, color: '#2B2622', alpha: s1 });
    txt(ctx, '2x ＞ 4', 80, 196, { size: 24, weight: 700, color: '#2E5A8F', alpha: s2 });
    txt(ctx, 'x ＞ 2', 80, 242, { size: 26, weight: 700, color: '#C24A38', alpha: s3, glow: 'rgba(194,74,56,.2)', blur: 10 });

    // 数轴
    var ox = 120, oy = 340, u = 78;
    line(ctx, ox, oy, ox + 760, oy, '#8AA0B8', 2);
    arrow(ctx, ox + 760, oy, ox + 780, oy, '#8AA0B8', 2, 9, null);
    for (var v = -1; v <= 6; v++) {
      var vx = ox + (v + 1) * u;
      line(ctx, vx, oy - 6, vx, oy + 6, '#8AA0B8', 1.6);
      txt(ctx, String(v), vx, oy + 24, { size: 12.5, color: '#8AA0B8', align: 'center' });
    }
    var px2 = ox + 3 * u;
    ctx.save();
    ctx.globalAlpha = s3;
    ctx.strokeStyle = '#C24A38';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px2, oy, 8, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    arrow(ctx, px2 + 10, oy, ox + 760, oy, '#C24A38', 3.4, 11, null);
    ctx.restore();
    txt(ctx, '空心圈：不包含 2', px2, oy + 52, { size: 12, color: '#C24A38', align: 'center', alpha: s3 });
    txt(ctx, '向右：x 越大', px2 + 220, oy - 16, { size: 12, weight: 600, color: '#C24A38', alpha: s3 });

    card(ctx, 560, 116, 376, 190);
    txt(ctx, '变号原则', 584, 148, { size: 12, weight: 700, color: '#2E5A8F' });
    txt(ctx, '× 或 ÷ 正数：方向不变', 584, 182, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '× 或 ÷ 负数：不等号翻转', 584, 210, { size: 13.5, weight: 700, color: '#C24A38' });
    line(ctx, 584, 226, 912, 226, 'rgba(190,200,215,.6)', 1.2);
    txt(ctx, '例：−x ＞ 2', 584, 254, { size: 15, weight: 700, color: '#4A3B44' });
    txt(ctx, '→ x ＜ −2（两边乘 −1，变号）', 584, 284, { size: 13.5, color: '#2E5A8F' });

    txt(ctx, '口诀：乘除负数，不等号掉头', 480, 460, {
      size: 15, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 16, 18)
    });
  };

  /* ---------- 2. 相似三角形 ---------- */
  window.DRAW.similar = function (ctx, t, p) {
    bg(ctx, '#F9FBFF', '#E8F0FA');
    txt(ctx, '相似三角形：形状一样，大小不同', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '对应角相等、对应边成比例', 44, 86, { size: 13, color: '#6B87A0' });

    var s = ease(seg(t, 3, 8));
    var ax = 150, ay = 400;
    var sm = [[ax, ay], [ax, ay - 120], [ax + 160, ay]];
    var lg = [[ax, ay], [ax, ay - 240 * s], [ax + 320 * s, ay]];

    poly(ctx, sm, 'rgba(74,127,224,.14)', '#2E5A8F', 2.6);
    txt(ctx, '△ABC', ax + 60, ay + 26, { size: 13, weight: 700, color: '#2E5A8F' });
    txt(ctx, '1 份', ax + 80, ay - 8, { size: 11.5, color: '#8AA0B8', align: 'center' });

    if (s > 0.02) {
      ctx.save();
      ctx.globalAlpha = 0.9;
      poly(ctx, lg, 'rgba(194,74,56,.1)', '#C24A38', 2.6);
      ctx.restore();
      txt(ctx, '△A′B′C′（放大 2 倍）', ax + 200, ay + 40, {
        size: 13, weight: 700, color: '#C24A38', alpha: s
      });
      txt(ctx, '2 份', ax + 24, ay - 150 * s - 14, { size: 11.5, color: '#C24A38', alpha: s });
      txt(ctx, '边 1 : 2', ax + 360, ay - 120 * s, { size: 13, weight: 700, color: '#2F8F7A', alpha: s });
    }

    card(ctx, 620, 120, 316, 268);
    txt(ctx, '相似比 k ＝ 1 : 2', 644, 152, { size: 14, weight: 700, color: '#2E5A8F', alpha: s });
    txt(ctx, '对应边之比 ＝ k', 644, 190, { size: 13.5, color: '#4A3B44', alpha: s });
    txt(ctx, '周长之比 ＝ k', 644, 220, { size: 13.5, color: '#4A3B44', alpha: s });
    txt(ctx, '面积之比 ＝ k²', 644, 250, { size: 13.5, weight: 700, color: '#C24A38', alpha: s });
    txt(ctx, '＝ 1 : 4', 644, 278, { size: 16, weight: 700, color: '#C24A38', alpha: s });
    line(ctx, 644, 294, 912, 294, 'rgba(190,200,215,.6)', 1.2);
    txt(ctx, '判定：AA、两边成比例夹角相等、三边成比例', 644, 322, { size: 11.5, color: '#6B87A0', alpha: s });
    txt(ctx, '（面积比是相似比的平方，别忘平方）', 620, 404, { size: 12, color: '#A08A6E', alpha: s });

    txt(ctx, '口诀：边成比例角相等，面积比是相似比的平方', 480, 470, {
      size: 14, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 16, 18)
    });
  };

  /* ---------- 3. 垂径定理 ---------- */
  window.DRAW.chord = function (ctx, t, p) {
    bg(ctx, '#FBF8FF', '#EFE9FA');
    txt(ctx, '垂径定理：垂直于弦的直径平分弦', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '圆心、弦心距、半弦组成直角三角形', 44, 86, { size: 13, color: '#7B72A3' });

    var cx = 320, cy = 300, r = 150;
    circle(ctx, cx, cy, r, null, 'rgba(138,111,209,.7)', 2.6);
    circle(ctx, cx, cy, 4, '#453A78');

    var hy = cy - 60;
    var halfChord = Math.sqrt(r * r - 60 * 60);
    var s1 = seg(t, 2, 4);
    ctx.save();
    ctx.globalAlpha = s1;
    line(ctx, cx - halfChord, hy, cx + halfChord, hy, '#C24A38', 3.2);
    ctx.restore();
    if (s1 > 0.5) {
      txt(ctx, 'A', cx - halfChord - 14, hy + 5, { size: 13, weight: 700, color: '#C24A38' });
      txt(ctx, 'B', cx + halfChord + 8, hy + 5, { size: 13, weight: 700, color: '#C24A38' });
    }

    var s2 = seg(t, 4, 6);
    line(ctx, cx, cy, cx, hy - 30, '#2F8F7A', 2, [6, 5]);
    line(ctx, cx, hy, cx, hy + 40, '#2F8F7A', 2, [6, 5]);
    if (s2 > 0.5) {
      poly(ctx, [[cx, hy + 22], [cx + 22, hy + 22], [cx + 22, hy]], null, '#2F8F7A', 1.8);
      txt(ctx, 'M', cx - 16, hy + 22, { size: 12, weight: 700, color: '#2F8F7A' });
      txt(ctx, 'd', cx + 12, cy - 26, { size: 12, weight: 700, color: '#2F8F7A' });
    }

    var s3 = seg(t, 7, 9);
    if (s3 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s3;
      line(ctx, cx, cy, cx + halfChord, hy, '#2E5A8F', 2, [5, 4]);
      line(ctx, cx, hy, cx + halfChord, hy, 'rgba(46,90,143,.55)', 1.6);
      txt(ctx, 'r', cx + halfChord / 2 + 6, (cy + hy) / 2 - 4, { size: 12.5, weight: 700, color: '#2E5A8F' });
      txt(ctx, 'a/2', cx + halfChord / 2, hy + 24, { size: 12, weight: 700, color: '#C24A38', align: 'center' });
      ctx.restore();
    }

    card(ctx, 552, 116, 384, 240);
    txt(ctx, '结论', 576, 148, { size: 12, color: '#9C93BE' });
    txt(ctx, 'AM ＝ MB ＝ a/2', 576, 184, { size: 17, weight: 700, color: '#453A78', alpha: s3 });
    txt(ctx, 'r² ＝ d² ＋（a/2）²', 576, 224, { size: 18, weight: 700, color: '#2F8F7A', alpha: s3 });
    line(ctx, 576, 244, 912, 244, 'rgba(190,180,215,.6)', 1.2);
    txt(ctx, '已知 r、d，可求弦长 a', 576, 272, { size: 13, color: '#6B6157', alpha: s3 });
    txt(ctx, '已知弦长和 r，可求弦心距 d', 576, 300, { size: 13, color: '#6B6157', alpha: s3 });
    txt(ctx, '常与勾股定理一起用', 576, 330, { size: 12, color: '#A08A6E', alpha: s3 });

    txt(ctx, '口诀：垂径分弦，半径勾股一算便知', 480, 460, {
      size: 14, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 16, 18)
    });
  };

  /* ---------- 4. 二力平衡 ---------- */
  window.DRAW.twoForce = function (ctx, t, p) {
    bg(ctx, '#FFFDF6', '#F2ECDE');
    txt(ctx, '二力平衡：四个条件同时满足', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '物体在两个力作用下保持静止或匀速直线运动', 44, 86, { size: 13, color: '#8A7458' });

    var fx = 300 + ease(seg(t, 4, 12)) * 120;
    line(ctx, 60, 400, 900, 400, '#A9B8A0', 3);
    rr(ctx, fx - 60, 400 - 90, 120, 90, 8);
    ctx.fillStyle = '#C9A46A';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,50,.4)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    txt(ctx, 'G', fx, 400 - 45, { size: 15, weight: 700, color: '#7A5B2E', align: 'center' });

    var a1 = seg(t, 2, 4);
    arrow(ctx, fx, 400 - 90, fx, 400 - 150, '#2E5A8F', 3.2, 12, null);
    arrow(ctx, fx, 400 - 86, fx, 400 - 16, '#C24A38', 3.2, 12, null);
    txt(ctx, 'F支（支持力）', fx + 12, 400 - 158, { size: 12, weight: 700, color: '#2E5A8F', alpha: a1 });
    txt(ctx, 'G（重力）', fx + 12, 400 + 26, { size: 12, weight: 700, color: '#C24A38', alpha: a1 });
    txt(ctx, '匀速运动 →', fx + 70, 400 - 10, { size: 12, weight: 600, color: '#2F8F7A', alpha: seg(t, 5, 7) });

    var CONDS = [['同物', '作用在同一个物体上'], ['等大', '大小相等'], ['反向', '方向相反'], ['共线', '在同一条直线上']];
    for (var i = 0; i < 4; i++) {
      var ca = seg(t, 6 + i * 1.2, 7.2 + i * 1.2);
      var cx2 = 600 + (i % 2) * 190, cy2 = 130 + Math.floor(i / 2) * 62;
      ctx.save();
      ctx.globalAlpha = ca * 0.95;
      rr(ctx, cx2, cy2 - 22, 178, 46, 11);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,160,130,.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, CONDS[i][0], cx2 + 14, cy2 + 2, { size: 15, weight: 700, color: '#2F6B45', alpha: ca });
      txt(ctx, CONDS[i][1], cx2 + 60, cy2 + 2, { size: 11, color: '#8A7458', alpha: ca });
    }

    txt(ctx, '口诀：同物、等大、反向、共线，缺一不平衡', 480, 466, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 14, 16)
    });
    txt(ctx, '平衡 → 合力为零 → 运动状态不变（牛顿第一定律）', 480, 496, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 17, 19)
    });
  };

  /* ---------- 5. 串联与并联 ---------- */
  function bulb(ctx, x, y, glow) {
    circle(ctx, x, y, 24, '#FFFFFF', '#9FB4CB', 2.2);
    line(ctx, x - 8, y + 8, x + 8, y - 8, '#8A8070', 2);
    line(ctx, x - 8, y - 8, x + 8, y + 8, '#8A8070', 2);
    if (glow > 0.05) {
      ctx.save();
      ctx.globalAlpha = glow * 0.75;
      circle(ctx, x, y, 14, 'rgba(255,214,110,.9)');
      ctx.restore();
    }
  }

  window.DRAW.seriesParallel = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E7EFF8');
    txt(ctx, '串联与并联：电流怎么分', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '串联电流处处相等，并联干路等于各支路之和', 44, 86, { size: 13, color: '#6B87A0' });

    var g = seg(t, 2, 4);

    /* 左：串联 */
    txt(ctx, '串联', 90, 128, { size: 15, weight: 700, color: '#2E5A8F' });
    line(ctx, 90, 160, 90, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 90, 160, 420, 160, 'rgba(110,120,135,.9)', 3);
    line(ctx, 420, 160, 420, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 420, 330, 90, 330, 'rgba(110,120,135,.9)', 3);
    bulb(ctx, 190, 160, g);
    bulb(ctx, 320, 160, g);
    rr(ctx, 76, 240, 28, 60, 5);
    ctx.fillStyle = '#E8734A';
    ctx.fill();
    txt(ctx, 'I', 250, 210, { size: 14, weight: 700, color: '#2E5A8F', align: 'center' });
    txt(ctx, 'I₁ ＝ I₂ ＝ I', 255, 372, { size: 14, weight: 700, color: '#2E5A8F', align: 'center', alpha: seg(t, 6, 8) });
    txt(ctx, '（一处断，全都不亮）', 255, 400, { size: 11.5, color: '#8A7458', align: 'center', alpha: seg(t, 8, 10) });

    /* 右：并联 */
    txt(ctx, '并联', 520, 128, { size: 15, weight: 700, color: '#2F6B45' });
    line(ctx, 540, 160, 540, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 540, 160, 880, 160, 'rgba(110,120,135,.9)', 3);
    line(ctx, 880, 160, 880, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 540, 330, 880, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 660, 160, 660, 214, 'rgba(110,120,135,.9)', 3);
    line(ctx, 660, 266, 660, 330, 'rgba(110,120,135,.9)', 3);
    line(ctx, 760, 160, 760, 214, 'rgba(110,120,135,.9)', 3);
    line(ctx, 760, 266, 760, 330, 'rgba(110,120,135,.9)', 3);
    bulb(ctx, 660, 240, g);
    bulb(ctx, 760, 240, g);
    rr(ctx, 526, 240, 28, 60, 5);
    ctx.fillStyle = '#E8734A';
    ctx.fill();
    txt(ctx, 'I', 620, 148, { size: 13, weight: 700, color: '#2F6B45', align: 'center' });
    txt(ctx, 'I₁', 622, 240, { size: 12.5, weight: 700, color: '#2F6B45', align: 'right', alpha: g });
    txt(ctx, 'I₂', 800, 240, { size: 12.5, weight: 700, color: '#2F6B45', alpha: g });
    txt(ctx, 'I ＝ I₁ ＋ I₂', 710, 372, { size: 14, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 10, 12) });
    txt(ctx, '（一条支路断，另一条还亮）', 710, 400, { size: 11.5, color: '#8A7458', align: 'center', alpha: seg(t, 12, 14) });

    txt(ctx, '口诀：串联电流一条线，并联电流分开走', 480, 456, {
      size: 14.5, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 15, 17)
    });
    txt(ctx, '家庭电路各用电器是并联，所以开关各管各的', 480, 486, {
      size: 12, color: '#6B87A0', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 6. 溶解度曲线 ---------- */
  window.DRAW.solubility = function (ctx, t, p) {
    bg(ctx, '#FBFDFF', '#EAF1FA');
    txt(ctx, '溶解度曲线：看温度、比大小', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '纵轴是溶解度，横轴是温度', 44, 86, { size: 13, color: '#6B87A0' });

    var T = clamp(p.T == null ? 20 : p.T, 0, 100);
    var ox = 130, oy = 420, uw = 7, uh = 2.6;

    for (var gx = 0; gx <= 100; gx += 20) line(ctx, ox + gx * uw, oy, ox + gx * uw, oy - 120 * uh, 'rgba(150,180,210,.2)', 1);
    for (var gy = 0; gy <= 120; gy += 20) line(ctx, ox, oy - gy * uh, ox + 100 * uw, oy - gy * uh, 'rgba(150,180,210,.2)', 1);
    arrow(ctx, ox, oy, ox + 730, oy, '#8AA0B8', 1.8, 9, null);
    arrow(ctx, ox, oy, ox, oy - 330, '#8AA0B8', 1.8, 9, null);
    txt(ctx, '温度/℃', ox + 560, oy + 52, { size: 12, color: '#8AA0B8' });
    txt(ctx, '溶解度/g', ox - 10, oy - 316, { size: 12, color: '#8AA0B8' });
    for (var tx = 0; tx <= 100; tx += 20) txt(ctx, String(tx), ox + tx * uw, oy + 20, { size: 11.5, color: '#8AA0B8', align: 'center' });
    for (var ty = 20; ty <= 120; ty += 20) txt(ctx, String(ty), ox - 12, oy - ty * uh + 4, { size: 11.5, color: '#8AA0B8', align: 'right' });

    function curve(f, color, label, lx, ly) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (var q = 0; q <= 100; q += 2) {
        var sval = f(q);
        if (sval < 0 || sval > 118) continue;
        var px = ox + q * uw, py = oy - sval * uh;
        if (q === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
      txt(ctx, label, lx, ly, { size: 12, weight: 700, color: color });
    }
    curve(function (q) { return clamp(20 + Math.pow(q / 100, 2) * 220, 0, 240); }, '#8A6FD1', 'KNO₃', 690, 168);
    curve(function (q) { return 36 + q * 0.03; }, '#2F8F7A', 'NaCl', 780, 380);
    curve(function (q) { return 0.19 - q * 0.001; }, '#D98A3D', 'Ca(OH)₂', 600, 404);

    var tx2 = ox + T * uw;
    line(ctx, tx2, oy, tx2, oy - 120 * uh, 'rgba(194,74,56,.5)', 1.6, [6, 5]);
    txt(ctx, T + '℃', tx2, oy - 320, { size: 12.5, weight: 700, color: '#C24A38', align: 'center' });

    var sKN = clamp(20 + Math.pow(T / 100, 2) * 220, 0, 240);
    var sNa = 36 + T * 0.03;
    circle(ctx, tx2, oy - sKN * uh, 5, '#8A6FD1');
    circle(ctx, tx2, oy - sNa * uh, 5, '#2F8F7A');

    card(ctx, 620, 116, 316, 190);
    txt(ctx, '在 ' + T + '℃ 时', 644, 148, { size: 12.5, weight: 700, color: '#244A72' });
    txt(ctx, 'KNO₃ ≈ ' + sKN.toFixed(0) + ' g', 644, 182, { size: 15, weight: 700, color: '#8A6FD1' });
    txt(ctx, 'NaCl ≈ ' + sNa.toFixed(0) + ' g', 644, 212, { size: 15, weight: 700, color: '#2F8F7A' });
    txt(ctx, '曲线越陡，受温度影响越大', 644, 252, { size: 12, color: '#6B6157' });
    txt(ctx, '交点表示两物质溶解度相等', 644, 280, { size: 12, color: '#6B6157' });

    txt(ctx, '口诀：看曲线高低比大小，看陡缓知受温度影响', 480, 500, {
      size: 14, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 7. 人体消化 ---------- */
  window.DRAW.digestion = function (ctx, t, p) {
    bg(ctx, '#FFF9F6', '#F4E6DE');
    txt(ctx, '消化与吸收：从口腔到小肠', 44, 58, { size: 22, weight: 700, color: '#8A4E22' });
    txt(ctx, '消化＝把大分子切成小分子；吸收＝进入血液', 44, 86, { size: 13, color: '#8A7458' });

    var ORG = [
      ['口腔', '牙齿咀嚼、唾液淀粉酶', '#4A7FE0', 2],
      ['食道', '推送食物，不消化', '#8AA0B8', 5],
      ['胃', '胃液（盐酸＋蛋白酶）', '#D98A3D', 8],
      ['小肠', '主要消化和吸收场所', '#2F8F7A', 12],
      ['大肠', '吸收水分，形成粪便', '#8A7458', 16]
    ];
    for (var i = 0; i < ORG.length; i++) {
      var a = ease(seg(t, ORG[i][3], ORG[i][3] + 1.2));
      if (a <= 0.02) continue;
      var y = 140 + i * 66;
      var hot = ORG[i][0] === '小肠';
      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, 80, y - 24, 400, 48, 12);
      ctx.fillStyle = hot ? 'rgba(47,143,122,.14)' : 'rgba(255,255,255,.9)';
      ctx.fill();
      ctx.strokeStyle = hot ? ORG[i][2] : 'rgba(190,180,165,.6)';
      ctx.lineWidth = hot ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, ORG[i][0], 100, y + 6, { size: 17, weight: 700, color: ORG[i][2], alpha: a });
      txt(ctx, ORG[i][1], 190, y + 5, { size: 12.5, color: '#6B6157', alpha: a });
      if (i < ORG.length - 1) {
        arrow(ctx, 280, y + 26, 280, y + 50, 'rgba(160,140,120,.6)', 2, 9, null);
      }
    }

    card(ctx, 520, 120, 400, 250);
    txt(ctx, '◯ 消化液', 544, 150, { size: 13, weight: 700, color: '#8A4E22' });
    txt(ctx, '唾液、胃液、肠液、胰液、胆汁', 544, 180, { size: 13, color: '#4A3B44' });
    txt(ctx, '（胆汁不含消化酶，乳化脂肪）', 544, 206, { size: 11.5, color: '#8A7458' });
    line(ctx, 544, 222, 896, 222, 'rgba(200,180,165,.5)', 1.2);
    txt(ctx, '◯ 三大营养物质的消化', 544, 250, { size: 13, weight: 700, color: '#8A4E22' });
    txt(ctx, '淀粉 → 葡萄糖（口腔开始）', 544, 278, { size: 12.5, color: '#4A3B44' });
    txt(ctx, '蛋白质 → 氨基酸（胃开始）', 544, 304, { size: 12.5, color: '#4A3B44' });
    txt(ctx, '脂肪 → 甘油＋脂肪酸（小肠）', 544, 330, { size: 12.5, color: '#4A3B44' });

    txt(ctx, '口诀：消化靠酶和消化液，吸收主要在小肠', 480, 412, {
      size: 14.5, weight: 700, color: '#8A4E22', align: 'center', alpha: seg(t, 19, 21)
    });
    txt(ctx, '小肠很长、有皱襞和绒毛——面积大，吸收快', 480, 442, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 21, 23)
    });
  };

  /* ---------- 8. 形容词比较级 ---------- */
  window.DRAW.comparative = function (ctx, t, p) {
    bg(ctx, '#FFF7FB', '#F4E4EE');
    txt(ctx, '形容词比较级：两者相比用 -er', 44, 58, { size: 22, weight: 700, color: '#8A3B60' });
    txt(ctx, '比较级后面常跟 than', 44, 86, { size: 13, color: '#A0708C' });

    var ROWS = [
      { base: 'tall', comp: 'taller', rule: '一般加 -er', color: '#2F8F7A', t0: 2 },
      { base: 'big', comp: 'bigger', rule: '重读闭音节，双写尾字母', color: '#4A7FE0', t0: 6 },
      { base: 'happy', comp: 'happier', rule: '辅音＋y，变 y 为 i 加 er', color: '#D98A3D', t0: 10 },
      { base: 'good', comp: 'better', rule: '不规则，必须背', color: '#C24A38', t0: 14 }
    ];
    for (var i = 0; i < 4; i++) {
      var r = ROWS[i];
      var a = ease(seg(t, r.t0, r.t0 + 1.2));
      if (a <= 0.02) continue;
      var y = 142 + i * 62;
      txt(ctx, r.base, 90, y, { size: 24, weight: 700, color: '#4A3B44', alpha: a });
      arrow(ctx, 190, y - 8, 240, y - 8, 'rgba(160,120,150,.6)', 2, 9, null);
      txt(ctx, r.comp, 258, y, { size: 24, weight: 700, color: r.color, alpha: a, glow: r.color, blur: 8 });
      txt(ctx, r.rule, 430, y, { size: 12.5, color: '#8A7458', alpha: a });
    }

    card(ctx, 90, 388, 800, 96);
    txt(ctx, 'Tom is taller than Jim.', 116, 420, { size: 18, weight: 700, color: '#8A3B60' });
    txt(ctx, 'taller 是比较级，than 引出比较对象', 116, 450, { size: 13, color: '#8A7458' });
    txt(ctx, '最高级：the tallest（三者以上比较）', 560, 420, { size: 13.5, weight: 600, color: '#6B6157' });
    txt(ctx, 'as tall as（一样高）', 560, 450, { size: 13, color: '#6B6157' });

    txt(ctx, '口诀：一般加 er；双写、变 y、不规则，各记各的', 480, 512, {
      size: 14, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 18, 20)
    });
  };
})();