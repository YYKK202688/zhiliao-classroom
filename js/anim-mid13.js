/* 初中生物：呼吸系统 / 血液循环 / 神经系统 / 遗传初步
   初中语文：记叙文六要素 / 说明方法 / 病句修改 / 古诗默写 / 名著阅读 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub) {
    txt(ctx, title, 44, 60, { size: 22, weight: 700, color: '#2D4A42' });
    txt(ctx, sub, 44, 86, { size: 13, color: '#7E9A92' });
  }

  /* ---------- 1. 呼吸系统 ---------- */
  window.DRAW.respSystem = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F6FCF9', '#E4F3EC');
    head(ctx, '呼吸系统：肺与肺泡里的气体交换', '吸气时膈肌收缩下降，胸腔变大');

    var d = clamp(p.lift == null ? 0 : Number(p.lift), 0, 1);   /* 0 呼气 1 吸气 */
    var cx = 230, cy = 268;

    /* 胸廓 */
    ctx.save();
    ctx.strokeStyle = '#B9CFC6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 130, cy - 96);
    ctx.quadraticCurveTo(cx, cy - 126, cx + 130, cy - 96);
    ctx.lineTo(cx + 122, cy + 62);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 130, cy - 96);
    ctx.lineTo(cx - 122, cy + 62);
    ctx.stroke();
    ctx.restore();

    /* 两肺 */
    [-1, 1].forEach(function (sd) {
      ctx.save();
      ctx.translate(cx + sd * 62, cy - 6);
      ctx.beginPath();
      ctx.moveTo(0, -84);
      ctx.bezierCurveTo(sd * 74, -76, sd * 82, 46, sd * 6, 62);
      ctx.bezierCurveTo(-sd * 30, 50, -sd * 18, -60, 0, -84);
      ctx.fillStyle = 'rgba(233,138,158,.42)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(190,96,120,.75)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });
    /* 气管 */
    line(ctx, cx, cy - 150, cx, cy - 74, '#9EB6AD', 9);
    line(ctx, cx, cy - 150, cx, cy - 74, 'rgba(255,255,255,.55)', 3.5);
    txt(ctx, '气管', cx + 16, cy - 140, { size: 11.5, color: '#6E8A82' });

    /* 膈肌 */
    var dy = cy + 62 + d * 34;
    ctx.save();
    ctx.strokeStyle = d > 0.5 ? '#2F8F7A' : '#B0A87C';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 124, dy);
    ctx.quadraticCurveTo(cx, dy + (d > 0.5 ? -26 : 26) * (1 - Math.abs(d - 0.5) * 2) - (d > 0.5 ? 18 : -18), cx + 124, dy);
    ctx.stroke();
    ctx.restore();
    txt(ctx, '膈肌', cx + 130, dy + 6, { size: 11.5, weight: 700, color: d > 0.5 ? '#2F8F7A' : '#8A8260' });

    /* 状态 */
    txt(ctx, d > 0.5 ? '吸气' : '呼气', 60, 126, {
      size: 17, weight: 700, color: d > 0.5 ? '#2F8F7A' : '#8A8260'
    });
    txt(ctx, d > 0.5 ? '膈肌收缩 ↓ 胸腔变大' : '膈肌舒张 ↑ 胸腔变小',
      60, 146, { size: 10.5, color: '#6E8A82' });
    txt(ctx, d > 0.5 ? '气压变小 → 空气进入' : '气压变大 → 气体排出',
      60, 163, { size: 10.5, color: '#6E8A82' });

    /* 右侧：肺泡气体交换 */
    var ax = 660, ay = 196;
    txt(ctx, '肺泡与血液的气体交换', 500, 132, { size: 13.5, weight: 700, color: '#2D4A42' });

    var blooms = seg(t, 2, 3.4);
    ctx.save();
    ctx.globalAlpha = blooms;
    circle(ctx, ax, ay, 60, 'rgba(233,138,158,.3)', 'rgba(190,96,120,.8)', 2.4);
    for (var i = 0; i < 7; i++) {
      var ang = -Math.PI / 2 + i * TAU / 7;
      circle(ctx, ax + Math.cos(ang) * 66, ay + Math.sin(ang) * 66, 15,
        'rgba(233,138,158,.25)', 'rgba(190,96,120,.55)', 1.6);
    }
    txt(ctx, '肺泡', ax, ay + 5, { size: 12, weight: 700, color: '#A04B69', align: 'center' });
    ctx.restore();

    /* 毛细血管 */
    var capA = seg(t, 4, 5.4);
    if (capA > 0.01) {
      ctx.save();
      ctx.globalAlpha = capA;
      ctx.strokeStyle = 'rgba(96,150,200,.75)';
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(ax - 96, ay + 84);
      ctx.quadraticCurveTo(ax + 70, ay + 108, ax + 112, ay + 40);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '毛细血管', ax - 6, ay + 128, { size: 11, color: '#4A7FB0', align: 'center' });
    }

    /* 气体进出 */
    var ga = seg(t, 6, 7.4);
    if (ga > 0.01) {
      ctx.save();
      ctx.globalAlpha = ga;
      txt(ctx, 'O₂', ax - 26, ay + 96, { size: 13, weight: 700, color: '#2F8F7A' });
      txt(ctx, 'CO₂', ax + 34, ay + 38, { size: 13, weight: 700, color: '#8A6FD1' });
      arrow(ctx, ax - 18, ay + 92, ax - 4, ay + 52, '#2F8F7A', 2.2, 8);
      arrow(ctx, ax + 26, ay + 42, ax + 14, ay + 82, '#8A6FD1', 2.2, 8);
      txt(ctx, 'O₂ 进入血液', ax + 122, ay - 74, { size: 11.5, color: '#2F8F7A' });
      txt(ctx, 'CO₂ 排出体外', ax + 122, ay - 50, { size: 11.5, color: '#8A6FD1' });
      ctx.restore();
    }
    txt(ctx, '肺泡壁只有一层细胞，气体容易通透', 500, 372, {
      size: 11.5, color: '#7E9A92', alpha: seg(t, 8, 9.2)
    });

    /* 口诀 */
    card(ctx, 44, 396, 872, 100);
    txt(ctx, '口诀', 66, 422, { size: 11.5, color: '#9DBAB1' });
    txt(ctx, '吸气膈降胸廓张，呼气膈升胸廓缩', 66, 452, { size: 16, weight: 700, color: '#2C6650', alpha: seg(t, 10, 11.4) });
    txt(ctx, '肺泡换气靠扩散：氧气进来，二氧化碳出去', 66, 478, { size: 12.5, color: '#5E8A78', alpha: seg(t, 12, 13.4) });
  };

  /* ---------- 2. 血液循环 ---------- */
  window.DRAW.circulation = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFF8F8', '#F5E7EC');
    head(ctx, '血液循环：体循环与肺循环', '两条路线，都从心脏出发再回到心脏');

    var hx = 400, hy = 200, hw = 160, hh = 140;

    /* 肺 */
    var lungA = seg(t, 0.6, 1.8);
    ctx.save();
    ctx.globalAlpha = lungA;
    rr(ctx, hx, 88, hw, 62, 26);
    ctx.fillStyle = 'rgba(233,138,158,.3)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,96,120,.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, '肺', hx + hw / 2, 116, { size: 14, weight: 700, color: '#A04B69', align: 'center' });
    ctx.restore();

    /* 全身 */
    var bodyA = seg(t, 0.9, 2.1);
    ctx.save();
    ctx.globalAlpha = bodyA;
    rr(ctx, hx, 388, hw, 62, 22);
    ctx.fillStyle = 'rgba(240,196,138,.34)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,150,80,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(ctx, '全身组织', hx + hw / 2, 416, { size: 13.5, weight: 700, color: '#8A6A30', align: 'center' });
    ctx.restore();

    /* 心脏四腔 */
    rr(ctx, hx, hy, hw, hh, 16);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,120,120,.7)';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    var CH = [
      ['右心房', hx + 8, hy + 8, 68, 58, 'rgba(120,160,210,.32)', '#3A6E9E'],
      ['左心房', hx + 84, hy + 8, 68, 58, 'rgba(226,110,120,.34)', '#A84450'],
      ['右心室', hx + 8, hy + 74, 68, 58, 'rgba(120,160,210,.32)', '#3A6E9E'],
      ['左心室', hx + 84, hy + 74, 68, 58, 'rgba(226,110,120,.34)', '#A84450']
    ];
    CH.forEach(function (c0, i) {
      var a = seg(t, 1.2 + i * 0.3, 2 + i * 0.3);
      if (a <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = a;
      rr(ctx, c0[1], c0[2], c0[3], c0[4], 9);
      ctx.fillStyle = c0[5];
      ctx.fill();
      txt(ctx, c0[0], c0[1] + c0[3] / 2, c0[2] + c0[4] / 2 + 5, {
        size: 11.5, weight: 700, color: c0[6], align: 'center'
      });
      ctx.restore();
    });

    /* 肺循环：右心室 → 肺 → 左心房 */
    var p1 = seg(t, 3, 9);
    if (p1 > 0.01) {
      var pathP = [[hx + 42, hy + 74], [hx + 42, 152], [hx + hw - 42, 152], [hx + hw - 42, hy + 8]];
      ctx.save();
      ctx.globalAlpha = p1;
      line(ctx, pathP[0][0], pathP[0][1], pathP[1][0], pathP[1][1], '#5C9BD8', 3.4);
      line(ctx, pathP[1][0], pathP[1][1], pathP[2][0], pathP[2][1], '#5C9BD8', 3.4);
      line(ctx, pathP[2][0], pathP[2][1], pathP[3][0], pathP[3][1], '#D46A76', 3.4);
      arrow(ctx, pathP[1][0] + 20, 152, pathP[1][0] + 52, 152, '#5C9BD8', 2.6, 9);
      arrow(ctx, hx + hw - 42, 168, hx + hw - 42, hy + 4, '#D46A76', 2.6, 9);
      txt(ctx, '肺动脉', hx + 4, 144, { size: 10.5, color: '#3A6E9E', align: 'right' });
      txt(ctx, '肺静脉', hx + hw + 8, 172, { size: 10.5, color: '#A84450' });
      ctx.restore();
    }

    /* 体循环：左心室 → 全身 → 右心房 */
    var p2 = seg(t, 11, 17);
    if (p2 > 0.01) {
      var pathS = [[hx + hw - 42, hy + 132], [hx + hw - 42, 372], [hx + 42, 372], [hx + 42, hy + hh + 6]];
      ctx.save();
      ctx.globalAlpha = p2;
      line(ctx, pathS[0][0], pathS[0][1], pathS[1][0], pathS[1][1], '#D46A76', 3.4);
      line(ctx, pathS[1][0], pathS[1][1], pathS[2][0], pathS[2][1], '#D46A76', 3.4);
      line(ctx, pathS[2][0], pathS[2][1], pathS[3][0], pathS[3][1], '#5C9BD8', 3.4);
      arrow(ctx, hx + hw - 42, 344, hx + hw - 42, 376, '#D46A76', 2.6, 9);
      arrow(ctx, hx + 42, 360, hx + 42, hy + hh + 2, '#5C9BD8', 2.6, 9);
      txt(ctx, '主动脉', hx + hw + 8, 356, { size: 10.5, color: '#A84450' });
      txt(ctx, '腔静脉', hx - 8, 366, { size: 10.5, color: '#3A6E9E', align: 'right' });
      ctx.restore();
    }

    /* 流动的血点 */
    function flow(pts, prog, color, rad) {
      if (prog <= 0 || prog >= 1) return;
      var segs = [], total = 0;
      for (var i = 0; i < pts.length - 1; i++) {
        var dx = pts[i + 1][0] - pts[i][0], dy = pts[i + 1][1] - pts[i][1];
        var Ln = Math.sqrt(dx * dx + dy * dy);
        segs.push(Ln); total += Ln;
      }
      var dist = prog * total;
      for (var j = 0; j < segs.length; j++) {
        if (dist <= segs[j]) {
          var k = dist / segs[j];
          circle(ctx, lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k), rad || 5, color);
          return;
        }
        dist -= segs[j];
      }
    }
    if (p1 > 0.02 && p1 < 0.99) {
      flow([[hx + 42, hy + 74], [hx + 42, 152], [hx + hw - 42, 152]], p1, '#3A6E9E');
      flow([[hx + hw - 42, 152], [hx + hw - 42, hy + 8]], p1, '#A84450', 4.5);
    }
    if (p2 > 0.02 && p2 < 0.99) {
      flow([[hx + hw - 42, hy + 132], [hx + hw - 42, 372], [hx + 42, 372]], p2, '#A84450');
      flow([[hx + 42, 372], [hx + 42, hy + hh + 6]], p2, '#3A6E9E', 4.5);
    }

    /* 右侧说明 */
    var s1 = seg(t, 3.4, 4.6), s2 = seg(t, 11.4, 12.6);
    if (s1 > 0.01) {
      txt(ctx, '肺循环', 660, 172, { size: 14, weight: 700, color: '#3A6E9E', alpha: s1 });
      txt(ctx, '右心室 → 肺动脉 → 肺 → 肺静脉 → 左心房', 660, 198, { size: 11.5, color: '#5C7E9E', alpha: s1 });
      txt(ctx, '静脉血变动脉血', 660, 222, { size: 11.5, weight: 600, color: '#2F8F7A', alpha: s1 });
    }
    if (s2 > 0.01) {
      txt(ctx, '体循环', 660, 272, { size: 14, weight: 700, color: '#A84450', alpha: s2 });
      txt(ctx, '左心室 → 主动脉 → 全身 → 腔静脉 → 右心房', 660, 298, { size: 11.5, color: '#9E6070', alpha: s2 });
      txt(ctx, '动脉血变静脉血', 660, 322, { size: 11.5, weight: 600, color: '#8A6FD1', alpha: s2 });
    }

    card(ctx, 44, 462, 872, 62);
    txt(ctx, '口诀', 66, 486, { size: 11.5, color: '#C2A9B2' });
    txt(ctx, '左室出发走全身，右室出发去肺部；两条路线都回心，房室各司其职',
      66, 512, { size: 14, weight: 700, color: '#8A4A56', alpha: seg(t, 18, 19.4) });
  };

  /* ---------- 3. 神经系统 ---------- */
  window.DRAW.nervous = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F7F9FE', '#E7ECF8');
    head(ctx, '神经系统：神经元与反射弧', '神经元是基本单位，反射弧是完整路径');

    /* 左上：神经元 */
    var nx = 210, ny = 210;
    txt(ctx, '神经元', 60, 122, { size: 13, weight: 700, color: '#2E4A72' });

    var dend = seg(t, 0.8, 2.2);
    if (dend > 0.01) {
      ctx.save();
      ctx.globalAlpha = dend;
      ctx.strokeStyle = 'rgba(74,127,224,.7)';
      ctx.lineWidth = 2;
      for (var i = 0; i < 6; i++) {
        var ang = Math.PI * 0.65 + i * Math.PI * 0.14;
        var ex = nx - 58 + Math.cos(ang) * 46;
        var ey = ny + Math.sin(ang) * 46 - 40;
        ctx.beginPath();
        ctx.moveTo(nx - 58, ny - 40);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 12, ey - 9);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 6, ey + 11);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* 胞体 */
    var soma = seg(t, 2, 3);
    if (soma > 0.01) {
      ctx.save();
      ctx.globalAlpha = soma;
      circle(ctx, nx, ny, 34, 'rgba(74,127,224,.28)', '#3A63B0', 2.6);
      circle(ctx, nx, ny, 12, '#3A63B0');
      txt(ctx, '胞体', nx + 44, ny + 32, { size: 11, weight: 600, color: '#3A63B0' });
      ctx.restore();
    }

    /* 轴突 + 髓鞘 */
    var axon = seg(t, 3.4, 5.4);
    if (axon > 0.01) {
      ctx.save();
      ctx.globalAlpha = axon;
      line(ctx, nx + 34, ny, nx + 186, ny, '#3A63B0', 3);
      for (var j = 0; j < 4; j++) {
        rr(ctx, nx + 48 + j * 38, ny - 11, 30, 22, 9);
        ctx.fillStyle = 'rgba(240,196,138,.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(200,150,80,.9)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      /* 轴突末梢 */
      for (var k = 0; k < 3; k++) {
        var ty = ny - 18 + k * 18;
        line(ctx, nx + 186, ny, nx + 210, ty, '#3A63B0', 2);
        circle(ctx, nx + 210, ty, 5, '#3A63B0');
      }
      txt(ctx, '轴突', nx + 120, ny - 22, { size: 11, weight: 600, color: '#3A63B0', align: 'center' });
      txt(ctx, '髓鞘', nx + 148, ny + 30, { size: 10.5, color: '#A5805F' });
      txt(ctx, '树突', nx - 96, ny - 62, { size: 11, weight: 600, color: '#4A7FB0' });
      ctx.restore();
    }
    txt(ctx, '神经元由胞体、树突、轴突组成，能接受刺激、产生并传导兴奋',
      60, 320, { size: 11.5, color: '#6B87A0', alpha: seg(t, 6, 7.2) });

    /* 右侧 / 下部：反射弧 */
    txt(ctx, '反射弧：完成一次反射的完整路径', 60, 372, { size: 13, weight: 700, color: '#2E4A72', alpha: seg(t, 8, 9) });

    var ARC = [
      ['感受器', '#E8734A'],
      ['传入神经', '#4A7FE0'],
      ['神经中枢', '#8A6FD1'],
      ['传出神经', '#4A7FE0'],
      ['效应器', '#2F8F7A']
    ];
    var bw = 146, gapx = 20, by = 424, bh = 62;
    ARC.forEach(function (a0, i) {
      var x0 = 60 + i * (bw + gapx);
      var ap = seg(t, 9 + i * 0.9, 9.8 + i * 0.9);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x0, by, bw, bh, 12);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = a0[1];
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, a0[0], x0 + bw / 2, by + bh / 2 + 5, { size: 13, weight: 700, color: a0[1], align: 'center' });
      ctx.restore();
      if (i < ARC.length - 1) {
        var aa = seg(t, 9.6 + i * 0.9, 10.4 + i * 0.9);
        if (aa > 0.01) {
          arrow(ctx, x0 + bw + 2, by + bh / 2, x0 + bw + gapx - 2, by + bh / 2, '#9AA3B8', 2.4, 8);
        }
      }
    });

    var dot = seg(t, 13.6, 16.4);
    if (dot > 0.01) {
      var totalW = 60 + 4 * (bw + gapx) + bw;
      var px = lerp(60, totalW, dot);
      if (px > 60 && px < totalW) {
        var yy = by - 18;
        circle(ctx, px, yy, 7, '#F5A623');
        txt(ctx, '兴奋传导', Math.min(px + 14, 830), yy + 4, { size: 10.5, weight: 600, color: '#B97A10' });
      }
    }

    txt(ctx, '缩手反射：手碰到烫的东西，不经大脑思考就先缩回来',
      60, 512, { size: 11.5, color: '#6B87A0', alpha: seg(t, 17, 18.2) });
  };

  /* ---------- 4. 遗传初步 ---------- */
  window.DRAW.heredity = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFF9F6', '#F2E9F4');
    head(ctx, '遗传初步：细胞核里的遗传信息', '基因成对出现，显性基因盖住隐性基因');

    /* 层级：细胞 → 细胞核 → 染色体 → DNA */
    var levels = [
      ['细胞', 96, 176, 66, 'rgba(200,220,240,.5)', '#6B87A0'],
      ['细胞核', 236, 176, 50, 'rgba(180,200,235,.65)', '#4A6B8A'],
      ['染色体', 366, 176, 40, 'rgba(240,196,138,.6)', '#A5805F']
    ];
    levels.forEach(function (lv, i) {
      var ap = seg(t, 0.6 + i * 1.2, 1.6 + i * 1.2);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      circle(ctx, lv[1], lv[2], lv[3], lv[4], lv[5], 2.2);
      txt(ctx, lv[0], lv[1], lv[2] + lv[3] + 22, { size: 12, weight: 700, color: lv[5], align: 'center' });
      ctx.restore();
      if (i < 2) {
        var la = seg(t, 1.4 + i * 1.2, 2.2 + i * 1.2);
        if (la > 0.01) arrow(ctx, lv[1] + lv[3] + 6, lv[2], lv[1] + lv[3] + 40, lv[2], '#B9A9C6', 2, 8);
      }
    });

    /* DNA 双螺旋小图 */
    var dnaA = seg(t, 4, 5.4);
    if (dnaA > 0.01) {
      ctx.save();
      ctx.globalAlpha = dnaA;
      var dx0 = 470, dy0 = 176;
      for (var s = 0; s < 2; s++) {
        ctx.strokeStyle = s ? '#4A7FE0' : '#8A6FD1';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (var xx = 0; xx <= 88; xx += 2) {
          var yy = dy0 + Math.sin(xx / 13 + (s ? Math.PI : 0)) * 26;
          if (xx === 0) ctx.moveTo(dx0 + xx, yy);
          else ctx.lineTo(dx0 + xx, yy);
        }
        ctx.stroke();
      }
      /* 碱基对横档 */
      ctx.strokeStyle = 'rgba(140,150,180,.55)';
      ctx.lineWidth = 1.6;
      for (var q = 8; q <= 84; q += 11) {
        var s1 = Math.sin(q / 13) * 26;
        ctx.beginPath();
        ctx.moveTo(dx0 + q, dy0 + s1);
        ctx.lineTo(dx0 + q, dy0 - s1);
        ctx.stroke();
      }
      txt(ctx, 'DNA', dx0 + 44, dy0 + 62, { size: 13, weight: 700, color: '#5A4A82', align: 'center' });
      txt(ctx, '有遗传效应的 DNA 片段就是基因', dx0 - 6, dy0 + 86, { size: 10.5, color: '#7C6C9E' });
      ctx.restore();
    }

    /* 下半：单双眼皮遗传 */
    txt(ctx, '双眼皮（A，显性）× 单眼皮（a，隐性）', 60, 316, {
      size: 13, weight: 700, color: '#5A4A82', alpha: seg(t, 7, 8.2)
    });

    var parA = seg(t, 8, 9);
    if (parA > 0.01) {
      ctx.save();
      ctx.globalAlpha = parA;
      /* 亲代 */
      circle(ctx, 150, 372, 40, 'rgba(226,110,120,.2)', '#C2608A', 2.2);
      txt(ctx, 'Aa', 150, 379, { size: 19, weight: 700, color: '#A03A70', align: 'center' });
      txt(ctx, '双眼皮', 150, 426, { size: 11, color: '#9E6070', align: 'center' });
      txt(ctx, '×', 232, 381, { size: 22, weight: 700, color: '#B9A9C6', align: 'center' });
      circle(ctx, 314, 372, 40, 'rgba(226,110,120,.2)', '#C2608A', 2.2);
      txt(ctx, 'Aa', 314, 379, { size: 19, weight: 700, color: '#A03A70', align: 'center' });
      txt(ctx, '双眼皮', 314, 426, { size: 11, color: '#9E6070', align: 'center' });

      arrow(ctx, 368, 372, 410, 372, '#C9B8D2', 2, 9);
      ctx.restore();
    }

    /* 子代 2x2 */
    var KIDS = [['AA', '双眼皮', 0], ['Aa', '双眼皮', 0], ['Aa', '双眼皮', 0], ['aa', '单眼皮', 1]];
    KIDS.forEach(function (kd, i) {
      var ap = seg(t, 11 + i * 0.8, 11.8 + i * 0.8);
      if (ap <= 0.01) return;
      var kx = 430 + (i % 2) * 116, ky = 330 + Math.floor(i / 2) * 80;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, kx, ky, 100, 62, 12);
      ctx.fillStyle = kd[2] ? 'rgba(150,150,160,.16)' : 'rgba(240,196,138,.3)';
      ctx.fill();
      ctx.strokeStyle = kd[2] ? '#9AA3B8' : '#C2965F';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, kd[0], kx + 50, ky + 28, { size: 17, weight: 700, color: kd[2] ? '#6B7280' : '#8A5A1E', align: 'center' });
      txt(ctx, kd[1], kx + 50, ky + 50, { size: 11, color: kd[2] ? '#8A93A6' : '#A5805F', align: 'center' });
      ctx.restore();
    });

    /* 比例 */
    var ratioA = seg(t, 15, 16.4);
    if (ratioA > 0.01) {
      ctx.save();
      ctx.globalAlpha = ratioA;
      txt(ctx, '双眼皮 3 ： 单眼皮 1', 660, 372, { size: 15, weight: 700, color: '#A03A70' });
      txt(ctx, '显性基因 A 只要有一个', 660, 400, { size: 11, color: '#9E6070' });
      txt(ctx, '就表现出显性性状', 660, 420, { size: 11, color: '#9E6070' });
      txt(ctx, 'aa 才表现隐性性状', 660, 440, { size: 11, color: '#8A93A6' });
      ctx.restore();
    }

    card(ctx, 44, 486, 872, 50);
    txt(ctx, '口诀   基因成对，显性盖隐性；AA 或 Aa 显，aa 才隐', 66, 518, {
      size: 14, weight: 700, color: '#5A4A82', alpha: seg(t, 17, 18.4)
    });
  };

  /* ---------- 5. 记叙文六要素 ---------- */
  window.DRAW.narrative = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF3', '#F2E8DA');
    head(ctx, '记叙文六要素：把一件事讲清楚', '时间、地点、人物、起因、经过、结果');

    var ITEMS = [
      ['时间', '星期天早晨', '#E8734A'],
      ['地点', '小区球场', '#4A7FE0'],
      ['人物', '我和爸爸', '#2F8F7A'],
      ['起因', '想学骑车', '#8A6FD1'],
      ['经过', '摔倒又爬起', '#C2608A'],
      ['结果', '学会了', '#D98A3D']
    ];

    /* 六张卡 3x2 */
    ITEMS.forEach(function (it, i) {
      var ap = seg(t, 1 + i * 1.1, 1.9 + i * 1.1);
      if (ap <= 0.01) return;
      var cx0 = 64 + (i % 3) * 152, cy0 = 132 + Math.floor(i / 3) * 108;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, cx0, cy0, 136, 88, 14);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = it[2];
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, it[0], cx0 + 16, cy0 + 28, { size: 12.5, weight: 700, color: it[2] });
      txt(ctx, it[1], cx0 + 16, cy0 + 56, { size: 13, color: '#5B4E42' });
      ctx.restore();
    });

    /* 右侧：整段范文逐句高亮 */
    txt(ctx, '串起来读', 600, 138, { size: 12, weight: 700, color: '#9A8878', alpha: seg(t, 7.4, 8.4) });

    var SENT = [
      ['星期天早晨', 8, '#E8734A'],
      ['，在小区球场', 8.6, '#4A7FE0'],
      ['，我和爸爸', 9.2, '#2F8F7A'],
      ['想学骑车', 9.8, '#8A6FD1'],
      ['。我摔倒了好几次，每次都爬起来接着练', 10.4, '#C2608A'],
      ['，最后终于学会了', 11, '#D98A3D'],
      ['。', 11.4, '#8A8070']
    ];

    var lineY = 176, lineX = 600, maxW = 316;
    var curX = lineX, curY = lineY;
    SENT.forEach(function (sn) {
      var ap = seg(t, sn[1], sn[1] + 0.7);
      ctx.save();
      ctx.globalAlpha = ap;
      ctx.font = '600 14px ' + FAM;
      var w = ctx.measureText(sn[0]).width;
      if (curX + w > lineX + maxW) { curX = lineX; curY += 30; }
      txt(ctx, sn[0], curX, curY, { size: 14, weight: 600, color: sn[2] });
      curX += w;
      ctx.restore();
    });

    /* 六要素核对 */
    var chk = seg(t, 12.4, 13.4);
    if (chk > 0.01) {
      ctx.save();
      ctx.globalAlpha = chk;
      txt(ctx, '一句话自查：', 600, 316, { size: 12, weight: 700, color: '#8A8070' });
      txt(ctx, '什么时间、什么地方、谁、为什么、怎么做的、最后怎样', 600, 342, {
        size: 12.5, color: '#6B6157'
      });
      txt(ctx, '六要素齐全，事情才交代得清楚', 600, 366, { size: 11.5, color: '#9A8878' });
      ctx.restore();
    }

    card(ctx, 44, 396, 872, 100);
    txt(ctx, '口诀', 66, 422, { size: 11.5, color: '#C0B0A0' });
    txt(ctx, '时间地点人物先交代，起因经过结果讲完整', 66, 452, {
      size: 15.5, weight: 700, color: '#7A5A34', alpha: seg(t, 14, 15.4)
    });
    txt(ctx, '经过要写细，起因结果别漏掉', 66, 478, { size: 12.5, color: '#9A8878', alpha: seg(t, 15.8, 17.2) });
  };

  /* ---------- 6. 说明方法 ---------- */
  window.DRAW.explainMethod = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#F8FAFD', '#E9EEF6');
    head(ctx, '常见说明方法：把事物说明白', '举例子、列数字、打比方、作比较');

    var M = [
      ['举例子', '使说明具体可信', '“我国的石拱桥几乎到处都有，如赵州桥……”', '#4A7FE0', 1.0],
      ['列数字', '使说明准确有说服力', '“赵州桥全长 50.82 米，宽 9.6 米。”', '#2F8F7A', 5.0],
      ['打比方', '使说明形象易懂', '“石拱桥的桥洞成弧形，像一张弓。”', '#8A6FD1', 9.0],
      ['作比较', '突出被说明对象的特征', '“这座桥比普通石桥轻得多。”', '#C2608A', 13.0]
    ];

    M.forEach(function (m, i) {
      var ap = seg(t, m[4], m[4] + 1.2);
      if (ap <= 0.01) return;
      var y0 = 126 + i * 92;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 60, y0, 640, 76, 14);
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      ctx.fill();
      ctx.strokeStyle = m[3];
      ctx.lineWidth = 2;
      ctx.stroke();
      /* 左侧色条 */
      rr(ctx, 60, y0, 7, 76, 4);
      ctx.fillStyle = m[3];
      ctx.fill();

      txt(ctx, m[0], 88, y0 + 30, { size: 15, weight: 700, color: m[3] });
      txt(ctx, m[1], 88, y0 + 56, { size: 11.5, color: '#7C8698' });

      /* 例句 */
      txt(ctx, m[2], 246, y0 + 34, { size: 12.5, color: '#4A5468' });
      txt(ctx, '—— 例句', 246, y0 + 58, { size: 10.5, color: '#A8B2C2' });
      ctx.restore();
    });

    /* 判断方法 */
    var jd = seg(t, 17.4, 18.8);
    if (jd > 0.01) {
      ctx.save();
      ctx.globalAlpha = jd;
      txt(ctx, '怎么判断？', 740, 156, { size: 13, weight: 700, color: '#3A4A60' });
      var TIPS = ['有“例如、比如” → 举例子', '有数据、单位 → 列数字',
                  '有“像、仿佛” → 打比方', '有“比、相当于” → 作比较'];
      TIPS.forEach(function (tp, i) {
        txt(ctx, tp, 740, 190 + i * 28, { size: 11.5, color: '#5C6B7A' });
      });
      ctx.restore();
    }

    card(ctx, 60, 478, 872, 52);
    txt(ctx, '口诀   举例列数打比方，作比较来显特征', 88, 512, {
      size: 14.5, weight: 700, color: '#3A4A60', alpha: seg(t, 19.4, 20.8)
    });
  };

  /* ---------- 7. 病句修改（初中） ---------- */
  window.DRAW.sentenceFixMid = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFF9F6', '#F6EBDD');
    head(ctx, '常见病句：找出毛病，对症下药', '成分残缺、搭配不当、语序不当、重复啰嗦');

    var BAD = [
      ['成分残缺', '通过这次活动，使我明白了道理。',
       '通过这次活动，我明白了道理。', '缺主语（“通过…使…”去掉一个）', '#E8734A', 1.0],
      ['搭配不当', '他的写作水平明显改进了。',
       '他的写作水平明显提高了。', '“水平”不能“改进”，要“提高”', '#4A7FE0', 6.0],
      ['语序不当', '我们要认真改正并发现错误。',
       '我们要发现并认真改正错误。', '先发现，后改正', '#8A6FD1', 11.0],
      ['重复啰嗦', '他大约走了十里路左右。',
       '他大约走了十里路。', '“大约”和“左右”重复，留一个', '#C2608A', 16.0]
    ];

    BAD.forEach(function (b, i) {
      var ap = seg(t, b[5], b[5] + 1.1);
      if (ap <= 0.01) return;
      var y0 = 116 + i * 88;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, 56, y0, 848, 78, 14);
      ctx.fillStyle = 'rgba(255,255,255,.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,180,160,.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      txt(ctx, b[0], 78, y0 + 26, { size: 13, weight: 700, color: b[4] });
      txt(ctx, '病句：' + b[1], 78, y0 + 50, { size: 12.5, color: '#B0562E' });

      /* 划线 */
      ctx.save();
      ctx.strokeStyle = 'rgba(194,74,56,.75)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(124, y0 + 56);
      ctx.lineTo(124 + Math.min(b[1].length, 26) * 7.6, y0 + 56);
      ctx.stroke();
      ctx.restore();

      txt(ctx, '改句：' + b[2], 78, y0 + 70, { size: 12.5, color: '#2F7B54' });
      txt(ctx, b[3], 520, y0 + 50, { size: 11.5, color: '#8A8070' });
      ctx.restore();
    });

    card(ctx, 56, 478, 848, 50);
    txt(ctx, '先查成分全不全，再看搭配顺不顺，最后语序和重复', 78, 511, {
      size: 14, weight: 700, color: '#7A5A34', alpha: seg(t, 21.4, 22.8)
    });
  };

  /* ---------- 8. 古诗默写 ---------- */
  window.DRAW.poemRecite = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#1E2436', '#2C2A3E');
    var g = ctx.createRadialGradient(790, 96, 20, 790, 96, 300);
    g.addColorStop(0, 'rgba(255,236,190,.20)');
    g.addColorStop(1, 'rgba(255,236,190,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    txt(ctx, '望岳', 72, 92, { size: 34, font: KAI, color: '#F6EDDA', glow: 'rgba(255,240,200,.4)', blur: 16 });
    txt(ctx, '杜甫', 74, 122, { size: 13, font: KAI, color: 'rgba(230,220,200,.6)' });

    var LINES = [
      '岱宗夫如何？齐鲁青未了。',
      '造化钟神秀，阴阳割昏晓。',
      '荡胸生曾云，决眦入归鸟。',
      '会当凌绝顶，一览众山小。'
    ];
    LINES.forEach(function (ln, i) {
      var ap = seg(t, 1.8 + i * 2.0, 2.6 + i * 2.0);
      if (ap <= 0.01) return;
      txt(ctx, ln, 72, 190 + i * 42, { size: 21, font: KAI, color: '#F2E8D4', alpha: ap });
    });

    /* 易错字 */
    var ty = seg(t, 10.4, 11.8);
    if (ty > 0.01) {
      ctx.save();
      ctx.globalAlpha = ty;
      txt(ctx, '易错字', 72, 384, { size: 12, color: 'rgba(240,220,180,.6)' });
      var TYPO = [['岱', '岱宗（不是“代”）'], ['眦', '决眦（眼眶）'], ['凌', '凌绝顶（不是“临”）']];
      TYPO.forEach(function (e, i) {
        txt(ctx, e[0], 72, 414 + i * 26, { size: 17, font: KAI, color: '#F0B86E' });
        txt(ctx, e[1], 106, 414 + i * 26, { size: 11.5, color: 'rgba(235,225,205,.72)' });
      });
      ctx.restore();
    }

    /* 右侧：默写要领 */
    card(ctx, 600, 168, 316, 192, 'rgba(255,255,255,.08)');
    txt(ctx, '默写要领', 622, 196, { size: 11.5, color: 'rgba(240,230,210,.55)' });
    ['① 先背顺，再动笔', '② 易错字单独抄三遍', '③ 一句一句对，别跳句', '④ 写完通读一遍']
      .forEach(function (tp, i) {
        var a = seg(t, 12.8 + i * 0.8, 13.6 + i * 0.8);
        txt(ctx, tp, 622, 230 + i * 30, { size: 12.5, color: '#EDE2CE', alpha: a });
      });

    txt(ctx, '会当凌绝顶，一览众山小 —— 不怕困难、勇于攀登的豪情',
      72, 508, { size: 12.5, font: KAI, color: 'rgba(240,225,200,.78)', alpha: seg(t, 16.2, 17.6) });
  };

  /* ---------- 9. 名著阅读 ---------- */
  window.DRAW.classicReading = function (ctx, t, p) {
    p = p || {};
    bg(ctx, '#FFFBF4', '#EFE4D2');
    head(ctx, '名著阅读：记作者、记人物、记情节', '四部中考常考名著，一次串起来');

    var BOOKS = [
      ['《西游记》', '吴承恩', '唐僧师徒四人', '大闹天宫、三打白骨精、真假美猴王', '#E8734A', 0.8],
      ['《水浒传》', '施耐庵', '宋江、武松、林冲', '逼上梁山、智取生辰纲、武松打虎', '#4A7FE0', 5.2],
      ['《骆驼祥子》', '老舍', '祥子、虎妞', '三起三落，从要强到堕落', '#8A6FD1', 9.6],
      ['《朝花夕拾》', '鲁迅', '童年的“我”、长妈妈', '温馨回忆 + 理性批判，散文集', '#2F8F7A', 14.0]
    ];

    BOOKS.forEach(function (b, i) {
      var ap = seg(t, b[5], b[5] + 1.2);
      if (ap <= 0.01) return;
      var x0 = 56 + (i % 2) * 448, y0 = 122 + Math.floor(i / 2) * 154;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x0, y0, 424, 138, 16);
      ctx.fillStyle = 'rgba(255,255,255,.96)';
      ctx.fill();
      ctx.strokeStyle = b[4];
      ctx.lineWidth = 2;
      ctx.stroke();

      rr(ctx, x0, y0, 6, 138, 3);
      ctx.fillStyle = b[4];
      ctx.fill();

      txt(ctx, b[0], x0 + 26, y0 + 34, { size: 17, weight: 700, color: b[4] });
      txt(ctx, '作者：' + b[1], x0 + 26, y0 + 62, { size: 12.5, color: '#5B4E42' });
      txt(ctx, '人物：' + b[2], x0 + 26, y0 + 88, { size: 12.5, color: '#5B4E42' });
      txt(ctx, '情节：' + b[3], x0 + 26, y0 + 114, { size: 12, color: '#8A7A68' });
      ctx.restore();
    });

    card(ctx, 56, 436, 872, 84);
    txt(ctx, '口诀', 78, 462, { size: 11.5, color: '#C2B09C' });
    txt(ctx, '作者对得上，人物记得住，情节说得出，主题一句话',
      78, 492, { size: 15, weight: 700, color: '#7A5A34', alpha: seg(t, 18.4, 19.8) });
    txt(ctx, '考场常见问法：这句话出自谁？他有什么性格？这件事说明了什么？',
      78, 514, { size: 11.5, color: '#9A8878', alpha: seg(t, 20.2, 21.6) });
  };
})();