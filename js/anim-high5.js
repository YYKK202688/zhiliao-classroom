/* 高中篇追加：虚拟语气 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line;
  var card = A.card, circle = A.circle;

  function partsDraw(ctx, parts, x, y, size, startT, t) {
    ctx.save();
    ctx.font = '700 ' + size + 'px ' + FAM;
    var cx = x;
    parts.forEach(function (pt, i) {
      var a = seg(t, startT + i * 0.16, startT + i * 0.16 + 0.4);
      var w = ctx.measureText(pt.s).width;
      if (pt.hi && a > 0.01) {
        ctx.save();
        ctx.globalAlpha = a;
        rr(ctx, cx - 5, y - size - 4, w + 10, size + 11, 7);
        ctx.fillStyle = 'rgba(232,115,74,.16)';
        ctx.fill();
        ctx.restore();
      }
      txt(ctx, pt.s, cx, y, { size: size, weight: 700, color: pt.hi ? '#B0562E' : '#3A3550', alpha: a });
      cx += w;
    });
    ctx.restore();
  }

  window.DRAW.subjunctive = function (ctx, t) {
    bg(ctx, '#F7F5FB', '#EAE4F3');

    txt(ctx, '虚拟语气：与事实相反的假设', 44, 60, { size: 22, weight: 700, color: '#3F3670' });
    txt(ctx, '假设不成立时，动词就“往后退一格”', 44, 88, { size: 13.5, color: '#7B72A3' });

    /* 左侧时间台阶 */
    line(ctx, 112, 130, 112, 430, 'rgba(120,100,160,.35)', 2);
    var RAIL = [['现在', 167], ['过去', 287], ['过去完成', 407]];
    RAIL.forEach(function (r, ri) {
      circle(ctx, 112, r[1], 5, '#8A80B0', null, 0);
      txt(ctx, r[0], 102, r[1] + 4, { size: 11, color: '#7B72A3', align: 'right' });
    });

    var CARDS = [
      {
        y: 112, t0: 2, color: '#2F7FB5',
        tag: '与现在事实相反',
        formula: 'If ＋ 过去式（be 一律用 were），主句 would ＋ 动词原形',
        parts: [{ s: 'If I ' }, { s: 'were', hi: 1 }, { s: ' you, I ' }, { s: 'would', hi: 1 }, { s: ' work harder.' }],
        note: '事实：我不是你'
      },
      {
        y: 232, t0: 9, color: '#7A5BC7',
        tag: '与过去事实相反',
        formula: 'If ＋ had done，主句 would have done',
        parts: [{ s: 'If I ' }, { s: 'had studied', hi: 1 }, { s: ', I ' }, { s: 'would have passed', hi: 1 }, { s: '.' }],
        note: '事实：我没好好学'
      },
      {
        y: 352, t0: 16, color: '#C0703A',
        tag: '与将来事实相反',
        formula: 'If ＋ were to do / should do，主句 would do',
        parts: [{ s: 'If it ' }, { s: 'should rain', hi: 1 }, { s: ', we ' }, { s: 'would stay', hi: 1 }, { s: ' home.' }],
        note: '事实：明天大概率不下雨'
      }
    ];

    CARDS.forEach(function (c) {
      var a = ease(seg(t, c.t0 - 0.7, c.t0 + 0.3));
      if (a <= 0.01) return;
      var dy = (1 - a) * 24;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.translate(0, dy);
      card(ctx, 130, c.y, 790, 110);
      /* 标签 */
      rr(ctx, 150, c.y + 12, 128, 24, 12);
      ctx.fillStyle = c.color + '22';
      ctx.fill();
      ctx.strokeStyle = c.color + '66';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, c.tag, 162, c.y + 29, { size: 11.5, weight: 700, color: c.color });
      txt(ctx, '｜ ' + c.note, 292, c.y + 29, { size: 11.5, color: '#9A92B8' });
      /* 公式 */
      txt(ctx, c.formula, 152, c.y + 60, { size: 12.5, color: '#6B6288', alpha: seg(t, c.t0 + 0.4, c.t0 + 1.2) });
      /* 例句 */
      partsDraw(ctx, c.parts, 152, c.y + 92, 15.5, c.t0 + 1, t);
      ctx.restore();
    });

    /* 口诀 */
    var ka = seg(t, 22.5, 23.7);
    if (ka > 0.01) {
      ctx.save();
      ctx.globalAlpha = ka;
      rr(ctx, 130, 478, 790, 50, 16);
      ctx.fillStyle = 'rgba(255,253,250,.97)';
      ctx.fill();
      ctx.strokeStyle = '#B9A6E0';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, '口诀：', 152, 510, { size: 13, weight: 700, color: '#7A5BC7' });
      txt(ctx, '现在→过去｜过去→过去完成｜将来→were to / should（be 都用 were）', 196, 510, { size: 13, weight: 700, color: '#3F3670' });
      ctx.restore();
    }
  };
})();