import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

/**
 * Translucent dark-glass card with lightweight 3D perspective tilt,
 * cursor-tracked radial teal sheen, and zero nested interactive elements.
 */
export default function TiltGlassCard({
  isActive,
  onSelect,
  index,
  children,
  stepNumber,
  category,
  title,
  controlsId,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [5.5, -5.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5.5, 5.5]);
  const glowLeft = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glowTop = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onPointerEnter={() => setIsHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className={`group relative h-full rounded-[26px] p-[1px] transition-shadow duration-300 ${
          isActive
            ? 'shadow-[0_24px_60px_-14px_rgba(22,184,166,0.28),0_0_0_1px_rgba(22,184,166,0.38)]'
            : 'shadow-[0_18px_45px_-16px_rgba(15,35,60,0.12)] dark:shadow-[0_18px_45px_-16px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_54px_-14px_rgba(22,184,166,0.18)]'
        }`}
      >
        {/* Subtle teal gradient border ring */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[26px] transition-opacity duration-300 ${
            isActive
              ? 'opacity-100 bg-gradient-to-br from-[#16B8A6]/85 via-[#6EE7B7]/40 to-[#16B8A6]/15'
              : 'opacity-70 group-hover:opacity-100 bg-gradient-to-br from-teal-400/40 via-slate-200/70 to-emerald-400/20 dark:from-teal-400/25 dark:via-white/10 dark:to-emerald-400/10 group-hover:from-[#16B8A6]/60 group-hover:via-emerald-300/25 group-hover:to-teal-500/10'
          }`}
        />

        {/* Translucent dark glass card surface */}
        <div
          className={`relative h-full rounded-[25px] overflow-hidden backdrop-blur-xl px-5 py-6 flex flex-col justify-between transition-colors duration-300 ${
            isActive
              ? 'bg-white dark:bg-[#0B1F2F]'
              : 'bg-white/90 dark:bg-[#091825] group-hover:bg-white dark:group-hover:bg-[#0B1C2B]'
          }`}
        >
          {/* Ambient inner top highlight */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b transition-opacity duration-300 ${
              isActive
                ? 'from-[#16B8A6]/18 via-emerald-400/5 to-transparent opacity-100'
                : 'from-slate-900/[0.04] dark:from-white/[0.04] to-transparent opacity-70 group-hover:opacity-100'
            }`}
          />

          {/* Pointer-tracked soft teal spotlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute w-48 h-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-opacity duration-300"
              style={{
                left: glowLeft,
                top: glowTop,
                opacity: isHovered || isActive ? 0.24 : 0,
                background:
                  'radial-gradient(circle, rgba(22,184,166,0.58) 0%, rgba(110,231,183,0.18) 45%, transparent 72%)',
              }}
            />
          )}

          {/* Active top-edge luminous bar */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#16B8A6] to-transparent transition-all duration-300 ${
              isActive
                ? 'w-3/5 opacity-100'
                : 'w-0 opacity-0 group-hover:w-2/5 group-hover:opacity-75'
            }`}
          />

          {/* Card header with primary accessible selection button (stretched over card) */}
          <div className="relative">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-[0.12em] uppercase border transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#16B8A6]/15 text-[#0D9488] dark:text-[#5EEAD4] border-[#16B8A6]/45'
                    : 'bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 group-hover:border-[#16B8A6]/35 group-hover:text-teal-700 dark:group-hover:text-teal-200'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#16B8A6] shadow-[0_0_8px_#16B8A6]'
                      : 'bg-slate-400 dark:bg-slate-400 group-hover:bg-[#16B8A6]'
                  }`}
                />
                {category}
              </span>

              <span
                className={`font-mono text-xs font-semibold tracking-wider transition-colors duration-200 ${
                  isActive ? 'text-[#0D9488] dark:text-[#5EEAD4]' : 'text-slate-500 dark:text-slate-400 group-hover:text-teal-700 dark:group-hover:text-teal-300'
                }`}
              >
                {stepNumber}
              </span>
            </div>

            <button
              type="button"
              onClick={onSelect}
              aria-pressed={isActive}
              aria-controls={controlsId}
              className="w-full text-left cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#091825] after:content-[''] after:absolute after:-inset-5 after:z-0"
            >
              <h3
                className={`text-[19px] sm:text-[20px] font-bold tracking-[-0.02em] transition-colors duration-200 flex items-center justify-between gap-2 ${
                  isActive
                    ? 'text-[#0A1C2A] dark:text-white'
                    : 'text-[#0A1C2A] dark:text-white group-hover:text-[#0D9488] dark:group-hover:text-[#CCFBF1]'
                }`}
              >
                <span>{title}</span>
                <span
                  aria-hidden="true"
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[11px] border transition-all duration-200 ${
                    isActive
                      ? 'bg-[#16B8A6] text-[#06131D] border-[#16B8A6] scale-100'
                      : 'bg-slate-100 dark:bg-white/[0.04] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-white/10 group-hover:border-[#16B8A6]/50 group-hover:text-[#0D9488] dark:group-hover:text-[#5EEAD4]'
                  }`}
                >
                  {isActive ? '●' : '→'}
                </span>
              </h3>
            </button>
          </div>

          {/* Visual scene + description body */}
          {children}
        </div>
      </motion.article>
    </motion.div>
  );
}
