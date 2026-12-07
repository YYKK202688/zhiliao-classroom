/* 初中数学：整式乘法与因式分解 / 二次根式 / 一元二次方程 / 二次函数 / 切线 / 坐标系 / 统计与概率 / 尺规作图 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 60, { size: 22, weight: 700, color: '#3A3160' });
    txt(ctx, sub, 44, 86, { size: 13, color: '#8578A6' });
  }

  /* ---------- 1. 整式乘法：(a+b)² 的面积模型 ---------- */
  window.DRAW.polyOps = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFF8F2', '#EFE6FB');
    head(ctx, '整式乘法：用面积看懂 (a+b)²', '一个大正方形，拆成四小块');

    var a = clamp(Math.round(p.a == null ? 4 : p.a), 2, 6);
    var b = clamp(Math.round(p.b == null ? 2 : p.b), 1, 4);
    var total = a + b;
    var unit = Math.min(54, 330 / total);
    var x0 = 74, y0 = 132;
    var aw = a * unit, bw = b * unit;

    var frames = seg(t, 0.4, 2.2);
    ctx.save();
    ctx.globalAlpha = frames;
    rr(ctx, x0, y0, aw + bw, aw + bw, 6);
    ctx.strokeStyle = '#B9A9D6';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    function block(bx, by, bwid, bhei, fill, label, labelColor, t0) {
      var k = ease(seg(t, t0, t0 + 0.8));
      if (k <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = k;
      rr(ctx, bx, by, bwid, bhei, 5);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      if (bwid > 44 && bhei > 30) {
        txt(ctx, label, bx + bwid / 2, by + bhei / 2 + 7, {
          size: Math.min(20, bwid / 2.4, bhei / 1.8), weight: 700, color: labelColor, align: 'center'
        });
      }
      ctx.restore();
    }

    block(x0, y0, aw, aw, 'rgba(240,138,93,.85)', 'a²', '#7A3A1A', 2.4);
    block(x0 + aw, y0, bw, aw, 'rgba(96,160,220,.8)', 'ab', '#1F4E79', 5.6);
    block(x0, y0 + aw, aw, bw, 'rgba(96,160,220,.8)', 'ab', '#1F4E79', 8.4);
    block(x0 + aw, y0 + aw, bw, bw, 'rgba(126,200,150,.85)', 'b²', '#1E5C36', 11.2);

    /* 边长标注 */
    var lm = seg(t, 1.2, 2.6);
    if (lm > 0.01) {
      txt(ctx, 'a', x0 + aw / 2, y0 - 14, { size: 15, weight: 700, color: '#C26740', align: 'center', alpha: lm });
      txt(ctx, 'b', x0 + aw + bw / 2, y0 - 14, { size: 15, weight: 700, color: '#4A7FB0', align: 'center', alpha: lm });
      txt(ctx, 'a', x0 - 18, y0 + aw / 2 + 5, { size: 15, weight: 700, color: '#C26740', align: 'center', alpha: lm });
      txt(ctx, 'b', x0 - 18, y0 + aw + bw / 2 + 5, { size: 15, weight: 700, color: '#4A7FB0', align: 'center', alpha: lm });
      txt(ctx, 'a＋b', x0 + (aw + bw) / 2, y0 + aw + bw + 26, { size: 14, weight: 700, color: '#6F5F93', align: 'center', alpha: lm });
    }

    /* 右侧公式 */
    var fx = 496;
    txt(ctx, '(a ＋ b)²', fx, 168, { size: 25, weight: 700, color: '#3A3160', alpha: seg(t, 15, 16) });
    txt(ctx, '＝ a² ＋ 2ab ＋ b²', fx, 210, { size: 23, weight: 700, color: '#3A3160', alpha: seg(t, 16, 17) });

    var sub1 = seg(t, 17.2, 18.2), sub2 = seg(t, 18.4, 19.4), sub3 = seg(t, 19.6, 20.6);
    txt(ctx, 'a² ＝ ' + a * a, fx, 258, { size: 15, weight: 600, color: '#B0562E', alpha: sub1 });
    txt(ctx, '2ab ＝ 2×' + a + '×' + b + ' ＝ ' + 2 * a * b, fx, 288, { size: 15, weight: 600, color: '#2E6B95', alpha: sub2 });
    txt(ctx, 'b² ＝ ' + b * b, fx, 318, { size: 15, weight: 600, color: '#25735F', alpha: sub3 });
    txt(ctx, '合计 ＝ ' + total * total + ' ＝ ' + total + '²', fx, 356, { size: 15, weight: 700, color: '#5A4A82', alpha: seg(t, 20.8, 21.8) });

    card(ctx, 470, 384, 424, 108);
    txt(ctx, '口诀', 492, 412, { size: 12, color: '#9B8FBE' });
    txt(ctx, '首平方，尾平方，二倍乘积放中央', 492, 442, { size: 15.5, weight: 700, color: '#3A3160', alpha: seg(t, 21.6, 22.6) });
    txt(ctx, '反过来就是因式分解：a²＋2ab＋b² ＝ (a＋b)²', 492, 470, { size: 12.5, color: '#7C6C9E', alpha: seg(t, 23, 24) });
  };

  /* ---------- 2. 二次根式：化简 ---------- */
  window.DRAW.radical = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F7FAFF', '#E8F1FC');
    head(ctx, '二次根式：把根号里的平方“开”出来', '√a 表示“平方等于 a 的那个非负数”');

    var EG = [
      { n: 8, sq: 4, rest: 2, out: 2 },
      { n: 12, sq: 4, rest: 3, out: 2 },
      { n: 18, sq: 9, rest: 2, out: 3 },
      { n: 50, sq: 25, rest: 2, out: 5 }
    ];
    var k = clamp(Math.round(p.eg == null ? 1 : p.eg), 1, 4);
    var e = EG[k - 1];

    /* 定义卡 */
    card(ctx, 44, 112, 268, 116);
    txt(ctx, '定义与两条铁律', 66, 140, { size: 12.5, weight: 700, color: '#4A7FB0' });
    txt(ctx, '① a ≥ 0 时才有意义', 66, 172, { size: 14, color: '#34495E' });
    txt(ctx, '② √a ≥ 0（算术平方根）', 66, 200, { size: 14, color: '#34495E' });

    /* 分解树 */
    var bx = 372, by = 172;
    var s1 = seg(t, 1.6, 3);
    if (s1 > 0.01) {
      circle(ctx, bx, by, 33, '#FFFFFF', '#7FA8D4', 2.4);
      ctx.save();
      ctx.globalAlpha = s1;
      txt(ctx, '√' + e.n, bx, by + 8, { size: 21, weight: 700, color: '#2C5F91', align: 'center' });
      ctx.restore();
    }

    /* 根号变成 完全平方数 × 剩余 */
    var s2 = seg(t, 4, 6);
    if (s2 > 0.01) {
      line(ctx, bx + 24, by + 24, bx + 62, by + 70, 'rgba(120,150,190,.7)', 2, [5, 5]);
      line(ctx, bx - 24, by + 24, bx - 62, by + 70, 'rgba(120,150,190,.7)', 2, [5, 5]);

      var x1 = bx + 96, y1 = by + 100, x2 = bx - 100, y2 = by + 100;
      ctx.save();
      ctx.globalAlpha = s2;
      circle(ctx, x1, y1, 30, '#FFF1E6', '#E0A46B', 2.2);
      txt(ctx, String(e.sq), x1, y1 + 8, { size: 19, weight: 700, color: '#B0562E', align: 'center' });
      txt(ctx, '完全平方数', x1, y1 + 48, { size: 11, color: '#A5805F', align: 'center' });
      circle(ctx, x2, y2, 30, '#FFFFFF', '#A9BCD4', 2.2);
      txt(ctx, String(e.rest), x2, y2 + 8, { size: 19, weight: 700, color: '#4A6B8A', align: 'center' });
      txt(ctx, '剩下的', x2, y2 + 48, { size: 11, color: '#93A8C0', align: 'center' });
      ctx.restore();
    }

    /* 结论 */
    var s3 = seg(t, 8, 10);
    if (s3 > 0.01) {
      ctx.save();
      ctx.globalAlpha = s3;
      txt(ctx, '√' + e.n + ' ＝ √(' + e.sq + ' × ' + e.rest + ')', 620, 178, { size: 15, weight: 600, color: '#5C7590' });
      txt(ctx, '＝ √' + e.sq + ' × √' + e.rest, 620, 208, { size: 15, weight: 600, color: '#5C7590' });
      txt(ctx, '＝ ' + e.out + '√' + e.rest, 620, 246, { size: 22, weight: 700, color: '#2F8F7A' });
      ctx.restore();
    }

    /* 例题条 */
    var s4 = seg(t, 12, 13.4);
    if (s4 > 0.01) {
      ctx.save();
      ctx.globalAlpha = s4;
      txt(ctx, '第 ' + k + ' / 4 个例子', 700, 300, { size: 12, color: '#8FA3B5' });
      ctx.restore();
    }
    var listA = seg(t, 13.6, 14.6);
    if (listA > 0.01) {
      txt(ctx, '√8 ＝ 2√2　　√12 ＝ 2√3', 620, 356, { size: 14, weight: 600, color: '#6B87A0', alpha: listA });
      txt(ctx, '√18 ＝ 3√2　　√50 ＝ 5√2', 620, 386, { size: 14, weight: 600, color: '#6B87A0', alpha: listA });
    }

    card(ctx, 44, 392, 900, 104);
    txt(ctx, '口诀', 66, 420, { size: 12, color: '#8FB2CF' });
    txt(ctx, '根号里找平方，平方开出根号外', 66, 452, { size: 16.5, weight: 700, color: '#2C5F91', alpha: seg(t, 15, 16.2) });
    txt(ctx, '能开尽的先开尽，剩下的留在根号里', 66, 478, { size: 12.5, color: '#6B87A0', alpha: seg(t, 16.6, 17.8) });
  };

  /* ---------- 3. 一元二次方程 ---------- */
  window.DRAW.quadEq = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF6', '#F3EDE4');
    head(ctx, '一元二次方程：因式分解与求根公式', '方程的根，就是抛物线与 x 轴的交点');

    /* 左：抛物线 */
    var ox = 96, oy = 400, ux = 62, uy = 34;
    line(ctx, 56, oy, 470, oy, '#B9AFA2', 2);
    line(ctx, ox, 118, ox, 448, '#B9AFA2', 2);
    txt(ctx, 'x', 462, oy - 10, { size: 13, weight: 700, color: '#8A8070' });
    txt(ctx, 'y', ox + 8, 126, { size: 13, weight: 700, color: '#8A8070' });
    for (var xi = 0; xi <= 6; xi++) {
      line(ctx, ox + xi * ux, oy - 4, ox + xi * ux, oy + 4, '#B9AFA2', 1.5);
      if (xi > 0) txt(ctx, String(xi), ox + xi * ux, oy + 20, { size: 10.5, color: '#9A9082', align: 'center' });
    }

    var pv = seg(t, 0.6, 4);
    ctx.save();
    ctx.strokeStyle = '#E8734A';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    var started = false;
    for (var px = 0; px <= 400; px += 2) {
      var x = px / ux;
      var y = x * x - 5 * x + 6;
      var py = oy - y * uy;
      if (py < 128 || py > 452) { started = false; continue; }
      var lim = ease(pv) * 400;
      if (px > lim) break;
      if (!started) { ctx.beginPath(); ctx.moveTo(ox + px, py); started = true; }
      else ctx.lineTo(ox + px, py);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ox + px, py, 1.6, 0, TAU);
      ctx.fillStyle = '#E8734A';
      ctx.fill();
    }
    ctx.restore();

    /* 两根 */
    var r1 = seg(t, 8.4, 9.4), r2 = seg(t, 9.6, 10.6);
    [2, 3].forEach(function (r, i) {
      var a = i ? r2 : r1;
      if (a <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = a;
      circle(ctx, ox + r * ux, oy, 7, '#2F8F7A');
      line(ctx, ox + r * ux, oy, ox + r * ux, oy - 18, '#2F8F7A', 2, [4, 4]);
      txt(ctx, 'x=' + r, ox + r * ux, oy - 26, { size: 12, weight: 700, color: '#2F8F7A', align: 'center' });
      ctx.restore();
    });
    txt(ctx, 'y ＝ x² − 5x ＋ 6', 96, 140, { size: 14, weight: 700, color: '#C26740', alpha: seg(t, 1, 2) });

    /* 右：推导 */
    var rx = 512;
    txt(ctx, 'x² − 5x ＋ 6 ＝ 0', rx, 158, { size: 19, weight: 700, color: '#3A3160', alpha: seg(t, 1.4, 2.4) });

    txt(ctx, '① 因式分解：找两个数', rx, 200, { size: 12.5, weight: 700, color: '#8A6FD1', alpha: seg(t, 4.4, 5.2) });
    txt(ctx, '积 ＝ ＋6，和 ＝ −5', rx + 18, 226, { size: 13, color: '#5B5170', alpha: seg(t, 5, 5.8) });
    txt(ctx, '→ −2 和 −3', rx + 18, 252, { size: 14, weight: 700, color: '#8A6FD1', alpha: seg(t, 5.8, 6.6) });

    txt(ctx, '(x − 2)(x − 3) ＝ 0', rx, 296, { size: 18, weight: 700, color: '#3A3160', alpha: seg(t, 7, 7.9) });
    txt(ctx, 'x − 2 ＝ 0　或　x − 3 ＝ 0', rx, 326, { size: 13.5, color: '#5B5170', alpha: seg(t, 7.8, 8.6) });
    txt(ctx, 'x₁ ＝ 2，x₂ ＝ 3', rx, 358, { size: 20, weight: 700, color: '#2F8F7A', alpha: seg(t, 9.6, 10.6) });

    var fq = seg(t, 12, 13.2);
    if (fq > 0.01) {
      ctx.save();
      ctx.globalAlpha = fq;
      line(ctx, rx, 386, rx + 396, 386, 'rgba(150,140,170,.35)', 1.4);
      txt(ctx, '② 不行就上求根公式', rx, 410, { size: 12.5, weight: 700, color: '#C26740' });
      txt(ctx, 'x ＝ ( −b ± √(b²−4ac) ) / 2a', rx, 438, { size: 15, weight: 600, color: '#3A3160' });
      txt(ctx, 'Δ ＝ b² − 4ac ＝ 25 − 24 ＝ 1 ＞ 0 → 两个不等实根', rx, 464, { size: 12, color: '#6F5F93' });
      ctx.restore();
    }

    card(ctx, 44, 460, 430, 76);
    txt(ctx, '口诀', 66, 486, { size: 11.5, color: '#B0A296' });
    txt(ctx, '能分解先分解，不行再上公式', 66, 512, { size: 15, weight: 700, color: '#8A5A1E', alpha: seg(t, 14, 15.2) });
  };

  /* ---------- 4. 二次函数基础 ---------- */
  window.DRAW.quadFunc = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FBF8FF', '#EEE9FB');
    head(ctx, '二次函数 y ＝ ax²：a 决定了开口', 'a ＞ 0 开口向上，a ＜ 0 开口向下');

    var a = p.a == null ? 1 : Number(p.a);
    if (Math.abs(a) < 0.25) a = a < 0 ? -0.25 : 0.25;
    a = clamp(a, -2, 2);

    var ox = 500, oy = 330, ux = 78, uy = 30;
    /* 网格 */
    ctx.save();
    ctx.strokeStyle = 'rgba(150,135,190,.18)';
    ctx.lineWidth = 1;
    for (var gx = -4; gx <= 4; gx++) {
      ctx.beginPath();
      ctx.moveTo(ox + gx * ux, 108);
      ctx.lineTo(ox + gx * ux, 468);
      ctx.stroke();
    }
    for (var gy = -8; gy <= 8; gy += 2) {
      ctx.beginPath();
      ctx.moveTo(150, oy + gy * uy);
      ctx.lineTo(880, oy + gy * uy);
      ctx.stroke();
    }
    ctx.restore();

    line(ctx, 150, oy, 880, oy, '#9B92B8', 2);
    line(ctx, ox, 108, ox, 468, '#9B92B8', 2);
    arrow(ctx, 860, oy, 880, oy, '#9B92B8', 2, 9);
    arrow(ctx, ox, 122, ox, 108, '#9B92B8', 2, 9);
    txt(ctx, 'x', 884, oy + 4, { size: 12, weight: 700, color: '#7B72A3' });
    txt(ctx, 'y', ox + 8, 116, { size: 12, weight: 700, color: '#7B72A3' });
    txt(ctx, 'O', ox - 14, oy + 18, { size: 12, color: '#7B72A3' });

    /* 抛物线 */
    var draw = ease(seg(t, 1, 3.4));
    ctx.save();
    ctx.strokeStyle = a > 0 ? '#4A7FE0' : '#C24A8A';
    ctx.lineWidth = 3.4;
    ctx.lineJoin = 'round';
    if (a < 0) ctx.setLineDash([]);
    var started = false;
    var maxPx = 720 * draw;
    for (var i = 0; i <= 720; i += 2) {
      if (i > maxPx) break;
      var x = (i - 360) / ux;
      var y = a * x * x;
      var py = oy - y * uy;
      if (py < 112 || py > 466) { started = false; continue; }
      if (!started) { ctx.beginPath(); ctx.moveTo(ox - 360 + i, py); started = true; }
      else ctx.lineTo(ox - 360 + i, py);
    }
    ctx.stroke();
    ctx.restore();

    /* 顶点 */
    var va = seg(t, 3.6, 4.6);
    if (va > 0.01) {
      ctx.save();
      ctx.globalAlpha = va;
      circle(ctx, ox, oy, 6.5, '#F5A623', '#FFFFFF', 2);
      txt(ctx, '顶点 (0, 0)', ox + 14, oy + 26, { size: 12, weight: 600, color: '#B97A10' });
      txt(ctx, '对称轴 x ＝ 0（y 轴）', ox + 100, 132, { size: 11.5, color: '#8A6FD1', align: 'center' });
      ctx.restore();
    }

    /* 左侧读数卡 */
    var side = a > 0 ? '开口向上，有最小值 0' : '开口向下，有最大值 0';
    card(ctx, 44, 132, 316, 148);
    txt(ctx, 'y ＝ ' + (Math.abs(a) === 1 ? (a < 0 ? '−x²' : 'x²') : (a < 0 ? '−' : '') + Math.abs(a).toFixed(1) + 'x²'),
      66, 168, { size: 20, weight: 700, color: a > 0 ? '#2C5F91' : '#A03A70' });
    txt(ctx, side, 66, 202, { size: 13.5, color: '#5B5170' });
    txt(ctx, '|a| 越大，开口越窄', 66, 232, { size: 13.5, color: '#5B5170' });

    /* 多个 a 的对比（淡） */
    var cmp = seg(t, 8, 9.6);
    if (cmp > 0.01) {
      ctx.save();
      ctx.globalAlpha = 0.28 * cmp;
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 2;
      [0.5, 1.5, 2].forEach(function (aa) {
        ctx.beginPath();
        var st = false;
        for (var j = 0; j <= 720; j += 2) {
          var x2 = (j - 360) / ux;
          var y2 = aa * x2 * x2;
          var py2 = oy - y2 * uy;
          if (py2 < 112 || py2 > 466) { st = false; continue; }
          if (!st) { ctx.moveTo(ox - 360 + j, py2); st = true; }
          else ctx.lineTo(ox - 360 + j, py2);
        }
        ctx.stroke();
      });
      ctx.restore();
      txt(ctx, '对比：0.5x² / x² / 1.5x² / 2x²', 640, 480, { size: 11.5, color: '#8A6FD1', alpha: cmp * 0.9, align: 'center' });
    }

    card(ctx, 44, 300, 316, 96);
    txt(ctx, '口诀', 66, 326, { size: 11.5, color: '#B0A2C8' });
    txt(ctx, 'a 正开口朝上，a 负开口朝下', 66, 352, { size: 14.5, weight: 700, color: '#5A4A82', alpha: seg(t, 5, 6.2) });
    txt(ctx, '|a| 越大，开口越窄', 66, 378, { size: 14.5, weight: 700, color: '#5A4A82', alpha: seg(t, 6.4, 7.6) });
  };

  /* ---------- 5. 圆的切线 ---------- */
  window.DRAW.tangent = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F7FBF9', '#E6F2EE');
    head(ctx, '圆的切线：垂直于过切点的半径', '只有“垂直”那一刻，直线才与圆相切');

    var ox = 420, oy = 268, R = 112;
    circle(ctx, ox, oy, R, 'rgba(126,200,150,.14)', '#5FA98A', 2.2);
    circle(ctx, ox, oy, 4, '#5FA98A');
    txt(ctx, 'O', ox - 16, oy - 8, { size: 13, weight: 700, color: '#3F7A65' });

    var P = [ox + R, oy];
    /* 半径 */
    line(ctx, ox, oy, P[0], P[1], '#E8734A', 3);
    txt(ctx, 'r', ox + R / 2, oy - 10, { size: 14, weight: 700, color: '#C26740', align: 'center' });

    /* 旋转的直线：以 P 为支点 */
    var th = lerp(1.05, Math.PI / 2, ease(seg(t, 2.4, 7.2)));
    var L = 172;
    var d1 = [Math.cos(th), -Math.sin(th)];
    var A1 = [P[0] + d1[0] * L, P[1] + d1[1] * L];
    var A2 = [P[0] - d1[0] * L, P[1] - d1[1] * L];

    var isTan = Math.abs(th - Math.PI / 2) < 0.03;
    var col = isTan ? '#2F8F7A' : '#C9A227';

    line(ctx, A1[0], A1[1], A2[0], A2[1], col, 3.2, isTan ? null : [8, 6]);

    /* 割线：进入圆内的那一截标红 */
    if (!isTan) {
      var cx = ox + R, cy = oy;
      var qx = A2[0], qy = A2[1];
      line(ctx, P[0], P[1], qx, qy, 'rgba(194,74,56,.75)', 3, [5, 5]);
      txt(ctx, '穿进圆里了 → 是割线', A2[0] + 14, A2[1] + 18, { size: 12, weight: 700, color: '#C24A38' });
    }

    circle(ctx, P[0], P[1], 7, '#FFFFFF', isTan ? '#2F8F7A' : '#C9A227', 2.6);
    txt(ctx, 'P', P[0] + 14, P[1] + 22, { size: 13, weight: 700, color: '#3F7A65' });

    /* 直角标记 */
    var ra = ease(seg(t, 7.6, 8.6));
    if (ra > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra;
      ctx.strokeStyle = '#2F8F7A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(P[0] - 24, P[1]);
      ctx.lineTo(P[0] - 24, P[1] - 24);
      ctx.lineTo(P[0], P[1] - 24);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '90°', P[0] - 46, P[1] - 30, { size: 13, weight: 700, color: '#2F8F7A', alpha: ra });
      txt(ctx, '切线', P[0] + 40, P[1] - 150, { size: 13, weight: 700, color: '#2F8F7A', alpha: ra, align: 'center' });
    }

    /* 圆心到直线的距离 */
    var dd = seg(t, 11, 12.4);
    if (dd > 0.01) {
      ctx.save();
      ctx.globalAlpha = dd;
      txt(ctx, '圆心到切线的距离 ＝ 半径 r', 560, 176, { size: 13.5, weight: 600, color: '#3F7A65' });
      txt(ctx, 'd ＝ r  ⟺  直线与圆相切', 560, 204, { size: 13.5, weight: 600, color: '#3F7A65' });
      ctx.restore();
    }

    card(ctx, 44, 400, 420, 128);
    txt(ctx, '口诀', 66, 426, { size: 11.5, color: '#9BC2B0' });
    txt(ctx, '见切点，连半径，得垂直', 66, 456, { size: 16, weight: 700, color: '#2C6650', alpha: seg(t, 13, 14.2) });
    txt(ctx, '切线长定理：圆外一点的两条切线长相等', 66, 484, { size: 12.5, color: '#5E8A78', alpha: seg(t, 14.6, 15.8) });
    txt(ctx, '切线到圆心的距离正好等于半径', 66, 510, { size: 12.5, color: '#5E8A78', alpha: seg(t, 16.2, 17.4) });
  };

  /* ---------- 6. 平面直角坐标系 ---------- */
  window.DRAW.coordPlane = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FBFAFF', '#EDEAFA');
    head(ctx, '平面直角坐标系：先横后竖，记作 (x, y)', '横坐标在前，纵坐标在后');

    var ox = 480, oy = 300, u = 48;
    var x1 = ox - 5 * u, x2 = ox + 5 * u, y1 = oy - 4 * u, y2 = oy + 4 * u;

    ctx.save();
    ctx.fillStyle = 'rgba(150,140,200,.05)';
    ctx.fillRect(ox, y1, x2 - ox, oy - y1);       /* 第一象限 */
    ctx.fillRect(x1, y1, ox - x1, oy - y1);       /* 第二 */
    ctx.fillRect(x1, oy, ox - x1, y2 - oy);       /* 第三 */
    ctx.fillRect(ox, oy, x2 - ox, y2 - oy);       /* 第四 */
    ctx.restore();

    /* 网格 */
    ctx.save();
    ctx.strokeStyle = 'rgba(150,140,200,.15)';
    ctx.lineWidth = 1;
    for (var gx = -5; gx <= 5; gx++) {
      ctx.beginPath(); ctx.moveTo(ox + gx * u, y1); ctx.lineTo(ox + gx * u, y2); ctx.stroke();
    }
    for (var gy = -4; gy <= 4; gy++) {
      ctx.beginPath(); ctx.moveTo(x1, oy + gy * u); ctx.lineTo(x2, oy + gy * u); ctx.stroke();
    }
    ctx.restore();

    line(ctx, x1, oy, x2, oy, '#8C86A8', 2);
    line(ctx, ox, y1, ox, y2, '#8C86A8', 2);
    arrow(ctx, x2 - 22, oy, x2, oy, '#8C86A8', 2, 9);
    arrow(ctx, ox, y1 + 22, ox, y1, '#8C86A8', 2, 9);
    txt(ctx, 'x', x2 + 8, oy + 5, { size: 13, weight: 700, color: '#6F6A8A' });
    txt(ctx, 'y', ox + 12, y1 + 18, { size: 13, weight: 700, color: '#6F6A8A' });
    txt(ctx, 'O', ox - 16, oy + 18, { size: 12, color: '#6F6A8A' });
    for (var i = -4; i <= 4; i++) {
      if (i === 0) continue;
      line(ctx, ox + i * u, oy - 4, ox + i * u, oy + 4, '#8C86A8', 1.5);
      txt(ctx, String(i), ox + i * u, oy + 18, { size: 10, color: '#8C86A8', align: 'center' });
      line(ctx, ox - 4, oy + i * u, ox + 4, oy + i * u, '#8C86A8', 1.5);
      txt(ctx, String(-i), ox - 12, oy + i * u + 4, { size: 10, color: '#8C86A8', align: 'right' });
    }

    /* 象限标签 */
    var qa = seg(t, 0.6, 2);
    var QUAD = [
      ['Ⅰ (＋, ＋)', ox + 2.6 * u, oy - 2.6 * u, '#2F8F7A'],
      ['Ⅱ (−, ＋)', ox - 2.6 * u, oy - 2.6 * u, '#4A7FE0'],
      ['Ⅲ (−, −)', ox - 2.6 * u, oy + 2.6 * u, '#8A6FD1'],
      ['Ⅳ (＋, −)', ox + 2.6 * u, oy + 2.6 * u, '#C2608A']
    ];
    QUAD.forEach(function (q) {
      txt(ctx, q[0], q[1], q[2], { size: 12.5, weight: 700, color: q[3], align: 'center', alpha: qa * 0.85 });
    });

    /* 点移动 */
    var px = p.px == null ? 3 : Math.round(Number(p.px));
    var py = p.py == null ? 2 : Math.round(Number(p.py));
    px = clamp(px, -4, 4); py = clamp(py, -3, 3);
    var mv = ease(seg(t, 2.4, 4.4));
    var dx = lerp(ox, ox + px * u, mv);
    var dy = lerp(oy, oy - py * u, mv);

    var da = seg(t, 4.6, 5.6);
    if (da > 0.01) {
      ctx.save();
      ctx.globalAlpha = da;
      line(ctx, ox + px * u, oy - py * u, ox + px * u, oy, '#E8734A', 2, [5, 5]);
      line(ctx, ox + px * u, oy - py * u, ox, oy - py * u, '#4A7FB0', 2, [5, 5]);
      txt(ctx, 'x ＝ ' + px, ox + px * u + 12, oy + 20, { size: 12, weight: 700, color: '#C26740' });
      txt(ctx, 'y ＝ ' + py, ox - 12, oy - py * u - 10, { size: 12, weight: 700, color: '#2E6B95', align: 'right' });
      ctx.restore();
    }

    circle(ctx, dx, dy, 7, '#E8734A', '#FFFFFF', 2);
    txt(ctx, 'P(' + px + ', ' + py + ')', ox + px * u + 14, oy - py * u - 12, {
      size: 14, weight: 700, color: '#B0562E', alpha: seg(t, 3.4, 4.4)
    });

    /* 口诀 */
    card(ctx, 44, 424, 380, 96);
    txt(ctx, '口诀', 66, 450, { size: 11.5, color: '#B4AECC' });
    txt(ctx, '先看横，再看竖，括号里，逗号隔', 66, 480, { size: 14.5, weight: 700, color: '#5A4A82', alpha: seg(t, 7, 8.2) });
    txt(ctx, '横坐标在前，纵坐标在后', 66, 504, { size: 12, color: '#7C6C9E', alpha: seg(t, 8.4, 9.6) });
  };

  /* ---------- 7. 统计与概率：平均数、中位数、众数 ---------- */
  window.DRAW.statsProb = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF5', '#F0EDE0');
    head(ctx, '平均数、中位数、众数：三个“代表值”', '同一组数据，三种不同的“一般水平”');

    var DATA = [2, 3, 3, 5, 7];
    var n = DATA.length;
    var bx = 76, by = 400, bw = 70, gap = 88, uy = 34;
    var sorted = DATA.slice().sort(function (m, n2) { return m - n2; });

    /* 柱 */
    DATA.forEach(function (v, i) {
      var ap = ease(seg(t, 0.6 + i * 0.5, 1.4 + i * 0.5));
      if (ap <= 0.01) return;
      var h = v * uy * ap;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, bx + i * gap, by - h, bw, h, 6);
      ctx.fillStyle = i === 4 ? 'rgba(232,115,74,.72)' : 'rgba(96,160,220,.66)';
      ctx.fill();
      ctx.restore();
      txt(ctx, String(v), bx + i * gap + bw / 2, by - h - 8, { size: 13, weight: 700, color: '#6B6157', align: 'center', alpha: ap });
    });
    line(ctx, bx - 12, by, bx + (n - 1) * gap + bw + 12, by, '#B9AFA2', 2);
    txt(ctx, '数据：2, 3, 3, 5, 7（共 5 个）', 96, 140, { size: 14, weight: 600, color: '#8A8070', alpha: seg(t, 0.8, 1.8) });
    txt(ctx, '先从小到大排好：2, 3, 3, 5, 7', 96, 168, { size: 12.5, color: '#9A9082', alpha: seg(t, 4.2, 5.2) });

    function xOf(v, idx) {
      return bx + idx * gap + bw / 2;
    }

    /* 平均数 */
    var ma = seg(t, 7, 8.4);
    if (ma > 0.01) {
      var mean = 4;
      var my = by - mean * uy;
      ctx.save();
      ctx.globalAlpha = ma;
      line(ctx, bx - 20, my, bx + (n - 1) * gap + bw + 20, my, '#2F8F7A', 2.6, [7, 5]);
      txt(ctx, '平均数 4', bx + (n - 1) * gap + bw + 26, my + 5, { size: 12.5, weight: 700, color: '#2F8F7A' });
      ctx.restore();
      txt(ctx, '(2＋3＋3＋5＋7) ÷ 5 ＝ 4', 600, 200, { size: 13.5, weight: 600, color: '#25735F', alpha: ma });
    }

    /* 中位数 */
    var mdA = seg(t, 11, 12.4);
    if (mdA > 0.01) {
      ctx.save();
      ctx.globalAlpha = mdA;
      var midX = xOf(3, 2);
      line(ctx, midX, by - 3 * uy - 26, midX, by + 10, '#4A7FE0', 2.4, [6, 5]);
      txt(ctx, '中位数 3', midX, by + 30, { size: 12.5, weight: 700, color: '#2E6B95', align: 'center' });
      txt(ctx, '5 个数，正中间第 3 个', 600, 246, { size: 12.5, color: '#4A7FB0' });
      ctx.restore();
    }

    /* 众数 */
    var moA = seg(t, 15, 16.4);
    if (moA > 0.01) {
      ctx.save();
      ctx.globalAlpha = moA;
      [1, 2].forEach(function (i) {
        rr(ctx, bx + i * gap - 5, by - 3 * uy - 5, bw + 10, 3 * uy + 5, 9);
        ctx.strokeStyle = '#C2608A';
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });
      txt(ctx, '众数 3（出现 2 次，最多）', 600, 292, { size: 12.5, color: '#A03A70' });
      ctx.restore();
    }

    /* 卡片 */
    card(ctx, 560, 320, 356, 200);
    var rows = [
      ['平均数', '全部加起来再平均', '看整体', '#2F8F7A', 7.6],
      ['中位数', '排序后取正中间', '看中间', '#4A7FE0', 11.6],
      ['众数', '出现次数最多的', '看最多', '#C2608A', 15.6]
    ];
    rows.forEach(function (r, i) {
      var a = seg(t, r[4], r[4] + 1);
      txt(ctx, r[0], 584, 352 + i * 58, { size: 14, weight: 700, color: r[3], alpha: a });
      txt(ctx, r[1], 584, 372 + i * 58, { size: 11.5, color: '#6B6157', alpha: a });
      txt(ctx, r[2], 838, 352 + i * 58, { size: 11, color: '#9A9082', alpha: a, align: 'right' });
    });

    txt(ctx, '口诀：平均看整体，中位看中间，众数看最多', 96, 500, {
      size: 14.5, weight: 700, color: '#8A5A1E', alpha: seg(t, 18, 19.4)
    });
  };

  /* ---------- 8. 尺规作图：线段的垂直平分线 ---------- */
  window.DRAW.rulerCompass = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F8FAFE', '#EAF0F8');
    head(ctx, '尺规作图：作线段的垂直平分线', '只用圆规和无刻度直尺，两弧相交连一线');

    var Ax = 150, Bx = 390, Ay = 300;
    var r = 168;

    line(ctx, Ax, Ay, Bx, Ay, '#5C6B7A', 3.4);
    circle(ctx, Ax, Ay, 4.5, '#5C6B7A');
    circle(ctx, Bx, Ay, 4.5, '#5C6B7A');
    txt(ctx, 'A', Ax - 6, Ay + 24, { size: 14, weight: 700, color: '#3F4A57', align: 'center' });
    txt(ctx, 'B', Bx + 6, Ay + 24, { size: 14, weight: 700, color: '#3F4A57', align: 'center' });

    var mid = (Ax + Bx) / 2;
    var dy = Math.sqrt(r * r - Math.pow((Bx - Ax) / 2, 2));

    /* 第一步：以 A 为圆心画弧 */
    var a1 = seg(t, 1.6, 4.2);
    if (a1 > 0.01) {
      var start = -Math.PI * 0.62, span = Math.PI * 0.62 * a1;
      ctx.save();
      ctx.strokeStyle = '#4A7FE0';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(Ax, Ay, r, start, start + span);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '① 以 A 为圆心，取大于 AB 一半的半径画弧',
        300, 132, { size: 12, weight: 600, color: '#2E6B95', alpha: seg(t, 2.6, 3.6) });
    }

    /* 第二步：以 B 为圆心画弧 */
    var a2 = seg(t, 4.8, 7.4);
    if (a2 > 0.01) {
      var s2 = Math.PI * 0.38;
      ctx.save();
      ctx.strokeStyle = '#8A6FD1';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(Bx, Ay, r, s2, s2 + Math.PI * 0.62 * a2);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '② 半径不变，以 B 为圆心再画一弧',
        300, 158, { size: 12, weight: 600, color: '#6B57A8', alpha: seg(t, 5.8, 6.8) });
    }

    /* 两交点 */
    var ip = seg(t, 7.8, 9);
    var P1 = [mid, Ay - dy], P2 = [mid, Ay + dy];
    if (ip > 0.01) {
      ctx.save();
      ctx.globalAlpha = ip;
      [P1, P2].forEach(function (pt) {
        circle(ctx, pt[0], pt[1], 6, '#F5A623', '#FFFFFF', 2);
      });
      txt(ctx, 'P', P1[0] + 14, P1[1] - 8, { size: 13, weight: 700, color: '#B97A10', align: 'left' });
      txt(ctx, 'Q', P2[0] + 14, P2[1] + 18, { size: 13, weight: 700, color: '#B97A10', align: 'left' });
      txt(ctx, '③ 两弧相交于 P、Q 两点', 460, 196, { size: 12, weight: 600, color: '#B97A10', alpha: ip });
      ctx.restore();
    }

    /* 连线 */
    var ln = seg(t, 10, 12);
    if (ln > 0.01) {
      ctx.save();
      ctx.globalAlpha = ln;
      line(ctx, P1[0], P1[1] - 26, P2[0], P2[1] + 26, '#E8734A', 2.8);
      ctx.restore();
      txt(ctx, '④ 连 PQ，就是 AB 的垂直平分线', 460, 224, { size: 12, weight: 600, color: '#C26740', alpha: ln });

      var mk = seg(t, 12, 12.8);
      if (mk > 0.01) {
        ctx.save();
        ctx.globalAlpha = mk;
        ctx.strokeStyle = '#E8734A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(mid - 15, Ay);
        ctx.lineTo(mid - 15, Ay - 15);
        ctx.lineTo(mid, Ay - 15);
        ctx.stroke();
        ctx.restore();
        txt(ctx, '垂直', mid + 12, Ay - 26, { size: 11.5, weight: 700, color: '#C26740', alpha: mk });
      }
    }

    /* 结论 + 口诀 */
    var cc = seg(t, 13.4, 14.8);
    if (cc > 0.01) {
      ctx.save();
      ctx.globalAlpha = cc;
      txt(ctx, '中点 M', mid, Ay + 42, { size: 12, weight: 700, color: '#2F8F7A', align: 'center' });
      txt(ctx, 'MA ＝ MB', mid, Ay + 70, { size: 12.5, weight: 600, color: '#2F8F7A', align: 'center' });
      ctx.restore();
    }

    card(ctx, 460, 264, 452, 214);
    txt(ctx, '口诀', 484, 292, { size: 11.5, color: '#A9B6C6' });
    txt(ctx, '两弧相交连一线', 484, 322, { size: 15.5, weight: 700, color: '#3F4A57', alpha: seg(t, 5, 6.2) });
    txt(ctx, '垂直平分立现', 484, 348, { size: 15.5, weight: 700, color: '#3F4A57', alpha: seg(t, 6.4, 7.6) });
    line(ctx, 484, 366, 888, 366, 'rgba(150,160,180,.32)', 1.2);
    txt(ctx, '垂直平分线上的点到两端距离相等', 484, 394, { size: 12.5, color: '#5C6B7A', alpha: seg(t, 13.6, 14.8) });
    txt(ctx, '三段弧不必画满，能定交点就够', 484, 420, { size: 12.5, color: '#5C6B7A', alpha: seg(t, 15, 16.2) });
    txt(ctx, '作角平分线：同样两弧定两点', 484, 446, { size: 12.5, color: '#5C6B7A', alpha: seg(t, 16.4, 17.6) });
  };
})();