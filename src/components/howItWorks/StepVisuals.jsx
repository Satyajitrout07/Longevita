import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CalendarCheck2,
  TestTube2,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  FileBarChart2,
  Check,
  Activity,
  TrendingUp,
  Clock,
} from 'lucide-react';

const FLOATING_PARTICLES = [
  { top: '12%', left: '10%', size: 4, delay: 0 },
  { top: '22%', right: '12%', size: 5, delay: 0.9 },
  { bottom: '18%', left: '16%', size: 3, delay: 1.6 },
  { bottom: '14%', right: '18%', size: 4, delay: 0.5 },
];

function AmbientParticles({ isActive }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLOATING_PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          style={{
            top: p.top,
            left: p.left,
            right: p.right,
            bottom: p.bottom,
            width: p.size,
            height: p.size,
          }}
          animate={
            prefersReducedMotion
              ? { opacity: isActive ? 0.55 : 0.25 }
              : {
                  y: [0, -7, 0],
                  opacity: isActive ? [0.35, 0.85, 0.35] : [0.18, 0.45, 0.18],
                }
          }
          transition={{
            duration: 3.4 + idx * 0.4,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-[#5EEAD4] shadow-[0_0_10px_rgba(22,184,166,0.75)]"
        />
      ))}
    </div>
  );
}

/**
 * Step 01: Premium 3D calendar + floating medical test icons + scheduling indicator
 */
