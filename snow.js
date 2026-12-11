/* Holiday snowfall for shop.rod-tcg.com.
   Runs Nov 25 - Jan 1. Add ?snow=1 to a page address to preview any time. */
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var inSeason = (m === 10 && d >= 25) || m === 11 || (m === 0 && d === 1);
  if (!inSeason && !/[?&]snow=1/.test(location.search)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:45';
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), w, h, flakes = [], last = 0;

  function resize() {
    var r = window.devicePixelRatio || 1;
    w = c.clientWidth; h = c.clientHeight;
    c.width = w * r; c.height = h * r;
    ctx.setTransform(r, 0, 0, r, 0, 0);
    var want = Math.min(90, Math.round(w / 14));   /* fewer flakes on phones */
    while (flakes.length < want) flakes.push(make(Math.random() * h));
    flakes.length = want;
  }

  function make(y) {
    var big = Math.random() < 0.2;                 /* 1 in 5 is a real snowflake shape */
    return {
      x: Math.random() * w, y: y, big: big,
      r: big ? 6 + Math.random() * 5 : 1 + Math.random() * 2,
      v: 20 + Math.random() * 35,                  /* fall speed, px per second */
      p: Math.random() * 6.28, spin: Math.random() - 0.5,
      a: 0.35 + Math.random() * 0.45
    };
  }

  function draw(f) {
    ctx.globalAlpha = f.a;
    ctx.beginPath();
    if (!f.big) { ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); return; }
    for (var i = 0; i < 6; i++) {
      var t = f.p * f.spin + i * Math.PI / 3, cos = Math.cos(t), sin = Math.sin(t);
      var bx = f.x + cos * f.r * 0.6, by = f.y + sin * f.r * 0.6;
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(f.x + cos * f.r, f.y + sin * f.r);
      for (var s = -1; s <= 1; s += 2) {           /* small side branches */
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(t + s * 0.8) * f.r * 0.35, by + Math.sin(t + s * 0.8) * f.r * 0.35);
      }
    }
    ctx.stroke();
  }

  function frame(time) {
    var dt = Math.min((time - last) / 1000, 0.05); last = time;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.1;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.p += dt;
      f.y += f.v * dt;
      f.x += Math.sin(f.p) * 14 * dt;
      if (f.y > h + 12) { flakes[i] = f = make(-12); }
      draw(f);
    }
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);
})();
