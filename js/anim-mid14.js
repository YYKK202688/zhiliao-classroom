/* 初中英语：一般过去时 / 一般将来时 / 过去进行时 / 情态动词 / 宾语从句 / 定语从句 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 60, { size: 22, weight: 700, color: '#2C3A57' });
    txt(ctx, sub, 44, 86, { size: 13, color: '#7E8CA6' });
  }

  function timeline(ctx, x0, x1, y, nowX, color) {
    line(ctx, x0, y, x1, y, 'rgba(150,160,185,.55)', 3);
    arrow(ctx, x1 - 26, y, x1, y, 'rgba(150,160,185,.8)', 2.2, 9);
    line(ctx, nowX, y - 16, nowX, y + 16, color || '#E8734A', 2.6);
    circle(ctx, nowX, y, 6, color || '#E8734A');
  }

  /* ---------- 1. 一般过去时 ---------- */
  window.DRAW.pastSimple = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF4', '#F2E9DC');
    head(ctx, '一般过去时：动作发生在过去', '动词要变成过去式');

    /* 时间轴 */
    var y = 148;
    timeline(ctx, 92, 884, y, 720, '#E8734A');
    txt(ctx, '过去', 130, y - 26, { size: 12.5, weight: 700, color: '#9A8F82' });
    txt(ctx, '现在', 706, y - 26, { size: 12.5, weight: 700, color: '#C26740' });

    var mark = seg(t, 0.8, 2.2);
    if (mark > 0.01) {
      ctx.save();
      ctx.globalAlpha = mark;
      circle(ctx, 320, y, 8, '#8A6FD1');
      txt(ctx, 'yesterday', 320, y + 32, { size: 12, weight: 600, color: '#8A6FD1', align: 'center' });
      arrow(ctx, 330, y - 4, 366, y - 4, 'rgba(138,111,209,.8)', 2, 8);
      ctx.restore();
    }

    /* 例句 */
    var eg = seg(t, 2.6, 4.2);
    if (eg > 0.01) {
      ctx.save();
      ctx.globalAlpha = eg;
      txt(ctx, 'I', 200, 230, { size: 19, weight: 600, color: '#4A5468' });
      txt(ctx, 'play', 232, 230, { size: 19, weight: 700, color: '#C24A38' });
      txt(ctx, 'ed', 286, 230, { size: 19, weight: 700, color: '#2F8F7A' });
      txt(ctx, 'football yesterday.', 314, 230, { size: 19, weight: 600, color: '#4A5468' });
      ctx.restore();
    }

    /* 四条规则 */
    var RULES = [
      ['一般情况', 'play → play' + 'ed', '直接加 -ed', '#4A7FE0', 4.4],
      ['以 e 结尾', 'like → like' + 'd', '只加 -d', '#2F8F7A', 7.4],
      ['辅音字母＋y', 'study → stud' + 'ied', '变 y 为 i 加 -ed', '#8A6FD1', 10.4],
      ['重读闭音节', 'stop → stop' + 'ped', '双写尾字母加 -ed', '#C2608A', 13.4]
    ];
    RULES.forEach(function (r, i) {
      var ap = seg(t, r[4], r[4] + 1.1);
      if (ap <= 0.01) return;
      var rx = 60 + (i % 2) * 448, ry = 274 + Math.floor(i / 2) * 84;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, rx, ry, 424, 70, 13);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = r[3];
      ctx.lineWidth = 1.8;
      ctx.stroke();
      txt(ctx, r[0], rx + 20, ry + 26, { size: 12, weight: 700, color: r[3] });
      txt(ctx, r[1], rx + 20, ry + 56, { size: 16, weight: 700, color: '#3A4560' });
      txt(ctx, r[2], rx + 244, ry + 42, { size: 11, color: '#8A93A6' });
      ctx.restore();
    });

    /* 不规则 */
    var irr = seg(t, 16.8, 18);
    if (irr > 0.01) {
      ctx.save();
      ctx.globalAlpha = irr;
      txt(ctx, '不规则动词（只能单独记）：', 60, 448, { size: 12, weight: 700, color: '#B0562E' });
      txt(ctx, 'go → went　　see → saw　　have → had　　take → took',
        60, 474, { size: 14, weight: 600, color: '#5B4E42' });
      ctx.restore();
    }

    txt(ctx, '口诀   过去时加 -ed，不规则单独记', 60, 512, {
      size: 15, weight: 700, color: '#8A5A1E', alpha: seg(t, 19.6, 21)
    });
  };

  /* ---------- 2. 一般将来时 ---------- */
  window.DRAW.futureTense = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F7FAFD', '#E9F0F8');
    head(ctx, '一般将来时：will 与 be going to', '两把工具，用法略有不同');

    /* 时间轴：现在在左，将来在右 */
    var y = 148;
    timeline(ctx, 92, 884, y, 200, '#2F8F7A');
    txt(ctx, '现在', 186, y - 26, { size: 12.5, weight: 700, color: '#25735F', align: 'right' });
    txt(ctx, '将来', 840, y - 26, { size: 12.5, weight: 700, color: '#4A7FB0' });

    var mk = seg(t, 0.8, 2.2);
    if (mk > 0.01) {
      ctx.save();
      ctx.globalAlpha = mk;
      circle(ctx, 620, y, 8, '#4A7FE0');
      txt(ctx, 'tomorrow', 620, y + 32, { size: 12, weight: 600, color: '#3A6E9E', align: 'center' });
      ctx.restore();
    }

    /* 两栏对比 */
    var PR = [
      ['will ＋ 动词原形', '表示临时决定、单纯预测', 'I will call you tonight.',
       '临时想起来要打', '#4A7FE0', 3.2],
      ['be going to ＋ 动词原形', '表示计划、打算或有迹象', 'I am going to visit my grandma.',
       '早就计划好的', '#2F8F7A', 7.4]
    ];
    PR.forEach(function (pr, i) {
      var ap = seg(t, pr[5], pr[5] + 1.2);
      if (ap <= 0.01) return;
      var x0 = 60 + i * 448, y0 = 236;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x0, y0, 424, 176, 16);
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      ctx.fill();
      ctx.strokeStyle = pr[4];
      ctx.lineWidth = 2;
      ctx.stroke();

      rr(ctx, x0, y0, 6, 176, 3);
      ctx.fillStyle = pr[4];
      ctx.fill();

      txt(ctx, pr[0], x0 + 24, y0 + 34, { size: 15.5, weight: 700, color: pr[4] });
      txt(ctx, pr[1], x0 + 24, y0 + 60, { size: 11.5, color: '#7C8698' });
      txt(ctx, pr[2], x0 + 24, y0 + 96, { size: 13, weight: 600, color: '#3A4560' });
      txt(ctx, ('（' + pr[3] + '）'), x0 + 24, y0 + 122, { size: 11, color: '#9AA3B8' });
      ctx.restore();
    });

    /* 结构分解 */
    var str = seg(t, 12, 13.4);
    if (str > 0.01) {
      ctx.save();
      ctx.globalAlpha = str;
      txt(ctx, '三种常见结构', 60, 448, { size: 12.5, weight: 700, color: '#3A4560' });
      txt(ctx, '肯定：will ＋ 动词原形', 60, 474, { size: 12.5, color: '#5C6B7A' });
      txt(ctx, '否定：will not（won\'t）＋ 动词原形', 320, 474, { size: 12.5, color: '#5C6B7A' });
      txt(ctx, '疑问：Will ＋ 主语 ＋ 动词原形 ？', 60, 498, { size: 12.5, color: '#5C6B7A' });
      ctx.restore();
    }

    txt(ctx, '口诀   will 加原形，计划用 be going to', 60, 528, {
      size: 14.5, weight: 700, color: '#2C5F91', alpha: seg(t, 16.4, 17.8)
    });
  };

  /* ---------- 3. 过去进行时 ---------- */
  window.DRAW.pastCont = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FCF8FF', '#EFE8FA');
    head(ctx, '过去进行时：过去某一刻正在做', 'was / were ＋ 动词 -ing');

    var y = 152;
    timeline(ctx, 92, 884, y, 748, '#8A6FD1');
    txt(ctx, '过去', 116, y - 26, { size: 12.5, weight: 700, color: '#9A8F82' });
    txt(ctx, '现在', 736, y - 26, { size: 12.5, weight: 700, color: '#6B57A8', align: 'right' });

    /* 过去某刻 */
    var pk = seg(t, 0.8, 2.4);
    var px = 420;
    if (pk > 0.01) {
      ctx.save();
      ctx.globalAlpha = pk;
      line(ctx, px, y - 40, px, y + 22, 'rgba(138,111,209,.6)', 2, [6, 5]);
      circle(ctx, px, y, 8, '#8A6FD1');
      /* 进行中的小条 */
      rr(ctx, px - 70, y - 62, 140, 16, 8);
      ctx.fillStyle = 'rgba(138,111,209,.28)';
      ctx.fill();
      txt(ctx, '正在读', px, y - 50, { size: 10.5, weight: 700, color: '#6B57A8', align: 'center' });
      txt(ctx, '8 p.m. last night', px, y + 40, { size: 11.5, weight: 600, color: '#6B57A8', align: 'center' });
      ctx.restore();
    }

    /* 例句 */
    var eg = seg(t, 3, 4.6);
    if (eg > 0.01) {
      ctx.save();
      ctx.globalAlpha = eg;
      txt(ctx, 'I', 132, 240, { size: 19, weight: 600, color: '#4A5468' });
      txt(ctx, 'was', 154, 240, { size: 19, weight: 700, color: '#8A6FD1' });
      txt(ctx, 'read', 206, 240, { size: 19, weight: 700, color: '#3A4560' });
      txt(ctx, 'ing', 254, 240, { size: 19, weight: 700, color: '#C2608A' });
      txt(ctx, 'at 8 last night.', 288, 240, { size: 19, weight: 600, color: '#4A5468' });
      ctx.restore();
    }

    /* 构成表 */
    var T = [
      ['主语', 'be 动词', '动词 -ing', '#8A6FD1'],
      ['I / he / she / it', 'was', 'working', '#4A7FE0'],
      ['you / we / they', 'were', 'working', '#2F8F7A']
    ];
    T.forEach(function (row, i) {
      var ap = seg(t, 6 + i * 1.4, 7 + i * 1.4);
      if (ap <= 0.01) return;
      var ty = 300 + i * 40;
      ctx.save();
      ctx.globalAlpha = ap;
      if (i === 0) {
        txt(ctx, row[0], 132, ty, { size: 11.5, weight: 700, color: '#9AA3B8' });
        txt(ctx, row[1], 396, ty, { size: 11.5, weight: 700, color: '#9AA3B8' });
        txt(ctx, row[2], 552, ty, { size: 11.5, weight: 700, color: '#9AA3B8' });
      } else {
        txt(ctx, row[0], 132, ty, { size: 14, weight: 600, color: '#4A5468' });
        txt(ctx, row[1], 396, ty, { size: 15, weight: 700, color: row[3] });
        txt(ctx, row[2], 552, ty, { size: 15, weight: 600, color: '#5C6B7A' });
      }
      ctx.restore();
    });

    /* when / while */
    var ww = seg(t, 11.6, 13);
    if (ww > 0.01) {
      ctx.save();
      ctx.globalAlpha = ww;
      line(ctx, 132, 424, 828, 424, 'rgba(150,140,175,.28)', 1.4);
      txt(ctx, 'when 后面常接一般过去时（突然发生的动作）', 132, 450, {
        size: 12.5, color: '#5B5170'
      });
      txt(ctx, 'while 后面常接过去进行时（持续的动作）', 132, 474, {
        size: 12.5, color: '#5B5170'
      });
      txt(ctx, 'I was reading when he came in.', 132, 500, {
        size: 12.5, weight: 600, color: '#6B57A8'
      });
      ctx.restore();
    }

    txt(ctx, '口诀   过去某刻正进行，was / were 加 -ing', 132, 528, {
      size: 14.5, weight: 700, color: '#6B57A8', alpha: seg(t, 14.6, 16)
    });
  };

  /* ---------- 4. 情态动词 ---------- */
  window.DRAW.modals = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFDF6', '#F0EFE2');
    head(ctx, '情态动词：表达能力、许可、义务', '后面一律接动词原形');

    var M = [
      ['can', '能、会', 'I can swim.', '#4A7FE0', 0.9],
      ['must', '必须', 'You must wear a helmet.', '#C24A38', 4.4],
      ['should', '应该', 'You should rest more.', '#2F8F7A', 7.9],
      ['may', '可以、可能', 'May I come in?', '#8A6FD1', 11.4],
      ['have to', '不得不', 'I have to go now.', '#D98A3D', 14.9],
      ['need', '需要', 'You need to hurry.', '#C2608A', 18.4]
    ];

    M.forEach(function (m, i) {
      var ap = seg(t, m[4], m[4] + 1.1);
      if (ap <= 0.01) return;
      var x0 = 56 + (i % 2) * 448, y0 = 118 + Math.floor(i / 2) * 108;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x0, y0, 424, 92, 14);
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      ctx.fill();
      ctx.strokeStyle = m[3];
      ctx.lineWidth = 1.8;
      ctx.stroke();

      txt(ctx, m[0], x0 + 22, y0 + 36, { size: 19, weight: 700, color: m[3] });
      txt(ctx, m[1], x0 + 22, y0 + 62, { size: 11.5, color: '#8A93A6' });
      txt(ctx, m[2], x0 + 150, y0 + 38, { size: 13, weight: 600, color: '#3A4560' });
      ctx.restore();
    });

    /* 三条铁律 */
    var R = seg(t, 22, 23.4);
    if (R > 0.01) {
      ctx.save();
      ctx.globalAlpha = R;
      txt(ctx, '三条铁律', 56, 456, { size: 12.5, weight: 700, color: '#3A4560' });
      txt(ctx, '① 后面接动词原形（不加 -s、-ed、-ing）', 56, 478, { size: 11.5, color: '#5C6B7A' });
      txt(ctx, '② 没有人称和数的变化（he can，不是 he cans）', 56, 498, { size: 11.5, color: '#5C6B7A' });
      txt(ctx, '③ 否定直接加 not（cannot / mustn’t / shouldn’t）', 56, 518, { size: 11.5, color: '#5C6B7A' });
      ctx.restore();
    }

    txt(ctx, '口诀   情态动词后原形，否定直接加 not', 620, 478, {
      size: 13.5, weight: 700, color: '#8A5A1E', alpha: seg(t, 24, 25.4)
    });
  };

  /* ---------- 5. 宾语从句（初中版） ---------- */
  window.DRAW.objectClauseMid = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F9FBFF', '#E8EEF9');
    head(ctx, '宾语从句：把一句话装进另一句话', '三看：引导词、语序、时态');

    /* 主句 */
    var ap1 = seg(t, 0.8, 2);
    if (ap1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = ap1;
      txt(ctx, 'He said', 74, 180, { size: 20, weight: 600, color: '#3A4560' });
      ctx.restore();
    }

    /* 从句盒子 */
    var bx = seg(t, 2.4, 4);
    if (bx > 0.01) {
      ctx.save();
      ctx.globalAlpha = bx;
      rr(ctx, 236, 146, 400, 62, 14);
      ctx.fillStyle = 'rgba(74,127,224,.1)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(74,127,224,.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      txt(ctx, '（that）he was busy.', 258, 186, { size: 19, weight: 600, color: '#2E5A8F' });
      txt(ctx, '宾语从句', 236, 136, { size: 11, weight: 700, color: '#4A7FE0' });
      ctx.restore();
    }

    /* 三看 */
    var K = [
      ['① 引导词', '陈述句 → that（可省）', '一般疑问句 → if / whether', '特殊疑问句 → 疑问词本身', '#4A7FE0', 5.4],
      ['② 语序', '一律用陈述语序', '主语在前，谓语在后', '不是问句语序！', '#2F8F7A', 9.4],
      ['③ 时态', '主句是现在时 → 从句时态不限', '主句是过去时 → 从句用相应过去时', '客观真理永远用一般现在时', '#8A6FD1', 13.4]
    ];
    K.forEach(function (k, i) {
      var ap = seg(t, k[5], k[5] + 1.1);
      if (ap <= 0.01) return;
      var y0 = 248 + i * 82;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 60, y0, 848, 70, 14);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,210,230,.7)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      rr(ctx, 60, y0, 6, 70, 3);
      ctx.fillStyle = k[4];
      ctx.fill();

      txt(ctx, k[0], 82, y0 + 26, { size: 13, weight: 700, color: k[4] });
      txt(ctx, k[1], 82, y0 + 48, { size: 11.5, color: '#5C6B7A' });
      txt(ctx, k[2], 420, y0 + 28, { size: 11.5, color: '#5C6B7A' });
      txt(ctx, k[3], 420, y0 + 50, { size: 11.5, color: '#8A93A6' });
      ctx.restore();
    });

    /* 错误示范 */
    var err = seg(t, 17.4, 18.8);
    if (err > 0.01) {
      ctx.save();
      ctx.globalAlpha = err;
      txt(ctx, '✗ Do you know where is he?', 60, 504, { size: 12.5, color: '#C24A38' });
      txt(ctx, '✓ Do you know where he is?', 360, 504, { size: 12.5, color: '#2F7B54' });
      ctx.restore();
    }

    txt(ctx, '口诀   引导词选对，语序用陈述，时态跟主句', 60, 530, {
      size: 13, weight: 700, color: '#2C5F91', alpha: seg(t, 19.6, 21)
    });
  };

  /* ---------- 6. 定语从句（初中版） ---------- */
  window.DRAW.relativeMid = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF9', '#F2EAF6');
    head(ctx, '定语从句：用一句话修饰一个名词', '人用 who，物用 which，that 都能用');

    /* 两个句子 */
    var ap1 = seg(t, 0.8, 2);
    if (ap1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = ap1;
      txt(ctx, 'The boy', 74, 172, { size: 20, weight: 700, color: '#A03A70' });
      txt(ctx, 'is my brother.', 190, 172, { size: 20, weight: 600, color: '#3A4560' });
      txt(ctx, 'He', 74, 220, { size: 20, weight: 700, color: '#4A7FE0' });
      txt(ctx, 'is playing football.', 114, 220, { size: 20, weight: 600, color: '#3A4560' });
      txt(ctx, '两句里说的是同一个人 → He ＝ The boy', 74, 254, {
        size: 11.5, color: '#8A93A6'
      });
      ctx.restore();
    }

    /* 合并动画 */
    var mv = ease(seg(t, 3.4, 5.6));
    var hx = lerp(74, 190, mv), hy = lerp(220, 172, mv);
    if (mv > 0.01 && mv < 0.995) {
      txt(ctx, 'He', hx, hy, { size: 20, weight: 700, color: '#4A7FE0', alpha: 1 - mv * 0.4 });
    }

    /* 结果句 */
    var res = seg(t, 6, 7.4);
    if (res > 0.01) {
      ctx.save();
      ctx.globalAlpha = res;
      rr(ctx, 60, 286, 848, 92, 16);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,180,215,.6)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      txt(ctx, 'The boy', 88, 340, { size: 20, weight: 700, color: '#A03A70' });
      txt(ctx, 'who', 188, 340, { size: 20, weight: 700, color: '#8A6FD1' });
      txt(ctx, 'is playing football', 244, 340, { size: 20, weight: 600, color: '#3A4560' });
      txt(ctx, 'is my brother.', 448, 340, { size: 20, weight: 600, color: '#3A4560' });

      txt(ctx, '先行词', 88, 366, { size: 10.5, weight: 700, color: '#A03A70' });
      txt(ctx, '关系词', 192, 366, { size: 10.5, weight: 700, color: '#8A6FD1' });
      txt(ctx, '从句（修饰 The boy）', 250, 366, { size: 10.5, weight: 700, color: '#8A93A6' });
      ctx.restore();
    }

    /* 三选一表 */
    var T = [
      ['先行词是人', 'who / that', 'The girl who sings well is my sister.', '#4A7FE0', 9.4],
      ['先行词是物', 'which / that', 'The book which I bought is new.', '#2F8F7A', 11.8],
      ['先行词是人或物', '只用 that（先行词有 the only、最高级等）', 'This is the best film that I have seen.', '#8A6FD1', 14.2]
    ];
    T.forEach(function (row, i) {
      var ap = seg(t, row[4], row[4] + 1.1);
      if (ap <= 0.01) return;
      var y0 = 400 + i * 42;
      ctx.save();
      ctx.globalAlpha = ap;
      txt(ctx, row[0], 74, y0, { size: 11.5, weight: 700, color: row[3] });
      txt(ctx, row[1], 210, y0, { size: 12.5, weight: 700, color: '#3A4560' });
      txt(ctx, row[2], 210, y0 + 20, { size: 11, color: '#7C8698' });
      ctx.restore();
    });

    txt(ctx, '口诀   人 who 物 which，that 都能用',
      74, 534, { size: 14, weight: 700, color: '#6B4E86', alpha: seg(t, 17.2, 18.6) });
  };
})();