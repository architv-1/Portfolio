import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BEYOND_CODE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const GRID_COLS = 46;
const GRID_ROWS = 46;

/**
 * Map a raw step progress [0..1] between two steps so each step dwells
 * cleanly in a locked, sharp state near 0 and 1, with a crisp morph in [0.22..0.78].
 */
function easeTransition(t) {
  const start = 0.2;
  const end = 0.8;
  if (t <= start) return 0;
  if (t >= end) return 1;
  const n = (t - start) / (end - start);
  return n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2;
}

/**
 * Sample crisp grid-aligned dot coordinates for each of the 3 developer shapes:
 * 0: Code brackets < >
 * 1: Modular layout / architecture blocks
 * 2: Launch rocket
 */
function buildShapePoints(shapeIndex, size) {
  const offscreen = document.createElement('canvas');
  offscreen.width = GRID_COLS;
  offscreen.height = GRID_ROWS;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return [];

  ctx.clearRect(0, 0, GRID_COLS, GRID_ROWS);
  ctx.strokeStyle = '#000';
  ctx.fillStyle = '#000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (shapeIndex === 0) {
    // Code brackets < >
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(16, 10);
    ctx.lineTo(5, 23);
    ctx.lineTo(16, 36);
    ctx.moveTo(30, 10);
    ctx.lineTo(41, 23);
    ctx.lineTo(30, 36);
    ctx.stroke();
  } else if (shapeIndex === 1) {
    // Modular architecture blocks (2 left + 1 tall right)
    ctx.lineWidth = 3.2;
    ctx.strokeRect(5, 5, 15, 15);
    ctx.strokeRect(5, 26, 15, 15);
    ctx.strokeRect(26, 5, 15, 36);
  } else {
    // Launch rocket
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(23, 4);
    ctx.quadraticCurveTo(34, 15, 32, 30);
    ctx.lineTo(14, 30);
    ctx.quadraticCurveTo(12, 15, 23, 4);
    ctx.closePath();
    ctx.stroke();

    // Window
    ctx.beginPath();
    ctx.arc(23, 18, 3.8, 0, Math.PI * 2);
    ctx.stroke();

    // Fins & exhaust
    ctx.beginPath();
    ctx.moveTo(15, 30);
    ctx.lineTo(9, 40);
    ctx.moveTo(31, 30);
    ctx.lineTo(37, 40);
    ctx.moveTo(23, 33);
    ctx.lineTo(23, 42);
    ctx.stroke();
  }

  const imgData = ctx.getImageData(0, 0, GRID_COLS, GRID_ROWS).data;
  const pts = [];
  const pad = size * 0.1;
  const cellW = (size - pad * 2) / (GRID_COLS - 1);
  const cellH = (size - pad * 2) / (GRID_ROWS - 1);

  for (let y = 0; y < GRID_ROWS; y += 1) {
    for (let x = 0; x < GRID_COLS; x += 1) {
      const alpha = imgData[(y * GRID_COLS + x) * 4 + 3];
      if (alpha > 80) {
        pts.push({
          x: pad + x * cellW,
          y: pad + y * cellH,
        });
      }
    }
  }

  return pts;
}

function buildParticlePool(size) {
  const shapes = [0, 1, 2].map((idx) => buildShapePoints(idx, size));
  const maxLen = Math.max(...shapes.map((s) => s.length));
  const center = size / 2;

  return Array.from({ length: maxLen }, (_, i) => {
    const angle = ((i * 137.508) % 360) * (Math.PI / 180);
    const radius = size * (0.18 + ((i * 29) % 100) / 300);

    const targets = shapes.map((shape) => {
      if (shape.length === 0) return { x: center, y: center };
      return shape[i % shape.length];
    });

    return {
      targets,
      sx: Math.cos(angle) * radius,
      sy: Math.sin(angle) * radius,
      r: i % 6 === 0 ? 2.4 : 1.9,
      isAccent: i % 4 === 0,
    };
  });
}

// Arc geometry for left SVG dial (circle center off-left so arc sweeps cleanly)
const ARC_CX = -170;
const ARC_CY = 180;
const ARC_R = 230;
const STEP_ANGLES_DEG = [-26, 0, 26];

