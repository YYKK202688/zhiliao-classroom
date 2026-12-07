/* 初中篇追加：二元一次方程组 / 全等三角形 / 光的折射 / 密度 / 燃烧与灭火 / 食物链 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 二元一次方程组 · 代入消元 ---------- */
  window.DRAW.sysEq = function (ctx, t) {
    bg(ctx, '#FFFBF6', '#EDF3FB');
    txt(ctx, '二元一次方程组：代入消元', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '两个未知数，先消掉一个，变成一元一次方程', 44, 86, { size: 13, color: '#6B87A0' });

    var s1 = seg(t, 4, 5.5), s2 = seg(t, 9, 11), s3 = seg(t, 13, 15), s4 = seg(t, 17, 19);

    txt(ctx, '① y ＝ x ＋ 1', 70, 160, { size: 24, weight: 700, color: '#2E5A8F' });
    txt(ctx, '② x ＋ y ＝ 5', 70, 216, { size: 24, weight: 700, color: '#8A3B60' });

    // 飞行的 y = x+1
    if (s1 > 0.01 && s1 < 0.99) {
      var fx = lerp(200, 240, s1), fy = lerp(160, 216, s1);
      txt(ctx, '把①代入②', fx + 60, fy - 4, { size: 12.5, weight: 700, color: '#2F8F7A', alpha: Math.min(s1, 1 - s1) * 2 });
    }
    txt(ctx, '② x ＋ (x ＋ 1) ＝ 5', 70, 278, { size: 22, weight: 700, color: '#4A3B44', alpha: s2 });
    txt(ctx, '2x ＋ 1 ＝ 5 → 2x ＝ 4 → x ＝ 2', 70, 336, {
      size: 20, weight: 700, color: '#2E5A8F', alpha: s3
    });
    txt(ctx, '把 x ＝ 2 代入①：y ＝ 2 ＋ 1 ＝ 3', 70, 392, { size: 18, weight: 700, color: '#2F8F7A', alpha: s4 });

    card(ctx, 560, 120, 376, 240);
    txt(ctx, '方程组的解', 584, 152, { size: 12, color: '#8AA0B8' });
    txt(ctx, 'x ＝ 2', 584, 208, { size: 32, weight: 700, color: '#2E5A8F', alpha: s3 });
    txt(ctx, 'y ＝ 3', 584, 258, { size: 32, weight: 700, color: '#2F8F7A', alpha: s4 });
    txt(ctx, '验算：2 ＋ 3 ＝ 5 ✓', 584, 318, { size: 15, weight: 600, color: '#2F8F7A', alpha: s4 });

    txt(ctx, '括号要补上：x ＋ (x＋1)＝5，别丢括号', 70, 456, { size: 12.5, color: '#8A7458', alpha: s2 });

    txt(ctx, '口诀：代入消元，先解一个，再回代另一个', 480, 510, {
      size: 14.5, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 2. 全等三角形判定 ---------- */
  function triPath(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    ctx.lineTo(pts[1][0], pts[1][1]);
    ctx.lineTo(pts[2][0], pts[2][1]);
    ctx.closePath();
    ctx.stroke();
  }

  window.DRAW.congruent = function (ctx, t) {
    bg(ctx, '#F9FBFF', '#E8F0FA');
    txt(ctx, '全等三角形：三种判定，对应相等', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '形状、大小完全相同的两个三角形', 44, 86, { size: 13, color: '#6B87A0' });

    var modes = [
      { tag: 'SSS', desc: '三边对应相等', color: '#2F8F7A', t0: 4 },
      { tag: 'SAS', desc: '两边及夹角', color: '#D98A3D', t0: 12 },
      { tag: 'ASA', desc: '两角及夹边', color: '#8A6FD1', t0: 20 }
    ];
    var mode = t < 12 ? 0 : t < 20 ? 1 : 2;
    var m = modes[mode];
    var ov = ease(seg(t, m.t0 + 0.3, m.t0 + 2.2));
    var dx = lerp(250, -260, ov), dy = lerp(-90, 0, ov);

    var B = [150, 360], A = [150, 200], C = [390, 360];
    var B2 = [410 + dx, 360 + dy], A2 = [410 + dx, 200 + dy], C2 = [650 + dx, 360 + dy];

    ctx.save();
    ctx.strokeStyle = '#2E5A8F';
    ctx.lineWidth = 3;
    triPath(ctx, [A, B, C]);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = '#C24A38';
    ctx.lineWidth = 2.6;
    ctx.setLineDash(ov > 0.98 ? [] : [7, 5]);
    triPath(ctx, [A2, B2, C2]);
    ctx.restore();

    function tick(p1, p2, n, color) {
      var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      var ang = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]) + Math.PI / 2;
      for (var k = 0; k < n; k++) {
        var o = (k - (n - 1) / 2) * 5;
        line(ctx, mx + Math.cos(ang) * o - Math.cos(-ang) * 5, my + Math.sin(ang) * o - Math.sin(-ang) * 5,
          mx + Math.cos(ang) * o + Math.cos(-ang) * 5, my + Math.sin(ang) * o + Math.sin(-ang) * 5, color, 2);
      }
    }
    function arcA(p, q1, q2, r, color) {
      var a1 = Math.atan2(q1[1] - p[1], q1[0] - p[0]);
      var a2 = Math.atan2(q2[1] - p[1], q2[0] - p[0]);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(p[0], p[1], r, Math.min(a1, a2) + 0.06, Math.max(a1, a2) - 0.06);
      ctx.stroke();
      ctx.restore();
    }

    if (mode === 0) { tick(A, B, 1, '#2F8F7A'); tick(B, C, 2, '#2F8F7A'); tick(A, C, 3, '#2F8F7A'); }
    if (mode === 1) { tick(A, B, 1, '#D98A3D'); tick(B, C, 2, '#D98A3D'); arcA(B, A, C, 30, '#D98A3D'); }
    if (mode === 2) { arcA(A, B, C, 28, '#8A6FD1'); arcA(B, A, C, 30, '#8A6FD1'); tick(A, B, 1, '#8A6FD1'); }

    txt(ctx, '△ABC', 200, 390, { size: 13, weight: 700, color: '#2E5A8F' });
    txt(ctx, ov > 0.9 ? '重合：△A′B′C′ ≌ △ABC ✓' : '△A′B′C′', 480, 412, {
      size: 13, weight: 700, color: '#C24A38', align: 'center'
    });

    for (var i = 0; i < 3; i++) {
      var on = i === mode;
      var y = 128 + i * 66;
      ctx.save();
      rr(ctx, 716, y - 24, 220, 50, 12);
      ctx.fillStyle = on ? modes[i].color + '1C' : 'rgba(255,255,255,.85)';
      ctx.fill();
      ctx.strokeStyle = on ? modes[i].color : 'rgba(190,200,215,.7)';
      ctx.lineWidth = on ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, modes[i].tag, 736, y + 6, { size: 17, weight: 700, color: modes[i].color });
      txt(ctx, modes[i].desc, 786, y + 6, { size: 13.5, weight: 600, color: on ? '#2B2622' : '#8A7458' });
    }

    txt(ctx, '找三组相等条件，注意“对应”二字', 716, 340, { size: 12, color: '#8A7458' });
    txt(ctx, '口诀：三边 SSS，边角边 SAS，角边角 ASA', 480, 500, {
      size: 14.5, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 3. 光的折射 ---------- */
  window.DRAW.refract = function (ctx, t, p) {
    bg(ctx, '#FFFDF4', '#F5EEDB');
    txt(ctx, '光的折射：光斜着进水会“拐弯”', 44, 58, { size: 22, weight: 700, color: '#6B5A2A' });
    txt(ctx, '从空气斜射入水，折射角小于入射角', 44, 86, { size: 13, color: '#8A7458' });

    var th1 = clamp(p.th1 == null ? 25 : p.th1, 10, 78);
    var sin2 = Math.sin((th1 * Math.PI) / 180) / 1.33;
    var th2 = (Math.asin(clamp(sin2, 0, 0.99)) * 180) / Math.PI;

    line(ctx, 100, 300, 860, 300, 'rgba(110,140,170,.8)', 2.6);
    ctx.save();
    ctx.globalAlpha = 0.3;
    rr(ctx, 100, 300, 760, 160, 0);
    ctx.fillStyle = 'rgba(110,170,210,.5)';
    ctx.fill();
    ctx.restore();
    txt(ctx, '空气', 132, 168, { size: 14, weight: 700, color: '#8A7458' });
    txt(ctx, '水', 132, 348, { size: 14, weight: 700, color: '#2E6B8F' });

    line(ctx, 480, 140, 480, 460, 'rgba(150,120,90,.75)', 1.6, [8, 6]);
    txt(ctx, '法线', 480, 132, { size: 11.5, color: '#9A8A70', align: 'center' });

    var r1 = ((90 - th1) * Math.PI) / 180;
    var ix = 480 - Math.cos(r1) * 250, iy = 300 - Math.sin(r1) * 250;
    arrow(ctx, ix, iy, 480, 300, '#C24A38', 3, 11, null);
    var r2 = ((90 - th2) * Math.PI) / 180;
    arrow(ctx, 480, 300, 480 + Math.cos(r2) * 175, 300 + Math.sin(r2) * 175, '#2F8F7A', 3, 11, null);
    arrow(ctx, 480, 300, 480 - Math.cos(r1) * 170, 300 - Math.sin(r1) * 170, 'rgba(194,74,56,.4)', 2, 9, null);
    txt(ctx, '反射光', 480 - Math.cos(r1) * 190, 300 - Math.sin(r1) * 190 - 8, {
      size: 11, color: 'rgba(194,74,56,.7)', align: 'center'
    });

    ctx.save();
    ctx.strokeStyle = '#C24A38';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(480, 300, 56, -Math.PI / 2 - ((th1 * Math.PI) / 180), -Math.PI / 2, false);
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'θ₁', 480 - Math.cos(((th1 * Math.PI) / 360)) * 80 - 4, 300 - Math.sin((th1 * Math.PI) / 180) * 78 - 4, {
      size: 13, weight: 700, color: '#C24A38', align: 'center'
    });

    ctx.save();
    ctx.strokeStyle = '#2F8F7A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(480, 300, 56, Math.PI / 2 - ((th2 * Math.PI) / 180), Math.PI / 2, false);
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'θ₂', 480 + Math.cos((th2 * Math.PI) / 360) * 80 + 4, 300 + Math.sin((th2 * Math.PI) / 180) * 78 + 4, {
      size: 13, weight: 700, color: '#2F8F7A', align: 'center'
    });

    card(ctx, 560, 116, 376, 266);
    txt(ctx, '入射角 θ₁ ＝ ' + th1 + '°', 584, 154, { size: 16, weight: 700, color: '#C24A38' });
    txt(ctx, '折射角 θ₂ ＝ ' + th2.toFixed(1) + '°', 584, 190, { size: 16, weight: 700, color: '#2F8F7A' });
    txt(ctx, '光从空气斜射入水：θ₂ ＜ θ₁', 584, 232, { size: 13.5, weight: 600, color: '#2E5A8F' });
    txt(ctx, '（从水射入空气则相反，θ₂ ＞ θ₁）', 584, 260, { size: 12.5, color: '#8A7458' });
    txt(ctx, '垂直入射（θ₁＝0°）不偏折', 584, 296, { size: 12.5, color: '#8A7458' });
    txt(ctx, '筷子插进水里“变弯”，就是折射', 584, 336, { size: 12.5, color: '#A0704A' });

    txt(ctx, '口诀：斜射才折，空气进水靠近法线', 480, 500, {
      size: 14.5, weight: 700, color: '#6B5A2A', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 4. 密度 ---------- */
  window.DRAW.density = function (ctx, t) {
    bg(ctx, '#F8FBFF', '#E8EFF8');
    txt(ctx, '密度：同体积比轻重', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, 'ρ ＝ m / V，单位 g/cm³', 44, 86, { size: 13, color: '#6B87A0' });

    var tilt = ease(seg(t, 3, 6)) * 9;
    var px = 250, py = 300;
    ctx.save();
    ctx.translate(px, py - 40);
    ctx.rotate((-tilt * Math.PI) / 180);
    line(ctx, -160, 0, 160, 0, '#8A8070', 4);
    // 左盘：铁
    line(ctx, -150, 0, -150, 44, 'rgba(120,110,100,.8)', 2);
    rr(ctx, -186, 44, 72, 12, 5);
    ctx.fillStyle = '#C9CDD6';
    ctx.fill();
    rr(ctx, -170, 44 - 52, 40, 52, 5);
    ctx.fillStyle = '#9BA3B5';
    ctx.fill();
    txt(ctx, '铁', -150, 44 - 26, { size: 14, weight: 700, color: '#FFFFFF', align: 'center' });
    // 右盘：木
    line(ctx, 150, 0, 150, 44, 'rgba(120,110,100,.8)', 2);
    rr(ctx, 114, 44, 72, 12, 5);
    ctx.fillStyle = '#C9CDD6';
    ctx.fill();
    rr(ctx, 130, 44 - 52, 40, 52, 5);
    ctx.fillStyle = '#C9A46A';
    ctx.fill();
    txt(ctx, '木', 150, 44 - 26, { size: 14, weight: 700, color: '#FFFFFF', align: 'center' });
    ctx.restore();
    line(ctx, px, py - 40, px, py + 60, '#8A8070', 6);
    poly(ctx, [[px - 44, py + 60], [px + 44, py + 60], [px + 30, py + 76], [px - 30, py + 76]], '#8A8070');

    txt(ctx, '体积相同', px, py - 96, { size: 13, weight: 700, color: '#6B87A0', align: 'center' });

    card(ctx, 500, 116, 436, 300);
    txt(ctx, '同体积，质量大 → 密度大', 524, 152, { size: 16, weight: 700, color: '#244A72' });
    var D = [['铁', '7.9', '#9BA3B5'], ['水', '1.0', '#5FA0C0'], ['冰', '0.9', '#A5CBE0'], ['木', '0.6', '#C9A46A']];
    for (var i = 0; i < 4; i++) {
      var y = 196 + i * 44;
      ctx.save();
      ctx.globalAlpha = seg(t, 6 + i * 0.8, 7 + i * 0.8);
      rr(ctx, 524, y - 22, 388, 36, 9);
      ctx.fillStyle = D[i][2] + '22';
      ctx.fill();
      ctx.restore();
      txt(ctx, D[i][0], 540, y, { size: 14, weight: 700, color: '#4A3B44', alpha: seg(t, 6 + i * 0.8, 7 + i * 0.8) });
      var bw = 200 * (parseFloat(D[i][1]) / 7.9);
      ctx.save();
      ctx.globalAlpha = seg(t, 6 + i * 0.8, 7 + i * 0.8);
      rr(ctx, 578, y - 11, bw, 14, 6);
      ctx.fillStyle = D[i][2];
      ctx.fill();
      ctx.restore();
      txt(ctx, D[i][1] + ' g/cm³', 578 + bw + 12, y + 1, {
        size: 12.5, weight: 600, color: '#6B87A0', alpha: seg(t, 6 + i * 0.8, 7 + i * 0.8)
      });
    }
    txt(ctx, '木头浮在水上：0.6 ＜ 1.0', 524, 396, { size: 12.5, weight: 600, color: '#2F8F7A' });

    txt(ctx, '口诀：密度＝质量÷体积；同体积比质量，同质量比体积', 480, 510, {
      size: 14, weight: 700, color: '#244A72', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 5. 燃烧与灭火 ---------- */
  window.DRAW.fireOut = function (ctx, t) {
    bg(ctx, '#FFFDF6', '#F4E8D8');
    txt(ctx, '燃烧与灭火：三个条件，缺一即灭', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '可燃物、氧气（助燃）、温度达到着火点', 44, 86, { size: 13, color: '#8A7458' });

    var p1 = t < 5, p2 = t >= 5 && t < 11, p3 = t >= 11;
    var flame = p1 ? 1 : p2 ? 0.45 - 0.45 * ease(seg(t, 5, 10)) : 0;

    // 三角条件
    var tri = [[480, 130], [300, 340], [660, 340]];
    poly(ctx, tri, 'rgba(232,115,74,.08)', 'rgba(194,110,60,.4)', 2.2);
    var C = [
      { s: '可燃物', x: 480, y: 112, on: true, color: '#C26740' },
      { s: '氧气（助燃）', x: 288, y: 366, on: !p2 && !p3 || p2 ? !p2 || false : false, color: '#2E5A8F' },
      { s: '温度达到着火点', x: 672, y: 366, on: !p3, color: '#D98A3D' }
    ];
    C[1].on = !(t >= 5);
    C[2].on = !(t >= 11);
    for (var i = 0; i < 3; i++) {
      var on = C[i].on;
      circle(ctx, C[i].x, C[i].y, 8, on ? C[i].color : '#C9C2B5');
      txt(ctx, C[i].s, C[i].x, C[i].y + 26, {
        size: 13.5, weight: 700, color: on ? '#3A2E22' : '#B0A89A', align: 'center'
      });
    }

    // 蜡烛与火焰
    var fx = 480, fy = 300;
    if (p2 && t < 9.5) {
      ctx.save();
      ctx.globalAlpha = ease(seg(t, 5, 5.8));
      rr(ctx, fx - 52, fy - 150, 104, 150, 10);
      ctx.fillStyle = 'rgba(180,215,235,.22)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(110,160,200,.75)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '罩上烧杯：隔断氧气', fx, fy - 162, { size: 11.5, weight: 700, color: '#2E5A8F', align: 'center', alpha: ease(seg(t, 5, 5.8)) });
    }
    rr(ctx, fx - 20, fy + 40, 40, 70, 6);
    ctx.fillStyle = '#F5EFE2';
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,140,110,.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    line(ctx, fx, fy + 40, fx, fy + 28, '#6B5A45', 2.4);

    if (flame > 0.03) {
      ctx.save();
      ctx.globalAlpha = 0.85;
      circle(ctx, fx, fy + 6 - 10 * flame, 15 * flame + 3, 'rgba(240,150,50,.85)');
      circle(ctx, fx, fy + 8 - 10 * flame, 7 * flame + 2, 'rgba(255,220,120,.95)');
      ctx.restore();
    } else {
      txt(ctx, '熄灭', fx, fy, { size: 16, weight: 700, color: '#8A8070', align: 'center', alpha: ease(seg(t, 11, 12)) });
    }

    var msg = p1 ? '三个条件都在 → 燃烧' : p2 ? '氧气没了 → 火变小' : '温度也降了 → 熄灭';
    txt(ctx, msg, 480, 452, { size: 15, weight: 700, color: '#6B4A2A', align: 'center' });

    txt(ctx, '灭火三招：降温、隔氧、移走可燃物', 480, 492, {
      size: 14, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 15, 17)
    });
    txt(ctx, '口诀：燃烧三条件，缺一就熄灭', 480, 524, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 6. 食物链 ---------- */
  window.DRAW.foodChain = function (ctx, t) {
    bg(ctx, '#FAFEF8', '#E9F6EC');
    txt(ctx, '食物链：能量顺着箭头流', 44, 58, { size: 22, weight: 700, color: '#2F6B45' });
    txt(ctx, '从生产者开始，箭头指向捕食者', 44, 86, { size: 13, color: '#6B8A76' });

    // 太阳
    circle(ctx, 130, 140, 30, '#F5C542');
    for (var r = 0; r < 10; r++) {
      var ra = r * TAU / 10;
      line(ctx, 130 + Math.cos(ra) * 38, 140 + Math.sin(ra) * 38,
        130 + Math.cos(ra) * 50, 140 + Math.sin(ra) * 50, '#F5C542', 2.4);
    }
    txt(ctx, '阳光', 130, 208, { size: 11.5, color: '#B9860B', align: 'center' });

    function grass(x, y, a) {
      ctx.save();
      ctx.globalAlpha = a;
      for (var k = -2; k <= 2; k++) {
        ctx.save();
        ctx.translate(x + k * 9, y);
        ctx.rotate(k * 0.22);
        line(ctx, 0, 0, 0, -34, '#5F8A4E', 3.4);
        ctx.restore();
      }
      ctx.restore();
    }
    function rabbit(x, y, a) {
      ctx.save();
      ctx.globalAlpha = a;
      circle(ctx, x, y, 24, '#E8E2D8', '#C9BFB0', 2);
      circle(ctx, x + 16, y - 20, 9, '#E8E2D8', '#C9BFB0', 1.6);
      circle(ctx, x - 8, y - 4, 2.6, '#3A2E22');
      line(ctx, x + 22, y - 26, x + 22, y - 40, '#C9BFB0', 3.4);
      ctx.restore();
    }
    function eagle(x, y, a) {
      ctx.save();
      ctx.globalAlpha = a;
      poly(ctx, [[x - 36, y + 10], [x, y - 6], [x + 36, y + 10]], 'rgba(140,110,80,.85)');
      circle(ctx, x, y - 12, 11, '#8A6240');
      poly(ctx, [[x + 8, y - 14], [x + 22, y - 10], [x + 8, y - 6]], '#F5C542');
      ctx.restore();
    }

    grass(250, 380, seg(t, 2, 3));
    rabbit(500, 366, seg(t, 6, 7));
    eagle(750, 330, seg(t, 10, 11));

    txt(ctx, '草 · 生产者', 250, 412, { size: 12.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 2, 3) });
    txt(ctx, '兔 · 初级消费者', 500, 412, { size: 12.5, weight: 700, color: '#C26740', align: 'center', alpha: seg(t, 6, 7) });
    txt(ctx, '鹰 · 次级消费者', 750, 412, { size: 12.5, weight: 700, color: '#8A6240', align: 'center', alpha: seg(t, 10, 11) });

    var a1 = seg(t, 13, 15), a2 = seg(t, 16, 18);
    if (a1 > 0.02) {
      ctx.save();
      ctx.globalAlpha = a1;
      arrow(ctx, 300, 360, 450, 360, '#D98A3D', 3, 12, null);
      txt(ctx, '被吃', 375, 344, { size: 11.5, color: '#C26740', align: 'center' });
      ctx.restore();
    }
    if (a2 > 0.02) {
      ctx.save();
      ctx.globalAlpha = a2;
      arrow(ctx, 550, 350, 700, 344, '#D98A3D', 3, 12, null);
      txt(ctx, '被吃', 625, 330, { size: 11.5, color: '#C26740', align: 'center' });
      ctx.restore();
    }

    card(ctx, 150, 448, 660, 60);
    txt(ctx, '分解者（蘑菇、细菌）：把动植物残体分解，归还土壤', 480, 484, {
      size: 13, weight: 600, color: '#6B8A76', align: 'center', alpha: seg(t, 19, 21)
    });

    txt(ctx, '口诀：链从草起，箭头＝能量方向，别画反', 480, 528, {
      size: 14, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 21, 23)
    });
  };
})();