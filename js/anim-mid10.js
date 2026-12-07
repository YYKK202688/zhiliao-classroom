/* 初中物理追加：声现象 / 摩擦力 / 功与功率 / 机械能 / 内能与热机 / 电功率 / 安全用电 / 磁现象 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 1. 声现象：音调、响度、音色 ---------- */
  window.DRAW.soundWave = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E4EFF9');
    txt(ctx, '声音的三个特征：音调、响度、音色', 44, 56, { size: 21, weight: 700, color: '#24476B' });
    txt(ctx, '看波形就懂：频率管高低，振幅管大小，形状管音色', 44, 82, { size: 12.5, color: '#6284A0' });

    function wave(ctx, x, y, w, h, cyc, amp, complex, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (var i = 0; i <= w; i += 2) {
        var ph = (i / w) * cyc * TAU;
        var v = Math.sin(ph);
        if (complex) v = v * 0.72 + Math.sin(ph * 2 + 1.1) * 0.24 + Math.sin(ph * 3) * 0.12;
        var yy = y + h / 2 - v * amp;
        if (i === 0) ctx.moveTo(x + i, yy); else ctx.lineTo(x + i, yy);
      }
      ctx.stroke();
      ctx.restore();
    }

    function axis(ctx, x, y, w, h, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      line(ctx, x, y + h / 2, x + w, y + h / 2, 'rgba(120,150,175,.45)', 1.5);
      rr(ctx, x, y, w, h, 10);
      ctx.strokeStyle = 'rgba(120,150,175,.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    var rows = [
      ['音调', '由频率决定', 150],
      ['响度', '由振幅决定', 280],
      ['音色', '由波形决定', 410]
    ];
    rows.forEach(function (r, ri) {
      var ap = seg(t, 0.6 + ri * 2.4, 1.4 + ri * 2.4);
      if (ap <= 0.01) return;
      txt(ctx, r[0], 56, r[2] + 22, { size: 15, weight: 700, color: '#24506B', alpha: ap });
      txt(ctx, r[1], 56, r[2] + 44, { size: 11, color: '#7C9BB0', alpha: ap });
    });

    /* 音调 */
    var a1 = seg(t, 0.8, 1.8);
    if (a1 > 0.01) {
      axis(ctx, 190, 118, 300, 80, a1);
      axis(ctx, 530, 118, 300, 80, a1);
      wave(ctx, 190, 118, 300, 80, 3, 26, false, '#4A7FE0', a1);
      wave(ctx, 530, 118, 300, 80, 9, 26, false, '#C24A38', a1);
      txt(ctx, '频率低 → 音调低（声音“粗”）', 190, 218, { size: 11.5, color: '#4A7FE0', alpha: seg(t, 1.6, 2.4) });
      txt(ctx, '频率高 → 音调高（声音“细”）', 530, 218, { size: 11.5, color: '#C24A38', alpha: seg(t, 1.8, 2.6) });
    }
    /* 响度 */
    var a2 = seg(t, 3.4, 4.4);
    if (a2 > 0.01) {
      axis(ctx, 190, 248, 300, 80, a2);
      axis(ctx, 530, 248, 300, 80, a2);
      wave(ctx, 190, 248, 300, 80, 5, 12, false, '#3FA37C', a2);
      wave(ctx, 530, 248, 300, 80, 5, 34, false, '#C26740', a2);
      txt(ctx, '振幅小 → 响度小', 190, 348, { size: 11.5, color: '#3FA37C', alpha: seg(t, 4.2, 5) });
      txt(ctx, '振幅大 → 响度大', 530, 348, { size: 11.5, color: '#C26740', alpha: seg(t, 4.4, 5.2) });
    }
    /* 音色 */
    var a3 = seg(t, 6.4, 7.4);
    if (a3 > 0.01) {
      axis(ctx, 190, 378, 300, 80, a3);
      axis(ctx, 530, 378, 300, 80, a3);
      wave(ctx, 190, 378, 300, 80, 4, 24, false, '#8A6FD1', a3);
      wave(ctx, 530, 378, 300, 80, 4, 24, true, '#2F8F7A', a3);
      txt(ctx, '纯音：单一正弦波', 190, 478, { size: 11.5, color: '#8A6FD1', alpha: seg(t, 7.2, 8) });
      txt(ctx, '复杂音：同样高低，听起来不同', 530, 478, { size: 11.5, color: '#2F8F7A', alpha: seg(t, 7.4, 8.2) });
    }

    if (t > 12) {
      card(ctx, 160, 494, 640, 40, 'rgba(255,255,255,.94)');
      txt(ctx, '频率→音调　振幅→响度　波形→音色', 480, 521, {
        size: 13.5, weight: 700, color: '#24476B', align: 'center', alpha: seg(t, 12, 12.8)
      });
    }
  };

  /* ---------- 2. 摩擦力 ---------- */
  window.DRAW.friction = function (ctx, t, p) {
    bg(ctx, '#FFFBF5', '#FBEBD9');
    txt(ctx, '摩擦力：静摩擦会长大，滑动摩擦不变', 44, 56, { size: 20.5, weight: 700, color: '#8A5322' });
    txt(ctx, '拉不动时，摩擦力等于拉力；拉动后，摩擦力反而稳定', 44, 82, { size: 12, color: '#A8895F' });

    var mu = clamp(p.mu == null ? 0.3 : p.mu, 0.1, 0.6);
    var N = clamp(p.w == null ? 20 : p.w, 10, 40);
    var fmax = mu * N;
    var F = clamp(lerp(0, fmax * 1.6, clamp((t - 2) / 12, 0, 1)), 0, fmax * 1.6);
    var moving = F > fmax;
    var fNow = moving ? fmax : F;

    /* 桌面 */
    line(ctx, 70, 372, 560, 372, '#C59A6A', 6);
    ctx.save();
    ctx.fillStyle = 'rgba(220,195,165,.35)';
    ctx.fillRect(70, 372, 490, 34);
    ctx.restore();

    /* 木块 */
    var bx = moving ? lerp(240, 330, clamp((t - 14) / 8, 0, 1)) : 240;
    ctx.save();
    rr(ctx, bx, 314, 96, 58, 8);
    ctx.fillStyle = '#D9A05B';
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,95,45,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '木块', bx + 48, 350, { size: 12, weight: 700, color: '#7A4E1E', align: 'center' });

    /* 拉力 */
    arrow(ctx, bx + 150, 336, bx + 96, 336, '#C24A38', 3.5, 12);
    txt(ctx, 'F ＝ ' + F.toFixed(1) + ' N', bx + 176, 342, { size: 13, weight: 700, color: '#C24A38' });
    /* 摩擦 */
    arrow(ctx, bx - 50, 358, bx, 358, '#2F7B54', 3.5, 12);
    txt(ctx, 'f ＝ ' + fNow.toFixed(1) + ' N', bx - 56, 386, { size: 13, weight: 700, color: '#2F7B54', align: 'right' });
    /* 压力 */
    arrow(ctx, bx + 48, 300, bx + 48, 314, '#3F6EC0', 3, 10);
    txt(ctx, 'N ＝ ' + N + ' N', bx + 60, 296, { size: 12, weight: 700, color: '#3F6EC0' });

    if (moving) {
      txt(ctx, '开始滑动了！', bx + 48, 252, { size: 12, weight: 700, color: '#C24A38', align: 'center', alpha: seg(t, 14, 15) });
    } else if (F > 0.2) {
      txt(ctx, '拉不动：静摩擦跟着变大', bx + 48, 252, { size: 11.5, color: '#B07A22', align: 'center', alpha: seg(t, 3, 4) });
    }

    /* 右侧图：f-F 关系 */
    card(ctx, 600, 116, 320, 250, 'rgba(255,255,255,.95)');
    txt(ctx, '摩擦力随拉力的变化', 624, 146, { size: 12.5, weight: 700, color: '#8A5322' });
    var gx = 636, gy = 336, gw = 250, gh = 150;
    line(ctx, gx, gy, gx + gw, gy, 'rgba(150,120,90,.7)', 2);
    line(ctx, gx, gy, gx, gy - gh, 'rgba(150,120,90,.7)', 2);
    txt(ctx, '拉力 F', gx + gw - 6, gy + 20, { size: 10.5, color: '#A8895F', align: 'right' });
    txt(ctx, 'f', gx - 10, gy - gh + 6, { size: 11, color: '#A8895F', align: 'right' });

    var fmaxPx = gy - (fmax / (fmax * 1.6)) * gh;
    var kx = gx + (fmax / (fmax * 1.6)) * gw;
    line(ctx, gx, gy, kx, fmaxPx, 'rgba(194,74,56,.85)', 2.5);
    line(ctx, kx, fmaxPx, gx + gw, fmaxPx, 'rgba(47,123,84,.85)', 2.5);
    var dotA = clamp(F / (fmax * 1.6), 0, 1);
    var dxp = gx + dotA * gw;
    var dyp = dotA < fmax / (fmax * 1.6)
      ? gy - (dotA * (fmax * 1.6) / (fmax * 1.6)) * gh
      : fmaxPx;
    circle(ctx, dxp, dyp, 6, '#FFFDF8', '#C26740', 3);
    txt(ctx, '最大静摩擦 ' + fmax.toFixed(1) + ' N', kx + 6, fmaxPx - 12, { size: 10.5, color: '#B0562E' });

    /* 增大/减小摩擦 */
    if (t > 18) {
      var ap = seg(t, 18, 19);
      card(ctx, 600, 390, 320, 116, 'rgba(255,255,255,.95)');
      txt(ctx, '增大摩擦：加大压力、加粗糙', 624, 420, { size: 12, weight: 700, color: '#B0562E', alpha: ap });
      txt(ctx, '减小摩擦：加润滑油、变滚动', 624, 448, { size: 12, weight: 700, color: '#2F7B54', alpha: ap });
      txt(ctx, '口诀：f ＝ μN（滑动时）', 624, 480, { size: 12, color: '#8A5322', alpha: ap });
    }
  };

  /* ---------- 3. 功与功率 ---------- */
  window.DRAW.workPower = function (ctx, t, p) {
    bg(ctx, '#F9FCFF', '#E5F0FB');
    txt(ctx, '功：力乘距离；功率：做功快慢', 44, 56, { size: 21, weight: 700, color: '#24476B' });
    txt(ctx, '同样的功，用时越短，功率越大', 44, 82, { size: 12.5, color: '#6284A0' });

    /* 起重机吊箱 */
    var lift = ease(seg(t, 2, 11));
    var boxY = lerp(340, 170, lift);
    line(ctx, 150, 120, 450, 120, '#8FA6B8', 5);
    line(ctx, 300, 120, 300, boxY, 'rgba(110,130,150,.9)', 3);
    ctx.save();
    rr(ctx, 250, boxY, 100, 66, 8);
    ctx.fillStyle = '#D9A05B';
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,95,45,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'G', 300, boxY + 40, { size: 12, weight: 700, color: '#7A4E1E', align: 'center' });
    arrow(ctx, 372, boxY + 20, 372, boxY - 46, '#C24A38', 3, 11);
    txt(ctx, 'F', 384, boxY + 6, { size: 13, weight: 700, color: '#C24A38' });

    /* 高度标尺 */
    line(ctx, 130, 120, 130, 420, 'rgba(150,180,200,.6)', 1.5, [5, 6]);
    line(ctx, 130, 410, 150, 410, 'rgba(150,180,200,.6)', 1.5);
    txt(ctx, 'h', 116, 272, { size: 12, weight: 700, color: '#6284A0', align: 'right' });

    var s = 12, F = 50;
    var Wk = F * s * lift;
    var ap1 = seg(t, 3, 4);
    if (ap1 > 0.01) {
      card(ctx, 470, 130, 440, 190, 'rgba(255,255,255,.95)');
      txt(ctx, '功 W ＝ F × s', 496, 168, { size: 16, weight: 700, color: '#24476B', alpha: ap1 });
      txt(ctx, 'F ＝ 50 N，s ＝ 12 m', 496, 200, { size: 13, color: '#6284A0', alpha: ap1 });
      txt(ctx, 'W ＝ 50 × 12 ＝ 600 J', 496, 240, { size: 18, weight: 700, color: '#2F7B54', alpha: seg(t, 6, 7) });
      txt(ctx, '已做功：' + Math.round(Wk) + ' J', 496, 286, { size: 13, weight: 700, color: '#C26740', alpha: seg(t, 4, 5) });
      txt(ctx, '单位：焦耳（J）', 496, 310, { size: 11, color: '#7C9BB0', alpha: ap1 });
    }

    /* 功率对比 */
    if (t > 13) {
      var ap2 = seg(t, 13, 14);
      txt(ctx, '同样的 600 J，谁更快？', 480, 356, { size: 14, weight: 700, color: '#24476B', align: 'center', alpha: ap2 });

      var a1 = seg(t, 14.2, 15), a2 = seg(t, 16.6, 17.4);
      if (a1 > 0.01) {
        rr(ctx, 110, 374, 340, 70, 12);
        ctx.fillStyle = 'rgba(232,115,74,.12)';
        ctx.fill();
        txt(ctx, '甲：用时 20 s', 132, 404, { size: 13, weight: 700, color: '#B0562E', alpha: a1 });
        txt(ctx, 'P ＝ 600 ÷ 20 ＝ 30 W', 132, 432, { size: 14, weight: 700, color: '#C24A38', alpha: a1 });
      }
      if (a2 > 0.01) {
        rr(ctx, 510, 374, 340, 70, 12);
        ctx.fillStyle = 'rgba(74,127,224,.12)';
        ctx.fill();
        txt(ctx, '乙：用时 10 s', 532, 404, { size: 13, weight: 700, color: '#3F6EC0', alpha: a2 });
        txt(ctx, 'P ＝ 600 ÷ 10 ＝ 60 W', 532, 432, { size: 14, weight: 700, color: '#3F6EC0', alpha: a2 });
      }
      txt(ctx, '用时短的乙，功率大', 480, 476, { size: 12.5, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 18.6, 19.4) });
    }

    if (t > 21) {
      txt(ctx, 'W ＝ Fs　　P ＝ W/t ＝ Fv', 480, 516, { size: 13, weight: 700, color: '#24476B', align: 'center', alpha: seg(t, 21, 22) });
    }
  };

  /* ---------- 4. 机械能 ---------- */
  window.DRAW.mechEnergy = function (ctx, t, p) {
    bg(ctx, '#FBFAFF', '#E9E6F8');
    txt(ctx, '动能和势能，可以互相转化', 44, 56, { size: 21, weight: 700, color: '#4B3A80' });
    txt(ctx, '忽略摩擦时，动能＋势能的总和不变', 44, 82, { size: 12.5, color: '#8478A8' });

    /* 轨道 */
    function trackY(x) {
      var u = (x - 300) / 380;
      return 190 + u * u * 230;
    }
    ctx.save();
    ctx.strokeStyle = 'rgba(120,110,170,.85)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (var x = 120; x <= 700; x += 4) {
      var yy = trackY(x);
      if (x === 120) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    ctx.restore();

    var prog = clamp((t - 2) / 13, 0, 1);
    var bx = lerp(300, 690, prog);
    var by = trackY(bx);

    /* 小球 */
    ctx.save();
    ctx.shadowColor = 'rgba(120,90,180,.35)';
    ctx.shadowBlur = 14;
    circle(ctx, bx, by - 16, 16, '#8A6FD1');
    ctx.restore();
    circle(ctx, bx - 5, by - 22, 5, 'rgba(255,255,255,.6)');

    /* 高度标记 */
    var total = 230;
    var hRel = clamp((420 - by) / total, 0, 1);

    /* 能量柱 */
    var pe = hRel, ke = 1 - hRel;
    var barX = 790, barY = 400, barH = 190;

    txt(ctx, '势能', barX + 28, barY - barH - 12, { size: 12, weight: 700, color: '#3F6EC0', align: 'center' });
    txt(ctx, '动能', barX + 94, barY - barH - 12, { size: 12, weight: 700, color: '#C26740', align: 'center' });

    rr(ctx, barX, barY - barH, 56, barH, 8);
    ctx.fillStyle = 'rgba(120,140,180,.12)';
    ctx.fill();
    rr(ctx, barX + 66, barY - barH, 56, barH, 8);
    ctx.fill();

    var peH = barH * pe, keH = barH * ke;
    rr(ctx, barX, barY - peH, 56, peH, 8);
    ctx.fillStyle = 'rgba(74,127,224,.85)';
    ctx.fill();
    rr(ctx, barX + 66, barY - keH, 56, keH, 8);
    ctx.fillStyle = 'rgba(232,115,74,.85)';
    ctx.fill();

    txt(ctx, Math.round(pe * 100) + '%', barX + 28, barY + 20, { size: 11.5, weight: 700, color: '#3F6EC0', align: 'center' });
    txt(ctx, Math.round(ke * 100) + '%', barX + 94, barY + 20, { size: 11.5, weight: 700, color: '#C26740', align: 'center' });

    /* 文字说明 */
    var ap1 = seg(t, 2.4, 3.4) * (1 - seg(t, 8, 9));
    if (ap1 > 0.01) {
      txt(ctx, '在最高点：速度最小、高度最大', 150, 300, { size: 12.5, weight: 700, color: '#3F6EC0', alpha: ap1 });
      txt(ctx, '→ 势能最大，动能最小', 150, 324, { size: 12, color: '#6A6198', alpha: ap1 });
    }
    var ap2 = seg(t, 9.5, 10.5);
    if (ap2 > 0.01) {
      txt(ctx, '越往下：高度减少、速度变快', 420, 470, { size: 12.5, weight: 700, color: '#C26740', alpha: ap2 });
      txt(ctx, '→ 势能转化为动能', 420, 494, { size: 12, color: '#6A6198', alpha: ap2 });
    }
    var ap3 = seg(t, 15.6, 16.6);
    if (ap3 > 0.01) {
      card(ctx, 470, 130, 260, 90, 'rgba(255,255,255,.95)');
      txt(ctx, '机械能守恒', 492, 162, { size: 13.5, weight: 700, color: '#4B3A80', alpha: ap3 });
      txt(ctx, 'E ＝ Ek ＋ Ep ＝ 常数', 492, 192, { size: 12.5, color: '#6A6198', alpha: ap3 });
      txt(ctx, '（不计摩擦和空气阻力）', 492, 212, { size: 10.5, color: '#9A8FB8', alpha: ap3 });
    }
    if (t > 19) {
      txt(ctx, '生活中：过山车、滚摆、荡秋千都是这样', 480, 526, { size: 12, weight: 700, color: '#4B3A80', align: 'center', alpha: seg(t, 19, 20) });
    }
  };

  /* ---------- 5. 内能与热机（四冲程） ---------- */
  window.DRAW.heatEngine = function (ctx, t, p) {
    bg(ctx, '#FFF9F6', '#F8E8E1');
    txt(ctx, '内燃机四冲程：吸气、压缩、做功、排气', 44, 56, { size: 21, weight: 700, color: '#7A3A2A' });
    txt(ctx, '只有“做功”冲程对外输出能量', 44, 82, { size: 12.5, color: '#A08070' });

    var stroke = Math.floor(clamp((t - 1) / 5.6, 0, 3.99));
    var sub = clamp(((t - 1) / 5.6) - stroke, 0, 1);
    var names = ['吸气冲程', '压缩冲程', '做功冲程', '排气冲程'];

    var cx = 320, cw = 190, top = 150;
    var pistonY;
    if (stroke === 0) pistonY = lerp(top + 26, 372, sub);
    else if (stroke === 1) pistonY = lerp(372, top + 26, sub);
    else if (stroke === 2) pistonY = lerp(top + 26, 372, sub);
    else pistonY = lerp(372, top + 26, sub);

    /* 气缸 */
    ctx.save();
    ctx.strokeStyle = '#8A6A58';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, top);
    ctx.lineTo(cx, 420);
    ctx.moveTo(cx + cw, top);
    ctx.lineTo(cx + cw, 420);
    ctx.stroke();
    ctx.restore();

    /* 阀门 */
    function valve(ctx, x, open, label) {
      ctx.save();
      ctx.translate(x, top);
      ctx.fillStyle = open ? '#3FA37C' : '#B0A096';
      ctx.fillRect(-17, -14, 34, 7);
      ctx.fillRect(-3, -8, 6, 10);
      ctx.restore();
      txt(ctx, label, x, top - 22, { size: 11, weight: 700, color: open ? '#2F7B54' : '#9A8A7A', align: 'center' });
    }
    valve(ctx, cx + 46, stroke === 0, '进气门');
    valve(ctx, cx + cw - 46, stroke === 3, '排气门');

    /* 缸内气体 */
    var gasTop = top + 8, gasBot = pistonY - 4;
    if (gasBot > gasTop) {
      ctx.save();
      if (stroke === 2 && sub > 0.12 && sub < 0.42) {
        ctx.fillStyle = 'rgba(255,160,60,' + (0.75 - sub) + ')';
      } else if (stroke === 3) {
        ctx.fillStyle = 'rgba(150,150,160,.3)';
      } else {
        ctx.fillStyle = 'rgba(140,180,210,.32)';
      }
      ctx.fillRect(cx + 4, gasTop, cw - 8, gasBot - gasTop);
      ctx.restore();
    }

    /* 活塞 */
    ctx.save();
    rr(ctx, cx + 4, pistonY - 4, cw - 8, 18, 4);
    ctx.fillStyle = '#9AA5AE';
    ctx.fill();
    ctx.strokeStyle = '#6F7B85';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    /* 连杆与曲轴 */
    var crankY = 476, crankR = 40;
    var ang = stroke * Math.PI / 2 + sub * Math.PI / 2;
    var pinX = cx + cw / 2 + Math.cos(ang - Math.PI / 2) * crankR * 0.9;
    var pinY = crankY + Math.sin(ang - Math.PI / 2) * crankR * 0.9;
    line(ctx, cx + cw / 2, pistonY + 14, pinX, pinY, '#8A939B', 5);
    circle(ctx, cx + cw / 2, crankY, crankR, 'rgba(180,170,160,.18)', '#B0A096', 2);
    circle(ctx, pinX, pinY, 7, '#8A939B');

    /* 火花塞 */
    if (stroke === 2 && sub > 0.1 && sub < 0.45) {
      var sa = 1 - Math.abs(sub - 0.25) / 0.2;
      ctx.save();
      ctx.globalAlpha = clamp(sa, 0, 1);
      ctx.strokeStyle = '#F0A030';
      ctx.lineWidth = 2.5;
      for (var k = 0; k < 7; k++) {
        var aa = (k / 7) * TAU;
        line(ctx, cx + cw / 2, gasTop + 10, cx + cw / 2 + Math.cos(aa) * 20, gasTop + 10 + Math.sin(aa) * 20, '#F0A030', 2.5);
      }
      circle(ctx, cx + cw / 2, gasTop + 10, 9, 'rgba(255,210,120,.95)');
      ctx.restore();
    }
    txt(ctx, '火花塞', cx + cw / 2, top - 22, { size: 11, color: '#B07A22', align: 'center' });

    /* 右侧说明 */
    var x0 = 580;
    card(ctx, x0, 140, 340, 300, 'rgba(255,255,255,.95)');
    txt(ctx, names[stroke], x0 + 24, 178, { size: 17, weight: 700, color: '#7A3A2A' });
    var desc = [
      ['吸气：进气门开，活塞下行', '吸入空气和汽油的混合气'],
      ['压缩：两门都关，活塞上行', '气体被压缩，内能增大、温度升高'],
      ['做功：火花塞点火，活塞下行', '燃气膨胀推动活塞——唯一对外做功'],
      ['排气：排气门开，活塞上行', '把废气排出气缸']
    ][stroke];
    txt(ctx, desc[0], x0 + 24, 212, { size: 12.5, weight: 600, color: '#8A5A48' });
    txt(ctx, desc[1], x0 + 24, 240, { size: 12, color: '#A08070' });

    for (var i = 0; i < 4; i++) {
      var yy = 280 + i * 34;
      var on = i === stroke;
      rr(ctx, x0 + 24, yy - 18, 288, 28, 8);
      ctx.fillStyle = on ? 'rgba(232,115,74,.16)' : 'rgba(240,235,230,.7)';
      ctx.fill();
      txt(ctx, (i + 1) + '. ' + names[i], x0 + 40, yy + 2, {
        size: 12, weight: on ? 700 : 400, color: on ? '#B0562E' : '#9A8A7A'
      });
    }

    if (t > 23.4) {
      txt(ctx, '能量转化：化学能 → 内能 → 机械能', 480, 528, {
        size: 13, weight: 700, color: '#7A3A2A', align: 'center', alpha: seg(t, 23.4, 24.2)
      });
    }
  };

  /* ---------- 6. 电功率 ---------- */
  window.DRAW.elecPower = function (ctx, t, p) {
    bg(ctx, '#FBFCFF', '#E6ECFA');
    txt(ctx, '电功率 P ＝ UI：电压电流一起决定亮度', 44, 56, { size: 20.5, weight: 700, color: '#243B6B' });
    txt(ctx, '同样亮度下，功率越大越费电', 44, 82, { size: 12.5, color: '#6C80A8' });

    var U = clamp(p.U == null ? 6 : p.U, 1, 12);
    var R = clamp(p.R == null ? 6 : p.R, 2, 12);
    var I = U / R;
    var P = U * I;
    var bright = clamp(P / 24, 0.05, 1);

    /* 电路 */
    var x = 120, y = 170, w = 380, h = 220;
    line(ctx, x, y, x + w, y, '#8A93A8', 3);
    line(ctx, x + w, y, x + w, y + h, '#8A93A8', 3);
    line(ctx, x, y + h, x + w, y + h, '#8A93A8', 3);
    line(ctx, x, y, x, y + h, '#8A93A8', 3);

    /* 电源 */
    line(ctx, x, y + 78, x, y + 142, '#FFFFFF', 6);
    line(ctx, x - 14, y + 96, x + 14, y + 96, '#4A5468', 4);
    line(ctx, x - 8, y + 118, x + 8, y + 118, '#4A5468', 3);
    txt(ctx, 'U = ' + U + ' V', x - 26, y + 112, { size: 12, weight: 700, color: '#4A5468', align: 'right' });

    /* 电流表 */
    circle(ctx, x + 90, y, 20, '#FFFFFF', '#8A93A8', 2);
    txt(ctx, 'A', x + 90, y + 5, { size: 13, weight: 700, color: '#4A5468', align: 'center' });
    txt(ctx, I.toFixed(2) + ' A', x + 90, y - 28, { size: 11.5, weight: 700, color: '#3F6EC0', align: 'center' });

    /* 灯泡 */
    var lx = x + w, ly = y + 100;
    ctx.save();
    ctx.shadowColor = 'rgba(255,200,90,' + (0.85 * bright) + ')';
    ctx.shadowBlur = 40 * bright;
    circle(ctx, lx, ly, 30, 'rgba(255,220,140,' + (0.25 + 0.6 * bright) + ')', 'rgba(190,150,70,.8)', 2.5);
    ctx.restore();
    txt(ctx, 'L', lx, ly + 6, { size: 14, weight: 700, color: '#8A6420', align: 'center' });

    /* 电压表：并接在灯泡两端 */
    var vt = ly - 46, vb = ly + 46, vxp = lx - 64;
    line(ctx, lx, vt, vxp, vt, '#8FA0B8', 2);
    line(ctx, vxp, vt, vxp, ly - 18, '#8FA0B8', 2);
    line(ctx, vxp, ly + 18, vxp, vb, '#8FA0B8', 2);
    line(ctx, vxp, vb, lx, vb, '#8FA0B8', 2);
    circle(ctx, vxp, ly, 18, '#FFFFFF', '#8FA0B8', 2);
    txt(ctx, 'V', vxp, ly + 5, { size: 12, weight: 700, color: '#4A5468', align: 'center' });
    txt(ctx, U + ' V', vxp, ly - 26, { size: 11, weight: 700, color: '#3F6EC0', align: 'center' });

    /* 滑块 */
    function slider(ctx, sx, sy, sw, val, min, max, label, unit, color) {
      txt(ctx, label, sx, sy - 16, { size: 11.5, color: '#6C80A8' });
      line(ctx, sx, sy, sx + sw, sy, 'rgba(140,155,180,.55)', 6);
      var t2 = (val - min) / (max - min);
      line(ctx, sx, sy, sx + sw * t2, sy, color, 6);
      circle(ctx, sx + sw * t2, sy, 10, '#FFFFFF', color, 3);
      txt(ctx, val + unit, sx + sw + 14, sy + 5, { size: 12, weight: 700, color: color });
    }
    slider(ctx, 620, 200, 200, U, 1, 12, '电压 U（可拖）', ' V', '#C24A38');
    slider(ctx, 620, 268, 200, R, 2, 12, '电阻 R（可拖）', ' Ω', '#3F6EC0');

    /* 数据 */
    card(ctx, 600, 300, 320, 156, 'rgba(255,255,255,.95)');
    txt(ctx, 'I ＝ U/R ＝ ' + I.toFixed(2) + ' A', 624, 332, { size: 14, weight: 700, color: '#3F6EC0' });
    txt(ctx, 'P ＝ UI ＝ ' + U + '×' + I.toFixed(2) + ' ＝ ' + P.toFixed(1) + ' W', 624, 364, { size: 15, weight: 700, color: '#C24A38' });
    txt(ctx, 'W ＝ Pt：1 度电 ＝ 1 kW·h ＝ 3.6×10⁶ J', 624, 396, { size: 11.5, color: '#6C80A8' });
    var deg = seg(t, 4, 20);
    txt(ctx, '灯泡亮度随功率变化', 624, 428, { size: 11.5, color: '#9AA8C0' });
    rr(ctx, 624, 436, 264, 8, 4);
    ctx.fillStyle = 'rgba(140,155,180,.25)';
    ctx.fill();
    rr(ctx, 624, 436, 264 * bright, 8, 4);
    ctx.fillStyle = 'rgba(232,150,60,.85)';
    ctx.fill();

    if (t > 21) {
      txt(ctx, '口诀：P＝UI，I＝U/R，功率大的更耗电', 480, 528, {
        size: 12.5, weight: 700, color: '#243B6B', align: 'center', alpha: seg(t, 21, 22)
      });
    }
  };

  /* ---------- 7. 安全用电 ---------- */
  window.DRAW.safetyElec = function (ctx, t, p) {
    bg(ctx, '#FFFCF6', '#FBEFE0');
    txt(ctx, '家庭电路：火线、零线、地线各有分工', 44, 56, { size: 21, weight: 700, color: '#7A4A1E' });
    txt(ctx, '触电是电流通过人体；金属外壳必须接地', 44, 82, { size: 12.5, color: '#A8895F' });

    /* 三根线 */
    var xs = 300, xe = 860;
    line(ctx, xs, 140, xe, 140, '#D1443A', 4);
    txt(ctx, '火线 L（220 V）', xs + 70, 128, { size: 11.5, weight: 700, color: '#C03A2E' });
    line(ctx, xs, 190, xe, 190, '#3F6EC0', 4);
    txt(ctx, '零线 N（0 V）', xs + 70, 212, { size: 11.5, weight: 700, color: '#3F6EC0' });
    line(ctx, xs, 238, xe, 238, '#C9A227', 4, [10, 6]);
    txt(ctx, '地线 E（接地）', xs + 70, 260, { size: 11.5, weight: 700, color: '#A8871E' });

    /* 用电器 + 开关 + 保险 */
    var ax = 560;
    line(ctx, ax, 140, ax, 168, '#D1443A', 3);
    /* 开关 */
    var openA = seg(t, 6, 7) * (1 - seg(t, 14, 15));
    line(ctx, ax - 18, 168, ax + 18, 168, '#4A5468', 3);
    var swAng = lerp(0.0, -0.7, openA);
    line(ctx, ax - 14, 168, ax - 14 + 30 * Math.cos(swAng), 168 - 30 * Math.sin(swAng), '#4A5468', 3.5);
    circle(ctx, ax - 14, 168, 4, '#4A5468');
    circle(ctx, ax + 16, 168, 4, '#4A5468');

    /* 用电器（金属外壳） */
    rr(ctx, ax - 46, 300, 92, 74, 10);
    ctx.fillStyle = 'rgba(180,190,205,.55)';
    ctx.fill();
    ctx.strokeStyle = '#7A8798';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    txt(ctx, '金属外壳', ax, 344, { size: 11.5, weight: 700, color: '#5A6678', align: 'center' });
    line(ctx, ax, 190, ax, 300, '#3F6EC0', 3);

    /* 接地 */
    var grounded = seg(t, 9, 10.5);
    if (grounded > 0.01) {
      line(ctx, ax + 46, 336, ax + 120, 336, '#C9A227', 3);
      line(ctx, ax + 120, 336, ax + 120, 300, '#C9A227', 3);
      line(ctx, ax + 120, 300, ax + 120, 238, '#C9A227', 3);
      txt(ctx, '外壳接地', ax + 128, 340, { size: 11, weight: 700, color: '#A8871E', alpha: grounded });
    }

    /* 人触电 */
    var personA = seg(t, 15, 16);
    if (personA > 0.01) {
      var px = 214;
      ctx.save();
      ctx.globalAlpha = personA;
      /* 地面 */
      line(ctx, 130, 408, 296, 408, 'rgba(180,154,120,.9)', 3);
      /* 身体与四肢 */
      circle(ctx, px, 292, 15, '#F2C48D');
      line(ctx, px, 307, px, 352, '#4A5468', 5);
      line(ctx, px, 352, px - 16, 400, '#4A5468', 5);
      line(ctx, px, 352, px + 16, 400, '#4A5468', 5);
      /* 举起的手臂，手碰在火线上 */
      line(ctx, px, 316, 296, 142, '#4A5468', 5);
      circle(ctx, 296, 141, 6, '#F2C48D');
      ctx.restore();
      txt(ctx, '手碰火线', 232, 126, { size: 11.5, weight: 700, color: '#C03A2E', alpha: personA });

      var shockA = seg(t, 17, 18);
      if (shockA > 0.01) {
        /* 电流路径：手 → 身体 → 脚 → 大地 */
        line(ctx, 296, 145, px, 316, 'rgba(240,90,60,.8)', 3.5, [7, 6]);
        line(ctx, px, 316, px, 352, 'rgba(240,90,60,.8)', 3.5, [7, 6]);
        line(ctx, px, 352, px - 16, 400, 'rgba(240,90,60,.8)', 3.5, [7, 6]);
        line(ctx, px - 16, 400, px - 16, 408, 'rgba(240,90,60,.8)', 3.5, [7, 6]);
        txt(ctx, '电流通过人体 → 触电！', px + 20, 438, { size: 12.5, weight: 700, color: '#C03A2E', align: 'center', alpha: shockA });
        txt(ctx, '大地', 140, 428, { size: 10.5, color: '#8A7A60', alpha: shockA });
      }
    }

    /* 漏电保护器 */
    if (t > 19.5) {
      var ap = seg(t, 19.5, 20.5);
      card(ctx, 600, 380, 320, 120, 'rgba(255,255,255,.95)');
      txt(ctx, '漏电保护器', 624, 410, { size: 13, weight: 700, color: '#7A4A1E', alpha: ap });
      txt(ctx, '火线、零线电流不等 → 0.1 s 内断电', 624, 436, { size: 11, color: '#A8895F', alpha: ap });
      txt(ctx, '口诀：不靠近高压，不用湿手碰开关', 624, 464, { size: 11, color: '#C03A2E', alpha: ap });
    }
    if (t > 22.5) {
      txt(ctx, '三孔插座：左零右火上接地', 480, 528, { size: 12.5, weight: 700, color: '#7A4A1E', align: 'center', alpha: seg(t, 22.5, 23.5) });
    }
  };

  /* ---------- 8. 磁现象 ---------- */
  window.DRAW.magnetism = function (ctx, t, p) {
    bg(ctx, '#F8FAFF', '#E4E9F7');
    txt(ctx, '磁场看不见，用磁感线画出来', 44, 56, { size: 21, weight: 700, color: '#2A3A66' });
    txt(ctx, '通电螺线管：右手握线圈，四指顺电流，拇指指 N 极', 44, 82, { size: 12.5, color: '#6A7BA0' });

    /* 磁感线（先画，磁铁覆盖内部，只剩外侧回路） */
    var mx = 110, my = 220, mw = 240, mh = 60;
    var mcx = mx + mw / 2, mcy = my + mh / 2;
    var lc = seg(t, 1, 4);
    if (lc > 0.01) {
      ctx.save();
      ctx.globalAlpha = lc;
      ctx.strokeStyle = 'rgba(120,140,190,.7)';
      ctx.lineWidth = 2;
      for (var k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.ellipse(mcx, mcy, 148 + k * 46, 72 + k * 38, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* 条形磁铁 */
    ctx.save();
    rr(ctx, mx, my, mw / 2, mh, 6);
    ctx.fillStyle = '#D1443A';
    ctx.fill();
    rr(ctx, mx + mw / 2, my, mw / 2, mh, 6);
    ctx.fillStyle = '#3F6EC0';
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,80,90,.4)';
    ctx.lineWidth = 2;
    rr(ctx, mx, my, mw, mh, 6);
    ctx.stroke();
    ctx.restore();
    txt(ctx, 'N', mx + 60, my + 38, { size: 18, weight: 700, color: '#FFFFFF', align: 'center' });
    txt(ctx, 'S', mx + 180, my + 38, { size: 18, weight: 700, color: '#FFFFFF', align: 'center' });

    /* 磁感线方向：外部 N → S */
    if (lc > 0.01) {
      ctx.save();
      ctx.globalAlpha = lc;
      arrow(ctx, mcx - 30, mcy - 72, mcx + 34, mcy - 74, 'rgba(120,140,190,.95)', 2, 9);
      arrow(ctx, mcx - 30, mcy + 72, mcx + 34, mcy + 74, 'rgba(120,140,190,.95)', 2, 9);
      ctx.restore();
      txt(ctx, '磁感线：外部从 N 到 S', 418, 306, { size: 11, color: '#6A7BA0', align: 'center', alpha: seg(t, 3.4, 4.4) });
    }

    /* 通电螺线管 */
    var sx = 560, sy = 200, sw = 300, sh = 90;
    var turns = 7;
    ctx.save();
    ctx.strokeStyle = '#C9932A';
    ctx.lineWidth = 5;
    for (var i = 0; i < turns; i++) {
      var tx0 = sx + 20 + i * 40;
      ctx.beginPath();
      ctx.ellipse(tx0, sy + sh / 2, 12, sh / 2, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();

    /* 电流方向 */
    var flowA = seg(t, 4.4, 5.6);
    if (flowA > 0.01) {
      var fa = (t * 1.2) % 1;
      for (var j = 0; j <= 10; j++) {
        var u = (j / 10 + fa) % 1;
        var px = sx + 20 + u * 280;
        var py = sy + sh / 2 - 30;
        circle(ctx, px, py, 3.5, 'rgba(220,60,50,' + (0.85 * flowA) + ')');
      }
      txt(ctx, '电流 I', sx + 150, sy - 20, { size: 11.5, weight: 700, color: '#C03A2E', align: 'center', alpha: flowA });
    }

    /* 极性 */
    var poleA = seg(t, 7, 8);
    if (poleA > 0.01) {
      txt(ctx, 'N', sx + 6, sy + sh / 2 + 8, { size: 20, weight: 700, color: '#D1443A', align: 'right', alpha: poleA });
      txt(ctx, 'S', sx + sw + 4, sy + sh / 2 + 8, { size: 20, weight: 700, color: '#3F6EC0', alpha: poleA });
      txt(ctx, '右手定则', sx + 150, sy + sh + 34, { size: 11.5, weight: 700, color: '#2A3A66', align: 'center', alpha: poleA });
    }

    /* 吸引铁钉 */
    var pinsA = seg(t, 11, 12);
    if (pinsA > 0.01) {
      for (var q = 0; q < 5; q++) {
        var pinx = sx + sw + 14 + q * 6;
        var piny = sy + sh / 2 - 20 + q * 10;
        line(ctx, sx + sw + 6, sy + sh / 2, pinx + 16, piny, 'rgba(120,130,150,' + (0.9 * pinsA) + ')', 3);
      }
      txt(ctx, '能吸铁钉', sx + sw + 30, sy + sh + 34, { size: 11.5, color: '#6A7BA0', alpha: pinsA });
    }

    if (t > 15) {
      card(ctx, 100, 330, 760, 96, 'rgba(255,255,255,.95)');
      txt(ctx, '磁极间：同名相斥，异名相吸；磁体两端磁性最强', 132, 366, { size: 13, weight: 700, color: '#2A3A66', alpha: seg(t, 15, 16) });
      txt(ctx, '电磁铁：通电有磁性、断电无磁性，电流越大磁性越强', 132, 398, { size: 13, weight: 700, color: '#2F7B54', alpha: seg(t, 17, 18) });
    }
    if (t > 20.5) {
      txt(ctx, '应用：电动机、电磁起重机、扬声器、磁悬浮', 480, 470, {
        size: 12, color: '#6A7BA0', align: 'center', alpha: seg(t, 20.5, 21.5)
      });
    }
  };

})();