function polarPoint(deg) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: ARC_CX + ARC_R * Math.cos(rad),
    y: ARC_CY + ARC_R * Math.sin(rad),
  };
}

export default function BeyondCodeSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const activeDotRef = useRef(null);
  const stepRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const trackEl = trackRef.current;
    const canvas = canvasRef.current;
    if (!trackEl || !canvas) return undefined;

    const canvasSize = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvasSize * dpr;
    canvas.height = canvasSize * dpr;
    const ctx2d = canvas.getContext('2d');
    const particles = buildParticlePool(canvasSize);

    const renderDots = (progress) => {
      if (!ctx2d) return;
      ctx2d.save();
      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2d.clearRect(0, 0, canvasSize, canvasSize);

      const maxStep = BEYOND_CODE.length - 1;
      const clamped = Math.max(0, Math.min(maxStep, progress));
      const fromIdx = Math.min(maxStep - 1, Math.floor(clamped));
      const toIdx = Math.min(maxStep, fromIdx + 1);
      const rawT = clamped - fromIdx;

      const morphT = easeTransition(rawT);
      // Scatter only during the transition window [0.2..0.8], 0 when settled on any step
      const spread = Math.sin(morphT * Math.PI);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const a = p.targets[fromIdx];
        const b = p.targets[toIdx];
        const x = a.x + (b.x - a.x) * morphT + p.sx * spread;
        const y = a.y + (b.y - a.y) * morphT + p.sy * spread;

        ctx2d.fillStyle = p.isAccent ? '#92592D' : '#E98A33';
        ctx2d.globalAlpha = 0.94 - spread * 0.2;
        ctx2d.beginPath();
        ctx2d.arc(x, y, p.r, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();
    };

    const updateStepsVisual = (progress) => {
      const steps = stepRefs.current.filter(Boolean);
      const maxStep = BEYOND_CODE.length - 1;
      const clamped = Math.max(0, Math.min(maxStep, progress));
      const fromIdx = Math.min(maxStep - 1, Math.floor(clamped));
      const rawT = clamped - fromIdx;
      const easedProgress = fromIdx + easeTransition(rawT);

      const nearest = Math.round(easedProgress);
      setActiveIndex((prev) => (prev !== nearest ? nearest : prev));

      if (activeDotRef.current) {
        const minDeg = STEP_ANGLES_DEG[0];
        const maxDeg = STEP_ANGLES_DEG[STEP_ANGLES_DEG.length - 1];
        const deg = minDeg + (easedProgress / maxStep) * (maxDeg - minDeg);
        const pt = polarPoint(deg);
        activeDotRef.current.setAttribute('cx', pt.x.toFixed(2));
        activeDotRef.current.setAttribute('cy', pt.y.toFixed(2));
      }

      steps.forEach((el, idx) => {
        const diff = idx - easedProgress;
        const dist = Math.min(1, Math.abs(diff));
        const yOffset = diff * 68;
        const blurPx = dist * 8;
        const opacity = Math.max(0, 1 - dist * 1.25);

        gsap.set(el, {
          y: yOffset,
          opacity,
          filter: `blur(${blurPx.toFixed(1)}px)`,
          pointerEvents: dist < 0.35 ? 'auto' : 'none',
        });
      });
    };

    renderDots(0);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        updateStepsVisual(0);

        ScrollTrigger.create({
          trigger: trackEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress * (BEYOND_CODE.length - 1);
            renderDots(p);
            updateStepsVisual(p);
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const initialDot = polarPoint(STEP_ANGLES_DEG[0]);

  return (
    <section
      id="beyond-code"
      ref={sectionRef}
      aria-labelledby="beyond-heading"
      className="bg-[var(--color-cream)] text-[#0E0E0E] border-t border-b border-[#382D2A]/12"
      style={{
        backgroundImage:
          'radial-gradient(rgba(56, 45, 42, 0.12) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      {/* Desktop & Tablet Sticky Interactive Stage */}
      <div
        ref={trackRef}
        className="hidden md:block relative h-[280vh] max-w-7xl mx-auto px-8 lg:px-14"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-between py-10 lg:py-14 overflow-hidden">
          {/* Top header bar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#382D2A]/12 pb-5">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[#92592D]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#E98A33]"
                  aria-hidden="true"
                />
                06 / Beyond Code
              </span>
              <span className="text-[#382D2A]/40" aria-hidden="true">
                ·
              </span>
              <h2
                id="beyond-heading"
                className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[#0E0E0E]"
              >
                How I Approach Building
              </h2>
            </div>

            <div className="font-mono text-xs tracking-[0.15em] text-[#0E0E0E]">
              <span className="font-semibold text-[#92592D]">
                0{activeIndex + 1}
              </span>{' '}
              <span className="text-[#382D2A]/60">/ 0{BEYOND_CODE.length}</span>
            </div>
          </div>

          {/* Main 3-column interactive body: Left SVG Arc Dial | Blurred Scroll Text | Spreading Dot Canvas */}
          <div className="relative flex-1 grid grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left SVG Arc Dial */}
            <div className="col-span-2 relative flex items-center justify-start">
              <svg
                viewBox="0 0 150 360"
                className="w-32 h-72 lg:w-36 lg:h-80 overflow-visible"
                aria-hidden="true"
              >
                {/* Smooth circular arc */}
                <circle
                  cx={ARC_CX}
                  cy={ARC_CY}
                  r={ARC_R}
                  fill="none"
                  stroke="rgba(56, 45, 42, 0.22)"
                  strokeWidth="1"
                />

                {/* Step markers & labels positioned radially on the arc */}
                {BEYOND_CODE.map((item, idx) => {
                  const pt = polarPoint(STEP_ANGLES_DEG[idx]);
                  const isActive = idx === activeIndex;
                  return (
                    <g key={item.number}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={3.5}
                        fill="#FFFAF5"
                        stroke="rgba(56, 45, 42, 0.35)"
                        strokeWidth="1.2"
                      />
                      <text
                        x={pt.x + 22}
                        y={pt.y + 4}
                        className="font-mono text-[13px]"
                        fill={isActive ? '#0E0E0E' : 'rgba(56, 45, 42, 0.45)'}
                        fontWeight={isActive ? '700' : '400'}
                      >
                        {item.number}
                      </text>
                    </g>
                  );
                })}

                {/* Glowing active orange indicator traveling smoothly along the arc */}
                <circle
                  ref={activeDotRef}
                  cx={initialDot.x}
                  cy={initialDot.y}
                  r={6}
                  fill="#E98A33"
                  stroke="rgba(233, 138, 51, 0.3)"
                  strokeWidth="7"
                />
              </svg>
            </div>

            {/* Center Scroll-Up & Blur Text Column */}
            <div className="col-span-5 relative h-80 flex items-center">
              {BEYOND_CODE.map((item, idx) => (
                <article
                  key={item.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className="absolute inset-x-0 will-change-transform"
                >
                  <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] font-semibold mb-3">
                    Principle {item.number}
                  </p>
                  <h3 className="font-display text-4xl lg:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#0E0E0E]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] lg:text-base leading-relaxed text-[#382D2A]">
                    {item.description}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-[11px] tracking-wide px-3.5 py-1.5 rounded-full bg-[#F5EDE6] border border-[#382D2A]/15 text-[#0E0E0E]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Right Spreading Dot-Matrix Canvas */}
            <div className="col-span-5 flex items-center justify-center">
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="w-[340px] h-[340px] lg:w-[420px] lg:h-[420px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Static Accessible Fallback */}
      <div className="md:hidden py-16 px-5 max-w-2xl mx-auto">
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-[#92592D] mb-2">
          06 / Beyond Code
        </p>
        <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0E0E0E] mb-8">
          How I Approach Building
        </h2>

        <div className="space-y-8">
          {BEYOND_CODE.map((item) => (
            <article
              key={item.number}
              className="border-t-2 border-[#E98A33] bg-[var(--color-cream)] pt-5"
            >
              <span className="font-mono text-xs tracking-[0.16em] text-[#92592D] font-semibold">
                {item.number}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0E0E0E]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#382D2A]">
                {item.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li
                    key={tag}
                    className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#F5EDE6] border border-[#382D2A]/15 text-[#0E0E0E]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
