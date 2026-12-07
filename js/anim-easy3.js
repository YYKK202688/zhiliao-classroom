/* 小学篇追加：成语故事 / 一般现在时 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line;
  var card = A.card, circle = A.circle;

  /* ---------- 成语：画蛇添足 ---------- */
  window.DRAW.idiom = function (ctx, t) {
    bg(ctx, '#FFF9EF', '#F4E6D2');

    txt(ctx, '画蛇添足：多此一举，反而坏事', 44, 62, { size: 22, weight: 700, color: '#8A4E2E' });
    txt(ctx, '蛇本来就没有脚，添上脚反而输了那壶酒', 44, 90, { size: 13, color: '#A98164' });

    var rows = [
      { y: 166, who: '甲', p: ease(seg(t, 0, 6)), color: '#E8734A', feet: ease(seg(t, 9, 11)) },
      { y: 258, who: '乙', p: ease(seg(t, 3, 12)), color: '#3FA37C', feet: 0 },
      { y: 350, who: '丙', p: ease(seg(t, 5, 14)), color: '#4A7FE0', feet: 0 }
    ];

    // 酒壶
    var jugA = ease(seg(t, 0, 1));
    ctx.save();
    ctx.globalAlpha = jugA;
    var jx = t > 16 ? lerp(830, 660, ease(seg(t, 16, 18))) : 830;
    var jy = 252;
    ctx.shadowColor = 'rgba(150,100,60,.25)';
    ctx.shadowBlur = 14;
    rr(ctx, jx - 30, jy - 36, 60, 72, 18);
    ctx.fillStyle = '#C98650';
    ctx.fill();
    ctx.restore();
    txt(ctx, '酒', jx, jy + 8, { size: 24, weight: 700, color: '#FFF6E6', align: 'center' });
    txt(ctx, '奖', jx, jy - 48, { size: 12, color: '#A98164', align: 'center' });

    for (var i = 0; i < rows.length; i++) {
      var R = rows[i];
      var y = R.y;

      // 纸卷
      rr(ctx, 186, y - 34, 590, 68, 16);
      ctx.fillStyle = 'rgba(255,255,255,.72)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,170,135,.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 画师
      circle(ctx, 130, y, 25, R.color + '22', R.color, 2);
      txt(ctx, R.who, 130, y + 6, { size: 16, weight: 700, color: R.color, align: 'center' });

      // 蛇
      var len = 520 * R.p;
      if (len > 4) {
        ctx.save();
        ctx.strokeStyle = R.color;
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = R.color + '66';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        for (var s = 0; s <= 60 * R.p; s++) {
          var x = 208 + s * 8.6;
          var sy = y + Math.sin(s * 0.34) * 10;
          if (s === 0) ctx.moveTo(x, sy); else ctx.lineTo(x, sy);
        }
        ctx.stroke();
        ctx.restore();

        var hx = 208 + len;
        var hy = y + Math.sin((60 * R.p) * 0.34) * 10;
        circle(ctx, hx, hy, 9, R.color);
        circle(ctx, hx + 4, hy - 3, 1.8, '#FFFFFF');

        // 甲给蛇添脚
        if (R.feet > 0.01) {
          ctx.save();
          ctx.globalAlpha = R.feet;
          ctx.strokeStyle = '#B0562E';
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          for (var f = 0; f < 4; f++) {
            var fx = 300 + f * 92;
            var fy = y + Math.sin(((fx - 208) / 8.6) * 0.34) * 10;
            ctx.beginPath();
            ctx.moveTo(fx, fy + 2);
            ctx.lineTo(fx - 6, fy + 20);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(fx, fy + 2);
            ctx.lineTo(fx + 6, fy + 20);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
    }

    // 对话气泡
    var b1 = ease(seg(t, 9, 10)) * (1 - ease(seg(t, 16, 17)));
    if (b1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = b1;
      rr(ctx, 556, 112, 220, 40, 14);
      ctx.fillStyle = '#FFFDF9';
      ctx.fill();
      ctx.strokeStyle = '#E9B99D';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, '我还能给蛇添只脚！', 666, 138, { size: 13, color: '#B0562E', align: 'center' });
      ctx.restore();
    }
    var b2 = ease(seg(t, 17, 18)) * (1 - ease(seg(t, 23, 24)));
    if (b2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = b2;
      rr(ctx, 540, 204, 260, 40, 14);
      ctx.fillStyle = '#FFFDF9';
      ctx.fill();
      ctx.strokeStyle = '#A9D6BF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, '蛇没有脚，酒该我喝！', 670, 230, { size: 13, color: '#25735F', align: 'center' });
      ctx.restore();
    }

    // 寓意
    var ma = ease(seg(t, 20, 22));
    if (ma > 0.01) {
      ctx.save();
      ctx.globalAlpha = ma;
      card(ctx, 90, 410, 780, 100);
      txt(ctx, '寓意：多此一举，反而坏事', 118, 448, { size: 19, weight: 700, color: '#B0562E' });
      txt(ctx, '做事恰到好处就够了，额外添加不必要的部分，反而把事情弄糟。', 118, 482, { size: 13, color: '#7C6A5A' });
      ctx.restore();
    }
  };

  /* ---------- 一般现在时 ---------- */
  window.DRAW.simplePresent = function (ctx, t) {
    bg(ctx, '#F7FBFF', '#E6F0FB');

    txt(ctx, '一般现在时：三单动词要加 -s', 44, 62, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '表示经常做、习惯做的事；主语决定动词要不要变形', 44, 90, { size: 13, color: '#6B87A0' });

    // 左：两类主语
    card(ctx, 60, 126, 350, 150);
    txt(ctx, 'I / You / We / They', 84, 164, { size: 17, weight: 700, color: '#4A7FE0' });
    txt(ctx, '＋ 动词原形', 84, 204, { size: 19, weight: 700, color: '#3A4A5A' });
    txt(ctx, 'play　read　like', 84, 244, { size: 13, color: '#6B87A0' });

    var hot = ease(seg(t, 9, 11));
    ctx.save();
    ctx.shadowColor = hot > 0.3 ? 'rgba(232,115,74,.35)' : 'rgba(120,150,190,.14)';
    ctx.shadowBlur = hot > 0.3 ? 24 : 12;
    rr(ctx, 60, 296, 350, 176, 22);
    ctx.fillStyle = 'rgba(255,255,255,.95)';
    ctx.fill();
    ctx.restore();
    rr(ctx, 60, 296, 350, 176, 22);
    ctx.strokeStyle = hot > 0.3 ? 'rgba(232,115,74,.75)' : 'rgba(180,200,220,.6)';
    ctx.lineWidth = hot > 0.3 ? 2.5 : 1.5;
    ctx.stroke();
    txt(ctx, 'He / She / It', 84, 336, { size: 17, weight: 700, color: '#E8734A' });
    txt(ctx, '＋ 动词 -s / -es', 84, 378, { size: 19, weight: 700, color: '#3A4A5A' });
    txt(ctx, 'plays　reads　watches', 84, 420, { size: 13, color: '#C26740' });
    txt(ctx, '“三单”：第三人称单数', 84, 452, { size: 11.5, color: '#8FA3B5' });

    // 右：例句
    var rows = [
      { y: 180, sub: 'I', pre: 'play', suf: '', tail: ' football every day.', col: '#4A7FE0', at: 2 },
      { y: 286, sub: 'He', pre: 'play', suf: 's', tail: ' football every day.', col: '#E8734A', at: 11 },
      { y: 392, sub: 'She', pre: 'watch', suf: 'es', tail: ' TV every evening.', col: '#E8734A', at: 16 }
    ];

    for (var i = 0; i < rows.length; i++) {
      var R = rows[i];
      var show = ease(seg(t, R.at - 2, R.at - 0.5));
      if (show <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = show;
      txt(ctx, R.sub, 466, R.y, { size: 25, weight: 700, color: R.col });
      txt(ctx, R.pre, 540, R.y, { size: 25, weight: 600, color: '#3A4A5A' });

      var preW = 0;
      ctx.save();
      ctx.font = '600 25px ' + A.FAM;
      preW = ctx.measureText(R.pre).width;
      ctx.restore();

      var sa = ease(seg(t, R.at, R.at + 1));
      if (R.suf && sa > 0) {
        ctx.save();
        ctx.globalAlpha = show * sa;
        txt(ctx, R.suf, 540 + preW, R.y, { size: 25, weight: 700, color: '#E8734A' });
        ctx.restore();
        line(ctx, 540 + preW, R.y + 6, 540 + preW + (R.suf.length * 15), R.y + 6, 'rgba(232,115,74,.55)', 2);
      }
      var suffixW = R.suf ? R.suf.length * 15 : 0;
      txt(ctx, R.tail, 540 + preW + suffixW, R.y, { size: 25, weight: 600, color: '#3A4A5A' });
      ctx.restore();
    }

    // 否定与疑问
    var qa = ease(seg(t, 19, 21));
    if (qa > 0.01) {
      ctx.save();
      ctx.globalAlpha = qa;
      rr(ctx, 466, 452, 434, 62, 16);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(180,200,220,.6)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      txt(ctx, "否定：He doesn't play.", 490, 476, { size: 13.5, color: '#6B87A0' });
      txt(ctx, '疑问：Does he play?', 490, 500, { size: 13.5, color: '#6B87A0' });
      ctx.restore();
    }
  };
})();