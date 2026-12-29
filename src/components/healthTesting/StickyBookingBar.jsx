import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, Trash2, X, ClipboardCheck } from 'lucide-react';
import { formatInr } from '../../data/healthTestingData';

export default function StickyBookingBar({
  selectedTests,
  totalPlaceholderPrice,
  onRemoveTest,
  onClearAll,
  onContinue,
}) {
  const prefersReducedMotion = useReducedMotion();
  const count = selectedTests.length;

  return (
    <div
      className="sticky bottom-3 sm:bottom-5 z-30 mt-6 sm:mt-8 pointer-events-none"
      role="region"
      aria-label="Selected health tests booking summary"
      aria-live="polite"
    >
      <motion.div
        layout={!prefersReducedMotion}
        className={`pointer-events-auto mx-auto max-w-6xl rounded-[24px] border backdrop-blur-xl transition-all duration-300 ${
          count > 0
            ? 'bg-[#0A1720]/95 border-[#16B8A6]/45 text-white shadow-[0_24px_60px_-14px_rgba(10,23,32,0.55)]'
            : 'bg-white/92 dark:bg-[#0B1E2E]/95 border-[#0A1720]/12 dark:border-slate-700/70 text-[#0A1720] dark:text-slate-100 shadow-[0_14px_34px_-14px_rgba(10,23,32,0.16)]'
        }`}
      >
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-5">
          {/* Left: Count + Selected Test Summary */}
          <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 font-bold text-sm transition-colors ${
                count > 0
                  ? 'bg-[#16B8A6] text-[#0A1720]'
                  : 'bg-[#F7F3EB] dark:bg-slate-800 text-slate-500 dark:text-slate-300 border border-[#0A1720]/10 dark:border-slate-600'
              }`}
            >
              {count > 0 ? count : <ClipboardCheck className="w-4 h-4" />}
            </div>

            <div className="min-w-0 flex-1">
              {count === 0 ? (
                <div>
                  <p className="text-sm font-bold text-[#0A1720] dark:text-white">
                    Build your preventive test selection
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Select any panels above to compare and prepare your booking summary.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-white">
                      {count} {count === 1 ? 'test' : 'tests'} selected
                    </span>
                    <span className="text-xs text-slate-400 hidden sm:inline">·</span>
                    <span className="text-xs text-slate-300 truncate max-w-[260px] sm:hidden">
                      {selectedTests.map((t) => t.name).join(', ')}
                    </span>
                  </div>

                  {/* Desktop/Tablet removable chips */}
                  <div className="hidden sm:flex flex-wrap items-center gap-1.5 mt-1.5">
                    <AnimatePresence initial={false}>
                      {selectedTests.slice(0, 3).map((test) => (
                        <motion.span
                          key={test.id}
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-[11.5px] font-medium text-teal-100"
                        >
                          <span className="truncate max-w-[160px]">{test.name}</span>
                          <button
                            type="button"
                            onClick={() => onRemoveTest(test.id)}
                            aria-label={`Remove ${test.name}`}
                            className="p-0.5 rounded-full hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </motion.span>
                      ))}
                    </AnimatePresence>
                    {count > 3 && (
                      <span className="text-[11px] font-semibold text-[#5EEAD4] px-1.5">
                        +{count - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Placeholder Pricing + Clear + Book CTA */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#0A1720]/10 dark:border-white/10">
            <div className="text-left sm:text-right">
              <div
                className={`text-[10.5px] font-medium uppercase tracking-wider ${
                  count > 0 ? 'text-slate-400' : 'text-slate-400'
                }`}
              >
                Est. Placeholder Total
              </div>
              <div
                className={`text-base sm:text-lg font-extrabold tracking-tight ${
                  count > 0 ? 'text-white' : 'text-slate-400'
                }`}
              >
                {count > 0 ? `${formatInr(totalPlaceholderPrice)}*` : '—'}
              </div>
            </div>

            {count > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6]"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}

            <button
              type="button"
              disabled={count === 0}
              onClick={onContinue}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] ${
                count > 0
                  ? 'bg-[#16B8A6] hover:bg-[#2DD4BF] text-[#0A1720] shadow-[0_8px_24px_-6px_rgba(22,184,166,0.6)] cursor-pointer active:scale-[0.98]'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>Book Tests</span>
              <ArrowRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  count > 0 ? 'group-hover:translate-x-0.5' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
