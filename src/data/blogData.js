import doctorCheckupImage from '../assets/blog-doctor-checkup.webp';
import collectReportsImage from '../assets/blog-collect-reports.webp';
import bloodSampleImage from '../assets/blog-blood-sample.webp';
import reviewReportsImage from '../assets/blog-review-reports.webp';
import healthyAgeingImage from '../assets/blog-healthy-ageing.webp';
import sleepRecoveryImage from '../assets/blog-sleep-recovery.webp';
import heartHealthImage from '../assets/blog-heart-health.webp';
import longevityRoutineImage from '../assets/blog-longevity-routine.webp';

export const BLOG_CATEGORIES = [
  'All',
  'Preventive Care',
  'Longevity',
  'Heart Health',
  'Nutrition',
  'Wellness',
  'Innovation',
];

export const BLOG_ARTICLES = [
  {
    slug: 'why-preventive-testing-matters',
    title: 'Why a Doctor Consultation Matters More Than Annual Check-ups Alone',
    category: 'Preventive Care',
    excerpt:
      'A clinic visit should be a conversation, not a stamp on a form. Longevita pairs examination, testing, and follow-up so you can act before symptoms appear.',
    author: 'Longevita Clinical Team',
    date: '2026-11-12',
    readTime: '6 min read',
    featured: true,
    image: doctorCheckupImage,
    imageAlt: 'Doctor examining a patient with a stethoscope during a clinic check-up',
    imagePosition: 'object-[center_32%]',
    content: [
      {
        type: 'p',
        text: 'Most people still think of healthcare as something that starts when they feel unwell. Preventive testing flips that model. Instead of waiting for a diagnosis, you build a baseline — cholesterol particles, glucose patterns, thyroid markers, inflammation — and watch how those numbers move across months and years.',
      },
      {
        type: 'h',
        text: 'A snapshot is not a story',
      },
      {
        type: 'p',
        text: 'An annual report can look “normal” while a trend is quietly heading in the wrong direction. That is why Longevita organises panels into a connected timeline. You and your clinician can compare the same markers side by side, not as isolated PDFs.',
      },
      {
        type: 'p',
        text: 'When a value drifts, the next step is clearer: a nutrition change, a sleep adjustment, or a follow-up conversation — not guesswork.',
      },
      {
        type: 'h',
        text: 'What to measure first',
      },
      {
        type: 'p',
        text: 'Start with a foundation panel that covers lipids, glucose regulation, vitamin stores, and inflammatory tone. From there, specialised assessments — heart, hormone, or metabolic — can be added based on your history rather than a one-size-fits-all checklist.',
      },
    ],
  },
  {
    slug: 'healthy-ageing-starts-with-a-baseline',
    title: 'Healthy Ageing Starts With a Baseline You Can Actually Follow',
    category: 'Longevity',
    excerpt:
      'Healthy ageing starts in the consultation room: a baseline you can follow, then a calm plan for what to protect next.',
    author: 'Longevita Insights',
    date: '2026-11-02',
    readTime: '5 min read',
    featured: false,
    image: healthyAgeingImage,
    imageAlt: 'Doctor reviewing health reports with an older couple during a longevity consultation',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'Healthy ageing is often sold as a stack of supplements and extreme habits. The more useful starting point is quieter: know your baseline, then protect the systems that tend to drift with time — metabolic health, cardiovascular load, recovery, and nutrient stores.',
      },
      {
        type: 'h',
        text: 'Ageing is a pattern, not a birthday',
      },
      {
        type: 'p',
        text: 'Two people of the same age can have very different marker profiles. That is why Longevita treats longevity as a timeline. You are not chasing a single “biological age” number. You are watching whether glucose, lipids, inflammation, and recovery are moving in a direction you can live with.',
      },
      {
        type: 'p',
        text: 'A useful plan is specific. One follow-up, one habit, one clinician conversation. Intensity is optional. Continuity is not.',
      },
    ],
  },
  {
    slug: 'nutrition-that-supports-long-term-markers',
    title: 'Nutrition Habits That Quietly Support Long-Term Markers',
    category: 'Nutrition',
    excerpt:
      'Blood test reports make nutrition specific. Use glucose, vitamin, and inflammation markers to guide meals you can actually keep.',
    author: 'Longevita Wellness',
    date: '2026-09-22',
    readTime: '5 min read',
    featured: false,
    image: collectReportsImage,
    imageAlt: 'Patient collecting medicines and printed lab reports at a clinic counter',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'Nutrition advice fails when it is extreme. Longevita’s approach is quieter: fibre-rich meals, protein at regular intervals, and enough micronutrients to keep energy and recovery stable.',
      },
      {
        type: 'h',
        text: 'Let your labs inform the plate',
      },
      {
        type: 'p',
        text: 'If glucose markers drift, reduce ultra-processed snacks before you overhaul your entire kitchen. If iron or vitamin D is low, food and supplementation can be targeted instead of generic.',
      },
      {
        type: 'p',
        text: 'The most sustainable change is the one you can still do on a busy Tuesday. Track it the same way you track a biomarker: consistently, not perfectly.',
      },
    ],
  },
  {
    slug: 'sleep-stress-and-biological-age',
    title: 'Sleep, Stress, and Why Recovery Shows Up in Your Labs',
    category: 'Wellness',
    excerpt:
      'Cortisol rhythm, resting recovery, and sleep consistency often explain lab changes that diet alone cannot.',
    author: 'Longevita Wellness',
    date: '2026-09-04',
    readTime: '6 min read',
    featured: false,
    image: sleepRecoveryImage,
    imageAlt: 'Doctor discussing sleep, stress, and recovery with a patient',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'Stress is not only a feeling. It changes sleep architecture, glucose handling, and inflammatory tone. If your panels look busier than your meals, look at recovery.',
      },
      {
        type: 'h',
        text: 'Protect a consistent sleep window',
      },
      {
        type: 'p',
        text: 'A regular bedtime is one of the highest-leverage habits in preventive care. It is also one of the easiest to measure. Pair it with a wind-down that actually happens — dimmer lights, fewer late caffeine hits, and a phone that leaves the pillow.',
      },
      {
        type: 'p',
        text: 'When sleep improves, many people see calmer glucose curves and better daytime energy before they change anything else.',
      },
    ],
  },
  {
    slug: 'connected-testing-and-medical-innovation',
    title: 'How Connected Testing Turns Lab Results Into a Care Timeline',
    category: 'Innovation',
    excerpt:
      'Medical professionals reviewing reports together is the point of connected testing. Longevita keeps panels, insights, and follow-up in one timeline.',
    author: 'Longevita Insights',
    date: '2026-10-18',
    readTime: '6 min read',
    featured: false,
    image: bloodSampleImage,
    imageAlt: 'Clinician collecting a blood sample for diagnostic testing',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'Innovation in preventive care is not another dashboard for its own sake. It is the ability to see the same markers over time, in language a member can use, with a clinician in the loop when the pattern matters.',
      },
      {
        type: 'h',
        text: 'From scattered files to one story',
      },
      {
        type: 'p',
        text: 'Most people already have tests. They are trapped in inboxes, printouts, and one-off clinic visits. A connected timeline lets you compare cycles, attach context, and decide what to do next without starting from zero every year.',
      },
      {
        type: 'p',
        text: 'The technology that matters is the kind that makes the next step obvious: book a follow-up, adjust a habit, or review a marker that has quietly moved.',
      },
    ],
  },
  {
    slug: 'understanding-your-biomarker-timeline',
    title: 'How to Read Your Biomarker Timeline Without the Jargon',
    category: 'Longevity',
    excerpt:
      'Collecting a blood test report is only the first step. A clinician can turn ApoB, HbA1c, and TSH into decisions you can actually follow.',
    author: 'Longevita Insights',
    date: '2026-10-28',
    readTime: '5 min read',
    featured: false,
    image: reviewReportsImage,
    imageAlt: 'Doctor explaining blood test reports to a patient',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'A longevity plan is only useful if you understand it. The goal of a biomarker timeline is not more data — it is context. Each marker has a range, a direction, and a reason it was chosen for you.',
      },
      {
        type: 'h',
        text: 'Look at direction before you look at drama',
      },
      {
        type: 'p',
        text: 'A single high reading can be noise. Three readings moving the same way is a signal. Longevita highlights that direction so you spend less time decoding PDFs and more time on the habit or clinical step that matters.',
      },
      {
        type: 'p',
        text: 'Ask your clinician two questions: what is stable, and what is changing? Those answers are more useful than memorising every reference range.',
      },
    ],
  },
  {
    slug: 'heart-health-beyond-cholesterol',
    title: 'Heart Health Beyond Total Cholesterol: ApoB, Inflammation, and Recovery',
    category: 'Heart Health',
    excerpt:
      'Total cholesterol is a blunt tool. Particle number, vascular inflammation, and recovery habits tell a fuller cardiovascular story.',
    author: 'Longevita Clinical Team',
    date: '2026-10-08',
    readTime: '7 min read',
    featured: false,
    image: heartHealthImage,
    imageAlt: 'Clinician checking a patient’s blood pressure during a heart-health exam',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'Cardiovascular risk is not a single number. ApoB reflects atherogenic particle burden. High-sensitivity CRP and related markers hint at vascular stress. Resting recovery and sleep quality influence how the system repairs itself.',
      },
      {
        type: 'h',
        text: 'Build a heart panel that matches your life',
      },
      {
        type: 'p',
        text: 'If you have a family history, metabolic strain, or a sedentary stretch of work, a more complete lipid and inflammation panel is often more informative than repeating the same basic cholesterol test.',
      },
      {
        type: 'p',
        text: 'Pair the lab work with something measurable in daily life: a walking target, a consistent bedtime, or a clinician-guided follow-up. Testing without a next step is just paperwork.',
      },
    ],
  },
  {
    slug: 'building-a-longevity-routine-you-will-keep',
    title: 'Building a Longevity Routine You Will Still Keep in Six Months',
    category: 'Longevity',
    excerpt:
      'Longevity is a system, not a sprint. Testing, insight, action, and follow-up only work if the cadence fits real life.',
    author: 'Longevita Insights',
    date: '2026-08-18',
    readTime: '4 min read',
    featured: false,
    image: longevityRoutineImage,
    imageAlt: 'Person keeping a calm outdoor walking routine as part of long-term preventive care',
    imagePosition: 'object-center',
    content: [
      {
        type: 'p',
        text: 'The people who stay with preventive care are not the most intense. They are the most consistent. A useful routine has a testing cadence, a place to see results, and one or two actions that are specific enough to finish.',
      },
      {
        type: 'h',
        text: 'Four steps, one loop',
      },
      {
        type: 'p',
        text: 'Schedule the right tests. Read the insights in plain language. Take one guided action. Track the next cycle. Longevita is built around that loop so your health story does not reset every time a new report arrives.',
      },
      {
        type: 'p',
        text: 'Start smaller than you think. A completed foundation panel plus one follow-up is worth more than an ambitious plan that never happens.',
      },
    ],
  },
];

