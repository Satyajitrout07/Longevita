import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  Check,
  Plus,
  Clock,
  FlaskConical,
  Sparkles,
} from 'lucide-react';
import { formatInr } from '../../data/healthTestingData';

export default function TestAccordionCard({
  test,
  categoryName,
  isExpanded,
  isSelected,
  onToggleExpand,
  onToggleSelect,
}) {
  const prefersReducedMotion = useReducedMotion();
  const panelId = `test-panel-${test.id}`;

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-[22px] border transition-all duration-200 ${
        isSelected
          ? 'bg-white dark:bg-[#0B1E2E] border-[#0A1720] dark:border-teal-500/50 ring-1 ring-[#16B8A6]/45 shadow-[0_18px_40px_-20px_rgba(10,23,32,0.22)]'
          : 'bg-white/95 dark:bg-[#0B1E2E]/90 hover:bg-white dark:hover:bg-[#0E2436] border-[#0A1720]/10 dark:border-slate-700/70 hover:border-[#16B8A6]/55 shadow-[0_10px_28px_-18px_rgba(10,23,32,0.1)] hover:shadow-[0_16px_36px_-18px_rgba(10,23,32,0.16)]'
      }`}
    >
      <div className="p-5 sm:p-6">
        {/* Top Metadata + Selection Action Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            {categoryName && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#F7F3EB] dark:bg-slate-800 text-[#0A1720] dark:text-slate-100 text-[11px] font-semibold">
                {categoryName}
              </span>
            )}
            {test.popular && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#16B8A6]/12 text-[#0D9488] border border-[#16B8A6]/25 text-[11px] font-bold">
                <Sparkles className="w-3 h-3" />
                Popular
              </span>
            )}
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {test.sampleType}
            </span>
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <div className="text-right">
              <span className="text-sm font-bold text-[#0A1720] dark:text-white">
                {formatInr(test.placeholderPrice)}
              </span>
              <span className="block text-[9.5px] font-medium text-slate-400 leading-none">
                Est. placeholder
              </span>
            </div>

            <button
              type="button"
              onClick={() => onToggleSelect(test.id)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                isSelected
                  ? 'bg-[#0D9488] text-white shadow-sm ring-1 ring-[#0D9488]/40 hover:bg-[#0F766E] dark:bg-[#14B8A6] dark:text-[#06241F] dark:hover:bg-[#2DD4BF]'
                  : 'bg-[#EDFAF5] text-[#0A1720] border border-[#0A1720]/12 hover:border-[#16B8A6] hover:bg-[#D1FAE5] dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600 dark:hover:bg-slate-700'
              }`}
            >
              {isSelected ? (
                <>
                  <span className="w-4 h-4 rounded-full bg-[#16B8A6] text-[#0A1720] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>Selected</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>Select</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Header Trigger */}
        <button
          type="button"
          onClick={() => onToggleExpand(test.id)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="w-full text-left group flex items-start justify-between gap-4 rounded-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-4"
        >
          <div className="min-w-0">
            <h4 className="text-[17px] sm:text-[18px] font-bold text-[#0A1720] dark:text-white tracking-[-0.02em] group-hover:text-[#0D9488] dark:group-hover:text-teal-300 transition-colors">
              {test.name}
            </h4>
            <p className="text-[13.5px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-[1.6] mt-1">
              {test.shortDescription}
            </p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0D9488]">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>
                {test.biomarkers.length} illustrative biomarkers ·{' '}
                {isExpanded ? 'Hide details' : 'View biomarkers & prep'}
              </span>
            </div>
          </div>

          <span
            aria-hidden="true"
            className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center border transition-all duration-200 mt-0.5 ${
              isExpanded
                ? 'bg-[#0A1720] dark:bg-teal-500 dark:text-[#06131D] text-white border-[#0A1720] dark:border-teal-500 rotate-180'
                : 'bg-[#FCFBF7] dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-[#0A1720]/10 dark:border-slate-600 group-hover:border-[#16B8A6] group-hover:text-[#0D9488]'
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        {/* Expandable Accordion Details */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={panelId}
              key="content"
              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-5 mt-5 border-t border-[#0A1720]/8 dark:border-slate-700 space-y-4">
                {/* Biomarker Information */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h5 className="text-xs font-bold uppercase tracking-[0.1em] text-[#0A1720] dark:text-white">
                      Illustrative Biomarkers Included
                    </h5>
                    <span className="text-[11px] text-slate-500">
                      Educational overview
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {test.biomarkers.map((marker) => (
                      <div
                        key={marker.name}
                        className="rounded-xl bg-[#FCFBF7] dark:bg-slate-800/70 border border-[#0A1720]/8 dark:border-slate-700 px-3.5 py-2.5"
                      >
                        <div className="text-[13px] font-bold text-[#0A1720] dark:text-white">
                          {marker.name}
                        </div>
                        <div className="text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
                          {marker.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Test Preparation Info */}
                {test.preparation && (
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F3EB] dark:bg-slate-800/70 border border-[#0A1720]/8 dark:border-slate-700 px-3.5 py-3">
                    <Clock className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-[#0A1720] dark:text-white">
                        Preparation guidance:{' '}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {test.preparation}
                      </span>
                    </div>
                  </div>
                )}

                <p className="text-[11px] text-slate-400">
                  Illustrative panel structure and estimate for exploration only. Final clinical test specifications and pricing are confirmed during booking.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
