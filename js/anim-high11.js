/* 高中化学：电解池 / 有机化学 / 元素周期律 / 盐类水解 / 实验方案
   高中生物：基因表达 / 变异与进化 / 神经—体液调节 / 能量流动 / 免疫 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 58, { size: 21, weight: 700, color: '#3A3560' });
    txt(ctx, sub, 44, 84, { size: 12.5, color: '#7A7290' });
  }

  function motto(ctx, text, accent) {
    rr(ctx, 60, 474, 848, 52, 14);
    ctx.fillStyle = 'rgba(138,111,209,.10)';
    ctx.fill();
    txt(ctx, '口诀', 84, 506, { size: 12, weight: 700, color: '#8A6FD1' });
    txt(ctx, text, 122, 506, { size: 15, weight: 700, color: accent || '#4A3E78' });
  }

  function stage(ctx, s, x, y, color) {
    rr(ctx, x, y, 30, 22, 7);
    ctx.fillStyle = color || '#8A6FD1';
    ctx.fill();
    txt(ctx, s, x + 15, y + 15, { size: 11.5, weight: 700, color: '#FFFFFF', align: 'center' });
  }

  /* ---------- 化学 1. 电解池 ---------- */
  window.DRAW.electrolysis = function (ctx, t, p) {
    bg(ctx, '#FBF7FF', '#EDE6FA');
    head(ctx, '电解池：外接电源，离子听话地跑', '电能 → 化学能（与原电池方向相反）');

    var rate = clamp(p.rate == null ? 1 : p.rate, 0.4, 2);

    /* 电源 */
    var bx = 92;
    ctx.save();
    rr(ctx, bx - 46, 200, 92, 110, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#B9AED8';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '电源', bx, 226, { size: 13, weight: 700, color: '#5A4E8A', align: 'center' });
    txt(ctx, '＋', bx, 262, { size: 20, weight: 700, color: '#C24A38', align: 'center' });
    txt(ctx, '－', bx, 292, { size: 22, weight: 700, color: '#2E5A8F', align: 'center' });

    /* 电解槽：全封闭矩形 */
    var lx = 300, rx = 660, ty = 160, by = 420;
    rr(ctx, lx, ty, rx - lx, by - ty, 14);
    ctx.fillStyle = 'rgba(120,190,220,.16)';
    ctx.fill();
    ctx.strokeStyle = '#7FA0C8';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    /* 两根碳棒电极 */
    function rod(x, color, label, side) {
      rr(ctx, x - 13, ty - 34, 26, 110, 5);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,60,80,.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, label, x, ty - 46, { size: 13, weight: 700, color: side, align: 'center' });
    }
    rod(370, '#8A8A96', '阴极（接－）', '#2E5A8F');
    rod(590, '#8A8A96', '阳极（接＋）', '#C24A38');

    /* 导线 */
    line(ctx, bx + 46, 212, 370, 126, '#B98A8A', 2.5);
    line(ctx, 370, 126, 370, ty - 34, '#B98A8A', 2.5);
    line(ctx, bx + 46, 298, 590, 470, '#B98A8A', 2.5);
    line(ctx, 590, 470, 590, by, '#B98A8A', 2.5);

    /* 离子定向移动 */
    var phase = (t * rate) % 2;
    for (var i = 0; i < 7; i++) {
      var pr = ((phase * 0.5 + i / 7 + rnd(i) * 0.3) % 1);
      /* Cu²⁺ 向阴极（左移） */
      var x1 = lerp(640, 392, pr);
      var y1 = 200 + rnd(i + 3) * 90;
      circle(ctx, x1, y1, 7.5, 'rgba(58,110,190,' + 0.75 * (1 - seg(t, 0, 1.2)) + ')');
      txt(ctx, 'Cu²⁺', x1, y1 + 3.5, { size: 8, weight: 700, color: '#FFFFFF', align: 'center' });
      /* Cl⁻ 向阳极（右移） */
      var x2 = lerp(330, 578, pr);
      var y2 = 300 + rnd(i + 9) * 90;
      circle(ctx, x2, y2, 7.5, 'rgba(190,150,30,' + 0.75 * (1 - seg(t, 0, 1.2)) + ')');
      txt(ctx, 'Cl⁻', x2, y2 + 3.5, { size: 8, weight: 700, color: '#FFFFFF', align: 'center' });
    }

    /* 产物：阳极氯气气泡、阴极红色铜 */
    var pa = seg(t, 2, 4);
    for (var b = 0; b < 4; b++) {
      var byy = 300 - ((t * 26 + b * 30) % 120);
      circle(ctx, 602 + (b % 2) * 12, byy, 5.5, 'rgba(200,210,80,' + 0.7 * pa * (1 - seg(byy, 180, 180)) + ')');
    }
    txt(ctx, '阳极：2Cl⁻ − 2e⁻ ＝ Cl₂↑（黄绿气泡）', 470, 446, { size: 12.5, weight: 700, color: '#8A7A20', align: 'center', alpha: pa });
    var pc = seg(t, 5, 7);
    rr(ctx, 358, 272, 24, 88 * pc, 4);
    ctx.fillStyle = 'rgba(190,80,50,' + 0.9 * pc + ')';
    ctx.fill();
    txt(ctx, '阴极：Cu²⁺ ＋ 2e⁻ ＝ Cu（红色析出）', 470, 468, { size: 12.5, weight: 700, color: '#B0562E', align: 'center', alpha: pc });

    /* 对比卡 */
    var compA = seg(t, 9, 10.5);
    rr(ctx, 60, 300, 190, 152, 14);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,78,138,.22)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '原电池 vs 电解池', 82, 330, { size: 13.5, weight: 700, color: '#4A3E78', alpha: compA });
    txt(ctx, '原电池：自发放电', 82, 356, { size: 11.5, color: '#5C5470', alpha: compA });
    txt(ctx, '化学能 → 电能', 82, 376, { size: 11.5, color: '#5C5470', alpha: compA });
    txt(ctx, '电解池：外电驱动', 82, 402, { size: 11.5, color: '#5C5470', alpha: compA });
    txt(ctx, '电能 → 化学能', 82, 422, { size: 11.5, color: '#5C5470', alpha: compA });
    txt(ctx, '电子外路：负极→阴极', 82, 448, { size: 10.5, color: '#7A7290', alpha: seg(t, 13, 14.5) });

    motto(ctx, '阳极氧化失电子，阴极还原得电子');
  };

  /* ---------- 化学 2. 有机化学：官能团 ---------- */
  var MOLS = [
    { name: '甲烷 CH₄', form: 'C — H 全单键', fun: '（无官能团）', fn: null, color: '#6E8AA0',
      use: '取代反应、燃烧', note: '性质稳定的碳骨架' },
    { name: '乙烯 C₂H₄', form: 'CH₂ ＝ CH₂', fun: 'C ＝ C 双键', fn: '#C24A38',
      use: '加成、加聚 → 聚乙烯', note: '能使溴水、酸性 KMnO₄ 褪色' },
    { name: '乙醇 C₂H₅OH', form: 'C₂H₅ — OH', fun: '羟基 −OH', fn: '#2F8F7A',
      use: '被氧化为乙醛、乙酸', note: '与钠反应放出氢气' },
    { name: '乙酸 CH₃COOH', form: 'CH₃ — COOH', fun: '羧基 −COOH', fn: '#8A6FD1',
      use: '弱酸性、酯化反应', note: '跟醇生成酯和水' }
  ];
  window.DRAW.organic = function (ctx, t, p) {
    bg(ctx, '#F7FBF8', '#E2EFE6');
    head(ctx, '有机化学：碳做骨架，团管性质', '官能团决定有机物的主要性质');

    var idx = clamp(Math.round(p.idx == null ? 1 : p.idx), 1, 4) - 1;
    var m = MOLS[idx];
    var shown = MOLS.slice(0, idx + 1);

    /* 左：大分子卡 */
    var ca = seg(t, idx * 4.6, idx * 4.6 + 0.8);
    rr(ctx, 80, 130, 380, 200, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = 'rgba(80,110,90,.25)';
    ctx.lineWidth = 2;
    ctx.stroke();

    txt(ctx, m.name, 110, 176, { size: 24, weight: 700, color: '#2E5240', alpha: ca });
    txt(ctx, m.form, 110, 216, { size: 20, weight: 700, color: m.color, alpha: ca });
    txt(ctx, '官能团：' + m.fun, 110, 256, { size: 15, weight: 700, color: m.fn || '#7A8A80', alpha: ca });
    txt(ctx, m.note, 110, 292, { size: 12.5, color: '#5C6B60', alpha: ca });

    /* 分子小图：球棍 */
    var st = 4.2 + idx * 1.6;
    var ga = seg(t, st, st + 1);
    if (idx === 0) {
      circle(ctx, 348, 200, 20, '#7FA0B8', '#5A7E96', 2.5);
      txt(ctx, 'C', 348, 206, { size: 15, weight: 700, color: '#FFF', align: 'center' });
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d, i) {
        var a2 = ga * seg(t, st + i * 0.15, st + i * 0.15 + 0.3);
        circle(ctx, 348 + d[0] * 44 * a2, 200 + d[1] * 44 * a2, 11, '#FFFFFF', '#B98A50', 2);
        txt(ctx, 'H', 348 + d[0] * 44 * a2, 204 + d[1] * 44 * a2, { size: 10, weight: 700, color: '#8A6A34', align: 'center', alpha: a2 });
      });
    } else if (idx === 1) {
      circle(ctx, 316, 200, 18, '#7FA0B8', '#5A7E96', 2.5);
      circle(ctx, 396, 200, 18, '#7FA0B8', '#5A7E96', 2.5);
      txt(ctx, 'C', 316, 206, { size: 13, weight: 700, color: '#FFF', align: 'center' });
      txt(ctx, 'C', 396, 206, { size: 13, weight: 700, color: '#FFF', align: 'center' });
      var dbl = seg(t, st, st + 0.6);
      line(ctx, 332, 193, 380, 193, '#C24A38', 3);
      line(ctx, 332, 207, 380, 207, '#C24A38', 3 * dbl);
      txt(ctx, 'C ＝ C 容易断开一条键 → 加成', 270, 356, { size: 12.5, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, st + 0.8, st + 1.6) });
    } else if (idx === 2) {
      circle(ctx, 312, 200, 16, '#7FA0B8', '#5A7E96', 2.5);
      txt(ctx, 'C', 312, 206, { size: 12, weight: 700, color: '#FFF', align: 'center' });
      line(ctx, 328, 200, 366, 200, '#6E8AA0', 3);
      circle(ctx, 382, 200, 15, '#4FB898', '#2F8F7A', 2.5);
      txt(ctx, 'O', 382, 206, { size: 11, weight: 700, color: '#FFF', align: 'center' });
      line(ctx, 396, 196, 418, 184, '#6E8AA0', 3);
      circle(ctx, 428, 180, 10, '#FFFFFF', '#B98A50', 2);
      txt(ctx, 'H', 428, 184, { size: 9, weight: 700, color: '#8A6A34', align: 'center' });
      txt(ctx, '−OH 官能团：氧化成乙醛、乙酸', 270, 356, { size: 12.5, weight: 700, color: '#2F8F7A', align: 'center', alpha: seg(t, st + 0.8, st + 1.6) });
    } else {
      circle(ctx, 306, 200, 16, '#7FA0B8', '#5A7E96', 2.5);
      txt(ctx, 'C', 306, 206, { size: 12, weight: 700, color: '#FFF', align: 'center' });
      line(ctx, 322, 200, 344, 200, '#6E8AA0', 3);
      circle(ctx, 358, 200, 14, '#4FB898', '#2F8F7A', 2.5);
      txt(ctx, 'C', 358, 206, { size: 11, weight: 700, color: '#FFF', align: 'center' });
      circle(ctx, 388, 200, 13, '#4FB898', '#2F8F7A', 2.5);
      txt(ctx, 'O', 388, 206, { size: 10, weight: 700, color: '#FFF', align: 'center' });
      line(ctx, 400, 196, 418, 182, '#6E8AA0', 3);
      circle(ctx, 428, 176, 10, '#FFFFFF', '#B98A50', 2);
      txt(ctx, 'H', 428, 180, { size: 9, weight: 700, color: '#8A6A34', align: 'center' });
      txt(ctx, '−COOH：能电离出 H⁺ → 弱酸', 270, 356, { size: 12.5, weight: 700, color: '#8A6FD1', align: 'center', alpha: seg(t, st + 0.8, st + 1.6) });
    }

    /* 右：四个分子索引卡 */
    shown.forEach(function (mm, i) {
      var on = i === idx;
      var y = 130 + i * 82;
      rr(ctx, 520, y, 380, 68, 14);
      ctx.fillStyle = on ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.55)';
      ctx.fill();
      ctx.strokeStyle = on ? mm.color : 'rgba(120,140,120,.2)';
      ctx.lineWidth = on ? 2.5 : 1.5;
      ctx.stroke();
      if (on) { rr(ctx, 520, y, 6, 68, 3); ctx.fillStyle = mm.color; ctx.fill(); }
      txt(ctx, mm.name, 548, y + 27, { size: 15, weight: 700, color: '#2E5240' });
      txt(ctx, mm.fun, 548, y + 50, { size: 12.5, color: mm.fn || '#7A8A80' });
      txt(ctx, mm.use, 884, y + 27, { size: 11.5, color: '#5C6B60', align: 'right' });
      txt(ctx, i + 1, 902, y + 50, { size: 11, weight: 700, color: '#9AA8A0', align: 'right' });
    });

    motto(ctx, '碳做骨架，团管性质——找性质，先找官能团');
  };

  /* ---------- 化学 3. 元素周期律 ---------- */
  var ELS = [
    { s: 'Na', v: '+1', c: '#C2884A' }, { s: 'Mg', v: '+2', c: '#B0A04A' },
    { s: 'Al', v: '+3', c: '#8FA050' }, { s: 'Si', v: '+4', c: '#5FA878' },
    { s: 'P', v: '+5', c: '#4AA898' }, { s: 'S', v: '+6', c: '#3E98B0' },
    { s: 'Cl', v: '+7', c: '#3A78C0' }, { s: 'Ar', v: '0', c: '#9AA4B8' }
  ];
  window.DRAW.periodicLaw = function (ctx, t, p) {
    bg(ctx, '#F6F9FF', '#E2E8F8');
    head(ctx, '元素周期律：一条横线上的渐变', '同周期从左到右，性质规律性变化');

    var lit = clamp(Math.round(p.focus == null ? 1 : p.focus), 1, 8);
    var cw = 92, gap = 10, x0 = 130, y0 = 200;

    ELS.forEach(function (e, i) {
      var a2 = seg(t, 0.8 + i * 0.55, 1.4 + i * 0.55);
      var x = x0 + i * (cw + gap);
      var on = i < lit;
      rr(ctx, x, y0, cw, 96, 12);
      ctx.fillStyle = on ? e.c : 'rgba(255,255,255,.5)';
      ctx.fill();
      ctx.strokeStyle = on ? 'rgba(60,70,110,.4)' : 'rgba(120,130,160,.25)';
      ctx.lineWidth = on ? 2 : 1.2;
      ctx.stroke();
      ctx.save();
      ctx.globalAlpha = a2;
      txt(ctx, e.s, x + cw / 2, y0 + 38, { size: 21, weight: 700, color: '#FFFFFF', align: 'center' });
      txt(ctx, '＋' + (i + 1) + ' 族', x + cw / 2, y0 + 62, { size: 10.5, color: 'rgba(255,255,255,.85)', align: 'center' });
      txt(ctx, '最高价 ' + e.v, x + cw / 2, y0 + 80, { size: 11, weight: 700, color: 'rgba(255,255,255,.9)', align: 'center' });
      ctx.restore();
    });

    /* 渐变箭头 */
    var arA = seg(t, 5.5, 6.5);
    if (arA > 0.01) {
      arrow(ctx, x0, y0 - 30, x0 + 7 * (cw + gap), y0 - 30, '#4A7FE0', 3, 10, null);
      txt(ctx, '从左到右', x0 + 3.5 * (cw + gap), y0 - 46, { size: 13, weight: 700, color: '#3A6CC0', align: 'center', alpha: arA });
    }

    /* 三行规律 */
    var rows = [
      ['金属性 ↓　非金属性 ↑', '#C2884A', 9.5],
      ['最高正价 ＋1 → ＋7', '#4A7FE0', 13.5],
      ['原子半径 逐渐减小', '#2F8F7A', 17.5]
    ];
    rows.forEach(function (r2, i) {
      var a2 = seg(t, r2[2], r2[2] + 0.9);
      rr(ctx, 150, 330 + i * 44, 380, 34, 10);
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      ctx.fill();
      rr(ctx, 150, 330 + i * 44, 6, 34, 3);
      ctx.fillStyle = r2[1];
      ctx.fill();
      txt(ctx, r2[0], 172, 352 + i * 44, { size: 13.5, weight: 700, color: '#3A4560', alpha: a2 });
    });

    /* 右侧事实卡 */
    var fa = seg(t, 21, 22);
    rr(ctx, 580, 322, 330, 132, 14);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,108,192,.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '事实对照', 604, 348, { size: 12.5, weight: 700, color: '#3A6CC0', alpha: fa });
    txt(ctx, 'Na 遇水剧烈反应（金属性强）', 604, 374, { size: 12, color: '#4A5468', alpha: fa });
    txt(ctx, 'Cl₂ 非金属性强，夺电子厉害', 604, 398, { size: 12, color: '#4A5468', alpha: fa });
    txt(ctx, '同主族从上到下：金属性增强', 604, 424, { size: 12, weight: 600, color: '#8A6FD1', alpha: seg(t, 23, 24) });

    motto(ctx, '同周期向右：金弱非金强，价升径变小');
  };

  /* ---------- 化学 4. 盐类水解 ---------- */
  function beaker2(ctx, x, y, w, h, col, label, ph, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, w, h, [4, 4, 14, 14]);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = '#8FA8C0';
    ctx.lineWidth = 2;
    ctx.stroke();
    var lv = y + h * 0.32;
    rr(ctx, x + 3, lv, w - 6, h - (lv - y) - 3, [0, 0, 11, 11]);
    ctx.fillStyle = col;
    ctx.fill();
    txt(ctx, label, x + w / 2, y + 24, { size: 14.5, weight: 700, color: '#2E3E50', align: 'center' });
    rr(ctx, x + w / 2 - 54, y + h - 34, 108, 24, 10);
    ctx.fillStyle = 'rgba(255,255,255,.94)';
    ctx.fill();
    txt(ctx, ph, x + w / 2, y + h - 17, { size: 12, weight: 700, color: '#2E3E50', align: 'center' });
    ctx.restore();
  }
  window.DRAW.saltHydro = function (ctx, t) {
    bg(ctx, '#F4FAFF', '#DFECF8');
    head(ctx, '盐类水解：盐溶于水不一定中性', '有弱才水解，谁强显谁性');

    var a1 = seg(t, 1.5, 2.5), a2 = seg(t, 6.5, 7.5), a3 = seg(t, 12, 13);
    beaker2(ctx, 90, 180, 200, 220, 'rgba(150,120,190,.55)', 'NaCl', 'pH ＝ 7 中性', a1);
    beaker2(ctx, 380, 180, 200, 220, 'rgba(60,130,220,.62)', 'Na₂CO₃', 'pH ＞ 7 碱性', a2);
    beaker2(ctx, 670, 180, 200, 220, 'rgba(220,90,70,.62)', 'NH₄Cl', 'pH ＜ 7 酸性', a3);

    /* 两条水解方程式 */
    var e1 = seg(t, 8.5, 9.5);
    rr(ctx, 380, 424, 610, 0, 0);
    txt(ctx, 'CO₃²⁻ ＋ H₂O ⇌ HCO₃⁻ ＋ OH⁻　（OH⁻ 变多 → 碱）', 380, 436, {
      size: 13, weight: 700, color: '#2E6BAA', alpha: e1
    });
    var e2 = seg(t, 14.5, 15.5);
    txt(ctx, 'NH₄⁺ ＋ H₂O ⇌ NH₃·H₂O ＋ H⁺　（H⁺ 变多 → 酸）', 380, 462, {
      size: 13, weight: 700, color: '#B0562E', alpha: e2
    });
    txt(ctx, 'NaCl 不水解：', 90, 436, { size: 12.5, weight: 700, color: '#6E7A8A', alpha: a1 });
    txt(ctx, '强酸强碱盐', 90, 458, { size: 11.5, color: '#6E7A8A', alpha: a1 });

    motto(ctx, '有弱才水解，谁强显谁性（水解用 ⇌）', '#2E6BAA');
  };

  /* ---------- 化学 5. 实验方案 ---------- */
  window.DRAW.chemPlan = function (ctx, t) {
    bg(ctx, '#FBF8F2', '#F0E6D6');
    head(ctx, '实验方案设计：单一变量，组间对照', '探究 Fe³⁺ 能否催化 H₂O₂ 分解');

    var s1 = seg(t, 0.8, 1.8), s2 = seg(t, 3.5, 4.5), s3 = seg(t, 6.2, 7.2);

    /* 步骤卡 */
    var steps = [
      ['① 明确目的', s1, '#8A6FD1'],
      ['② 写出原理', s2, '#2F8F7A'],
      ['③ 控制变量', s3, '#C26740']
    ];
    steps.forEach(function (sp, i) {
      rr(ctx, 80 + i * 270, 118, 240, 52, 12);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      rr(ctx, 80 + i * 270, 118, 6, 52, 3);
      ctx.fillStyle = sp[2];
      ctx.fill();
      txt(ctx, sp[0], 104 + i * 270, 148, { size: 14.5, weight: 700, color: '#4A4560', alpha: sp[1] });
    });

    /* 两支试管 */
    function tube(x, label, hot, alpha) {
      rr(ctx, x, 210, 90, 190, [4, 4, 16, 16]);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = '#9AA8B8';
      ctx.lineWidth = 2;
      ctx.stroke();
      var lv = 300;
      rr(ctx, x + 3, lv, 84, 96, [0, 0, 13, 13]);
      ctx.fillStyle = 'rgba(160,220,240,.55)';
      ctx.fill();
      txt(ctx, label, x + 45, 236, { size: 13.5, weight: 700, color: '#3A4560', align: 'center', alpha: alpha });
      /* 气泡 */
      var n = hot ? 9 : 2;
      for (var i = 0; i < n; i++) {
        var byy = 292 - ((t * (hot ? 42 : 12) + i * 26) % 110);
        var bb = clamp(1 - Math.abs(byy - 240) / 60, 0.15, 1);
        circle(ctx, x + 18 + (i * 13) % 56, byy, hot ? 5 : 3.5, 'rgba(255,255,255,' + 0.85 * bb * alpha + ')');
      }
    }
    tube(150, 'A：只加 H₂O₂', false, s2);
    tube(430, 'B：H₂O₂ ＋ FeCl₃', true, s3);

    /* 对照说明 */
    var cmp = seg(t, 9, 10);
    rr(ctx, 620, 210, 280, 190, 14);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(194,103,64,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '变量控制', 644, 238, { size: 13.5, weight: 700, color: '#C26740', alpha: cmp });
    txt(ctx, '自变量：有无 Fe³⁺', 644, 264, { size: 12, color: '#4A4560', alpha: cmp });
    txt(ctx, '相同量：浓度、温度、体积', 644, 288, { size: 12, color: '#4A4560', alpha: cmp });
    txt(ctx, '因变量：气泡快慢、木条复燃', 644, 312, { size: 12, color: '#4A4560', alpha: cmp });
    txt(ctx, 'A 是对照组，B 是实验组', 644, 344, { size: 12.5, weight: 700, color: '#4A4560', alpha: seg(t, 11.5, 12.5) });
    txt(ctx, '差值 → 归到自变量头上', 644, 370, { size: 12, color: '#7A7260', alpha: seg(t, 12.5, 13.5) });

    /* 带火星木条复燃 */
    var gl = seg(t, 15, 16);
    line(ctx, 475, 150, 475, 216, '#8A7450', 5);
    txt(ctx, '带火星木条', 475, 136, { size: 11.5, weight: 700, color: '#8A7450', align: 'center' });
    if (gl > 0.01) {
      for (var k = 0; k < 6; k++) {
        var ang = k * TAU / 6 + t * 2;
        var rr2 = 10 + 6 * Math.sin(t * 6 + k);
        circle(ctx, 475 + Math.cos(ang) * rr2, 148 + Math.sin(ang) * rr2, 3.5, 'rgba(255,190,80,' + 0.8 * gl + ')');
      }
      txt(ctx, '复燃！→ 是 O₂', 520, 152, { size: 12.5, weight: 700, color: '#C26740', alpha: gl });
    }
    txt(ctx, '2H₂O₂ →(Fe³⁺ 催化) 2H₂O ＋ O₂↑', 80, 428, { size: 14, weight: 700, color: '#2F8F7A', alpha: seg(t, 18, 19) });

    motto(ctx, '单一变量，组间对照——结论才有说服力', '#C26740');
  };

  /* ---------- 生物 1. 基因表达 ---------- */
  window.DRAW.geneExpress = function (ctx, t) {
    bg(ctx, '#F3F0FB', '#E4DDF5');
    head(ctx, '基因表达：转录 → 翻译', 'DNA 上的信息，如何变成蛋白质');

    /* 细胞核 */
    var nA = seg(t, 0.5, 1.5);
    ctx.save();
    ctx.globalAlpha = 0.35;
    circle(ctx, 250, 250, 130, 'rgba(138,111,209,.25)', 'rgba(138,111,209,.5)', 2);
    ctx.restore();
    txt(ctx, '细胞核', 130, 130, { size: 13, weight: 700, color: '#7A6AB0', alpha: nA });

    /* DNA 双链 */
    var dnaA = seg(t, 1.2, 2);
    ctx.save();
    ctx.globalAlpha = dnaA;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#5A8AC0';
    ctx.beginPath();
    ctx.moveTo(150, 180);
    ctx.lineTo(350, 180);
    ctx.stroke();
    ctx.strokeStyle = '#C2608A';
    ctx.beginPath();
    ctx.moveTo(150, 300);
    ctx.lineTo(350, 300);
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'DNA 模板链', 152, 322, { size: 11, color: '#C2608A', alpha: dnaA });

    /* 转录出的 mRNA */
    var mrnaP = ease(seg(t, 3, 8));
    var mLen = mrnaP * 220;
    line(ctx, 150, 240, 150 + mLen, 240, '#D14A5A', 6);
    txt(ctx, '转录 → mRNA（A 配 U）', 360, 244, { size: 12, weight: 700, color: '#D14A5A', alpha: seg(t, 5, 6) });

    /* 出核孔 */
    var out = seg(t, 9, 11);
    if (out > 0) {
      var ox = lerp(388, 470, out);
      circle(ctx, ox, 250, 14, '#D14A5A', '#B03A4A', 2);
      txt(ctx, '出核孔', 415, 210, { size: 11, color: '#7A6AB0', alpha: seg(t, 9.5, 10.5) });
    }

    /* 核糖体翻译 */
    var ribA = seg(t, 12, 13);
    rr(ctx, 500, 200, 120, 100, 50);
    ctx.fillStyle = 'rgba(230,140,60,.85)';
    ctx.fill();
    txt(ctx, '核糖体', 560, 256, { size: 13, weight: 700, color: '#FFF', align: 'center', alpha: ribA });
    line(ctx, 540, 250, 540, 410, '#D14A5A', 6);
    line(ctx, 580, 250, 580, 410, '#D14A5A', 6);
    txt(ctx, 'mRNA', 596, 402, { size: 11, color: '#D14A5A', alpha: ribA });

    /* 氨基酸链 */
    var chainA = seg(t, 14, 19);
    var nAA = Math.floor(chainA * 6);
    for (var i = 0; i < nAA; i++) {
      circle(ctx, 560, 330 + i * 26, 10, ['#5B8FD0', '#4FB898', '#E8A04A', '#C2608A', '#8A6FD1', '#5FA878'][i % 6]);
      txt(ctx, ['甲', '硫', '亮', '丙', '甘', '丝'][i % 6], 560, 334 + i * 26, { size: 9, weight: 700, color: '#FFF', align: 'center' });
    }
    txt(ctx, '翻译 → 多肽链（三碱基一组定一个氨基酸）', 700, 330, { size: 12, weight: 700, color: '#4A3E78', alpha: seg(t, 15, 16) });

    /* 中心法则箭头 */
    var ca = seg(t, 20, 21);
    rr(ctx, 660, 116, 250, 120, 14);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138,111,209,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '中心法则', 785, 142, { size: 13, weight: 700, color: '#4A3E78', align: 'center', alpha: ca });
    txt(ctx, 'DNA → RNA → 蛋白质', 785, 170, { size: 13.5, weight: 700, color: '#7A5AB0', align: 'center', alpha: ca });
    txt(ctx, '（部分病毒可逆转录）', 785, 196, { size: 11, color: '#8A82A0', align: 'center', alpha: seg(t, 21.5, 22.5) });

    motto(ctx, '核里转录，体中翻译——三碱基一组，定一个氨基酸', '#7A5AB0');
  };

  /* ---------- 生物 2. 变异与进化 ---------- */
  window.DRAW.evolution = function (ctx, t, p) {
    bg(ctx, '#F2F7F0', '#DFEBE0');
    head(ctx, '变异与进化：选择决定方向', '桦尺蛾的工业黑化，一看就懂');

    var pollute = clamp(p.pollute == null ? 10 : p.pollute, 0, 100);
    var dark = pollute / 100;

    /* 三种变异来源 */
    var src = ['基因突变', '基因重组', '染色体变异'];
    src.forEach(function (s, i) {
      var a2 = seg(t, 0.8 + i * 0.5, 1.4 + i * 0.5);
      rr(ctx, 80 + i * 274, 110, 250, 44, 11);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      rr(ctx, 80 + i * 274, 110, 6, 44, 3);
      ctx.fillStyle = ['#C2608A', '#4A7FE0', '#E8A04A'][i];
      ctx.fill();
      txt(ctx, '原料：' + s, 104 + i * 274, 137, { size: 13.5, weight: 700, color: '#3A4560', alpha: a2 });
    });

    /* 树干：浅 → 黑 */
    var trCol = 'rgb(' + Math.round(lerp(190, 60, dark)) + ',' + Math.round(lerp(180, 55, dark)) + ',' + Math.round(lerp(160, 50, dark)) + ')';
    rr(ctx, 170, 190, 130, 210, 8);
    ctx.fillStyle = trCol;
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,70,60,.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, dark > 0.5 ? '被污染：树干变黑' : '正常：树干浅色', 235, 424, { size: 11.5, weight: 700, color: '#4A5A50', align: 'center' });

    /* 蛾：浅色与黑色 */
    function moth(x, y, darkMoth, alpha, dead) {
      ctx.save();
      ctx.globalAlpha = alpha;
      circle(ctx, x - 9, y, 8, darkMoth ? '#4A4A50' : '#EFE8D8', darkMoth ? '#33333A' : '#C8B898', 2);
      circle(ctx, x + 9, y, 8, darkMoth ? '#4A4A50' : '#EFE8D8', darkMoth ? '#33333A' : '#C8B898', 2);
      circle(ctx, x, y - 8, 5, '#6E6E78', '#55555E', 1.5);
      ctx.restore();
      if (dead > 0) {
        txt(ctx, '✗', x + 18, y - 4, { size: 15, weight: 700, color: '#C24A38', alpha: dead });
      }
    }
    var sA = seg(t, 3, 4);
    moth(215, 230, false, sA * (1 - dark * 0.9), dark > 0.5 ? 1 : 0);
    moth(215, 280, true, sA * (0.2 + dark * 0.8), 0);
    moth(215, 330, false, sA * (1 - dark * 0.9), dark > 0.5 ? 1 : 0);
    txt(ctx, '浅色蛾', 160, 388, { size: 10.5, color: '#8A7450', alpha: sA });
    txt(ctx, '黑色蛾', 268, 388, { size: 10.5, color: '#5A5A62', alpha: sA });

    /* 基因频率柱 */
    var barA = seg(t, 12, 13);
    if (barA > 0.01) {
      var bx = 380, bw = 110;
      var hL = lerp(160, 20, dark) * barA;
      var hD = lerp(20, 160, dark) * barA;
      txt(ctx, '浅色基因频率', bx + bw / 2, 386, { size: 11, color: '#8A7450', align: 'center', alpha: barA });
      rr(ctx, bx, 370 - hL, bw, hL, 6);
      ctx.fillStyle = 'rgba(190,160,110,.8)';
      ctx.fill();
      txt(ctx, Math.round(lerp(95, 5, dark)) + '%', bx + bw / 2, 360 - hL, { size: 12, weight: 700, color: '#8A7450', align: 'center', alpha: barA });
      txt(ctx, '黑色基因频率', bx + 170 + bw / 2, 386, { size: 11, color: '#5A5A62', align: 'center', alpha: barA });
      rr(ctx, bx + 170, 370 - hD, bw, hD, 6);
      ctx.fillStyle = 'rgba(90,90,98,.85)';
      ctx.fill();
      txt(ctx, Math.round(lerp(5, 95, dark)) + '%', bx + 170 + bw / 2, 360 - hD, { size: 12, weight: 700, color: '#5A5A62', align: 'center', alpha: barA });
    }

    /* 进化结论 */
    var con = seg(t, 18, 19);
    rr(ctx, 380, 410, 520, 46, 12);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    txt(ctx, '变异不定向，选择定向：种群基因频率改变 ＝ 进化的实质', 400, 438, { size: 13, weight: 700, color: '#2E5A40', alpha: con });

    motto(ctx, '突变重组供原料，自然选择定方向', '#2E5A40');
  };

  /* ---------- 生物 3. 神经—体液调节 ---------- */
  window.DRAW.neuroHormoral = function (ctx, t) {
    bg(ctx, '#F0F6FF', '#DFE9F8');
    head(ctx, '血糖调节：神经—体液一起上', '升了有胰岛素拉回，低了有胰高血糖素托起');

    /* 血糖曲线 */
    var ax = 90, ay = 330, aw = 520, ah = 200;
    line(ctx, ax, ay, ax, ay - ah, '#9AA8BC', 2);
    line(ctx, ax, ay, ax + aw, ay, '#9AA8BC', 2);
    txt(ctx, '血糖', ax - 6, ay - ah + 4, { size: 11, color: '#6E7A8A', align: 'left' });
    txt(ctx, '时间 →', ax + aw, ay + 16, { size: 11, color: '#6E7A8A', align: 'center' });

    /* 正常带 */
    var bandA = seg(t, 0.8, 1.6);
    rr(ctx, ax, ay - 108, aw, 44, 0);
    ctx.fillStyle = 'rgba(90,180,130,' + 0.14 * bandA + ')';
    ctx.fill();
    txt(ctx, '正常范围', ax + 10, ay - 82, { size: 10.5, color: '#2F8F6A', alpha: bandA });

    /* 曲线：升→胰岛素拉回→微降→胰高血糖素托回 */
    var prog = clamp(t / 22, 0, 1);
    ctx.save();
    ctx.strokeStyle = '#3A6CC0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var xx = i / 100;
      if (xx > prog) break;
      var yy;
      if (xx < 0.28) yy = 0.30 + xx * 1.6;
      else if (xx < 0.62) yy = lerp(0.75, 0.35, (xx - 0.28) / 0.34);
      else if (xx < 0.8) yy = lerp(0.35, 0.22, (xx - 0.62) / 0.18);
      else yy = lerp(0.22, 0.35, (xx - 0.8) / 0.2);
      var py = ay - yy * ah * 0.55 - 30;
      if (i === 0) ctx.moveTo(ax + xx * aw, py); else ctx.lineTo(ax + xx * aw, py);
    }
    ctx.stroke();
    ctx.restore();

    /* 阶段事件 */
    var e1 = seg(t, 4, 5), e2 = seg(t, 9, 10), e3 = seg(t, 15, 16);
    txt(ctx, '饭后 ↑', ax + 0.2 * aw, ay - ah * 0.62, { size: 11.5, weight: 700, color: '#C26740', align: 'center', alpha: e1 });
    rr(ctx, ax + 0.42 * aw, ay - 190, 168, 44, 10);
    ctx.fillStyle = 'rgba(90,140,220,' + 0.16 * e2 + ')';
    ctx.fill();
    txt(ctx, '胰岛素（B 细胞）→ 降糖', ax + 0.42 * aw + 10, ay - 164, { size: 11.5, weight: 700, color: '#2E5A9A', alpha: e2 });
    rr(ctx, ax + 0.72 * aw, ay + 14, 190, 44, 10);
    ctx.fillStyle = 'rgba(232,140,60,' + 0.16 * e3 + ')';
    ctx.fill();
    txt(ctx, '胰高血糖素（A 细胞）→ 升糖', ax + 0.72 * aw + 10, ay + 42, { size: 11.5, weight: 700, color: '#B06A20', alpha: e3 });

    /* 神经 vs 体液 */
    var cmp = seg(t, 19, 20);
    rr(ctx, 650, 128, 260, 274, 14);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(58,108,192,.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '两种调节怎么分工', 674, 156, { size: 13.5, weight: 700, color: '#3A6CC0', alpha: cmp });
    txt(ctx, '神经：快、准、时间短', 674, 186, { size: 12.5, color: '#4A5468', alpha: cmp });
    txt(ctx, '（反射，走神经纤维）', 674, 208, { size: 11, color: '#7A8298', alpha: cmp });
    txt(ctx, '体液：慢、广、时间长', 674, 238, { size: 12.5, color: '#4A5468', alpha: cmp });
    txt(ctx, '（激素，走血液运输）', 674, 260, { size: 11, color: '#7A8298', alpha: cmp });
    txt(ctx, '二者协调 + 负反馈', 674, 294, { size: 12.5, weight: 700, color: '#2F8F6A', alpha: seg(t, 20.5, 21.5) });
    txt(ctx, '偏离 → 拉回 → 稳态', 674, 320, { size: 12, color: '#5C6B60', alpha: seg(t, 21, 22) });
    txt(ctx, '胰岛素是唯一降糖激素', 674, 354, { size: 12, weight: 600, color: '#B0562E', alpha: seg(t, 22, 23) });
    txt(ctx, '升糖激素：胰高血糖素等', 674, 380, { size: 11.5, color: '#5C6B60', alpha: seg(t, 22.5, 23.5) });

    motto(ctx, '神经快又准，体液慢而广，负反馈保稳态', '#2E5A9A');
  };

  /* ---------- 生物 4. 生态系统能量流动 ---------- */
  window.DRAW.ecoEnergy = function (ctx, t) {
    bg(ctx, '#EFFAF2', '#DCEFE2');
    head(ctx, '能量流动：单向、递减', '每级只剩 10%～20% 传给下一级');

    var LV = [
      { n: '生产者（草）', e: 10000, w: 420, c: '#3FA37C' },
      { n: '初级消费者（兔）', e: 1500, w: 260, c: '#4A7FE0' },
      { n: '次级消费者（狐）', e: 225, w: 150, c: '#C2608A' },
      { n: '三级消费者（鹰）', e: 34, w: 92, c: '#8A6FD1' }
    ];
    var cx2 = 300;
    LV.forEach(function (lv, i) {
      var a2 = seg(t, 1 + i * 2.2, 2 + i * 2.2);
      var y = 118 + i * 82;
      rr(ctx, cx2 - lv.w / 2, y, lv.w, 58, 12);
      ctx.fillStyle = lv.c;
      ctx.fill();
      ctx.save();
      ctx.globalAlpha = a2;
      txt(ctx, lv.n, cx2, y + 26, { size: 13.5, weight: 700, color: '#FFF', align: 'center' });
      txt(ctx, lv.e + ' kJ', cx2, y + 45, { size: 12, weight: 700, color: 'rgba(255,255,255,.9)', align: 'center' });
      ctx.restore();
      if (i < LV.length - 1) {
        var fa2 = seg(t, 2.6 + i * 2.2, 3.2 + i * 2.2);
        arrow(ctx, cx2, y + 62, cx2, y + 76, '#5FA878', 3, 9, fa2);
        txt(ctx, '传 ' + Math.round(lv.e / LV[i + 1].e * 10) / 10 + '%', cx2 + 14, y + 74, { size: 10.5, weight: 700, color: '#2E6B4E', alpha: fa2 });
      }
      /* 右侧去向 */
      var da = seg(t, 2.2 + i * 2.2, 3 + i * 2.2);
      txt(ctx, '呼吸散失 ｜ 未利用 ｜ 分解者', 560, y + 32, { size: 11, color: '#6E8A78', alpha: da * 0.9 });
    });

    /* 右侧结论卡 */
    var ca = seg(t, 12, 13);
    rr(ctx, 640, 118, 272, 330, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(63,163,124,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '两条铁律', 664, 146, { size: 14, weight: 700, color: '#2E6B4E', alpha: ca });
    txt(ctx, '① 单向流动', 664, 178, { size: 13.5, weight: 700, color: '#3A4560', alpha: ca });
    txt(ctx, '沿食物链一个方向，不能循环', 664, 202, { size: 11.5, color: '#5C6B60', alpha: ca });
    txt(ctx, '② 逐层递减', 664, 234, { size: 13.5, weight: 700, color: '#3A4560', alpha: ca });
    txt(ctx, '每级呼吸消耗一大半', 664, 258, { size: 11.5, color: '#5C6B60', alpha: ca });
    txt(ctx, '传递效率 10%～20%', 664, 290, { size: 13.5, weight: 700, color: '#C26740', alpha: seg(t, 14, 15) });
    txt(ctx, '生产意义：调整流向，', 664, 330, { size: 11.5, color: '#5C6B60', alpha: seg(t, 16, 17) });
    txt(ctx, '让能量持续高效流向对人最有益处', 664, 352, { size: 11.5, color: '#5C6B60', alpha: seg(t, 16.5, 17.5) });
    txt(ctx, '营养级越多，顶级拿到的越少', 664, 396, { size: 11.5, weight: 600, color: '#8A6FD1', alpha: seg(t, 18.5, 19.5) });

    motto(ctx, '单向流动逐层减，一到两成往下传', '#2E6B4E');
  };

  /* ---------- 生物 5. 免疫 ---------- */
  window.DRAW.immunity = function (ctx, t) {
    bg(ctx, '#FBF1F1', '#F2DFE4');
    head(ctx, '免疫：三道防线层层设卡', '病毒入侵，看看谁在守门');

    /* 病毒 */
    var vx = lerp(80, 500, ease(seg(t, 0.5, 3)));
    var vy = 210;
    circle(ctx, vx, vy, 13, 'rgba(150,110,200,.9)', '#7A5AB0', 2);
    for (var i = 0; i < 6; i++) {
      var ang = i * TAU / 6 + t;
      line(ctx, vx + Math.cos(ang) * 13, vy + Math.sin(ang) * 13,
        vx + Math.cos(ang) * 19, vy + Math.sin(ang) * 19, '#7A5AB0', 2);
    }
    txt(ctx, '病毒', vx, vy + 32, { size: 10.5, weight: 700, color: '#7A5AB0', align: 'center', alpha: seg(t, 1, 1.5) });

    /* 第一道：皮肤 */
    var d1 = seg(t, 3.5, 4.5);
    rr(ctx, 60, 320, 300, 64, 12);
    ctx.fillStyle = 'rgba(232,164,90,' + (0.2 + 0.15 * d1) + ')';
    ctx.fill();
    txt(ctx, '第一道：皮肤、黏膜', 80, 348, { size: 13, weight: 700, color: '#9A6A2E', alpha: d1 });
    txt(ctx, '物理屏障，直接挡住大多数', 80, 370, { size: 11, color: '#8A6A44', alpha: d1 });
    txt(ctx, '挡住 ✓', 320, 348, { size: 12.5, weight: 700, color: '#2F8F6A', alpha: d1 });
    if (d1 > 0 && t < 6.5) {
      txt(ctx, '但总有些病毒钻了进来 →', 80, 302, { size: 11.5, weight: 600, color: '#B0562E', alpha: seg(t, 5, 6) * (1 - seg(t, 6.5, 7.5)) });
    }

    /* 第二道：吞噬细胞 */
    var d2 = seg(t, 7, 8);
    var px = lerp(500, 470, ease(seg(t, 7.5, 9)));
    circle(ctx, px, 210, 30, 'rgba(110,190,150,.75)', '#2F8F6A', 2.5);
    txt(ctx, '吞噬细胞', 470, 258, { size: 10.5, weight: 700, color: '#2E6B4E', align: 'center', alpha: d2 });
    txt(ctx, '第二道：体液杀菌物质＋吞噬细胞（非特异）', 560, 174, { size: 12, weight: 700, color: '#2E6B4E', alpha: d2 });
    txt(ctx, '把漏网之鱼大口吞掉', 560, 198, { size: 11, color: '#4A6B58', alpha: d2 });

    /* 第三道：特异性免疫 */
    var d3 = seg(t, 11, 12);
    rr(ctx, 60, 408, 400, 56, 12);
    ctx.fillStyle = 'rgba(138,111,209,' + (0.14 + 0.08 * d3) + ')';
    ctx.fill();
    txt(ctx, '第三道：特异性免疫（后天，针对特定病原体）', 80, 432, { size: 12.5, weight: 700, color: '#5A4E8A', alpha: d3 });
    txt(ctx, 'B 细胞 → 浆细胞 → 抗体 ｜ T 细胞 → 效应 T → 裂解靶细胞', 80, 452, { size: 11, color: '#6E64A0', alpha: d3 });

    /* 抗体 Y 形抓住病毒 */
    var ab = seg(t, 13, 14);
    if (ab > 0.01) {
      var ay2 = lerp(120, 300, ab);
      ctx.save();
      ctx.globalAlpha = ab;
      line(ctx, 500, ay2 + 26, 500, ay2, '#4A7FE0', 3);
      line(ctx, 500, ay2, 488, ay2 - 14, '#4A7FE0', 3);
      line(ctx, 500, ay2, 512, ay2 - 14, '#4A7FE0', 3);
      ctx.restore();
      txt(ctx, '抗体（Y 形）', 500, ay2 + 44, { size: 10.5, weight: 700, color: '#2E5A9A', align: 'center', alpha: ab });
    }

    /* 记忆细胞 */
    var mc = seg(t, 16, 17);
    if (mc > 0.01) {
      rr(ctx, 620, 408, 288, 56, 12);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(58,108,192,.3)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, '记忆细胞让二次反应更快更强', 644, 430, { size: 12, weight: 700, color: '#3A6CC0', alpha: mc });
      txt(ctx, '—— 这就是疫苗的原理', 644, 452, { size: 11.5, color: '#5C6B7A', alpha: mc });
    }

    motto(ctx, '一皮二吞三特异：B 出抗体，T 杀胞', '#5A4E8A');
  };
})();
