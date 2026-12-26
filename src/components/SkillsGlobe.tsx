'use client';

import * as React from 'react';

type Point = [x: number, y: number, z: number];

/** Evenly spread points on a unit sphere. */
function sphere(count: number): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) * 2) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
}

const DOTS = sphere(900);

export function SkillsGlobe({ skills }: { skills: string[] }) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    const host = canvas?.parentElement;
    if (!canvas || !ctx || !host) return;

    const labels = sphere(skills.length);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const font = getComputedStyle(canvas).fontFamily;
    const pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    let visible = false;
    let raf = 0;

    const draw = (seconds: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const radius = Math.min(w, h) * 0.36;
      const ry = seconds * 0.22 + eased.x * 1.1;
      const rx = 0.32 + eased.y * 0.6;
      const [cy, sy, cx, sx] = [Math.cos(ry), Math.sin(ry), Math.cos(rx), Math.sin(rx)];

      const project = ([x, y, z]: Point, spread = 1) => {
        const a = (x * cy + z * sy) * spread;
        const b = (z * cy - x * sy) * spread;
        const depth = y * spread * sx + b * cx;
        const scale = 1 / (1 - depth * 0.24);
        return {
          x: w / 2 + a * radius * scale,
          y: h / 2 + (y * spread * cx - b * sx) * radius * scale,
          depth,
          scale,
        };
      };

      for (const dot of DOTS) {
        const p = project(dot);
        ctx.fillStyle = `rgba(255,180,0,${0.1 + (p.depth + 1) * 0.24})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 * p.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      labels
        .map((point, i) => ({ ...project(point, 1.08), text: skills[i] }))
        .sort((a, b) => a.depth - b.depth)
        .forEach(({ x, y, depth, text }) => {
          const near = (depth + 1.08) / 2.16;
          const front = depth > 0;
          const size = radius * 0.088 * (0.55 + near * 0.6);
          ctx.font = `600 ${size}px ${font}`;
          const width = ctx.measureText(text).width + size * 1.3;
          const height = size * 1.9;
          ctx.globalAlpha = front ? 1 : 0.35 + near;
          ctx.fillStyle = front ? '#f6f1ea' : '#4a4033';
          ctx.beginPath();
          ctx.roundRect(x - width / 2, y - height / 2, width, height, height / 2);
          ctx.fill();
          ctx.fillStyle = front ? '#1b1508' : '#d3c9bc';
          ctx.fillText(text, x, y + size * 0.05);
          ctx.globalAlpha = 1;
        });
    };

    const frame = (now: number) => {
      eased.x += (pointer.x - eased.x) * 0.05;
      eased.y += (pointer.y - eased.y) * 0.05;
      draw(now / 1000);
      raf = requestAnimationFrame(frame);
    };

    // Animate only while on screen; with reduced motion, draw a single frame.
    const update = () => {
      cancelAnimationFrame(raf);
      if (motion.matches) draw(4);
      else if (visible) raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const resize = new ResizeObserver(update);
    inView.observe(canvas);
    resize.observe(canvas);
    motion.addEventListener('change', update);
    host.addEventListener('pointermove', onPointerMove);
    document.fonts.ready.then(update);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      inView.disconnect();
      resize.disconnect();
      motion.removeEventListener('change', update);
      host.removeEventListener('pointermove', onPointerMove);
    };
  }, [skills]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`Slowly turning globe of skills: ${skills.join(', ')}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
