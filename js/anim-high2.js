/* 高中篇新增：文言虚词「之」 / 定语从句 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line;
  var card = A.card, circle = A.circle;

  /* ---------- 文言虚词「之」 ---------- */
  var ZHI = [
    { x: 64, y: 108, tag: '① 助词 · 的', ex: '水陆草木之花', src: '《爱莲说》', color: '#E8734A', t0: 4 },
    { x: 596, y: 108, tag: '② 代词 · 他 / 它', ex: '下车引之', src: '《陈太丘与友期行》', color: '#3FA37C', t0: 9 },
    { x: 64, y: 348, tag: '③ 动词 · 到、往', ex: '送孟浩然之广陵', src: '《黄鹤楼送孟浩然之广陵》', color: '#4A7FE0', t0: 14 },
    { x: 596, y: 348, tag: '④ 助词 · 取消句子独立性', ex: '予独爱莲之出淤泥而不染', src: '《爱莲说》', color: '#8A6FD1', t0: 19 }
  ];

  function quadPoint(a, c, b, pr) {
    var u = 1 - pr;
    return [
      u * u * a[0] + 2 * u * pr * c[0] + pr * pr * b[0],
      u * u * a[1] + 2 * u * pr * c[1] + pr * pr * b[1]
    ];
  }

  window.DRAW.zhi = function (ctx, t) {
    bg(ctx, '#FFFBF5', '#F3E9DA');

    txt(ctx, '文言虚词「之」：一个字的四种身份', 44, 62, { size: 22, weight: 700, color: '#7C4E33' });
    txt(ctx, '先看它前后的词，再代入句意判断', 44, 90, { size: 13, color: '#A98164' });

    var cx = 480, cy = 270;

    // 连线
    for (var i = 0; i < 4; i++) {
      var C = ZHI[i];
      var target = [C.x < cx ? C.x + 300 : C.x, C.y < cy ? C.y + 132 : C.y];
      var ctrl = [ (cx + target[0]) / 2, (cy + target[1]) / 2 + (C.y < cy ? -26 : 26) ];
      var pr = ease(seg(t, C.t0 - 0.8, C.t0 + 0.5));
      if (pr <= 0) continue;

      ctx.save();
      ctx.strokeStyle = C.color + '66';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 7]);
      ctx.beginPath();
      var steps = 26;
      for (var s = 0; s <= steps * pr; s++) {
        var pnt = quadPoint([cx, cy], ctrl, target, s / steps);
        if (s === 0) ctx.moveTo(pnt[0], pnt[1]);
        else ctx.lineTo(pnt[0], pnt[1]);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 中心
    var pulse = 1 + 0.04 * Math.sin(t * 2.2);
    ctx.save();
    ctx.shadowColor = 'rgba(232,115,74,.35)';
    ctx.shadowBlur = 30;
    circle(ctx, cx, cy, 64 * pulse, '#FFFDF9', '#E8734A', 2);
    ctx.restore();
    txt(ctx, '之', cx, cy + 18, { size: 54, weight: 700, color: '#B0562E', align: 'center' });
    txt(ctx, '文言虚词', cx, cy + 100, { size: 11.5, color: '#A08B78', align: 'center' });

    // 四张卡片
    for (var k = 0; k < 4; k++) {
      var D = ZHI[k];
      var ap = ease(seg(t, D.t0, D.t0 + 1.1));
      if (ap <= 0.01) continue;
      var activeCard = t >= D.t0 && (k === 3 || t < ZHI[k + 1].t0);

      ctx.save();
      ctx.globalAlpha = ap;
      ctx.shadowColor = activeCard ? D.color + '44' : 'rgba(120,80,50,.10)';
      ctx.shadowBlur = activeCard ? 26 : 16;
      ctx.shadowOffsetY = 8;
      rr(ctx, D.x, D.y, 300, 132, 18);
      ctx.fillStyle = activeCard ? '#FFFDF9' : 'rgba(255,253,249,.82)';
      ctx.fill();
      ctx.restore();

      rr(ctx, D.x, D.y, 300, 132, 18);
      ctx.strokeStyle = activeCard ? D.color + 'AA' : 'rgba(200,175,150,.35)';
      ctx.lineWidth = activeCard ? 2.5 : 1.2;
      ctx.stroke();

      // 标签
      var tw = 0;
      ctx.save();
      ctx.font = '700 12px ' + FAM;
      tw = ctx.measureText(D.tag).width;
      ctx.restore();
      rr(ctx, D.x + 16, D.y + 14, tw + 20, 24, 12);
      ctx.fillStyle = D.color + '1f';
      ctx.fill();
      txt(ctx, D.tag, D.x + 26, D.y + 31, { size: 12, weight: 700, color: D.color });

      // 例句（突出「之」）
      var ex = D.ex;
      var idx = ex.indexOf('之');
      var pre = ex.slice(0, idx), post = ex.slice(idx + 1);
      ctx.save();
      ctx.font = '600 16px ' + FAM;
      var wPre = ctx.measureText(pre).width;
      var wZhi = ctx.measureText('之').width;
      ctx.restore();

      var exY = D.y + 84;
      txt(ctx, pre, D.x + 18, exY, { size: 16, weight: 600, color: '#4A4038' });
      txt(ctx, '之', D.x + 18 + wPre, exY, { size: 17, weight: 700, color: D.color });
      txt(ctx, post, D.x + 18 + wPre + wZhi, exY, { size: 16, weight: 600, color: '#4A4038' });

      var ux = D.x + 18 + wPre;
      line(ctx, ux, exY + 6, ux + wZhi, exY + 6, D.color + '99', 2);

      txt(ctx, D.src, D.x + 18, D.y + 114, { size: 10.5, color: '#A08B78' });
    }
  };

  /* ---------- 定语从句 ---------- */
  window.DRAW.relative = function (ctx, t) {
    bg(ctx, '#F9FBFF', '#E8F0FC');

    txt(ctx, '定语从句：把两句话合成一句', 44, 62, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, 'who 指人，在从句中作主语；先行词就是被修饰的那个名词', 44, 90, { size: 13, color: '#6B87A0' });

    var size = 30, weight = 600;
    function mw(s) {
      ctx.save();
      ctx.font = weight + ' ' + size + 'px ' + FAM;
      var w = ctx.measureText(s).width;
      ctx.restore();
      return w;
    }

    var boy = 'The boy', rest = ' is my brother.', he = 'He', who = 'who', pred = ' is playing football';
    var wBoy = mw(boy), wRest = mw(rest), wHe = mw(he), wWho = mw(who), wPred = mw(pred);

    var x0 = 96, yMain = 258, ySecond = 344;
    var restInit = x0 + wBoy + 12;
    var predInit = x0 + wHe + 14;
    var whoX = x0 + wBoy + 12;
    var predX = whoX + wWho + 8;
    var restX = predX + wPred + 8;

    var m = ease(seg(t, 6, 13));
    var show = ease(seg(t, 0.5, 2));

    // 原始句淡入
    ctx.save();
    ctx.globalAlpha = show;
    txt(ctx, boy, x0, yMain, { size: size, weight: weight, color: '#2F8F7A' });
    txt(ctx, rest, lerp(restInit, restX, m), yMain, { size: size, weight: weight, color: '#2B2622' });
    txt(ctx, pred, lerp(predInit, predX, m), lerp(ySecond, yMain, m), { size: size, weight: weight, color: '#2B2622' });
    ctx.restore();

    // 两个句子的小标签
    if (t < 8) {
      ctx.save();
      ctx.globalAlpha = ease(seg(t, 1, 2.5)) * (1 - ease(seg(t, 6, 7.5)));
      txt(ctx, '① 主句', x0, yMain - 40, { size: 11, color: '#8FA3B5' });
      txt(ctx, '② 另一句：He 指的就是 The boy', x0, ySecond - 40, { size: 11, color: '#8FA3B5' });
      ctx.restore();
    }

    // He 变 who 的小卡
    var chipW = lerp(wHe + 16, wWho + 16, m);
    var chipX = lerp(x0 - 8, whoX - 8, m);
    var chipY = lerp(ySecond - 34, yMain - 34, m);
    ctx.save();
    ctx.globalAlpha = show;
    ctx.shadowColor = 'rgba(232,115,74,.35)';
    ctx.shadowBlur = 18;
    rr(ctx, chipX, chipY, chipW, 44, 12);
    ctx.fillStyle = '#FFF1E6';
    ctx.fill();
    ctx.restore();
    rr(ctx, chipX, chipY, chipW, 44, 12);
    ctx.strokeStyle = 'rgba(232,115,74,.6)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    txt(ctx, m > 0.5 ? who : he, m > 0.5 ? whoX : x0, m > 0.5 ? yMain : ySecond, {
      size: size, weight: 700, color: '#C26740'
    });

    // 合并瞬间的星光
    if (m > 0.15 && m < 0.95) {
      for (var s = 0; s < 8; s++) {
        var ang = (s / 8) * TAU + t * 1.5;
        var rad = 34 + 20 * Math.sin(t * 3 + s);
        ctx.save();
        ctx.globalAlpha = 0.5 * Math.sin(m * Math.PI);
        circle(ctx, chipX + chipW / 2 + Math.cos(ang) * rad, chipY + 22 + Math.sin(ang) * rad, 2.2, '#F2A25E');
        ctx.restore();
      }
    }

    // 合并后的关系与标签
    var la = ease(seg(t, 13, 15));
    if (la > 0.01) {
      ctx.save();
      ctx.globalAlpha = la;
      line(ctx, x0, yMain + 12, x0 + wBoy, yMain + 12, '#2F8F7A', 2.5);
      line(ctx, whoX, yMain + 12, whoX + wWho, yMain + 12, '#E8734A', 2.5);
      line(ctx, predX + 2, yMain + 12, predX + wPred, yMain + 12, 'rgba(74,127,224,.7)', 2, [5, 4]);

      txt(ctx, '先行词', x0 + wBoy / 2, yMain + 36, { size: 11.5, color: '#2F8F7A', align: 'center' });
      txt(ctx, '关系代词', whoX + wWho / 2, yMain + 36, { size: 11.5, color: '#C26740', align: 'center' });
      txt(ctx, '定语从句', predX + wPred / 2, yMain + 36, { size: 11.5, color: '#4A7FE0', align: 'center' });
      ctx.restore();
    }

    // 其他关系词
    var aa = ease(seg(t, 19, 21));
    if (aa > 0.01) {
      ctx.save();
      ctx.globalAlpha = aa;
      card(ctx, 80, 372, 800, 118);
      txt(ctx, '换成别的说法', 104, 404, { size: 13, weight: 700, color: '#244A72' });
      txt(ctx, '指物用 which / that：The book which I read is interesting.', 104, 438, {
        size: 14.5, color: '#3A4A5A'
      });
      txt(ctx, '关系词在从句中作宾语时，可以省略：The book (that) I read is interesting.', 104, 468, {
        size: 13, color: '#6B87A0'
      });
      ctx.restore();
    }

    var ra = ease(seg(t, 21, 23));
    if (ra > 0.01) {
      txt(ctx, '一句话检查：从句缺主语 → 用 who / which / that；缺宾语 → 可以省略', 480, 522, {
        size: 12.5, color: '#6B87A0', align: 'center', alpha: ra
      });
    }
  };
})();