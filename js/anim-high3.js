/* 高中篇追加：议论文论证 / 过去完成时 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle;

  /* ---------- 议论文三大论证方法 ---------- */
  window.DRAW.argument = function (ctx, t) {
    bg(ctx, '#FFFBF5', '#F2E8DA');

    txt(ctx, '议论文三招：举例、对比、比喻', 44, 60, { size: 22, weight: 700, color: '#7C4E33' });
    txt(ctx, '论点：坚持能成就梦想', 44, 88, { size: 13, color: '#A98164' });

    card(ctx, 60, 104, 840, 48, 'rgba(255,255,255,.92)');
    txt(ctx, '中心论点：坚持能成就梦想', 84, 136, { size: 18, weight: 700, color: '#B0562E' });

    var cards = [
      { x: 60, title: '举例论证', color: '#E8734A', from: 4, to: 11 },
      { x: 350, title: '对比论证', color: '#2F8F7A', from: 10, to: 17 },
      { x: 640, title: '比喻论证', color: '#4A7FE0', from: 16, to: 23 }
    ];

    for (var i = 0; i < cards.length; i++) {
      var C = cards[i];
      var ap = ease(seg(t, C.from - 1, C.from + 0.4));
      if (ap <= 0.01) continue;
      var active = t >= C.from && t < C.to;

      ctx.save();
      ctx.globalAlpha = ap;
      ctx.shadowColor = active ? C.color + '55' : 'rgba(120,80,50,.10)';
      ctx.shadowBlur = active ? 28 : 14;
      ctx.shadowOffsetY = 8;
      rr(ctx, C.x, 170, 260, 300, 20);
      ctx.fillStyle = active ? '#FFFDF9' : 'rgba(255,253,249,.85)';
      ctx.fill();
      ctx.restore();

      rr(ctx, C.x, 170, 260, 300, 20);
      ctx.strokeStyle = active ? C.color + 'AA' : 'rgba(200,175,150,.4)';
      ctx.lineWidth = active ? 2.5 : 1.2;
      ctx.stroke();

      // 标签
      rr(ctx, C.x + 18, 190, 96, 26, 13);
      ctx.fillStyle = C.color + '1f';
      ctx.fill();
      txt(ctx, C.title, C.x + 66, 208, { size: 13, weight: 700, color: C.color, align: 'center' });

      if (i === 0) {
        var names = ['爱迪生', '袁隆平', '屠呦呦'];
        for (var n = 0; n < 3; n++) {
          var nx = C.x + 54 + n * 78;
          circle(ctx, nx, 272, 22, C.color + '22', C.color, 2);
          txt(ctx, String(n + 1), nx, 278, { size: 14, weight: 700, color: C.color, align: 'center' });
          txt(ctx, names[n], nx, 314, { size: 11, color: '#7C6A5A', align: 'center' });
        }
        txt(ctx, '用典型事实说话', C.x + 130, 372, { size: 14, weight: 600, color: '#6B6157', align: 'center' });
        txt(ctx, '事实胜于雄辩', C.x + 130, 404, { size: 12, color: '#A08B78', align: 'center' });
      } else if (i === 1) {
        arrow(ctx, C.x + 76, 380, C.x + 76, 268, '#2F8F7A', 4, 12);
        arrow(ctx, C.x + 182, 268, C.x + 182, 380, '#E8734A', 4, 12);
        txt(ctx, '坚持', C.x + 76, 252, { size: 14, weight: 700, color: '#2F8F7A', align: 'center' });
        txt(ctx, '放弃', C.x + 182, 252, { size: 14, weight: 700, color: '#E8734A', align: 'center' });
        txt(ctx, '成功', C.x + 76, 408, { size: 12, color: '#2F8F7A', align: 'center' });
        txt(ctx, '半途而废', C.x + 182, 408, { size: 12, color: '#E8734A', align: 'center' });
      } else {
        // 水滴与石头
        var drip = 268 + Math.abs(Math.sin(t * 2.2)) * 18;
        ctx.save();
        ctx.globalAlpha = ap;
        ctx.beginPath();
        ctx.moveTo(C.x + 130, drip - 18);
        ctx.bezierCurveTo(C.x + 130, drip - 6, C.x + 112, drip + 6, C.x + 112, drip + 16);
        ctx.arc(C.x + 130, drip + 6, 18, Math.PI * 0.75, Math.PI * 0.25);
        ctx.bezierCurveTo(C.x + 148, drip - 6, C.x + 130, drip - 6, C.x + 130, drip - 18);
        ctx.fillStyle = 'rgba(74,127,224,.55)';
        ctx.fill();
        ctx.restore();

        ctx.beginPath();
        ctx.ellipse(C.x + 130, 368, 74, 22, 0, 0, TAU);
        ctx.fillStyle = 'rgba(150,140,130,.55)';
        ctx.fill();
        circle(ctx, C.x + 130, 364, 6, '#FFFBF5');
        txt(ctx, '滴水穿石', C.x + 130, 420, { size: 14, weight: 700, color: '#4A7FE0', align: 'center' });
      }
    }

    var sa = ease(seg(t, 22, 24));
    if (sa > 0.01) {
      ctx.save();
      ctx.globalAlpha = sa;
      txt(ctx, '三种方法常常配合：事实让人信服，对比让人警醒，比喻让人明白', 480, 508, {
        size: 13.5, color: '#7C6A5A', align: 'center'
      });
      ctx.restore();
    }
  };

  /* ---------- 过去完成时 ---------- */
  window.DRAW.pastPerfect = function (ctx, t) {
    bg(ctx, '#F6FBFF', '#E1EDF8');

    txt(ctx, '过去完成时：在过去之前完成的事', 44, 62, { size: 22, weight: 700, color: '#214E6B' });
    txt(ctx, 'had + 过去分词；“过去的过去”用 had done 才说得清', 44, 90, { size: 13, color: '#6B8AA0' });

    // 例句
    card(ctx, 60, 110, 840, 108);
    var parts = [
      ['By the time I ', '#3A4A5A'],
      ['arrived', '#4A7FE0'],
      [', the train ', '#3A4A5A'],
      ['had left', '#E8734A'],
      ['.', '#3A4A5A']
    ];
    var x = 92;
    ctx.save();
    ctx.font = '700 30px ' + FAM;
    parts.forEach(function (pt) {
      txt(ctx, pt[0], x, 164, { size: 30, weight: 700, color: pt[1] });
      x += ctx.measureText(pt[0]).width;
    });
    ctx.restore();
    txt(ctx, 'arrived 是过去；had left 发生在它之前 —— 过去的过去', 92, 200, { size: 12.5, color: '#6B8AA0' });

    // 时间轴
    var ty = 350, x0 = 110, x1 = 880, t1 = 260, t2 = 560, nowX = 820;
    line(ctx, x0, ty, x1, ty, 'rgba(90,120,150,.35)', 2);
    ctx.save();
    ctx.setLineDash([2, 7]);
    line(ctx, nowX, ty, x1, ty, 'rgba(90,120,150,.16)', 2);
    ctx.restore();

    txt(ctx, '更早的过去', x0, ty + 26, { size: 11.5, color: '#8FA3B5' });
    txt(ctx, '现在', nowX, ty + 26, { size: 11.5, color: '#8FA3B5', align: 'center' });

    var e1 = ease(seg(t, 4, 6));
    var e2 = ease(seg(t, 7, 9));
    if (e1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e1;
      circle(ctx, t1, ty, 9, '#E8734A', '#FFF8F2', 3);
      txt(ctx, 'train left', t1, ty - 38, { size: 13.5, weight: 600, color: '#C26740', align: 'center' });
      txt(ctx, 'had left（先发生）', t1, ty + 42, { size: 11, color: '#C26740', align: 'center' });
      ctx.restore();
    }
    if (e2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = e2;
      circle(ctx, t2, ty, 9, '#4A7FE0', '#FFF8F2', 3);
      txt(ctx, 'I arrived', t2, ty - 38, { size: 13.5, weight: 600, color: '#4A7FE0', align: 'center' });
      txt(ctx, 'arrived（后发生）', t2, ty + 42, { size: 11, color: '#4A7FE0', align: 'center' });
      ctx.restore();
    }

    var ap = ease(seg(t, 9, 14));
    if (ap > 0) {
      ctx.save();
      ctx.shadowColor = 'rgba(232,115,74,.35)';
      ctx.shadowBlur = 12;
      arrow(ctx, t1, ty, lerp(t1, t2, ap), ty, 'rgba(232,115,74,.8)', 2.5, 11);
      ctx.restore();
    }

    var bp = ease(seg(t, 14, 16));
    if (bp > 0.01) {
      ctx.save();
      ctx.globalAlpha = bp;
      line(ctx, t1, 280, t2, 280, 'rgba(47,143,122,.55)', 1.5);
      line(ctx, t1, 274, t1, 286, 'rgba(47,143,122,.55)', 1.5);
      line(ctx, t2, 274, t2, 286, 'rgba(47,143,122,.55)', 1.5);
      txt(ctx, '过去的过去', (t1 + t2) / 2, 268, { size: 12.5, weight: 600, color: '#2F8F7A', align: 'center' });
      ctx.restore();
    }

    // 对比
    var ca = ease(seg(t, 18, 20));
    if (ca > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca;
      txt(ctx, 'The train had left before I arrived.', 92, 444, { size: 16, weight: 700, color: '#214E6B' });
      txt(ctx, '先发生的事用 had done，时间关系更清楚', 500, 444, { size: 11.5, color: '#C26740' });

      txt(ctx, 'The train left, and then I arrived.', 92, 482, { size: 16, color: '#8FA3B5' });
      txt(ctx, '两个一般过去时，按先后顺序平铺直叙', 500, 482, { size: 11.5, color: '#A9BBC8' });
      ctx.restore();
    }

    var qa = ease(seg(t, 22, 24));
    if (qa > 0.01) {
      txt(ctx, '常见搭配：by the time / before / after / when', 480, 520, {
        size: 12.5, color: '#6B87A0', align: 'center', alpha: qa
      });
    }
  };
})();