/* 小学篇新增：拼音四声 / Magic E 自然拼读 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line;
  var card = A.card, circle = A.circle;

  /* ---------- 拼音四声 ---------- */
  var TONES = [
    { py: 'mā', ch: '妈', mean: '妈妈', name: '一声 · 阴平', color: '#E8734A' },
    { py: 'má', ch: '麻', mean: '麻绳', name: '二声 · 阳平', color: '#3FA37C' },
    { py: 'mǎ', ch: '马', mean: '骑马', name: '三声 · 上声', color: '#4A7FE0' },
    { py: 'mà', ch: '骂', mean: '骂人', name: '四声 · 去声', color: '#8A6FD1' }
  ];

  function tonePath(i) {
    if (i === 0) return [[560, 178], [882, 178]];
    if (i === 1) return [[560, 330], [882, 184]];
    if (i === 2) return [[560, 250], [626, 342], [712, 350], [882, 232]];
    return [[560, 178], [882, 348]];
  }

  function pathPoint(pts, pr) {
    var segs = [], total = 0;
    for (var i = 0; i < pts.length - 1; i++) {
      var d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      segs.push(d);
      total += d;
    }
    var target = pr * total;
    for (var j = 0; j < segs.length; j++) {
      if (target <= segs[j] || j === segs.length - 1) {
        var k = segs[j] ? target / segs[j] : 0;
        return [
          lerp(pts[j][0], pts[j + 1][0], k),
          lerp(pts[j][1], pts[j + 1][1], k)
        ];
      }
      target -= segs[j];
    }
    return pts[0];
  }

  window.DRAW.tone = function (ctx, t, p) {
    bg(ctx, '#FFFBF4', '#FFE8D3');
    var idx = clamp(Math.round(p.tone == null ? 1 : p.tone), 1, 4) - 1;
    var T = TONES[idx];

    txt(ctx, '拼音四声：同一个音节，四种高低走势', 46, 64, { size: 22, weight: 700, color: '#8A4E2E' });
    txt(ctx, '声调不同，意思就可能完全不同', 46, 92, { size: 13, color: '#A98164' });

    // 左侧大字号展示
    txt(ctx, T.name, 270, 190, { size: 14, color: '#A98164', align: 'center' });
    ctx.save();
    ctx.shadowColor = T.color + '55';
    ctx.shadowBlur = 26;
    txt(ctx, T.py, 270, 306, {
      size: 108, weight: 700, align: 'center', color: T.color,
      font: '"Georgia","Times New Roman",serif'
    });
    ctx.restore();
    txt(ctx, T.ch, 270, 400, { size: 66, weight: 700, color: '#3A322C', align: 'center' });
    txt(ctx, T.mean, 270, 436, { size: 13, color: '#9A8F82', align: 'center' });

    // 右侧音高图
    card(ctx, 512, 118, 396, 306);
    txt(ctx, '音高', 540, 150, { size: 12, color: '#A08B78' });

    for (var g = 0; g < 5; g++) {
      var gy = 172 + g * 46;
      line(ctx, 566, gy, 878, gy, 'rgba(160,140,120,.16)', 1, [3, 6]);
      txt(ctx, String(5 - g), 554, gy + 4, { size: 10, color: 'rgba(160,140,120,.65)', align: 'right' });
    }

    for (var i = 0; i < 4; i++) {
      var pts = tonePath(i);
      ctx.save();
      ctx.lineWidth = i === idx ? 4.5 : 2;
      ctx.strokeStyle = i === idx ? TONES[i].color : 'rgba(160,140,120,.24)';
      if (i !== idx) ctx.setLineDash([5, 7]);
      if (i === idx) { ctx.shadowColor = TONES[i].color; ctx.shadowBlur = 12; }
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (var q = 0; q < pts.length; q++) {
        if (q === 0) ctx.moveTo(pts[q][0], pts[q][1]);
        else ctx.lineTo(pts[q][0], pts[q][1]);
      }
      ctx.stroke();
      ctx.restore();

      txt(ctx, ['①', '②', '③', '④'][i], pts[0][0] - 6, pts[0][1] + 6, {
        size: 13, weight: 700, align: 'right',
        color: i === idx ? TONES[i].color : 'rgba(160,140,120,.45)'
      });
    }

    // 沿当前声调滑动的小圆点
    var pr = ((t * 0.75) % 1 + 1) % 1;
    var dot = pathPoint(tonePath(idx), pr);
    ctx.save();
    ctx.shadowColor = T.color;
    ctx.shadowBlur = 16;
    circle(ctx, dot[0], dot[1], 8, '#FFFFFF', T.color, 4);
    ctx.restore();
    txt(ctx, T.py, dot[0] + 2, dot[1] - 16, { size: 14, weight: 700, color: T.color, align: 'center' });

    // 底部四个声调卡
    for (var c = 0; c < 4; c++) {
      var cx = 44 + c * 218;
      var on = c === idx;
      rr(ctx, cx, 450, 200, 66, 14);
      ctx.fillStyle = on ? '#FFFDF9' : 'rgba(255,255,255,.45)';
      ctx.fill();
      ctx.strokeStyle = on ? TONES[c].color + '99' : 'rgba(200,180,160,.35)';
      ctx.lineWidth = on ? 2 : 1;
      ctx.stroke();

      txt(ctx, TONES[c].py, cx + 20, 493, {
        size: 24, weight: 700, color: on ? TONES[c].color : '#8A7A6A',
        font: '"Georgia","Times New Roman",serif'
      });
      txt(ctx, TONES[c].ch, cx + 128, 494, {
        size: 26, weight: 700, color: on ? '#3A322C' : '#9A8F82', align: 'center'
      });
      txt(ctx, ['一声', '二声', '三声', '四声'][c], cx + 176, 493, {
        size: 11, color: on ? TONES[c].color : 'rgba(160,140,120,.6)', align: 'center'
      });
    }
  };

  /* ---------- Magic E 自然拼读 ---------- */
  var PAIRS = [
    { base: 'kit', long: 'kite', shortS: '/ɪ/', longS: '/aɪ/', mean: 'kit 工具箱 → kite 风筝' },
    { base: 'hop', long: 'hope', shortS: '/ɒ/', longS: '/oʊ/', mean: 'hop 跳 → hope 希望' },
    { base: 'cub', long: 'cube', shortS: '/ʌ/', longS: '/juː/', mean: 'cub 幼崽 → cube 立方体' }
  ];

  window.DRAW.magice = function (ctx, t, p) {
    bg(ctx, '#F7FBFF', '#E4EFFB');

    txt(ctx, 'Magic E：词尾的 e 让元音“变身”', 46, 64, { size: 22, weight: 700, color: '#25506F' });
    txt(ctx, '辅音 + 元音 + 辅音 + e，元音读字母本音，e 本身不发音', 46, 92, { size: 13, color: '#6B8AA0' });

    var pi = clamp(Math.round(p.pair == null ? 1 : p.pair), 1, 3) - 1;
    var P = PAIRS[pi];
    var local = clamp(t - pi * 8, 0, 8);
    var eA = ease(seg(local, 1.8, 3.6));
    var glow = ease(seg(local, 3.0, 4.2));

    // 右侧规则卡
    card(ctx, 600, 118, 312, 230);
    txt(ctx, 'Magic E 魔法 e', 624, 154, { size: 17, weight: 700, color: '#C26740' });
    txt(ctx, '① 单词末尾加上 e', 624, 190, { size: 13, color: '#6B6157' });
    txt(ctx, '② 前面的元音读字母本音', 624, 218, { size: 13, color: '#6B6157' });
    txt(ctx, '③ 单词变长，意思也变了', 624, 246, { size: 13, color: '#6B6157' });
    txt(ctx, P.base + '  →  ' + P.long, 624, 296, { size: 21, weight: 700, color: '#2F8F7A' });
    txt(ctx, '对比着读，长短音就分清了', 624, 324, { size: 11.5, color: '#8FA3B5' });

    // 字母块
    var startX = 112, step = 88, top = 262, tw = 78, th = 96;
    var eTarget = startX + 3 * step;

    // e 的虚线占位
    if (eA < 0.98) {
      ctx.save();
      ctx.globalAlpha = 0.3 * (1 - eA);
      rr(ctx, eTarget, top, tw, th, 16);
      ctx.setLineDash([7, 6]);
      ctx.strokeStyle = '#E8734A';
      ctx.lineWidth = 2;
      ctx.stroke();
      txt(ctx, 'e', eTarget + tw / 2, top + th / 2 + 2, {
        size: 34, color: '#E8734A', align: 'center', baseline: 'middle'
      });
      ctx.restore();
    }

    for (var i = 0; i < 3; i++) {
      var x = startX + i * step;
      var isVowel = i === 1;
      var hot = isVowel ? glow : 0;
      ctx.save();
      ctx.shadowColor = hot > 0.3 ? 'rgba(232,115,74,.4)' : 'rgba(120,150,190,.2)';
      ctx.shadowBlur = hot > 0.3 ? 22 : 12;
      ctx.shadowOffsetY = 6;
      rr(ctx, x, top, tw, th, 16);
      ctx.fillStyle = isVowel && hot > 0.3 ? '#FFF3E9' : '#FFFFFF';
      ctx.fill();
      ctx.restore();
      rr(ctx, x, top, tw, th, 16);
      ctx.strokeStyle = isVowel && hot > 0.3 ? '#E8734A' : 'rgba(150,180,205,.5)';
      ctx.lineWidth = isVowel && hot > 0.3 ? 2.5 : 1.5;
      ctx.stroke();

      var letter = P.base[i];
      txt(ctx, letter, x + tw / 2, top + th / 2 + 2, {
        size: 46, weight: 600, color: isVowel && hot > 0.3 ? '#C26740' : '#25455F',
        align: 'center', baseline: 'middle', font: '"Georgia","Times New Roman",serif'
      });
    }

    // 飞进来的 e
    if (eA > 0.01) {
      var ex = lerp(520, eTarget, eA);
      var ey = lerp(186, top, eA);
      ctx.save();
      ctx.globalAlpha = Math.min(1, eA * 2);
      ctx.shadowColor = 'rgba(232,115,74,.5)';
      ctx.shadowBlur = 24;
      rr(ctx, ex, ey, tw, th, 16);
      ctx.fillStyle = '#FFF1E6';
      ctx.fill();
      ctx.restore();
      rr(ctx, ex, ey, tw, th, 16);
      ctx.strokeStyle = '#E8734A';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      txt(ctx, 'e', ex + tw / 2, ey + th / 2 + 2, {
        size: 46, weight: 600, color: '#C26740', align: 'center', baseline: 'middle',
        font: '"Georgia","Times New Roman",serif'
      });

      if (eA < 0.98) {
        for (var s = 1; s <= 4; s++) {
          ctx.save();
          ctx.globalAlpha = 0.18 * (1 - eA);
          circle(ctx, ex + s * 22, ey + 18 + Math.sin(s + t * 6) * 8, 3, '#E8734A');
          ctx.restore();
        }
      }
    }

    // 元音上方的音标
    var vx = startX + step + tw / 2;
    var longA = ease(seg(local, 3.2, 3.9));
    txt(ctx, P.shortS, vx, 232, {
      size: 25, weight: 700, color: '#2F8F7A', align: 'center', alpha: 1 - longA
    });
    if (longA > 0) {
      txt(ctx, P.longS, vx, 232, {
        size: 25, weight: 700, color: '#E8734A', align: 'center', alpha: longA
      });
    }

    // 长音时的星光
    if (glow > 0.4) {
      ctx.save();
      for (var sp = 0; sp < 9; sp++) {
        var ang = (sp / 9) * TAU + t * 0.6;
        var rad = 62 + Math.sin(t * 2 + sp) * 8;
        var sx = vx + Math.cos(ang) * rad;
        var sy = top + th / 2 + Math.sin(ang) * rad * 0.7;
        ctx.globalAlpha = 0.35 + 0.4 * glow;
        circle(ctx, sx, sy, 2.4, '#F2A25E');
      }
      ctx.restore();
    }

    txt(ctx, P.mean, 235, 402, { size: 15, color: '#5E7890', align: 'center' });

    // 底部三组对比
    for (var c = 0; c < 3; c++) {
      var cx = 52 + c * 288;
      var on = c === pi;
      rr(ctx, cx, 450, 272, 62, 14);
      ctx.fillStyle = on ? '#FFFDF9' : 'rgba(255,255,255,.42)';
      ctx.fill();
      ctx.strokeStyle = on ? '#F0BF9F' : 'rgba(170,195,215,.35)';
      ctx.lineWidth = on ? 2 : 1;
      ctx.stroke();
      txt(ctx, PAIRS[c].base + ' → ' + PAIRS[c].long, cx + 22, 482, {
        size: 17, weight: on ? 700 : 400, color: on ? '#C26740' : '#8FA3B5'
      });
      txt(ctx, PAIRS[c].shortS + ' → ' + PAIRS[c].longS, cx + 22, 502, {
        size: 11, color: on ? '#2F8F7A' : 'rgba(140,165,185,.7)'
      });
    }
  };
})();