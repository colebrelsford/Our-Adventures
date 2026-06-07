import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/* ─── Stage configs ─── */
const STAGE_CONFIG = [
  { emoji: '🐱', glow: '#7B6CF6', glowR: 90,  speed: 0.5,  amp: 4,  size: 72,  label: 'sleepy'    },
  { emoji: '🐱', glow: '#2DD4BF', glowR: 100, speed: 0.95, amp: 9,  size: 84,  label: 'kitten'    },
  { emoji: '😸', glow: '#4ADE80', glowR: 108, speed: 1.15, amp: 11, size: 90,  label: 'happy'     },
  { emoji: '😼', glow: '#A855F7', glowR: 116, speed: 0.8,  amp: 8,  size: 96,  label: 'cool'      },
  { emoji: '🙀', glow: '#FB923C', glowR: 122, speed: 1.35, amp: 13, size: 100, label: 'adventure' },
  { emoji: '😻', glow: '#FFD700', glowR: 130, speed: 1.0,  amp: 10, size: 108, label: 'legend'    },
];

/* ─── Hex → rgb helper ─── */
function hexRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

/* ─── Multi-layer glow ─── */
function drawGlow(ctx, cx, cy, color, R, t) {
  const pulse = 1 + Math.sin(t * 1.8) * 0.06;
  const rgb = hexRgb(color);

  // Outer soft bloom
  const g3 = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * pulse);
  g3.addColorStop(0, `rgba(${rgb},0.22)`);
  g3.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g3;
  ctx.beginPath(); ctx.ellipse(cx, cy, R * pulse, R * 0.82 * pulse, 0, 0, Math.PI * 2); ctx.fill();

  // Mid ring
  const g2 = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.62 * pulse);
  g2.addColorStop(0, `rgba(${rgb},0.38)`);
  g2.addColorStop(0.6, `rgba(${rgb},0.18)`);
  g2.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g2;
  ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.62 * pulse, R * 0.5 * pulse, 0, 0, Math.PI * 2); ctx.fill();

  // Hot core
  const g1 = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.28);
  g1.addColorStop(0, `rgba(${rgb},0.62)`);
  g1.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g1;
  ctx.beginPath(); ctx.ellipse(cx, cy, R * 0.28, R * 0.22, 0, 0, Math.PI * 2); ctx.fill();
}

