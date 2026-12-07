/* 小学语文：拼音分类 / 笔顺笔画 / 量词 / 比喻拟人（小学版）/ 看图写话 / 排序与病句 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function chip2(ctx, s, x, y, w, h, fill, border, color, size, alpha) {
    if (alpha == null) alpha = 1;
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, w, h, 7);
    ctx.fillStyle = fill;
    ctx.fill();
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1.4; ctx.stroke(); }
    ctx.restore();
    txt(ctx, s, x + w / 2, y + h / 2 + size * 0.36, { size: size, weight: 700, color: color, align: 'center', alpha: alpha });
  }

  /* ---------- 1. 拼音：声母、韵母、整体认读 ---------- */
  window.DRAW.pinyin = function (ctx, t, p) {
    bg(ctx, '#FFFBF3', '#FBEACF');
    txt(ctx, '拼音三大家族：声母、韵母、整体认读', 44, 56, { size: 21, weight: 700, color: '#8A5322' });
    txt(ctx, '声母开头，韵母收尾；有的音节不用拼，要整体记', 44, 82, { size: 12.5, color: '#A8895F' });

    var SM = ['b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j',
      'q', 'x', 'zh', 'ch', 'sh', 'r', 'z', 'c', 's', 'y', 'w'];
    var YM = ['a', 'o', 'e', 'i', 'u', 'ü', 'ai', 'ei', 'ui', 'ao', 'ou', 'iu',
      'ie', 'üe', 'er', 'an', 'en', 'in', 'un', 'ün', 'ang', 'eng', 'ing', 'ong'];
    var ZT = ['zhi', 'chi', 'shi', 'ri', 'zi', 'ci', 'si', 'yi',
      'wu', 'yu', 'ye', 'yue', 'yuan', 'yin', 'yun', 'ying'];

    function row(list, y, fill, border, color, t0, hl) {
      var x = 168;
      list.forEach(function (s, i) {
        var ap = seg(t, t0 + i * 0.06, t0 + 0.5 + i * 0.06);
        var a = hl ? (0.65 + 0.35 * Math.sin(t * 2.5)) : ap;
        chip2(ctx, s, x, y, 42, 28, fill, border, color, 13, a);
        x += 48;
        if (i === 11) { x = 168; y += 34; }
      });
    }

    txt(ctx, '声母 23', 58, 128, { size: 13.5, weight: 700, color: '#C26740', alpha: seg(t, 1, 1.8) });
    row(SM.slice(0, 12), 108, 'rgba(240,170,110,.28)', 'rgba(194,103,64,.55)', '#9A4E1A', 1.6, false);
    row(SM.slice(12), 142, 'rgba(240,170,110,.28)', 'rgba(194,103,64,.55)', '#9A4E1A', 2.4, false);

    txt(ctx, '韵母 24', 58, 198, { size: 13.5, weight: 700, color: '#2F7B6E', alpha: seg(t, 5, 5.8) });
    row(YM.slice(0, 12), 178, 'rgba(120,200,180,.26)', 'rgba(47,123,110,.55)', '#1F5F56', 5.6, false);
    row(YM.slice(12), 212, 'rgba(120,200,180,.26)', 'rgba(47,123,110,.55)', '#1F5F56', 6.2, false);

    var hl = t > 20;
    txt(ctx, '整体认读 16', 58, 268, { size: 13.5, weight: 700, color: '#6B4AA0', alpha: seg(t, 9, 9.8) });
    row(ZT.slice(0, 8), 248, 'rgba(170,150,225,.28)', 'rgba(107,74,160,.55)', '#513A85', 9.6, hl);
    row(ZT.slice(8), 282, 'rgba(170,150,225,.28)', 'rgba(107,74,160,.55)', '#513A85', 10.2, hl);

    /* 拼读演示 */
    var d1 = seg(t, 12.6, 13.6);
    if (d1 > 0.01) {
      card(ctx, 90, 330, 780, 108, 'rgba(255,255,255,.95)');
      txt(ctx, '拼读：声母 ＋ 韵母', 116, 360, { size: 12.5, weight: 700, color: '#8A5322', alpha: d1 });
      chip2(ctx, 'm', 300, 350, 52, 42, 'rgba(240,170,110,.32)', 'rgba(194,103,64,.75)', '#9A4E1A', 22, seg(t, 13.4, 14.2));
      txt(ctx, '声母', 326, 424, { size: 11, color: '#C26740', align: 'center', alpha: seg(t, 13.8, 14.6) });
      txt(ctx, '＋', 372, 382, { size: 24, weight: 700, color: '#A8895F', alpha: seg(t, 13.8, 14.4) });
      chip2(ctx, 'ā', 404, 350, 52, 42, 'rgba(120,200,180,.3)', 'rgba(47,123,110,.75)', '#1F5F56', 22, seg(t, 14.2, 15));
      txt(ctx, '韵母', 430, 424, { size: 11, color: '#2F7B6E', align: 'center', alpha: seg(t, 14.6, 15.4) });
      txt(ctx, '→', 476, 382, { size: 24, weight: 700, color: '#A8895F', alpha: seg(t, 15, 15.6) });
      txt(ctx, 'mā（妈）', 510, 386, { size: 27, weight: 700, color: '#2F7B54', alpha: seg(t, 15.4, 16.2) });
    }

    if (t > 20.5) {
      txt(ctx, '整体认读：不能拆开拼，要整体记', 480, 470, { size: 14, weight: 700, color: '#6B4AA0', align: 'center', alpha: seg(t, 20.5, 21.3) });
      txt(ctx, 'yuan（圆）· ying（鹰）· ri（日）——直接读出整个音节', 480, 500, { size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 21.3, 22.1) });
    }
    if (t > 24) {
      txt(ctx, '口诀：声母开头，韵母收尾；整体认读记整体', 480, 530, { size: 12.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 24, 24.8) });
    }
  };

  /* ---------- 2. 汉字笔顺与笔画 ---------- */
  window.DRAW.strokeOrder = function (ctx, t, p) {
    bg(ctx, '#F9FCFF', '#E6F0F8');
    txt(ctx, '笔顺：一笔一笔写对，字才漂亮', 44, 56, { size: 21, weight: 700, color: '#24506B' });
    txt(ctx, '以“木”为例：横、竖、撇、捺', 44, 82, { size: 13, color: '#62849C' });

    /* 田字格 */
    var gx = 120, gy = 140, gw = 230, gh = 230;
    ctx.save();
    rr(ctx, gx, gy, gw, gh, 10);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,160,190,.7)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([7, 7]);
    ctx.strokeStyle = 'rgba(200,110,110,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(gx + gw / 2, gy);
    ctx.lineTo(gx + gw / 2, gy + gh);
    ctx.moveTo(gx, gy + gh / 2);
    ctx.lineTo(gx + gw, gy + gh / 2);
    ctx.stroke();
    ctx.restore();

    /* 笔顺 */
    var strokes = [
      { pts: [[175, 220], [295, 220]], name: '横（一）' },
      { pts: [[235, 155], [235, 330]], name: '竖（丨）' },
      { pts: [[233, 222], [206, 274], [168, 330]], name: '撇（丿）' },
      { pts: [[239, 222], [268, 268], [308, 328]], name: '捺（㇏）' }
    ];
    var done = 0;
    strokes.forEach(function (st, i) {
      var st0 = 2.4 + i * 2.6;
      var k = ease(seg(t, st0, st0 + 1.7));
      if (k <= 0.01) return;
      if (k >= 0.99) done++;
      ctx.save();
      ctx.strokeStyle = '#33566E';
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      var total = st.pts.length - 1;
      var segs = k * total;
      ctx.moveTo(st.pts[0][0], st.pts[0][1]);
      for (var s = 1; s <= Math.floor(segs); s++) {
        ctx.lineTo(st.pts[s][0], st.pts[s][1]);
      }
      var frac = segs - Math.floor(segs);
      if (frac > 0 && Math.floor(segs) < total) {
        var a = st.pts[Math.floor(segs)], b2 = st.pts[Math.floor(segs) + 1];
        ctx.lineTo(lerp(a[0], b2[0], frac), lerp(a[1], b2[1], frac));
      }
      ctx.stroke();
      ctx.restore();
      var on = t >= st0 && t < st0 + 2.6;
      if (on) {
        txt(ctx, '第 ' + (i + 1) + ' 笔：' + st.name, gx + 10, gy + gh + 40, {
          size: 15, weight: 700, color: '#C26740'
        });
      }
    });
    if (done >= 4) {
      txt(ctx, '木：4 画，笔顺是 横 → 竖 → 撇 → 捺', gx + 8, gy + gh + 66, {
        size: 13, weight: 700, color: '#2F7B54', alpha: seg(t, 12.4, 13.2)
      });
    }

    /* 基本笔画 */
    if (t > 8) {
      txt(ctx, '八个基本笔画', 420, 132, { size: 13.5, weight: 700, color: '#24506B', alpha: seg(t, 8, 8.8) });
      var bh = ['横 一', '竖 丨', '撇 丿', '捺 ㇏', '点 丶', '提 ㇀', '折 𠃍', '钩 亅'];
      bh.forEach(function (b, i) {
        var ap = seg(t, 8.4 + i * 0.35, 9 + i * 0.35);
        chip2(ctx, b, 420 + (i % 4) * 126, 150 + Math.floor(i / 4) * 44, 116, 34,
          'rgba(120,170,205,.18)', 'rgba(70,120,160,.55)', '#24506B', 14, ap);
      });
    }

    /* 笔顺规则 */
    if (t > 12.6) {
      card(ctx, 420, 258, 500, 216, 'rgba(255,255,255,.95)');
      txt(ctx, '笔顺规则', 444, 290, { size: 13.5, weight: 700, color: '#24506B', alpha: seg(t, 12.6, 13.4) });
      var rules = [
        '先横后竖：十',
        '先撇后捺：人、木',
        '从上到下：三、意',
        '从左到右：林、们',
        '先外后内再封口：回、国'
      ];
      rules.forEach(function (r, i) {
        var ap = seg(t, 13.2 + i * 0.9, 14 + i * 0.9);
        txt(ctx, '· ' + r, 444, 320 + i * 30, { size: 13.5, color: '#3F6E8C', alpha: ap });
      });
    }

    if (t > 21) {
      txt(ctx, '口诀：先横后竖，先撇后捺，从上到下，从左到右', 480, 512, {
        size: 13, weight: 700, color: '#24506B', align: 'center', alpha: seg(t, 21, 21.8)
      });
    }
  };

  /* ---------- 3. 量词 ---------- */
  window.DRAW.measureWord = function (ctx, t, p) {
    bg(ctx, '#FFFBF5', '#F6E8DC');
    txt(ctx, '量词：一样东西，配一个合适的量词', 44, 56, { size: 21, weight: 700, color: '#8A4E3A' });
    txt(ctx, '量词用错了，句子就闹笑话', 44, 82, { size: 12.5, color: '#A3806C' });

    var rows = [
      ['个', '只', '猫', '小动物常用“只”'],
      ['张', '匹', '马', '马、驴用“匹”'],
      ['根', '条', '鱼', '细长的用“条”']
    ];

    rows.forEach(function (r, i) {
      var y = 112 + i * 84;
      var ap = seg(t, 1.2 + i * 5.4, 2 + i * 5.4);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 80, y, 800, 66, 14);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,170,150,.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      /* 错误 */
      txt(ctx, '一', 112, y + 44, { size: 24, weight: 700, color: '#6B5A50', alpha: ap });
      var w1 = seg(t, 2.2 + i * 5.4, 3 + i * 5.4);
      if (w1 > 0.01) {
        chip2(ctx, r[0], 152, y + 14, 44, 38, 'rgba(214,90,80,.14)', 'rgba(194,74,56,.8)', '#B0562E', 20, w1);
        var la = seg(t, 3 + i * 5.4, 3.6 + i * 5.4);
        if (la > 0.01) {
          line(ctx, 156, y + 32, 192, y + 34, 'rgba(194,74,56,.9)', 2.5);
          circle(ctx, 214, y + 33, 11, 'rgba(214,90,80,.16)', 'rgba(194,74,56,.9)', 2);
          txt(ctx, '✕', 214, y + 39, { size: 13, weight: 700, color: '#C0392B', align: 'center', alpha: la });
        }
      }
      txt(ctx, r[2], 238, y + 44, { size: 24, weight: 700, color: '#6B5A50', alpha: ap });

      /* 箭头 */
      arrow(ctx, 292, y + 33, 356, y + 33, 'rgba(150,130,115,.8)', 3, 11, null);
      txt(ctx, '改成', 300, y + 58, { size: 10.5, color: '#A3806C', alpha: ap });

      /* 正确 */
      txt(ctx, '一', 388, y + 44, { size: 24, weight: 700, color: '#2B2622', alpha: ap });
      chip2(ctx, r[1], 428, y + 14, 44, 38, 'rgba(80,170,120,.18)', 'rgba(47,123,84,.9)', '#1F6B46', 20, seg(t, 3.8 + i * 5.4, 4.6 + i * 5.4));
      txt(ctx, r[2], 486, y + 44, { size: 24, weight: 700, color: '#2B2622', alpha: ap });
      circle(ctx, 542, y + 33, 11, 'rgba(80,170,120,.18)', 'rgba(47,123,84,.9)', 2);
      txt(ctx, '✓', 542, y + 39, { size: 13, weight: 700, color: '#2F7B54', align: 'center', alpha: ap });

      txt(ctx, r[3], 600, y + 40, { size: 13, color: '#8A6A56', alpha: seg(t, 4.6 + i * 5.4, 5.4 + i * 5.4) });
    });

    /* 更多搭配 */
    if (t > 17.6) {
      txt(ctx, '还有这些常见搭配：', 90, 396, { size: 13, weight: 700, color: '#8A4E3A', alpha: seg(t, 17.6, 18.4) });
      var more = [['朵', '花'], ['本', '书'], ['把', '伞'], ['颗', '星'], ['架', '飞机']];
      more.forEach(function (m, i) {
        var ap = seg(t, 18 + i * 0.5, 18.6 + i * 0.5);
        var x = 90 + i * 150;
        txt(ctx, '一', x, 432, { size: 19, weight: 700, color: '#2B2622', alpha: ap });
        chip2(ctx, m[0], x + 30, 406, 38, 32, 'rgba(80,170,120,.16)', 'rgba(47,123,84,.7)', '#1F6B46', 17, ap);
        txt(ctx, m[1], x + 74, 432, { size: 19, weight: 700, color: '#2B2622', alpha: ap });
      });
    }

    if (t > 22.5) {
      card(ctx, 150, 462, 660, 62, 'rgba(255,255,255,.95)');
      txt(ctx, '口诀：量词要配对，只猫匹马条鱼，朵花本书把伞', 480, 502, {
        size: 14, weight: 700, color: '#8A4E3A', align: 'center', alpha: seg(t, 22.5, 23.3)
      });
    }
  };

  /* ---------- 4. 修辞：比喻与拟人（小学版） ---------- */
  window.DRAW.rhetoric2 = function (ctx, t, p) {
    bg(ctx, '#FFFCF6', '#EFE9F5');
    txt(ctx, '比喻和拟人：让句子变生动', 44, 56, { size: 21, weight: 700, color: '#5A4A8A' });
    txt(ctx, '一个像什么，一个当人写', 44, 82, { size: 12.5, color: '#8A7FA8' });

    var a1 = seg(t, 1, 2);
    if (a1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a1;
      rr(ctx, 60, 106, 410, 268, 18);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,175,215,.6)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '比喻', 92, 142, { size: 16, weight: 700, color: '#5A4A8A', alpha: a1 });

      /* 弯月 + 小船 */
      var moon = seg(t, 2.2, 3.2);
      if (moon > 0.01) {
        ctx.save();
        ctx.globalAlpha = moon;
        circle(ctx, 150, 190, 34, 'rgba(245,205,120,.9)');
        circle(ctx, 166, 182, 30, '#FFFCF6');
        ctx.restore();
      }
      var boat = seg(t, 4, 5);
      if (boat > 0.01) {
        ctx.save();
        ctx.globalAlpha = boat;
        poly(ctx, [[240, 214], [336, 214], [316, 240], [260, 240]], 'rgba(160,190,230,.9)', 'rgba(90,120,180,.8)', 2);
        line(ctx, 288, 214, 288, 178, 'rgba(90,120,180,.85)', 3);
        poly(ctx, [[288, 178], [322, 206], [288, 206]], 'rgba(245,205,120,.85)', 'rgba(190,150,60,.7)', 1.5);
        ctx.restore();
      }
      /* 句子 */
      var s1 = seg(t, 6, 6.8);
      if (s1 > 0.01) {
        txt(ctx, '弯弯的月亮', 100, 316, { size: 20, weight: 700, color: '#3A2F55', alpha: s1 });
        txt(ctx, '像', 246, 316, { size: 22, weight: 700, color: '#C24A38', alpha: seg(t, 7, 7.8) });
        line(ctx, 246, 324, 274, 324, 'rgba(194,74,56,.75)', 2.5);
        txt(ctx, '一条小船', 292, 316, { size: 20, weight: 700, color: '#3A2F55', alpha: seg(t, 7.6, 8.4) });
        txt(ctx, '月亮被比作小船，“像”是比喻的标志', 100, 352, {
          size: 12, color: '#8A7FA8', alpha: seg(t, 9, 9.8)
        });
      }
    }

    var a2 = seg(t, 11, 12);
    if (a2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a2;
      rr(ctx, 490, 106, 410, 268, 18);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,175,215,.6)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '拟人', 522, 142, { size: 16, weight: 700, color: '#2F7B6E', alpha: a2 });

      /* 土壤 + 小草探头（带脸） */
      line(ctx, 540, 250, 880, 250, 'rgba(160,130,100,.85)', 4);
      var grass = seg(t, 12.4, 14.4);
      if (grass > 0.01) {
        ctx.save();
        ctx.globalAlpha = grass;
        ctx.strokeStyle = '#4CA86A';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(640, 250);
        ctx.quadraticCurveTo(632, 214, 648, 192);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(676, 250);
        ctx.quadraticCurveTo(676, 206, 694, 190);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(712, 250);
        ctx.quadraticCurveTo(720, 218, 706, 200);
        ctx.stroke();
        /* 脸 */
        circle(ctx, 668, 172, 15, '#F2C48D', 'rgba(150,110,70,.6)', 2);
        circle(ctx, 663, 168, 2.4, '#4A3A2A');
        circle(ctx, 673, 168, 2.4, '#4A3A2A');
        ctx.strokeStyle = '#B07A4A';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(668, 172, 7, 0.25, Math.PI - 0.25);
        ctx.stroke();
        ctx.restore();
        txt(ctx, '偷偷地钻出来', 716, 176, { size: 12, color: '#2F7B6E', alpha: seg(t, 14.4, 15.2) });
      }
      var s2 = seg(t, 15.4, 16.2);
      if (s2 > 0.01) {
        txt(ctx, '小草', 530, 316, { size: 20, weight: 700, color: '#2A4A3E', alpha: s2 });
        txt(ctx, '偷偷地', 590, 316, { size: 20, weight: 700, color: '#C2603A', alpha: seg(t, 16, 16.8) });
        line(ctx, 590, 324, 650, 324, 'rgba(194,96,58,.75)', 2.5);
        txt(ctx, '钻出泥土', 668, 316, { size: 20, weight: 700, color: '#2A4A3E', alpha: seg(t, 16.6, 17.4) });
        txt(ctx, '“偷偷地、钻”是人才有的动作——把草当人写', 530, 352, {
          size: 12, color: '#8A7FA8', alpha: seg(t, 18, 18.8)
        });
      }
    }

    /* 判断方法 */
    if (t > 20) {
      card(ctx, 60, 396, 840, 78, 'rgba(255,255,255,.95)');
      txt(ctx, '比喻：把 A 比作 B，常带“像、好像、仿佛”', 92, 428, { size: 13.5, weight: 700, color: '#5A4A8A', alpha: seg(t, 20, 20.8) });
      txt(ctx, '拟人：把物当人写，物会做人的动作（笑、走、说话）', 92, 458, { size: 13.5, weight: 700, color: '#2F7B6E', alpha: seg(t, 21, 21.8) });
    }
    if (t > 23.5) {
      txt(ctx, '口诀：有“像”是比喻，当人写是拟人', 480, 512, {
        size: 13.5, weight: 700, color: '#5A4A8A', align: 'center', alpha: seg(t, 23.5, 24.3)
      });
    }
  };

  /* ---------- 5. 看图写话 ---------- */
  window.DRAW.pictureWriting = function (ctx, t, p) {
    bg(ctx, '#FBFDFB', '#E6F2EC');
    txt(ctx, '看图写话：时间、地点、人物、事情', 44, 56, { size: 21, weight: 700, color: '#2E6B4E' });
    txt(ctx, '先看清图画，再按四要素把句子写完整', 44, 82, { size: 12.5, color: '#6C8C78' });

    /* 图画区 */
    var sa = seg(t, 1, 2);
    if (sa > 0.01) {
      ctx.save();
      ctx.globalAlpha = sa;
      rr(ctx, 60, 106, 430, 296, 16);
      ctx.fillStyle = 'rgba(215,238,250,.9)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(110,160,150,.6)';
      ctx.lineWidth = 2;
      ctx.stroke();
      /* 地面 */
      ctx.fillStyle = 'rgba(150,205,140,.55)';
      rr(ctx, 66, 330, 418, 66, 10);
      ctx.fill();
      /* 太阳 */
      circle(ctx, 120, 156, 24, 'rgba(250,205,110,.95)');
      for (var k = 0; k < 8; k++) {
        var aa = (k / 8) * TAU + t * 0.3;
        line(ctx, 120 + Math.cos(aa) * 32, 156 + Math.sin(aa) * 32,
          120 + Math.cos(aa) * 42, 156 + Math.sin(aa) * 42, 'rgba(235,170,70,.8)', 3);
      }
      /* 云 */
      circle(ctx, 250, 140, 16, 'rgba(255,255,255,.95)');
      circle(ctx, 272, 134, 20, 'rgba(255,255,255,.95)');
      circle(ctx, 294, 142, 14, 'rgba(255,255,255,.95)');
      /* 树 */
      ctx.fillStyle = 'rgba(150,110,80,.9)';
      rr(ctx, 96, 292, 14, 44, 4);
      ctx.fill();
      circle(ctx, 103, 272, 30, 'rgba(105,180,110,.9)');
      circle(ctx, 80, 288, 20, 'rgba(105,180,110,.85)');
      circle(ctx, 128, 288, 20, 'rgba(105,180,110,.85)');
      /* 两个小孩 */
      function kid(x, color) {
        circle(ctx, x, 306, 10, '#F2C48D');
        line(ctx, x, 316, x, 344, color, 6);
        line(ctx, x, 326, x - 11, 336, color, 4);
        line(ctx, x, 326, x + 11, 336, color, 4);
        line(ctx, x, 344, x - 8, 366, color, 4);
        line(ctx, x, 344, x + 8, 366, color, 4);
      }
      kid(210, '#D95F4B');
      kid(246, '#3F7AC0');
      /* 风筝 */
      var fly = seg(t, 4, 5.4);
      if (fly > 0.01) {
        ctx.save();
        ctx.globalAlpha = fly;
        var kx = 360 + Math.sin(t * 1.1) * 6, ky = 176 + Math.cos(t * 0.9) * 5;
        poly(ctx, [[kx, ky - 20], [kx + 16, ky], [kx, ky + 20], [kx - 16, ky]], 'rgba(240,130,90,.92)', 'rgba(180,80,50,.7)', 1.5);
        line(ctx, kx, ky + 20, kx - 8, ky + 34, 'rgba(180,80,50,.7)', 2);
        line(ctx, kx - 8, ky + 34, kx + 4, ky + 44, 'rgba(180,80,50,.7)', 2);
        line(ctx, kx - 16, ky, 252, 300, 'rgba(120,120,130,.55)', 1.5, [5, 5]);
        ctx.restore();
      }
      ctx.restore();
    }

    /* 四要素 */
    var slots = [
      ['时间', '星期天早上', 2.6],
      ['地点', '公园里', 3.8],
      ['人物', '小明和小红', 5],
      ['事情', '放风筝', 6.2]
    ];
    slots.forEach(function (s, i) {
      var ap = seg(t, 7 + i * 1.4, 7.8 + i * 1.4);
      if (ap <= 0.01) return;
      var y = 122 + i * 52;
      chip2(ctx, s[0], 530, y, 84, 36, 'rgba(105,180,140,.16)', 'rgba(47,123,84,.65)', '#1F6B46', 15, ap);
      txt(ctx, s[1], 634, y + 26, { size: 19, weight: 700, color: '#2A4A3E', alpha: seg(t, 7.6 + i * 1.4, 8.4 + i * 1.4) });
    });

    /* 组句 */
    var words = ['星期天早上，', '小明和小红', '在公园里', '放风筝，', '玩得很开心。'];
    var wx = 84, wy = 466;
    card(ctx, 60, 424, 850, 72, 'rgba(255,255,255,.95)');
    words.forEach(function (wd, i) {
      var ap = seg(t, 17 + i * 1.2, 17.8 + i * 1.2);
      if (ap <= 0.01) return;
      txt(ctx, wd, wx, wy, { size: 20, weight: 700, color: i === 0 ? '#B0562E' : i === 3 ? '#2F7B54' : '#2A4A3E', alpha: ap });
      ctx.font = '700 20px ' + FAM;
      wx += ctx.measureText(wd).width + 4;
    });

    if (t > 24) {
      txt(ctx, '口诀：先看图，再想词；时间地点人物事，连成一句话', 480, 530, {
        size: 12.5, weight: 700, color: '#2E6B4E', align: 'center', alpha: seg(t, 24, 24.8)
      });
    }
  };

  /* ---------- 6. 句子排序与病句 ---------- */
  window.DRAW.sentenceFix = function (ctx, t, p) {
    bg(ctx, '#FFFCF6', '#F6EBD9');
    txt(ctx, '排句子、改病句：先读懂，再动手', 44, 56, { size: 21, weight: 700, color: '#8A5322' });
    txt(ctx, '排序找“时间”，改病句靠“读”', 44, 82, { size: 12.5, color: '#A8895F' });

    var cards = [
      { n: 3, txt: '小芽越长越高，开出了金黄的花。', ok: 4 },
      { n: 1, txt: '我先把种子埋进土里。', ok: 1 },
      { n: 4, txt: '我天天给它浇水，天天去看它。', ok: 3 },
      { n: 2, txt: '过了几天，土里钻出了小芽。', ok: 2 }
    ];
    var sorted = [cards[1], cards[3], cards[2], cards[0]];
    var fadeOut = seg(t, 11.6, 12.4), fadeIn = seg(t, 13, 13.8);

    txt(ctx, '① 把打乱的句子排成通顺的一段话', 60, 116, { size: 13.5, weight: 700, color: '#8A5322', alpha: seg(t, 1, 1.8) });

    /* 打乱状态 */
    var ja = seg(t, 1.4, 2.2) * (1 - fadeOut);
    cards.forEach(function (c, i) {
      if (ja <= 0.01) return;
      var y = 130 + i * 42;
      ctx.save();
      ctx.globalAlpha = ja;
      rr(ctx, 90, y, 700, 36, 10);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,170,140,.55)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      chip2(ctx, String(c.n), 102, y + 6, 26, 24, 'rgba(194,74,56,.14)', 'rgba(194,74,56,.7)', '#B0562E', 13, ja);
      txt(ctx, c.txt, 144, y + 25, { size: 14, color: '#5A4A40', alpha: ja });
    });
    if (t > 8 && t < 12.4) {
      txt(ctx, '顺序是 3、1、4、2，读起来不对——按时间重新排！', 820, 200, {
        size: 12, weight: 700, color: '#C0392B', align: 'right', alpha: seg(t, 8, 9) * (1 - seg(t, 11.6, 12.2))
      });
    }

    /* 排好状态 */
    var sa2 = fadeIn;
    sorted.forEach(function (c, i) {
      if (sa2 <= 0.01) return;
      var y = 130 + i * 42;
      ctx.save();
      ctx.globalAlpha = sa2;
      rr(ctx, 90, y, 700, 36, 10);
      ctx.fillStyle = 'rgba(105,180,140,.1)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(47,123,84,.55)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
      chip2(ctx, String(i + 1), 102, y + 6, 26, 24, 'rgba(80,170,120,.18)', 'rgba(47,123,84,.85)', '#1F6B46', 13, sa2);
      txt(ctx, c.txt, 144, y + 25, { size: 14, color: '#2A3E34', alpha: sa2 });
    });
    if (t > 14.6) {
      txt(ctx, '连起来读：埋种子 → 发芽 → 浇水照顾 → 开花，通顺了！', 820, 302, {
        size: 12, weight: 700, color: '#2F7B54', align: 'right', alpha: seg(t, 14.6, 15.4)
      });
    }

    /* 病句 */
    line(ctx, 60, 336, 900, 336, 'rgba(200,175,145,.5)', 1.5);
    txt(ctx, '② 病句修改', 60, 366, { size: 13.5, weight: 700, color: '#8A5322', alpha: seg(t, 16, 16.8) });

    var b1 = seg(t, 17, 17.8);
    if (b1 > 0.01) {
      txt(ctx, '他学习态度很', 100, 402, { size: 16, weight: 700, color: '#3A3028', alpha: b1 });
      txt(ctx, '正确', 268, 402, { size: 16, weight: 700, color: '#B0562E', alpha: b1 });
      line(ctx, 266, 408, 300, 410, 'rgba(194,74,56,.9)', 2.5);
      arrow(ctx, 330, 400, 376, 400, 'rgba(150,130,115,.8)', 3, 10, null);
      chip2(ctx, '端正', 396, 384, 52, 32, 'rgba(80,170,120,.16)', 'rgba(47,123,84,.85)', '#1F6B46', 16, seg(t, 18.2, 19));
      txt(ctx, '用词不当：“态度”要配“端正”', 480, 402, { size: 12, color: '#8A6A56', alpha: seg(t, 19, 19.8) });
    }

    var b2 = seg(t, 20.4, 21.2);
    if (b2 > 0.01) {
      txt(ctx, '我断定他', 100, 448, { size: 16, weight: 700, color: '#3A3028', alpha: b2 });
      txt(ctx, '大概', 196, 448, { size: 16, weight: 700, color: '#B0562E', alpha: b2 });
      line(ctx, 194, 454, 228, 456, 'rgba(194,74,56,.9)', 2.5);
      txt(ctx, '明天来。', 238, 448, { size: 16, weight: 700, color: '#3A3028', alpha: b2 });
      arrow(ctx, 330, 446, 376, 446, 'rgba(150,130,115,.8)', 3, 10, null);
      chip2(ctx, '删“大概”', 396, 430, 96, 32, 'rgba(80,170,120,.16)', 'rgba(47,123,84,.85)', '#1F6B46', 15, seg(t, 21.6, 22.4));
      txt(ctx, '前后矛盾：“断定”和“大概”不能同时用', 516, 448, { size: 12, color: '#8A6A56', alpha: seg(t, 22.4, 23.2) });
    }

    if (t > 24.5) {
      txt(ctx, '口诀：排序找时间，病句读三遍', 480, 512, {
        size: 13.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 24.5, 25.3)
      });
    }
  };

})();