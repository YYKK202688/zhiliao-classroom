/* 初中篇新增：比喻与拟人 / 现在完成时 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 比喻与拟人 ---------- */
  window.DRAW.rhetoric = function (ctx, t) {
    bg(ctx, '#FFF9F2', '#F1E8DB');

    txt(ctx, '比喻 vs 拟人：一个打比方，一个当人写', 44, 64, { size: 22, weight: 700, color: '#7C4E33' });
    txt(ctx, '先看画面，再看句子里的“标志词”', 44, 92, { size: 13, color: '#A98164' });

    var active = t < 14 ? 0 : t < 24 ? 1 : 2;

    function panelBg(x, y, w, h) {
      rr(ctx, x, y, w, h, 22);
      ctx.strokeStyle = 'rgba(180,140,110,.25)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    /* ----- 左：比喻 ----- */
    var lx = 24, ly = 108, lw = 444, lh = 400;
    ctx.save();
    rr(ctx, lx, ly, lw, lh, 22);
    ctx.clip();

    var ng = ctx.createLinearGradient(0, ly, 0, ly + lh);
    ng.addColorStop(0, '#14213B');
    ng.addColorStop(1, '#253A5A');
    ctx.fillStyle = ng;
    ctx.fillRect(lx, ly, lw, lh);

    for (var s = 0; s < 26; s++) {
      var sx = lx + 20 + ((s * 137) % (lw - 30));
      var sy = ly + 16 + ((s * 71) % 150);
      circle(ctx, sx, sy, s % 6 === 0 ? 1.8 : 1, 'rgba(255,246,214,' + (0.2 + 0.3 * Math.abs(Math.sin(t + s))) + ')');
    }

    // 月亮
    var mg = ctx.createRadialGradient(196, 262, 8, 196, 262, 62);
    mg.addColorStop(0, '#FFF9E4');
    mg.addColorStop(1, '#F4DEA6');
    ctx.save();
    ctx.shadowColor = 'rgba(255,240,190,.5)';
    ctx.shadowBlur = 30;
    circle(ctx, 196, 262, 52, mg);
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.4;
    circle(ctx, 178, 248, 7, '#E8D297');
    circle(ctx, 208, 278, 5, '#E8D297');
    ctx.restore();

    // 小船
    var bob = Math.sin(t * 1.1) * 3;
    ctx.save();
    ctx.translate(0, bob);
    ctx.strokeStyle = 'rgba(240,228,200,.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(210, 392);
    ctx.lineTo(232, 356);
    ctx.lineTo(232, 392);
    ctx.stroke();
    poly(ctx, [[240, 300], [240, 390], [286, 388]], 'rgba(255,247,225,.9)');
    ctx.beginPath();
    ctx.moveTo(196, 392);
    ctx.quadraticCurveTo(250, 374, 304, 392);
    ctx.quadraticCurveTo(250, 414, 196, 392);
    ctx.closePath();
    ctx.fillStyle = '#E9D3A4';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,248,226,.8)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // 水面
    for (var wv = 0; wv < 3; wv++) {
      ctx.beginPath();
      ctx.moveTo(150 + wv * 12, 420 + wv * 10);
      ctx.quadraticCurveTo(250, 408 + wv * 10, 350 - wv * 12, 420 + wv * 10);
      ctx.strokeStyle = 'rgba(200,225,245,.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // 虚线连接
    ctx.save();
    ctx.setLineDash([5, 6]);
    line(ctx, 210, 318, 236, 344, 'rgba(255,240,200,.4)', 1.5);
    ctx.restore();

    txt(ctx, '月亮', 44, 170, { size: 24, weight: 700, color: '#FFF6E0' });
    txt(ctx, '像', 148, 170, { size: 20, color: 'rgba(255,240,200,.65)' });
    txt(ctx, '一只小船', 192, 170, { size: 24, weight: 700, color: '#FFC58A' });

    txt(ctx, '本体', 196, 460, { size: 11, color: 'rgba(255,240,200,.55)', align: 'center' });
    txt(ctx, '喻体', 292, 460, { size: 11, color: 'rgba(255,200,140,.7)', align: 'center' });
    txt(ctx, '两者不同类，却有相似点', 246, 486, { size: 11.5, color: 'rgba(255,244,218,.6)', align: 'center' });

    ctx.restore();
    panelBg(lx, ly, lw, lh);

    /* ----- 右：拟人 ----- */
    var rx = 492, ry = 108, rw = 444, rh = 400;
    ctx.save();
    rr(ctx, rx, ry, rw, rh, 22);
    ctx.clip();

    var dg = ctx.createLinearGradient(0, ry, 0, ry + rh);
    dg.addColorStop(0, '#EAF7EF');
    dg.addColorStop(1, '#D3EBD9');
    ctx.fillStyle = dg;
    ctx.fillRect(rx, ry, rw, rh);

    // 云
    circle(ctx, 620, 200, 34, 'rgba(255,255,255,.6)');
    circle(ctx, 662, 192, 44, 'rgba(255,255,255,.55)');
    circle(ctx, 700, 206, 30, 'rgba(255,255,255,.5)');

    // 土壤
    ctx.beginPath();
    ctx.moveTo(rx, 430);
    for (var i = 0; i <= 20; i++) {
      ctx.lineTo(rx + i * (rw / 20), 430 + Math.sin(i * 1.3) * 3);
    }
    ctx.lineTo(rx + rw, ry + rh);
    ctx.lineTo(rx, ry + rh);
    ctx.closePath();
    ctx.fillStyle = '#C9B08A';
    ctx.fill();

    // 小草生长
    var g = ease(seg(t, 12, 20));
    var bx = 716, by = 432;
    var hh = 122 * g;
    var tipX = bx + Math.sin(t * 2) * 4 * g;

    ctx.strokeStyle = '#4E9E6B';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx - 14, by - hh * 0.55, tipX, by - hh);
    ctx.stroke();

    if (g > 0.25) {
      var ls = (g - 0.25) / 0.75;
      ctx.save();
      ctx.translate(bx - 10, by - hh * 0.55);
      ctx.rotate(-0.55);
      ctx.beginPath();
      ctx.ellipse(-26 * ls, 0, 32 * ls, 13 * ls, 0, 0, TAU);
      ctx.fillStyle = '#6BBE86';
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(bx + 8, by - hh * 0.42);
      ctx.rotate(0.5);
      ctx.beginPath();
      ctx.ellipse(24 * ls, 0, 30 * ls, 12 * ls, 0, 0, TAU);
      ctx.fillStyle = '#57AE77';
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(tipX, by - hh);
      ctx.rotate(-0.15);
      ctx.beginPath();
      ctx.ellipse(0, 0, 20 * ls, 10 * ls, 0, 0, TAU);
      ctx.fillStyle = '#7BCB94';
      ctx.fill();
      ctx.restore();
    }

    // “偷偷地”
    var ta = ease(seg(t, 15, 18));
    if (ta > 0) {
      ctx.save();
      ctx.globalAlpha = ta;
      txt(ctx, '偷偷地', 604, 352, { size: 14, weight: 600, color: '#2F8F7A', align: 'right' });
      for (var m = 0; m < 3; m++) {
        line(ctx, 616 + m * 10, 340 + m * 8, 640 + m * 10, 340 + m * 8, 'rgba(47,143,122,.35)', 2);
      }
      ctx.restore();
    }

    // 句子
    txt(ctx, '小草', 518, 170, { size: 21, weight: 700, color: '#2B3A31' });
    txt(ctx, '偷偷地', 590, 170, { size: 21, weight: 700, color: '#2F8F7A' });
    txt(ctx, '从土里', 690, 170, { size: 21, color: '#2B3A31' });
    txt(ctx, '钻', 780, 170, { size: 21, weight: 700, color: '#2F8F7A' });
    txt(ctx, '出来', 810, 170, { size: 21, color: '#2B3A31' });

    ctx.save();
    ctx.setLineDash([3, 4]);
    line(ctx, 588, 180, 660, 180, 'rgba(47,143,122,.4)', 1.5);
    line(ctx, 778, 180, 800, 180, 'rgba(47,143,122,.4)', 1.5);
    ctx.restore();

    txt(ctx, '把物当人写：偷偷地、钻', rx + rw / 2, 468, { size: 12, color: '#5C8874', align: 'center' });

    ctx.restore();
    panelBg(rx, ry, rw, rh);

    // 聚焦遮罩
    function dim(x, y, w, h) {
      ctx.save();
      rr(ctx, x, y, w, h, 22);
      ctx.fillStyle = 'rgba(250,246,238,.58)';
      ctx.fill();
      ctx.restore();
    }
    if (active === 0) dim(rx, ry, rw, rh);
    if (active === 1) dim(lx, ly, lw, lh);

    txt(ctx, active === 0 ? '比喻：用相似的东西打比方' : active === 1 ? '拟人：把物写得像人一样' : '比喻重“像”，拟人重“做人的动作”', 480, 532, {
      size: 13.5, color: '#8A6A52', align: 'center'
    });
  };

  /* ---------- 现在完成时 ---------- */
  window.DRAW.perfect = function (ctx, t) {
    bg(ctx, '#F6FBFF', '#E2EFF8');

    txt(ctx, '现在完成时：过去发生，影响现在', 44, 64, { size: 22, weight: 700, color: '#214E6B' });
    txt(ctx, 'have / has + 过去分词，重点不在“什么时候”，而在“现在怎样了”', 44, 92, { size: 13, color: '#6B8AA0' });

    // 例句卡
    card(ctx, 60, 112, 840, 106);
    var y = 164;
    var segs = [
      ['I ', '#2B2622'],
      ['have ', '#E8734A'],
      ['lost ', '#2F8F7A'],
      ['my key.', '#2B2622']
    ];
    var x = 92;
    ctx.save();
    ctx.font = '700 34px ' + A.FAM;
    segs.forEach(function (sg) {
      txt(ctx, sg[0], x, y, { size: 34, weight: 700, color: sg[1] });
      x += ctx.measureText(sg[0]).width;
    });
    ctx.restore();
    txt(ctx, 'have / has ＋ 过去分词（lost 是 lose 的过去分词）', 92, 200, { size: 12.5, color: '#6B8AA0' });

    // 时间轴
    var ty = 350, tx0 = 110, tx1 = 880, nowX = 690;
    line(ctx, tx0, ty, tx1, ty, 'rgba(90,120,150,.35)', 2);
    ctx.save();
    ctx.strokeStyle = 'rgba(90,120,150,.14)';
    ctx.lineWidth = 2;
    ctx.setLineDash([2, 7]);
    line(ctx, nowX + 4, ty, tx1, ty, 'rgba(90,120,150,.18)', 2);
    ctx.restore();

    txt(ctx, '过去', tx0, ty + 26, { size: 12, color: '#8FA3B5' });
    txt(ctx, '现在', nowX, ty + 26, { size: 12, color: '#C26740', align: 'center' });
    txt(ctx, '将来', tx1, ty + 26, { size: 12, color: '#B9C7D2', align: 'right' });

    line(ctx, nowX, ty - 92, nowX, ty + 12, 'rgba(232,115,74,.55)', 2, [5, 5]);

    // 事件
    var ev = ease(seg(t, 5, 8));
    var ex = 300;
    if (ev > 0.01) {
      ctx.save();
      ctx.globalAlpha = ev;
      circle(ctx, ex, ty, 9, '#E8734A', '#FFF8F2', 3);
      txt(ctx, 'lost my key', ex, ty - 40, { size: 14, weight: 600, color: '#C26740', align: 'center' });
      txt(ctx, '过去发生', ex, ty + 40, { size: 11, color: '#8FA3B5', align: 'center' });
      ctx.restore();
    }

    // 影响到现在的箭头
    var ap = ease(seg(t, 8, 15));
    if (ap > 0) {
      var ax = lerp(ex, nowX, ap);
      ctx.save();
      ctx.shadowColor = 'rgba(232,115,74,.4)';
      ctx.shadowBlur = 12;
      arrow(ctx, ex, ty, ax, ty, 'rgba(232,115,74,.8)', 3, 12);
      ctx.restore();
      for (var d = 0; d < 3; d++) {
        var pr = ((t * 0.6 + d / 3) % 1 + 1) % 1;
        if (pr * ap < ap) {
          ctx.save();
          ctx.globalAlpha = 0.5;
          circle(ctx, lerp(ex, ax, pr), ty, 3.5, '#F2A25E');
          ctx.restore();
        }
      }
    }

    // 结果卡
    var ra = ease(seg(t, 15, 18));
    if (ra > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra;
      card(ctx, 716, 224, 214, 96);
      txt(ctx, '现在：门打不开', 736, 260, { size: 15, weight: 700, color: '#C26740' });
      txt(ctx, '（钥匙丢了的结果）', 736, 288, { size: 11.5, color: '#8A7A6A' });
      line(ctx, nowX, 300, nowX, ty - 100, 'rgba(232,115,74,.25)', 1.5, [4, 5]);
      ctx.restore();
    }

    // 对比
    var ca = ease(seg(t, 19, 21));
    if (ca > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca;
      txt(ctx, 'I lost my key yesterday.', 92, 444, { size: 16, color: '#8FA3B5' });
      txt(ctx, '一般过去时 · 只交代过去发生的事', 430, 444, { size: 11.5, color: '#A9BBC8' });

      txt(ctx, 'I have lost my key.', 92, 482, { size: 16, weight: 700, color: '#214E6B' });
      txt(ctx, '现在完成时 · 强调对现在的影响', 430, 482, { size: 11.5, color: '#C26740' });
      ctx.restore();
    }
  };
})();