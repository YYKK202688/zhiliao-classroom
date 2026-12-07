/* 初中化学追加：元素周期表 / 酸碱盐性质 / 气体制备 / 方程式计算 / 溶液配制 / 实验基本操作 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function beaker(ctx, x, y, w, h, liquid, level, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    var lh = h * clamp(level, 0, 0.85);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h);
    ctx.quadraticCurveTo(x, y + h + 8, x + w / 2, y + h + 8);
    ctx.quadraticCurveTo(x + w, y + h + 8, x + w, y + h);
    ctx.lineTo(x + w, y);
    ctx.strokeStyle = 'rgba(120,140,160,.85)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (lh > 1) {
      ctx.beginPath();
      ctx.moveTo(x + 3, y + h - lh);
      ctx.lineTo(x + 3, y + h);
      ctx.quadraticCurveTo(x + 3, y + h + 5, x + w / 2, y + h + 5);
      ctx.quadraticCurveTo(x + w - 3, y + h + 5, x + w - 3, y + h);
      ctx.lineTo(x + w - 3, y + h - lh);
      ctx.closePath();
      ctx.fillStyle = liquid;
      ctx.fill();
    }
    ctx.restore();
  }

  function bubble(ctx, x, y, r, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.strokeStyle = 'rgba(255,255,255,.85)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- 1. 元素周期表 ---------- */
  window.DRAW.periodicTable = function (ctx, t, p) {
    bg(ctx, '#FFFDF8', '#F3EADA');
    txt(ctx, '元素周期表：横行是周期，纵列是族', 44, 56, { size: 21, weight: 700, color: '#6B4A1E' });
    txt(ctx, '前 20 号元素按“电子层数”排成一行行', 44, 82, { size: 12.5, color: '#9A8360' });

    var EL = [
      [1, 1, 1, 'H', 'n'], [1, 18, 2, 'He', 'g'],
      [2, 1, 3, 'Li', 'm'], [2, 2, 4, 'Be', 'm'], [2, 13, 5, 'B', 'n'], [2, 14, 6, 'C', 'n'],
      [2, 15, 7, 'N', 'n'], [2, 16, 8, 'O', 'n'], [2, 17, 9, 'F', 'n'], [2, 18, 10, 'Ne', 'g'],
      [3, 1, 11, 'Na', 'm'], [3, 2, 12, 'Mg', 'm'], [3, 13, 13, 'Al', 'm'], [3, 14, 14, 'Si', 'n'],
      [3, 15, 15, 'P', 'n'], [3, 16, 16, 'S', 'n'], [3, 17, 17, 'Cl', 'n'], [3, 18, 18, 'Ar', 'g'],
      [4, 1, 19, 'K', 'm'], [4, 2, 20, 'Ca', 'm']
    ];
    var COL = { m: ['rgba(240,190,120,.55)', 'rgba(180,120,40,.9)'], n: ['rgba(140,210,190,.5)', 'rgba(40,140,115,.9)'], g: ['rgba(180,170,235,.5)', 'rgba(110,90,190,.9)'] };

    var gx = 92, gy = 132, cw = 46, chh = 56;
    var hiRow = t < 4 ? 0 : t < 8.2 ? 1 : t < 12.4 ? 2 : 3;
    var rowPulse = 0.6 + 0.4 * Math.sin(t * 2.2);

    /* 周期标签 */
    for (var pr = 1; pr <= 4; pr++) {
      txt(ctx, '第' + pr + '周期', 56, gy + (pr - 1) * chh + 34, {
        size: 10, weight: 700, color: pr === hiRow + 1 ? '#C26740' : '#B0A088', align: 'right',
        alpha: pr === hiRow + 1 ? rowPulse : 0.85
      });
    }

    EL.forEach(function (e) {
      var ap = seg(t, 1 + e[0] * 1.1, 1.7 + e[0] * 1.1);
      if (ap <= 0.01) return;
      var x = gx + (e[1] - 1) * cw;
      var y = gy + (e[0] - 1) * chh;
      var isHi = e[0] === hiRow + 1;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x + 2, y + 2, cw - 5, chh - 6, 7);
      ctx.fillStyle = isHi ? COL[e[4]][0] : 'rgba(255,255,255,.8)';
      ctx.fill();
      ctx.strokeStyle = isHi ? COL[e[4]][1] : 'rgba(180,165,140,.5)';
      ctx.lineWidth = isHi ? 2 : 1.2;
      ctx.stroke();
      ctx.restore();
      txt(ctx, String(e[2]), x + 7, y + 15, { size: 8.5, color: '#8A7A60', alpha: ap });
      txt(ctx, e[3], x + cw / 2 - 1, y + 38, { size: 14, weight: 700, color: isHi ? '#3A2A10' : '#6B5A40', align: 'center', alpha: ap });
    });

    /* 说明 */
    var hiName = ['氢、氦', '锂到氖', '钠到氩', '钾、钙'][hiRow];
    var layers = hiRow + 1;
    if (t > 2.4) {
      txt(ctx, '第' + layers + '周期：' + hiName, 480, 402, {
        size: 13.5, weight: 700, color: '#C26740', align: 'center', alpha: seg(t, 2.4, 3.2)
      });
      txt(ctx, '这些原子的电子层数都是 ' + layers + ' 层', 480, 426, {
        size: 12, color: '#8A7458', align: 'center', alpha: seg(t, 3.2, 4)
      });
    }

    /* 族的说明 */
    if (t > 13.4) {
      var ap2 = seg(t, 13.4, 14.2);
      var cx = gx + 0 * cw;
      ctx.save();
      ctx.globalAlpha = ap2;
      rr(ctx, cx + 2, gy + 2, cw - 5, chh * 3 - 6, 7);
      ctx.strokeStyle = 'rgba(194,103,64,.95)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '第 1 列（ⅠA 族）：最外层都是 1 个电子', 480, 456, {
        size: 12.5, weight: 700, color: '#C26740', align: 'center', alpha: ap2
      });
    }

    if (t > 17) {
      card(ctx, 120, 468, 720, 56, 'rgba(255,255,255,.95)');
      txt(ctx, '口诀：横行叫周期（看电子层数），纵列叫族（看最外层电子数）', 480, 502, {
        size: 12, weight: 700, color: '#6B4A1E', align: 'center', alpha: seg(t, 17, 18)
      });
    }
    if (t > 21) {
      txt(ctx, '同族元素化学性质相似；金属在左，非金属在右', 480, 538, {
        size: 11.5, color: '#9A8360', align: 'center', alpha: seg(t, 21, 22)
      });
    }
  };

  /* ---------- 2. 酸碱盐的性质 ---------- */
  window.DRAW.acidBaseSalt = function (ctx, t, p) {
    bg(ctx, '#FFFBF9', '#F4E9F2');
    txt(ctx, '酸碱盐：靠指示剂和反应来“认”', 44, 56, { size: 21, weight: 700, color: '#6B2E56' });
    txt(ctx, '石蕊遇酸变红、遇碱变蓝；酚酞遇碱变红', 44, 82, { size: 12.5, color: '#A07594' });

    var items = [
      ['稀盐酸', '酸', 'rgba(240,140,120,.75)', 92],
      ['氢氧化钠', '碱', 'rgba(110,170,230,.7)', 372],
      ['氯化钠', '盐', 'rgba(180,190,205,.6)', 652]
    ];
    items.forEach(function (it, i) {
      var ap = seg(t, 0.8 + i * 0.7, 1.6 + i * 0.7);
      if (ap <= 0.01) return;
      beaker(ctx, it[3], 130, 78, 112, it[2], 0.55, ap);
      txt(ctx, it[0], it[3] + 39, 268, { size: 12.5, weight: 700, color: '#5A3A50', align: 'center', alpha: ap });
      txt(ctx, it[1], it[3] + 39, 290, { size: 11, color: '#A07594', align: 'center', alpha: ap });
    });

    /* 石蕊变色：重绘烧杯液体颜色 */
    if (t > 3.6) {
      var a = seg(t, 3.6, 4.4);
      txt(ctx, '加紫色石蕊试液', 480, 118, { size: 12, weight: 700, color: '#6B2E56', align: 'center', alpha: a });
      var cols = ['rgba(214,60,60,.8)', 'rgba(60,110,210,.8)', 'rgba(150,110,190,.62)'];
      var names = ['变红', '变蓝', '不变色'];
      items.forEach(function (it, i) {
        var ai = seg(t, 4.6, 5.6);
        if (ai <= 0.01) return;
        beaker(ctx, it[3], 130, 78, 112, cols[i], 0.68, ai);
        txt(ctx, names[i], it[3] + 39, 214, { size: 11, weight: 700, color: '#FFFFFF', align: 'center', alpha: ai });
      });
    }

    /* 金属 + 酸 */
    if (t > 10.4) {
      var ap = seg(t, 10.4, 11.2);
      txt(ctx, '① 活泼金属 ＋ 酸 → 盐 ＋ 氢气', 100, 336, { size: 13, weight: 700, color: '#C26740', alpha: ap });
      beaker(ctx, 130, 348, 110, 96, 'rgba(240,150,130,.7)', 0.5, ap);
      for (var k = 0; k < 8; k++) {
        var by = 400 - ((t * 46 + k * 17) % 52);
        bubble(ctx, 160 + (k % 4) * 22, by, 3.2, ap * 0.9);
      }
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 168, 366, 34, 66, 4);
      ctx.fillStyle = 'rgba(150,160,175,.9)';
      ctx.fill();
      ctx.restore();
      txt(ctx, 'Zn ＋ 2HCl → ZnCl₂ ＋ H₂↑', 260, 400, { size: 11.5, weight: 700, color: '#8A5A48', alpha: ap });
    }

    /* 盐 + 盐 → 沉淀 */
    if (t > 15.4) {
      var ap2 = seg(t, 15.4, 16.2);
      txt(ctx, '② 盐 ＋ 盐 → 两种新盐（有沉淀）', 540, 336, { size: 13, weight: 700, color: '#3F6EC0', alpha: ap2 });
      beaker(ctx, 570, 348, 110, 96, 'rgba(190,200,220,.6)', 0.5, ap2);
      for (var q = 0; q < 14; q++) {
        var px = 588 + (q % 5) * 16, py = 408 - Math.floor(q / 5) * 13;
        circle(ctx, px, py, 3.4, 'rgba(255,255,255,' + (0.9 * ap2) + ')');
      }
      txt(ctx, 'NaCl ＋ AgNO₃ → AgCl↓ ＋ NaNO₃', 700, 400, { size: 11.5, weight: 700, color: '#3F6EC0', alpha: ap2 });
    }

    if (t > 20) {
      card(ctx, 110, 470, 740, 54, 'rgba(255,255,255,.95)');
      txt(ctx, '口诀：酸红碱蓝是石蕊；酚酞遇碱才变红', 480, 503, {
        size: 12.5, weight: 700, color: '#6B2E56', align: 'center', alpha: seg(t, 20, 21)
      });
    }
  };

  /* ---------- 3. 气体制备 ---------- */
  window.DRAW.gasPrepare = function (ctx, t, p) {
    bg(ctx, '#F9FCFB', '#E6F1EE');
    txt(ctx, '实验室制气体：发生装置 ＋ 收集装置', 44, 56, { size: 21, weight: 700, color: '#2A5A4E' });
    txt(ctx, '看反应物状态和条件选发生装置，看密度和溶解性选收集方法', 44, 82, { size: 12, color: '#6A8C82' });

    /* --- 左：加热高锰酸钾制氧气 --- */
    var L = seg(t, 0.8, 1.6);
    if (L > 0.01) {
      ctx.save();
      ctx.globalAlpha = L;
      /* 酒精灯 */
      rr(ctx, 186, 400, 54, 60, 8);
      ctx.fillStyle = 'rgba(200,170,120,.9)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(213, 400);
      ctx.quadraticCurveTo(213, 372, 213, 362);
      ctx.strokeStyle = '#C9932A';
      ctx.lineWidth = 5;
      ctx.stroke();
      /* 火焰 */
      var fl = 0.7 + 0.3 * Math.sin(t * 9);
      ctx.beginPath();
      ctx.moveTo(213, 360);
      ctx.quadraticCurveTo(202, 340, 213, 322 + (1 - fl) * 8);
      ctx.quadraticCurveTo(224, 340, 213, 360);
      ctx.fillStyle = 'rgba(250,170,70,.85)';
      ctx.fill();
      ctx.restore();

      /* 试管（口高尾低） */
      ctx.save();
      ctx.translate(300, 300);
      ctx.rotate(-0.45);
      rr(ctx, -92, -22, 180, 44, 20);
      ctx.fillStyle = 'rgba(230,240,245,.55)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,150,160,.9)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      /* 药品 */
      rr(ctx, -82, 2, 120, 16, 8);
      ctx.fillStyle = 'rgba(120,90,150,.65)';
      ctx.fill();
      ctx.restore();
      txt(ctx, '高锰酸钾', 268, 214, { size: 11.5, weight: 700, color: '#5A3A70', align: 'center', alpha: L });

      /* 导管 */
      ctx.save();
      ctx.strokeStyle = 'rgba(130,150,160,.9)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(352, 272);
      ctx.lineTo(404, 268);
      ctx.lineTo(404, 330);
      ctx.lineTo(412, 344);
      ctx.stroke();
      ctx.restore();

      /* 水槽 + 集气瓶（倒扣） */
      var wt = 370, wl = 400, ww = 220, wh = 72;
      rr(ctx, wl, wt, ww, wh, 6);
      ctx.fillStyle = 'rgba(120,190,215,.35)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(110,160,180,.8)';
      ctx.lineWidth = 2;
      ctx.stroke();

      var fill = clamp((t - 4) / 9, 0, 1);
      ctx.save();
      rr(ctx, 430, 286, 70, 84, 6);
      ctx.fillStyle = 'rgba(225,240,245,.5)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,150,160,.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      /* 氧气（瓶内水位下降） */
      var lvl = lerp(0, 70, fill);
      if (lvl > 2) {
        ctx.beginPath();
        ctx.moveTo(432, 368 - lvl);
        ctx.lineTo(432, 368);
        ctx.lineTo(498, 368);
        ctx.lineTo(498, 368 - lvl);
        ctx.closePath();
        ctx.fillStyle = 'rgba(120,190,215,.5)';
        ctx.fill();
      }
      ctx.restore();

      /* 气泡 */
      for (var k = 0; k < 6; k++) {
        var bph = (t * 1.6 + k * 0.17) % 1;
        if (fill > 0.98) break;
        bubble(ctx, 414 + bph * 16, 356 - bph * 40, 3 + (1 - bph) * 2, L * 0.85);
      }

      txt(ctx, '排水法收集 O₂', 465, 468, { size: 11.5, weight: 700, color: '#2F7B6E', align: 'center' });
      txt(ctx, '2KMnO₄ —加热→ K₂MnO₄ ＋ MnO₂ ＋ O₂↑', 150, 500, { size: 11, color: '#4A7A6E', alpha: seg(t, 8, 9) });
    }

    /* --- 右：大理石 + 稀盐酸制二氧化碳 --- */
    var R = seg(t, 12, 12.8);
    if (R > 0.01) {
      ctx.save();
      ctx.globalAlpha = R;
      /* 锥形瓶 */
      poly(ctx, [[610, 220], [700, 220], [724, 330], [586, 330]], 'rgba(230,240,245,.55)', 'rgba(120,150,160,.9)', 2.5);
      poly(ctx, [[592, 290], [718, 290], [724, 330], [586, 330]], 'rgba(240,220,200,.55)', 'rgba(120,150,160,.5)', 1.5);
      /* 大理石 */
      for (var m = 0; m < 5; m++) {
        circle(ctx, 610 + (m % 3) * 26, 316 - Math.floor(m / 3) * 12, 7, 'rgba(190,190,185,.95)');
      }
      /* 长颈漏斗 */
      line(ctx, 640, 160, 640, 226, 'rgba(120,150,160,.9)', 4);
      ctx.beginPath();
      ctx.moveTo(626, 148);
      ctx.lineTo(654, 148);
      ctx.lineTo(644, 166);
      ctx.lineTo(636, 166);
      ctx.closePath();
      ctx.strokeStyle = 'rgba(120,150,160,.9)';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      /* 气泡 */
      for (var b2 = 0; b2 < 7; b2++) {
        var bp = (t * 1.3 + b2 * 0.14) % 1;
        bubble(ctx, 600 + (b2 % 4) * 30, 300 + ((b2 * 7) % 20) - bp * 0, 3, R * 0.8);
      }

      /* 导管 + 集气瓶（向上排空气） */
      line(ctx, 655, 220, 655, 180, 'rgba(120,150,160,.9)', 4);
      line(ctx, 655, 180, 800, 180, 'rgba(120,150,160,.9)', 4);
      line(ctx, 800, 180, 800, 240, 'rgba(120,150,160,.9)', 4);

      rr(ctx, 770, 240, 62, 92, 6);
      ctx.fillStyle = 'rgba(225,240,245,.45)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,150,160,.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      var cf = clamp((t - 15) / 8, 0, 1);
      if (cf > 0.01) {
        rr(ctx, 772, 330 - 88 * cf, 58, 88 * cf, 4);
        ctx.fillStyle = 'rgba(160,200,190,.35)';
        ctx.fill();
      }
      txt(ctx, '向上排空气法', 801, 352, { size: 11.5, weight: 700, color: '#2F7B6E', align: 'center' });

      txt(ctx, 'CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂↑', 600, 400, { size: 11, color: '#4A7A6E', alpha: seg(t, 15, 16) });
      ctx.restore();
    }

    if (t > 24) {
      txt(ctx, 'O₂ 不易溶于水 → 排水法；CO₂ 密度大于空气 → 向上排空气法', 480, 528, {
        size: 11.5, weight: 700, color: '#2A5A4E', align: 'center', alpha: seg(t, 24, 25)
      });
    }
  };

  /* ---------- 4. 化学方程式计算 ---------- */
  window.DRAW.eqCalc = function (ctx, t, p) {
    bg(ctx, '#FBF9FF', '#EAE4F8');
    txt(ctx, '方程式计算：设、写、算三步走', 44, 56, { size: 21, weight: 700, color: '#4B3A80' });
    txt(ctx, '关键是“质量比”——方程式里各物质的质量关系是固定的', 44, 82, { size: 12, color: '#8478A8' });

    /* 题目 */
    card(ctx, 90, 106, 780, 66, 'rgba(255,255,255,.95)');
    txt(ctx, '题目：电解 36 g 水，能生成多少克氧气？', 116, 148, { size: 14.5, weight: 700, color: '#4B3A80', alpha: seg(t, 0.6, 1.4) });

    /* 步骤 1：设 */
    var s1 = seg(t, 2.2, 3);
    if (s1 > 0.01) {
      txt(ctx, '① 设', 90, 202, { size: 13, weight: 700, color: '#C26740', alpha: s1 });
      txt(ctx, '设生成氧气的质量为 x', 160, 202, { size: 13, color: '#5A4A80', alpha: s1 });
    }

    /* 步骤 2：写方程式 + 质量比 */
    var s2 = seg(t, 4.6, 5.4);
    if (s2 > 0.01) {
      txt(ctx, '② 写', 90, 244, { size: 13, weight: 700, color: '#C26740', alpha: s2 });
      txt(ctx, '2H₂O —通电→ 2H₂↑ ＋ O₂↑', 160, 244, { size: 15, weight: 700, color: '#4B3A80', alpha: s2 });
    }
    var s3 = seg(t, 7, 7.8);
    if (s3 > 0.01) {
      txt(ctx, '质量比', 90, 284, { size: 12, weight: 700, color: '#8A6FD1', alpha: s3 });
      var rows = [['2H₂O', '2×18 ＝ 36'], ['2H₂', '2×2 ＝ 4'], ['O₂', '32']];
      rows.forEach(function (r, i) {
        var y = 284 + i * 30;
        txt(ctx, r[0], 190, y, { size: 13, weight: 700, color: '#4B3A80', alpha: s3 });
        txt(ctx, r[1], 330, y, { size: 13, weight: 700, color: i === 0 ? '#C26740' : i === 2 ? '#2F7B54' : '#8478A8', alpha: s3 });
      });
      txt(ctx, '（36 : 32，即每 36 份水生成 32 份氧气）', 470, 314, { size: 12, color: '#8478A8', alpha: seg(t, 8.4, 9.2) });
    }

    /* 步骤 3：列比例 */
    var s4 = seg(t, 10.4, 11.2);
    if (s4 > 0.01) {
      txt(ctx, '③ 算', 90, 372, { size: 13, weight: 700, color: '#C26740', alpha: s4 });
      txt(ctx, '36 g ／ 36 ＝ x ／ 32', 160, 372, { size: 15, weight: 700, color: '#4B3A80', alpha: s4 });
    }
    var s5 = seg(t, 13, 13.8);
    if (s5 > 0.01) {
      txt(ctx, 'x ＝ 36 × 32 ／ 36 ＝ 32 g', 160, 408, { size: 16, weight: 700, color: '#2F7B54', alpha: s5 });
    }
    var s6 = seg(t, 15.6, 16.4);
    if (s6 > 0.01) {
      txt(ctx, '答：能生成 32 g 氧气。', 160, 444, { size: 14, weight: 700, color: '#4B3A80', alpha: s6 });
    }

    /* 比例尺图示 */
    if (t > 18) {
      card(ctx, 150, 468, 660, 60, 'rgba(255,255,255,.95)');
      txt(ctx, '质量比不变：36 g 水 → 4 g 氢气 ＋ 32 g 氧气（36＝4＋32）', 480, 504, {
        size: 12, weight: 700, color: '#4B3A80', align: 'center', alpha: seg(t, 18, 19)
      });
    }
    if (t > 21) {
      txt(ctx, '注意：代入的是“纯净物质量”，单位要统一', 480, 538, {
        size: 11.5, color: '#8478A8', align: 'center', alpha: seg(t, 21, 22)
      });
    }
  };

  /* ---------- 5. 溶液配制 ---------- */
  window.DRAW.solutionPrep = function (ctx, t, p) {
    bg(ctx, '#F8FCFF', '#E3EFF8');
    txt(ctx, '配制 100 g 10% 的氯化钠溶液', 44, 56, { size: 21, weight: 700, color: '#24506B' });
    txt(ctx, '计算 → 称量 → 量取 → 溶解，一步都不能少', 44, 82, { size: 12.5, color: '#62849C' });

    var steps = [
      ['① 计算', '溶质 100×10% ＝ 10 g', '溶剂 100－10 ＝ 90 g'],
      ['② 称量', '托盘天平称 10 g 食盐', '（左物右码）'],
      ['③ 量取', '量筒量 90 mL 水', '（平视凹液面最低处）'],
      ['④ 溶解', '烧杯中混合，玻璃棒搅拌', '（加速溶解）']
    ];

    var cw = 400, chh = 132;
    steps.forEach(function (st, i) {
      var ap = seg(t, 0.8 + i * 3.4, 1.6 + i * 3.4);
      if (ap <= 0.01) return;
      var x = 90 + (i % 2) * 430;
      var y = 110 + Math.floor(i / 2) * 158;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x, y, cw, chh, 14);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,175,200,.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, st[0], x + 20, y + 34, { size: 15, weight: 700, color: '#24506B', alpha: ap });
      txt(ctx, st[1], x + 20, y + 66, { size: 12.5, color: '#3F6E8C', alpha: ap });
      txt(ctx, st[2], x + 20, y + 96, { size: 11.5, color: '#8FA6B8', alpha: ap });
    });

    /* 图标：天平 / 量筒 / 烧杯 */
    var i1 = seg(t, 3.6, 4.4);
    if (i1 > 0.01) {
      var bx = 800, by = 192;
      ctx.save();
      ctx.globalAlpha = i1;
      line(ctx, bx, by, bx, by + 34, '#8A93A8', 3);
      line(ctx, bx - 34, by + 34, bx + 34, by + 34, '#8A93A8', 3);
      line(ctx, bx - 30, by - 4, bx + 30, by - 4, '#8A93A8', 3);
      circle(ctx, bx - 30, by + 2, 7, 'rgba(200,180,150,.9)');
      circle(ctx, bx + 30, by + 2, 7, 'rgba(150,170,190,.9)');
      ctx.restore();
    }
    var i2 = seg(t, 7, 7.8);
    if (i2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = i2;
      var mx = 402, my = 300;
      rr(ctx, mx, my, 34, 74, 4);
      ctx.fillStyle = 'rgba(200,225,240,.5)';
      ctx.fill();
      ctx.strokeStyle = '#8A93A8';
      ctx.lineWidth = 2;
      ctx.stroke();
      rr(ctx, mx + 2, my + 34, 30, 40, 3);
      ctx.fillStyle = 'rgba(110,170,220,.55)';
      ctx.fill();
      txt(ctx, '90 mL', mx + 42, my + 60, { size: 10, weight: 700, color: '#3F6E8C' });
      line(ctx, mx - 8, my + 34, mx + 40, my + 34, 'rgba(194,74,56,.8)', 1.5, [3, 3]);
      ctx.restore();
    }
    var i3 = seg(t, 10.4, 11.2);
    if (i3 > 0.01) {
      beaker(ctx, 786, 302, 76, 70, 'rgba(150,200,230,.5)', 0.6, i3);
      ctx.save();
      ctx.globalAlpha = i3;
      line(ctx, 824, 288, 850, 318, '#B0784A', 3);
      ctx.restore();
    }

    /* 结果 */
    if (t > 16) {
      card(ctx, 120, 440, 720, 74, 'rgba(255,255,255,.95)');
      txt(ctx, '溶质质量分数 ＝ 溶质质量 ÷ 溶液质量 × 100%', 480, 472, {
        size: 13.5, weight: 700, color: '#24506B', align: 'center', alpha: seg(t, 16, 17)
      });
      txt(ctx, '＝ 10 ÷ 100 × 100% ＝ 10%', 480, 500, {
        size: 13, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 17.4, 18.2)
      });
    }
    if (t > 19.5) {
      txt(ctx, '误差来源：称量不准、量取仰视或俯视、溶质未完全溶解', 480, 536, {
        size: 11.5, color: '#62849C', align: 'center', alpha: seg(t, 19.5, 20.5)
      });
    }
  };

  /* ---------- 6. 实验基本操作 ---------- */
  window.DRAW.labOps = function (ctx, t, p) {
    bg(ctx, '#FFFBF6', '#F2EADF');
    txt(ctx, '四个必考操作：过滤、蒸发、读数、加热', 44, 56, { size: 21, weight: 700, color: '#6B4A1E' });
    txt(ctx, '每个操作都有“不能做”的细节，考点就在这里', 44, 82, { size: 12.5, color: '#9A8360' });

    var cells = [
      [90, 106, '过滤', '一贴二低三靠', 'rgba(90,150,200,.12)', '#3F6E9A'],
      [510, 106, '蒸发', '玻璃棒搅拌，防液滴飞溅', 'rgba(220,150,80,.12)', '#A8742A'],
      [90, 316, '量筒读数', '视线与凹液面最低处相平', 'rgba(90,180,150,.12)', '#2F7B6E'],
      [510, 316, '酒精灯', '用外焰加热，不可吹灭', 'rgba(200,110,110,.12)', '#A84A4A']
    ];

    cells.forEach(function (c, i) {
      var ap = seg(t, 0.8 + i * 2.6, 1.6 + i * 2.6);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, c[0], c[1], 360, 186, 14);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,170,145,.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      txt(ctx, c[2], c[0] + 18, c[1] + 30, { size: 14, weight: 700, color: c[5], alpha: ap });
      txt(ctx, c[3], c[0] + 18, c[1] + 172, { size: 11, color: '#8A7A60', alpha: ap });
    });

    /* 过滤 */
    var f = seg(t, 1.6, 3);
    if (f > 0.01) {
      ctx.save();
      ctx.globalAlpha = f;
      var fx = 190, fy = 140;
      /* 漏斗 */
      poly(ctx, [[fx, fy], [fx + 96, fy], [fx + 58, fy + 54], [fx + 38, fy + 54]], 'rgba(220,235,245,.7)', '#8A93A8', 2);
      /* 滤纸 */
      poly(ctx, [[fx + 12, fy + 8], [fx + 84, fy + 8], [fx + 52, fy + 50], [fx + 44, fy + 50]], 'rgba(255,255,255,.9)', 'rgba(160,160,160,.6)', 1.2);
      /* 铁架台 */
      line(ctx, fx - 26, fy - 6, fx - 26, fy + 118, '#8A93A8', 4);
      line(ctx, fx - 26, fy + 30, fx + 6, fy + 30, '#8A93A8', 3);
      /* 烧杯承接 */
      beaker(ctx, fx + 24, fy + 64, 60, 46, 'rgba(160,200,230,.5)', 0.4, f);
      /* 玻璃棒 */
      line(ctx, fx + 44, fy + 2, fx + 52, fy + 44, 'rgba(200,215,230,.95)', 3);
      /* 液滴 */
      circle(ctx, fx + 52, fy + 56, 2.6, 'rgba(120,170,210,.9)');
      txt(ctx, '玻璃棒斜靠三层滤纸', fx + 108, fy + 40, { size: 9.5, color: '#3F6E9A' });
      ctx.restore();
    }

    /* 蒸发 */
    var e = seg(t, 4.2, 5.6);
    if (e > 0.01) {
      ctx.save();
      ctx.globalAlpha = e;
      var ex = 600, ey = 150;
      ctx.beginPath();
      ctx.ellipse(ex + 50, ey + 44, 52, 16, 0, 0, TAU);
      ctx.fillStyle = 'rgba(200,220,235,.35)';
      ctx.fill();
      ctx.strokeStyle = '#8A93A8';
      ctx.lineWidth = 2;
      ctx.stroke();
      /* 蒸汽 */
      for (var k = 0; k < 3; k++) {
        var ph = (t * 0.8 + k * 0.3) % 1;
        circle(ctx, ex + 30 + k * 20, ey + 30 - ph * 34, 3, 'rgba(220,220,230,' + (0.7 * (1 - ph)) + ')');
      }
      /* 玻璃棒 */
      line(ctx, ex + 34, ey + 26, ex + 62, ey + 58, '#C0D0DE', 3);
      /* 酒精灯 */
      rr(ctx, ex + 34, ey + 74, 40, 44, 6);
      ctx.fillStyle = 'rgba(200,170,120,.9)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ex + 54, ey + 74);
      ctx.quadraticCurveTo(ex + 54, ey + 56, ex + 54, ey + 50);
      ctx.fillStyle = 'rgba(250,175,75,.9)';
      ctx.fill();
      txt(ctx, '不断搅拌', ex + 100, ey + 30, { size: 9.5, color: '#A8742A' });
      ctx.restore();
    }

    /* 量筒读数 */
    var r = seg(t, 6.8, 8.2);
    if (r > 0.01) {
      ctx.save();
      ctx.globalAlpha = r;
      var mx = 180, my = 350;
      rr(ctx, mx, my, 46, 96, 4);
      ctx.fillStyle = 'rgba(200,225,240,.5)';
      ctx.fill();
      ctx.strokeStyle = '#8A93A8';
      ctx.lineWidth = 2;
      ctx.stroke();
      rr(ctx, mx + 2, my + 40, 42, 54, 3);
      ctx.fillStyle = 'rgba(110,180,200,.5)';
      ctx.fill();
      /* 凹液面 */
      ctx.beginPath();
      ctx.moveTo(mx + 3, my + 46);
      ctx.quadraticCurveTo(mx + 23, my + 52, mx + 43, my + 46);
      ctx.strokeStyle = 'rgba(60,140,170,.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      /* 视线 */
      line(ctx, mx + 100, my + 48, mx + 46, my + 48, 'rgba(194,74,56,.85)', 2, [5, 4]);
      circle(ctx, mx + 108, my + 48, 8, 'rgba(242,196,141,.95)', 'rgba(150,110,70,.8)', 1.5);
      txt(ctx, '视线相平', mx + 100, my + 30, { size: 9.5, color: '#A84A4A' });
      ctx.restore();
    }

    /* 酒精灯加热 */
    var h = seg(t, 9.4, 10.8);
    if (h > 0.01) {
      ctx.save();
      ctx.globalAlpha = h;
      var ax = 600, ay = 380;
      rr(ctx, ax, ay, 52, 58, 8);
      ctx.fillStyle = 'rgba(200,170,120,.9)';
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ax + 26, ay);
      ctx.quadraticCurveTo(ax + 26, ay - 20, ax + 26, ay - 30);
      ctx.strokeStyle = '#C9932A';
      ctx.lineWidth = 4;
      ctx.stroke();
      var fl = 0.85 + 0.15 * Math.sin(t * 8);
      ctx.beginPath();
      ctx.moveTo(ax + 26, ay - 30);
      ctx.quadraticCurveTo(ax + 14, ay - 56 * fl - 6, ax + 26, ay - 58);
      ctx.quadraticCurveTo(ax + 38, ay - 56 * fl - 6, ax + 26, ay - 30);
      ctx.fillStyle = 'rgba(250,170,70,.9)';
      ctx.fill();
      txt(ctx, '外焰温度最高', ax + 70, ay - 40, { size: 9.5, color: '#A84A4A' });
      ctx.restore();
    }

    if (t > 12) {
      txt(ctx, '过滤口诀：一贴二低三靠；蒸发：边加热边搅拌', 480, 520, {
        size: 12, weight: 700, color: '#6B4A1E', align: 'center', alpha: seg(t, 12, 13)
      });
    }
  };

})();