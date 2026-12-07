/* 初中篇追加：古诗意象 / There be 句型 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle;

  /* ---------- 天净沙·秋思：意象与情感 ---------- */
  var IMAGES = ['枯藤', '老树', '昏鸦', '小桥', '流水', '人家', '古道', '西风', '瘦马'];

  function icon(ctx, k, x, y, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    if (k === 0) { // 枯藤
      ctx.beginPath();
      for (var i = 0; i <= 20; i++) ctx.lineTo(x + i * 1.3, y + Math.sin(i * 0.6) * 9);
      ctx.stroke();
    } else if (k === 1) { // 老树
      line(ctx, x, y + 14, x, y - 16, color, 3);
      line(ctx, x, y - 6, x - 12, y - 18, color, 2);
      line(ctx, x, y - 10, x + 12, y - 22, color, 2);
    } else if (k === 2) { // 昏鸦
      ctx.beginPath(); ctx.moveTo(x - 14, y + 2); ctx.quadraticCurveTo(x, y - 12, x + 14, y + 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 14, y + 2); ctx.quadraticCurveTo(x, y + 12, x + 14, y + 2); ctx.stroke();
    } else if (k === 3) { // 小桥
      ctx.beginPath(); ctx.moveTo(x - 16, y + 10); ctx.quadraticCurveTo(x, y - 14, x + 16, y + 10); ctx.stroke();
    } else if (k === 4) { // 流水
      for (var w = 0; w < 3; w++) {
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 6 + w * 8);
        ctx.quadraticCurveTo(x, y - 12 + w * 8, x + 16, y - 6 + w * 8);
        ctx.stroke();
      }
    } else if (k === 5) { // 人家
      rr(ctx, x - 12, y - 2, 24, 16, 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 16, y - 2); ctx.lineTo(x, y - 16); ctx.lineTo(x + 16, y - 2); ctx.stroke();
    } else if (k === 6) { // 古道
      line(ctx, x - 14, y + 12, x + 2, y - 12, color, 2);
      line(ctx, x + 8, y + 12, x + 20, y - 12, color, 2);
    } else if (k === 7) { // 西风
      for (var v = 0; v < 3; v++) {
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 8 + v * 8);
        ctx.quadraticCurveTo(x + 2, y - 18 + v * 8, x + 16, y - 8 + v * 8);
        ctx.stroke();
      }
    } else { // 瘦马
      ctx.beginPath(); ctx.ellipse(x, y, 13, 7, 0, 0, TAU); ctx.stroke();
      line(ctx, x + 10, y - 2, x + 17, y - 14, color, 2);
      line(ctx, x - 8, y + 5, x - 10, y + 16, color, 2);
      line(ctx, x + 8, y + 5, x + 10, y + 16, color, 2);
    }
    ctx.restore();
  }

  window.DRAW.tianjingsha = function (ctx, t) {
    bg(ctx, '#FFF7EC', '#F3E4D3');

    txt(ctx, '《天净沙·秋思》：九个镜头，一种愁绪', 44, 62, { size: 22, weight: 700, color: '#7C4E33' });
    txt(ctx, '前三句只写景，最后一句才把“愁”说出来', 44, 90, { size: 13, color: '#A98164' });

    // 九个意象卡片
    for (var i = 0; i < 9; i++) {
      var col = i % 3, row = Math.floor(i / 3);
      var x = 60 + col * 190, y = 124 + row * 88;
      var a = ease(seg(t, 0.6 + i * 1.25, 1.6 + i * 1.25));
      if (a <= 0.01) continue;

      ctx.save();
      ctx.globalAlpha = a;
      ctx.shadowColor = 'rgba(120,80,50,.12)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 5;
      rr(ctx, x, y, 160, 74, 15);
      ctx.fillStyle = '#FFFDF9';
      ctx.fill();
      ctx.restore();

      rr(ctx, x, y, 160, 74, 15);
      ctx.strokeStyle = 'rgba(200,170,135,.55)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      icon(ctx, i, x + 26, y + 38, i < 3 ? '#8A6FD1' : i < 6 ? '#3FA37C' : '#C26740');
      txt(ctx, IMAGES[i], x + 54, y + 44, { size: 16, weight: 700, color: '#4A4038' });
    }

    // 右侧秋景
    var sa = ease(seg(t, 2, 5));
    if (sa > 0.01) {
      ctx.save();
      ctx.globalAlpha = sa;
      rr(ctx, 632, 122, 288, 260, 20);
      ctx.fillStyle = 'rgba(255,244,226,.7)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200,170,135,.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      var sg = ctx.createRadialGradient(800, 190, 8, 800, 190, 48);
      sg.addColorStop(0, '#FFD08A');
      sg.addColorStop(1, 'rgba(242,162,94,.15)');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(800, 190, 48, 0, TAU); ctx.fill();
      circle(ctx, 800, 190, 24, '#F3A15E');

      ctx.beginPath(); ctx.moveTo(650, 330); ctx.lineTo(730, 248); ctx.lineTo(790, 330); ctx.closePath();
      ctx.fillStyle = 'rgba(150,140,130,.25)'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(760, 330); ctx.lineTo(842, 258); ctx.lineTo(906, 330); ctx.closePath();
      ctx.fillStyle = 'rgba(150,140,130,.2)'; ctx.fill();

      line(ctx, 648, 332, 906, 332, 'rgba(120,100,80,.5)', 2);

      // 天涯游子
      var px = 836, py = 322;
      circle(ctx, px, py - 46, 7, '#8A6A52');
      line(ctx, px, py - 39, px, py - 12, '#8A6A52', 3);
      line(ctx, px, py - 32, px - 12, py - 20, '#8A6A52', 2.5);
      line(ctx, px, py - 32, px + 12, py - 22, '#8A6A52', 2.5);
      line(ctx, px, py - 12, px - 9, py, '#8A6A52', 2.5);
      line(ctx, px, py - 12, px + 9, py, '#8A6A52', 2.5);
      ctx.restore();
    }

    // 诗句
    var lines = [
      { text: '枯藤老树昏鸦，', t: 12, tag: '景' },
      { text: '小桥流水人家，', t: 15, tag: '景' },
      { text: '古道西风瘦马。', t: 18, tag: '景' },
      { text: '夕阳西下，断肠人在天涯。', t: 21, tag: '情' }
    ];
    for (var j = 0; j < lines.length; j++) {
      var la = ease(seg(t, lines[j].t, lines[j].t + 1));
      if (la <= 0.01) continue;
      ctx.save();
      ctx.globalAlpha = la;
      var isQing = lines[j].tag === '情';
      txt(ctx, lines[j].text, 70, 414 + j * 34, {
        size: isQing ? 18 : 17, weight: isQing ? 700 : 400,
        color: isQing ? '#E8734A' : '#4A4038'
      });
      circle(ctx, 900, 405 + j * 34, 15, isQing ? '#E8734A22' : '#3FA37C22');
      txt(ctx, lines[j].tag, 900, 410 + j * 34, {
        size: 12, weight: 700, color: isQing ? '#E8734A' : '#3FA37C', align: 'center'
      });
      ctx.restore();
    }

    var fa = ease(seg(t, 23, 24));
    if (fa > 0.01) {
      ctx.save();
      ctx.globalAlpha = fa;
      arrow(ctx, 300, 386, 300, 402, 'rgba(232,115,74,.6)', 2, 8);
      txt(ctx, '由景入情', 322, 399, { size: 11.5, color: '#C26740' });
      ctx.restore();
    }
  };

  /* ---------- There be 句型 ---------- */
  window.DRAW.therebe = function (ctx, t) {
    bg(ctx, '#F7FBFF', '#E4EFF9');

    txt(ctx, 'There be：某地有某物', 44, 62, { size: 22, weight: 700, color: '#244A72' });
    txt(ctx, '一个用 is，多个用 are；还得看离 be 最近的那个名词', 44, 90, { size: 13, color: '#6B87A0' });

    // 房间
    rr(ctx, 80, 118, 800, 352, 22);
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,180,205,.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
    line(ctx, 82, 392, 878, 392, 'rgba(150,180,205,.45)', 2);

    // 窗
    rr(ctx, 726, 158, 118, 126, 8);
    ctx.fillStyle = 'rgba(200,230,250,.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(120,165,195,.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
    line(ctx, 785, 158, 785, 284, 'rgba(120,165,195,.6)', 2);
    line(ctx, 726, 222, 844, 222, 'rgba(120,165,195,.6)', 2);

    // 桌子
    rr(ctx, 258, 312, 286, 18, 6);
    ctx.fillStyle = '#C9A574';
    ctx.fill();
    line(ctx, 276, 330, 276, 386, '#B08A5E', 6);
    line(ctx, 526, 330, 526, 386, '#B08A5E', 6);

    // 猫
    var ca = ease(seg(t, 3, 5));
    if (ca > 0.01) {
      ctx.save();
      ctx.globalAlpha = ca;
      ctx.translate(360, 300);
      ctx.scale(ca, ca);
      ctx.beginPath(); ctx.ellipse(0, 0, 24, 15, 0, 0, TAU); ctx.fillStyle = '#F2A25E'; ctx.fill();
      circle(ctx, 22, -12, 13, '#F5B271');
      ctx.beginPath(); ctx.moveTo(14, -22); ctx.lineTo(12, -34); ctx.lineTo(22, -24); ctx.closePath(); ctx.fillStyle = '#F2A25E'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(28, -23); ctx.lineTo(33, -34); ctx.lineTo(35, -21); ctx.closePath(); ctx.fill();
      circle(ctx, 18, -14, 2, '#5A4030');
      circle(ctx, 27, -14, 2, '#5A4030');
      ctx.beginPath(); ctx.moveTo(-22, -2); ctx.quadraticCurveTo(-40, -22, -30, -34); ctx.strokeStyle = '#F2A25E'; ctx.lineWidth = 6; ctx.stroke();
      ctx.restore();
    }

    // 书
    var ba = ease(seg(t, 8, 10));
    if (ba > 0.01) {
      ctx.save();
      ctx.globalAlpha = ba;
      rr(ctx, 452, 292, 64, 18, 3); ctx.fillStyle = '#4A7FE0'; ctx.fill();
      rr(ctx, 458, 282, 64, 18, 3); ctx.fillStyle = '#3FA37C'; ctx.fill();
      txt(ctx, 'book', 490, 327, { size: 10, color: '#6B87A0', align: 'center' });
      ctx.restore();
    }

    // 台灯
    var la = ease(seg(t, 13, 15));
    if (la > 0.01) {
      ctx.save();
      ctx.globalAlpha = la;
      circle(ctx, 290, 306, 15, '#E8C98F');
      line(ctx, 290, 306, 290, 226, '#B08A5E', 5);
      ctx.beginPath();
      ctx.moveTo(262, 226); ctx.lineTo(318, 226); ctx.lineTo(306, 190); ctx.lineTo(274, 190); ctx.closePath();
      ctx.fillStyle = '#F2D9A4'; ctx.fill();
      ctx.restore();
    }

    // 动态句子
    var sent;
    if (t < 8) sent = [['There ', '#3A4A5A'], ['is ', '#E8734A'], ['a cat on the desk.', '#3A4A5A']];
    else if (t < 13) sent = [['There ', '#3A4A5A'], ['are ', '#E8734A'], ['two books on the desk.', '#3A4A5A']];
    else sent = [['There ', '#3A4A5A'], ['is ', '#E8734A'], ['a lamp and two books.', '#3A4A5A']];

    card(ctx, 80, 482, 800, 52, 'rgba(255,255,255,.95)');
    var sx = 108;
    ctx.save();
    ctx.font = '700 19px ' + A.FAM;
    sent.forEach(function (sg) {
      txt(ctx, sg[0], sx, 515, { size: 19, weight: 700, color: sg[1] });
      sx += ctx.measureText(sg[0]).width;
    });
    ctx.restore();

    var na = ease(seg(t, 20, 22));
    if (na > 0.01) {
      ctx.save();
      ctx.globalAlpha = na;
      txt(ctx, '就近原则：a lamp 离 be 最近 → 用 is', 850, 515, { size: 11.5, color: '#C26740', align: 'right' });
      ctx.restore();
    }
  };
})();