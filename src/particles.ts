const IS_MOBILE = window.innerWidth < 768;
const PARTICLE_COUNT = IS_MOBILE ? 40 : 80;
const CONNECTION_DIST = IS_MOBILE ? 120 : 160;
const SPEED = 0.3;
const PARTICLE_RADIUS = IS_MOBILE ? 2 : 2.5;
const LINE_OPACITY = IS_MOBILE ? 0.15 : 0.22;
const DOT_OPACITY = IS_MOBILE ? 0.25 : 0.4;
const ACCENT = { r: 16, g: 163, b: 127 }; // --color-accent approx

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function initParticles(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let particles: Particle[] = [];
  let w = 0;
  let h = 0;
  let animId = 0;

  function resize() {
    const rect = canvas.parentElement!.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * SPEED * 2,
      vy: (Math.random() - 0.5) * SPEED * 2,
    }));
  }

  function draw() {
    ctx!.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONNECTION_DIST) {
          const opacity = LINE_OPACITY * (1 - dist / CONNECTION_DIST);
          ctx!.strokeStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${opacity})`;
          ctx!.lineWidth = 1;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
      }

      ctx!.fillStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${DOT_OPACITY})`;
      ctx!.beginPath();
      ctx!.arc(a.x, a.y, PARTICLE_RADIUS, 0, Math.PI * 2);
      ctx!.fill();
    }

    animId = requestAnimationFrame(draw);
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (prefersReduced.matches) return;

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => {
    cancelAnimationFrame(animId);
    resize();
    createParticles();
    draw();
  });
}
