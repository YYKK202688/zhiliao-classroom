/* 初中技巧：移项变号 / 去表法 / 最小公倍数配平 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle;

  function chip(ctx, s, x, y, color, fill) {
    ctx.save();
    ctx.font = '700 24px ' + FAM;
    var w = ctx.measureText(s).width + 26;
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,50,.16)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    rr(ctx, x, y - 24, w, 44, 12);
    ctx.fillStyle = fill || '#FFFDF9';
    ctx.fill();
    ctx.restore();
    rr(ctx, x, y - 24, w, 44, 12);
    ctx.strokeStyle = color + '88';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    txt(ctx, s, x + w / 2, y + 9, { size: 24, weight: 700, color: color, align: 'center' });
    return w;
  }

  /* ---------- 移项要变号 ---------- */
  window.DRAW.moveSign = function (ctx, t) {
    bg(ctx, '#FFF9F2', '#F2E7D8');

    txt(ctx, '解方程第一步：移项要变号', 44, 62, { size: 22, weight: 700, color: '#8A4E2E' });
    txt(ctx, '移过等号，符号就翻面；同类项放同一边', 44, 90, { size: 13, color: '#A98164' });

    txt(ctx, '3x', 106, 200, { size: 30, weight: 700, color: '#2F8F7A' });
    txt(ctx, '+ 5', 218, 200, { size: 30, weight: 700, color: '#C26740' });
    txt(ctx, '＝', 352, 200, { size: 30, weight: 700, color: '#6B6157' });
    txt(ctx, '2x', 446, 200, { size: 30, weight: 700, color: '#4A7FE0' });
    txt(ctx, '+ 12', 560, 200, { size: 30, weight: 700, color: '#C26740' });

    line(ctx, 96, 224, 640, 224, 'rgba(150,110,80,.35)', 2);

    // 口诀卡
    card(ctx, 620, 250, 296, 132);
    txt(ctx, '口诀', 644, 284, { size: 13, weight: 700, color: '#C26740' });
    txt(ctx, '① 移项要变号', 644, 316, { size: 15, weight: 600, color: '#4A4038' });
    txt(ctx, '② 同类放一边', 644, 344, { size: 15, weight: 600, color: '#4A4038' });
    txt(ctx, '③ 系数化为 1', 644, 372, { size: 15, weight: 600, color: '#4A4038' });

    // +5 移到右边
    var m1 = ease(seg(t, 7, 10));
    if (m1 > 0.01) {
      var x1 = lerp(214, 470, m1);
      var y1 = lerp(194, 330, m1) - Math.sin(m1 * Math.PI) * 70;
      txt(ctx, m1 > 0.55 ? '− 5' : '+ 5', x1, y1, {
        size: 26, weight: 700, color: '#E8734A', alpha: 0.9
      });
      if (m1 > 0.4 && m1 < 0.75) {
        txt(ctx, '变号！', x1 + 74, y1 - 4, { size: 12, weight: 700, color: '#E8734A' });
      }
    }

    // 2x 移到左边
    var m2 = ease(seg(t, 10, 13));
    if (m2 > 0.01) {
      var x2 = lerp(442, 152, m2);
      var y2 = lerp(194, 330, m2) - Math.sin(m2 * Math.PI) * 70;
      txt(ctx, m2 > 0.55 ? '− 2x' : '2x', x2, y2, {
        size: 26, weight: 700, color: '#4A7FE0', alpha: 0.9
      });
      if (m2 > 0.4 && m2 < 0.75) {
        txt(ctx, '变号！', x2 + 66, y2 - 4, { size: 12, weight: 700, color: '#4A7FE0' });
      }
    }

    // 移项后的结果
    var ra = ease(seg(t, 13, 15));
    if (ra > 0.01) {
      ctx.save();
      ctx.globalAlpha = ra;
      txt(ctx, '3x − 2x ＝ 12 − 5', 480, 428, { size: 28, weight: 700, color: '#3A322C', align: 'center' });
      ctx.restore();
    }
    var xa = ease(seg(t, 16, 18));
    if (xa > 0.01) {
      ctx.save();
      ctx.globalAlpha = xa;
      txt(ctx, 'x ＝ 7', 480, 476, { size: 38, weight: 700, color: '#2F8F7A', align: 'center' });
      ctx.restore();
    }

    var ta = ease(seg(t, 21, 23));
    if (ta > 0.01) {
      txt(ctx, '检查：3×7 + 5 ＝ 26 ＝ 2×7 + 12 ✓', 480, 520, {
        size: 13, color: '#6B6157', align: 'center', alpha: ta
      });
    }
  };

  /* ---------- 去表法化简电路 ---------- */
  window.DRAW.circuit = function (ctx, t) {
    bg(ctx, '#F4F9FF', '#E1EDF8');

    txt(ctx, '去表法：化简电路的快捷方式', 44, 62, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '电流表当导线，电压表当断路，再去掉表看结构', 44, 90, { size: 13, color: '#6B87A0' });

    var bx = 150, by1 = 160, bx2 = 760, by2 = 400;
    var fade = ease(seg(t, 5, 8));
    var fadeV = ease(seg(t, 10, 13));
    var glow = ease(seg(t, 15, 17));

    // 外框与导线
    ctx.save();
    ctx.strokeStyle = '#3A5A78';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, by1); ctx.lineTo(bx2, by1);
    ctx.lineTo(bx2, by2); ctx.lineTo(bx, by2);
    ctx.stroke();
    ctx.restore();

    // 电源
    line(ctx, bx - 16, 272, bx + 16, 272, '#3A5A78', 3);
    line(ctx, bx - 8, 288, bx + 8, 288, '#3A5A78', 5);
    txt(ctx, '+', bx + 24, 276, { size: 12, color: '#C26740' });
    txt(ctx, '−', bx + 24, 296, { size: 12, color: '#4A7FE0' });

    // R1（上方）
    rr(ctx, 420, 151, 80, 18, 4);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.strokeStyle = '#3A5A78';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, 'R₁', 460, 144, { size: 13, weight: 700, color: '#244A72', align: 'center' });

    // 中间支路
    line(ctx, bx, 272, 368, 272, '#3A5A78', 3);
    line(ctx, 412, 272, 520, 272, '#3A5A78', 3);
    line(ctx, 600, 272, bx2, 272, '#3A5A78', 3);

    rr(ctx, 520, 263, 80, 18, 4);
    ctx.fillStyle = '#FFFDF9';
    ctx.fill();
    ctx.strokeStyle = '#3A5A78';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, 'R₂', 560, 258, { size: 13, weight: 700, color: '#244A72', align: 'center' });

    // 电流表 → 导线
    var mA = 1 - fade;
    if (mA > 0.01) {
      ctx.save();
      ctx.globalAlpha = mA;
      circle(ctx, 390, 272, 22, '#FFFDF9', '#3A5A78', 2.5);
      txt(ctx, 'A', 390, 278, { size: 16, weight: 700, color: '#244A72', align: 'center' });
      ctx.restore();
    }
    if (fade > 0.01) {
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.shadowColor = 'rgba(47,143,122,.6)';
      ctx.shadowBlur = 10;
      line(ctx, 368, 272, 412, 272, '#2F8F7A', 4);
      ctx.restore();
    }

    // 电压表 → 断路
    var mV = 1 - fadeV;
    if (mV > 0.01) {
      ctx.save();
      ctx.globalAlpha = mV;
      ctx.setLineDash([5, 5]);
      line(ctx, 430, 151, 452, 96, 'rgba(90,120,150,.7)', 2);
      line(ctx, 500, 151, 488, 96, 'rgba(90,120,150,.7)', 2);
      ctx.setLineDash([]);
      circle(ctx, 470, 86, 22, '#FFFDF9', '#3A5A78', 2.5);
      txt(ctx, 'V', 470, 92, { size: 16, weight: 700, color: '#244A72', align: 'center' });
      ctx.restore();
    }

    // 右侧提示
    var tips = [
      { y: 150, text: '① 电流表 ≈ 导线', at: 5, color: '#2F8F7A' },
      { y: 214, text: '② 电压表 ≈ 断路', at: 10, color: '#C26740' },
      { y: 278, text: '③ R₁ 与 R₂ 并联', at: 15, color: '#4A7FE0' }
    ];
    for (var i = 0; i < tips.length; i++) {
      var ta = ease(seg(t, tips[i].at, tips[i].at + 1));
      if (ta <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = ta;
      rr(ctx, 790, tips[i].y - 22, 150, 44, 12);
      ctx.fillStyle = tips[i].color + '14';
      ctx.fill();
      ctx.strokeStyle = tips[i].color + '77';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      txt(ctx, tips[i].text, 865, tips[i].y + 7, { size: 13, weight: 700, color: tips[i].color, align: 'center' });
      ctx.restore();
    }

    // 化简后的并联提示
    if (glow > 0.01) {
      ctx.save();
      ctx.globalAlpha = glow * 0.7;
      ctx.shadowColor = '#2F8F7A';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = '#2F8F7A';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bx, by1); ctx.lineTo(bx2, by1);
      ctx.lineTo(bx2, 272); ctx.lineTo(bx, 272);
      ctx.lineTo(bx, by1);
      ctx.stroke();
      ctx.restore();
    }

    var ca = ease(seg(t, 20, 22));
    if (ca > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca;
      card(ctx, 90, 432, 780, 84);
      txt(ctx, '化简后：R₁ 与 R₂ 并联', 118, 466, { size: 17, weight: 700, color: '#244A72' });
      txt(ctx, '口诀：电流表当导线，电压表当断路，先去表、再看结构', 118, 496, { size: 12.5, color: '#8A7A6A' });
      ctx.restore();
    }
  };

  /* ---------- 配平：最小公倍数法 ---------- */
  window.DRAW.balanceEq = function (ctx, t) {
    bg(ctx, '#F8F6FF', '#EAE4FA');

    txt(ctx, '配平技巧：最小公倍数法', 44, 62, { size: 22, weight: 700, color: '#453A78' });
    txt(ctx, '一数原子，二找公倍数，三配系数，四做检查', 44, 90, { size: 13, color: '#7B72A3' });

    // 方程式
    var l4 = ease(seg(t, 13, 15));
    txt(ctx, '4', 132, 216, { size: 26, weight: 700, color: l4 > 0.5 ? '#7A5FB5' : 'rgba(122,95,181,.25)', align: 'center' });
    txt(ctx, 'Al', 158, 216, { size: 28, weight: 700, color: '#3A3560' });
    txt(ctx, '+', 226, 216, { size: 24, color: '#8A84A8' });
    txt(ctx, '3', 272, 216, { size: 26, weight: 700, color: ease(seg(t, 9, 11)) > 0.5 ? '#7A5FB5' : 'rgba(122,95,181,.25)', align: 'center' });
    txt(ctx, 'O₂', 300, 216, { size: 28, weight: 700, color: '#3A3560' });
    arrow(ctx, 366, 208, 424, 208, '#8A84A8', 2.5, 10);
    txt(ctx, '点燃', 395, 198, { size: 11, color: '#8A84A8', align: 'center' });
    txt(ctx, '2', 452, 216, { size: 26, weight: 700, color: ease(seg(t, 9, 11)) > 0.5 ? '#7A5FB5' : 'rgba(122,95,181,.25)', align: 'center' });
    txt(ctx, 'Al₂O₃', 480, 216, { size: 28, weight: 700, color: '#3A3560' });

    // O 原子计数
    var oa = ease(seg(t, 1.5, 3));
    if (oa > 0.01) {
      ctx.save();
      ctx.globalAlpha = oa;
      card(ctx, 90, 292, 380, 104);
      txt(ctx, '第一步：数 O 原子', 112, 324, { size: 14, weight: 700, color: '#453A78' });
      txt(ctx, '左边：2 个', 112, 356, { size: 14, color: '#4A7FE0' });
      txt(ctx, '右边：3 个', 280, 356, { size: 14, color: '#E8734A' });
      txt(ctx, '2 与 3 的最小公倍数是 6', 112, 384, { size: 12, color: '#7B72A3' });
      ctx.restore();
    }

    // 公倍数徽章
    var lb = ease(seg(t, 6, 8));
    if (lb > 0.01) {
      ctx.save();
      ctx.globalAlpha = lb;
      circle(ctx, 560, 344, 34, '#FFFDF9', '#7A5FB5', 2.5);
      txt(ctx, '6', 560, 354, { size: 28, weight: 700, color: '#7A5FB5', align: 'center' });
      txt(ctx, '最小公倍数', 560, 402, { size: 11, color: '#7B72A3', align: 'center' });
      ctx.restore();
    }

    // 配上系数后的提示
    var ca = ease(seg(t, 11, 13));
    if (ca > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca;
      txt(ctx, 'O₂ 前配 3，Al₂O₃ 前配 2', 700, 330, {
        size: 13, weight: 600, color: '#453A78'
      });
      txt(ctx, 'O：6 ＝ 6 ✓', 700, 356, { size: 12.5, color: '#2F8F7A' });
      txt(ctx, '再数 Al：右边 2×2＝4 → 左边配 4', 700, 382, { size: 12.5, color: '#7B72A3' });
      ctx.restore();
    }

    // 完成检查
    var fa = ease(seg(t, 18, 20));
    if (fa > 0.01) {
      ctx.save();
      ctx.globalAlpha = fa;
      card(ctx, 90, 440, 800, 78);
      txt(ctx, '✓ 4Al + 3O₂ = 2Al₂O₃', 118, 474, { size: 18, weight: 700, color: '#2F8F7A' });
      txt(ctx, '检查：O 6＝6，Al 4＝4，两边原子数相等', 118, 502, { size: 12.5, color: '#7B72A3' });
      ctx.restore();
    }
  };
})();