import React, { useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import authScenic from '../assets/auth-scenic.webp';

const ABOUT_PILLARS = [
  {
    id: 'proactive',
    label: 'Proactive Focus',
    icon: ShieldCheck,
    headline: 'Shift from reactive visits to steady awareness.',
    detail:
      'Longevita is built around regular preventive check-ins so you can spot patterns early and make informed lifestyle or clinical decisions with confidence.',
    points: [
      'Personalized baseline panels matched to your profile',
      'Clear reminders that fit naturally into your routine',
    ],
  },
  {
    id: 'clinical',
    label: 'Clinical Context',
    icon: Stethoscope,
    headline: 'Numbers explained in plain language, backed by clinicians.',
    detail:
      'Raw lab sheets are hard to interpret alone. Our platform pairs structured visual summaries with clinician guidance so every report translates into clear next steps.',
    points: [
      'Clinician-guided reviews for structured care context',
      'Actionable takeaways tailored to your health history',
    ],
  },
  {
    id: 'continuity',
    label: 'Continuity',
    icon: Compass,
    headline: 'One connected timeline as your health evolves.',
    detail:
      'Appointments, lab reports, and tracked markers live together in one calm workspace—helping you and your care team compare trends across every cycle.',
    points: [
      'Side-by-side historical and current check-in context',
      'Unified Member and Clinician workflows without silos',
    ],
  },
];

const ECOSYSTEM_NODES = [
  {
    title: 'Member Care',
    subtitle: 'Guided testing & insights',
    icon: HeartHandshake,
  },
  {
    title: 'Clinical Review',
    subtitle: 'Structured care context',
    icon: Stethoscope,
  },
  {
    title: 'Unified Timeline',
    subtitle: 'Connected follow-ups',
    icon: Layers,
  },
];

export default function About({ onNavigate }) {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activePillar = ABOUT_PILLARS[activePillarIndex];
  const ActiveIcon = activePillar.icon;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative overflow-hidden bg-[#F7FBFA] dark:bg-[#07131D] text-slate-800 dark:text-slate-100 py-12 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-slate-800/70 scroll-mt-20 transition-colors duration-300"
      >
        {/* Subtle organic ambient background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-0 w-[520px] h-[420px] rounded-full bg-gradient-to-br from-[#CCFBF1]/55 dark:from-teal-950/35 via-[#D1FAE5]/30 dark:via-emerald-950/20 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-[480px] h-[380px] rounded-full bg-gradient-to-tl from-[#BAE6FD]/35 dark:from-sky-950/25 via-[#E6FAF7]/40 dark:via-teal-950/20 to-transparent blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Editorial Glassmorphic Visual */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto max-w-[540px] rounded-[32px] p-[1px] bg-gradient-to-br from-[#16B8A6]/45 via-white/70 to-emerald-400/30 dark:from-[#16B8A6]/50 dark:via-white/10 dark:to-emerald-400/20 shadow-[0_28px_70px_-20px_rgba(10,28,42,0.18)] dark:shadow-[0_28px_70px_-20px_rgba(0,0,0,0.7)]">
                <div className="relative overflow-hidden rounded-[31px] bg-white dark:bg-[#0A1C2A]">
                  <img
                    src={authScenic}
                    alt="Person sitting peacefully overlooking a mountain lake, representing calm preventive wellbeing"
                    className="h-[220px] w-full select-none object-cover object-center sm:h-[380px] lg:h-[490px]"
                    loading="lazy"
                  />

                  {/* Subtle dark bottom scrim for crisp badge contrast */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06131D]/85 via-[#06131D]/20 to-transparent"
                  />

                  {/* Top-left floating glass badge */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3 pointer-events-none">
                    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/85 dark:bg-[#081A28]/85 backdrop-blur-md border border-white/70 dark:border-[#16B8A6]/30 shadow-md">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#16B8A6] shadow-[0_0_8px_rgba(22,184,166,0.8)]"
                      />
                      <span className="text-[11px] font-semibold tracking-tight text-[#0A1C2A] dark:text-teal-100 sm:text-[11.5px]">
                        <span className="sm:hidden">Preventive Care</span>
                        <span className="hidden sm:inline">Preventive Care Ecosystem</span>
                      </span>
                    </div>

                    <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#06131D]/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-teal-200">
                      <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
                      <span>Human + Data Clarity</span>
                    </div>
                  </div>

                  {/* Bottom glass ecosystem strip */}
                  <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5 rounded-2xl bg-white/88 dark:bg-[#081A28]/88 backdrop-blur-xl border border-white/80 dark:border-[#16B8A6]/25 p-2 shadow-xl sm:rounded-[22px] sm:p-4">
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                      {ECOSYSTEM_NODES.map((node) => {
                        const NodeIcon = node.icon;
                        return (
                          <div
                            key={node.title}
                            className="flex flex-col items-center gap-1 rounded-xl bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.07] px-1.5 py-2 text-center sm:items-start sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-left"
                          >
                            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#E6FAF7] dark:bg-[#16B8A6]/15 flex items-center justify-center text-[#0D9488] dark:text-[#5EEAD4] shrink-0">
                              <NodeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[10px] sm:text-[12.5px] font-bold text-[#0A1C2A] dark:text-white leading-tight">
                                {node.title}
                              </div>
                              <div className="hidden sm:block text-[11px] text-slate-500 dark:text-slate-300 leading-snug">
                                {node.subtitle}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Mission Narrative & Interactive Pillars */}
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-6 flex flex-col items-start"
            >
              {/* Category Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDFAF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800/70 text-[#047857] dark:text-emerald-300 text-[11px] font-bold tracking-[0.12em] uppercase mb-5 shadow-xs">
                ABOUT LONGEVITA
              </div>

              {/* Section Heading */}
              <h2
                id="about-heading"
                className="text-[26px] sm:text-[40px] lg:text-[44px] font-extrabold text-[#0A1C2A] dark:text-white tracking-[-0.03em] leading-[1.13] mb-4 sm:mb-5 text-balance transition-colors duration-200"
              >
                Preventive healthcare built for clarity, continuity, and calmer decisions.
              </h2>

              {/* Narrative Copy */}
              <p className="text-[16px] sm:text-[17px] text-slate-600 dark:text-slate-300 leading-[1.68] mb-4 text-pretty">
                Most health platforms are designed around isolated visits—leaving people with scattered lab PDFs and little context on what actually matters over time.
              </p>
              <p className="text-[15.5px] sm:text-[16.5px] text-slate-600 dark:text-slate-300 leading-[1.68] mb-7 text-pretty">
                Longevita brings personalized testing, structured clinician review, and longitudinal marker tracking into a single preventive care workspace—built to support steadier, better-informed health habits.
              </p>

              {/* Interactive Care Pillars Tabs */}
              <div
                role="tablist"
                aria-label="Longevita core principles"
                className="flex flex-wrap gap-2 mb-4"
              >
                {ABOUT_PILLARS.map((pillar, idx) => {
                  const selected = idx === activePillarIndex;
                  const TabIcon = pillar.icon;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      id={`about-tab-${pillar.id}`}
                      aria-selected={selected}
                      aria-controls={`about-panel-${pillar.id}`}
                      onClick={() => setActivePillarIndex(idx)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#07131D] ${
                        selected
                          ? 'bg-[#0A1C2A] text-white border-[#0A1C2A] dark:bg-[#16B8A6] dark:text-[#06131D] dark:border-[#16B8A6] shadow-md'
                          : 'bg-white/80 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-[#16B8A6]/50 hover:text-[#0D9488] dark:hover:text-[#5EEAD4]'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{pillar.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Pillar Detail Card */}
              <div
                role="tabpanel"
                id={`about-panel-${activePillar.id}`}
                aria-labelledby={`about-tab-${activePillar.id}`}
                className="w-full rounded-[22px] bg-white/85 dark:bg-[#0B1E2E]/85 backdrop-blur-xl border border-slate-200/80 dark:border-[#16B8A6]/25 p-5 sm:p-6 shadow-[0_18px_40px_-18px_rgba(10,28,42,0.12)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] mb-8"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                  >
                    <div className="flex items-start gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-xl bg-[#E6FAF7] dark:bg-[#16B8A6]/15 border border-[#A7F3D0]/60 dark:border-[#16B8A6]/30 flex items-center justify-center text-[#0D9488] dark:text-[#5EEAD4] shrink-0">
                        <ActiveIcon className="w-4 h-4" />
                      </div>
                      <h3 className="text-[16.5px] sm:text-[17.5px] font-bold text-[#0A1C2A] dark:text-white leading-snug pt-0.5">
                        {activePillar.headline}
                      </h3>
                    </div>

                    <p className="text-[14px] sm:text-[14.5px] text-slate-600 dark:text-slate-300 leading-[1.6] mb-3.5">
                      {activePillar.detail}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activePillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 rounded-xl bg-slate-50/90 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] px-3 py-2 text-[12.5px] font-medium text-slate-700 dark:text-slate-200"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1.5 h-1.5 rounded-full bg-[#16B8A6] mt-1.5 shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('signup')}
                  className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-semibold text-white bg-[#0A1C2A] hover:bg-[#142C3E] dark:bg-[#16B8A6] dark:text-[#06131D] dark:hover:bg-[#2DD4BF] shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#07131D]"
                >
                  <span>Join Longevita</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-semibold text-[#0A1C2A] dark:text-slate-100 bg-white dark:bg-white/[0.04] border border-slate-300/80 dark:border-white/15 hover:border-[#16B8A6]/60 hover:text-[#0D9488] dark:hover:text-[#5EEAD4] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#07131D]"
                >
                  See How It Works
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
