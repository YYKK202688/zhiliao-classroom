/* 小学篇追加：乘法口诀 / 除法平均分 / 角的认识 / be动词 / 偏旁结构 / 简单电路 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 乘法口诀 ---------- */
  window.DRAW.multTable = function (ctx, t, p) {
    bg(ctx, '#FFFBF3', '#FBE7CF');
    txt(ctx, '乘法口诀表：一行一行背', 44, 58, { size: 22, weight: 700, color: '#8A4E22' });
    txt(ctx, '第几行就是几的口诀，横着念', 44, 86, { size: 13, color: '#8A7458' });

    var n = clamp(Math.round(p.n || 3), 1, 9);
    var cs = 34, x0 = 116, y0 = 122;

    for (var j = 1; j <= 9; j++) {
      for (var i = 1; i <= 9; i++) {
        var x = x0 + (i - 1) * cs, y = y0 + (j - 1) * cs;
        var on = j === n;
        var a = on ? seg(t, 1.2 + (i - 1) * 0.12, 2 + (i - 1) * 0.12) : 0.75;
        ctx.save();
        ctx.globalAlpha = on ? 0.25 + 0.75 * a : 0.55;
        rr(ctx, x + 1.5, y + 1.5, cs - 3, cs - 3, 5);
        ctx.fillStyle = on ? '#E8734A' : '#FFFFFF';
        ctx.fill();
        if (on && i === 1) { ctx.strokeStyle = '#C26740'; ctx.lineWidth = 1.6; ctx.stroke(); }
        ctx.restore();
        if (on && a > 0.05) {
          txt(ctx, String(n * i), x + cs / 2, y + cs / 2 + 5, {
            size: 13.5, weight: 700, color: '#FFFFFF', align: 'center', alpha: a
          });
        }
      }
      txt(ctx, String(j), x0 - 16, y0 + (j - 1) * cs + cs / 2 + 5, {
        size: 13, weight: 700, color: j === n ? '#C26740' : '#A08A6E', align: 'center'
      });
      txt(ctx, String(j), x0 + (j - 1) * cs + cs / 2, y0 - 10, {
        size: 13, weight: 700, color: '#A08A6E', align: 'center'
      });
    }

    card(ctx, 480, 110, 456, 296);
    txt(ctx, '第 ' + n + ' 行 ＝ ' + n + ' 的口诀', 508, 146, { size: 14, weight: 700, color: '#C26740' });
    txt(ctx, n + ' × 5 ＝ ' + n * 5, 508, 208, { size: 34, weight: 700, color: '#2B2622', alpha: seg(t, 6, 8) });
    txt(ctx, n + ' × 1 ＝ ' + n * 1 + '　' + n + ' × 9 ＝ ' + n * 9, 508, 258, {
      size: 16, weight: 600, color: '#6B6157', alpha: seg(t, 9, 11)
    });
    txt(ctx, '同一句口诀，竖着也成立：' + n * 5 + ' ÷ 5 ＝ ' + n, 508, 296, {
      size: 13, color: '#8A7458', alpha: seg(t, 13, 15)
    });
    txt(ctx, '会背口诀，乘除法就都快', 480, 350, { size: 12, color: '#A08A6E', alpha: seg(t, 16, 18) });

    txt(ctx, '口诀：横着一行行背，九九八十一句全记牢', 480, 440, {
      size: 15, weight: 700, color: '#2F8F7A', alpha: seg(t, 20, 22)
    });
  };

  /* ---------- 2. 除法 · 平均分 ---------- */
  function apple(ctx, x, y, r, a) {
    if (a <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = a;
    circle(ctx, x, y, r, '#E8734A');
    circle(ctx, x - r * 0.34, y - r * 0.34, r * 0.24, 'rgba(255,255,255,.5)');
    ctx.restore();
  }

  window.DRAW.divAvg = function (ctx, t, p) {
    bg(ctx, '#F7FBFF', '#E4EFFA');
    txt(ctx, '除法：把总数平均分成几份', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '每份分得同样多，才叫平均分', 44, 86, { size: 13, color: '#6B87A0' });

    var P = clamp(Math.round(p.plates || 3), 2, 4);
    var each = 12 / P;
    var sp = P === 2 ? 280 : P === 3 ? 260 : 195;
    var centers = [];
    for (var c = 0; c < P; c++) centers.push(480 + (c - (P - 1) / 2) * sp);

    for (var pc = 0; pc < P; pc++) {
      ctx.save();
      ctx.shadowColor = 'rgba(90,120,150,.15)';
      ctx.shadowBlur = 16;
      circle(ctx, centers[pc], 370, 70, '#FFFFFF', '#B9CFE2', 2.4);
      ctx.restore();
      txt(ctx, '第 ' + (pc + 1) + ' 盘', centers[pc], 466, { size: 13, weight: 700, color: '#2E5A8F', align: 'center' });
    }

    for (var i = 0; i < 12; i++) {
      var sx = 86 + i * 64, sy = 148;
      var dst = centers[i % P];
      var k = Math.floor(i / P);
      var offs = [[0, -14], [-24, -32], [24, -32], [-24, 4], [24, 4], [0, -46]];
      var off = offs[k % offs.length];
      var fly = ease(seg(t, 2 + i * 0.42, 3.1 + i * 0.42));
      var x = lerp(sx, dst + off[0], fly);
      var y = lerp(sy, 370 + off[1], fly);
      apple(ctx, x, y, 14, fly > 0.01 ? 1 : seg(t, 0.4 + i * 0.06, 0.9 + i * 0.06));
    }
    line(ctx, 60, 190, 900, 190, 'rgba(120,150,180,.3)', 1.4, [5, 5]);

    var eq = seg(t, 10, 12);
    txt(ctx, '12 ÷ ' + P + ' ＝ ' + each, 480, 508, {
      size: 32, weight: 700, color: '#2F8F7A', align: 'center', alpha: eq, glow: 'rgba(47,143,122,.25)', blur: 10
    });
    txt(ctx, '口诀：平均分，用除法；总数 ÷ 份数 ＝ 每份', 480, 534, {
      size: 13.5, weight: 700, color: '#B0562E', align: 'center', alpha: seg(t, 19, 21)
    });
  };

  /* ---------- 3. 角的认识 ---------- */
  window.DRAW.anglesDeg = function (ctx, t, p) {
    bg(ctx, '#FBF9FF', '#EEE9FA');
    txt(ctx, '角：锐角、直角、钝角', 44, 58, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '角的大小看张口，与边的长短无关', 44, 86, { size: 13, color: '#7B72A3' });

    var a = clamp(p.a == null ? 35 : p.a, 5, 175);
    var vx = 210, vy = 430, len = 320;
    var rad = (a * Math.PI) / 180;
    var ex = vx + len * Math.cos(rad), ey = vy - len * Math.sin(rad);

    line(ctx, vx, vy, vx + len, vy, '#453A78', 4);
    line(ctx, vx, vy, ex, ey, '#453A78', 4);
    circle(ctx, vx, vy, 5, '#C2608A');

    ctx.save();
    ctx.strokeStyle = 'rgba(138,111,209,.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(vx, vy, 66, -rad, 0, false);
    ctx.stroke();
    ctx.restore();
    var midA = rad / 2;
    txt(ctx, a + '°', vx + Math.cos(midA) * 100, vy - Math.sin(midA) * 100 + 5, {
      size: 16, weight: 700, color: '#8A6FD1', align: 'center'
    });

    if (a === 90) {
      poly(ctx, [[vx + 26, vy], [vx + 26, vy - 26], [vx, vy - 26]], null, '#C24A38', 2.2);
    }

    var kind = a < 90 ? '锐角' : a === 90 ? '直角' : '钝角';
    var kc = a < 90 ? '#2F8F7A' : a === 90 ? '#C24A38' : '#D98A3D';
    txt(ctx, kind, vx + 150, vy - 130, { size: 30, weight: 700, color: kc, alpha: seg(t, 2, 3) });

    card(ctx, 560, 116, 376, 268);
    txt(ctx, '按度数分类', 584, 148, { size: 12, color: '#9C93BE' });
    txt(ctx, '锐角：大于 0° 小于 90°', 584, 190, { size: 15, weight: 600, color: '#2F8F7A' });
    txt(ctx, '直角：等于 90°', 584, 228, { size: 15, weight: 600, color: '#C24A38' });
    txt(ctx, '钝角：大于 90° 小于 180°', 584, 266, { size: 15, weight: 600, color: '#D98A3D' });
    txt(ctx, '角的两条边是射线，可以无限长', 584, 316, { size: 12.5, color: '#7B72A3' });
    txt(ctx, '拖动滑杆，看角变大变小', 584, 348, { size: 12, color: '#A08A6E' });

    txt(ctx, '口诀：小于 90 是锐角，正好 90 是直角，超过 90 是钝角', 480, 482, {
      size: 14.5, weight: 700, color: '#453A78', align: 'center', alpha: seg(t, 18, 20)
    });
  };

  /* ---------- 4. be 动词 ---------- */
  window.DRAW.beVerb = function (ctx, t) {
    bg(ctx, '#FFF7FB', '#F5E4EF');
    txt(ctx, 'be 动词：am / is / are', 44, 58, { size: 22, weight: 700, color: '#8A3B60' });
    txt(ctx, '句子少了 be 动词，就像句子没了“骨架”', 44, 86, { size: 13, color: '#A0708C' });

    var ROWS = [
      { sub: 'I', verb: 'am', rest: ' a student.', zh: '我是学生。', color: '#4A7FE0', t0: 2 },
      { sub: 'She / He / It', verb: 'is', rest: ' a teacher.', zh: '她是老师。', color: '#2F8F7A', t0: 9 },
      { sub: 'We / You / They', verb: 'are', rest: ' friends.', zh: '他们是朋友。', color: '#D98A3D', t0: 16 }
    ];

    for (var i = 0; i < 3; i++) {
      var r = ROWS[i];
      var a = ease(seg(t, r.t0, r.t0 + 1.4));
      if (a <= 0.02) continue;
      var y = 150 + i * 96;

      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, 60, y - 26, 210, 50, 12);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      ctx.strokeStyle = r.color + '55';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
      txt(ctx, r.sub, 165, y + 6, { size: 19, weight: 700, color: '#4A3B44', align: 'center', alpha: a });

      arrow(ctx, 286, y, 336, y, 'rgba(160,120,150,.5)', 2, 9, null);

      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, 352, y - 28, 108, 54, 14);
      ctx.fillStyle = r.color + '1E';
      ctx.fill();
      ctx.restore();
      txt(ctx, r.verb, 406, y + 7, { size: 25, weight: 700, color: r.color, align: 'center', alpha: a, glow: r.color, blur: 8 });

      arrow(ctx, 476, y, 526, y, 'rgba(160,120,150,.5)', 2, 9, null);
      txt(ctx, r.rest.trim() + '　', 540, y + 6, { size: 19, weight: 600, color: '#4A3B44', alpha: a });
      txt(ctx, r.zh, 700, y + 6, { size: 13, color: '#A0708C', alpha: a });
    }

    txt(ctx, '口诀：我用 am，你用 are，is 跟着他她它；单数 is，复数 are', 480, 494, {
      size: 14.5, weight: 700, color: '#8A3B60', align: 'center', alpha: seg(t, 19, 21)
    });
    txt(ctx, '例：You are my friend.　It is a cat.', 480, 522, {
      size: 12, color: '#A0708C', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 5. 汉字结构与偏旁 ---------- */
  window.DRAW.radicals = function (ctx, t) {
    bg(ctx, '#FFFCF4', '#F1E7D5');
    txt(ctx, '汉字结构：先看结构，再记字形', 44, 58, { size: 22, weight: 700, color: '#6B4A2A' });
    txt(ctx, '偏旁像积木，合起来才成字', 44, 86, { size: 13, color: '#8A7458' });

    var CARDS = [
      { parts: ['日', '月'], ch: '明', tag: '左右结构', color: '#4A7FE0', t0: 2 },
      { parts: ['木', '目', '心'], ch: '想', tag: '上下结构', color: '#2F8F7A', t0: 6.5 },
      { parts: ['囗', '员'], ch: '圆', tag: '全包围', color: '#D98A3D', t0: 11 },
      { parts: ['木', '木', '木'], ch: '森', tag: '品字形', color: '#C2608A', t0: 15.5 }
    ];

    for (var i = 0; i < 4; i++) {
      var cd = CARDS[i];
      var a = ease(seg(t, cd.t0, cd.t0 + 1.2));
      if (a <= 0.02) continue;
      var x = 54 + (i % 2) * 452, y = 112 + Math.floor(i / 2) * 172;

      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, x, y, 420, 148, 18);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = cd.color + '44';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();

      rr(ctx, x + 16, y + 16, 96, 28, 9);
      ctx.fillStyle = cd.color + '1E';
      ctx.fill();
      txt(ctx, cd.tag, x + 64, y + 36, { size: 12.5, weight: 700, color: cd.color, align: 'center', alpha: a });

      var px = x + 26, py = y + 92;
      for (var s = 0; s < cd.parts.length; s++) {
        var pa = ease(seg(t, cd.t0 + 0.3 + s * 0.25, cd.t0 + 1 + s * 0.25));
        txt(ctx, cd.parts[s], px, py, { size: 42, font: KAI, color: '#6B5A45', alpha: pa });
        ctx.save();
        ctx.font = '400 42px ' + KAI;
        px += ctx.measureText(cd.parts[s]).width + 10;
        ctx.restore();
        if (s < cd.parts.length - 1) {
          txt(ctx, '＋', px, py - 2, { size: 18, color: '#B9A48B', alpha: pa });
          px += 30;
        }
      }
      arrow(ctx, px + 6, py - 16, px + 52, py - 16, 'rgba(150,110,70,.55)', 2, 9, null);
      txt(ctx, cd.ch, px + 100, py + 4, {
        size: 62, font: KAI, weight: 700, color: '#3A2E22', align: 'center',
        alpha: ease(seg(t, cd.t0 + 0.8, cd.t0 + 1.6)), glow: cd.color, blur: 10
      });
    }

    txt(ctx, '口诀：左右、上下、内外看清楚，偏旁部首记心里', 480, 500, {
      size: 14, weight: 700, color: '#6B4A2A', align: 'center', alpha: seg(t, 19, 21)
    });
    txt(ctx, '常见的形声字：形旁表意思，声旁表读音（如“江”）', 480, 528, {
      size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 22, 24)
    });
  };

  /* ---------- 6. 简单电路 ---------- */
  window.DRAW.circuitBasic = function (ctx, t) {
    bg(ctx, '#F8FBFF', '#E7EFF8');
    txt(ctx, '简单电路：电流要走一圈', 44, 58, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '电源、导线、用电器、开关——四样都不能少', 44, 86, { size: 13, color: '#6B87A0' });

    var closed = t > 7;
    var seg1 = seg(t, 7, 8.2);

    // 导线回路
    var wire = 'rgba(110,120,135,.9)';
    line(ctx, 180, 220, 180, 170, wire, 3);
    line(ctx, 180, 170, 668, 170, wire, 3);
    line(ctx, 772, 170, 772, 396, wire, 3);
    line(ctx, 520, 396, 772, 396, wire, 3);
    line(ctx, 410, 396, 180, 396, wire, 3);
    line(ctx, 180, 396, 180, 310, wire, 3);

    // 电池
    rr(ctx, 150, 220, 60, 90, 8);
    ctx.fillStyle = '#E8734A';
    ctx.fill();
    txt(ctx, '＋', 150, 250, { size: 18, weight: 700, color: '#FFFFFF' });
    txt(ctx, '－', 150, 298, { size: 18, weight: 700, color: '#FFFFFF' });
    txt(ctx, '电池（电源）', 180, 330, { size: 12.5, weight: 700, color: '#B0562E', align: 'center' });

    // 灯泡（骑在顶部导线上）
    var glow = closed ? ease(seg1) : 0;
    circle(ctx, 720, 170, 46, '#FFFFFF', '#9FB4CB', 2.6);
    line(ctx, 708, 186, 732, 154, '#8A8070', 2.4);
    line(ctx, 708, 154, 732, 186, '#8A8070', 2.4);
    if (glow > 0.05) {
      ctx.save();
      ctx.globalAlpha = glow * 0.8;
      circle(ctx, 720, 170, 30, 'rgba(255,196,60,.75)');
      circle(ctx, 720, 170, 16, 'rgba(255,232,150,.95)');
      ctx.restore();
      ctx.save();
      ctx.globalAlpha = glow;
      for (var r = 0; r < 8; r++) {
        var ra = r * TAU / 8;
        line(ctx, 720 + Math.cos(ra) * 52, 170 + Math.sin(ra) * 52,
          720 + Math.cos(ra) * 66, 170 + Math.sin(ra) * 66, '#F0B429', 2.4);
      }
      ctx.restore();
    }
    txt(ctx, '灯泡（用电器）', 620, 116, { size: 12.5, weight: 700, color: closed ? '#B8860B' : '#8A8070', align: 'center' });

    // 开关
    line(ctx, 410, 396, 455, 396, wire, 3);
    line(ctx, 520, 396, 455, 396, wire, 3);
    ctx.save();
    ctx.translate(455, 396);
    ctx.rotate(closed ? 0 : -0.5);
    line(ctx, 0, 0, 62, 0, '#4A7FE0', 4);
    circle(ctx, 0, 0, 6, '#4A7FE0');
    ctx.restore();
    circle(ctx, 520, 396, 6, '#4A7FE0');
    txt(ctx, '开关（' + (closed ? '闭合' : '断开') + '）', 465, 434, { size: 12.5, weight: 700, color: '#2E5A8F', align: 'center' });

    // 电流
    if (closed) {
      var path = [[180, 170], [668, 170], [772, 170], [772, 396], [520, 396], [180, 396], [180, 220]];
      var lens = [488, 104, 226, 252, 340, 176, 90];
      var total = 1426;
      var speed = (t - 7) * 210;
      for (var d = 0; d < 14; d++) {
        var pos = ((speed + d * 102) % total);
        var acc = 0, px = 180, py = 170;
        for (var s2 = 0; s2 < path.length - 1; s2++) {
          var L2 = lens[s2];
          if (pos <= acc + L2) {
            var f = (pos - acc) / L2;
            px = lerp(path[s2][0], path[s2 + 1][0], f);
            py = lerp(path[s2][1], path[s2 + 1][1], f);
            break;
          }
          acc += L2;
        }
        ctx.save();
        ctx.globalAlpha = 0.8 * seg1;
        circle(ctx, px, py, 3.4, '#F0B429');
        ctx.restore();
      }
      txt(ctx, '电流方向：正极 → 用电器 → 负极', 480, 470, {
        size: 12.5, weight: 600, color: '#B8860B', align: 'center', alpha: seg1
      });
    } else {
      txt(ctx, '开关断开，电路不通，灯泡不亮', 480, 470, {
        size: 12.5, weight: 600, color: '#8A8070', align: 'center'
      });
    }

    txt(ctx, '口诀：电路闭合才通电，四样齐全灯才亮', 480, 522, {
      size: 14.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, 19, 21)
    });
  };
})();