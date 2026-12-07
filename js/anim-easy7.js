/* 小学篇追加：乘法意义 / 长方形面积 / 认识钟表 / 标点符号 / 名词复数 / 磁铁两极 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 乘法的意义 ---------- */
  function apple(ctx, x, y, r, a) {
    if (a <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = a;
    circle(ctx, x, y, r, '#E8734A');
    circle(ctx, x - r * 0.34, y - r * 0.34, r * 0.24, 'rgba(255,255,255,.5)');
    line(ctx, x, y - r + 1, x, y - r - 7, '#7A4B2A', 2.5);
    poly(ctx, [[x, y - r - 5], [x + 10, y - r - 11], [x + 4, y - r - 1]], '#5FA463');
    ctx.restore();
  }

  window.DRAW.mult = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FFE7D2');
    txt(ctx, '乘法：把“几个几”写成一道算式', 44, 62, { size: 23, weight: 700, color: '#8A4E22' });
    txt(ctx, '一样多的几份，一份一份加太麻烦', 44, 90, { size: 13, color: '#8A7458' });

    var g = clamp(Math.round(p.g || 3), 2, 5);
    var n = clamp(Math.round(p.n || 4), 2, 5);
    var sx = 78, sy = 132, cw = 60, ch = 62;
    var total = g * n;

    for (var j = 0; j < g; j++) {
      for (var i = 0; i < n; i++) {
        var a = ease(seg(t, 1 + j * 1.9 + i * 0.1, 1.7 + j * 1.9 + i * 0.1));
        apple(ctx, sx + i * cw + cw / 2, sy + j * ch + ch / 2, 14, a);
      }
      if (t > 1.6 + j * 1.9) {
        txt(ctx, '第 ' + (j + 1) + ' 行', sx - 14, sy + j * ch + ch / 2 + 5, {
          size: 12, color: '#A08A6E', align: 'right', alpha: seg(t, 1.6 + j * 1.9, 2.4 + j * 1.9)
        });
      }
    }

    card(ctx, 494, 116, 418, 272);
    txt(ctx, '每行 ' + n + ' 个，共 ' + g + ' 行', 522, 152, { size: 14, color: '#8A7458' });
    var addArr = [];
    for (var k = 0; k < g; k++) addArr.push(n);
    txt(ctx, addArr.join('＋') + '＝' + total, 522, 200, {
      size: 19, weight: 700, color: '#2E4F73', alpha: seg(t, 6, 8)
    });
    txt(ctx, '↓ 写成乘法更简单', 522, 232, { size: 12, color: '#A08A6E', alpha: seg(t, 9, 11) });
    txt(ctx, g + ' × ' + n + ' ＝ ' + total, 522, 288, {
      size: 36, weight: 700, color: '#B0562E', alpha: seg(t, 11, 13), glow: 'rgba(232,115,74,.3)', blur: 12
    });
    txt(ctx, '读作：“' + g + ' 乘 ' + n + '”', 522, 322, { size: 14, color: '#6B6157', alpha: seg(t, 14, 16) });
    txt(ctx, g + ' 个 ' + n + ' 相加 ＝ ' + n + ' 个 ' + g + ' 相加', 522, 352, {
      size: 12, color: '#8A7458', alpha: seg(t, 17, 19)
    });

    txt(ctx, '口诀：几个几相加，就用乘法算', 494, 420, {
      size: 15, weight: 700, color: '#2F8F7A', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 2. 长方形面积 ---------- */
  window.DRAW.areaRect = function (ctx, t, p) {
    bg(ctx, '#F6FBFF', '#E4EFFA');
    txt(ctx, '长方形面积：用方格铺一铺', 44, 62, { size: 23, weight: 700, color: '#244A72' });
    txt(ctx, '1 个小方格 = 1 平方厘米', 44, 90, { size: 13, color: '#6B87A0' });

    var w = clamp(Math.round(p.w || 5), 2, 8);
    var h = clamp(Math.round(p.h || 3), 2, 5);
    var cs = 42, gx = 116, gy = 138;
    var cols = 9, rows = 6;
    var total = w * h;
    var fill = ease(seg(t, 2, 11)) * total;

    rr(ctx, gx, gy, cols * cs, rows * cs, 10);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    for (var i = 0; i <= cols; i++) line(ctx, gx + i * cs, gy, gx + i * cs, gy + rows * cs, 'rgba(150,180,210,.3)', 1);
    for (var j = 0; j <= rows; j++) line(ctx, gx, gy + j * cs, gx + cols * cs, gy + j * cs, 'rgba(150,180,210,.3)', 1);

    for (j = 0; j < h; j++) {
      for (i = 0; i < w; i++) {
        var idx = j * w + i;
        var a = clamp(fill - idx, 0, 1);
        if (a <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = a * 0.92;
        rr(ctx, gx + i * cs + 2.5, gy + j * cs + 2.5, cs - 5, cs - 5, 5);
        ctx.fillStyle = '#2F8F7A';
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(43,38,34,.55)';
    ctx.lineWidth = 2.4;
    rr(ctx, gx, gy, w * cs, h * cs, 6);
    ctx.stroke();
    ctx.restore();

    var by = gy + h * cs;
    rr(ctx, gx - 6, by + 10, w * cs + 12, 46, 8);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    line(ctx, gx, by + 24, gx + w * cs, by + 24, '#4A7FE0', 1.6);
    line(ctx, gx, by + 18, gx, by + 30, '#4A7FE0', 1.6);
    line(ctx, gx + w * cs, by + 18, gx + w * cs, by + 30, '#4A7FE0', 1.6);
    txt(ctx, '长 ' + w + ' 厘米', gx + (w * cs) / 2, by + 48, { size: 13, color: '#2E5A8F', align: 'center' });

    line(ctx, gx - 24, gy, gx - 24, by, '#4A7FE0', 1.6);
    line(ctx, gx - 30, gy, gx - 18, gy, '#4A7FE0', 1.6);
    line(ctx, gx - 30, by, gx - 18, by, '#4A7FE0', 1.6);
    ctx.save();
    ctx.translate(gx - 38, gy + (h * cs) / 2);
    ctx.rotate(-Math.PI / 2);
    txt(ctx, '宽 ' + h + ' 厘米', 0, 0, { size: 13, color: '#2E5A8F', align: 'center' });
    ctx.restore();

    card(ctx, 600, 138, 330, 258);
    txt(ctx, '每行 ' + w + ' 格', 626, 176, { size: 14, color: '#6B87A0' });
    txt(ctx, '一共 ' + h + ' 行', 626, 204, { size: 14, color: '#6B87A0' });
    txt(ctx, '★ ' + w + ' × ' + h + ' ＝ ' + total, 626, 264, {
      size: 28, weight: 700, color: '#2F8F7A', alpha: seg(t, 9, 11), glow: 'rgba(47,143,122,.28)', blur: 10
    });
    txt(ctx, '就是 ' + total + ' 平方厘米', 626, 300, { size: 15, weight: 600, color: '#2E5A8F', alpha: seg(t, 11, 13) });
    txt(ctx, '（不是 ' + total + ' 厘米哦）', 626, 328, { size: 12, color: '#A08A6E', alpha: seg(t, 13, 15) });
    txt(ctx, '口诀：长方形面积＝长×宽', 600, 428, { size: 15, weight: 700, color: '#B0562E', alpha: seg(t, 19, 21) });
  };

  /* ---------- 3. 认识钟表 ---------- */
  window.DRAW.clock = function (ctx, t, p) {
    bg(ctx, '#F9FBFF', '#E8F2FC');
    txt(ctx, '认识钟表：短针看时，长针看分', 44, 60, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '分针转一圈，时针刚好走一大格', 44, 88, { size: 13, color: '#6B87A0' });

    var h = clamp(Math.round(p.hour || 3), 1, 12);
    var cx = 268, cy = 300, R = 146;
    var mp = ease(seg(t, 7, 21));

    ctx.save();
    ctx.shadowColor = 'rgba(70,110,160,.18)';
    ctx.shadowBlur = 26;
    circle(ctx, cx, cy, R, '#FFFFFF', '#CFE0F2', 3);
    ctx.restore();
    circle(ctx, cx, cy, R - 9, null, 'rgba(200,220,240,.9)', 1.2);

    for (var i = 0; i < 60; i++) {
      var ang = -Math.PI / 2 + (i * TAU) / 60;
      var maj = i % 5 === 0;
      var r1 = R - (maj ? 19 : 11), r2 = R - 9;
      line(ctx, cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1,
        cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2,
        maj ? '#5C7FA6' : 'rgba(150,175,200,.6)', maj ? 2.4 : 1.2);
    }
    for (var n2 = 1; n2 <= 12; n2++) {
      var a2 = -Math.PI / 2 + (n2 * TAU) / 12;
      txt(ctx, String(n2), cx + Math.cos(a2) * (R - 36), cy + Math.sin(a2) * (R - 36) + 7, {
        size: 19, weight: 700, color: '#2E4F73', align: 'center'
      });
    }

    var am = -Math.PI / 2 + mp * TAU;
    line(ctx, cx, cy, cx + Math.cos(am) * (R - 28), cy + Math.sin(am) * (R - 28), '#2F8F7A', 4.5, null, 'rgba(47,143,122,.35)');
    var ah = -Math.PI / 2 + ((h % 12) * TAU) / 12 + mp * (TAU / 12);
    line(ctx, cx, cy, cx + Math.cos(ah) * (R * 0.56), cy + Math.sin(ah) * (R * 0.56), '#B0562E', 7, null, 'rgba(176,86,46,.3)');
    circle(ctx, cx, cy, 8, '#2E4F73');
    circle(ctx, cx, cy, 3.5, '#FFFFFF');

    var h2 = (h % 12) + 1;
    card(ctx, 512, 116, 372, 180);
    txt(ctx, '现在的时间', 538, 148, { size: 12, color: '#8AA0B8' });
    var showH = mp < 0.5 ? h : h2;
    var hA = 0.58 + 0.42 * Math.abs(mp - 0.5) * 2;
    txt(ctx, showH + ':00', 538, 206, {
      size: 46, weight: 700, color: mp < 0.5 ? '#244A72' : '#B0562E', alpha: hA
    });
    txt(ctx, mp < 0.5 ? '短针指 ' + h + '，长针指 12' : '短针走到 ' + h2 + '，长针回到 12', 538, 240, { size: 13, color: '#6B87A0' });
    txt(ctx, '分针走 1 大格 ＝ 5 分钟', 538, 270, { size: 13, color: '#6B87A0' });

    card(ctx, 512, 310, 372, 96);
    txt(ctx, '口诀', 538, 338, { size: 11.5, color: '#2F8F7A' });
    txt(ctx, '短针看时，长针看分', 538, 368, { size: 17, weight: 700, color: '#2E4F73' });
    txt(ctx, '分针一圈 ＝ 60 分 ＝ 1 小时', 538, 392, { size: 12, color: '#6B87A0' });
  };

  /* ---------- 4. 标点符号 ---------- */
  window.DRAW.punct = function (ctx, t) {
    bg(ctx, '#FFFCF6', '#F7EBDC');
    txt(ctx, '标点符号：一句话，四种语气', 44, 60, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '标点不同，语气和意思就不一样', 44, 88, { size: 13, color: '#8A7458' });

    var P = [
      { ch: '，', name: '逗号', use: '句中停顿', tone: '停一下，话还没说完', color: '#4A7FE0' },
      { ch: '。', name: '句号', use: '一句话说完', tone: '说完了，语气平静', color: '#2F8F7A' },
      { ch: '？', name: '问号', use: '提出问题', tone: '在提问，等着回答', color: '#D98A3D' },
      { ch: '！', name: '叹号', use: '强烈语气', tone: '感叹、惊讶、激动', color: '#E8734A' }
    ];
    var active = t < 3 ? -1 : t < 8 ? 0 : t < 13 ? 1 : t < 18 ? 2 : 3;
    var base = '今天天气真好';

    ctx.save();
    ctx.font = '400 40px ' + KAI;
    var bw = ctx.measureText(base).width;
    ctx.restore();
    var bx = 480 - bw / 2;
    txt(ctx, base, bx, 190, { size: 40, font: KAI, color: '#3A2E22' });

    if (active >= 0) {
      var pt = P[active];
      var pop = ease(seg(t, active === 0 ? 3 : active === 1 ? 8 : active === 2 ? 13 : 18, (active === 0 ? 3 : active === 1 ? 8 : active === 2 ? 13 : 18) + 1));
      txt(ctx, pt.ch, bx + bw + 8, 196 + (1 - pop) * 10, {
        size: 40, font: KAI, weight: 700, color: pt.color, alpha: pop, glow: pt.color, blur: 10
      });
      txt(ctx, '读起来：' + pt.tone, 480, 246, {
        size: 15, weight: 600, color: pt.color, align: 'center', alpha: pop
      });
    } else {
      txt(ctx, '这句话，你会用哪个标点？', 480, 246, { size: 15, color: '#8A7458', align: 'center' });
    }

    for (var i = 0; i < 4; i++) {
      var cx = 60 + i * 216, cy = 340, cw = 200, chh = 142;
      var on = i === active;
      ctx.save();
      if (on) {
        ctx.shadowColor = 'rgba(120,80,50,.18)';
        ctx.shadowBlur = 22;
        ctx.shadowOffsetY = 8;
      }
      rr(ctx, cx, cy - (on ? 8 : 0), cw, chh, 18);
      ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,.72)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = on ? P[i].color : 'rgba(200,180,160,.5)';
      ctx.lineWidth = on ? 2.2 : 1.2;
      rr(ctx, cx, cy - (on ? 8 : 0), cw, chh, 18);
      ctx.stroke();
      ctx.restore();

      txt(ctx, P[i].ch, cx + cw / 2, cy + 66 - (on ? 8 : 0), {
        size: 48, font: KAI, weight: 700, color: P[i].color, align: 'center',
        alpha: on ? 1 : 0.6
      });
      txt(ctx, P[i].name, cx + cw / 2, cy + 96 - (on ? 8 : 0), {
        size: 14, weight: 700, color: on ? '#2B2622' : '#8A7458', align: 'center'
      });
      txt(ctx, P[i].use, cx + cw / 2, cy + 120 - (on ? 8 : 0), {
        size: 11.5, color: '#A08A6E', align: 'center'
      });
    }

    txt(ctx, '口诀：句号说完，逗号停顿，问号提问，叹号感叹', 480, 508, {
      size: 14.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 5. 名词复数 ---------- */
  window.DRAW.plural = function (ctx, t) {
    bg(ctx, '#FBF7FF', '#EFE7FA');
    txt(ctx, '名词复数：一个变多个', 44, 60, { size: 22, weight: 700, color: '#5B3E86' });
    txt(ctx, '四种最常见的变化，一次看清', 44, 88, { size: 13, color: '#8A7AA8' });

    var ROWS = [
      { s: 'cat', base: 'cat', suf: 's', rule: '一般直接加 -s', color: '#2F8F7A' },
      { s: 'box', base: 'box', suf: 'es', rule: 's / x / ch / sh 加 -es', color: '#4A7FE0' },
      { s: 'baby', base: 'bab', suf: 'ies', rule: '辅音＋y，变 y 为 ies', color: '#D98A3D' },
      { s: 'child', base: 'child', suf: 'ren', rule: '不规则变化，要死记', color: '#E8734A' }
    ];

    for (var i = 0; i < 4; i++) {
      var r = ROWS[i];
      var y = 148 + i * 88;
      var a = ease(seg(t, 1.4 + i * 4.3, 2.6 + i * 4.3));
      if (a <= 0.02) continue;
      var sa = ease(seg(t, 2.6 + i * 4.3, 3.6 + i * 4.3));

      txt(ctx, r.s, 70, y + 8, { size: 26, weight: 700, color: '#3A2E53', alpha: a });
      arrow(ctx, 190, y, 240, y, 'rgba(120,100,160,.55)', 2, 9, null);
      ctx.save();
      ctx.font = '700 26px ' + FAM;
      var bw = ctx.measureText(r.base).width;
      ctx.restore();
      txt(ctx, r.base, 262, y + 8, { size: 26, weight: 700, color: a > 0.5 ? '#3A2E53' : '#3A2E53', alpha: a });
      txt(ctx, r.suf, 262 + bw, y + 8, {
        size: 26, weight: 700, color: r.color, alpha: sa, glow: r.color, blur: 8
      });

      ctx.save();
      ctx.globalAlpha = a * 0.95;
      rr(ctx, 590, y - 24, 316, 46, 12);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(160,140,190,.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, r.rule, 606, y + 7, { size: 14, weight: 600, color: r.color, alpha: a });
    }

    txt(ctx, '口诀：一般加 s，s/x/ch/sh 加 es，辅音＋y 变 ies，特殊死记', 480, 508, {
      size: 14, weight: 700, color: '#5B3E86', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 6. 磁铁两极 ---------- */
  function barMagnet(ctx, x, y, w, h, leftColor, rightColor, leftLabel, rightLabel) {
    ctx.save();
    rr(ctx, x, y, w, h, 12);
    ctx.fillStyle = leftColor;
    ctx.fill();
    rr(ctx, x, y, w, h, 12);
    ctx.clip();
    ctx.fillStyle = rightColor;
    ctx.fillRect(x + w / 2, y, w / 2, h);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(60,60,80,.22)';
    ctx.lineWidth = 1.6;
    rr(ctx, x, y, w, h, 12);
    ctx.stroke();
    line(ctx, x + w / 2, y + 6, x + w / 2, y + h - 6, 'rgba(255,255,255,.5)', 1.2);
    ctx.restore();
    txt(ctx, leftLabel || 'S', x + w / 4, y + h / 2 + 11, { size: 30, weight: 700, color: '#FFFFFF', align: 'center' });
    txt(ctx, rightLabel || 'N', x + (w * 3) / 4, y + h / 2 + 11, { size: 30, weight: 700, color: '#FFFFFF', align: 'center' });
  }

  window.DRAW.magnet = function (ctx, t, p) {
    bg(ctx, '#F9FBFF', '#E7EFFA');
    txt(ctx, '磁铁的两极：同名相斥，异名相吸', 44, 60, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '每块磁铁都有 N 极和 S 极', 44, 88, { size: 13, color: '#6B87A0' });

    var mode = clamp(Math.round(p.mode || 1), 1, 2);
    var attract = mode === 1;
    var g = ease(seg(t, 2, 7));
    var gap = attract ? lerp(170, 28, g) : lerp(28, 170, g);

    var mw = 210, mh = 80, my = 190;
    var lx = 90, rx = lx + mw + gap;

    barMagnet(ctx, lx, my, mw, mh, '#4A7FE0', '#E8734A', 'S', 'N');
    if (attract) barMagnet(ctx, rx, my, mw, mh, '#4A7FE0', '#E8734A', 'S', 'N');
    else barMagnet(ctx, rx, my, mw, mh, '#E8734A', '#4A7FE0', 'N', 'S');

    var midx = lx + mw + gap / 2, cy2 = my + mh / 2;
    var pa = seg(t, 4, 6);
    var arrowA = attract ? clamp((gap - 44) / 70, 0, 1) : 1;
    ctx.save();
    ctx.globalAlpha = arrowA;
    if (attract) {
      arrow(ctx, midx - 30, cy2, midx - 6, cy2, 'rgba(232,115,74,.9)', 3, 10, null);
      arrow(ctx, midx + 30, cy2, midx + 6, cy2, 'rgba(232,115,74,.9)', 3, 10, null);
    } else {
      arrow(ctx, midx - 12, cy2, midx - 38, cy2, 'rgba(74,127,224,.9)', 3, 10, null);
      arrow(ctx, midx + 12, cy2, midx + 38, cy2, 'rgba(74,127,224,.9)', 3, 10, null);
    }
    ctx.restore();
    txt(ctx, attract ? '相吸' : '相斥', midx, my - 18, {
      size: 18, weight: 700, color: attract ? '#C24A38' : '#2E6BA8', align: 'center', alpha: pa
    });

    card(ctx, 90, 318, 780, 158);
    var l1 = attract ? '异名磁极相对：N ↔ S' : '同名磁极相对：N ↔ N';
    var l2 = attract ? '两块磁铁吸在一起' : '两块磁铁越推越远';
    var ac = attract ? '#C24A38' : '#2E6BA8';
    txt(ctx, l1, 120, 356, { size: 18, weight: 700, color: '#2B2622' });
    txt(ctx, l2, 120, 390, { size: 15, weight: 600, color: ac });
    txt(ctx, '口诀：同名磁极相斥，异名磁极相吸', 120, 434, { size: 16, weight: 700, color: '#2F8F7A', alpha: seg(t, 20, 22) });
    txt(ctx, '（磁铁两端磁性最强，中间最弱）', 120, 458, { size: 11.5, color: '#8A7458', alpha: seg(t, 22, 24) });
  };
})();