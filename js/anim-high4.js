/* 高中技巧：抛物线平移 / 受力分析三步 / 氧化还原口诀 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 二次函数平移口诀 ---------- */
  window.DRAW.parabolaShift = function (ctx, t, p) {
    bg(ctx, '#FFF9F6', '#F0E9FB');

    txt(ctx, '二次函数平移口诀：左加右减，上加下减', 44, 62, { size: 22, weight: 700, color: '#5A4A80' });
    txt(ctx, '先记基准抛物线 y = x²，再一步步平移', 44, 90, { size: 13, color: '#8C7FA8' });

    var ox = 470, oy = 300, xs = 42, ys = 13;
    var h = clamp(p.h == null ? 0 : p.h, -4, 4);
    var k = clamp(p.k == null ? 0 : p.k, -2, 3);

    // 坐标轴
    line(ctx, 110, oy, 910, oy, 'rgba(90,74,128,.5)', 2);
    line(ctx, ox, 96, ox, 468, 'rgba(90,74,128,.5)', 2);
    txt(ctx, 'x', 918, oy + 18, { size: 13, color: '#8C7FA8' });
    txt(ctx, 'y', ox + 14, 106, { size: 13, color: '#8C7FA8' });
    txt(ctx, 'O', ox - 16, oy + 16, { size: 12, color: '#8C7FA8' });

    for (var i = -3; i <= 3; i++) {
      if (i === 0) continue;
      var tx = ox + i * xs;
      line(ctx, tx, oy - 4, tx, oy + 4, 'rgba(90,74,128,.4)', 1.5);
      txt(ctx, String(i), tx, oy + 18, { size: 10.5, color: '#8C7FA8', align: 'center' });
      var ty = oy - i * ys;
      if (ty > 100 && ty < 460) {
        line(ctx, ox - 4, ty, ox + 4, ty, 'rgba(90,74,128,.4)', 1.5);
        txt(ctx, String(i), ox - 14, ty + 4, { size: 10.5, color: '#8C7FA8' });
      }
    }

    // 基准抛物线
    ctx.save();
    ctx.strokeStyle = 'rgba(140,120,170,.5)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 7]);
    ctx.beginPath();
    for (var px = -3.6; px <= 3.6; px += 0.08) {
      var sx = ox + px * xs, sy = oy - px * px * ys;
      if (px === -3.6) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'y = x²', 168, 168, { size: 13, color: '#8C7FA8' });

    // 平移后的抛物线
    ctx.save();
    ctx.strokeStyle = '#E8734A';
    ctx.lineWidth = 3.5;
    ctx.shadowColor = 'rgba(232,115,74,.4)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    var first = true;
    for (var qx = -4.6; qx <= 4.6; qx += 0.06) {
      var val = (qx - h) * (qx - h) + k;
      var qx2 = ox + qx * xs, qy2 = oy - val * ys;
      if (qy2 < 70 || qy2 > 500) { first = true; continue; }
      if (first) { ctx.moveTo(qx2, qy2); first = false; } else ctx.lineTo(qx2, qy2);
    }
    ctx.stroke();
    ctx.restore();

    // 顶点
    var vx = ox + h * xs, vy = oy - k * ys;
    ctx.save();
    ctx.shadowColor = 'rgba(232,115,74,.6)';
    ctx.shadowBlur = 16;
    circle(ctx, vx, vy, 7, '#E8734A', '#FFF8F2', 2.5);
    ctx.restore();
    txt(ctx, '(' + h + ', ' + k + ')', vx, vy - 14, { size: 14, weight: 700, color: '#C26740', align: 'center' });

    // 顶点移动箭头
    if (h !== 0 || k !== 0) {
      arrow(ctx, ox, oy, lerp(ox, vx, 0.85), lerp(oy, vy, 0.85), 'rgba(232,115,74,.5)', 2, 9, 'rgba(232,115,74,.4)');
    }

    // 公式卡
    card(ctx, 640, 396, 292, 116, 'rgba(255,255,255,.94)');
    txt(ctx, 'y = ' + (h !== 0 ? '(x ' + (h > 0 ? '− ' : '+ ') + Math.abs(h) + ')²' : 'x²') + (k !== 0 ? (k > 0 ? ' + ' + k : ' − ' + Math.abs(k)) : ''), 664, 428, {
      size: 20, weight: 700, color: '#5A4A80'
    });
    txt(ctx, '顶点 (' + h + ', ' + k + ')', 664, 456, { size: 13, color: '#C26740', weight: 600 });
    txt(ctx, '左加右减 ｜ 上加下减', 664, 486, { size: 13, color: '#8C7FA8' });
  };

  /* ---------- 受力分析三步法 ---------- */
  window.DRAW.forceSteps = function (ctx, t, p) {
    bg(ctx, '#F7FAFF', '#E5EEFC');

    txt(ctx, '受力分析三步：一重、二弹、三摩擦', 44, 62, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '每个力都找得到施力物体，不多画、不漏画', 44, 90, { size: 13, color: '#6B87A0' });

    var deg = clamp(p.angle == null ? 30 : p.angle, 20, 40);
    var th = (deg * Math.PI) / 180;
    var L = 560, bx = 170, by = 432;
    var tipx = bx + L * Math.cos(th), tipy = by - L * Math.sin(th);

    // 斜面
    poly(ctx, [[bx, by], [tipx, tipy], [tipx, by]], 'rgba(120,160,210,.16)', '#A9BDD8', 2.5);
    line(ctx, 80, by, 880, by, '#A9BDD8', 3);
    ctx.save();
    ctx.strokeStyle = 'rgba(140,170,200,.4)';
    ctx.lineWidth = 1.5;
    for (var hx = 96; hx < 860; hx += 18) {
      ctx.beginPath(); ctx.moveTo(hx, by); ctx.lineTo(hx - 9, by + 12); ctx.stroke();
    }
    ctx.restore();
    txt(ctx, 'θ = ' + deg + '°', bx + 60, by - 14, { size: 12, color: '#6B87A0' });

    // 物块
    var s = 0.58;
    var cx0 = bx + s * L * Math.cos(th), cy0 = by - s * L * Math.sin(th);
    var nx = Math.sin(th), nyv = Math.cos(th);
    var cxx = cx0 + nx * 28, cyy = cy0 - nyv * 28;
    ctx.save();
    ctx.translate(cxx, cyy);
    ctx.rotate(-th);
    rr(ctx, -42, -26, 84, 52, 8);
    ctx.fillStyle = '#FFD9C0';
    ctx.fill();
    ctx.strokeStyle = '#D96C42';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    var gA = ease(seg(t, 4, 6));
    var nA = ease(seg(t, 9, 11));
    var fA = ease(seg(t, 14, 16));
    var cA = ease(seg(t, 19, 21));

    if (gA > 0.01) {
      ctx.save();
      ctx.globalAlpha = gA;
      arrow(ctx, cxx, cyy, cxx, cyy + 118, '#E8734A', 4, 13, 'rgba(232,115,74,.5)');
      txt(ctx, 'mg', cxx + 12, cyy + 108, { size: 14, weight: 700, color: '#C26740' });
      txt(ctx, '① 重力', cxx + 12, cyy + 130, { size: 11.5, color: '#8A7A6A' });
      ctx.restore();
    }
    if (nA > 0.01) {
      ctx.save();
      ctx.globalAlpha = nA;
      arrow(ctx, cxx, cyy, cxx + nx * 112, cyy - nyv * 112, '#4A7FE0', 4, 13, 'rgba(74,127,224,.5)');
      txt(ctx, 'N', cxx + nx * 122 + 4, cyy - nyv * 122, { size: 14, weight: 700, color: '#3A63B8' });
      txt(ctx, '② 支持力', cxx + nx * 122 - 30, cyy - nyv * 122 - 18, { size: 11.5, color: '#8A7A6A' });
      ctx.restore();
    }
    if (fA > 0.01) {
      ctx.save();
      ctx.globalAlpha = fA;
      arrow(ctx, cxx, cyy, cxx + Math.cos(th) * 88, cyy - Math.sin(th) * 88, '#2F8F7A', 4, 13, 'rgba(47,143,122,.5)');
      txt(ctx, 'f', cxx + Math.cos(th) * 100, cyy - Math.sin(th) * 100 - 6, { size: 14, weight: 700, color: '#25735F' });
      txt(ctx, '③ 摩擦力', cxx + Math.cos(th) * 100 - 20, cyy - Math.sin(th) * 100 - 24, { size: 11.5, color: '#8A7A6A' });
      ctx.restore();
    }
    if (cA > 0.01) {
      ctx.save();
      ctx.globalAlpha = cA * 0.8;
      ctx.setLineDash([5, 5]);
      arrow(ctx, cxx, cyy, cxx - Math.cos(th) * 74, cyy + Math.sin(th) * 74, 'rgba(150,120,90,.85)', 3, 10);
      arrow(ctx, cxx, cyy, cxx + nx * 52, cyy - nyv * 52, 'rgba(150,120,90,.85)', 3, 10);
      ctx.setLineDash([]);
      txt(ctx, 'mg·sinθ', cxx - Math.cos(th) * 88 - 16, cyy + Math.sin(th) * 88 + 14, { size: 11.5, color: '#8A6A52' });
      txt(ctx, 'mg·cosθ', cxx + nx * 66 + 2, cyy - nyv * 66 + 4, { size: 11.5, color: '#8A6A52' });
      ctx.restore();
    }

    // 步骤卡
    card(ctx, 620, 116, 306, 148);
    txt(ctx, '三步口诀', 644, 148, { size: 13, weight: 700, color: '#C26740' });
    txt(ctx, '① 一重：mg 竖直向下', 644, 180, { size: 13.5, weight: gA > 0.9 && t < 9 ? 700 : 400, color: '#4A4038' });
    txt(ctx, '② 二弹：N 垂直斜面', 644, 210, { size: 13.5, weight: nA > 0.9 && t < 14 ? 700 : 400, color: '#4A4038' });
    txt(ctx, '③ 三摩擦：f 沿斜面', 644, 240, { size: 13.5, weight: fA > 0.9 && t < 19 ? 700 : 400, color: '#4A4038' });
    txt(ctx, '④ 再查：有没有别的力？', 644, 270, { size: 13.5, weight: cA > 0.9 ? 700 : 400, color: '#4A4038' });

    var eq = ease(seg(t, 23, 24.5));
    if (eq > 0.01) {
      ctx.save();
      ctx.globalAlpha = eq;
      txt(ctx, '静止时合力为零：沿斜面 mg·sinθ ＝ f，垂直斜面 N ＝ mg·cosθ', 480, 520, {
        size: 13, color: '#244A72', align: 'center'
      });
      ctx.restore();
    }
  };

  /* ---------- 氧化还原口诀 ---------- */
  window.DRAW.redox = function (ctx, t) {
    bg(ctx, '#F8F6FF', '#EAE4FA');

    txt(ctx, '氧化还原口诀：升失氧，降得还', 44, 62, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '盯住化合价：升高→失电子→被氧化；降低→得电子→被还原', 44, 90, { size: 13, color: '#7B72A3' });

    txt(ctx, 'Zn + Cu²⁺ → Zn²⁺ + Cu', 480, 138, { size: 24, weight: 700, color: '#3A3560', align: 'center' });

    // Zn
    var zA = ease(seg(t, 1, 2.5));
    if (zA > 0.01) {
      ctx.save();
      ctx.globalAlpha = zA;
      ctx.shadowColor = 'rgba(90,100,150,.25)';
      ctx.shadowBlur = 16;
      circle(ctx, 250, 262, 56, '#D9DEE8', '#8A90AC', 3);
      ctx.restore();
      txt(ctx, 'Zn', 250, 272, { size: 30, weight: 700, color: '#5A627E', align: 'center' });
    }
    // Cu
    var cA = ease(seg(t, 2, 3.5));
    if (cA > 0.01) {
      ctx.save();
      ctx.globalAlpha = cA;
      ctx.shadowColor = 'rgba(200,130,60,.25)';
      ctx.shadowBlur = 16;
      circle(ctx, 710, 262, 56, '#F6D9A6', '#C98650', 3);
      ctx.restore();
      txt(ctx, 'Cu²⁺', 710, 272, { size: 26, weight: 700, color: '#8A5A2E', align: 'center' });
    }

    // 电子转移
    for (var e = 0; e < 2; e++) {
      var pr = ((t * 0.45 + e / 2) % 1 + 1) % 1;
      if (t < 6) continue;
      var ex = lerp(312, 648, pr);
      var ey = 250 - Math.sin(pr * Math.PI) * 70;
      ctx.save();
      ctx.globalAlpha = 0.35 + 0.55 * Math.sin(pr * Math.PI);
      circle(ctx, ex, ey, 7, '#7A5FB5');
      txt(ctx, 'e⁻', ex, ey + 4, { size: 9, weight: 700, color: '#FFFDF9', align: 'center' });
      ctx.restore();
    }
    if (t > 6) {
      txt(ctx, '2e⁻', 480, 176, { size: 14, weight: 700, color: '#7A5FB5', align: 'center' });
    }

    // 化合价变化
    var za = ease(seg(t, 9, 11));
    if (za > 0.01) {
      ctx.save();
      ctx.globalAlpha = za;
      rr(ctx, 196, 330, 108, 34, 12);
      ctx.fillStyle = '#E8734A1a';
      ctx.fill();
      txt(ctx, '0 → +2 ↑', 250, 353, { size: 15, weight: 700, color: '#C26740', align: 'center' });
      ctx.restore();
    }
    var ca2 = ease(seg(t, 15, 17));
    if (ca2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca2;
      rr(ctx, 656, 330, 108, 34, 12);
      ctx.fillStyle = '#3FA37C1a';
      ctx.fill();
      txt(ctx, '+2 → 0 ↓', 710, 353, { size: 15, weight: 700, color: '#25735F', align: 'center' });
      ctx.restore();
    }

    // 氧化 / 还原
    var oa = ease(seg(t, 12, 14));
    if (oa > 0.01) {
      ctx.save();
      ctx.globalAlpha = oa;
      txt(ctx, '失 2e⁻ · 被氧化', 250, 386, { size: 13, weight: 600, color: '#C26740', align: 'center' });
      ctx.restore();
    }
    var ra = ease(seg(t, 17, 19));
    if (ra > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra;
      txt(ctx, '得 2e⁻ · 被还原', 710, 386, { size: 13, weight: 600, color: '#25735F', align: 'center' });
      ctx.restore();
    }
    var ra2 = ease(seg(t, 21, 23));
    if (ra2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra2;
      txt(ctx, 'Zn：还原剂', 250, 410, { size: 12, color: '#7B72A3', align: 'center' });
      txt(ctx, 'Cu²⁺：氧化剂', 710, 410, { size: 12, color: '#7B72A3', align: 'center' });
      ctx.restore();
    }

    // 口诀卡
    var ka = ease(seg(t, 20, 22));
    if (ka > 0.01) {
      ctx.save();
      ctx.globalAlpha = ka;
      card(ctx, 90, 438, 800, 84);
      txt(ctx, '口诀：升失氧，降得还', 118, 472, { size: 19, weight: 700, color: '#7A5FB5' });
      txt(ctx, '化合价升高 → 失电子 → 被氧化 → 是还原剂（“剂”与“性”正好相反）', 118, 502, { size: 12.5, color: '#7B72A3' });
      ctx.restore();
    }
  };
})();