/* ─── Accessories: all emoji composited precisely over the cat ─── */
function drawAccessory(ctx, label, cx, ey, size, t) {
  const EF = `"Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif`;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const em = (sz, glyph, x, y, alpha = 1, blur = 0, blurColor = '') => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `${sz}px ${EF}`;
    if (blur) { ctx.shadowColor = blurColor; ctx.shadowBlur = blur; }
    ctx.fillText(glyph, x, y);
    ctx.restore();
  };

  if (label === 'sleepy') {
    // 💤 floats up and right of head
    const py = ey - size * 0.52 + Math.sin(t * 0.65) * 5;
    em(size * 0.3, '💤', cx + size * 0.44, py, 0.88);
  }

  if (label === 'happy') {
    // 🎀 bow tucked between / on top of one ear
    em(size * 0.42, '🎀', cx + size * 0.26, ey - size * 0.47, 0.97);
    // orbiting ✨
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + t * 0.75;
      const alpha = 0.48 + Math.sin(t * 1.2 + i) * 0.36;
      em(size * 0.2, '✨', cx + Math.cos(a) * size * 0.76, ey + Math.sin(a) * size * 0.5, alpha);
    }
  }

  if (label === 'cool') {
    // 🕶️ laid directly over the cat's eye band
    em(size * 0.68, '🕶️', cx, ey - size * 0.07, 0.97);

    // gold chain drawn (no good chain emoji) — but slim & minimal
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(cx - size * 0.36, ey + size * 0.34);
    ctx.quadraticCurveTo(cx, ey + size * 0.43, cx + size * 0.36, ey + size * 0.34);
    ctx.stroke();
    ctx.setLineDash([]);
    // pendant — use ⭐ emoji so it matches
    em(size * 0.2, '⭐', cx, ey + size * 0.44, 0.9, 8, '#FFD700');
    ctx.restore();

    // orbiting ⭐
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + t * 0.52;
      const alpha = 0.42 + Math.sin(t + i) * 0.34;
      em(size * 0.19, '⭐', cx + Math.cos(a) * size * 0.82, ey + Math.sin(a) * size * 0.5, alpha);
    }
  }

  if (label === 'adventure') {
    // 🪖 military/explorer helmet sitting on top of head
    em(size * 0.52, '🪖', cx, ey - size * 0.5, 0.97);
    // 🧣 scarf peeking below chin, offset so it looks worn
    em(size * 0.38, '🧣', cx + size * 0.28, ey + size * 0.38, 0.88);
    // orbiting ⚡
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + t * 1.1;
      const alpha = 0.46 + Math.sin(t * 1.4 + i) * 0.38;
      em(size * 0.22, '⚡', cx + Math.cos(a) * size * 0.84, ey + Math.sin(a) * size * 0.5, alpha);
    }
  }

  if (label === 'legend') {
    // 👑 crown glowing above head
    em(size * 0.54, '👑', cx, ey - size * 0.52, 1.0, 22, '#FFD700');

    // spinning dashed halo ring
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.strokeStyle = '#FFD700';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([7, 5]);
    ctx.lineDashOffset = -t * 24;
    ctx.beginPath();
    ctx.ellipse(cx, ey, size * 0.74, size * 0.54, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // orbiting ❤️ + ⭐ alternating
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + t * 0.62;
      const fsz = size * (0.18 + Math.sin(t * 0.9 + i) * 0.03);
      const alpha = 0.52 + Math.sin(t + i) * 0.36;
      em(fsz, i % 2 === 0 ? '❤️' : '⭐',
        cx + Math.cos(a) * size * 0.88,
        ey + Math.sin(a) * size * 0.52, alpha);
    }

    // subtle light rays
    ctx.save();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 0.1;
      ctx.globalAlpha = 0.12 + Math.sin(t * 1.4 + i) * 0.07;
      ctx.strokeStyle = '#FFD700';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * size * 0.58, ey + Math.sin(a) * size * 0.44);
      ctx.lineTo(cx + Math.cos(a) * size * 0.88, ey + Math.sin(a) * size * 0.66);
      ctx.stroke();
    }
    ctx.restore();
  }

  ctx.restore();
}

/* ─── Main canvas component ─── */
function CatCanvas({ config, stageLevel }) {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const W = 220, H = 230;
    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = `${W}px`;
    canvas.style.height = `${H}px`;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const cx = W / 2;
    const cy = H / 2 + 14;
    let start = null;

    function frame(ts) {
      if (!start) start = ts;
      const t = (ts - start) / 1000;
      ctx.clearRect(0, 0, W, H);

      const floatY = Math.sin(t * config.speed) * config.amp;
      const ey = cy + floatY;

      // ── Glow layers ──
      drawGlow(ctx, cx, ey, config.glow, config.glowR, t);

      // ── Ground shadow ──
      ctx.save();
      ctx.globalAlpha = 0.16 - Math.abs(floatY) * 0.005;
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.ellipse(cx, cy + config.size * 0.52 + 6, config.size * 0.42, config.size * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // ── Emoji ──
      ctx.save();
      ctx.font = `${config.size}px "Apple Color Emoji", "Noto Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = config.glow;
      ctx.shadowBlur  = 28;
      ctx.fillText(config.emoji, cx, ey);
      // Second pass: brighter core glow
      ctx.shadowBlur = 12;
      ctx.globalAlpha = 0.6;
      ctx.fillText(config.emoji, cx, ey);
      ctx.restore();

      // ── Accessories ──
      drawAccessory(ctx, config.label, cx, ey, config.size, t);

      rafRef.current = requestAnimationFrame(frame);
    }

    rafRef.current = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafRef.current);
  }, [config, stageLevel]);

  return <canvas ref={canvasRef} style={{ display: 'block' }} />;
}

export default function CatCharacter({ stageLevel = 0 }) {
  const config = STAGE_CONFIG[Math.min(stageLevel, 5)];

  return (
    <motion.div
      key={stageLevel}
      initial={{ scale: 0.4, opacity: 0, y: 30 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.4, opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 250, damping: 18 }}
      style={{ display: 'flex', justifyContent: 'center' }}
    >
      <CatCanvas config={config} stageLevel={stageLevel} />
    </motion.div>
  );
}
