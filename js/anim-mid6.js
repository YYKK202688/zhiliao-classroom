/* 初中篇追加：十字相乘 / 欧姆定律 / 化合价与化学式 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function chip(ctx, s, x, y, fill, color, size, alpha, glow) {
    ctx.save();
    ctx.font = '700 ' + (size || 24) + 'px ' + FAM;
    var w = ctx.measureText(s).width + 28, h = (size || 24) + 24;
    if (alpha != null) ctx.globalAlpha = alpha;
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 12; }
    rr(ctx, x - w / 2, y - h / 2, w, h, 12);
    ctx.fillStyle = fill || 'rgba(255,255,255,.95)';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, s, x, y + (size || 24) * 0.35, { size: size || 24, weight: 700, color: color, align: 'center', alpha: alpha });
    return w;
  }

  /* ---------- 十字相乘法 ---------- */
  window.DRAW.crossFactor = function (ctx, t) {
    bg(ctx, '#FFF9F2', '#F4E8DA');

    txt(ctx, '十字相乘：分解 x² ＋ 7x ＋ 12', 44, 60, { size: 22, weight: 700, color: '#8A5527' });
    txt(ctx, '拆开首尾，交叉一乘，凑出中间', 44, 88, { size: 13.5, color: '#9A8465' });

    /* 原式 */
    var headA = 1 - seg(t, 5, 6);
    if (headA > 0.01) {
      chip(ctx, 'x²', 150, 150, 'rgba(232,115,74,.12)', '#B0562E', 26, headA);
      chip(ctx, '＋', 236, 150, 'rgba(255,255,255,.9)', '#9A8465', 20, headA);
      chip(ctx, '7x', 320, 150, 'rgba(47,143,91,.1)', '#2F8F5B', 26, headA);
      chip(ctx, '＋', 406, 150, 'rgba(255,255,255,.9)', '#9A8465', 20, headA);
      chip(ctx, '12', 488, 150, 'rgba(232,115,74,.12)', '#B0562E', 26, headA);
    }

    /* 网格 2×2 */
    var gA = seg(t, 5.4, 6.4);
    var gx = [400, 520], gy = [210, 330];
    if (gA > 0.01) {
      chip(ctx, 'x', gx[0], gy[0], 'rgba(232,115,74,.1)', '#B0562E', 24, gA);
      chip(ctx, '3', gx[1], gy[0], 'rgba(232,115,74,.1)', '#B0562E', 24, seg(t, 6, 7));
      chip(ctx, 'x', gx[0], gy[1], 'rgba(232,115,74,.1)', '#B0562E', 24, gA);
      chip(ctx, '4', gx[1], gy[1], 'rgba(232,115,74,.1)', '#B0562E', 24, seg(t, 6.3, 7.3));
    }
    txt(ctx, 'x² → x · x', 300, 200, { size: 12, color: '#9A8465', align: 'center', alpha: seg(t, 5.6, 6.6) });
    txt(ctx, '12 → 3 × 4', 300, 330, { size: 12, color: '#9A8465', align: 'center', alpha: seg(t, 6.2, 7.2) });

    /* 交叉相乘 */
    var cA = seg(t, 10, 11);
    if (cA > 0.01) {
      ctx.save();
      ctx.globalAlpha = cA;
      line(ctx, 428, 222, 494, 318, '#D9822B', 3);
      arrow(ctx, 428, 222, 494, 318, '#D9822B', 3, 10);
      line(ctx, 494, 222, 428, 318, '#3E7ABF', 3);
      arrow(ctx, 494, 222, 428, 318, '#3E7ABF', 3, 10);
      txt(ctx, '4x', 512, 272, { size: 14, weight: 700, color: '#D9822B' });
      txt(ctx, '3x', 402, 258, { size: 14, weight: 700, color: '#3E7ABF', align: 'right' });
      ctx.restore();
    }

    /* 求和 */
    var sA = seg(t, 13.4, 14.4);
    if (sA > 0.01) {
      ctx.save();
      ctx.globalAlpha = sA;
      rr(ctx, 320, 366, 260, 44, 14);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = '#3FA06B';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, '4x ＋ 3x ＝ 7x ✓', 450, 395, { size: 15, weight: 700, color: '#2F8F5B', align: 'center' });
      ctx.restore();
    }
    if (t > 14.4) {
      chip(ctx, '7x', 320, 150, 'rgba(63,160,107,.14)', '#2F8F5B', 26, 1, 'rgba(63,160,107,.45)');
      chip(ctx, '＋', 406, 150, 'rgba(255,255,255,.9)', '#9A8465', 20, 1);
    }

    /* 结果 */
    var rA = seg(t, 18, 19);
    if (rA > 0.01) {
      ctx.save();
      ctx.globalAlpha = rA;
      card(ctx, 44, 424, 560, 80);
      txt(ctx, 'x² ＋ 7x ＋ 12 ＝（x＋3）（x＋4）', 68, 474, { size: 19, weight: 700, color: '#8A5527' });
      ctx.restore();
    }

    /* 步骤卡 */
    card(ctx, 636, 96, 284, 156);
    txt(ctx, '四步', 660, 124, { size: 11.5, color: '#B08A62' });
    txt(ctx, '① 拆首尾：x²→x·x，12→3·4', 660, 150, { size: 12.5, color: '#6B5A42', alpha: seg(t, 6, 7) });
    txt(ctx, '② 交叉乘：4x、3x', 660, 178, { size: 12.5, color: '#6B5A42', alpha: seg(t, 10.4, 11.4) });
    txt(ctx, '③ 凑中：4x＋3x＝7x ✓', 660, 206, { size: 12.5, color: '#2F8F5B', alpha: seg(t, 13.8, 14.8) });
    txt(ctx, '④ 写结果：两项各取一行', 660, 234, { size: 12.5, color: '#6B5A42', alpha: seg(t, 18.2, 19.2) });

    /* 口诀 */
    card(ctx, 636, 272, 284, 104);
    txt(ctx, '口诀', 660, 298, { size: 11.5, color: '#B08A62' });
    txt(ctx, '首尾分解，交叉相乘', 660, 324, { size: 15.5, weight: 700, color: '#8A5527' });
    txt(ctx, '求和凑中，对上了再写', 660, 350, { size: 15.5, weight: 700, color: '#B0562E' });
  };

  /* ---------- 欧姆定律 ---------- */
  window.DRAW.ohm = function (ctx, t, p) {
    bg(ctx, '#F6FAFF', '#E4EEFB');

    txt(ctx, '欧姆定律：I ＝ U ÷ R', 44, 60, { size: 22, weight: 700, color: '#2E5A8F' });
    txt(ctx, '拖滑杆调电压、电阻，看电流表怎么摆', 44, 88, { size: 13.5, color: '#6B87A0' });

    var U = clamp(p.U == null ? 9 : p.U, 2, 12);
    var R = clamp(p.R == null ? 5 : p.R, 2, 10);
    if (window.DRAW._ohmU == null) { window.DRAW._ohmU = U; window.DRAW._ohmR = R; }
    window.DRAW._ohmU += (U - window.DRAW._ohmU) * 0.12;
    window.DRAW._ohmR += (R - window.DRAW._ohmR) * 0.12;
    var Us = window.DRAW._ohmU, Rs = window.DRAW._ohmR;
    var I = Us / Rs;

    /* 电路 */
    rr(ctx, 100, 160, 360, 220, 18);
    ctx.strokeStyle = '#7A8894';
    ctx.lineWidth = 4;
    ctx.stroke();

    /* 电流小球 */
    var per = 2 * (360 + 220), base = 0;
    function walk(f) {
      var d = ((f % 1) + 1) % 1 * per;
      if (d < 360) return [100 + d, 160];
      d -= 360;
      if (d < 220) return [460, 160 + d];
      d -= 220;
      if (d < 360) return [460 - d, 380];
      d -= 360;
      return [100, 380 - d];
    }
    var flow = t * 0.045 * clamp(I * 0.8, 0.25, 2.2);
    for (var k = 0; k < 12; k++) {
      var pos = walk(k / 12 + flow);
      circle(ctx, pos[0], pos[1], 3.4, '#E8734A', null, 0);
    }

    /* 电源 */
    line(ctx, 84, 262, 116, 262, '#3E5A7A', 4);
    line(ctx, 92, 278, 108, 278, '#3E5A7A', 7);
    txt(ctx, 'U ＝ ' + U + ' V', 66, 256, { size: 12.5, weight: 700, color: '#2E5A8F', align: 'right' });

    /* 电阻 */
    rr(ctx, 240, 146, 80, 28, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#8A9AAE';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.strokeStyle = '#C07040';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var zi = 0; zi <= 6; zi++) {
      var zx = 248 + zi * 10.5, zy = 160 + (zi % 2 === 0 ? -8 : 8);
      if (zi === 0) ctx.moveTo(zx, 160);
      else ctx.lineTo(zx, zy);
    }
    ctx.lineTo(288, 160);
    ctx.stroke();
    txt(ctx, 'R ＝ ' + R + ' Ω', 280, 132, { size: 12.5, weight: 700, color: '#C07040', align: 'center' });

    /* 电流表 */
    circle(ctx, 460, 270, 32, '#FFFFFF', '#8A9AAE', 3);
    var a = clamp(I / 3, 0, 1) * 1.5 - 0.75;
    for (var mi = 0; mi <= 4; mi++) {
      var ma = -0.75 + mi * 0.375;
      line(ctx, 460 + Math.sin(ma) * 26, 270 - Math.cos(ma) * 26, 460 + Math.sin(ma) * 30, 270 - Math.cos(ma) * 30, '#B0BCC8', 2);
    }
    line(ctx, 460, 270, 460 + Math.sin(a) * 24, 270 - Math.cos(a) * 24, '#D95040', 3);
    circle(ctx, 460, 270, 3.5, '#8A9AAE', null, 0);
    txt(ctx, 'A', 460, 250, { size: 11, weight: 700, color: '#8A9AAE', align: 'center' });

    /* 电流读数卡 */
    card(ctx, 90, 406, 430, 92);
    txt(ctx, 'I ＝ U ÷ R ＝ ' + (Math.round(U * 10) / 10) + ' ÷ ' + (Math.round(R * 10) / 10), 112, 440, { size: 15, color: '#6B87A0' });
    txt(ctx, '＝ ' + (Math.round(I * 100) / 100) + ' A', 112, 478, { size: 26, weight: 700, color: '#D95040' });

    /* I-U 图像 */
    var ox = 600, oy = 372, gw = 300, gh = 216;
    ctx.save();
    ctx.strokeStyle = 'rgba(140,170,200,.35)';
    ctx.lineWidth = 1;
    for (var gi = 0; gi <= 6; gi++) {
      ctx.beginPath(); ctx.moveTo(ox + gi * 50, oy); ctx.lineTo(ox + gi * 50, oy - gh); ctx.stroke();
    }
    for (var gj = 0; gj <= 6; gj++) {
      ctx.beginPath(); ctx.moveTo(ox, oy - gj * 36); ctx.lineTo(ox + gw, oy - gj * 36); ctx.stroke();
    }
    ctx.restore();
    line(ctx, ox, oy, ox + gw + 8, oy, '#8A9AAE', 2.5);
    line(ctx, ox, oy, ox, oy - gh - 8, '#8A9AAE', 2.5);
    txt(ctx, 'U / V', ox + gw - 6, oy + 22, { size: 11.5, color: '#8A9AAE', align: 'right' });
    txt(ctx, 'I / A', ox - 10, oy - gh + 6, { size: 11.5, color: '#8A9AAE', align: 'right' });
    var endY = oy - (12 / Rs) / 3 * gh;
    line(ctx, ox, oy, ox + gw, endY, '#2F8F7A', 3.5);
    var dx = ox + clamp(Us, 0, 12) / 12 * gw, dy = oy - clamp(I, 0, 3) / 3 * gh;
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(217,130,43,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(dx, dy); ctx.lineTo(dx, oy);
    ctx.moveTo(dx, dy); ctx.lineTo(ox, dy);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(217,130,43,.6)';
    ctx.shadowBlur = 10;
    circle(ctx, dx, dy, 6.5, '#E8734A', '#FFFFFF', 2);
    ctx.restore();
    txt(ctx, 'R 越大，直线越平', 700, 172, { size: 12, color: '#8A9AAE' });

    /* 口诀 */
    card(ctx, 600, 406, 336, 92);
    txt(ctx, '口诀', 622, 430, { size: 11.5, color: '#8AA0B5' });
    txt(ctx, 'U＝IR：电压是动力，电阻是阻力', 622, 454, { size: 13.5, weight: 700, color: '#2E5A8F' });
    txt(ctx, '动力大电流大，阻力大电流小', 622, 478, { size: 13.5, weight: 700, color: '#B0562E' });
  };

  /* ---------- 化合价与化学式 ---------- */
  function token(ctx, el, val, x, y, alpha, r) {
    r = r || 26;
    ctx.save();
    if (alpha != null) ctx.globalAlpha = alpha;
    var pos = val > 0;
    circle(ctx, x, y, r, pos ? '#FDEDE3' : '#E9EFFB', pos ? '#E8734A' : '#4A7FE0', 2.5);
    txt(ctx, el, x, y + 6, { size: el.length > 1 ? 14 : 17, weight: 700, color: pos ? '#B0562E' : '#2E5A8F', align: 'center' });
    var tag = (pos ? '＋' : '−') + Math.abs(val);
    txt(ctx, tag, x, y - r - 10, { size: 12, weight: 700, color: pos ? '#E8734A' : '#4A7FE0', align: 'center' });
    var angs = val === 1 || val === -1 ? [0] : [val === 2 || val === -2 ? -35 : -50, 0];
    if (Math.abs(val) === 2) angs = [-35, 35];
    if (Math.abs(val) === 3) angs = [-50, 0, 50];
    ctx.strokeStyle = pos ? 'rgba(232,115,74,.6)' : 'rgba(74,127,224,.6)';
    ctx.lineWidth = 2.5;
    for (var ai = 0; ai < angs.length; ai++) {
      var ra = angs[ai] * Math.PI / 180;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(ra) * r, y + Math.sin(ra) * r);
      ctx.lineTo(x + Math.cos(ra) * (r + 12), y + Math.sin(ra) * (r + 12));
      ctx.stroke();
    }
    ctx.restore();
  }

  window.DRAW.valence = function (ctx, t) {
    bg(ctx, '#FBF7FF', '#EEE7F8');

    txt(ctx, '化合价与化学式：拉手要对等', 44, 60, { size: 22, weight: 700, color: '#4A3A78' });
    txt(ctx, '正价总数 ＝ 负价总数，化学式才写得对', 44, 88, { size: 13.5, color: '#7B72A3' });

    var palA = 1 - seg(t, 23, 24.2);
    if (palA > 0.01) {
      ctx.save();
      ctx.globalAlpha = palA;
      txt(ctx, '常见元素／离子的化合价（＝能拉几根线）', 44, 122, { size: 12.5, color: '#8A80B0' });
      token(ctx, 'Na', 1, 120, 168, 1);
      token(ctx, 'Ca', 2, 260, 168, 1);
      token(ctx, 'Al', 3, 400, 168, 1);
      token(ctx, 'Cl', -1, 560, 168, 1);
      token(ctx, 'O', -2, 700, 168, 1);
      ctx.restore();
    }

    /* ① NaCl */
    var bA = seg(t, 6.4, 7.4) * (1 - seg(t, 11.6, 12.6));
    if (bA > 0.01) {
      ctx.save();
      ctx.globalAlpha = bA;
      var flyB = ease(seg(t, 6.4, 7.5));
      var x1 = lerp(120, 380, flyB), y1 = lerp(168, 330, flyB);
      var x2 = lerp(560, 520, flyB), y2 = lerp(168, 330, flyB);
      token(ctx, 'Na', 1, x1, y1, 1);
      token(ctx, 'Cl', -1, x2, y2, 1);
      if (flyB > 0.9) {
        line(ctx, 380 + 24, 330, 520 - 24, 330, '#7A6AA8', 5);
        txt(ctx, 'NaCl', 620, 330, { size: 24, weight: 700, color: '#4A3A78' });
        txt(ctx, '（＋1）＋（−1）＝ 0 ✓', 620, 362, { size: 13, color: '#2F8F5B' });
        txt(ctx, '一手拉一手，1 : 1', 450, 388, { size: 12.5, color: '#8A80B0', align: 'center' });
      }
      ctx.restore();
    }

    /* ② CaCl₂ */
    var cA = seg(t, 12.4, 13.4) * (1 - seg(t, 17.6, 18.6));
    if (cA > 0.01) {
      ctx.save();
      ctx.globalAlpha = cA;
      var flyC = ease(seg(t, 12.4, 13.6));
      var cx1 = lerp(260, 380, flyC), cy1 = lerp(168, 330, flyC);
      var cx2 = lerp(560, 520, flyC), cy2 = lerp(168, 250, flyC);
      token(ctx, 'Ca', 2, cx1, cy1, 1);
      token(ctx, 'Cl', -1, cx2, cy2, 1);
      token(ctx, 'Cl', -1, cx2, cy2 + 160, 1);
      if (flyC > 0.9) {
        line(ctx, 380 + 22, 330 - 8, 520 - 22, 250 + 10, '#7A6AA8', 4.5);
        line(ctx, 380 + 22, 330 + 8, 520 - 22, 410 - 10, '#7A6AA8', 4.5);
        txt(ctx, 'CaCl₂', 620, 320, { size: 24, weight: 700, color: '#4A3A78' });
        txt(ctx, '（＋2）＝ 2 ×（−1） ✓', 620, 352, { size: 13, color: '#2F8F5B' });
        txt(ctx, '钙有两只手，要两个氯', 450, 448, { size: 12.5, color: '#8A80B0', align: 'center' });
      }
      ctx.restore();
    }

    /* ③ Al₂O₃ 十字交叉 */
    var dA = seg(t, 18.4, 19.4);
    if (dA > 0.01) {
      ctx.save();
      ctx.globalAlpha = dA;
      token(ctx, 'Al', 3, 330, 300, 1);
      token(ctx, 'O', -2, 520, 300, 1);
      txt(ctx, '×', 425, 306, { size: 18, color: '#8A80B0', align: 'center', alpha: seg(t, 18.6, 19.4) });
      if (t > 19.4) {
        arrow(ctx, 352, 322, 500, 366, '#D9822B', 2.5, 9);
        arrow(ctx, 498, 322, 352, 366, '#3E7ABF', 2.5, 9);
        txt(ctx, '2', 512, 372, { size: 15, weight: 700, color: '#D9822B', alpha: seg(t, 19.6, 20.6) });
        txt(ctx, '3', 338, 372, { size: 15, weight: 700, color: '#3E7ABF', alpha: seg(t, 19.6, 20.6) });
        txt(ctx, '下标＝对方价数（取绝对值）', 450, 408, { size: 12.5, color: '#8A80B0', align: 'center', alpha: seg(t, 20, 21) });
      }
      if (t > 21.2) {
        txt(ctx, 'Al', 604, 320, { size: 24, weight: 700, color: '#4A3A78' });
        txt(ctx, '₂', 640, 326, { size: 15, weight: 700, color: '#D9822B', alpha: seg(t, 21.2, 21.9) });
        txt(ctx, 'O', 664, 320, { size: 24, weight: 700, color: '#4A3A78' });
        txt(ctx, '₃', 694, 326, { size: 15, weight: 700, color: '#3E7ABF', alpha: seg(t, 21.5, 22.2) });
        txt(ctx, '3 × 2 ＝ 2 × 3 ＝ 6 ✓', 604, 352, { size: 13, color: '#2F8F5B', alpha: seg(t, 21.8, 22.6) });
      }
      ctx.restore();
    }

    /* 口诀横幅 */
    var ka = ease(seg(t, 24, 25.2));
    if (ka > 0.01) {
      ctx.save();
      ctx.globalAlpha = ka;
      rr(ctx, 80, 96, 800, 96, 20);
      ctx.fillStyle = 'rgba(255,253,250,.97)';
      ctx.fill();
      ctx.strokeStyle = '#B9A6E0';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      txt(ctx, '一价钾钠氯氢银，二价氧钙钡镁锌', 480, 138, { size: 18, weight: 700, color: '#4A3A78', align: 'center' });
      txt(ctx, '正负总数要相等，十字交叉定下标', 480, 172, { size: 15.5, weight: 700, color: '#8A5527', align: 'center' });
      ctx.restore();
    }
  };
})();