/* 小学篇追加：破十法 / 鸡兔同笼抬腿法 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle;

  /* ---------- 破十法：退位减法 ---------- */
  window.DRAW.tensSub = function (ctx, t, p) {
    bg(ctx, '#FFF8F0', '#FBE3CE');

    txt(ctx, '破十法：个位不够减，请“十”来帮忙', 44, 60, { size: 22, weight: 700, color: '#B0562E' });
    var b = clamp(Math.round(p.b || 9), 6, 9);
    var s = 10 - b, res = s + 5;
    txt(ctx, '例：15 − ' + b + ' ＝ ?', 44, 88, { size: 14, color: '#C2824F', weight: 600 });

    /* 十位格：10 个圆 */
    var x0 = 64, y0 = 158, cs = 54;
    rr(ctx, x0 - 8, y0 - 8, cs * 5 + 16, cs * 2 + 16, 16);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    ctx.fill();
    ctx.strokeStyle = '#E8B88A';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, '1 个十（10）', x0 + cs * 2.5, y0 - 20, { size: 13, color: '#9A6A3F', align: 'center' });

    var fly = ease(seg(t, 18, 20));
    for (var i = 0; i < 10; i++) {
      var cx = x0 + (i % 5) * cs + cs / 2, cy = y0 + Math.floor(i / 5) * cs + cs / 2;
      var crossed = i < b ? seg(t, 11 + i * 0.42, 12.6 + i * 0.42) : 0;
      var isFly = i === 9;
      if (isFly && fly > 0.01) {
        var mx = lerp(x0 + 4 * cs + cs / 2, x0 + 5 * cs + cs / 2, fly);
        var my = lerp(y0 + cs + cs / 2, y0 + 182 + 27, fly) - 46 * Math.sin(Math.PI * fly);
        circle(ctx, mx, my, 19, '#6FBF8F', '#4E9B72', 2.5);
        continue;
      }
      var alive = crossed < 0.5;
      ctx.save();
      ctx.globalAlpha = alive ? 1 : 0.22;
      var glowC = (isFly && t > 12.6) ? 'rgba(230,120,40,.55)' : null;
      circle(ctx, cx, cy, 19, '#FFB25E', '#D98A3D', 2);
      if (glowC) { ctx.shadowColor = glowC; ctx.shadowBlur = 0; }
      ctx.restore();
      if (crossed > 0.01) {
        ctx.save();
        ctx.globalAlpha = crossed;
        ctx.strokeStyle = '#D95040';
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - 11, cy - 11); ctx.lineTo(cx + 11, cy + 11);
        ctx.moveTo(cx + 11, cy - 11); ctx.lineTo(cx - 11, cy + 11);
        ctx.stroke();
        ctx.restore();
      }
    }
    if (t > 11 && t < 18) txt(ctx, '把 10 破开：10 − ' + b + ' ＝ ' + s, x0 + cs * 2.5, y0 + cs * 2 + 34, { size: 15, weight: 700, color: '#B0562E', align: 'center' });

    /* 个位：5 个一 */
    var oy = 340;
    if (t > 4.5 && t < 11.5) {
      ctx.save();
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = 'rgba(217,80,64,' + (0.5 + 0.4 * Math.sin(t * 5)) + ')';
      ctx.lineWidth = 3;
      rr(ctx, x0 - 14, oy - 26, cs * 6 + 16, 78, 16);
      ctx.stroke();
      ctx.restore();
    }
    for (var j = 0; j < 5; j++) {
      circle(ctx, x0 + j * cs + cs / 2, oy + 27, 19, '#6FBF8F', '#4E9B72', 2.5);
    }
    var lbl = t > 20 ? '＋ 剩下的 ' + s + ' 个 → ' + res + ' 个一' : '5 个一';
    txt(ctx, lbl, x0 + cs * 3, oy + 72, { size: 13, color: t > 20 ? '#2F8F5B' : '#5E8F6E', align: 'center', weight: t > 20 ? 700 : 400 });
    if (t > 4.5 && t < 11.5) txt(ctx, '个位 5 减 ' + b + ' —— 不够减！', x0 + cs * 3, oy + 96, { size: 15, weight: 700, color: '#D95040', align: 'center' });

    /* 右侧算式卡 */
    card(ctx, 640, 150, 280, 240);
    txt(ctx, '拆数', 664, 182, { size: 12, color: '#B08A62' });
    var l1 = seg(t, 2, 4), l2 = seg(t, 11.5, 13.5), l3 = seg(t, 19.5, 21), l4 = seg(t, 21.5, 23);
    txt(ctx, '15 ＝ 10 ＋ 5', 664, 214, { size: 19, weight: 700, color: '#7A5A3A', alpha: l1 });
    txt(ctx, '10 − ' + b + ' ＝ ' + s, 664, 254, { size: 19, weight: 700, color: '#B0562E', alpha: l2 });
    txt(ctx, s + ' ＋ 5 ＝ ' + res, 664, 294, { size: 19, weight: 700, color: '#2F8F5B', alpha: l3 });
    rr(ctx, 660, 318, 240, 52, 12);
    ctx.fillStyle = 'rgba(232,115,74,.12)';
    if (l4 > 0.01) ctx.fill();
    txt(ctx, '15 − ' + b + ' ＝ ' + res, 672, 352, { size: 24, weight: 700, color: '#B0562E', alpha: l4 });

    /* 口诀 */
    card(ctx, 44, 442, 420, 64);
    txt(ctx, '口诀', 64, 468, { size: 11.5, color: '#B08A62' });
    txt(ctx, '个位不够减，破十来帮忙：先算 10 − ' + b + '，再加个位 5', 64, 492, { size: 14, weight: 700, color: '#8A5527' });
  };

  /* ---------- 鸡兔同笼：抬腿法 ---------- */
  function animalBase(ctx, x, y, alpha, hop) {
    ctx.save();
    ctx.globalAlpha = alpha;
    var yy = y - (hop || 0);
    circle(ctx, x + 20, yy - 14, 10, '#E3D4BC', '#B09B7E', 2);
    ctx.beginPath();
    ctx.ellipse(x, yy, 26, 18, 0, 0, TAU);
    ctx.fillStyle = '#D9C7AE';
    ctx.fill();
    ctx.strokeStyle = '#B09B7E';
    ctx.lineWidth = 2;
    ctx.stroke();
    circle(ctx, x + 24, yy - 16, 1.8, '#5A4A38', null, 0);
    ctx.restore();
  }
  function animalLegs(ctx, x, y, n, alpha, color) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color || '#9C845F';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var lx = x - 8 + i * 16;
      ctx.beginPath();
      ctx.moveTo(lx, y + 14);
      ctx.lineTo(lx, y + 28);
      ctx.stroke();
    }
    ctx.restore();
  }
  function drawChicken(ctx, x, y, alpha, pop) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(pop, pop);
    ctx.translate(-x, -y);
    animalLegs(ctx, x, y, 2, alpha, '#C98A3D');
    ctx.beginPath();
    ctx.ellipse(x, y, 24, 17, 0, 0, TAU);
    ctx.fillStyle = '#F2D3A0'; ctx.fill();
    ctx.strokeStyle = '#C9985A'; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, x + 19, y - 13, 9, '#F2D3A0', '#C9985A', 2);
    circle(ctx, x + 15, y - 22, 3.5, '#E05A4A', null, 0);
    circle(ctx, x + 21, y - 23, 3.5, '#E05A4A', null, 0);
    ctx.beginPath();
    ctx.moveTo(x + 27, y - 15); ctx.lineTo(x + 36, y - 12); ctx.lineTo(x + 27, y - 9);
    ctx.closePath();
    ctx.fillStyle = '#F0A05A'; ctx.fill();
    circle(ctx, x + 22, y - 15, 1.8, '#5A4A38', null, 0);
    ctx.restore();
  }
  function drawRabbit(ctx, x, y, alpha, pop) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.scale(pop, pop);
    ctx.translate(-x, -y);
    animalLegs(ctx, x, y, 2, alpha, '#9C8B78');
    ctx.beginPath();
    ctx.ellipse(x, y, 27, 19, 0, 0, TAU);
    ctx.fillStyle = '#EFE7DC'; ctx.fill();
    ctx.strokeStyle = '#B9A88F'; ctx.lineWidth = 2; ctx.stroke();
    circle(ctx, x - 26, y + 2, 6, '#FFFFFF', '#C9BAA5', 1.5);
    circle(ctx, x + 20, y - 15, 10, '#EFE7DC', '#B9A88F', 2);
    ctx.save();
    rr(ctx, x + 12, y - 44, 8, 28, 4);
    ctx.fillStyle = '#EFE7DC'; ctx.fill();
    ctx.strokeStyle = '#B9A88F'; ctx.lineWidth = 1.6; ctx.stroke();
    rr(ctx, x + 23, y - 41, 8, 25, 4);
    ctx.fillStyle = '#EFE7DC'; ctx.fill();
    ctx.stroke();
    ctx.restore();
    circle(ctx, x + 24, y - 17, 1.8, '#5A4A38', null, 0);
    ctx.restore();
  }

  window.DRAW.chickenRabbit = function (ctx, t) {
    bg(ctx, '#F4F9F1', '#E2EED8');

    txt(ctx, '鸡兔同笼：抬腿法', 44, 60, { size: 22, weight: 700, color: '#4E7A3A' });
    txt(ctx, '8 个头，26 条腿，鸡兔各有几只？', 44, 88, { size: 14, color: '#6B8A5C' });

    /* 笼子 */
    rr(ctx, 56, 108, 560, 250, 18);
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.fill();
    ctx.strokeStyle = '#B9CDA5';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.save();
    ctx.strokeStyle = 'rgba(150,175,120,.4)';
    ctx.lineWidth = 1.5;
    for (var gi = 0; gi < 12; gi++) {
      var gx = 80 + gi * 46, gy = 340 + (gi % 3) * 3;
      ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 7, gy - 9); ctx.stroke();
    }
    ctx.restore();

    var e1 = ease(seg(t, 6, 8)), e2 = ease(seg(t, 13, 15));
    var sit = [5, 6, 7];
    var pos = [];
    for (var r = 0; r < 2; r++) for (var c = 0; c < 4; c++) pos.push([130 + c * 128, r === 0 ? 186 : 282]);

    /* 哨声 */
    if (t > 5.5 && t < 8.5) {
      var wa = seg(t, 5.5, 6.5) * (1 - seg(t, 7.8, 8.5));
      ctx.save();
      ctx.globalAlpha = wa;
      circle(ctx, 336, 128, 16, '#FFF3D9', '#D9A53D', 2);
      txt(ctx, '哨！', 336, 134, { size: 13, weight: 700, color: '#B07818', align: 'center' });
      ctx.strokeStyle = '#D9A53D';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(336, 128, 26 + 6 * Math.sin(t * 7), -2.4, -1.4); ctx.stroke();
      ctx.beginPath(); ctx.arc(336, 128, 36 + 6 * Math.sin(t * 7), -2.3, -1.5); ctx.stroke();
      ctx.restore();
    }

    for (var k = 0; k < 8; k++) {
      var px = pos[k][0], py = pos[k][1];
      var isSit = sit.indexOf(k) >= 0;
      var sAlpha = 1;
      var hopping = 6 * Math.sin(Math.PI * e1);
      if (isSit) sAlpha = 1 - 0.75 * e2;
      var pop = ease(seg(t, 20 + k * 0.14, 21.3 + k * 0.14));
      var legsN = t < 6 ? 2 : (t < 13 ? 1 : (isSit ? 0 : 1));
      if (t < 13) animalLegs(ctx, px, py, legsN, sAlpha, '#9C845F');
      if (t >= 13 && !isSit && t < 20) animalLegs(ctx, px, py, 1, 1, t > 17 ? '#D95040' : '#9C845F');
      if (pop > 0.01) {
        if (k < 5) drawRabbit(ctx, px, py, sAlpha, pop);
        else drawChicken(ctx, px, py, 0.25 + 0.75 * pop, pop);
      }
      if (pop < 0.99) animalBase(ctx, px, py, sAlpha * (1 - pop), hopping);
      if (isSit && t > 13.8 && t < 19 && pop < 0.5) {
        txt(ctx, '坐下啦', px, py - 30, { size: 11, color: '#B98A4A', align: 'center', alpha: e2 });
      }
    }
    if (t > 17.2 && t < 20.5) {
      txt(ctx, '还站着的都是兔', pos[0][0], pos[0][1] - 34, { size: 11.5, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 17.2, 18) * (1 - seg(t, 19.5, 20.5)) });
    }

    /* 腿数条 */
    var cur = Math.round(26 - 13 * e1 - 8 * ease(seg(t, 13, 17)));
    var cap = t < 6 ? '数一数：26 条腿' : (t < 13 ? '每只抬起一半：÷2' : (t < 17 ? '每只再抬 1 条：−8' : '剩下的全是兔子的腿！'));
    txt(ctx, cap, 76, 392, { size: 14, weight: 700, color: t > 17 ? '#C24A38' : '#6B5A3F' });
    for (var li = 0; li < 26; li++) {
      if (li >= cur) continue;
      var lx = 76 + li * 13, red = t > 17 && li < 5;
      ctx.save();
      if (red) { ctx.shadowColor = 'rgba(217,80,64,.5)'; ctx.shadowBlur = 6; }
      line(ctx, lx, 408, lx, 426, red ? '#D95040' : '#9C845F', 3.5);
      ctx.restore();
    }
    txt(ctx, cur + ' 条', 428, 424, { size: 20, weight: 700, color: red ? '#C24A38' : '#6B5A3F' });

    /* 右侧算式卡 */
    card(ctx, 640, 108, 280, 212);
    txt(ctx, '抬腿法', 664, 138, { size: 12, color: '#8AA06B' });
    txt(ctx, '头 ＝ 8', 664, 168, { size: 18, weight: 700, color: '#5A6B4A', alpha: seg(t, 1.5, 3) });
    txt(ctx, '脚 ＝ 26', 664, 200, { size: 18, weight: 700, color: '#5A6B4A', alpha: seg(t, 2.5, 4) });
    txt(ctx, '26 ÷ 2 ＝ 13', 664, 236, { size: 18, weight: 700, color: '#3E7ABF', alpha: seg(t, 8.5, 10.5) });
    txt(ctx, '13 − 8 ＝ 5 → 兔 5 只', 664, 272, { size: 17, weight: 700, color: '#C24A38', alpha: seg(t, 15, 17) });
    txt(ctx, '8 − 5 ＝ 3 → 鸡 3 只', 664, 304, { size: 17, weight: 700, color: '#2F8F5B', alpha: seg(t, 21, 23) });

    /* 口诀 */
    card(ctx, 640, 340, 280, 132);
    txt(ctx, '口诀', 664, 368, { size: 11.5, color: '#8AA06B' });
    txt(ctx, '脚数 ÷ 2 − 头数 ＝ 兔', 664, 396, { size: 15.5, weight: 700, color: '#4E7A3A' });
    txt(ctx, '多出来的腿，都是兔子的', 664, 424, { size: 13, color: '#6B8A5C' });
    txt(ctx, '验算：5×4 ＋ 3×2 ＝ 26 ✓', 664, 454, { size: 13.5, weight: 600, color: '#7A8A5C', alpha: seg(t, 22, 24) });
  };
})();