export function ScheduleTestVisual({ isActive }) {
  const prefersReducedMotion = useReducedMotion();
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const dates = [12, 13, 14, 15, 16, 17, 18];

  return (
    <div className="relative h-[176px] w-full rounded-2xl bg-gradient-to-b from-[#E8F7F4] to-[#F4FFFC] dark:from-[#0E2436]/90 dark:to-[#071622]/90 border border-[#16B8A6]/20 dark:border-white/[0.08] overflow-hidden p-3.5 flex items-center justify-center">
      <AmbientParticles isActive={isActive} />

      {/* Soft teal ambient aura */}
      <div
        aria-hidden="true"
        className={`absolute w-36 h-36 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-[#16B8A6]/25 opacity-100' : 'bg-[#16B8A6]/10 opacity-70'
        }`}
      />

      {/* Floating medical test icon badges */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2.5 left-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/90 dark:bg-[#0F293D]/90 border border-[#16B8A6]/35 shadow-lg backdrop-blur-md"
      >
        <TestTube2 className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#5EEAD4]" />
        <span className="text-[10px] font-medium text-teal-800 dark:text-teal-100">Panel</span>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [3, -4, 3] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute bottom-2.5 right-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-xl bg-white/90 dark:bg-[#0F293D]/90 border border-emerald-400/30 shadow-lg backdrop-blur-md"
      >
        <HeartPulse className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#6EE7B7]" />
        <span className="text-[10px] font-medium text-emerald-800 dark:text-emerald-100">Home / Lab</span>
      </motion.div>

      {/* Layered 3D glass calendar */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: isActive ? 6 : 10,
                rotateY: isActive ? -4 : -8,
                scale: isActive ? 1.03 : 1,
              }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 w-[84%] max-w-[232px] rounded-xl bg-white/90 dark:bg-[#0C2133]/90 border border-[#16B8A6]/30 p-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md"
      >
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5">
            <CalendarCheck2 className="w-3.5 h-3.5 text-[#16B8A6]" />
            <span className="text-[11px] font-semibold text-[#0A1C2A] dark:text-white tracking-tight">
              Select Test Window
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#0D9488] dark:text-[#6EE7B7]">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-[#16B8A6] ${
                isActive && !prefersReducedMotion ? 'animate-ping' : ''
              }`}
            />
            08:30 AM
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {days.map((d, i) => (
            <span key={i} className="text-[9px] font-medium text-slate-400">
              {d}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {dates.map((date) => {
            const selected = date === 15;
            return (
              <div
                key={date}
                className={`relative py-1 rounded-md text-[10px] font-semibold transition-all duration-300 ${
                  selected
                    ? 'bg-[#16B8A6] text-[#06131D] shadow-[0_0_14px_rgba(22,184,166,0.75)]'
                    : 'bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300'
                }`}
              >
                {date}
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-slate-200/80 dark:border-white/[0.07]">
          <span className="text-[9.5px] text-slate-600 dark:text-slate-300 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#16B8A6]" />
            Profile tailored
          </span>
          <span className="text-[9.5px] font-semibold text-[#0D9488] dark:text-[#5EEAD4]">Confirmed</span>
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Step 02: Futuristic glassmorphism health dashboard (conceptual indicators only — no fabricated lab values)
 */
export function InsightsDashboardVisual({ isActive }) {
  const prefersReducedMotion = useReducedMotion();
  const pillars = [
    { label: 'Metabolic Axis', width: '78%', tone: 'from-[#16B8A6] to-[#6EE7B7]' },
    { label: 'Recovery Balance', width: '64%', tone: 'from-teal-400 to-cyan-300' },
    { label: 'Cardio Profile', width: '85%', tone: 'from-[#10B981] to-[#5EEAD4]' },
  ];

  const ringCircumference = 2 * Math.PI * 18;

  return (
    <div className="relative h-[176px] w-full rounded-2xl bg-gradient-to-b from-[#E8F7F4] to-[#F4FFFC] dark:from-[#0E2436]/90 dark:to-[#071622]/90 border border-[#16B8A6]/20 dark:border-white/[0.08] overflow-hidden p-3.5 flex items-center justify-center">
      <div
        aria-hidden="true"
        className={`absolute -top-6 right-4 w-32 h-32 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-[#16B8A6]/25 opacity-100' : 'bg-[#16B8A6]/10 opacity-70'
        }`}
      />

      {/* Floating secondary report card behind */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [-2, 3, -2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2.5 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/90 dark:bg-[#0F293D]/90 border border-[#16B8A6]/35 shadow-lg backdrop-blur-md"
      >
        <FileBarChart2 className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#5EEAD4]" />
        <span className="text-[10px] font-medium text-teal-800 dark:text-teal-100">Summary Ready</span>
      </motion.div>

      {/* Main layered dashboard card */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: isActive ? 1.025 : 1,
                y: isActive ? -2 : 0,
              }
        }
        transition={{ duration: 0.35 }}
        className="relative z-10 w-[88%] max-w-[244px] rounded-xl bg-white/90 dark:bg-[#0B2031]/90 border border-[#16B8A6]/25 p-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md"
      >
        <div className="flex items-center gap-3 mb-2.5">
          {/* Smoothly animated SVG ring */}
          <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 44 44" className="w-11 h-11 -rotate-90" aria-hidden="true">
              <circle
                cx="22"
                cy="22"
                r="18"
                className="stroke-slate-200 dark:stroke-white/10"
                strokeWidth="3.5"
                fill="none"
              />
              <motion.circle
                cx="22"
                cy="22"
                r="18"
                stroke="url(#insightsRingGrad)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={ringCircumference}
                initial={{ strokeDashoffset: prefersReducedMotion ? ringCircumference * 0.24 : ringCircumference }}
                whileInView={{ strokeDashoffset: ringCircumference * 0.24 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              />
              <defs>
                <linearGradient id="insightsRingGrad" x1="0" y1="0" x2="44" y2="44">
                  <stop stopColor="#16B8A6" />
                  <stop offset="1" stopColor="#6EE7B7" />
                </linearGradient>
              </defs>
            </svg>
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488] dark:text-[#6EE7B7] absolute" />
          </div>

          <div className="min-w-0">
            <div className="text-[11px] font-semibold text-[#0A1C2A] dark:text-white truncate">
              Biomarker Overview
            </div>
            <div className="text-[9.5px] text-slate-600 dark:text-slate-300 leading-snug">
              Visual breakdown & clinician notes
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {pillars.map((item, idx) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="text-slate-600 dark:text-slate-300 font-medium">{item.label}</span>
                <span className="text-[#0D9488] dark:text-[#5EEAD4] font-medium">Reviewed</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/[0.07] overflow-hidden">
                <motion.div
                  initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.75,
                    delay: prefersReducedMotion ? 0 : 0.15 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ width: item.width, transformOrigin: 'left' }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.tone}`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Step 03: Interactive health checklist + animated progress indicator
 */
export function TakeActionVisual({ isActive, checkedIds, onToggleItem }) {
  const prefersReducedMotion = useReducedMotion();
  const items = [
    { id: 'review', label: 'Clinician follow-up', tag: 'Guided' },
    { id: 'nutrition', label: 'Targeted nutrition focus', tag: 'Daily' },
    { id: 'sleep', label: 'Consistent sleep window', tag: 'Routine' },
  ];

  const completedCount = checkedIds.length;
  const progressPct = Math.round((completedCount / items.length) * 100);

  return (
    <div className="relative h-[176px] w-full rounded-2xl bg-gradient-to-b from-[#E8F7F4] to-[#F4FFFC] dark:from-[#0E2436]/90 dark:to-[#071622]/90 border border-[#16B8A6]/20 dark:border-white/[0.08] overflow-hidden p-3.5 flex items-center justify-center">
      <div
        aria-hidden="true"
        className={`absolute bottom-0 left-1/3 w-32 h-32 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-emerald-400/20 opacity-100' : 'bg-[#16B8A6]/10 opacity-70'
        }`}
      />

      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [-3, 2, -3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2.5 right-3 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#0F293D]/90 border border-emerald-400/35 text-[9.5px] font-semibold text-[#0D9488] dark:text-[#6EE7B7] shadow-md"
      >
        <Activity className="w-3 h-3" />
        <span>{progressPct}% Planned</span>
      </motion.div>

      <div className="relative z-10 w-[90%] max-w-[248px] rounded-xl bg-white/90 dark:bg-[#0B2031]/90 border border-[#16B8A6]/25 p-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-[#0A1C2A] dark:text-white">Action Checklist</span>
          <span className="text-[9.5px] font-medium text-slate-600 dark:text-slate-300">
            {completedCount}/{items.length} active
          </span>
        </div>

        {/* Interactive checklist items (relative z-20 so they sit cleanly above card stretched selector) */}
        <div className="space-y-1.5 relative z-20">
          {items.map((item) => {
            const checked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleItem(item.id);
                }}
                aria-pressed={checked}
                className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border text-left transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] ${
                  checked
                    ? 'bg-[#16B8A6]/14 border-[#16B8A6]/45 text-[#0A1C2A] dark:text-white'
                    : 'bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.07] text-slate-600 dark:text-slate-300 hover:border-[#16B8A6]/30'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-md flex items-center justify-center border transition-colors duration-200 shrink-0 ${
                      checked
                        ? 'bg-[#16B8A6] border-[#16B8A6] text-[#06131D]'
                        : 'border-slate-500 bg-transparent'
                    }`}
                  >
                    {checked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span className="text-[10px] font-medium truncate">{item.label}</span>
                </span>
                <span className="text-[9px] text-[#0D9488] dark:text-[#6EE7B7] font-medium shrink-0">
                  {item.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated progress bar */}
        <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/[0.07] overflow-hidden">
          <motion.div
            animate={{ width: `${Math.max(12, progressPct)}%` }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#16B8A6] to-[#6EE7B7]"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Step 04: Futuristic analytics trend curve + baseline-to-current comparison
 * (Neutral trend monitoring — never implies guaranteed health outcomes)
 */
export function TrackProgressVisual({ isActive }) {
  const prefersReducedMotion = useReducedMotion();

  const points = [
    { x: 16, y: 54, label: 'Baseline' },
    { x: 84, y: 40, label: 'Check-in' },
    { x: 152, y: 30, label: 'Current' },
  ];

  return (
    <div className="relative h-[176px] w-full rounded-2xl bg-gradient-to-b from-[#E8F7F4] to-[#F4FFFC] dark:from-[#0E2436]/90 dark:to-[#071622]/90 border border-[#16B8A6]/20 dark:border-white/[0.08] overflow-hidden p-3.5 flex items-center justify-center">
      <div
        aria-hidden="true"
        className={`absolute top-2 left-6 w-32 h-32 rounded-full blur-2xl transition-opacity duration-500 ${
          isActive ? 'bg-[#16B8A6]/25 opacity-100' : 'bg-[#16B8A6]/10 opacity-70'
        }`}
      />

      {/* Floating analytics mini card */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [-2, 3, -2] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-2.5 right-3 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 dark:bg-[#0F293D]/90 border border-[#16B8A6]/35 text-[9.5px] font-semibold text-[#0D9488] dark:text-[#5EEAD4] shadow-md"
      >
        <TrendingUp className="w-3 h-3" />
        <span>Trend View</span>
      </motion.div>

      <div className="relative z-10 w-[90%] max-w-[248px] rounded-xl bg-white/90 dark:bg-[#0B2031]/90 border border-[#16B8A6]/25 p-3 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-semibold text-[#0A1C2A] dark:text-white">Timeline Comparison</span>
          <span className="text-[9.5px] text-slate-600 dark:text-slate-300 flex items-center gap-1">
            <Clock className="w-2.5 h-2.5 text-[#16B8A6]" />
            Multi-cycle
          </span>
        </div>

        {/* Animated SVG trend chart */}
        <svg viewBox="0 0 172 68" className="w-full h-[68px] overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="trackAreaGrad" x1="0" y1="0" x2="0" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#16B8A6" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#16B8A6" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="trackLineGrad" x1="0" y1="0" x2="172" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#6EE7B7" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal gridlines */}
          <line x1="8" y1="22" x2="164" y2="22" className="stroke-slate-200 dark:stroke-white/10" strokeDasharray="3 3" />
          <line x1="8" y1="44" x2="164" y2="44" className="stroke-slate-200 dark:stroke-white/10" strokeDasharray="3 3" />

          {/* Soft gradient fill */}
          <motion.path
            d="M16 54 C48 50, 56 42, 84 40 C112 38, 124 32, 152 30 L152 64 L16 64 Z"
            fill="url(#trackAreaGrad)"
            initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
          />

          {/* Smooth trend line */}
          <motion.path
            d="M16 54 C48 50, 56 42, 84 40 C112 38, 124 32, 152 30"
            fill="none"
            stroke="url(#trackLineGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Data nodes */}
          {points.map((pt, i) => (
            <g key={pt.label}>
              {i === points.length - 1 && isActive && !prefersReducedMotion && (
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r="7"
                  fill="#16B8A6"
                  animate={{ opacity: [0.45, 0, 0.45], scale: [0.8, 1.5, 0.8] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={i === points.length - 1 ? 4 : 3}
                fill={i === points.length - 1 ? '#6EE7B7' : '#16B8A6'}
                stroke="#06131D"
                strokeWidth="1.5"
              />
            </g>
          ))}
        </svg>

        {/* Timeline previous -> current labels */}
        <div className="mt-1 pt-2 border-t border-slate-200/80 dark:border-white/[0.07] grid grid-cols-3 gap-1 text-center">
          <div className="rounded-md bg-slate-50 dark:bg-white/[0.03] px-1 py-1">
            <div className="text-[8.5px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Previous</div>
            <div className="text-[9.5px] font-semibold text-slate-700 dark:text-slate-200">Baseline</div>
          </div>
          <div className="rounded-md bg-slate-50 dark:bg-white/[0.03] px-1 py-1">
            <div className="text-[8.5px] uppercase tracking-wider text-slate-500 dark:text-slate-400">Mid</div>
            <div className="text-[9.5px] font-semibold text-slate-700 dark:text-slate-200">Check-in</div>
          </div>
          <div className="rounded-md bg-[#16B8A6]/15 border border-[#16B8A6]/35 px-1 py-1">
            <div className="text-[8.5px] uppercase tracking-wider text-[#0D9488] dark:text-[#6EE7B7]">Latest</div>
            <div className="text-[9.5px] font-semibold text-[#0A1C2A] dark:text-white">Current</div>
          </div>
        </div>
      </div>
    </div>
  );
}
