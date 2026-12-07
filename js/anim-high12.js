/* 高中语文：文言实词 / 古诗情感与语言 / 现代文阅读 / 作文结构
   高中英语：倒装 / 强调句 / 时态综合 / 主谓一致 */
(function () {
  'use strict';
  var A = window.AUX;
  var TAU = A.TAU, W = A.W, H = A.H, FAM = A.FAM;
  var clamp = A.clamp, ease = A.ease, seg = A.seg, lerp = A.lerp, rnd = A.rnd;
  var bg = A.bg, rr = A.rr, txt = A.txt, line = A.line, arrow = A.arrow;
  var card = A.card, circle = A.circle, poly = A.poly;

  function head(ctx, title, sub, c1, c2) {
    txt(ctx, title, 44, 58, { size: 21, weight: 700, color: c1 || '#3A3560' });
    txt(ctx, sub, 44, 84, { size: 12.5, color: c2 || '#7A7290' });
  }

  function motto(ctx, text, accent) {
    rr(ctx, 60, 474, 848, 52, 14);
    ctx.fillStyle = 'rgba(138,111,209,.10)';
    ctx.fill();
    txt(ctx, '口诀', 84, 506, { size: 12, weight: 700, color: '#8A6FD1' });
    txt(ctx, text, 122, 506, { size: 15, weight: 700, color: accent || '#4A3E78' });
  }

  /* ---------- 语文 1. 文言实词 ---------- */
  var WORDS = [
    { w: '伐', m1: '砍伐：伐竹取道', m2: '攻打：伐齐', c: '#C26740' },
    { w: '假', m1: '借：假书满架', m2: '假借：假公济私', c: '#4A7FE0' },
    { w: '修', m1: '长：邹忌修八尺', m2: '修整：修守战之具', c: '#3FA37C' },
    { w: '举', m1: '举起：举酒属客', m2: '全：举国上下', c: '#8A6FD1' },
    { w: '卒', m1: '士兵：士卒', m2: '终于：卒相与欢', c: '#2E8FA0' },
    { w: '坐', m1: '坐下：席地坐', m2: '因：停车坐爱枫林晚', c: '#B0562E' }
  ];
  window.DRAW.classicalWords = function (ctx, t) {
    bg(ctx, '#F7F3EA', '#EAE0D0');
    head(ctx, '文言实词：一词多义怎么推断', '120 个高频实词，靠方法不靠死背');

    /* 四招推断法 */
    var ways = ['① 组词代入', '② 成语联想', '③ 字形分析', '④ 语境检验'];
    ways.forEach(function (w, i) {
      var a2 = seg(t, 0.6 + i * 0.45, 1.1 + i * 0.45);
      rr(ctx, 80 + i * 208, 104, 192, 42, 10);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.fill();
      rr(ctx, 80 + i * 208, 104, 6, 42, 3);
      ctx.fillStyle = ['#C26740', '#4A7FE0', '#3FA37C', '#8A6FD1'][i];
      ctx.fill();
      txt(ctx, w, 104 + i * 208, 130, { size: 13, weight: 700, color: '#4A4560', alpha: a2 });
    });

    /* 六个实词卡 */
    WORDS.forEach(function (wd, i) {
      var a2 = seg(t, 3 + i * 1.5, 3.8 + i * 1.5);
      var x = 80 + (i % 3) * 272, y = 176 + Math.floor(i / 3) * 138;
      rr(ctx, x, y, 248, 122, 14);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,100,80,.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      rr(ctx, x + 20, y + 22, 44, 44, 10);
      ctx.fillStyle = wd.c;
      ctx.fill();
      txt(ctx, wd.w, x + 42, y + 50, { size: 24, weight: 700, color: '#FFF', align: 'center' });
      txt(ctx, wd.m1, x + 78, y + 36, { size: 12, weight: 700, color: '#3A3560', alpha: a2 });
      txt(ctx, wd.m2, x + 78, y + 60, { size: 12, color: '#6E6455', alpha: a2 });
      txt(ctx, '成语联：' + (i === 0 ? '伐功矜能' : i === 1 ? '狐假虎威' : i === 2 ? '修身养性' : i === 3 ? '举足轻重' : i === 4 ? '卒读' : '坐怀不乱'),
        x + 20, y + 96, { size: 11, color: '#8A7A60', alpha: seg(t, 4 + i * 1.5, 4.6 + i * 1.5) });
    });

    motto(ctx, '组词代入句中读，成语联想定词义', '#B0562E');
  };

  /* ---------- 语文 2. 古诗情感与语言 ---------- */
  window.DRAW.poemFeeling = function (ctx, t) {
    bg(ctx, '#F2F4FA', '#DFE4F2');
    head(ctx, '古诗鉴赏：意象 → 情感 → 语言风格', '景里藏着情，字句定风格');

    /* 左：山居秋暝 */
    var la = seg(t, 1, 2);
    rr(ctx, 60, 110, 400, 320, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(63,163,124,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '《山居秋暝》 王维', 88, 144, { size: 16, weight: 700, color: '#2E6B4E', alpha: la });
    txt(ctx, '明月松间照，清泉石上流', 88, 176, { size: 14, color: '#3A4560', alpha: seg(t, 2, 3) });
    txt(ctx, '意象：明月 · 松 · 清泉', 88, 214, { size: 13, weight: 700, color: '#3FA37C', alpha: seg(t, 3.5, 4.5) });
    arrow(ctx, 260, 244, 260, 268, '#3FA37C', 2.5, 8, seg(t, 4.5, 5.2));
    txt(ctx, '情感：恬淡闲适、归隐之心', 88, 292, { size: 13, weight: 700, color: '#2E5A40', alpha: seg(t, 5.2, 6.2) });
    txt(ctx, '语言风格：清新淡雅', 88, 326, { size: 13, weight: 700, color: '#4A7FE0', alpha: seg(t, 6.6, 7.6) });
    txt(ctx, '山泉明月皆静美，诗中有画', 88, 374, { size: 11.5, color: '#6E8A78', alpha: seg(t, 8, 9) });

    /* 右：破阵子 */
    var ra = seg(t, 10, 11);
    rr(ctx, 500, 110, 400, 320, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(194,67,80,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '《破阵子》 辛弃疾', 528, 144, { size: 16, weight: 700, color: '#A03A46', alpha: ra });
    txt(ctx, '醉里挑灯看剑，梦回吹角连营', 528, 176, { size: 14, color: '#3A4560', alpha: seg(t, 11, 12) });
    txt(ctx, '意象：剑 · 号角 · 军营', 528, 214, { size: 13, weight: 700, color: '#C24A38', alpha: seg(t, 12.5, 13.5) });
    arrow(ctx, 700, 244, 700, 268, '#C24A38', 2.5, 8, seg(t, 13.5, 14.2));
    txt(ctx, '情感：壮志难酬的悲愤', 528, 292, { size: 13, weight: 700, color: '#8A2E38', alpha: seg(t, 14.2, 15.2) });
    txt(ctx, '语言风格：豪放悲壮', 528, 326, { size: 13, weight: 700, color: '#4A7FE0', alpha: seg(t, 15.6, 16.6) });
    txt(ctx, '看剑听角皆军旅，气冲霄汉', 528, 374, { size: 11.5, color: '#9A6A70', alpha: seg(t, 17, 18) });

    /* 中间三步法 */
    var ma = seg(t, 18.5, 19.5);
    rr(ctx, 380, 430, 200, 34, 10);
    ctx.fillStyle = 'rgba(138,111,209,.14)';
    ctx.fill();
    txt(ctx, '意象 → 情感 → 风格', 480, 452, { size: 13, weight: 700, color: '#5A4E8A', align: 'center', alpha: ma });

    motto(ctx, '看意象知情感，品字句定风格', '#4A3E78');
  };

  /* ---------- 语文 3. 现代文阅读 ---------- */
  window.DRAW.modernReading = function (ctx, t) {
    bg(ctx, '#FAF6EF', '#EFE6D8');
    head(ctx, '现代文阅读：四步拿满分', '先看题，再读文，圈关键，分条答');

    /* 左：原文 + 题目 */
    var pa = seg(t, 1, 2);
    rr(ctx, 60, 112, 430, 330, 16);
    ctx.fillStyle = 'rgba(255,255,255,.94)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(160,130,90,.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '课文片段', 88, 142, { size: 12.5, weight: 700, color: '#8A7450', alpha: pa });
    txt(ctx, '月光像流水一样，静静', 88, 174, { size: 13.5, color: '#3A3560', alpha: seg(t, 2, 3) });
    txt(ctx, '地泻在这一片叶子和花上。', 88, 200, { size: 13.5, color: '#3A3560', alpha: seg(t, 2, 3) });
    rr(ctx, 88, 232, 374, 34, 8);
    ctx.fillStyle = 'rgba(232,115,74,.12)';
    ctx.fill();
    txt(ctx, '问：这句描写好在何处？', 104, 254, { size: 13, weight: 700, color: '#B0562E', alpha: seg(t, 3, 4) });

    /* 四步 */
    var steps = [['① 整体感知', 0.8], ['② 定位关键句', 4.2], ['③ 分析手法', 7], ['④ 分条作答', 10]];
    steps.forEach(function (sp, i) {
      var a2 = seg(t, sp[1], sp[1] + 0.8);
      rr(ctx, 88, 292 + i * 38, 374, 30, 9);
      ctx.fillStyle = 'rgba(232,115,74,' + (0.06 + 0.05 * a2) + ')';
      ctx.fill();
      txt(ctx, sp[0], 106, 312 + i * 38, { size: 12.5, weight: 700, color: '#4A4560', alpha: a2 });
      if (i === 1) {
        txt(ctx, '← 圈出「像流水」「泻」', 240, 312, { size: 11, color: '#B0562E', alpha: a2 });
      }
    });

    /* 右：答案示范 */
    var an = seg(t, 12.5, 13.5);
    rr(ctx, 520, 112, 380, 330, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(63,163,124,.3)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '答案分条（每条＝手法＋效果）', 548, 142, { size: 13, weight: 700, color: '#2E6B4E', alpha: an });
    txt(ctx, '① 比喻：月光比作流水', 548, 178, { size: 12.5, color: '#3A3560', alpha: seg(t, 14, 15) });
    txt(ctx, '　→ 写出月光的轻柔灵动', 570, 202, { size: 11.5, color: '#6E8A78', alpha: seg(t, 14.5, 15.5) });
    txt(ctx, '② 炼字：「泻」字生动', 548, 234, { size: 12.5, color: '#3A3560', alpha: seg(t, 15.5, 16.5) });
    txt(ctx, '　→ 化静为动，月光有了流动感', 570, 258, { size: 11.5, color: '#6E8A78', alpha: seg(t, 16, 17) });
    txt(ctx, '③ 情景交融', 548, 290, { size: 12.5, color: '#3A3560', alpha: seg(t, 17, 18) });
    txt(ctx, '　→ 透露出淡淡的喜悦心境', 570, 314, { size: 11.5, color: '#6E8A78', alpha: seg(t, 17.5, 18.5) });
    rr(ctx, 548, 344, 324, 56, 10);
    ctx.fillStyle = 'rgba(46,107,78,.08)';
    ctx.fill();
    txt(ctx, '答题公式：手法 ＋ 内容 ＋ 情感', 566, 368, { size: 12.5, weight: 700, color: '#2E6B4E', alpha: seg(t, 19, 20) });
    txt(ctx, '宁多写一条，不少答一点', 566, 388, { size: 11.5, color: '#5C6B60', alpha: seg(t, 19.5, 20.5) });

    motto(ctx, '先看题，再读文，圈关键，分条答', '#B0562E');
  };

  /* ---------- 语文 4. 作文结构 ---------- */
  window.DRAW.essayStructure = function (ctx, t) {
    bg(ctx, '#F5F2FB', '#E6DFF2');
    head(ctx, '议论文五段式：一条线，三个论点', '以「坚持」为例，五块搭好一篇文章');

    var parts = [
      { n: '凤头 · 引', c: '#E8734A', d: '点题亮观点：坚持，是把平凡走成不凡的路。', x: 130, y: 130 },
      { n: '分论点 ①', c: '#4A7FE0', d: '坚持需要目标——方向明确，脚步才不慌。', x: 130, y: 208 },
      { n: '分论点 ②', c: '#3FA37C', d: '坚持需要方法——拆小目标，日拱一卒。', x: 130, y: 286 },
      { n: '分论点 ③', c: '#8A6FD1', d: '坚持需要热爱——热爱可抵岁月漫长。', x: 130, y: 364 },
      { n: '豹尾 · 结', c: '#C26740', d: '收束升华：所有惊艳，都来自长久的坚持。', x: 130, y: 442 }
    ];
    parts.forEach(function (pt, i) {
      var a2 = seg(t, 1 + i * 2, 2 + i * 2);
      rr(ctx, pt.x, pt.y, 470, 62, 13);
      ctx.fillStyle = 'rgba(255,255,255,.94)';
      ctx.fill();
      rr(ctx, pt.x, pt.y, 8, 62, 4);
      ctx.fillStyle = pt.c;
      ctx.fill();
      txt(ctx, pt.n, pt.x + 28, pt.y + 26, { size: 14.5, weight: 700, color: pt.c, alpha: a2 });
      txt(ctx, pt.d, pt.x + 28, pt.y + 48, { size: 12, color: '#3A3560', alpha: a2 });
      txt(ctx, (i === 0 || i === 4 ? '约 100 字' : '约 180 字'), 576, pt.y + 40, { size: 10.5, color: '#9A92B0', alpha: a2 });
    });

    /* 右侧三要诀 */
    var tips = seg(t, 12, 13);
    rr(ctx, 640, 130, 270, 374, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138,111,209,.28)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(ctx, '三个要诀', 664, 160, { size: 14, weight: 700, color: '#5A4E8A', alpha: tips });
    txt(ctx, '① 开头短而亮，观点一句话', 664, 196, { size: 12.5, color: '#3A3560', alpha: seg(t, 13, 14) });
    txt(ctx, '② 分论点句式整齐，段首亮出', 664, 234, { size: 12.5, color: '#3A3560', alpha: seg(t, 13.8, 14.8) });
    txt(ctx, '　（坚持需要… ×3）', 684, 258, { size: 11, color: '#8A82A0', alpha: seg(t, 14.2, 15.2) });
    txt(ctx, '③ 每段＝论点＋事例＋分析', 664, 296, { size: 12.5, color: '#3A3560', alpha: seg(t, 15, 16) });
    txt(ctx, '　（事例宁新勿旧，一文两例）', 684, 320, { size: 11, color: '#8A82A0', alpha: seg(t, 15.4, 16.4) });
    txt(ctx, '④ 结尾呼应开头，升华不喊口号', 664, 358, { size: 12.5, color: '#3A3560', alpha: seg(t, 16.6, 17.6) });
    txt(ctx, '⑤ 全文一条线：是什么→', 664, 396, { size: 12.5, weight: 700, color: '#2E6B4E', alpha: seg(t, 17.8, 18.8) });
    txt(ctx, '　为什么→怎么办', 684, 420, { size: 12.5, weight: 700, color: '#2E6B4E', alpha: seg(t, 18.2, 19.2) });
    txt(ctx, '限时写作：审题 5 分钟', 664, 456, { size: 11.5, color: '#8A7450', alpha: seg(t, 19.5, 20.5) });
    txt(ctx, '提纲 5 分钟，留 40 分钟写', 664, 478, { size: 11.5, color: '#8A7450', alpha: seg(t, 19.8, 20.8) });

    motto(ctx, '凤头猪肚豹尾，三个论点一条线', '#5A4E8A');
  };

  /* ---------- 英语 1. 倒装 ---------- */
  window.DRAW.inversion = function (ctx, t) {
    bg(ctx, '#F0F5FF', '#DFE8F8');
    head(ctx, '倒装：否定词提前，助动词前跳', 'Never have I seen ... 为什么这么写？');

    /* 原句 → 倒装动画 */
    var wA = seg(t, 1, 2);
    txt(ctx, '原句：I have never seen such a beautiful sunset.', 88, 140, { size: 16, weight: 600, color: '#3A4560', alpha: wA });

    var fly = ease(seg(t, 3.5, 5));
    var flyA = 1 - seg(t, 5.1, 5.9);
    if (fly > 0 && flyA > 0.01) {
      /* never 提前 */
      txt(ctx, 'never', lerp(300, 88, fly), lerp(140, 210, fly), { size: 17, weight: 700, color: '#C24A38', alpha: flyA });
      /* have 前跳 */
      txt(ctx, 'have', lerp(250, 152, fly), lerp(140, 210, fly), { size: 17, weight: 700, color: '#2E5A9A', alpha: flyA });
    }
    var done = seg(t, 5.2, 6);
    txt(ctx, '倒装：', 88, 210, { size: 15, weight: 700, color: '#6E7A8A', alpha: done });
    txt(ctx, 'Never have I seen such a beautiful sunset.', 152, 210, { size: 17, weight: 700, color: '#2A3A5A', alpha: done });

    /* 两类倒装卡 */
    var c1 = seg(t, 8, 9), c2 = seg(t, 11, 12);
    rr(ctx, 60, 258, 420, 190, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    rr(ctx, 60, 258, 8, 190, 4);
    ctx.fillStyle = '#C24A38';
    ctx.fill();
    txt(ctx, '部分倒装（助动词提前）', 88, 288, { size: 14, weight: 700, color: '#A03A46', alpha: c1 });
    txt(ctx, 'Never / Seldom / Hardly + 句子', 88, 318, { size: 12.5, color: '#3A4560', alpha: c1 });
    txt(ctx, '→ Never have I seen ...', 88, 344, { size: 12.5, weight: 600, color: '#2E5A9A', alpha: c1 });
    txt(ctx, 'Not only did he sing, but he danced.', 88, 372, { size: 12.5, color: '#3A4560', alpha: c1 });
    txt(ctx, 'Only then did I realize it.', 88, 400, { size: 12.5, color: '#3A4560', alpha: c1 });
    txt(ctx, '触发词居句首 → 助动词提前', 88, 428, { size: 11.5, weight: 600, color: '#B0562E', alpha: seg(t, 9.5, 10.5) });

    rr(ctx, 500, 258, 408, 190, 16);
    ctx.fillStyle = 'rgba(255,255,255,.92)';
    ctx.fill();
    rr(ctx, 500, 258, 8, 190, 4);
    ctx.fillStyle = '#2E5A9A';
    ctx.fill();
    txt(ctx, '完全倒装（整个谓语提前）', 528, 288, { size: 14, weight: 700, color: '#2E5A9A', alpha: c2 });
    txt(ctx, 'Here comes the bus.', 528, 318, { size: 12.5, color: '#3A4560', alpha: c2 });
    txt(ctx, '（主语是代词时不倒：Here it comes）', 528, 344, { size: 11.5, color: '#6E7A8A', alpha: c2 });
    txt(ctx, 'In front of the house stands a tree.', 528, 372, { size: 12.5, color: '#3A4560', alpha: c2 });
    txt(ctx, '（方位状语提前 → 谓语在前）', 528, 400, { size: 11.5, color: '#6E7A8A', alpha: c2 });
    txt(ctx, '常见于描述方位的句子', 528, 428, { size: 11.5, weight: 600, color: '#2E5A9A', alpha: seg(t, 12.5, 13.5) });

    motto(ctx, '否定词提句首，助动词往前跳', '#A03A46');
  };

  /* ---------- 英语 2. 强调句 ---------- */
  window.DRAW.emphasis = function (ctx, t) {
    bg(ctx, '#FDF6EE', '#F4E6D4');
    head(ctx, '强调句：It is ... that ...', '把想强调的部分「夹」进框架里');

    var base = seg(t, 1, 2);
    txt(ctx, '原句：Tom broke the window yesterday.', 88, 136, { size: 16, weight: 600, color: '#3A4560', alpha: base });

    var ROUNDS = [
      { seg: 'Tom', color: '#C24A38', t0: 3, y: 208, tail: 'who broke the window yesterday.', note: '强调人 → who', sw: 48 },
      { seg: 'the window', color: '#3FA37C', t0: 9.5, y: 288, tail: 'that Tom broke yesterday.', note: '强调物 → that', sw: 112 },
      { seg: 'yesterday', color: '#4A7FE0', t0: 16, y: 368, tail: 'that Tom broke the window.', note: '强调时间 → that', sw: 104 }
    ];
    ROUNDS.forEach(function (r2, i) {
      var a2 = seg(t, r2.t0, r2.t0 + 0.6);
      var fly = ease(seg(t, r2.t0 + 0.6, r2.t0 + 1.6));
      rr(ctx, 60, r2.y, 840, 62, 14);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(160,130,90,.2)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      txt(ctx, r2.note, 88, r2.y + 50, { size: 11.5, weight: 700, color: r2.color, alpha: a2 });
      txt(ctx, 'It was', 88, r2.y + 28, { size: 15, weight: 700, color: '#8A7450', alpha: a2 });
      txt(ctx, r2.seg, lerp(360, 172, fly), lerp(136, r2.y + 28, fly), {
        size: 15, weight: 700, color: r2.color
      });
      txt(ctx, r2.tail, 172 + r2.sw + 12, r2.y + 28, { size: 15, weight: 600, color: '#3A4560', alpha: seg(t, r2.t0 + 1.6, r2.t0 + 2.2) });
    });

    /* 校验法 */
    var chk = seg(t, 22, 23);
    rr(ctx, 60, 440, 840, 0, 0);
    txt(ctx, '校验：去掉 It was ... that，剩下的能还原原句 → 就是强调句', 88, 448, {
      size: 13, weight: 700, color: '#2E6B4E', alpha: chk
    });

    motto(ctx, 'It is ＋ 强调部分 ＋ that，去掉还原是原句', '#B0562E');
  };

  /* ---------- 英语 3. 时态综合 ---------- */
  window.DRAW.tenseReview = function (ctx, t) {
    bg(ctx, '#F1F6F2', '#DFEBE4');
    head(ctx, '九大时态总览：一条时间轴看全', '先定时间点，再看进行与完成');

    var ax = 80, ay = 180, aw = 800;
    line(ctx, ax, ay, ax + aw, ay, '#8AA0B8', 3);
    arrow(ctx, ax + aw - 14, ay, ax + aw, ay, '#8AA0B8', 3, 9, 1);
    txt(ctx, '过去', ax + 60, ay - 16, { size: 12, weight: 700, color: '#6E7A8A', align: 'center' });
    txt(ctx, '现在', ax + aw / 2, ay - 16, { size: 12, weight: 700, color: '#6E7A8A', align: 'center' });
    txt(ctx, '将来', ax + aw - 60, ay - 16, { size: 12, weight: 700, color: '#6E7A8A', align: 'center' });

    var TS = [
      { n: '一般过去', f: 'did', ex: 'I worked last night.', x: 0.20, c: '#4A7FE0', t0: 2, side: 'down' },
      { n: '过去进行', f: 'was doing', ex: 'I was working at 8 p.m.', x: 0.28, c: '#7A94C8', t0: 5, side: 'up' },
      { n: '过去完成', f: 'had done', ex: 'I had worked before noon.', x: 0.06, c: '#8A6FD1', t0: 8, side: 'up' },
      { n: '一般现在', f: 'do / does', ex: 'I work every day.', x: 0.52, c: '#2F8F6A', t0: 11, side: 'up' },
      { n: '现在进行', f: 'am doing', ex: 'I am working now.', x: 0.61, c: '#4FB898', t0: 14, side: 'down' },
      { n: '现在完成', f: 'have done', ex: 'I have worked since 9.', x: 0.36, c: '#C26740', t0: 17, side: 'down' },
      { n: '一般将来', f: 'will do', ex: 'I will work tomorrow.', x: 0.88, c: '#3A78C0', t0: 20, side: 'down' },
      { n: '过去将来', f: 'would do', ex: 'I said I would work.', x: 0.70, c: '#9AA4B8', t0: 23, side: 'up' }
    ];
    TS.forEach(function (tt, i) {
      var a2 = seg(t, tt.t0, tt.t0 + 0.7);
      var x = ax + tt.x * aw;
      circle(ctx, x, ay, 7, tt.c, '#FFFFFF', 2);
      var up = tt.side === 'up';
      var ly = up ? ay - 66 : ay + 44;
      line(ctx, x, ay + (up ? -8 : 8), x, ly + (up ? 30 : 2), tt.c, 1.5);
      txt(ctx, tt.n + ' · ' + tt.f, x - 90, ly, { size: 12, weight: 700, color: tt.c, align: 'left' });
      txt(ctx, tt.ex, x - 90, ly + 18, { size: 10.5, color: '#4A5468', align: 'left', alpha: a2 });
    });

    /* 底部心法 */
    var tip = seg(t, 24, 25);
    txt(ctx, '做题三问：什么时间？是否进行？是否完成？——三问定一个时态', 88, 440, {
      size: 13.5, weight: 700, color: '#2E6B4E', alpha: tip
    });

    motto(ctx, '先定时间点，再看进行与完成', '#2E6B4E');
  };

  /* ---------- 英语 4. 主谓一致 ---------- */
  window.DRAW.agreement = function (ctx, t) {
    bg(ctx, '#F3F0FA', '#E3DCF2');
    head(ctx, '主谓一致：三原则对号入座', '谓语动词跟着谁变？');

    var rows = [
      { n: '① 语法一致', c: '#4A7FE0', t0: 1, ex1: 'The boy runs fast.', ex2: 'The boys run fast.', note: '单数主语 + s，复数不加' },
      { n: '② 意义一致', c: '#3FA37C', t0: 7, ex1: 'The family is big.', ex2: 'The family are eating dinner.', note: '看含义：整体单 / 成员复' },
      { n: '③ 就近一致', c: '#C2608A', t0: 13, ex1: 'There is a book and two pens.', ex2: 'There are two pens and a book.', note: 'either...or / there be 看最近的主语' }
    ];
    rows.forEach(function (r2, i) {
      var a2 = seg(t, r2.t0, r2.t0 + 0.8);
      rr(ctx, 60, 112 + i * 112, 840, 96, 16);
      ctx.fillStyle = 'rgba(255,255,255,.92)';
      ctx.fill();
      rr(ctx, 60, 112 + i * 112, 8, 96, 4);
      ctx.fillStyle = r2.c;
      ctx.fill();
      txt(ctx, r2.n, 88, 140 + i * 112, { size: 14.5, weight: 700, color: r2.c, alpha: a2 });
      txt(ctx, r2.note, 88, 162 + i * 112, { size: 11.5, color: '#6E6478', alpha: a2 });
      /* 两行例句动画 */
      var e1 = seg(t, r2.t0 + 1, r2.t0 + 1.8), e2 = seg(t, r2.t0 + 2.2, r2.t0 + 3);
      txt(ctx, r2.ex1, 500, 138 + i * 112, { size: 13, weight: 600, color: '#2A3A5A', alpha: e1 });
      txt(ctx, r2.ex2, 500, 162 + i * 112, { size: 13, weight: 600, color: '#2A3A5A', alpha: e2 });
    });

    /* 就近原则动画：be 动词跟着换 */
    var swap = seg(t, 16, 18);
    if (swap > 0.01) {
      var on2 = Math.floor(swap * 2) % 2 === 0;
      rr(ctx, 480, 438, 250, 26, 9);
      ctx.fillStyle = on2 ? 'rgba(74,127,224,.14)' : 'rgba(194,96,138,.14)';
      ctx.fill();
      txt(ctx, on2 ? 'be 看最近的主语：is ← a book' : 'be 看最近的主语：are ← two pens', 496, 455, {
        size: 12, weight: 700, color: on2 ? '#4A7FE0' : '#C2608A', alpha: seg(t, 16, 16.4)
      });
    }

    motto(ctx, '语法一致看单复，就近原则看连词', '#5A4E8A');
  };
})();
