import React, { useId, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  ScanLine,
  TrendingUp,
} from 'lucide-react';
import { JOURNEY_STEPS } from './howItWorks/stepData';
import consultationPhoto from './howItWorks/consultation.webp';
import './HowItWorks.css';

const STEP_ICONS = {
  schedule: CalendarDays,
  insights: ScanLine,
  action: ClipboardList,
  track: TrendingUp,
};

const DESIGN_OPTIONS = [
  { id: 'split', label: 'Design 1 · Guided journey', Component: GuidedJourney },
  { id: 'cards', label: 'Design 2 · Journey cards', Component: CardJourney },
  { id: 'premium', label: 'Design 3 · Preventive care journey', Component: PremiumJourney },
];

const LAST_STEP = JOURNEY_STEPS.length - 1;

function getNextStepIndex(key, index) {
  switch (key) {
    case 'ArrowDown':
    case 'ArrowRight':
      return (index + 1) % JOURNEY_STEPS.length;
    case 'ArrowUp':
    case 'ArrowLeft':
      return (index + LAST_STEP) % JOURNEY_STEPS.length;
    case 'Home':
      return 0;
    case 'End':
      return LAST_STEP;
    default:
      return null;
  }
}

function JourneyIcon({ step, className, size = 24 }) {
  const Icon = STEP_ICONS[step.id];

  return (
    <span className={className}>
      <Icon size={size} strokeWidth={1.7} aria-hidden="true" />
    </span>
  );
}

function JourneyHighlights({ items }) {
  return (
    <ul className="lv-journey__highlights">
      {items.map((highlight) => (
        <li key={highlight}>
          <span className="lv-journey__check">
            <Check size={15} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>{highlight}</span>
        </li>
      ))}
    </ul>
  );
}

