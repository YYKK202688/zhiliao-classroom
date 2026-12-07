/* 高中篇追加：诱导公式 / 平面向量 / 功与动能定理 / 原电池 / 细胞呼吸 / 宾语从句 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 诱导公式 ---------- */
  window.DRAW.inducedForm = function (ctx, t, p) {
    bg(ctx, '#FBF8FF', '#EEE9FA');
    txt(ctx, '诱导公式：π − α 与 α 关于 y 轴对称', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '对称点的 y 相同、x 相反 —— sin 相等、cos 互为相反数', 44, 86, { size: 13, color: '#7B72A3' });

    var deg = clamp(p.a == null ? 40 : p.a, 5, 85);
    var rad = (deg * Math.PI) / 180;
    var cx = 286, cy = 300, r = 128;
    circle(ctx, cx, cy, r, null, 'rgba(160,150,200,.5)', 1.6);
    line(ctx, cx - r - 24, cy, cx + r + 24, cy, 'rgba(150,140,190,.7)', 1.6);
    line(ctx, cx, cy + r + 24, cx, cy - r - 30, 'rgba(150,140,190,.7)', 1.6);
    txt(ctx, 'O', cx - 14, cy + 18, { size: 12, color: '#A79FC4' });

    var px = cx + Math.cos(rad) * r, py = cy - Math.sin(rad) * r;
    var qx = cx - Math.cos(rad) * r, qy = py;
    line(ctx, cx, cy, px, py, '#8A6FD1', 2.6);
    line(ctx, cx, cy, qx, qy, '#C2608A', 2.6, [6, 5]);
    line(ctx, px, py, qx, qy, 'rgba(120,100,160,.55)', 1.4, [4, 5]);

    circle(ctx, px, py, 6, '#8A6FD1', '#FFFFFF', 1.6);
    circle(ctx, qx, qy, 6, '#C2608A', '#FFFFFF', 1.6);
    txt(ctx, 'P（α）', px + 10, py - 10, { size: 13, weight: 700, color: '#8A6FD1' });
    txt(ctx, 'P′（π − α）', qx - 66, py - 10, { size: 13, weight: 700, color: '#C2608A' });

    txt(ctx, 'y 相同：sin 相等', (px + qx) / 2, py + 20, { size: 12, weight: 700, color: '#2F8F7A', align: 'center' });
    txt(ctx, 'x 相反：cos 互为相反数', cx, cy + 34, { size: 12, weight: 700, color: '#D98A3D', align: 'center' });

    var sv = Math.sin(rad), cv = Math.cos(rad);
    card(ctx, 596, 116, 340, 268);
    txt(ctx, 'α ＝ ' + deg + '°', 620, 150, { size: 15, weight: 700, color: '#453A78' });
    txt(ctx, 'sin(π−α) ＝ sinα', 620, 194, { size: 18, weight: 700, color: '#2F8F7A' });
    txt(ctx, '＝ ' + sv.toFixed(2), 620, 222, { size: 14, color: '#6B6157' });
    txt(ctx, 'cos(π−α) ＝ −cosα', 620, 262, { size: 18, weight: 700, color: '#C24A38' });
    txt(ctx, '＝ ' + (-cv).toFixed(2), 620, 290, { size: 14, color: '#6B6157' });
    txt(ctx, '拖动滑杆改变 α，公式恒成立', 620, 344, { size: 12, color: '#A08A6E' });

    txt(ctx, '口诀：奇变偶不变，符号看象限', 480, 448, {
      size: 15, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 2. 平面向量加减 ---------- */
  window.DRAW.vectors = function (ctx, t) {
    bg(ctx, '#F7FBFF', '#E6EEF9');
    txt(ctx, '平面向量：三角形与平行四边形法则', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '向量有方向，加法“首尾相接”', 44, 86, { size: 13, color: '#6B87A0' });

    var ox = 200, oy = 350;
    var a = [200, -130], b = [150, -60];
    var s1 = seg(t, 2, 3.4), s2 = seg(t, 6, 7.6), s3 = seg(t, 11, 13), s4 = seg(t, 17, 19);

    // 向量 a
    arrow(ctx, ox, oy, ox + a[0] * s1, oy + a[1] * s1, '#2E5A8F', 3.4, 12, null);
    if (s1 > 0.9) txt(ctx, 'a（向量）', ox + a[0] / 2 - 20, oy + a[1] / 2 - 12, { size: 14, weight: 700, color: '#2E5A8F' });

    // b 接在 a 的终点
    var tipx = ox + a[0], tipy = oy + a[1];
    arrow(ctx, tipx, tipy, tipx + b[0] * s2, tipy + b[1] * s2, '#D98A3D', 3.4, 12, null);
    if (s2 > 0.9) txt(ctx, 'b', tipx + b[0] / 2 + 10, tipy + b[1] / 2, { size: 15, weight: 700, color: '#D98A3D' });

    // 合向量 a + b
    arrow(ctx, ox, oy, ox + (a[0] + b[0]) * s3, oy + (a[1] + b[1]) * s3, '#2F8F7A', 3.4, 12, null);
    if (s3 > 0.9) txt(ctx, 'a ＋ b', ox + (a[0] + b[0]) / 2 + 14, oy + (a[1] + b[1]) / 2 + 4, {
      size: 14, weight: 700, color: '#2F8F7A'
    });

    // 平行四边形：b 从 O 出发
    if (s4 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s4 * 0.85;
      arrow(ctx, ox, oy, ox + b[0], oy + b[1], 'rgba(217,138,61,.55)', 2.6, 10, null);
      line(ctx, tipx, tipy, ox + b[0], oy + b[1], 'rgba(150,160,180,.6)', 1.6, [6, 5]);
      line(ctx, ox + a[0], oy + a[1], ox + a[0] + b[0], oy + a[1] + b[1], 'rgba(150,160,180,.6)', 1.6, [6, 5]);
      ctx.restore();
      txt(ctx, '共起点 → 平行四边形法则（对角线＝和）', ox + 30, oy + 40, {
        size: 12.5, weight: 600, color: '#6B87A0', alpha: s4
      });
    }

    circle(ctx, ox, oy, 5, '#2B2622');
    txt(ctx, 'O', ox - 14, oy + 6, { size: 13, weight: 700, color: '#2B2622' });

    card(ctx, 560, 116, 376, 210);
    txt(ctx, '三角形法则', 584, 150, { size: 15, weight: 700, color: '#2E5A8F' });
    txt(ctx, 'a 的终点接 b 的起点', 584, 180, { size: 13, color: '#6B87A0' });
    txt(ctx, '则 O → 终点 就是 a ＋ b', 584, 206, { size: 13, color: '#6B87A0' });
    line(ctx, 584, 228, 912, 228, 'rgba(190,200,215,.7)', 1.2);
    txt(ctx, '减法：a − b ＝ a ＋ (−b)', 584, 258, { size: 14.5, weight: 700, color: '#C24A38' });
    txt(ctx, '共起点的两向量，连终点、指向被减数', 584, 286, { size: 12.5, color: '#6B87A0' });

    txt(ctx, '口诀：加法首尾接，减法共起点指被减', 480, 452, {
      size: 15, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 21, 23)
    });
  };

  /* ---------- 3. 功与动能定理 ---------- */
  window.DRAW.workEk = function (ctx, t) {
    bg(ctx, '#FFFDF6', '#F1EBDC');
    txt(ctx, '动能定理：合外力做的功 ＝ 动能的变化', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, 'F ＝ 10 N，m ＝ 4 kg，光滑地面，s ＝ 0 → 5 m', 44, 86, { size: 13, color: '#8A7458' });

    var s = ease(seg(t, 2, 14)) * 5;
    var W = 10 * s;
    var v = Math.sqrt((2 * W) / 4);

    var gx = 110, gspan = 700;
    line(ctx, 60, 440, 940, 440, '#A9B8A0', 3);
    for (var h = 0; h < 12; h++) line(ctx, 70 + h * 74, 440, 62 + h * 74, 452, '#A9B8A0', 1.6);

    var bx = gx + s * (gspan / 5);
    rr(ctx, bx - 34, 440 - 70, 68, 70, 8);
    ctx.fillStyle = '#C9A46A';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,90,50,.45)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    txt(ctx, 'm', bx, 440 - 35, { size: 15, weight: 700, color: '#7A5B2E', align: 'center' });
    arrow(ctx, bx + 42, 405, bx + 96, 405, '#C24A38', 3.4, 12, null);
    txt(ctx, 'F＝10 N', bx + 68, 384, { size: 12.5, weight: 700, color: '#C24A38', align: 'center' });
    line(ctx, gx + 40, 470, bx, 470, '#6B8A76', 1.8);
    line(ctx, gx + 40, 464, gx + 40, 476, '#6B8A76', 1.8);
    line(ctx, bx, 464, bx, 476, '#6B8A76', 1.8);
    txt(ctx, 's ＝ ' + s.toFixed(1) + ' m', (gx + 40 + bx) / 2, 494, {
      size: 13, weight: 700, color: '#2F6B45', align: 'center'
    });

    // W / Ek 双柱
    var barW = 130 * (W / 50), barE = 130 * (W / 50);
    ctx.save();
    ctx.globalAlpha = 0.95;
    rr(ctx, 620, 300 - barW, 44, barW + 2, 7);
    ctx.fillStyle = '#C24A38';
    ctx.fill();
    rr(ctx, 730, 300 - barE, 44, barE + 2, 7);
    ctx.fillStyle = '#2F8F7A';
    ctx.fill();
    ctx.restore();
    line(ctx, 596, 302, 900, 302, '#8A8070', 1.8);
    txt(ctx, 'W（功）', 642, 322, { size: 12, weight: 700, color: '#C24A38', align: 'center' });
    txt(ctx, 'Ek（动能）', 752, 322, { size: 12, weight: 700, color: '#2F8F7A', align: 'center' });
    txt(ctx, W.toFixed(0) + ' J', 642, 290 - barW - 6, { size: 13, weight: 700, color: '#C24A38', align: 'center' });
    txt(ctx, W.toFixed(0) + ' J', 752, 290 - barE - 6, { size: 13, weight: 700, color: '#2F8F7A', align: 'center' });

    txt(ctx, 'W ＝ F·s ＝ ' + (10 * s).toFixed(1) + ' J', 620, 368, { size: 14.5, weight: 700, color: '#6B4A2A' });
    txt(ctx, 'v ＝ ' + v.toFixed(2) + ' m/s（从静止加速）', 620, 396, { size: 13, weight: 600, color: '#2E5A8F' });

    txt(ctx, '口诀：合外力的功 ＝ 动能的变化（ΔEk）', 480, 524, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 17, 19)
    });
  };

  /* ---------- 4. 原电池 ---------- */
  window.DRAW.galvanic = function (ctx, t) {
    bg(ctx, '#F9FDFF', '#E6F0F8');
    txt(ctx, '原电池：化学能 → 电能', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '锌片溶解、铜片上析出铜，电子走外电路', 44, 86, { size: 13, color: '#6B87A0' });

    // 烧杯与溶液
    rr(ctx, 290, 240, 360, 200, 14);
    ctx.fillStyle = 'rgba(215,235,245,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(110,150,180,.55)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(290, 282, 360, 158);
    ctx.clip();
    ctx.fillStyle = 'rgba(110,180,215,.4)';
    ctx.fillRect(290, 282, 360, 158);
    ctx.restore();
    txt(ctx, 'CuSO₄ 溶液', 470, 424, { size: 12.5, weight: 600, color: '#2E6B8F', align: 'center' });

    // 电极
    rr(ctx, 330, 262, 36, 150, 5);
    ctx.fillStyle = '#B8BEC9';
    ctx.fill();
    txt(ctx, 'Zn', 348, 340, { size: 16, weight: 700, color: '#4A5468', align: 'center' });
    rr(ctx, 574, 262, 36, 150, 5);
    ctx.fillStyle = '#E0A25C';
    ctx.fill();
    txt(ctx, 'Cu', 592, 340, { size: 16, weight: 700, color: '#6B4A1E', align: 'center' });

    // 导线与灯泡
    line(ctx, 348, 262, 348, 150, 'rgba(110,120,135,.95)', 3);
    line(ctx, 348, 150, 440, 150, 'rgba(110,120,135,.95)', 3);
    line(ctx, 500, 150, 592, 150, 'rgba(110,120,135,.95)', 3);
    line(ctx, 592, 150, 592, 262, 'rgba(110,120,135,.95)', 3);
    circle(ctx, 470, 150, 30, '#FFFFFF', '#9FB4CB', 2.4);
    line(ctx, 460, 164, 480, 136, '#8A8070', 2);
    line(ctx, 460, 136, 480, 164, '#8A8070', 2);
    var glow = seg(t, 3, 4.5);
    if (glow > 0.05) {
      ctx.save();
      ctx.globalAlpha = glow * 0.75;
      circle(ctx, 470, 150, 20, 'rgba(255,196,60,.7)');
      ctx.restore();
    }
    txt(ctx, '负极 Zn（氧化）', 316, 208, { size: 12, weight: 700, color: '#4A5468', align: 'right' });
    txt(ctx, '正极 Cu（还原）', 626, 208, { size: 12, weight: 700, color: '#8A5A1E', align: 'left' });

    // 电子流动
    if (t > 3) {
      var sp = (t - 3) * 150;
      var pth = [[348, 262], [348, 150], [440, 150], [500, 150], [592, 150], [592, 262]];
      var lg = [112, 92, 60, 92, 112];
      var tot = 468;
      for (var d = 0; d < 8; d++) {
        var pos = ((sp + d * 58) % tot);
        var acc = 0, px = 348, py = 262;
        for (var s2 = 0; s2 < pth.length - 1; s2++) {
          if (pos <= acc + lg[s2]) {
            var f = (pos - acc) / lg[s2];
            px = lerp(pth[s2][0], pth[s2 + 1][0], f);
            py = lerp(pth[s2][1], pth[s2 + 1][1], f);
            break;
          }
          acc += lg[s2];
        }
        ctx.save();
        ctx.globalAlpha = 0.9;
        circle(ctx, px, py, 3.2, '#2E5A8F');
        ctx.restore();
      }
      txt(ctx, 'e⁻', 470, 122, { size: 13, weight: 700, color: '#2E5A8F', align: 'center', alpha: seg(t, 3, 4) });
    }

    // 离子
    for (var z = 0; z < 4; z++) {
      var zo = seg(t, 4 + z * 1.1, 5 + z * 1.1);
      circle(ctx, 372 + zo * 26, 330 + z * 16 - zo * 10, 3.4, 'rgba(120,130,150,.8)');
    }
    for (var cz = 0; cz < 4; cz++) {
      var co = seg(t, 5 + cz * 1.2, 6.2 + cz * 1.2);
      circle(ctx, 606 - co * 22, 330 + cz * 15 - co * 8, 3.4, 'rgba(200,130,50,.85)');
    }

    txt(ctx, 'Zn − 2e⁻ ＝ Zn²⁺（负极）', 70, 340, { size: 14, weight: 700, color: '#4A5468', alpha: seg(t, 6, 8) });
    txt(ctx, 'Cu²⁺ ＋ 2e⁻ ＝ Cu（正极）', 70, 374, { size: 14, weight: 700, color: '#8A5A1E', alpha: seg(t, 8, 10) });
    txt(ctx, '电子只走导线，不走溶液', 70, 412, { size: 12.5, color: '#6B87A0', alpha: seg(t, 10, 12) });

    txt(ctx, '口诀：负失氧、正得还；电子外电路流', 480, 522, {
      size: 14.5, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 5. 细胞呼吸 ---------- */
  window.DRAW.resp = function (ctx, t, p) {
    bg(ctx, '#FFF9F4', '#F3E4D8');
    txt(ctx, '细胞呼吸：分解有机物，释放能量', 44, 58, { size: 22, weight: 700, color: '#8A4E22' });
    txt(ctx, '有氧彻底、放能多；无氧不彻底、放能少', 44, 86, { size: 13, color: '#8A7458' });

    var mode = clamp(Math.round(p.mode || 1), 1, 2);
    var aerobic = mode === 1;

    // 线粒体
    ctx.save();
    rr(ctx, 90, 128, 330, 220, 110);
    ctx.fillStyle = 'rgba(240,200,180,.35)';
    ctx.fill();
    ctx.strokeStyle = '#D98A6A';
    ctx.lineWidth = 3;
    rr(ctx, 90, 128, 330, 220, 110);
    ctx.stroke();
    rr(ctx, 104, 142, 302, 192, 96);
    ctx.strokeStyle = 'rgba(217,138,106,.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '线粒体（有氧呼吸主要场所）', 255, 376, { size: 12.5, weight: 700, color: '#B0562E', align: 'center' });

    // 葡萄糖
    poly(ctx, [[190, 230], [208, 220], [226, 230], [226, 252], [208, 262], [190, 252]], 'rgba(230,190,90,.85)', '#B98A2A', 1.6);
    txt(ctx, 'C₆H₁₂O₆', 208, 288, { size: 12, weight: 700, color: '#8A6A1E', align: 'center' });
    arrow(ctx, 250, 240, 300, 240, '#C26740', 2.6, 10, null);

    var fa = seg(t, 4, 6);
    if (aerobic) {
      circle(ctx, 342, 226, 12, 'rgba(150,150,150,' + 0.8 * fa + ')');
      txt(ctx, 'CO₂', 342, 230, { size: 9, weight: 700, color: '#FFFFFF', align: 'center', alpha: fa });
      circle(ctx, 342, 258, 11, 'rgba(110,180,215,' + 0.8 * fa + ')');
      txt(ctx, 'H₂O', 342, 262, { size: 8.5, weight: 700, color: '#FFFFFF', align: 'center', alpha: fa });
    } else {
      rr(ctx, 316, 222, 64, 42, 9);
      ctx.fillStyle = 'rgba(195,165,185,' + 0.75 * fa + ')';
      ctx.fill();
      txt(ctx, '乳酸', 348, 248, { size: 12, weight: 700, color: '#8A5A70', align: 'center', alpha: fa });
    }

    var atp = aerobic ? 30 : 2;
    var ba = seg(t, 7, 9);
    txt(ctx, '能量（ATP）', 470, 148, { size: 13, weight: 700, color: '#8A4E22' });
    var bar = 300 * (aerobic ? 1 : atp / 30);
    ctx.save();
    ctx.globalAlpha = ba;
    rr(ctx, 470, 160, bar, 30, 9);
    ctx.fillStyle = aerobic ? '#F0B429' : '#C9C2B5';
    ctx.fill();
    ctx.restore();
    txt(ctx, '约 ' + atp + ' 个 ATP', 470 + bar / 2, 181, {
      size: 13, weight: 700, color: aerobic ? '#6B4A1E' : '#7A7265', align: 'center', alpha: ba
    });

    card(ctx, 470, 216, 466, 118);
    txt(ctx, aerobic ? '有氧呼吸' : '无氧呼吸', 494, 248, {
      size: 17, weight: 700, color: aerobic ? '#2F8F7A' : '#C24A38'
    });
    txt(ctx, aerobic ? 'C₆H₁₂O₆ ＋ 6O₂ → 6CO₂ ＋ 6H₂O ＋ 能量' : 'C₆H₁₂O₆ → 2 乳酸（人体）＋ 少量能量', 494, 280, {
      size: 14.5, weight: 600, color: '#4A3B44'
    });
    txt(ctx, aerobic ? '彻底氧化分解，大部分能量储存在 ATP 中' : '不彻底，大部分能量还留在乳酸/酒精里', 494, 310, {
      size: 12.5, color: '#8A7458'
    });

    txt(ctx, '口诀：有氧放能多而彻底，无氧少而不彻底', 480, 452, {
      size: 14.5, weight: 700, color: '#8A4E22', align: 'center', alpha: seg(t, 18, 20)
    });
    txt(ctx, '（人体剧烈运动时的酸痛，就来自乳酸）', 480, 480, {
      size: 12, color: '#A08A6E', align: 'center', alpha: seg(t, 21, 23)
    });
  };

  /* ---------- 6. 宾语从句 ---------- */
  window.DRAW.objectClause = function (ctx, t) {
    bg(ctx, '#FFF7FB', '#F4E6EF');
    txt(ctx, '宾语从句：一个句子当“宾语”用', 44, 58, { size: 22, weight: 700, color: '#8A3B60' });
    txt(ctx, '三看：连接词、陈述语序、时态呼应', 44, 86, { size: 13, color: '#A0708C' });

    var s1 = seg(t, 2, 3.6), s2 = seg(t, 6, 7.6), s3 = seg(t, 10, 11.6), s4 = seg(t, 15, 16.6);

    // 主句
    txt(ctx, 'I believe', 80, 160, { size: 26, weight: 700, color: '#4A3B44', alpha: s1 });
    // that 徽章
    ctx.save();
    ctx.globalAlpha = s2 * (t < 13 ? 1 : Math.max(0.25, 1 - (t - 13) * 0.4));
    rr(ctx, 210, 134, 74, 36, 9);
    ctx.fillStyle = '#C2608A1E';
    ctx.fill();
    ctx.restore();
    txt(ctx, 'that', 247, 158, { size: 17, weight: 700, color: '#C2608A', align: 'center', alpha: s2 });
    txt(ctx, '（可省略）', 290, 158, { size: 11.5, color: '#A0708C', alpha: s2 });

    // 从句盒子滑入
    var cx = lerp(700, 310, ease(s3));
    ctx.save();
    ctx.globalAlpha = Math.max(s3, 0.02);
    rr(ctx, cx, 130, 330, 48, 12);
    ctx.fillStyle = 'rgba(47,143,122,.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(47,143,122,.55)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'she is right.', cx + 165, 160, {
      size: 21, weight: 700, color: '#2F8F7A', align: 'center', alpha: Math.max(s3, 0.02)
    });
    txt(ctx, '宾语从句', cx + 165, 200, {
      size: 11.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: Math.max(s3, 0.02)
    });

    txt(ctx, '整句：I believe (that) she is right.', 80, 250, {
      size: 17, weight: 700, color: '#8A3B60', alpha: s3
    });

    line(ctx, 80, 282, 880, 282, 'rgba(200,160,190,.5)', 1.2);

    txt(ctx, '① 语序用陈述语序', 80, 318, {
      size: 14.5, weight: 700, color: '#4A3B44', alpha: s3
    });
    txt(ctx, '✗ Do you know where is he?　✓ Do you know where he is?', 100, 346, {
      size: 13, color: '#6B6157', alpha: seg(t, 12, 14)
    });

    txt(ctx, '② 时态呼应：主句过去，从句跟着过去', 80, 388, {
      size: 14.5, weight: 700, color: '#4A3B44', alpha: s4
    });
    txt(ctx, 'He said (that) he was right.', 100, 416, {
      size: 13, color: '#6B6157', alpha: s4
    });

    txt(ctx, '③ 连接词：陈述句用 that；一般疑问句用 if / whether；特殊疑问句用疑问词', 80, 452, {
      size: 13.5, weight: 700, color: '#4A3B44', alpha: seg(t, 19, 21)
    });

    txt(ctx, '口诀：宾语从句三看——连接词、陈述语序、时态呼应', 480, 510, {
      size: 14.5, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 21, 23)
    });
  };
})();