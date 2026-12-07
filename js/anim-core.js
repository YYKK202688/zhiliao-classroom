/* 知了课堂 · Canvas 绘制基础设施
   所有动画都画在 960 × 540 的设计坐标系里，由外层统一缩放。 */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  var W = 960, H = 540;
  var FAM = '"Microsoft YaHei","PingFang SC","Hiragino Sans GB","Segoe UI",system-ui,sans-serif';
  var KAI = '"KaiTi","STKaiti","Kaiti SC","SimSun",serif';

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function lerp(a, b, x) { return a + (b - a) * x; }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function bg(ctx, c1, c2) {
    var g = ctx.createLinearGradient(0, 0, 140, H);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function txt(ctx, s, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.font = (o.weight || 400) + ' ' + (o.size || 18) + 'px ' + (o.font || FAM);
    ctx.fillStyle = o.color || '#2B2622';
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.blur || 14; }
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function line(ctx, x1, y1, x2, y2, color, w, dash, glow) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = w || 2;
    ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 12; }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function arrow(ctx, x1, y1, x2, y2, color, w, head, glow) {
    w = w || 3;
    head = head || 11;
    var a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 14; }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(a) * head * 0.85, y2 - Math.sin(a) * head * 0.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - Math.cos(a - 0.38) * head, y2 - Math.sin(a - 0.38) * head);
    ctx.lineTo(x2 - Math.cos(a + 0.38) * head, y2 - Math.sin(a + 0.38) * head);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function card(ctx, x, y, w, h, fill) {
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,50,.14)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 10;
    rr(ctx, x, y, w, h, 22);
    ctx.fillStyle = fill || 'rgba(255,255,255,.93)';
    ctx.fill();
    ctx.restore();
  }

  function circle(ctx, x, y, r, fill, stroke, lw) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
  }

  function poly(ctx, pts, fill, stroke, lw) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
  }

  window.AUX = {
    TAU: TAU, W: W, H: H, FAM: FAM, KAI: KAI,
    clamp: clamp, ease: ease, seg: seg, lerp: lerp, rnd: rnd,
    bg: bg, rr: rr, txt: txt, line: line, arrow: arrow,
    card: card, circle: circle, poly: poly
  };
  window.DRAW = window.DRAW || {};
})();