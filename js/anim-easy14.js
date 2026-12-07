/* 小学科学：光与影子 / 力与运动 / 天气与季节 / 岩石与土壤 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function chip2(ctx, s, x, y, w, h, fill, border, color, size, alpha) {
    if (alpha == null) alpha = 1;
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    rr(ctx, x, y, w, h, 8);
    ctx.fillStyle = fill;
    ctx.fill();
    if (border) { ctx.strokeStyle = border; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
    txt(ctx, s, x + w / 2, y + h / 2 + size * 0.36, { size: size, weight: 700, color: color, align: 'center', alpha: alpha });
  }

  /* ---------- 1. 光与影子 ---------- */
  window.DRAW.lightShadow = function (ctx, t, p) {
    bg(ctx, '#FBFDFF', '#E6F0F8');
    txt(ctx, '光和影子：影子总在背光的一侧', 44, 56, { size: 21, weight: 700, color: '#24506B' });
    txt(ctx, '拖动“太阳位置”，看看影子怎么变', 44, 82, { size: 12.5, color: '#6284A0' });

    var ang = clamp(p.ang == null ? 140 : p.ang, 20, 160) * Math.PI / 180;
    var cx = 330, baseY = 400;

    /* 地面 */
    line(ctx, 30, baseY, 600, baseY, '#C9B48E', 6);
    ctx.save();
    ctx.fillStyle = 'rgba(210,190,160,.4)';
    ctx.fillRect(30, baseY, 570, 26);
    ctx.restore();

    /* 太阳轨迹 */
    ctx.save();
    ctx.setLineDash([4, 7]);
    ctx.strokeStyle = 'rgba(235,180,90,.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, baseY, 300, Math.PI, TAU);
    ctx.stroke();
    ctx.restore();

    /* 影子：先画，树压在上面 */
    var dir = -Math.cos(ang);
    var low = 1 - Math.sin(ang);
    var len = 80 + low * 280;
    var shA = seg(t, 3.4, 4.4);
    if (shA > 0.01) {
      ctx.save();
      ctx.globalAlpha = shA;
      poly(ctx, [
        [cx - 13, baseY], [cx + 13, baseY],
        [cx + dir * len, baseY - 4], [cx + dir * (len + 26), baseY]
      ], 'rgba(45,70,95,.22)');
      ctx.restore();
      txt(ctx, '影子', cx + dir * len * 0.55, baseY + 42, {
        size: 12, weight: 700, color: '#5A7A90', align: 'center', alpha: shA
      });
    }

    /* 树 */
    ctx.save();
    ctx.fillStyle = 'rgba(140,100,70,.95)';
    rr(ctx, cx - 9, baseY - 78, 18, 78, 5);
    ctx.fill();
    circle(ctx, cx, baseY - 122, 44, 'rgba(105,180,110,.92)');
    circle(ctx, cx - 34, baseY - 96, 26, 'rgba(105,180,110,.88)');
    circle(ctx, cx + 34, baseY - 96, 26, 'rgba(105,180,110,.88)');
    ctx.restore();
    txt(ctx, '物体', cx, baseY - 182, { size: 12, weight: 700, color: '#4A7A5A', align: 'center', alpha: seg(t, 2, 2.8) });

    /* 太阳 */
    var sx = cx + 300 * Math.cos(ang), sy = baseY - 300 * Math.sin(ang);
    var sunA = seg(t, 1, 2);
    ctx.save();
    ctx.globalAlpha = sunA;
    circle(ctx, sx, sy, 22, 'rgba(250,205,110,.95)');
    for (var k = 0; k < 8; k++) {
      var aa = (k / 8) * TAU + t * 0.4;
      line(ctx, sx + Math.cos(aa) * 30, sy + Math.sin(aa) * 30,
        sx + Math.cos(aa) * 40, sy + Math.sin(aa) * 40, 'rgba(235,170,70,.85)', 3);
    }
    ctx.restore();
    txt(ctx, '光源', sx, sy - 40, { size: 12, weight: 700, color: '#C98A2A', align: 'center', alpha: sunA });

    /* 光线 */
    if (t > 5 && t < 9.5) {
      ctx.save();
      ctx.globalAlpha = seg(t, 5, 6) * (1 - seg(t, 8.5, 9.5));
      ctx.setLineDash([6, 6]);
      line(ctx, sx, sy, cx, baseY - 130, 'rgba(240,190,90,.9)', 2);
      ctx.restore();
      txt(ctx, '光沿直线传播', 240, 210, { size: 12, weight: 700, color: '#C98A2A', alpha: seg(t, 5.6, 6.4) * (1 - seg(t, 8.5, 9.5)) });
    }

    /* 滑杆提示 */
    txt(ctx, '太阳位置（可拖）：' + Math.round(clamp(p.ang == null ? 140 : p.ang, 20, 160)) + '°', 40, 470, {
      size: 12, weight: 700, color: '#6284A0', alpha: seg(t, 6, 6.8)
    });
    line(ctx, 40, 482, 320, 482, 'rgba(140,165,190,.55)', 6);
    var sv = (clamp(p.ang == null ? 140 : p.ang, 20, 160) - 20) / 140;
    line(ctx, 40, 482, 40 + 280 * sv, 482, 'rgba(240,170,80,.9)', 6);
    circle(ctx, 40 + 280 * sv, 482, 9, '#FFFFFF', 'rgba(194,103,64,.9)', 3);

    /* 规则 */
    if (t > 10) {
      card(ctx, 620, 120, 320, 268, 'rgba(255,255,255,.95)');
      txt(ctx, '影子的三条规律', 644, 152, { size: 13.5, weight: 700, color: '#24506B', alpha: seg(t, 10, 10.8) });
      var rules = [
        '① 影子在背光的一侧：', '　　光从左来，影子往右。',
        '② 光越斜，影子越长；', '　　光越接近头顶，影子越短。',
        '③ 影子和物体形状相似，', '　　方向正好相反。'
      ];
      rules.forEach(function (r, i) {
        txt(ctx, r, 644, 186 + i * 30, {
          size: 12.5, weight: i === 0 || i === 2 || i === 4 ? 700 : 400,
          color: i % 2 ? '#8A7A6A' : '#3F6E8C', alpha: seg(t, 10.6 + i * 0.55, 11.4 + i * 0.55)
        });
      });
    }
    if (t > 20) {
      txt(ctx, '生活中的例子：早晨和傍晚影子长，中午影子短', 620, 420, {
        size: 12, color: '#6284A0', alpha: seg(t, 20, 20.8)
      });
    }
    if (t > 23) {
      txt(ctx, '口诀：影随光动，背光而生，光斜影长', 480, 528, {
        size: 13, weight: 700, color: '#24506B', align: 'center', alpha: seg(t, 23, 23.8)
      });
    }
  };

  /* ---------- 2. 力与运动初步 ---------- */
  window.DRAW.forceMotion = function (ctx, t, p) {
    bg(ctx, '#FFFBF5', '#F8EADC');
    txt(ctx, '力与运动：力能改变物体的运动状态', 44, 56, { size: 21, weight: 700, color: '#8A5322' });
    txt(ctx, '动起来、停下来、变快变慢、拐弯，都靠“力”', 44, 82, { size: 12.5, color: '#A8895F' });

    var F = clamp(p.F == null ? 40 : p.F, 20, 80);
    var baseY = 400;
    /* 地面 */
    line(ctx, 40, baseY, 600, baseY, '#C9A976', 6);
    ctx.save();
    ctx.fillStyle = 'rgba(215,195,165,.4)';
    ctx.fillRect(40, baseY, 560, 26);
    ctx.restore();

    /* 木箱 */
    var move = ease(seg(t, 4, 16));
    var back = ease(seg(t, 16, 20));
    var bx = 150 + move * (1 - back) * 330;
    ctx.save();
    rr(ctx, bx, baseY - 66, 92, 62, 8);
    ctx.fillStyle = '#D9A05B';
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,95,45,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    txt(ctx, '木箱', bx + 46, baseY - 30, { size: 12, weight: 700, color: '#7A4E1E', align: 'center' });

    /* 推力 */
    var fA = seg(t, 2.4, 3.4);
    if (fA > 0.01) {
      arrow(ctx, bx - 30 - F, baseY - 36, bx - 26, baseY - 36, '#C24A38', 4, 13);
      txt(ctx, '推力 F ＝ ' + F + ' N', bx - 34 - F, baseY - 54, { size: 12, weight: 700, color: '#C24A38' });
    }
    /* 摩擦力 */
    var frA = move > 0.02 ? seg(t, 6, 7) : 0;
    if (frA > 0.01) {
      arrow(ctx, bx + 96 + 44, baseY - 12, bx + 96, baseY - 12, '#2F7B54', 3, 10);
      txt(ctx, '摩擦力', bx + 118, baseY - 24, { size: 11, color: '#2F7B54', align: 'center', alpha: frA });
    }

    /* 速度条 */
    var sp = move * (1 - back);
    txt(ctx, '速度', 60, 120, { size: 12.5, weight: 700, color: '#8A5322', alpha: seg(t, 5, 5.8) });
    rr(ctx, 60, 130, 220, 18, 9);
    ctx.fillStyle = 'rgba(215,195,165,.5)';
    ctx.fill();
    rr(ctx, 60, 130, 220 * sp, 18, 9);
    ctx.fillStyle = 'rgba(232,115,74,.85)';
    ctx.fill();
    txt(ctx, Math.round(sp * 100) + '%', 296, 145, { size: 12, weight: 700, color: '#C24A38' });

    var ph1 = seg(t, 8, 9) * (1 - seg(t, 13, 14));
    if (ph1 > 0.01) txt(ctx, '力越来越大，箱子越来越快', 60, 172, { size: 12, color: '#B0562E', alpha: ph1 });
    var ph2 = seg(t, 16.4, 17.4);
    if (ph2 > 0.01) txt(ctx, '撤去推力，摩擦力让它慢慢停下', 60, 172, { size: 12, color: '#2F7B54', alpha: ph2 });

    /* 结论卡 */
    if (t > 12) {
      card(ctx, 620, 120, 320, 300, 'rgba(255,255,255,.95)');
      txt(ctx, '力的三要素与作用', 644, 152, { size: 13.5, weight: 700, color: '#8A5322', alpha: seg(t, 12, 12.8) });
      var rules = [
        '① 力能让物体动起来、', '　　也能让它停下来。',
        '② 力能改变运动的快慢', '　　和方向。',
        '③ 力有三要素：大小、', '　　方向、作用点。'
      ];
      rules.forEach(function (r, i) {
        txt(ctx, r, 644, 186 + i * 28, {
          size: 12.5, weight: i % 2 ? 400 : 700,
          color: i % 2 ? '#8A7A6A' : '#3F6E8C', alpha: seg(t, 12.6 + i * 0.5, 13.4 + i * 0.5)
        });
      });
      txt(ctx, '常见的力：推力、拉力、', 644, 366, { size: 12, weight: 700, color: '#B0562E', alpha: seg(t, 15.6, 16.4) });
      txt(ctx, '摩擦力、重力、弹力', 644, 392, { size: 12, weight: 700, color: '#B0562E', alpha: seg(t, 16, 16.8) });
    }

    if (t > 23) {
      txt(ctx, '口诀：力变状态，快慢方向；三要素记大小、方向、作用点', 480, 528, {
        size: 12.5, weight: 700, color: '#8A5322', align: 'center', alpha: seg(t, 23, 23.8)
      });
    }
  };

  /* ---------- 3. 天气与季节 ---------- */
  window.DRAW.weatherSeason = function (ctx, t, p) {
    bg(ctx, '#F9FCFF', '#E4EFF8');
    txt(ctx, '天气与季节：晴天雨天，春夏秋冬', 44, 56, { size: 21, weight: 700, color: '#24476B' });
    txt(ctx, '天气是“今天怎么样”，季节是“一年分四段”', 44, 82, { size: 12.5, color: '#6284A0' });

    /* 天气卡 */
    var WTH = [
      ['晴', 'sunny', function (x, y) {
        circle(ctx, x, y, 20, 'rgba(250,205,110,.95)');
        for (var k = 0; k < 8; k++) {
          var aa = (k / 8) * TAU + t * 0.5;
          line(ctx, x + Math.cos(aa) * 27, y + Math.sin(aa) * 27, x + Math.cos(aa) * 36, y + Math.sin(aa) * 36, 'rgba(235,170,70,.8)', 2.5);
        }
      }],
      ['多云', 'cloudy', function (x, y) {
        circle(ctx, x - 14, y + 4, 15, 'rgba(178,196,214,.95)');
        circle(ctx, x + 6, y - 2, 19, 'rgba(178,196,214,.95)');
        circle(ctx, x + 24, y + 6, 13, 'rgba(178,196,214,.95)');
        rr(ctx, x - 26, y + 4, 62, 16, 8);
        ctx.fillStyle = 'rgba(178,196,214,.95)';
        ctx.fill();
      }],
      ['雨', 'rainy', function (x, y) {
        circle(ctx, x - 12, y - 8, 14, 'rgba(180,195,210,.95)');
        circle(ctx, x + 8, y - 10, 17, 'rgba(180,195,210,.95)');
        rr(ctx, x - 24, y - 8, 56, 14, 7);
        ctx.fillStyle = 'rgba(180,195,210,.95)';
        ctx.fill();
        for (var k = 0; k < 3; k++) {
          var rx = x - 14 + k * 16;
          line(ctx, rx, y + 12, rx - 5, y + 30 + Math.sin(t * 6 + k) * 3, 'rgba(90,140,200,.85)', 2.5);
        }
      }],
      ['雪', 'snowy', function (x, y) {
        circle(ctx, x - 12, y - 8, 14, 'rgba(205,220,235,.95)');
        circle(ctx, x + 8, y - 10, 17, 'rgba(205,220,235,.95)');
        rr(ctx, x - 24, y - 8, 56, 14, 7);
        ctx.fillStyle = 'rgba(205,220,235,.95)';
        ctx.fill();
        for (var k = 0; k < 3; k++) {
          var sx2 = x - 14 + k * 16;
          var sy2 = y + 18 + ((t * 26 + k * 30) % 22);
          for (var j = 0; j < 3; j++) {
            var aa = j * Math.PI / 3;
            line(ctx, sx2 - Math.cos(aa) * 5, sy2 - Math.sin(aa) * 5, sx2 + Math.cos(aa) * 5, sy2 + Math.sin(aa) * 5, 'rgba(120,160,200,.9)', 1.6);
          }
        }
      }],
      ['风', 'windy', function (x, y) {
        for (var k = 0; k < 3; k++) {
          var yy = y - 14 + k * 14;
          var off = Math.sin(t * 3 + k) * 6;
          ctx.strokeStyle = 'rgba(120,160,190,.9)';
          ctx.lineWidth = 3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x - 26 + off, yy);
          ctx.quadraticCurveTo(x + 4 + off, yy - 6, x + 22 + off, yy);
          ctx.stroke();
        }
      }]
    ];
    WTH.forEach(function (w, i) {
      var ap = seg(t, 1 + i * 1.1, 1.8 + i * 1.1);
      if (ap <= 0.01) return;
      var x = 62 + i * 172;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, x, 106, 150, 128, 14);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(140,175,200,.5)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      w[2](x + 75, 150);
      txt(ctx, w[1], x + 75, 200, { size: 13.5, weight: 700, color: '#3F6E8C', align: 'center', alpha: ap });
      txt(ctx, w[0], x + 75, 222, { size: 12, color: '#8A9BB0', align: 'center', alpha: ap });
    });

    /* 季节轮盘 */
    var cx = 250, cy = 388, R = 84;
    var seasons = [
      ['春', 'rgba(120,190,120,.95)', '天气转暖，发芽开花', -Math.PI / 2],
      ['夏', 'rgba(226,120,90,.95)', '炎热多雨，生长最快', 0],
      ['秋', 'rgba(230,170,90,.95)', '凉爽干燥，收获落叶', Math.PI / 2],
      ['冬', 'rgba(120,150,200,.95)', '寒冷，有的地方下雪', Math.PI]
    ];
    var ringA = seg(t, 10, 11);
    if (ringA > 0.01) {
      var idx = clamp(Math.floor((t - 12) / 3), 0, 3);
      seasons.forEach(function (s, i) {
        var on = i === idx && t >= 12;
        var a0 = s[3] - Math.PI * 0.5 + 0.06;
        var a1 = s[3] + Math.PI * 0.5 - 0.06;
        ctx.save();
        ctx.globalAlpha = ringA;
        ctx.beginPath();
        ctx.arc(cx, cy, R, a0, a1);
        ctx.strokeStyle = s[1];
        ctx.lineWidth = on ? 30 : 22;
        ctx.stroke();
        ctx.restore();
        var lx = cx + Math.cos(s[3]) * (R - 0);
        var ly = cy + Math.sin(s[3]) * (R - 0);
        txt(ctx, s[0], lx, ly + 7, { size: 17, weight: 700, color: '#FFFFFF', align: 'center', alpha: ringA });
      });
      txt(ctx, '一年四季', cx, cy + 6, { size: 14, weight: 700, color: '#24476B', align: 'center', alpha: ringA });

      /* 当前季节说明 */
      if (t >= 12) {
        var s2 = seasons[idx];
        txt(ctx, s2[0] + '季：' + s2[2], 470, 306, {
          size: 14, weight: 700, color: '#24476B', alpha: seg(t, 12 + idx * 3, 12.4 + idx * 3)
        });
      }
    }

    /* 四季列表 */
    if (t > 12) {
      seasons.forEach(function (s, i) {
        var ap = seg(t, 12.6 + i * 1.1, 13.4 + i * 1.1);
        if (ap <= 0.01) return;
        var y = 336 + i * 42;
        ctx.save();
        ctx.globalAlpha = ap;
        circle(ctx, 492, y - 5, 9, s[1]);
        ctx.restore();
        txt(ctx, s[0] + '季', 512, y, { size: 14, weight: 700, color: '#24476B', alpha: ap });
        txt(ctx, s[2], 566, y, { size: 13, color: '#6284A0', alpha: ap });
      });
    }

    if (t > 24) {
      txt(ctx, '口诀：春生夏长，秋收冬藏', 480, 528, {
        size: 13.5, weight: 700, color: '#24476B', align: 'center', alpha: seg(t, 24, 24.8)
      });
    }
  };

  /* ---------- 4. 岩石与土壤 ---------- */
  window.DRAW.rockSoil = function (ctx, t, p) {
    bg(ctx, '#FFFCF6', '#EFE7D8');
    txt(ctx, '岩石与土壤：土壤是岩石“变”来的', 44, 56, { size: 21, weight: 700, color: '#6B4A1E' });
    txt(ctx, '一层一层往下看：表土、下层土、碎石、基岩', 44, 82, { size: 12.5, color: '#9A8360' });

    /* 土壤剖面 */
    var sx = 90, sw = 330, sy = 140, sh = 330;
    var layers = [
      ['表土层', '腐殖质多，又黑又肥', 0, 82, 'rgba(96,66,42,.95)'],
      ['下层土', '黏土和砂粒混合', 82, 92, 'rgba(150,110,70,.92)'],
      ['碎石层', '小石块越来越多', 174, 66, 'rgba(165,155,145,.95)'],
      ['基岩', '坚硬的大块岩石', 240, 90, 'rgba(120,120,128,.96)']
    ];
    layers.forEach(function (L, i) {
      var ap = seg(t, 1 + i * 2.4, 1.8 + i * 2.4);
      if (ap <= 0.01) return;
      ctx.save();
      ctx.globalAlpha = ap;
      rr(ctx, sx, sy + L[2], sw, L[3], i === 0 ? 10 : 0);
      ctx.fillStyle = L[4];
      ctx.fill();
      ctx.restore();
      txt(ctx, L[0], sx + 18, sy + L[2] + 28, { size: 14, weight: 700, color: '#FFF6EA', alpha: ap });
      txt(ctx, L[1], sx + 18, sy + L[2] + 50, { size: 10.5, color: 'rgba(255,246,234,.85)', alpha: ap });
      if (i === 2) {
        for (var k = 0; k < 8; k++) {
          var stx = sx + 150 + (k % 4) * 44, sty = sy + L[2] + 16 + Math.floor(k / 4) * 30;
          circle(ctx, stx, sty, 8 + rnd(k) * 5, 'rgba(235,230,220,.8)', 'rgba(120,110,100,.5)', 1.2);
        }
      }
      if (i === 3) {
        for (var m = 0; m < 4; m++) {
          var rx = sx + 150 + m * 48, ry = sy + L[2] + 46;
          poly(ctx, [[rx, ry - 14], [rx + 22, ry - 6], [rx + 14, ry + 14], [rx - 10, ry + 10]],
            'rgba(150,150,158,.95)', 'rgba(90,90,98,.7)', 1.5);
        }
      }
    });

    /* 地上的植物 */
    var plantA = seg(t, 0.6, 1.4);
    if (plantA > 0.01) {
      ctx.save();
      ctx.globalAlpha = plantA;
      ctx.strokeStyle = '#5FA85B';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx + 60, sy);
      ctx.quadraticCurveTo(sx + 52, sy - 22, sx + 66, sy - 34);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx + 84, sy);
      ctx.quadraticCurveTo(sx + 90, sy - 18, sx + 78, sy - 30);
      ctx.stroke();
      circle(ctx, sx + 72, sy - 44, 9, 'rgba(245,180,120,.95)', 'rgba(200,120,60,.6)', 1.5);
      circle(ctx, sx + 72, sy - 44, 3.5, 'rgba(255,240,200,.95)');
      /* 根须 */
      ctx.strokeStyle = 'rgba(230,205,175,.6)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx + 66, sy + 6);
      ctx.lineTo(sx + 58, sy + 34);
      ctx.moveTo(sx + 66, sy + 6);
      ctx.lineTo(sx + 74, sy + 30);
      ctx.stroke();
      ctx.restore();
      txt(ctx, '植物在表土里扎根', sx + 130, sy - 16, { size: 11, color: '#4A7A5A', alpha: plantA });
    }

    /* 岩石 → 土壤 */
    if (t > 11) {
      txt(ctx, '土壤是怎么来的？', 500, 130, { size: 14, weight: 700, color: '#6B4A1E', alpha: seg(t, 11, 11.8) });
      var steps = [
        ['岩石', '大块石头', 150],
        ['碎石', '日晒雨淋，风化变小', 262],
        ['土壤', '碎石 ＋ 腐殖质 ＝ 土壤', 374]
      ];
      steps.forEach(function (st, i) {
        var ap = seg(t, 11.6 + i * 3.2, 12.4 + i * 3.2);
        if (ap <= 0.01) return;
        chip2(ctx, st[0], 500, st[2], 150, 62,
          i === 2 ? 'rgba(96,66,42,.2)' : 'rgba(150,150,158,.16)',
          i === 2 ? 'rgba(96,66,42,.75)' : 'rgba(120,120,128,.7)',
          i === 2 ? '#5A3A18' : '#4A4A52', 17, ap);
        txt(ctx, st[1], 676, st[2] + 38, { size: 12, color: '#8A7458', alpha: seg(t, 12.2 + i * 3.2, 13 + i * 3.2) });
        if (i < 2) {
          arrow(ctx, 575, st[2] + 70, 575, st[2] + 104, 'rgba(150,120,90,.85)', 4, 12);
          txt(ctx, i === 0 ? '风化' : '＋腐殖质', 596, st[2] + 94, {
            size: 11.5, weight: 700, color: '#B07A2A', alpha: seg(t, 12.6 + i * 3.2, 13.4 + i * 3.2)
          });
        }
      });
    }

    if (t > 22.5) {
      txt(ctx, '口诀：日晒雨淋岩石碎，混上腐殖质成土', 480, 528, {
        size: 13, weight: 700, color: '#6B4A1E', align: 'center', alpha: seg(t, 22.5, 23.3)
      });
    }
  };

})();