export const EDITORIAL_SECTIONS = [
  {
    id: 'preventive-healthcare',
    slug: 'understanding-your-biomarker-timeline',
    category: 'Preventive Healthcare',
    heading: 'A doctor visit that explains your reports, not just files them',
    description:
      'Preventive care works when a clinician walks through your blood test results with you. Build a baseline, then watch the markers that matter for your history.',
    imagePosition: 'left',
  },
  {
    id: 'healthy-ageing',
    slug: 'healthy-ageing-starts-with-a-baseline',
    category: 'Healthy Ageing and Longevity',
    heading: 'Consultations that follow your health as you age',
    description:
      'Regular doctor reviews of your markers help you protect energy, heart health, and recovery — a clearer story than a birthday alone.',
    imagePosition: 'right',
  },
  {
    id: 'nutrition-wellness',
    slug: 'nutrition-that-supports-long-term-markers',
    category: 'Nutrition and Wellness',
    heading: 'Collect your medicines and reports with a clearer next step',
    description:
      'When glucose, vitamins, and inflammation show up in a lab report, the medicines and meals you take home become specific instead of generic.',
    imagePosition: 'left',
  },
  {
    id: 'mental-health',
    slug: 'sleep-stress-and-biological-age',
    category: 'Mental Health and Lifestyle',
    heading: 'A clinical conversation about sleep, stress, and recovery',
    description:
      'Doctors see recovery in the same reports as diet. Sleep and stress shape glucose, inflammation, and energy — and belong in the consultation.',
    imagePosition: 'right',
  },
  {
    id: 'medical-technology',
    slug: 'connected-testing-and-medical-innovation',
    category: 'Medical Technology and Innovation',
    heading: 'When clinicians review connected reports, the next step is clearer',
    description:
      'Medical professionals should not hunt through scattered PDFs. Longevita keeps panels, insights, and follow-up together so the next clinical step is obvious.',
    imagePosition: 'left',
  },
];

export function getArticleBySlug(slug) {
  return BLOG_ARTICLES.find((article) => article.slug === slug) || null;
}

export function getFeaturedArticle() {
  return BLOG_ARTICLES.find((article) => article.featured) || BLOG_ARTICLES[0];
}

export function getEditorialSections() {
  return EDITORIAL_SECTIONS.map((section) => {
    const article = getArticleBySlug(section.slug);
    return {
      ...section,
      article,
    };
  }).filter((section) => section.article);
}

export function getRelatedArticles(slug, limit = 3) {
  const current = getArticleBySlug(slug);
  const remaining = BLOG_ARTICLES.filter((article) => article.slug !== slug);

  if (!current) return remaining.slice(0, limit);

  const sameCategory = remaining.filter((article) => article.category === current.category);
  const others = remaining.filter((article) => article.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function formatArticleDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
