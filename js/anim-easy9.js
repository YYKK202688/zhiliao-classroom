/* 小学篇追加：竖式乘法 / 小数 / 周长 / 体积容积 / 时间单位 / 近反义词 / 现在进行时 / 植物生长 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 竖式乘法 ---------- */
  window.DRAW.mulVertical = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FBE8D2');
    txt(ctx, '竖式乘法：从个位算起，满十进一', 44, 58, { size: 22, weight: 700, color: '#8A4E22' });
    txt(ctx, '两位数乘一位数，一位一位乘', 44, 86, { size: 13, color: '#8A7458' });

    var b = clamp(Math.round(p.b || 3), 2, 9);
    var a1 = 4, a2 = 2;
    var ones = a1 * b, tens = a2 * b + Math.floor(ones / 10);
    var prod = 24 * b;

    var x1 = 220, x2 = 280;
    txt(ctx, '2', x1, 150, { size: 38, weight: 700, color: '#2B2622', align: 'center' });
    txt(ctx, '4', x2, 150, { size: 38, weight: 700, color: '#2B2622', align: 'center' });
    txt(ctx, '×', 160, 218, { size: 26, weight: 700, color: '#8A7458' });
    txt(ctx, String(b), x2, 218, { size: 38, weight: 700, color: '#B0562E', align: 'center' });
    line(ctx, 140, 240, 320, 240, '#2B2622', 3);

    var s1 = seg(t, 2, 4), s2 = seg(t, 6, 8), s3 = seg(t, 11, 13);
    txt(ctx, String(Math.floor(ones / 10)) || '', x1 - 26, 226, {
      size: 15, weight: 700, color: '#2F8F7A', align: 'center', alpha: s1
    });
    txt(ctx, String(ones % 10), x2, 300, { size: 38, weight: 700, color: '#B0562E', align: 'center', alpha: s2 });
    txt(ctx, String(tens).slice(-1), x1, 300, { size: 38, weight: 700, color: '#B0562E', align: 'center', alpha: s3 });

    card(ctx, 400, 120, 510, 200);
    txt(ctx, '先算个位', 424, 152, { size: 12, color: '#8AA0B8' });
    txt(ctx, '4 × ' + b + ' ＝ ' + ones, 424, 186, { size: 22, weight: 700, color: '#B0562E', alpha: s1 });
    txt(ctx, '写 ' + (ones % 10) + '，进 ' + Math.floor(ones / 10), 424, 216, { size: 14, weight: 600, color: '#2F8F7A', alpha: s1 });
    line(ctx, 424, 234, 884, 234, 'rgba(190,170,145,.6)', 1.2);
    txt(ctx, '再算十位', 424, 262, { size: 12, color: '#8AA0B8', alpha: s2 });
    txt(ctx, '2 × ' + b + ' ＋ ' + Math.floor(ones / 10) + ' ＝ ' + tens, 424, 292, {
      size: 20, weight: 700, color: '#2E5A8F', alpha: s2
    });

    txt(ctx, '24 × ' + b + ' ＝ ' + prod, 300, 380, { size: 30, weight: 700, color: '#2B2622', align: 'center', alpha: seg(t, 14, 16) });
    txt(ctx, '验算：' + prod + ' ÷ ' + b + ' ＝ 24', 300, 418, { size: 13, color: '#8A7458', align: 'center', alpha: seg(t, 17, 19) });

    txt(ctx, '口诀：个位乘起，满十进一，进位别忘加', 480, 500, {
      size: 14.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 2. 小数初步 ---------- */
  window.DRAW.decimal = function (ctx, t, p) {
    bg(ctx, '#F7FBFF', '#E6EFFA');
    txt(ctx, '小数：把 1 平均分成 10 份', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '十分之几，就是零点几', 44, 86, { size: 13, color: '#6B87A0' });

    var k = clamp(Math.round(p.k || 3), 1, 9);
    var x0 = 90, y0 = 250, segW = 700 / 10;

    // 1 米的长条，分成 10 份
    rr(ctx, x0, y0, 700, 60, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#B9CFE2';
    ctx.lineWidth = 2;
    ctx.stroke();
    for (var i = 0; i < 10; i++) {
      var a = clamp(k - i, 0, 1);
      ctx.save();
      ctx.globalAlpha = a * 0.85;
      rr(ctx, x0 + i * segW + 1.5, y0 + 1.5, segW - 3, 57, 5);
      ctx.fillStyle = '#2F8F7A';
      ctx.fill();
      ctx.restore();
      txt(ctx, String(i + 1), x0 + i * segW + segW / 2, y0 - 10, {
        size: 11.5, color: '#8AA0B8', align: 'center'
      });
    }
    txt(ctx, '1 米', x0, y0 + 88, { size: 13, weight: 700, color: '#2E5A8F' });
    txt(ctx, '把 1 米平均分成 10 份，每份是 1 分米 = 0.1 米', x0, y0 + 116, { size: 12.5, color: '#6B87A0' });

    txt(ctx, k + ' 份 ＝ ' + k + '/10 米', 420, 150, { size: 22, weight: 700, color: '#2E5A8F' });
    txt(ctx, '＝ 0.' + k + ' 米', 640, 176, {
      size: 40, weight: 700, color: '#B0562E', glow: 'rgba(176,86,46,.25)', blur: 12
    });
    txt(ctx, '读作：零点' + '一二三四五六七八九'.charAt(k - 1), 420, 214, { size: 14, color: '#8A7458' });

    card(ctx, 90, 392, 800, 86);
    txt(ctx, '十分之几 → 一位小数；百分之几 → 两位小数', 116, 424, { size: 13.5, weight: 600, color: '#4A3B44' });
    txt(ctx, '例：7/10 ＝ 0.7　　' + k + '/100 ＝ 0.0' + k, 116, 454, { size: 13, color: '#6B87A0' });

    txt(ctx, '口诀：十分之几就是零点几，小数点后一位十分位', 480, 514, {
      size: 14, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 3. 周长 ---------- */
  window.DRAW.perimeter = function (ctx, t, p) {
    bg(ctx, '#FFFDF6', '#F3EBDC');
    txt(ctx, '周长：绕图形一圈的长度', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '长方形周长 ＝（长＋宽）× 2', 44, 86, { size: 13, color: '#8A7458' });

    var w = clamp(Math.round(p.w || 6), 3, 9);
    var h = clamp(Math.round(p.h || 4), 2, 6);
    var s = 40, x0 = 150, y0 = 150;

    rr(ctx, x0, y0, w * s, h * s, 6);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    ctx.fill();

    // 描边动画
    var per = 2 * (w + h);
    var prog = ease(seg(t, 2, 12)) * per;
    var P5 = [[x0, y0], [x0 + w * s, y0], [x0 + w * s, y0 + h * s], [x0, y0 + h * s], [x0, y0]];
    var lens = [w, h, w, h];
    var acc = 0;
    ctx.save();
    ctx.strokeStyle = '#C24A38';
    ctx.lineWidth = 5;
    ctx.shadowColor = 'rgba(194,74,56,.3)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    var started = false;
    for (var i = 0; i < 4; i++) {
      var f = clamp((prog - acc) / lens[i], 0, 1);
      if (f <= 0) break;
      var p1 = P5[i], p2 = P5[i + 1];
      if (!started) { ctx.moveTo(p1[0], p1[1]); started = true; }
      ctx.lineTo(lerp(p1[0], p2[0], f), lerp(p1[1], p2[1], f));
      acc += lens[i];
    }
    ctx.stroke();
    ctx.restore();

    txt(ctx, '长 ' + w + ' 厘米', x0 + (w * s) / 2, y0 - 14, { size: 13, weight: 700, color: '#2E5A8F', align: 'center' });
    txt(ctx, '宽 ' + h + ' 厘米', x0 - 74, y0 + (h * s) / 2, { size: 13, weight: 700, color: '#2E5A8F', align: 'center' });

    card(ctx, 560, 130, 360, 220);
    txt(ctx, '四条边加起来', 584, 162, { size: 12, color: '#A08A6E' });
    txt(ctx, w + ' ＋ ' + h + ' ＋ ' + w + ' ＋ ' + h, 584, 200, { size: 19, weight: 700, color: '#4A3B44' });
    txt(ctx, '＝（' + w + ' ＋ ' + h + '）× 2', 584, 240, { size: 19, weight: 700, color: '#2E5A8F' });
    txt(ctx, '＝ ' + 2 * (w + h) + ' 厘米', 584, 288, {
      size: 24, weight: 700, color: '#C24A38', alpha: seg(t, 12, 14), glow: 'rgba(194,74,56,.22)', blur: 10
    });
    txt(ctx, '单位是“厘米”，不是平方厘米', 584, 320, { size: 11.5, color: '#A08A6E' });

    txt(ctx, '口诀：周长绕一圈，长宽各两遍', 480, 430, {
      size: 15, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 4. 体积与容积 ---------- */
  window.DRAW.volume = function (ctx, t, p) {
    bg(ctx, '#F9F8FF', '#EDEAF8');
    txt(ctx, '体积与容积：占多大地方', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '1 立方厘米的小方块，能堆几个？', 44, 86, { size: 13, color: '#7B72A3' });

    var cw = 40, x0 = 120, y0 = 300;
    var nx = 4, ny = 2, nz = 2;
    var total = 0;

    for (var layer = 0; layer < nz; layer++) {
      for (var row = 0; row < ny; row++) {
        for (var col = 0; col < nx; col++) {
          var idx = layer * nx * ny + row * nx + col;
          var a = seg(t, 1 + idx * 0.18, 1.6 + idx * 0.18);
          if (a <= 0.02) continue;
          var cx = x0 + col * cw - layer * 26 + layer * 0;
          var cy = y0 - row * cw - layer * 30;
          ctx.save();
          ctx.globalAlpha = a;
          poly(ctx, [[cx, cy], [cx + cw, cy], [cx + cw, cy + cw], [cx, cy + cw]], 'rgba(138,111,209,.55)', 'rgba(90,70,150,.5)', 1.2);
          poly(ctx, [[cx, cy], [cx + 16, cy - 16], [cx + cw + 16, cy - 16], [cx + cw, cy]], 'rgba(138,111,209,.32)', 'rgba(90,70,150,.4)', 1.1);
          poly(ctx, [[cx + cw, cy], [cx + cw + 16, cy - 16], [cx + cw + 16, cy + cw - 16], [cx + cw, cy + cw]], 'rgba(138,111,209,.42)', 'rgba(90,70,150,.4)', 1.1);
          ctx.restore();
          total++;
        }
      }
    }

    txt(ctx, '4 × 2 × 2 ＝ ' + total + ' 个小方块', 120, 400, { size: 15, weight: 700, color: '#453A78' });
    txt(ctx, '就是 ' + total + ' 立方厘米（cm³）', 120, 430, { size: 20, weight: 700, color: '#8A6FD1', alpha: seg(t, 12, 14) });

    card(ctx, 470, 120, 466, 240);
    txt(ctx, '体积 ＝ 长 × 宽 × 高', 494, 156, { size: 16, weight: 700, color: '#453A78' });
    txt(ctx, '容积：里面能装多少', 494, 196, { size: 16, weight: 700, color: '#2F8F7A' });
    txt(ctx, '1 升（L）＝ 1000 毫升（mL）', 494, 232, { size: 14.5, weight: 600, color: '#2E5A8F' });
    txt(ctx, '1 立方分米 ＝ 1 升', 494, 262, { size: 13.5, color: '#6B6157' });
    txt(ctx, '1 立方厘米 ＝ 1 毫升', 494, 290, { size: 13.5, color: '#6B6157' });
    txt(ctx, '（体积从外面量，容积从里面量）', 494, 324, { size: 11.5, color: '#A08A6E' });

    txt(ctx, '口诀：体积长宽高相乘，升和毫升进率一千', 480, 452, {
      size: 14.5, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 17, 19)
    });
  };

  /* ---------- 5. 时间单位 ---------- */
  window.DRAW.timeUnit = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#F6E8D6');
    txt(ctx, '时间单位：时、分、秒，进率都是 60', 44, 58, { size: 22, weight: 700, color: '#8A4E22' });
    txt(ctx, '相邻单位之间乘 60 或除以 60', 44, 86, { size: 13, color: '#8A7458' });

    var CX = [260, 480, 700], CY = 220;
    var NAMES = ['时', '分', '秒'];
    var COLORS = ['#E8734A', '#4A7FE0', '#2F8F7A'];
    for (var i = 0; i < 3; i++) {
      circle(ctx, CX[i], CY, 52, '#FFFFFF', COLORS[i], 3);
      txt(ctx, NAMES[i], CX[i], CY + 10, { size: 26, weight: 700, color: COLORS[i], align: 'center' });
    }
    arrow(ctx, CX[0] + 58, CY - 18, CX[1] - 58, CY - 18, '#C26740', 2.6, 11, null);
    arrow(ctx, CX[1] + 58, CY - 18, CX[2] - 58, CY - 18, '#C26740', 2.6, 11, null);
    txt(ctx, '×60', (CX[0] + CX[1]) / 2, CY - 30, { size: 15, weight: 700, color: '#C26740', align: 'center' });
    txt(ctx, '×60', (CX[1] + CX[2]) / 2, CY - 30, { size: 15, weight: 700, color: '#C26740', align: 'center' });
    arrow(ctx, CX[1] - 58, CY + 22, CX[0] + 58, CY + 22, '#2E5A8F', 2.2, 10, null);
    arrow(ctx, CX[2] - 58, CY + 22, CX[1] + 58, CY + 22, '#2E5A8F', 2.2, 10, null);
    txt(ctx, '÷60', (CX[0] + CX[1]) / 2, CY + 44, { size: 14, weight: 700, color: '#2E5A8F', align: 'center' });
    txt(ctx, '÷60', (CX[1] + CX[2]) / 2, CY + 44, { size: 14, weight: 700, color: '#2E5A8F', align: 'center' });

    card(ctx, 150, 320, 660, 120);
    txt(ctx, '换算练习', 176, 350, { size: 12, color: '#A08A6E' });
    txt(ctx, '2 时 ＝ 2×60 ＝ 120 分', 176, 384, { size: 16, weight: 700, color: '#B0562E', alpha: seg(t, 6, 8) });
    txt(ctx, '120 分 ＝ 120×60 ＝ 7200 秒', 176, 414, { size: 16, weight: 700, color: '#2E5A8F', alpha: seg(t, 11, 13) });

    txt(ctx, '口诀：时分秒，进率 60；大变小乘，小变大除', 480, 486, {
      size: 14.5, weight: 700, color: '#8A4E22', align: 'center', alpha: seg(t, 17, 19)
    });
    txt(ctx, '（1 天 ＝ 24 小时，1 时 ＝ 60 分，1 分 ＝ 60 秒）', 480, 512, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 6. 近义词与反义词 ---------- */
  window.DRAW.synonym = function (ctx, t) {
    bg(ctx, '#FFFCF4', '#F2E9D8');
    txt(ctx, '近义词与反义词', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '意思相近是近义词，意思相反是反义词', 44, 86, { size: 13, color: '#8A7458' });

    var ROWS = [
      { w: '高兴', near: '快乐', far: '难过', t0: 2 },
      { w: '美丽', near: '漂亮', far: '丑陋', t0: 7 },
      { w: '安静', near: '寂静', far: '吵闹', t0: 12 }
    ];
    for (var i = 0; i < 3; i++) {
      var r = ROWS[i];
      var a = ease(seg(t, r.t0, r.t0 + 1.2));
      if (a <= 0.02) continue;
      var y = 160 + i * 100;

      txt(ctx, r.w, 120, y + 8, { size: 30, font: KAI, weight: 700, color: '#3A2E22', alpha: a });

      arrow(ctx, 200, y - 22, 380, y - 22, 'rgba(47,143,122,.8)', 2.4, 10, null);
      txt(ctx, '近义', 290, y - 34, { size: 12, weight: 700, color: '#2F8F7A', align: 'center', alpha: a });
      txt(ctx, r.near, 396, y - 10, { size: 26, font: KAI, color: '#2F8F7A', alpha: a });

      arrow(ctx, 200, y + 34, 380, y + 34, 'rgba(194,74,56,.75)', 2.2, 10, null);
      txt(ctx, '反义', 290, y + 50, { size: 12, weight: 700, color: '#C24A38', align: 'center', alpha: a });
      txt(ctx, r.far, 396, y + 46, { size: 26, font: KAI, color: '#C24A38', alpha: a });
    }

    card(ctx, 560, 130, 360, 280);
    txt(ctx, '怎么找', 584, 162, { size: 12, color: '#A08A6E' });
    txt(ctx, '① 先想这个词的意思', 584, 198, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '② 近义：换一个意思差不多的词', 584, 228, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '③ 反义：加“不”想一想，或找对立面', 584, 258, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '④ 放进句子读一读，通不通顺', 584, 288, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '例：高兴的近义词是快乐，反义词是难过', 584, 330, { size: 12, color: '#8A7458' });
    txt(ctx, '（反义词不唯一，要看语境）', 584, 358, { size: 12, color: '#A08A6E' });

    txt(ctx, '口诀：近义换词意思不变，反义换词意思相反', 480, 470, {
      size: 14.5, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 7. 现在进行时 ---------- */
  window.DRAW.presCont = function (ctx, t) {
    bg(ctx, '#FBF7FF', '#EFE7FA');
    txt(ctx, '现在进行时：正在做的事', 44, 58, { size: 22, weight: 700, color: '#5B3E86' });
    txt(ctx, 'be 动词 ＋ 动词 -ing，表示“正在……”', 44, 86, { size: 13, color: '#8A7AA8' });

    var ROWS = [
      { sub: 'I', be: 'am', verb: 'running', zh: '我正在跑步', t0: 2 },
      { sub: 'She', be: 'is', verb: 'reading', zh: '她正在读书', t0: 7 },
      { sub: 'They', be: 'are', verb: 'playing', zh: '他们正在玩', t0: 12 }
    ];
    for (var i = 0; i < 3; i++) {
      var r = ROWS[i];
      var a = ease(seg(t, r.t0, r.t0 + 1.2));
      if (a <= 0.02) continue;
      var y = 150 + i * 74;
      txt(ctx, r.sub, 90, y, { size: 22, weight: 700, color: '#4A3B44', alpha: a });
      txt(ctx, r.be, 230, y, { size: 22, weight: 700, color: '#4A7FE0', alpha: a });
      txt(ctx, r.verb, 310, y, { size: 22, weight: 700, color: '#C2608A', alpha: a });
      txt(ctx, r.zh, 520, y, { size: 13, color: '#A0708C', alpha: a });
    }

    card(ctx, 90, 372, 800, 118);
    txt(ctx, '-ing 怎么加', 114, 400, { size: 12, weight: 700, color: '#5B3E86' });
    txt(ctx, '一般直接加：play → playing', 114, 428, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '去 e 再加：make → making', 114, 452, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '双写尾字母：run → running', 420, 428, { size: 13.5, color: '#4A3B44' });
    txt(ctx, '特殊：lie → lying，die → dying', 420, 452, { size: 13.5, color: '#4A3B44' });

    txt(ctx, '口诀：be＋ing，正在做；去 e 双写要分清', 480, 514, {
      size: 14.5, weight: 700, color: '#5B3E86', align: 'center', alpha: seg(t, 16, 18)
    });
  };

  /* ---------- 8. 植物的生长 ---------- */
  window.DRAW.plantGrow = function (ctx, t) {
    bg(ctx, '#FBFFFA', '#E7F4E9');
    txt(ctx, '植物的生长：从种子到开花', 44, 58, { size: 22, weight: 700, color: '#2F6B45' });
    txt(ctx, '萌发要水、空气、适宜温度；生长还要阳光', 44, 86, { size: 13, color: '#6B8A76' });

    var x0 = 110, y0 = 360;
    line(ctx, 80, y0 + 30, 880, y0 + 30, 'rgba(140,120,90,.5)', 3);

    // 1 种子
    var s1 = seg(t, 1, 2.4);
    if (s1 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s1;
      ctx.translate(x0, y0 + 16);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 14, -0.3, 0, TAU);
      ctx.fillStyle = '#C9A46A';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,90,50,.5)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, '种子', x0, y0 + 56, { size: 12, weight: 700, color: '#8A7458', align: 'center', alpha: s1 });
    }

    // 2 发芽
    var s2 = seg(t, 4, 6);
    if (s2 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s2;
      line(ctx, x0 + 190, y0 + 14, x0 + 190, y0 - 44 * s2, '#5F8A4E', 4);
      line(ctx, x0 + 190, y0 - 6, x0 + 208, y0 + 6, '#8A7458', 2);
      line(ctx, x0 + 190, y0 - 6, x0 + 172, y0 + 4, '#8A7458', 2);
      txt(ctx, '发芽（先长根）', x0 + 190, y0 + 58, { size: 12, weight: 700, color: '#2F8F7A', align: 'center', alpha: s2 });
      ctx.restore();
    }

    // 3 幼苗
    var s3 = seg(t, 8, 10);
    if (s3 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s3;
      var hx = x0 + 380;
      line(ctx, hx, y0 + 14, hx, y0 - 90 * s3, '#5F8A4E', 5);
      ctx.save();
      ctx.translate(hx, y0 - 60 * s3);
      ctx.rotate(-0.6);
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 10, 0, 0, TAU);
      ctx.fillStyle = 'rgba(95,164,99,.85)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(hx, y0 - 80 * s3);
      ctx.rotate(0.5);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 9, 0, 0, TAU);
      ctx.fillStyle = 'rgba(95,164,99,.7)';
      ctx.fill();
      ctx.restore();
      txt(ctx, '幼苗', hx, y0 + 58, { size: 12, weight: 700, color: '#2F6B45', align: 'center', alpha: s3 });
      ctx.restore();
    }

    // 4 开花
    var s4 = seg(t, 12, 15);
    if (s4 > 0.02) {
      ctx.save();
      ctx.globalAlpha = s4;
      var fx2 = x0 + 580;
      line(ctx, fx2, y0 + 14, fx2, y0 - 130, '#5F8A4E', 5);
      for (var p2 = 0; p2 < 6; p2++) {
        var pa = p2 * TAU / 6;
        ctx.save();
        ctx.translate(fx2 + Math.cos(pa) * 20, y0 - 140 + Math.sin(pa) * 20);
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 9, pa, 0, TAU);
        ctx.fillStyle = 'rgba(226,130,160,.85)';
        ctx.fill();
        ctx.restore();
      }
      circle(ctx, fx2, y0 - 140, 11, '#F0B429');
      txt(ctx, '开花', fx2, y0 + 58, { size: 12, weight: 700, color: '#C2608A', align: 'center', alpha: s4 });
      ctx.restore();
    }

    var chips = [['水', '#4A7FE0'], ['空气', '#2F8F7A'], ['适宜温度', '#D98A3D'], ['阳光', '#F0B429']];
    for (var c = 0; c < 4; c++) {
      var ca = seg(t, 16 + c * 0.8, 17 + c * 0.8);
      var cx = 90 + c * 200, cy = 448;
      ctx.save();
      ctx.globalAlpha = ca * 0.95;
      rr(ctx, cx, cy - 22, 170, 40, 11);
      ctx.fillStyle = chips[c][1] + '1E';
      ctx.fill();
      ctx.strokeStyle = chips[c][1] + '66';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, chips[c][0], cx + 85, cy + 3, { size: 13.5, weight: 700, color: chips[c][1], align: 'center', alpha: ca });
    }

    txt(ctx, '口诀：发芽靠水气温度，长大还要晒太阳', 480, 514, {
      size: 14, weight: 700, color: '#2F6B45', align: 'center', alpha: seg(t, 20, 22)
    });
  };
})();