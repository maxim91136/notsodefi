'use client';

import { useEffect, useRef } from 'react';

/**
 * Hero picture of the "Röntgen" design: a network that looks decentralized,
 * a scan beam sweeps through it and shows the few hubs (mining pools) that most nodes really hang on.
 * Purely decorative (aria-hidden); the numbers it shows are given as text next to it.
 * Stops when off screen; with prefers-reduced-motion it draws one still, fully scanned frame.
 */
export function XrayHero({ hubs, hubLabel }: { hubs: number; hubLabel: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const x = c.getContext('2d');
    if (!x) return;
    const nHubs = Math.max(1, Math.min(6, Math.round(hubs)));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dp = 1;
    let nodes: { x: number; y: number; h: number; r: number; ph: number }[] = [];
    let hubPts: [number, number][] = [];

    const init = () => {
      dp = Math.min(2, window.devicePixelRatio || 1);
      W = c.width = c.offsetWidth * dp;
      H = c.height = c.offsetHeight * dp;
      const tall = H > W;
      const cx = tall ? W * 0.5 : W * 0.68;
      const cy = tall ? 175 * dp : H * 0.46;
      const R = tall ? W * 0.42 : Math.min(W, H) * 0.48;
      hubPts = Array.from({ length: nHubs }, (_, k) => {
        const a = -2.2 + (k * 6.283) / nHubs;
        const rr = R * (nHubs === 1 ? 0 : 0.34);
        return [cx + Math.cos(a) * rr * 1.15, cy + Math.sin(a) * rr * 0.85] as [number, number];
      });
      let s = 7;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const n = W < 900 * dp ? 260 : 620;
      nodes = [];
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.283;
        const r = Math.pow(rnd(), 0.6) * R * (1.1 + 0.25 * Math.sin(a * 3));
        const px = cx + Math.cos(a) * r * 1.25;
        const py = cy + Math.sin(a) * r * 0.8;
        let best = 0, bd = Infinity;
        hubPts.forEach((h, k) => {
          const d = Math.hypot(h[0] - px, h[1] - py);
          if (d < bd) { bd = d; best = k; }
        });
        nodes.push({ x: px, y: py, h: best, r: 0.6 + rnd() * 1.8, ph: rnd() * 6 });
      }
    };

    const draw = (t: number) => {
      x.clearRect(0, 0, W, H);
      const sx = still ? W * 2 : ((t / 5200) % 1.35) * W * 1.1 - W * 0.05;
      x.lineWidth = 0.5 * dp;
      x.strokeStyle = 'rgba(120,150,210,.16)';
      x.beginPath();
      for (let i = 0; i < nodes.length; i += 2) {
        const a = nodes[i], b = nodes[(i * 7 + 3) % nodes.length];
        if (a.x > sx && b.x > sx && Math.hypot(a.x - b.x, a.y - b.y) < 140 * dp) { x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); }
      }
      x.stroke();
      x.strokeStyle = 'rgba(255,59,92,.22)';
      x.beginPath();
      for (const n of nodes) if (n.x < sx) { const h = hubPts[n.h]; x.moveTo(n.x, n.y); x.lineTo(h[0], h[1]); }
      x.stroke();
      for (const n of nodes) {
        x.fillStyle = n.x < sx ? 'rgba(255,120,140,.95)' : `rgba(190,215,255,${0.5 + 0.4 * Math.sin(t / 700 + n.ph)})`;
        x.beginPath(); x.arc(n.x, n.y, n.r * dp, 0, 7); x.fill();
      }
      hubPts.forEach((h, k) => {
        if (h[0] >= sx) return;
        const g = x.createRadialGradient(h[0], h[1], 0, h[0], h[1], 70 * dp);
        g.addColorStop(0, 'rgba(255,59,92,.9)'); g.addColorStop(1, 'rgba(255,59,92,0)');
        x.fillStyle = g; x.beginPath(); x.arc(h[0], h[1], 70 * dp, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(h[0], h[1], 7 * dp, 0, 7); x.fill();
        x.font = `700 ${12 * dp}px "JetBrains Mono", monospace`;
        x.fillStyle = '#ffd0d8';
        x.fillText(`${hubLabel} ${k + 1}`, h[0] + 14 * dp, h[1] - 12 * dp);
      });
      if (!still) {
        const g = x.createLinearGradient(sx - 160 * dp, 0, sx, 0);
        g.addColorStop(0, 'rgba(124,247,255,0)'); g.addColorStop(1, 'rgba(124,247,255,.22)');
        x.fillStyle = g; x.fillRect(sx - 160 * dp, 0, 160 * dp, H);
        x.fillStyle = 'rgba(180,252,255,.9)'; x.fillRect(sx, 0, 2 * dp, H);
      }
    };

    init();
    let raf = 0, visible = true, start: number | null = null;
    // ?scan=<ms> fixes the beam position (for screenshots and tests)
    const fixed = Number(new URLSearchParams(window.location.search).get('scan')) || 0;
    const loop = (t: number) => {
      if (start === null) start = t;
      draw(t - start + fixed);
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !still) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    });
    io.observe(c);
    const onResize = () => { init(); if (still) draw(0); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', onResize); };
  }, [hubs, hubLabel]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