function JourneyCTA({ onNavigate }) {
  return (
    <button
      type="button"
      className="lv-journey__cta"
      onClick={() => onNavigate?.('signup')}
      disabled={!onNavigate}
    >
      Start Your Health Journey
      <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

function JourneyStep({ step, index, active, tabId, panelId, registerTab, onSelect, onKeyDown }) {
  return (
    <button
      ref={registerTab}
      id={tabId}
      type="button"
      role="tab"
      aria-selected={active}
      aria-controls={panelId}
      tabIndex={active ? 0 : -1}
      className="lv-journey__step"
      onClick={() => onSelect(index)}
      onKeyDown={(event) => onKeyDown(event, index)}
    >
      <JourneyIcon step={step} className="lv-journey__step-icon" size={23} />
      <span className="lv-journey__step-copy">
        <span className="lv-journey__step-number">Step {step.number}</span>
        <span className="lv-journey__step-title">{step.title}</span>
      </span>
      <ArrowRight className="lv-journey__step-arrow" size={18} aria-hidden="true" />
    </button>
  );
}

function StepDetails({ step, panelId, tabId, onNavigate }) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className="lv-journey__detail"
    >
      <div className="lv-journey__detail-top">
        <JourneyIcon step={step} className="lv-journey__detail-icon" size={34} />
        <div>
          <p className="lv-journey__category">{step.category.toLowerCase()}</p>
          <h3 className="lv-journey__detail-title">{step.spotlightMetric}</h3>
        </div>
      </div>
      <p className="lv-journey__description">{step.description}</p>
      <JourneyHighlights items={step.highlights} />
      <div className="lv-journey__footer">
        <JourneyCTA onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function GuidedJourney({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const instanceId = useId();
  const panelId = `${instanceId}-detail`;
  const getTabId = (stepId) => `${instanceId}-step-${stepId}`;

  function handleStepKeyDown(event, index) {
    const nextIndex = getNextStepIndex(event.key, index);
    if (nextIndex === null) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  const activeStep = JOURNEY_STEPS[activeIndex];

  return (
    <div className="lv-journey__layout">
      <div className="lv-journey__steps" role="tablist" aria-label="Your health journey" aria-orientation="vertical">
        {JOURNEY_STEPS.map((step, index) => (
          <JourneyStep
            key={step.id}
            step={step}
            index={index}
            active={index === activeIndex}
            tabId={getTabId(step.id)}
            panelId={panelId}
            registerTab={(element) => { tabRefs.current[index] = element; }}
            onSelect={setActiveIndex}
            onKeyDown={handleStepKeyDown}
          />
        ))}
      </div>

      <StepDetails
        step={activeStep}
        panelId={panelId}
        tabId={getTabId(activeStep.id)}
        onNavigate={onNavigate}
      />
    </div>
  );
}

function JourneyCard({ step }) {
  return (
    <li className="lv-journey__card">
      <div className="lv-journey__card-top">
        <JourneyIcon step={step} className="lv-journey__card-icon" size={29} />
        <span className="lv-journey__card-number">Step {step.number}</span>
      </div>
      <h3 className="lv-journey__card-title">{step.title}</h3>
      <p className="lv-journey__description">{step.description}</p>
      <details className="lv-journey__card-details">
        <summary aria-label={`What to expect: ${step.title}`}>
          What to expect
          <ChevronDown size={18} aria-hidden="true" />
        </summary>
        <JourneyHighlights items={step.highlights} />
      </details>
    </li>
  );
}

function CardJourney({ onNavigate }) {
  return (
    <>
      <ol className="lv-journey__card-grid" aria-label="Your health journey steps">
        {JOURNEY_STEPS.map((step) => (
          <JourneyCard key={step.id} step={step} />
        ))}
      </ol>
      <div className="lv-journey__cards-cta">
        <JourneyCTA onNavigate={onNavigate} />
      </div>
    </>
  );
}

function TimelineStep({ step }) {
  return (
    <li className="lv-premium__step">
      <div className="lv-premium__step-marker">
        <JourneyIcon step={step} className="lv-premium__step-icon" size={21} />
        <span className="lv-premium__step-number">{step.number}</span>
      </div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </li>
  );
}

function PremiumJourney({ onNavigate, headingId }) {
  return (
    <>
      <div className="lv-premium__intro">
        <div className="lv-premium__copy">
          <p className="lv-journey__eyebrow">How it works</p>
          <h2 id={headingId}>
            A smarter way to take control of <span>your health.</span>
          </h2>
          <p className="lv-journey__intro">
            Understand your health today, take the right next steps,
            and follow your progress over time.
          </p>
          <JourneyCTA onNavigate={onNavigate} />
        </div>
        <div className="lv-premium__photo">
          <img
            src={consultationPhoto}
            alt="A clinician discussing a preventive health plan with a patient"
            width="1200"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <div className="lv-premium__photo-caption">
            <JourneyIcon
              step={JOURNEY_STEPS[1]}
              className="lv-premium__caption-icon"
              size={18}
            />
            <span>Clinician-reviewed insights</span>
          </div>
        </div>
      </div>
      <ol className="lv-premium__timeline" aria-label="Your four-step health journey">
        {JOURNEY_STEPS.map((step) => (
          <TimelineStep key={step.id} step={step} />
        ))}
      </ol>
    </>
  );
}

function JourneyDesign({ option, showLabel, onNavigate }) {
  const headingId = useId();
  const Journey = option.Component;

  return (
    <article
      className="lv-journey"
      data-design={option.id}
      aria-labelledby={headingId}
    >
      <div className="lv-journey__container">
        {showLabel && (
          <div className="lv-journey__comparison-label">{option.label}</div>
        )}
        {option.id !== 'premium' && (
          <header className="lv-journey__header">
            <div>
              <p className="lv-journey__eyebrow">How it works</p>
              <h2 id={headingId}>
                A smarter way to take control of your health.
              </h2>
            </div>
            <p className="lv-journey__intro">
              Four connected steps, from personalized testing to clear insights,
              guided action and ongoing progress monitoring.
            </p>
          </header>
        )}
        <Journey onNavigate={onNavigate} headingId={headingId} />
      </div>
    </article>
  );
}

export default function HowItWorks({ onNavigate, design = 'all' }) {
  const chosen = DESIGN_OPTIONS.find((option) => option.id === design);
  const visibleDesigns = chosen ? [chosen] : DESIGN_OPTIONS;

  return (
    <section id="how-it-works" className="lv-journey-comparison" aria-label="How it works">
      {visibleDesigns.map((option) => (
        <JourneyDesign
          key={option.id}
          option={option}
          showLabel={visibleDesigns.length > 1}
          onNavigate={onNavigate}
        />
      ))}
    </section>
  );
}
