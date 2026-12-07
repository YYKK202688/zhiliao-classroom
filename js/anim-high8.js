/* 高中篇追加：等比数列 / 三角函数图像变换 / 万有引力 / 动量守恒 / 化学键 / 自由组合定律 / 名词性从句 / 古诗鉴赏 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 等比数列 ---------- */
  window.DRAW.geometric = function (ctx, t, p) {
    bg(ctx, '#F9FBFF', '#E9F0FB');
    txt(ctx, '等比数列：后一项是前一项的 q 倍', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, 'q 叫公比，q ≠ 0', 44, 86, { size: 13, color: '#6B87A0' });

    var a1 = 2, q = clamp(Math.round(p.q || 2), 2, 3);
    var base = 400, unit = 8;
    var vals = [];
    for (var i = 0; i < 5; i++) vals.push(a1 * Math.pow(q, i));

    for (var k = 0; k < 5; k++) {
      var a = ease(seg(t, 1.2 + k * 1.6, 2.2 + k * 1.6));
      var x = 80 + k * 110;
      var h = Math.min(vals[k] * unit, 260);
      if (a > 0.02) {
        ctx.save();
        ctx.globalAlpha = a * 0.9;
        rr(ctx, x, base - h, 54, h, 6);
        ctx.fillStyle = 'rgba(74,127,224,.75)';
        ctx.fill();
        ctx.restore();
        txt(ctx, String(vals[k]), x + 27, base - h - 10, { size: 13, weight: 700, color: '#2E5A8F', align: 'center', alpha: a });
        txt(ctx, 'a' + (k + 1), x + 27, base + 22, { size: 11, color: '#8AA0B8', align: 'center', alpha: a });
        if (k > 0 && a > 0.6 && h < 220) {
          txt(ctx, '×' + q, x - 30, base - h + 16, { size: 11.5, weight: 700, color: '#C67C2A', align: 'center', alpha: a });
        }
      }
    }
    line(ctx, 60, base, 620, base, 'rgba(120,150,190,.5)', 1.6);

    card(ctx, 620, 112, 316, 266);
    txt(ctx, '通项', 644, 142, { size: 11.5, color: '#8AA0B8' });
    txt(ctx, 'an ＝ a1 · q^(n−1)', 644, 176, { size: 17, weight: 700, color: '#2B2622' });
    txt(ctx, 'a1＝' + a1 + '，q＝' + q, 644, 206, { size: 12.5, weight: 600, color: '#2E5A8F' });
    txt(ctx, '→ a5 ＝ ' + vals[4], 644, 232, { size: 13, weight: 700, color: '#C24A38' });
    txt(ctx, '前 n 项和：', 644, 264, { size: 12, color: '#8A7458' });
    txt(ctx, 'Sn ＝ a1(1−qⁿ)/(1−q)', 644, 288, { size: 12.5, weight: 600, color: '#8A7458' });
    txt(ctx, '（q ≠ 1；q＝1 时 Sn＝n·a1）', 644, 312, { size: 11, color: '#A08A6E' });

    txt(ctx, '口诀：等比看公比，求和无脑先看 q 是否为 1', 480, 468, {
      size: 14, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 15, 17)
    });
    txt(ctx, '（q＞1 越涨越快，0＜q＜1 越来越小，q＜0 正负交替）', 480, 496, {
      size: 12, color: '#6B87A0', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 2. 三角函数图像变换 ---------- */
  window.DRAW.trigTransform = function (ctx, t, p) {
    bg(ctx, '#FBF8FF', '#EFEAFA');
    txt(ctx, 'y ＝ A·sin(ωx ＋ φ)：三个参数三个动作', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, 'A 管高低，ω 管疏密，φ 管左右', 44, 86, { size: 13, color: '#7B72A3' });

    var Amp = clamp(p.A == null ? 2 : p.A, 0.5, 3);
    var om = clamp(p.w == null ? 1.5 : p.w, 0.5, 2.5);
    var ph = clamp(p.ph == null ? 0.6 : p.ph, -1.6, 1.6);

    var ox = 190, oy = 300, ux = 62, uy = 52;
    var xmin = -2, xmax = 5.6;
    line(ctx, ox - 30, oy, ox + 700, oy, '#8AA0B8', 1.8);
    arrow(ctx, ox + 700, oy, ox + 724, oy, '#8AA0B8', 1.8, 9, null);
    line(ctx, ox, oy + 160, ox, oy - 160, '#8AA0B8', 1.8);
    arrow(ctx, ox, oy - 160, ox, oy - 182, '#8AA0B8', 1.8, 9, null);
    txt(ctx, 'x', ox + 706, oy + 22, { size: 12, color: '#8AA0B8' });
    txt(ctx, 'y', ox + 10, oy - 172, { size: 12, color: '#8AA0B8' });
    txt(ctx, 'O', ox - 14, oy + 18, { size: 12, color: '#A79FC4' });

    // 基准 sin x（浅）
    ctx.save();
    ctx.strokeStyle = 'rgba(140,150,180,.4)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (var xv = xmin; xv <= xmax; xv += 0.02) {
      var px = ox + xv * ux, py = oy - Math.sin(xv) * uy;
      if (xv === xmin) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // 变换后的曲线
    ctx.save();
    ctx.strokeStyle = '#8A6FD1';
    ctx.lineWidth = 3;
    ctx.shadowColor = 'rgba(138,111,209,.3)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    for (var x2 = xmin; x2 <= xmax; x2 += 0.02) {
      var px2 = ox + x2 * ux, py2 = oy - Amp * Math.sin(om * x2 + ph) * uy;
      if (x2 === xmin) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
    }
    ctx.stroke();
    ctx.restore();

    line(ctx, ox - 20, oy - Amp * uy, ox + 680, oy - Amp * uy, 'rgba(47,143,122,.45)', 1.2, [4, 5]);
    txt(ctx, 'A＝' + Amp.toFixed(1), ox - 24, oy - Amp * uy - 8, { size: 11.5, weight: 700, color: '#2F8F7A', align: 'right' });

    card(ctx, 640, 108, 296, 190);
    txt(ctx, '振幅 A ＝ ' + Amp.toFixed(1), 664, 138, { size: 13.5, weight: 700, color: '#8A6FD1' });
    txt(ctx, '周期 T ＝ 2π/ω ＝ ' + ((TAU / om)).toFixed(2), 664, 168, { size: 13, color: '#2F8F7A' });
    txt(ctx, '初相 φ ＝ ' + ph.toFixed(1), 664, 196, { size: 13, color: '#D98A3D' });
    txt(ctx, 'y ＝ ' + Amp.toFixed(1) + '·sin(' + om.toFixed(1) + 'x＋' + ph.toFixed(1) + ')', 664, 232, {
      size: 14, weight: 700, color: '#453A78'
    });
    txt(ctx, '拖滑杆试三个参数', 664, 268, { size: 11.5, color: '#A08A6E' });

    txt(ctx, '口诀：振幅看 A，周期 2π/ω，左右平移看 φ', 480, 500, {
      size: 14.5, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 17, 19)
    });
  };

  /* ---------- 3. 万有引力与卫星 ---------- */
  window.DRAW.gravity = function (ctx, t, p) {
    bg(ctx, '#F7FAFF', '#E5EEFB');
    txt(ctx, '万有引力：提供向心力，卫星绕地飞', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, 'GMm/r² ＝ mv²/r → v ＝ √(GM/r)', 44, 86, { size: 13, color: '#6B87A0' });

    var ex = 320, ey = 320, er = 76;
    ctx.save();
    ctx.shadowColor = 'rgba(60,120,200,.25)';
    ctx.shadowBlur = 20;
    circle(ctx, ex, ey, er, '#5FA0C0', '#3E86AE', 2.5);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.35;
    circle(ctx, ex, ey, er, 'rgba(120,200,230,.6)');
    ctx.restore();
    txt(ctx, '地球', ex, ey + 5, { size: 13, weight: 700, color: '#FFFFFF', align: 'center' });

    var R1 = 170, R2 = 250;
    circle(ctx, ex, ey, R1, null, 'rgba(120,150,190,.5)', 1.4);
    circle(ctx, ex, ey, R2, null, 'rgba(120,150,190,.35)', 1.4);

    var ang1 = -0.6 + t * 0.5;
    var ang2 = 1.2 + t * 0.32;
    var sx1 = ex + Math.cos(ang1) * R1, sy1 = ey + Math.sin(ang1) * R1;
    var sx2 = ex + Math.cos(ang2) * R2, sy2 = ey + Math.sin(ang2) * R2;

    circle(ctx, sx1, sy1, 8, '#C24A38');
    circle(ctx, sx2, sy2, 8, '#8A6FD1');
    arrow(ctx, sx1, sy1, sx1 - Math.sin(ang1) * 34, sy1 + Math.cos(ang1) * 34, '#C24A38', 2.2, 9, null);
    arrow(ctx, sx2, sy2, sx2 - Math.sin(ang2) * 28, sy2 + Math.cos(ang2) * 28, '#8A6FD1', 2.2, 9, null);
    line(ctx, ex, ey, sx1, sy1, 'rgba(194,74,56,.35)', 1.2, [4, 4]);
    txt(ctx, 'v₁', sx1 + 12, sy1 + 2, { size: 12, weight: 700, color: '#C24A38' });
    txt(ctx, 'v₂', sx2 + 12, sy2 + 2, { size: 12, weight: 700, color: '#8A6FD1' });

    card(ctx, 600, 116, 336, 220);
    txt(ctx, '两个半径', 624, 148, { size: 12, color: '#8AA0B8' });
    txt(ctx, 'r 越大 → v 越小', 624, 184, { size: 16, weight: 700, color: '#C24A38' });
    txt(ctx, 'v ＝ √(GM/r)', 624, 216, { size: 17, weight: 700, color: '#2B2622' });
    txt(ctx, 'T ＝ 2π√(r³/GM)', 624, 248, { size: 15, weight: 700, color: '#2E5A8F' });
    txt(ctx, 'r 越大，周期越长（同步卫星最高）', 624, 282, { size: 11.5, color: '#6B87A0' });
    txt(ctx, '第一宇宙速度 v₁ ≈ 7.9 km/s', 624, 314, { size: 12, color: '#8A7458' });

    txt(ctx, '口诀：万有引力充当向心力，越近越快越费劲', 480, 452, {
      size: 14, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 15, 17)
    });
  };

  /* ---------- 4. 动量守恒 ---------- */
  window.DRAW.momentum = function (ctx, t, p) {
    bg(ctx, '#FFFDF6', '#F2ECDE');
    txt(ctx, '动量守恒：碰撞前后总动量不变', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, 'p ＝ mv，系统不受外力时 p 守恒', 44, 86, { size: 13, color: '#8A7458' });

    var after = t > 10;
    var x1 = after ? 300 : 500, x2 = after ? 470 : 340;

    line(ctx, 60, 380, 900, 380, '#A9B8A0', 3);
    circle(ctx, x1, 350, 30, '#4A7FE0');
    txt(ctx, '2 kg', x1, 355, { size: 12, weight: 700, color: '#FFFFFF', align: 'center' });
    circle(ctx, x2, 358, 22, '#D98A3D');
    txt(ctx, '1 kg', x2, 362, { size: 11, weight: 700, color: '#FFFFFF', align: 'center' });

    if (!after) {
      arrow(ctx, x1 + 44, 350, x1 + 104, 350, '#C24A38', 2.6, 10, null);
      txt(ctx, 'v₁＝3 m/s', x1 + 74, 336, { size: 12, weight: 700, color: '#C24A38', align: 'center' });
      txt(ctx, 'v₂＝0（静止）', x2, 396, { size: 12, color: '#8A7458', align: 'center' });
      txt(ctx, '碰撞前', 150, 300, { size: 15, weight: 700, color: '#6B4A2A' });
    } else {
      arrow(ctx, x1 - 62, 350, x1 - 14, 350, '#C24A38', 2.6, 10, null);
      txt(ctx, 'v₁′＝1 m/s', x1 - 40, 336, { size: 12, weight: 700, color: '#C24A38', align: 'center' });
      arrow(ctx, x2 + 40, 358, x2 + 90, 358, '#8A6FD1', 2.6, 10, null);
      txt(ctx, 'v₂′＝4 m/s', x2 + 70, 330, { size: 12, weight: 700, color: '#8A6FD1', align: 'center' });
      txt(ctx, '碰撞后（速度方向都变了）', 150, 300, { size: 15, weight: 700, color: '#2F6B45' });
    }

    // 动量柱
    card(ctx, 620, 116, 316, 150);
    txt(ctx, '总动量 p ＝ 6 kg·m/s', 644, 150, { size: 14, weight: 700, color: '#244A72' });
    var bars = [['2×3＝6', '#C24A38'], ['2×1＋1×4＝6', '#2F8F7A']];
    for (var i = 0; i < 2; i++) {
      var ba = seg(t, 6 + i * 4, 7 + i * 4);
      ctx.save();
      ctx.globalAlpha = ba;
      rr(ctx, 644, 176 + i * 40, 200, 20, 6);
      ctx.fillStyle = bars[i][1];
      ctx.fill();
      ctx.restore();
      txt(ctx, bars[i][0], 854, 191 + i * 40, { size: 12, weight: 700, color: bars[i][1], alpha: ba });
    }
    txt(ctx, '两块柱一样长 → 动量守恒', 644, 262, { size: 11.5, color: '#8A7458', alpha: seg(t, 14, 16) });

    txt(ctx, '口诀：看系统、算总动量，碰撞前后列等式', 480, 452, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 16, 18)
    });
    txt(ctx, '弹性碰撞：动量、动能都守恒；完全非弹性：碰后速度相同', 480, 482, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 5. 化学键 ---------- */
  window.DRAW.chemBond = function (ctx, t, p) {
    bg(ctx, '#FBF8FF', '#EEE9F8');
    txt(ctx, '化学键：离子键与共价键', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '一个“给”电子，一个“共用”电子', 44, 86, { size: 13, color: '#7B72A3' });

    /* 左：NaCl */
    txt(ctx, '离子键（NaCl）', 80, 132, { size: 15, weight: 700, color: '#C24A38' });
    var nx = 130, ny = 240;
    circle(ctx, nx, ny, 46, 'rgba(194,74,56,.14)', '#C24A38', 2.2);
    txt(ctx, 'Na', nx, ny + 7, { size: 20, weight: 700, color: '#8A2E20', align: 'center' });
    circle(ctx, nx + 66, ny - 44, 5, '#2E5A8F');
    var fly = ease(seg(t, 3, 6));
    var ex2 = lerp(nx + 66, 340, fly), ey2 = lerp(ny - 44, 214, fly);
    circle(ctx, ex2, ey2, 5, '#2E5A8F');
    txt(ctx, 'e⁻', ex2 + 10, ey2 - 6, { size: 10, weight: 700, color: '#2E5A8F' });

    var clx = 400, cly = 240;
    circle(ctx, clx, cly, 52, 'rgba(47,143,122,.14)', '#2F8F7A', 2.2);
    txt(ctx, 'Cl', clx, cly + 7, { size: 20, weight: 700, color: '#1F6B5A', align: 'center' });
    if (t > 5.5) {
      txt(ctx, 'Na⁺', nx, ny - 66, { size: 14, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 6, 7.5) });
      txt(ctx, 'Cl⁻', clx, cly - 72, { size: 14, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 6, 7.5) });
      line(ctx, nx + 48, ny, clx - 54, cly, 'rgba(120,100,160,.6)', 2, [5, 5]);
      txt(ctx, '静电作用', (nx + clx) / 2, ny + 40, { size: 11.5, color: '#7B72A3', align: 'center', alpha: seg(t, 7, 9) });
    }

    /* 右：H2 */
    txt(ctx, '共价键（H₂）', 560, 132, { size: 15, weight: 700, color: '#2E5A8F' });
    var h1x = 660, h2x = 760, hy = 260;
    circle(ctx, h1x, hy, 40, 'rgba(74,127,224,.14)', '#4A7FE0', 2.2);
    txt(ctx, 'H', h1x, hy + 7, { size: 19, weight: 700, color: '#2E5A8F', align: 'center' });
    circle(ctx, h2x, hy, 40, 'rgba(74,127,224,.14)', '#4A7FE0', 2.2);
    txt(ctx, 'H', h2x, hy + 7, { size: 19, weight: 700, color: '#2E5A8F', align: 'center' });
    var sh = seg(t, 9, 12);
    circle(ctx, h1x + 30, hy - 14, 5, '#8A6FD1', null, 0);
    circle(ctx, h2x - 30, hy + 14, 5, '#8A6FD1', null, 0);
    ctx.save();
    ctx.globalAlpha = sh;
    ctx.strokeStyle = 'rgba(138,111,209,.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse((h1x + h2x) / 2, hy, 58, 30, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
    txt(ctx, '共用一对电子', (h1x + h2x) / 2, hy + 74, { size: 11.5, color: '#7B72A3', align: 'center', alpha: sh });

    card(ctx, 80, 356, 840, 66);
    txt(ctx, '判断口诀：金属＋非金属 → 离子键；非金属＋非金属 → 共价键', 108, 384, { size: 14, weight: 700, color: '#453A78' });
    txt(ctx, '（NH₄Cl 等铵盐是例外：含离子键又有共价键）', 108, 408, { size: 12, color: '#8A7458' });

    txt(ctx, '口诀：给电子成离子键，共用电子成共价键', 480, 466, {
      size: 14.5, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 16, 18)
    });
  };

  /* ---------- 6. 自由组合定律 ---------- */
  window.DRAW.freeAssort = function (ctx, t, p) {
    bg(ctx, '#FBFFFA', '#E9F5EC');
    txt(ctx, '自由组合定律：两对基因各走各的', 44, 58, { size: 22, weight: 700, color: '#2F6B45' });
    txt(ctx, 'AaBb 产生 4 种配子，F2 表现型 9:3:3:1', 44, 86, { size: 13, color: '#6B8A76' });

    var GAM = [['AB', '#C2608A'], ['Ab', '#D98A3D'], ['aB', '#4A7FE0'], ['ab', '#2F8F7A']];
    txt(ctx, 'AaBb 的配子', 80, 132, { size: 13, weight: 700, color: '#2F6B45' });
    for (var i = 0; i < 4; i++) {
      var ga = seg(t, 2 + i * 1.2, 3.2 + i * 1.2);
      var gx = 100 + i * 110, gy = 190;
      ctx.save();
      ctx.globalAlpha = ga * 0.95;
      rr(ctx, gx, gy - 26, 88, 52, 12);
      ctx.fillStyle = GAM[i][1] + '1E';
      ctx.fill();
      ctx.strokeStyle = GAM[i][1] + '66';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, GAM[i][0], gx + 44, gy + 7, { size: 19, weight: 700, color: GAM[i][1], align: 'center', alpha: ga });
    }
    txt(ctx, '减数分裂时，A/a 与 B/b 独立分配 → 4 种组合', 100, 244, {
      size: 12.5, color: '#6B87A0', alpha: seg(t, 7, 9)
    });

    var RATIO = [['双显 A_B_', 9, '#C2608A', '高茎圆粒'], ['单显 A_bb', 3, '#D98A3D', '高茎皱粒'],
      ['单显 aaB_', 3, '#4A7FE0', '矮茎圆粒'], ['双隐 aabb', 1, '#2F8F7A', '矮茎皱粒']];
    var bx = 80, by = 330, total = 16;
    for (var r = 0; r < 4; r++) {
      var ra = seg(t, 9 + r * 1.4, 10.2 + r * 1.4);
      var w = (RATIO[r][1] / total) * 760;
      ctx.save();
      ctx.globalAlpha = ra;
      rr(ctx, bx, by + r * 36, w, 26, 6);
      ctx.fillStyle = RATIO[r][2];
      ctx.fill();
      ctx.restore();
      txt(ctx, RATIO[r][0] + ' ' + RATIO[r][1] + '（' + RATIO[r][3] + '）', bx + w + 12, by + 18 + r * 36, {
        size: 12.5, weight: 700, color: RATIO[r][2], alpha: ra
      });
    }
    txt(ctx, '9 : 3 : 3 : 1', 480, 500, {
      size: 17, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 15, 17)
    });

    txt(ctx, '口诀：两对基因自由组合，F2 就是 9:3:3:1', 480, 528, {
      size: 13, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 7. 名词性从句 ---------- */
  window.DRAW.nounClause = function (ctx, t, p) {
    bg(ctx, '#FFF7FB', '#F4E6EF');
    txt(ctx, '名词性从句：从句在句中当名词用', 44, 58, { size: 22, weight: 700, color: '#8A3B60' });
    txt(ctx, '当主语、宾语、表语、同位语，四种身份', 44, 86, { size: 13, color: '#A0708C' });

    var ROWS = [
      { tag: '主语从句', color: '#4A7FE0', pre: '', clause: 'What he said', post: ' is true.', zh: '他说的（话）是真的', t0: 2 },
      { tag: '宾语从句', color: '#2F8F7A', pre: 'I know ', clause: 'that he is right', post: '.', zh: '我知道他是对的', t0: 7 },
      { tag: '表语从句', color: '#D98A3D', pre: 'The problem is ', clause: 'that we are late', post: '.', zh: '问题是我们迟到了', t0: 12 },
      { tag: '同位语从句', color: '#C2608A', pre: 'The news ', clause: 'that he won', post: ' is true.', zh: '他赢了的消息是真的', t0: 17 }
    ];

    for (var i = 0; i < 4; i++) {
      var r = ROWS[i];
      var a = ease(seg(t, r.t0, r.t0 + 1.2));
      if (a <= 0.02) continue;
      var y = 140 + i * 82;

      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, 70, y - 30, 110, 28, 8);
      ctx.fillStyle = r.color + '1E';
      ctx.fill();
      ctx.restore();
      txt(ctx, r.tag, 125, y - 11, { size: 11.5, weight: 700, color: r.color, align: 'center', alpha: a });

      var x = 200;
      if (r.pre) { txt(ctx, r.pre, x, y + 8, { size: 18, color: '#4A3B44', alpha: a }); x += ctxWidth(ctx, r.pre, 18); }
      ctx.save();
      ctx.font = '700 18px ' + FAM;
      var cw2 = ctx.measureText(r.clause).width + 16;
      ctx.restore();
      rr(ctx, x - 6, y - 16, cw2, 32, 8);
      ctx.fillStyle = r.color + '16';
      ctx.fill();
      txt(ctx, r.clause, x + 2, y + 8, { size: 18, weight: 700, color: r.color, alpha: a });
      x += cw2 + 2;
      txt(ctx, r.post, x, y + 8, { size: 18, color: '#4A3B44', alpha: a });
      txt(ctx, r.zh, 700, y + 8, { size: 12, color: '#A0708C', alpha: a });
    }

    txt(ctx, '判断法：去掉从句，看主句缺什么成分', 70, 480, { size: 13.5, weight: 600, color: '#8A3B60', alpha: seg(t, 21, 23) });
    txt(ctx, '口诀：站主语位是主语从句，站宾语位是宾语从句——看位置', 480, 512, {
      size: 13.5, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 23, 25)
    });
  };

  function ctxWidth(ctx, s, size) {
    ctx.save();
    ctx.font = '400 ' + size + 'px ' + FAM;
    var w = ctx.measureText(s).width;
    ctx.restore();
    return w;
  }

  /* ---------- 8. 古诗鉴赏·手法 ---------- */
  window.DRAW.poemAppreciate = function (ctx, t, p) {
    bg(ctx, '#FFFCF4', '#F1E7D5');
    txt(ctx, '古诗鉴赏：先认手法，再找依据', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '手法 ＋ 原句分析 ＋ 情感 = 有条理的答案', 44, 86, { size: 13, color: '#8A7458' });

    txt(ctx, '空山不见人，但闻人语响。', 90, 160, { size: 32, font: KAI, color: '#3A2E22' });
    txt(ctx, '——王维《鹿柴》', 430, 196, { size: 13, font: KAI, color: '#8A7458', alpha: seg(t, 3, 5) });

    var M = [['以声衬静', '#2F8F7A'], ['动静结合', '#4A7FE0'], ['借景抒情', '#D98A3D']];
    for (var i = 0; i < 3; i++) {
      var a = seg(t, 5 + i * 2, 6.2 + i * 2);
      var mx = 90 + i * 250, my = 246;
      ctx.save();
      ctx.globalAlpha = a * 0.95;
      rr(ctx, mx, my - 24, 210, 48, 12);
      ctx.fillStyle = M[i][1] + '1C';
      ctx.fill();
      ctx.strokeStyle = M[i][1] + '66';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, M[i][0], mx + 105, my + 6, { size: 16, weight: 700, color: M[i][1], align: 'center', alpha: a });
    }

    card(ctx, 90, 296, 800, 140);
    var L1 = seg(t, 10, 12), L2 = seg(t, 12.5, 14.5), L3 = seg(t, 15, 17);
    txt(ctx, '① 手法：以声衬静（动中见静）', 116, 328, { size: 13.5, weight: 700, color: '#2B2622', alpha: L1 });
    txt(ctx, '② 依据：“不见人”是静，“人语响”是动，声响反而衬出山中空寂', 116, 360, { size: 13, color: '#4A3B44', alpha: L2 });
    txt(ctx, '③ 情感：写出山林的幽静，流露诗人闲适恬淡的心境', 116, 392, { size: 13, color: '#4A3B44', alpha: L3 });
    txt(ctx, '（答题顺序：手法 → 结合原句 → 表达效果 → 情感）', 116, 420, {
      size: 11.5, color: '#A08A6E', alpha: L3
    });

    txt(ctx, '口诀：手法先定，原句为证，效果情感跟上', 480, 476, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 18, 20)
    });
    txt(ctx, '（别只贴标签：每个手法都要有原文依据）', 480, 504, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 21, 23)
    });
  };
})();