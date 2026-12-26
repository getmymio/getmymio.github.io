// Two projections of a turning coil. Draw far slices first to let the loops interlock.
(() => {
  const canvas = document.querySelector('[data-duet]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const controls = document.querySelector('.duet-controls');
  const tau = Math.PI * 2;
  let seed = Number(canvas.dataset.duet);
  let pointer = 0, lean = 0;
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') pointer = event.offsetX / canvas.clientWidth - .5;
  });
  canvas.addEventListener('pointerleave', () => { pointer = 0; });
  let t = 0, frame = 0, last = 0, visible = false;
  const palette = getComputedStyle(document.documentElement);
  const inks = ['--ink', '--flame'].map(key => palette.getPropertyValue(key).trim());
  const paper = palette.getPropertyValue('--paper').trim();
  function draw() {
    ctx.setTransform(canvas.width / 720, 0, 0, canvas.height / 540, 0, 0);
    ctx.clearRect(0, 0, 720, 540);
    ctx.translate(360, 270);
    ctx.scale(.905, .905);
    ctx.rotate(-.43 + lean * .14 + .085 * Math.sin(t + seed * 5));
    const rings = [];
    for (let channel = 0; channel < 2; channel++) {
      const sign = channel ? 1 : -1;
      const phase = t + seed * 1.7 + channel * 1.5;
      const pitch = sign * (.74 + .25 * Math.sin(phase));
      for (let i = 0; i < 172; i++) {
        const a = tau * i / 172;
        const r = 154 + 12 * Math.cos(3 * a + phase);
        const x = sign * 122 + r * Math.cos(a);
        const y = r * Math.sin(a) * Math.cos(pitch);
        const z = r * Math.sin(a) * Math.sin(pitch);
        const width = 75 + 16 * Math.cos(2 * a + phase) + 5 * Math.cos(5 * a - phase);
        rings.push({x, y, z, width, channel, angle: Math.atan2(Math.sin(a), Math.cos(a) * Math.cos(pitch)),
          depth: Math.abs(Math.cos(a) * Math.sin(pitch))});
      }
    }
    ctx.fillStyle = paper;
    ctx.lineWidth = 3.15;
    for (const ring of rings.sort((a,b) => a.z - b.z)) {
      ctx.beginPath();
      ctx.ellipse(ring.x, ring.y, ring.width, ring.width * ring.depth, ring.angle, 0, tau);
      ctx.strokeStyle = inks[ring.channel];
      ctx.fill();
      ctx.stroke();
    }
  }
  function resize() {
    const w = Math.min(1800, Math.ceil(canvas.clientWidth * Math.min(2, Math.max(1.5, devicePixelRatio))));
    if (w > 0) {
      canvas.width = w;
      canvas.height = Math.round(w * .75);
      draw();
    }
  }
  function tick(now) {
    if (now - last >= 40) {
      lean += (pointer - lean) * .12;
      t += Math.min(now - last, 100) * .00025;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && document.documentElement.dataset.motion === 'on') {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  canvas.hidden = false;
  resize();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('mymio-motion', sync);
  const remix = controls.querySelector('[data-remix]');
  remix.hidden = false;
  remix.addEventListener('click', () => { seed = (seed + 1) % 9; t = 0; draw(); });
})();
