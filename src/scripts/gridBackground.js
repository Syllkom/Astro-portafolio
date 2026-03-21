export function initGrid(canvasId, options = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const cfg = {
    cols:   options.cols   ?? 20,
    rows:   options.rows   ?? 12,
    spread: options.spread ?? 1.7,
    color:  options.color  ?? '255,255,255',
  };

  let W, H, t = 0;
  let mouseX = 0.5, mouseY = 0.5;
  let currentVX = 0.5, currentVY = 0.38;
  let raf;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function onMouseMove(e) {
    const r = canvas.getBoundingClientRect();
    mouseX = (e.clientX - r.left) / r.width;
    mouseY = (e.clientY - r.top)  / r.height;
  }

  function onTouchMove(e) {
    const r = canvas.getBoundingClientRect();
    mouseX = (e.touches[0].clientX - r.left) / r.width;
    mouseY = (e.touches[0].clientY - r.top)  / r.height;
  }

  window.addEventListener('mousemove', onMouseMove);
  canvas.addEventListener('touchmove', onTouchMove, { passive: true });

  function draw() {
    const targetVX = 0.3  + mouseX * 0.4;
    const targetVY = 0.28 + mouseY * 0.18;

    currentVX += (targetVX - currentVX) * 0.04;
    currentVY += (targetVY - currentVY) * 0.04;

    const vx = W * currentVX;
    const vy = H * currentVY;

    ctx.clearRect(0, 0, W, H);

    const c = cfg.color;

    for (let r = 0; r <= cfg.rows; r++) {
      const p     = r / cfg.rows;
      const ease  = Math.pow(p, 2.0);
      const y     = vy + (H - vy) * ease;
      const xL    = vx - cfg.spread * W * ease;
      const xR    = vx + cfg.spread * W * ease;
      const alpha = 0.03 + ease * 0.22;

      ctx.strokeStyle = `rgba(${c},${alpha})`;
      ctx.lineWidth   = 0.5;
      ctx.beginPath();
      ctx.moveTo(xL, y);
      ctx.lineTo(xR, y);
      ctx.stroke();
    }

    for (let col = 0; col <= cfg.cols; col++) {
      const p     = col / cfg.cols;
      const xBase = W * p * 1.4 - W * 0.2;
      const alpha = 0.04 + Math.sin(p * Math.PI) * 0.18;

      ctx.strokeStyle = `rgba(${c},${alpha})`;
      ctx.lineWidth   = 0.5;
      ctx.beginPath();
      ctx.moveTo(vx, vy);
      ctx.lineTo(xBase, H + 10);
      ctx.stroke();
    }

    const grd = ctx.createRadialGradient(vx, vy, 0, vx, vy, W * 0.55);
    grd.addColorStop(0,   `rgba(${c},0.10)`);
    grd.addColorStop(0.4, `rgba(${c},0.04)`);
    grd.addColorStop(1,   `rgba(${c},0)`);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    const scanP = (Math.sin(t * 0.35) * 0.5 + 0.5) * 0.65 + 0.05;
    const scanY = vy + (H - vy) * scanP;
    const scanG = ctx.createLinearGradient(0, scanY - 18, 0, scanY + 10);
    scanG.addColorStop(0,   `rgba(${c},0)`);
    scanG.addColorStop(0.6, `rgba(${c},0.07)`);
    scanG.addColorStop(1,   `rgba(${c},0)`);
    ctx.fillStyle = scanG;
    ctx.fillRect(0, scanY - 18, W, 28);

    t += 0.016;
    raf = requestAnimationFrame(draw);
  }

  raf = requestAnimationFrame(draw);

  return function destroy() {
    cancelAnimationFrame(raf);
    window.removeEventListener('mousemove', onMouseMove);
    canvas.removeEventListener('touchmove', onTouchMove);
    ro.disconnect();
  };
}