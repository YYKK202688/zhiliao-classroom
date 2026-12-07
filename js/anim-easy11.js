/* 小学篇追加（二）：面积公式 / 立体图形表面积 / 统计图表 / 行程问题 / 工程问题 / 可能性 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM, KAI = A.KAI;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  /* ---------- 面积公式 ---------- */
  window.DRAW.areaPoly = function (ctx, t, p) {
    bg(ctx, '#FBFAFF', '#E8E4F7');
    txt(ctx, '面积公式不用死背：都能“变”成长方形', 44, 56, { size: 21, weight: 700, color: '#4B3A80' });
    txt(ctx, '剪一剪、拼一拼，公式自己就出来了', 44, 82, { size: 12.5, color: '#8478A8' });

    var a1 = 1 - seg(t, 10.4, 11.4);
    var a2 = seg(t, 10.4, 11.4) * (1 - seg(t, 18.6, 19.6));
    var a3 = seg(t, 18.6, 19.6);

    /* --- 平行四边形 --- */
    if (a1 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a1;
      var P = [[110, 330], [310, 330], [370, 210], [170, 210]];
      var cut = ease(seg(t, 3.2, 6.2));
      poly(ctx, P, 'rgba(120,150,230,.16)', 'rgba(90,120,200,.85)', 2.5);

      var L = [[110, 330], [170, 210], [170, 330]];
      var dx = 200 * cut;
      poly(ctx, [[L[0][0] + dx, L[0][1]], [L[1][0] + dx, L[1][1]], [L[2][0] + dx, L[2][1]]],
        'rgba(240,160,90,.55)', 'rgba(200,120,50,.9)', 2.5);

      if (cut > 0.98) {
        ctx.save();
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(47,123,84,.9)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(110, 210, 200, 120);
        ctx.restore();
        txt(ctx, '变成长方形！', 210, 196, { size: 13, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 7, 8) });
      }

      line(ctx, 110, 352, 310, 352, 'rgba(90,120,200,.7)', 2);
      txt(ctx, '底 6', 210, 376, { size: 13, weight: 700, color: '#3F55A0', align: 'center' });
      line(ctx, 150, 330, 150, 210, 'rgba(90,120,200,.7)', 2, [4, 5]);
      txt(ctx, '高 4', 138, 274, { size: 13, weight: 700, color: '#3F55A0', align: 'right' });
      ctx.restore();
    }

    /* --- 三角形 --- */
    if (a2 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a2;
      var T1 = [[120, 400], [360, 400], [240, 240]];
      poly(ctx, T1, 'rgba(120,150,230,.18)', 'rgba(90,120,200,.85)', 2.5);
      var dup = ease(seg(t, 13, 15.4));
      if (dup > 0.01) {
        ctx.save();
        ctx.globalAlpha = a2 * dup;
        poly(ctx, [[360, 400], [480, 240], [240, 240]], 'rgba(90,190,160,.3)', 'rgba(47,140,110,.85)', 2.5);
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = a2;
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(47,123,84,.85)';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(120, 240, 360, 160);
        ctx.restore();
      }
      line(ctx, 120, 424, 360, 424, 'rgba(90,120,200,.7)', 2);
      txt(ctx, '底 6', 240, 448, { size: 13, weight: 700, color: '#3F55A0', align: 'center' });
      line(ctx, 92, 400, 92, 240, 'rgba(90,120,200,.7)', 2, [4, 5]);
      txt(ctx, '高 4', 84, 324, { size: 13, weight: 700, color: '#3F55A0', align: 'right' });
      ctx.restore();
    }

    /* --- 梯形 --- */
    if (a3 > 0.01) {
      ctx.save();
      ctx.globalAlpha = a3;
      var Z1 = [[140, 430], [380, 430], [380, 270], [240, 270]];
      poly(ctx, Z1, 'rgba(120,150,230,.18)', 'rgba(90,120,200,.85)', 2.5);
      var dup2 = ease(seg(t, 21.4, 23.4));
      if (dup2 > 0.01) {
        ctx.save();
        ctx.globalAlpha = a3 * dup2;
        poly(ctx, [[380, 430], [520, 430], [620, 270], [380, 270]], 'rgba(90,190,160,.3)', 'rgba(47,140,110,.85)', 2.5);
        ctx.restore();
      }
      txt(ctx, '上底 2', 310, 258, { size: 12.5, weight: 700, color: '#3F55A0', align: 'center', alpha: a3 });
      txt(ctx, '下底 4', 260, 456, { size: 12.5, weight: 700, color: '#3F55A0', align: 'center', alpha: a3 });
      line(ctx, 112, 430, 112, 270, 'rgba(90,120,200,.7)', 2, [4, 5]);
      txt(ctx, '高 4', 104, 356, { size: 12.5, weight: 700, color: '#3F55A0', align: 'right' });
      ctx.restore();
    }

    /* --- 右侧公式卡 --- */
    var f1 = seg(t, 7.6, 8.6) * (1 - seg(t, 10.4, 11.2));
    var f2 = seg(t, 15.6, 16.6) * (1 - seg(t, 18.6, 19.4));
    var f3 = seg(t, 23.6, 24.6);
    if (f1 > 0.01) {
      card(ctx, 520, 180, 400, 180, 'rgba(255,255,255,.95)');
      txt(ctx, '平行四边形', 548, 216, { size: 15, weight: 700, color: '#3F55A0', alpha: f1 });
      txt(ctx, '拼成长方形：长＝底，宽＝高', 548, 248, { size: 13, color: '#6A6198', alpha: f1 });
      txt(ctx, 'S ＝ 底 × 高 ＝ 6 × 4 ＝ 24', 548, 292, { size: 18, weight: 700, color: '#2F7B54', alpha: f1 });
      txt(ctx, '注意：高要和底垂直', 548, 326, { size: 12, color: '#8478A8', alpha: f1 });
    }
    if (f2 > 0.01) {
      card(ctx, 520, 180, 400, 180, 'rgba(255,255,255,.95)');
      txt(ctx, '三角形', 548, 216, { size: 15, weight: 700, color: '#3F55A0', alpha: f2 });
      txt(ctx, '两个完全一样的三角形，拼成平行四边形', 548, 248, { size: 12.5, color: '#6A6198', alpha: f2 });
      txt(ctx, 'S ＝ 底 × 高 ÷ 2 ＝ 6 × 4 ÷ 2 ＝ 12', 548, 292, { size: 17, weight: 700, color: '#2F7B54', alpha: f2 });
      txt(ctx, '别忘了“÷2”！', 548, 326, { size: 12, weight: 700, color: '#C24A38', alpha: f2 });
    }
    if (f3 > 0.01) {
      card(ctx, 500, 176, 420, 188, 'rgba(255,255,255,.95)');
      txt(ctx, '梯形', 528, 212, { size: 15, weight: 700, color: '#3F55A0', alpha: f3 });
      txt(ctx, '两个完全一样的梯形，拼成平行四边形', 528, 242, { size: 12.5, color: '#6A6198', alpha: f3 });
      txt(ctx, '拼出的底 ＝ 上底 ＋ 下底', 528, 268, { size: 12.5, color: '#6A6198', alpha: f3 });
      txt(ctx, 'S ＝（上底＋下底）× 高 ÷ 2', 528, 306, { size: 16, weight: 700, color: '#2F7B54', alpha: f3 });
      txt(ctx, '＝（2＋4）× 4 ÷ 2 ＝ 12', 528, 336, { size: 15, weight: 700, color: '#2F7B54', alpha: f3 });
    }

    if (t > 26.4) {
      txt(ctx, '三个公式，都来自同一个长方形', 480, 516, { size: 13, weight: 700, color: '#4B3A80', align: 'center', alpha: seg(t, 26.4, 27.4) });
    }
  };

  /* ---------- 立体图形表面积 ---------- */
  window.DRAW.surfaceArea = function (ctx, t, p) {
    bg(ctx, '#F7FCFF', '#E3F0F9');
    txt(ctx, '表面积：所有面的面积加起来', 44, 56, { size: 21, weight: 700, color: '#24506B' });
    txt(ctx, '立体图形拆开看，就是几个平面图形', 44, 82, { size: 12.5, color: '#62849C' });

    function box(ctx, x, y, w, h, dx, dy, cTop, cFront, cSide, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = cFront;
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = 'rgba(70,110,140,.75)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
      poly(ctx, [[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], cTop, 'rgba(70,110,140,.75)', 2);
      poly(ctx, [[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], cSide, 'rgba(70,110,140,.75)', 2);
      ctx.restore();
    }

    /* 正方体 */
    var s1 = seg(t, 0.8, 1.8) * (1 - seg(t, 12, 12.8));
    if (s1 > 0.01) {
      box(ctx, 200, 250, 140, 140, 62, 46, 'rgba(150,200,235,.85)', 'rgba(120,180,225,.9)', 'rgba(95,160,210,.85)', s1);
      txt(ctx, 'a ＝ 3 cm', 270, 400, { size: 13, weight: 700, color: '#24506B', align: 'center', alpha: s1 });
      txt(ctx, '棱长 a', 420, 208, { size: 12, color: '#62849C', alpha: s1 });
      line(ctx, 348, 196, 402, 196, 'rgba(90,130,160,.7)', 1.5);
    }
    var n1 = seg(t, 3, 4) * (1 - seg(t, 12, 12.8));
    if (n1 > 0.01) {
      card(ctx, 500, 150, 420, 210, 'rgba(255,255,255,.95)');
      txt(ctx, '正方体：6 个面完全一样', 528, 186, { size: 14.5, weight: 700, color: '#24506B', alpha: n1 });
      txt(ctx, '每个面都是边长 a 的正方形，面积 a²', 528, 216, { size: 12.5, color: '#62849C', alpha: n1 });
      txt(ctx, 'S ＝ 6 × a²', 528, 258, { size: 20, weight: 700, color: '#2F7B54', alpha: n1 });
      txt(ctx, '＝ 6 × 3² ＝ 6 × 9 ＝ 54 cm²', 528, 296, { size: 16, weight: 700, color: '#2F7B54', alpha: n1 });
      txt(ctx, '口诀：正方体表面积 = 棱长² × 6', 528, 330, { size: 12, color: '#8478A8', alpha: n1 });
    }

    /* 长方体 */
    var s2 = seg(t, 13, 14);
    if (s2 > 0.01) {
      box(ctx, 190, 260, 150, 110, 66, 50, 'rgba(150,200,235,.85)', 'rgba(120,180,225,.9)', 'rgba(95,160,210,.85)', s2);
      txt(ctx, 'a ＝ 4', 265, 396, { size: 12.5, weight: 700, color: '#24506B', align: 'center', alpha: s2 });
      txt(ctx, 'b ＝ 3', 152, 322, { size: 12.5, weight: 700, color: '#24506B', align: 'right', alpha: s2 });
      txt(ctx, 'h ＝ 2', 416, 300, { size: 12.5, weight: 700, color: '#24506B', alpha: s2 });

      var faces = seg(t, 15.4, 16.4);
      if (faces > 0.01) {
        card(ctx, 470, 140, 460, 240, 'rgba(255,255,255,.95)');
        txt(ctx, '长方体：3 组对面，每组 2 个', 496, 174, { size: 14, weight: 700, color: '#24506B', alpha: faces });
        txt(ctx, '上下面 a×b：2 × (4×3) ＝ 24', 496, 208, { size: 12.5, color: '#3F6E8C', alpha: faces });
        txt(ctx, '前后面 a×h：2 × (4×2) ＝ 16', 496, 234, { size: 12.5, color: '#3F6E8C', alpha: faces });
        txt(ctx, '左右面 b×h：2 × (3×2) ＝ 12', 496, 260, { size: 12.5, color: '#3F6E8C', alpha: faces });
        line(ctx, 496, 274, 900, 274, 'rgba(120,160,185,.5)', 1.5);
        txt(ctx, 'S ＝ 2(ab ＋ ah ＋ bh)', 496, 304, { size: 18, weight: 700, color: '#2F7B54', alpha: faces });
        txt(ctx, '＝ 24 ＋ 16 ＋ 12 ＝ 52 cm²', 496, 336, { size: 15, weight: 700, color: '#2F7B54', alpha: faces });
      }
    }

    if (t > 22) {
      txt(ctx, '表面积算的是“表面”，不包括里面', 480, 500, { size: 13, weight: 700, color: '#24506B', align: 'center', alpha: seg(t, 22, 23) });
    }
  };

  /* ---------- 统计图表 ---------- */
  window.DRAW.chartBar = function (ctx, t, p) {
    bg(ctx, '#FFFDF8', '#FDEFDD');
    txt(ctx, '条形图看多少，折线图看变化', 44, 56, { size: 21, weight: 700, color: '#8A5A22' });
    txt(ctx, '同样一组数据，换个画法，看出不同的信息', 44, 82, { size: 12.5, color: '#A8895F' });

    var aBar = 1 - seg(t, 12.6, 13.6);
    var aLine = seg(t, 12.6, 13.6);

    var bx = 120, by = 420, bw = 60, gap = 100;
    var data = [['语文', 85, '#E8734A'], ['数学', 92, '#4A7FE0'], ['英语', 78, '#3FA37C'], ['科学', 88, '#8A6FD1']];

    if (aBar > 0.01) {
      ctx.save();
      ctx.globalAlpha = aBar;
      /* 坐标轴 */
      line(ctx, bx - 26, by, bx + gap * 3 + bw + 40, by, 'rgba(150,120,90,.8)', 2.5);
      line(ctx, bx - 26, by, bx - 26, 130, 'rgba(150,120,90,.8)', 2.5);
      txt(ctx, '0', bx - 34, by + 4, { size: 11, color: '#A8895F', align: 'right' });
      txt(ctx, '50', bx - 34, by - 120 + 4, { size: 11, color: '#A8895F', align: 'right' });
      txt(ctx, '100', bx - 34, by - 240 + 4, { size: 11, color: '#A8895F', align: 'right' });
      line(ctx, bx - 34, by - 120, bx - 18, by - 120, 'rgba(150,120,90,.4)', 1, [4, 4]);
      line(ctx, bx - 34, by - 240, bx - 18, by - 240, 'rgba(150,120,90,.4)', 1, [4, 4]);

      for (var i = 0; i < 4; i++) {
        var g = ease(seg(t, 1.2 + i * 1.5, 2.6 + i * 1.5));
        var h = (data[i][1] / 100) * 240 * g;
        var x = bx + i * gap;
        ctx.save();
        rr(ctx, x, by - h, bw, h, 6);
        ctx.fillStyle = data[i][2];
        ctx.globalAlpha = aBar * 0.9;
        ctx.fill();
        ctx.restore();
        txt(ctx, data[i][0], x + bw / 2, by + 24, { size: 12.5, color: '#8A6A46', align: 'center', alpha: aBar });
        txt(ctx, String(data[i][1]), x + bw / 2, by - h - 10, { size: 13.5, weight: 700, color: data[i][2], align: 'center', alpha: seg(t, 2.4 + i * 1.5, 3.2 + i * 1.5) });
      }
      txt(ctx, '条形图：一眼比出谁高谁低', 470, 150, { size: 14, weight: 700, color: '#8A5A22', alpha: seg(t, 5, 6) });
      txt(ctx, '最高：数学 92', 470, 182, { size: 13, color: '#4A7FE0', alpha: seg(t, 8, 9) });
      txt(ctx, '最低：英语 78', 470, 208, { size: 13, color: '#3FA37C', alpha: seg(t, 9, 10) });
      txt(ctx, '相差：92 － 78 ＝ 14 分', 470, 234, { size: 13, color: '#8A6A46', alpha: seg(t, 10, 11) });
      ctx.restore();
    }

    if (aLine > 0.01) {
      ctx.save();
      ctx.globalAlpha = aLine;
      var ox = 150, oy = 420, unitX = 150, unitY = 2.4;
      var pts = [['9月', 70], ['10月', 78], ['11月', 85], ['12月', 93]];
      line(ctx, ox - 30, oy, ox + unitX * 3 + 60, oy, 'rgba(150,120,90,.8)', 2.5);
      line(ctx, ox - 30, oy, ox - 30, 140, 'rgba(150,120,90,.8)', 2.5);
      txt(ctx, '60', ox - 38, oy - 60 * unitY + 4, { size: 11, color: '#A8895F', align: 'right' });
      txt(ctx, '80', ox - 38, oy - 80 * unitY + 4, { size: 11, color: '#A8895F', align: 'right' });
      txt(ctx, '100', ox - 38, oy - 100 * unitY + 4, { size: 11, color: '#A8895F', align: 'right' });

      var prev = null;
      for (var k = 0; k < 4; k++) {
        var px = ox + k * unitX, py = oy - pts[k][1] * unitY;
        var ap = seg(t, 14 + k * 1.6, 15.2 + k * 1.6);
        if (prev && ap > 0) {
          line(ctx, prev[0], prev[1], lerp(prev[0], px, ap), lerp(prev[1], py, ap), 'rgba(232,115,74,.9)', 3);
        }
        if (ap > 0) {
          circle(ctx, px, py, 6, '#FFFDF8', '#E8734A', 3);
          txt(ctx, String(pts[k][1]), px, py - 16, { size: 13, weight: 700, color: '#C26740', align: 'center', alpha: ap });
          txt(ctx, pts[k][0], px, oy + 24, { size: 12, color: '#8A6A46', align: 'center', alpha: ap });
        }
        prev = [px, py];
      }
      txt(ctx, '折线图：看趋势，一路向上', 690, 296, { size: 13.5, weight: 700, color: '#8A5A22', alpha: seg(t, 19, 20) });
      txt(ctx, '从 70 涨到 93', 690, 324, { size: 12, color: '#C26740', alpha: seg(t, 20, 21) });
      txt(ctx, '进步 23 分', 690, 348, { size: 12, color: '#C26740', alpha: seg(t, 20, 21) });
      ctx.restore();
    }

    if (t > 23) {
      txt(ctx, '条形看“多少”，折线看“变化”——先想清楚要回答什么问题', 480, 500, {
        size: 12.5, weight: 700, color: '#8A5A22', align: 'center', alpha: seg(t, 23, 24)
      });
    }
  };

  /* ---------- 行程问题 · 相遇 ---------- */
  window.DRAW.meetProblem = function (ctx, t, p) {
    bg(ctx, '#F8FBFF', '#E4EEFB');
    txt(ctx, '相遇问题：两人一起走，路程“凑”起来', 44, 56, { size: 21, weight: 700, color: '#24476B' });
    txt(ctx, '相向而行，每 1 小时两人一共走近“速度和”', 44, 82, { size: 12.5, color: '#6284A0' });

    var roadY = 330, x0 = 110, x1 = 850;
    line(ctx, x0, roadY + 44, x1, roadY + 44, 'rgba(90,120,150,.55)', 12);
    line(ctx, x0, roadY + 44, x1, roadY + 44, 'rgba(255,255,255,.5)', 2, [12, 14]);
    txt(ctx, 'A 地', x0, roadY + 78, { size: 12.5, color: '#6284A0', align: 'center' });
    txt(ctx, 'B 地', x1, roadY + 78, { size: 12.5, color: '#6284A0', align: 'center' });
    txt(ctx, '全程 200 千米', 480, roadY + 104, { size: 12, color: '#8FA6B8', align: 'center' });

    /* 时间轴：0~2 小时映射到 t=3~15 */
    var hh = clamp((t - 3) / 6, 0, 2);
    var vA = 60, vB = 40;
    var dA = vA * hh;
    var meet = 120;
    var meetX = x0 + (meet / 200) * (x1 - x0);
    var xA = Math.min(x0 + (dA / 200) * (x1 - x0), meetX - 38);
    var xB = Math.max(x1 - ((vB * hh) / 200) * (x1 - x0), meetX + 38);

    function car(ctx, x, dir, color) {
      ctx.save();
      ctx.translate(x, roadY + 20);
      ctx.scale(dir, 1);
      ctx.fillStyle = color;
      rr(ctx, -26, -16, 52, 24, 8);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-12, -16);
      ctx.lineTo(-4, -28);
      ctx.lineTo(12, -28);
      ctx.lineTo(18, -16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      rr(ctx, -8, -25, 12, 9, 3);
      ctx.fill();
      circle(ctx, -14, 10, 6, '#3C4652');
      circle(ctx, 14, 10, 6, '#3C4652');
      ctx.restore();
    }

    car(ctx, xA, 1, '#E8734A');
    car(ctx, xB, -1, '#4A7FE0');
    txt(ctx, '60 km/h', xA, roadY - 24, { size: 12, weight: 700, color: '#C26740', align: 'center' });
    txt(ctx, '40 km/h', xB, roadY - 52, { size: 12, weight: 700, color: '#3F6EC0', align: 'center' });

    /* 剩余距离 */
    var left = Math.max(0, 200 - (vA + vB) * hh);
    txt(ctx, '已过 ' + (hh === 2 ? 2 : hh.toFixed(1)) + ' 小时', 480, 150, { size: 13, weight: 700, color: '#24476B', align: 'center' });
    txt(ctx, '还剩 ' + (left === 0 ? 0 : left.toFixed(0)) + ' 千米', 480, 178, { size: 15, weight: 700, color: left > 0 ? '#C24A38' : '#2F7B54', align: 'center' });

    if (hh >= 2) {
      var ma = seg(t, 9, 10);
      circle(ctx, meetX, roadY + 24, 10, 'rgba(47,123,84,' + (0.8 * ma) + ')');
      txt(ctx, '相遇点', meetX, roadY + 74, { size: 12.5, weight: 700, color: '#2F7B54', align: 'center', alpha: ma });
    }

    if (t > 16) {
      card(ctx, 130, 420, 700, 100, 'rgba(255,255,255,.95)');
      txt(ctx, '相遇时间 ＝ 总路程 ÷ 速度和', 480, 452, { size: 16, weight: 700, color: '#24476B', align: 'center', alpha: seg(t, 16, 17) });
      txt(ctx, '＝ 200 ÷（60 ＋ 40）＝ 200 ÷ 100 ＝ 2（小时）', 480, 486, {
        size: 15, weight: 700, color: '#2F7B54', align: 'center', alpha: seg(t, 17.4, 18.4)
      });
    }
    if (t > 20) {
      txt(ctx, '相遇时，甲走了 60×2＝120 千米，乙走了 40×2＝80 千米', 480, 536, {
        size: 12, color: '#6284A0', align: 'center', alpha: seg(t, 20, 21)
      });
    }
  };

  /* ---------- 工程问题 ---------- */
  window.DRAW.workProblem = function (ctx, t, p) {
    bg(ctx, '#FBFCF6', '#EAF2E0');
    txt(ctx, '工程问题：把“总工程量”看作 1', 44, 56, { size: 21, weight: 700, color: '#3F6B2E' });
    txt(ctx, '谁快谁慢，用“每天做几分之几”来比', 44, 82, { size: 12.5, color: '#7A9660' });

    /* 甲、乙单独做的速度 */
    var barW = 520;
    txt(ctx, '甲单独做：6 天完成 → 每天 1/6', 80, 140, { size: 13.5, weight: 700, color: '#C26740', alpha: seg(t, 0.8, 1.6) });
    txt(ctx, '乙单独做：3 天完成 → 每天 1/3', 80, 210, { size: 13.5, weight: 700, color: '#3F6EC0', alpha: seg(t, 3, 3.8) });

    var sA = seg(t, 4.4, 5.4), sB = seg(t, 5.6, 6.6);
    if (sA > 0.01) {
      ctx.save();
      ctx.globalAlpha = sA;
      rr(ctx, 80, 154, barW, 26, 13);
      ctx.fillStyle = 'rgba(232,115,74,.16)';
      ctx.fill();
      rr(ctx, 80, 154, barW / 6, 26, 13);
      ctx.fillStyle = 'rgba(232,115,74,.85)';
      ctx.fill();
      txt(ctx, '1/6', 80 + barW / 6 + 14, 174, { size: 12, weight: 700, color: '#B0562E' });
      ctx.restore();
    }
    if (sB > 0.01) {
      ctx.save();
      ctx.globalAlpha = sB;
      rr(ctx, 80, 224, barW, 26, 13);
      ctx.fillStyle = 'rgba(74,127,224,.16)';
      ctx.fill();
      rr(ctx, 80, 224, barW / 3, 26, 13);
      ctx.fillStyle = 'rgba(74,127,224,.85)';
      ctx.fill();
      txt(ctx, '1/3', 80 + barW / 3 + 14, 244, { size: 12, weight: 700, color: '#3F6EC0' });
      ctx.restore();
    }

    /* 合做 */
    if (t > 8) {
      txt(ctx, '两人合做，每天完成：', 80, 292, { size: 13.5, weight: 700, color: '#3F6B2E', alpha: seg(t, 8, 8.8) });
      txt(ctx, '1/6 ＋ 1/3 ＝ 1/6 ＋ 2/6 ＝ 3/6 ＝ 1/2', 80, 326, {
        size: 17, weight: 700, color: '#2F7B54', alpha: seg(t, 8.8, 9.8)
      });
    }
    if (t > 11) {
      txt(ctx, '每天完成 1/2，几天能完成“1”？', 80, 366, { size: 13.5, weight: 700, color: '#3F6B2E', alpha: seg(t, 11, 11.8) });
      txt(ctx, '1 ÷ 1/2 ＝ 2（天）', 80, 400, { size: 19, weight: 700, color: '#2F7B54', alpha: seg(t, 11.8, 12.8) });
    }

    /* 合做进度条 */
    var pa = seg(t, 13.4, 20.4);
    if (pa > 0.01) {
      rr(ctx, 80, 430, barW, 34, 17);
      ctx.fillStyle = 'rgba(47,123,84,.14)';
      ctx.fill();
      var fillW = barW * clamp(pa, 0, 1);
      rr(ctx, 80, 430, fillW, 34, 17);
      var gr = ctx.createLinearGradient(80, 0, 80 + barW, 0);
      gr.addColorStop(0, 'rgba(232,115,74,.85)');
      gr.addColorStop(1, 'rgba(74,127,224,.85)');
      ctx.fillStyle = gr;
      ctx.fill();
      txt(ctx, '合做进度：第 ' + (pa >= 1 ? 2 : (pa * 2).toFixed(1)) + ' 天', 80, 512, { size: 12.5, color: '#3F6B2E' });
    }

    if (t > 21) {
      card(ctx, 620, 190, 320, 200, 'rgba(255,255,255,.95)');
      txt(ctx, '口诀', 648, 222, { size: 12, weight: 700, color: '#8CA36E' });
      txt(ctx, '总量看作 1', 648, 252, { size: 14.5, weight: 700, color: '#3F6B2E' });
      txt(ctx, '效率＝1÷时间', 648, 282, { size: 14.5, weight: 700, color: '#3F6B2E' });
      txt(ctx, '合作效率相加', 648, 312, { size: 14.5, weight: 700, color: '#2F7B54' });
      txt(ctx, '时间＝1÷效率和', 648, 342, { size: 14.5, weight: 700, color: '#2F7B54' });
    }
  };

  /* ---------- 可能性 ---------- */
  function hrand(i) {
    var x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  window.DRAW.probability = function (ctx, t, p) {
    bg(ctx, '#FFF9FD', '#F3E6F2');
    txt(ctx, '可能性：一定、可能、不可能', 44, 56, { size: 21, weight: 700, color: '#6B2E56' });
    txt(ctx, '数量多的，摸到的可能性就大', 44, 82, { size: 12.5, color: '#A07594' });

    var red = 5, blue = 2, total = red + blue;

    /* 袋子 */
    ctx.save();
    ctx.fillStyle = 'rgba(190,150,180,.3)';
    ctx.beginPath();
    ctx.moveTo(96, 190);
    ctx.quadraticCurveTo(70, 300, 110, 380);
    ctx.lineTo(250, 380);
    ctx.quadraticCurveTo(290, 300, 264, 190);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,105,135,.6)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '袋子里：红 5 个，蓝 2 个', 180, 168, { size: 12.5, weight: 700, color: '#6B2E56', align: 'center' });

    var i;
    for (i = 0; i < red; i++) {
      circle(ctx, 130 + (i % 3) * 34, 240 + Math.floor(i / 3) * 34, 13, 'rgba(228,87,61,.9)');
    }
    for (i = 0; i < blue; i++) {
      circle(ctx, 140 + i * 34, 320, 13, 'rgba(74,127,224,.9)');
    }

    /* 摸球记录 */
    var draws = 20;
    var redHit = 0, blueHit = 0;
    for (i = 0; i < draws; i++) {
      var st = 2 + i * 0.36;
      if (t < st) break;
      var r = hrand(i + 3);
      var isRed = r < red / total;
      if (isRed) redHit++; else blueHit++;
      var col = isRed ? 'rgba(228,87,61,.95)' : 'rgba(74,127,224,.95)';
      var dx = 400 + (i % 10) * 46;
      var dy = 200 + Math.floor(i / 10) * 42;
      var ap = seg(t, st, st + 0.28);
      ctx.save();
      ctx.globalAlpha = ap;
      circle(ctx, dx, dy, 12, col);
      ctx.restore();
    }
    txt(ctx, '摸 20 次的结果', 400, 168, { size: 12, color: '#A07594', alpha: seg(t, 2, 2.6) });

    /* 统计 */
    if (t > 11) {
      var rr1 = redHit / draws, rr2 = blueHit / draws;
      txt(ctx, '红 ' + redHit + ' 次', 400, 300, { size: 13, weight: 700, color: '#C24A38', alpha: seg(t, 11, 11.8) });
      txt(ctx, '蓝 ' + blueHit + ' 次', 520, 300, { size: 13, weight: 700, color: '#3F6EC0', alpha: seg(t, 11.4, 12.2) });
      txt(ctx, '红占 ' + Math.round(rr1 * 100) + '%　蓝占 ' + Math.round(rr2 * 100) + '%', 400, 330, {
        size: 12, color: '#6B2E56', alpha: seg(t, 12, 12.8)
      });
      txt(ctx, '理论：5/7 ≈ 71%，2/7 ≈ 29%', 400, 358, { size: 11.5, color: '#A07594', alpha: seg(t, 13, 13.8) });
    }

    /* 三个判断 */
    if (t > 14.5) {
      var items = [
        ['一定', '太阳从东边升起', 'rgba(47,123,84,.9)', '#2F7B54', 15],
        ['可能', '明天会下雨', 'rgba(200,150,40,.9)', '#B8862A', 17],
        ['不可能', '太阳从西边升起', 'rgba(194,74,56,.9)', '#C24A38', 19]
      ];
      for (var k = 0; k < 3; k++) {
        var it = items[k];
        var ap2 = seg(t, it[4], it[4] + 0.9);
        if (ap2 <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = ap2;
        rr(ctx, 90 + k * 290, 430, 270, 78, 14);
        ctx.fillStyle = 'rgba(255,255,255,.94)';
        ctx.fill();
        ctx.strokeStyle = it[2];
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        txt(ctx, it[0], 112 + k * 290, 462, { size: 15, weight: 700, color: it[3], alpha: ap2 });
        txt(ctx, it[1], 112 + k * 290, 490, { size: 11.5, color: '#8A6A80', alpha: ap2 });
      }
    }
    if (t > 22.5) {
      txt(ctx, '数量越多，可能性越大；一定＝100%，不可能＝0%', 480, 528, {
        size: 12, weight: 700, color: '#6B2E56', align: 'center', alpha: seg(t, 22.5, 23.5)
      });
    }
  };

})();