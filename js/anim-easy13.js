/* 小学英语：字母与音标 / 人称代词 / 疑问句 / 祈使句 / 颜色数字 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function chip2(ctx, s, x, y, w, h, fill, border, color, size, alpha, weight) {
    if (alpha == null) alpha = 1;
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, w, h, 8);
    ctx.fillStyle = fill;
    ctx.fill();
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
    txt(ctx, s, x + w / 2, y + h / 2 + size * 0.36, { size: size, weight: weight || 700, color: color, align: 'center', alpha: alpha });
  }

  /* ---------- 1. 字母与音标入门 ---------- */
  window.DRAW.abcPhonics = function (ctx, t, p) {
    bg(ctx, '#FFFBF6', '#FCEBDD');
    txt(ctx, '26 个字母和五个元音', 44, 56, { size: 21, weight: 700, color: '#8A5322' });
    txt(ctx, '元音字母只有 5 个：A E I O U', 44, 82, { size: 12.5, color: '#A8895F' });

    var LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    var VOW = { A: 1, E: 1, I: 1, O: 1, U: 1 };
    var pulse = 0.6 + 0.4 * Math.sin(t * 2.6);

    LETTERS.forEach(function (L, i) {
      var ap = seg(t, 1.2 + i * 0.13, 1.8 + i * 0.13);
      if (ap <= 0.01) return;
      var x = 60 + (i % 13) * 62;
      var y = 108 + Math.floor(i / 13) * 42;
      var isV = VOW[L];
      chip2(ctx, L + ' ' + L.toLowerCase(), x, y, 54, 32,
        isV ? 'rgba(214,90,80,.2)' : 'rgba(255,255,255,.9)',
        isV ? 'rgba(194,74,56,.85)' : 'rgba(200,175,150,.6)',
        isV ? '#B03A2E' : '#5A4A3E', 13,
        isV && t > 8 ? pulse : ap, 700);
    });

    if (t > 8) {
      txt(ctx, '标红的 5 个就是元音字母', 480, 210, { size: 12.5, weight: 700, color: '#B03A2E', align: 'center', alpha: seg(t, 8, 8.8) });
    }

    var VD = [
      ['A', 'a', '/æ/', 'apple 苹果'],
      ['E', 'e', '/e/', 'egg 鸡蛋'],
      ['I', 'i', '/ɪ/', 'igloo 冰屋'],
      ['O', 'o', '/ɒ/', 'ox 公牛'],
      ['U', 'u', '/ʌ/', 'umbrella 雨伞']
    ];
    VD.forEach(function (v, i) {
      var ap = seg(t, 10 + i * 1.1, 10.8 + i * 1.1);
      if (ap <= 0.01) return;
      var x = 70 + i * 172;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x, 232, 156, 118, 14);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(214,120,100,.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, v[0] + ' ' + v[1], x + 78, 272, { size: 26, weight: 700, color: '#B03A2E', align: 'center', alpha: ap });
      txt(ctx, v[2], x + 78, 302, { size: 16, weight: 700, color: '#6B4AA0', align: 'center', alpha: seg(t, 11 + i * 1.1, 11.7 + i * 1.1) });
      txt(ctx, v[3], x + 78, 330, { size: 12.5, color: '#6B5A4E', align: 'center', alpha: seg(t, 11.3 + i * 1.1, 12 + i * 1.1) });
    });

    if (t > 16.5) {
      card(ctx, 120, 374, 720, 76, 'rgba(255,255,255,.95)');
      txt(ctx, '短音发音又短又脆：a-apple、e-egg、i-igloo、o-ox、u-umbrella', 480, 408, {
        size: 13.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 16.5, 17.4)
      });
      txt(ctx, '读单词时，元音是“心脏”，辅音是“骨架”', 480, 436, {
        size: 12, color: '#A8895F', align: 'center', alpha: seg(t, 17.6, 18.4)
      });
    }
    if (t > 21) {
      txt(ctx, '口诀：五个元音 A E I O U，个个都是好舌头', 480, 520, {
        size: 13.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 21, 21.8)
      });
    }
  };

  /* ---------- 2. 人称代词 ---------- */
  window.DRAW.pronouns = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E6EEF9');
    txt(ctx, '人称代词：主格与宾格', 44, 56, { size: 21, weight: 700, color: '#24476B' });
    txt(ctx, '做主语用主格；放在动词后面用宾格', 44, 82, { size: 12.5, color: '#6284A0' });

    txt(ctx, '主格（做主语）', 96, 116, { size: 12, weight: 700, color: '#3F6EC0', align: 'center', alpha: seg(t, 1, 1.6) });
    txt(ctx, '宾格（动词后）', 300, 116, { size: 12, weight: 700, color: '#C26740', align: 'center', alpha: seg(t, 1, 1.6) });
    txt(ctx, '意思', 430, 116, { size: 12, weight: 700, color: '#8A6A56', align: 'center', alpha: seg(t, 1, 1.6) });

    var ROWS = [
      ['I', 'me', '我'], ['you', 'you', '你 / 你们'], ['he', 'him', '他'],
      ['she', 'her', '她'], ['it', 'it', '它'], ['we', 'us', '我们'], ['they', 'them', '他们 / 她们 / 它们']
    ];
    ROWS.forEach(function (r, i) {
      var ap = seg(t, 1.6 + i * 0.85, 2.4 + i * 0.85);
      if (ap <= 0.01) return;
      var y = 130 + i * 35;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 70, y, 440, 30, 8);
      ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.65)' : 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.restore();
      chip2(ctx, r[0], 84, y + 4, 84, 24, 'rgba(74,127,224,.16)', 'rgba(74,127,224,.6)', '#2F5FA8', 14, ap);
      chip2(ctx, r[1], 262, y + 4, 84, 24, 'rgba(240,170,110,.2)', 'rgba(194,103,64,.6)', '#9A4E1A', 14, ap);
      txt(ctx, r[2], 430, y + 22, { size: 13, color: '#6B5A50', align: 'center', alpha: ap });
    });

    /* 例句 */
    var d1 = seg(t, 9.6, 10.4);
    if (d1 > 0.01) {
      card(ctx, 70, 392, 620, 106, 'rgba(255,255,255,.95)');
      txt(ctx, 'She', 100, 434, { size: 22, weight: 700, color: '#2F5FA8', alpha: seg(t, 10.4, 11.2) });
      line(ctx, 98, 442, 138, 442, 'rgba(74,127,224,.8)', 2.5);
      txt(ctx, 'gives', 148, 434, { size: 20, weight: 700, color: '#3A4A5A', alpha: d1 });
      txt(ctx, 'him', 218, 434, { size: 22, weight: 700, color: '#C26740', alpha: seg(t, 11, 11.8) });
      line(ctx, 216, 442, 258, 442, 'rgba(194,103,64,.8)', 2.5);
      txt(ctx, 'a book.', 268, 434, { size: 20, weight: 700, color: '#3A4A5A', alpha: seg(t, 11.4, 12) });
      txt(ctx, '她给了他一本书。', 100, 470, { size: 12.5, color: '#6B5A50', alpha: seg(t, 12, 12.8) });
    }
    if (t > 13) {
      txt(ctx, 'She 是动作的发出者 → 用主格', 300, 466, { size: 12, color: '#2F5FA8', alpha: seg(t, 13, 13.8) });
      txt(ctx, 'him 在动词 gives 后面 → 用宾格', 300, 488, { size: 12, color: '#C26740', alpha: seg(t, 13.8, 14.6) });
    }

    if (t > 18) {
      card(ctx, 710, 392, 220, 106, 'rgba(255,255,255,.95)');
      txt(ctx, '动词 + 宾格', 732, 424, { size: 13, weight: 700, color: '#24476B', alpha: seg(t, 18, 18.8) });
      txt(ctx, 'like me', 732, 452, { size: 14, color: '#C26740', alpha: seg(t, 18.6, 19.4) });
      txt(ctx, 'help us', 732, 478, { size: 14, color: '#C26740', alpha: seg(t, 19.2, 20) });
    }

    if (t > 23) {
      txt(ctx, '口诀：做主语用主格，动词后用宾格', 480, 528, {
        size: 13.5, weight: 700, color: '#24476B', align: 'center', alpha: seg(t, 23, 23.8)
      });
    }
  };

  /* ---------- 3. 一般疑问句与特殊疑问句 ---------- */
  window.DRAW.questions = function (ctx, t, p) {
    bg(ctx, '#FFFCF6', '#EFE9F5');
    txt(ctx, '一般疑问句与特殊疑问句', 44, 56, { size: 21, weight: 700, color: '#5A4A8A' });
    txt(ctx, '一个用 Yes / No 回答，一个要答出具体内容', 44, 82, { size: 12.5, color: '#8A7FA8' });

    var a1 = seg(t, 1, 1.8);
    if (a1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a1;
      rr(ctx, 60, 106, 420, 262, 18);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,175,215,.6)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '一般疑问句', 88, 140, { size: 15, weight: 700, color: '#5A4A8A', alpha: a1 });

      txt(ctx, 'You like apples.', 88, 176, { size: 17, weight: 700, color: '#4A4060', alpha: seg(t, 2.2, 3) });
      arrow(ctx, 270, 190, 270, 218, 'rgba(150,130,160,.85)', 3, 10, null);
      txt(ctx, '把 Do 放句首，句尾加问号', 296, 208, { size: 11.5, color: '#8A7FA8', alpha: seg(t, 2.6, 3.4) });
      txt(ctx, 'Do', 88, 244, { size: 20, weight: 700, color: '#C24A38', alpha: seg(t, 3.2, 4) });
      txt(ctx, 'you like apples?', 130, 244, { size: 18, weight: 700, color: '#4A4060', alpha: seg(t, 3.2, 4) });

      var ok = seg(t, 5, 5.8), no = seg(t, 6.2, 7);
      chip2(ctx, 'Yes, I do.', 88, 272, 150, 34, 'rgba(80,170,120,.16)', 'rgba(47,123,84,.85)', '#1F6B46', 15, ok);
      chip2(ctx, "No, I don't.", 260, 272, 150, 34, 'rgba(214,90,80,.12)', 'rgba(194,74,56,.85)', '#B03A2E', 15, no);
      txt(ctx, '✓ 肯定回答', 252, 296, { size: 10.5, color: '#2F7B54', alpha: ok });
      txt(ctx, '✕ 否定回答', 424, 296, { size: 10.5, color: '#C0392B', alpha: no });
      txt(ctx, '回答只要 Yes 或 No 开头', 88, 340, { size: 12, color: '#8A7FA8', alpha: seg(t, 8, 8.8) });
    }

    var a2 = seg(t, 11, 11.8);
    if (a2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a2;
      rr(ctx, 510, 106, 420, 262, 18);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,175,215,.6)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '特殊疑问句', 538, 140, { size: 15, weight: 700, color: '#2F7B6E', alpha: a2 });

      var WH = [['What 什么', 538, 158], ['Where 在哪里', 672, 158], ['When 什么时候', 806, 158], ['Who 谁', 538, 200], ['How 怎么样', 672, 200]];
      WH.forEach(function (w, i) {
        chip2(ctx, w[0], w[1], w[2], 126, 32, 'rgba(120,200,180,.2)', 'rgba(47,123,110,.6)', '#1F5F56', 12,
          seg(t, 12 + i * 0.5, 12.6 + i * 0.5));
      });

      var ex = seg(t, 14.8, 15.6);
      if (ex > 0.01) {
        txt(ctx, 'Where is the cat?', 538, 274, { size: 17, weight: 700, color: '#C24A38', alpha: ex });
        arrow(ctx, 628, 288, 628, 310, 'rgba(150,130,160,.85)', 3, 9, null);
        txt(ctx, "It's under the bed.", 538, 334, { size: 17, weight: 700, color: '#2F7B54', alpha: seg(t, 16, 16.8) });
        txt(ctx, '要答出“在哪里”，不能只说 Yes / No', 538, 358, { size: 11.5, color: '#8A7FA8', alpha: seg(t, 17, 17.8) });
      }
    }

    if (t > 19.5) {
      card(ctx, 60, 392, 870, 76, 'rgba(255,255,255,.95)');
      txt(ctx, '一般疑问句：Yes / No 来回答　｜　特殊疑问句：问什么，答什么', 495, 424, {
        size: 14, weight: 700, color: '#5A4A8A', align: 'center', alpha: seg(t, 19.5, 20.3)
      });
      txt(ctx, '特殊疑问句 = 疑问词 + 一般疑问句', 495, 452, {
        size: 12, color: '#8A7FA8', align: 'center', alpha: seg(t, 20.5, 21.3)
      });
    }
    if (t > 23.5) {
      txt(ctx, '口诀：Yes 或 No 是一般；问什么答什么是特殊', 480, 512, {
        size: 13.5, weight: 700, color: '#5A4A8A', align: 'center', alpha: seg(t, 23.5, 24.3)
      });
    }
  };

  /* ---------- 4. 祈使句 ---------- */
  window.DRAW.imperative = function (ctx, t, p) {
    bg(ctx, '#FBFDFB', '#E6F2EC');
    txt(ctx, '祈使句：直接吩咐别人做事', 44, 56, { size: 21, weight: 700, color: '#2E6B4E' });
    txt(ctx, '动词开头，不用主语；否定句在开头加 Don’t', 44, 82, { size: 12.5, color: '#6C8C78' });

    var cells = [
      ['肯定：动词开头', 'Open the door.', 'Wash your hands.', '#2F7B54', 60, 116],
      ['否定：Don’t + 动词', 'Don’t run!', 'Don’t be late.', '#B03A2E', 510, 116],
      ['客气：加 Please', 'Please close the window.', 'Sit down, please.', '#B07A22', 60, 288],
      ['建议：Let’s 一起做', 'Let’s play football!', 'Let’s go home.', '#3F6EC0', 510, 288]
    ];

    cells.forEach(function (c, i) {
      var ap = seg(t, 1.2 + i * 4.4, 2 + i * 4.4);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, c[4], c[5], 400, 150, 16);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,175,160,.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, c[0], c[4] + 22, c[5] + 34, { size: 14, weight: 700, color: c[3], alpha: ap });
      txt(ctx, c[1], c[4] + 22, c[5] + 76, { size: 17, weight: 700, color: '#2A3E34', alpha: seg(t, 2 + i * 4.4, 2.8 + i * 4.4) });
      txt(ctx, c[2], c[4] + 22, c[5] + 112, { size: 17, weight: 700, color: '#2A3E34', alpha: seg(t, 3.2 + i * 4.4, 4 + i * 4.4) });
      /* 动词下划线 */
      var u1 = seg(t, 2.6 + i * 4.4, 3.2 + i * 4.4);
      if (u1 > 0.01) line(ctx, c[4] + 22, c[5] + 84, c[4] + 22 + 74, c[5] + 84, c[3], 2.5);
    });

    /* 对话小人 */
    var guy = seg(t, 19, 20);
    if (guy > 0.01) {
      ctx.save();
      ctx.globalAlpha = guy;
      circle(ctx, 250, 466, 15, '#F2C48D');
      line(ctx, 250, 481, 250, 516, '#4A5468', 5);
      line(ctx, 250, 490, 276, 474, '#4A5468', 4);
      line(ctx, 250, 516, 238, 536, '#4A5468', 4);
      line(ctx, 250, 516, 262, 536, '#4A5468', 4);
      ctx.restore();
      chip2(ctx, 'Open the book, please!', 292, 448, 220, 34, 'rgba(255,255,255,.96)', 'rgba(140,175,160,.7)', '#2E6B4E', 13, seg(t, 20, 20.8));
    }

    if (t > 22) {
      card(ctx, 60, 440, 600, 84, 'rgba(255,255,255,.95)');
      txt(ctx, '祈使句 = 动词开头，不加主语', 92, 472, { size: 13.5, weight: 700, color: '#2E6B4E', alpha: seg(t, 22, 22.8) });
      txt(ctx, '否定 = Don’t + 动词原形　｜　客气加 Please，提议用 Let’s', 92, 502, {
        size: 12.5, color: '#5A7A68', alpha: seg(t, 22.8, 23.6)
      });
    }
    if (t > 25) {
      txt(ctx, '口诀：动词开头别啰嗦，否定别忘 Don’t', 480, 536, {
        size: 12.5, weight: 700, color: '#2E6B4E', align: 'center', alpha: seg(t, 25, 25.8)
      });
    }
  };

  /* ---------- 5. 颜色与数字 ---------- */
  window.DRAW.colorNum = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FBE9D6');
    txt(ctx, '颜色词和数字词：天天都用得上', 44, 56, { size: 21, weight: 700, color: '#8A5322' });
    txt(ctx, '先认颜色，再数数字，加 teen 变“十几”', 44, 82, { size: 12.5, color: '#A8895F' });

    var COLS = [
      ['red', '#E4573D'], ['orange', '#F0A05A'], ['yellow', '#F2C94C'], ['green', '#6FC26F'],
      ['blue', '#4A7FE0'], ['purple', '#9B6FD1'], ['pink', '#F2A0C0'], ['brown', '#A0784A'],
      ['black', '#3A3A3A'], ['white', '#FFFFFF']
    ];
    COLS.forEach(function (c, i) {
      var ap = seg(t, 1 + i * 0.4, 1.7 + i * 0.4);
      if (ap <= 0.01) return;
      var x = 62 + i * 90;
      ctx.save();
      ctx.globalAlpha = ap;
      circle(ctx, x + 32, 122, 24, c[1], c[0] === 'white' ? 'rgba(180,160,140,.8)' : 'rgba(140,110,90,.35)', 2);
      ctx.restore();
      txt(ctx, c[0], x + 32, 168, { size: 13, weight: 700, color: '#5A4A3E', align: 'center', alpha: ap });
    });

    var NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
    NUM.forEach(function (n, i) {
      var ap = seg(t, 5.4 + i * 0.45, 6.2 + i * 0.45);
      if (ap <= 0.01) return;
      var x = 62 + i * 90;
      ctx.save();
      ctx.globalAlpha = ap;
      circle(ctx, x + 32, 216, 22, 'rgba(255,255,255,.95)', 'rgba(200,160,120,.7)', 2);
      ctx.restore();
      txt(ctx, String(i + 1), x + 32, 224, { size: 18, weight: 700, color: '#8A5322', align: 'center', alpha: ap });
      txt(ctx, n, x + 32, 262, { size: 13, weight: 700, color: '#5A4A3E', align: 'center', alpha: ap });
    });

    /* 11-20 */
    if (t > 11) {
      txt(ctx, '11–20', 60, 306, { size: 14, weight: 700, color: '#8A5322', alpha: seg(t, 11, 11.8) });
      var TEEN = ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
      TEEN.forEach(function (w, i) {
        var ap = seg(t, 11.6 + i * 0.5, 12.4 + i * 0.5);
        if (ap <= 0.01) return;
        var x = 62 + (i % 5) * 172;
        var y = 316 + Math.floor(i / 5) * 46;
        chip2(ctx, w, x, y, 156, 36, 'rgba(255,255,255,.92)', 'rgba(200,170,140,.6)', '#5A4A3E', 14, ap);
      });
      if (t > 15.5) {
        var hi = seg(t, 15.5, 16.3) * (1 - seg(t, 19.4, 20.2));
        if (hi > 0.01) {
          ctx.save();
          ctx.globalAlpha = hi;
          rr(ctx, 62 + 2 * 172 - 4, 312, 164, 44, 10);
          ctx.strokeStyle = 'rgba(194,74,56,.9)';
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
          txt(ctx, '数字 ＋ teen ＝ 十几', 396, 410, {
            size: 12.5, weight: 700, color: '#B03A2E', alpha: hi
          });
        }
        if (t > 18.6) {
          txt(ctx, '注意：11 是 eleven、12 是 twelve，要单独记', 560, 410, {
            size: 11.5, color: '#A8895F', alpha: seg(t, 18.6, 19.4)
          });
        }
      }
    }

    if (t > 22) {
      card(ctx, 120, 430, 720, 70, 'rgba(255,255,255,.95)');
      txt(ctx, '口诀：十几加 teen（11、12 例外），整十以 ty 结尾', 480, 460, {
        size: 13.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 22, 22.8)
      });
      txt(ctx, 'red 红黄蓝绿青蓝紫……挑一种颜色，说说身边的东西', 480, 488, {
        size: 11.5, color: '#A8895F', align: 'center', alpha: seg(t, 23, 23.8)
      });
    }
  };

})();