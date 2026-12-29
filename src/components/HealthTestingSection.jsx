import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { Search, X, Sparkles, SlidersHorizontal, CheckCircle2, Layers } from 'lucide-react';
import { HEALTH_CATEGORIES, HEALTH_TESTS } from '../data/healthTestingData';
import { healthTestingService } from '../services/healthTestingService';
import CategorySidebar from './healthTesting/CategorySidebar';
import TestAccordionCard from './healthTesting/TestAccordionCard';
import StickyBookingBar from './healthTesting/StickyBookingBar';
import TestBookingModal from './healthTesting/TestBookingModal';

const TEST_FILTER_MODES = [
  { id: 'all', label: 'All Tests' },
  { id: 'popular', label: 'Popular Tests' },
  { id: 'selected', label: 'Selected' },
];

export default function HealthTestingSection({ onNavigate }) {
  const prefersReducedMotion = useReducedMotion();

  const [categories, setCategories] = useState(HEALTH_CATEGORIES);
  const [tests, setTests] = useState(HEALTH_TESTS);

  const [selectedCategoryId, setSelectedCategoryId] = useState(HEALTH_CATEGORIES[0].id);
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [testSearch, setTestSearch] = useState('');
  const [testFilterMode, setTestFilterMode] = useState('all');

  const [expandedTestIds, setExpandedTestIds] = useState(() => [HEALTH_TESTS[0].id]);
  const [selectedTestIds, setSelectedTestIds] = useState([]);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Hydrate from API service if NestJS endpoint is configured; falls back cleanly to local illustrative data
  useEffect(() => {
    let active = true;
    healthTestingService.fetchCatalog().then((catalog) => {
      if (!active) return;
      if (catalog?.categories?.length) setCategories(catalog.categories);
      if (catalog?.tests?.length) setTests(catalog.tests);
    });
    return () => {
      active = false;
    };
  }, []);

  const categoryNameMap = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = c.name;
    });
    return map;
  }, [categories]);

  const testCountsByCategory = useMemo(() => {
    const counts = {};
    tests.forEach((t) => {
      counts[t.categoryId] = (counts[t.categoryId] || 0) + 1;
    });
    return counts;
  }, [tests]);

  const selectedCountsByCategory = useMemo(() => {
    const counts = {};
    const selectedSet = new Set(selectedTestIds);
    tests.forEach((t) => {
      if (selectedSet.has(t.id)) {
        counts[t.categoryId] = (counts[t.categoryId] || 0) + 1;
      }
    });
    return counts;
  }, [tests, selectedTestIds]);

  const popularCategoriesSet = useMemo(() => {
    const set = new Set();
    tests.forEach((t) => {
      if (t.popular) set.add(t.categoryId);
    });
    return set;
  }, [tests]);

  const filteredCategories = useMemo(() => {
    const q = categorySearch.trim().toLowerCase();
    return categories.filter((cat) => {
      if (categoryFilter === 'popular' && !popularCategoriesSet.has(cat.id)) return false;
      if (categoryFilter === 'selected' && !(selectedCountsByCategory[cat.id] > 0)) return false;
      if (!q) return true;
      return (
        cat.name.toLowerCase().includes(q) ||
        cat.tagline.toLowerCase().includes(q)
      );
    });
  }, [categories, categorySearch, categoryFilter, popularCategoriesSet, selectedCountsByCategory]);

  const filteredTests = useMemo(() => {
    const q = testSearch.trim().toLowerCase();
    const selectedSet = new Set(selectedTestIds);

    return tests.filter((test) => {
      // When searching tests across the catalog or filtering selected tests globally,
      // stay scoped to selectedCategoryId unless user selected 'all'
      if (selectedCategoryId !== 'all' && test.categoryId !== selectedCategoryId) {
        return false;
      }
      if (testFilterMode === 'popular' && !test.popular) return false;
      if (testFilterMode === 'selected' && !selectedSet.has(test.id)) return false;
      if (!q) return true;

      const inBiomarkers = test.biomarkers.some(
        (b) => b.name.toLowerCase().includes(q) || b.role.toLowerCase().includes(q)
      );
      return (
        test.name.toLowerCase().includes(q) ||
        test.shortDescription.toLowerCase().includes(q) ||
        test.group.toLowerCase().includes(q) ||
        inBiomarkers
      );
    });
  }, [tests, selectedCategoryId, testFilterMode, testSearch, selectedTestIds]);

  // Group filtered tests into logical groups (Foundational Panels, Specialized Assessments, etc.)
  const groupedTests = useMemo(() => {
    const groups = [];
    const groupMap = new Map();
    filteredTests.forEach((test) => {
      if (!groupMap.has(test.group)) {
        const arr = [];
        groupMap.set(test.group, arr);
        groups.push({ groupName: test.group, items: arr });
      }
      groupMap.get(test.group).push(test);
    });
    return groups;
  }, [filteredTests]);

  const selectedTests = useMemo(() => {
    const selectedSet = new Set(selectedTestIds);
    return tests.filter((t) => selectedSet.has(t.id));
  }, [tests, selectedTestIds]);

  const totalPlaceholderPrice = useMemo(() => {
    return selectedTests.reduce((sum, t) => sum + (t.placeholderPrice || 0), 0);
  }, [selectedTests]);

  const activeCategoryObj = useMemo(
    () => categories.find((c) => c.id === selectedCategoryId) || null,
    [categories, selectedCategoryId]
  );

  const handleSelectCategory = (catId) => {
    setSelectedCategoryId(catId);
    // Automatically expand the first test in that category for smooth discovery if none expanded there
    if (catId !== 'all') {
      const firstInCategory = tests.find((t) => t.categoryId === catId);
      if (firstInCategory) {
        setExpandedTestIds((prev) =>
          prev.includes(firstInCategory.id) ? prev : [...prev, firstInCategory.id]
        );
      }
    }
  };

  const handleToggleExpand = (testId) => {
    setExpandedTestIds((prev) =>
      prev.includes(testId) ? prev.filter((id) => id !== testId) : [...prev, testId]
    );
  };

  const handleToggleSelect = (testId) => {
    setSelectedTestIds((prev) =>
      prev.includes(testId) ? prev.filter((id) => id !== testId) : [...prev, testId]
    );
  };

  const handleClearAll = () => {
    setSelectedTestIds([]);
    if (testFilterMode === 'selected') {
      setTestFilterMode('all');
    }
  };

  const statsFocus =
    testFilterMode === 'selected'
      ? 'selected'
      : selectedCategoryId === 'all'
        ? 'panels'
        : 'categories';

  const handleStatsFocus = (id) => {
    if (id === 'categories') {
      setTestFilterMode('all');
      if (selectedCategoryId === 'all') {
        setSelectedCategoryId(categories[0]?.id ?? HEALTH_CATEGORIES[0].id);
      }
      return;
    }
    if (id === 'panels') {
      setSelectedCategoryId('all');
      setTestFilterMode('all');
      return;
    }
    setSelectedCategoryId('all');
    setTestFilterMode('selected');
  };

  const statCardClass = (id) =>
    `rounded-2xl py-3 px-2 border text-center transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] focus-visible:ring-offset-2 ${
      statsFocus === id
        ? 'bg-[#14B8A6] border-[#0D9488] shadow-[0_10px_22px_-12px_rgba(20,184,166,0.7)]'
        : 'bg-[#F0FDFA] border-[#16B8A6]/35 hover:border-[#14B8A6]/70 dark:bg-[#0B1E2E] dark:border-[#16B8A6]/30 dark:hover:border-[#14B8A6]/55'
    }`;

  const statValueClass = (id) =>
    `text-xl font-extrabold ${
      statsFocus === id
        ? 'text-white dark:text-[#06241F]'
        : 'text-[#0A1720] dark:text-[#99F6E4]'
    }`;

  const statLabelClass = (id) =>
    `text-[11px] font-semibold mt-0.5 ${
      statsFocus === id
        ? 'text-white/90 dark:text-[#06241F]/80'
        : 'text-slate-600 dark:text-slate-300'
    }`;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="health-tests"
        aria-labelledby="health-testing-heading"
        className="relative overflow-x-clip bg-[#F7F3EB] dark:bg-[#07131D] text-[#0A1720] dark:text-slate-100 py-12 sm:py-16 lg:py-20 border-t border-[#0A1720]/8 dark:border-slate-800/80 scroll-mt-20 transition-colors duration-300"
      >
        <span id="plans" className="scroll-mt-4" aria-hidden="true" />
        {/* Subtle editorial warm-ivory & soft-teal background treatment */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[620px] h-[480px] rounded-full bg-gradient-to-bl from-[#16B8A6]/12 via-[#D1FAE5]/25 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 left-0 w-[480px] h-[380px] rounded-full bg-gradient-to-tr from-[#E6DFD1]/60 via-[#16B8A6]/8 to-transparent blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Editorial Section Introduction */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-8 lg:mb-12"
          >
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDFAF5] dark:bg-emerald-950/60 border border-[#A7F3D0] dark:border-emerald-800/70 text-[#047857] dark:text-emerald-300 text-[11px] font-bold tracking-[0.14em] uppercase mb-5 shadow-xs">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#16B8A6]" />
                COMPREHENSIVE HEALTH TESTING
              </div>

              <h2
                id="health-testing-heading"
                className="text-[26px] sm:text-[42px] lg:text-[54px] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#0A1720] dark:text-white text-balance mb-3 sm:mb-4"
              >
                Your health, understood in depth.
              </h2>

              <p className="text-[16.5px] sm:text-[18px] text-slate-600 dark:text-slate-300 leading-[1.65] max-w-2xl text-pretty">
                Explore comprehensive health testing designed to help you understand your body, identify opportunities, and make informed decisions about your long-term health.
              </p>
            </div>

            {/* Editorial Highlights Card */}
            <div className="lg:col-span-4">
              <div className="rounded-[24px] bg-white/90 dark:bg-[#0B1E2E]/90 backdrop-blur-md border border-[#16B8A6]/20 dark:border-teal-700/40 p-5 shadow-[0_16px_38px_-18px_rgba(13,148,136,0.18)]">
                <div
                  role="group"
                  aria-label="Health testing overview filters"
                  className="grid grid-cols-3 gap-3 text-center"
                >
                  <button
                    type="button"
                    aria-pressed={statsFocus === 'categories'}
                    onClick={() => handleStatsFocus('categories')}
                    className={statCardClass('categories')}
                  >
                    <div className={statValueClass('categories')}>{categories.length}</div>
                    <div className={statLabelClass('categories')}>Categories</div>
                  </button>
                  <button
                    type="button"
                    aria-pressed={statsFocus === 'panels'}
                    onClick={() => handleStatsFocus('panels')}
                    className={statCardClass('panels')}
                  >
                    <div className={statValueClass('panels')}>{tests.length}</div>
                    <div className={statLabelClass('panels')}>Test Panels</div>
                  </button>
                  <button
                    type="button"
                    aria-pressed={statsFocus === 'selected'}
                    onClick={() => handleStatsFocus('selected')}
                    className={statCardClass('selected')}
                  >
                    <div className={statValueClass('selected')}>{selectedTestIds.length}</div>
                    <div className={statLabelClass('selected')}>Selected</div>
                  </button>
                </div>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-3 text-center">
                  Illustrative panels & biomarkers for exploring preventive options.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Two-Column Interactive Health Test Explorer */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Sidebar: Searchable & Selectable Health Categories */}
            <CategorySidebar
              categories={filteredCategories}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={handleSelectCategory}
              categorySearch={categorySearch}
              onCategorySearchChange={setCategorySearch}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              testCountsByCategory={testCountsByCategory}
              selectedCountsByCategory={selectedCountsByCategory}
              totalTestCount={tests.length}
              totalSelectedCount={selectedTestIds.length}
            />

            {/* Right Content: Top Filters/Search + Expandable Test Cards */}
            <div className="md:col-span-8 lg:col-span-8 min-w-0 space-y-6">
              {/* Filters & Search Bar */}
              <div className="rounded-[24px] bg-white/95 dark:bg-[#0B1E2E]/90 border border-[#0A1720]/8 dark:border-slate-700/70 shadow-[0_14px_34px_-18px_rgba(10,23,32,0.1)] p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {/* Search Tests */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={testSearch}
                      onChange={(e) => setTestSearch(e.target.value)}
                      placeholder="Search tests, panels, or biomarkers..."
                      aria-label="Search health tests"
                      className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#FCFBF7] dark:bg-slate-800/80 border border-[#0A1720]/10 dark:border-slate-600 text-sm text-[#0A1720] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-[#16B8A6]/35 focus:border-[#16B8A6] transition-all"
                    />
                    {testSearch && (
                      <button
                        type="button"
                        onClick={() => setTestSearch('')}
                        aria-label="Clear test search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#0A1720] dark:hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Filter Pills: All Tests / Popular Tests / Selected */}
                  <div
                    role="group"
                    aria-label="Filter displayed tests"
                    className="flex shrink-0 items-center gap-1.5 overflow-x-auto rounded-full bg-[#F7F3EB] p-1 [scrollbar-width:none] [-ms-overflow-style:none] dark:bg-slate-800/80 [&::-webkit-scrollbar]:hidden"
                  >
                    {TEST_FILTER_MODES.map((mode) => {
                      const active = testFilterMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setTestFilterMode(mode.id)}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                            active
                              ? 'bg-[#0D9488] text-white shadow-xs dark:bg-[#14B8A6] dark:text-[#06241F]'
                              : 'text-[#0A1720] hover:bg-[#D1FAE5] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700/80'
                          }`}
                        >
                          {mode.id === 'popular' && (
                            <Sparkles className="w-3 h-3 text-[#16B8A6]" />
                          )}
                          {mode.id === 'selected' && (
                            <CheckCircle2 className="w-3 h-3 text-[#16B8A6]" />
                          )}
                          <span>
                            {mode.label}
                            {mode.id === 'selected' ? ` (${selectedTestIds.length})` : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Category Banner & Scope Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#0A1720]/8 dark:border-slate-700/80">
                  <div className="flex items-center gap-2 min-w-0">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                    <span className="text-xs sm:text-[13px] font-bold text-[#0A1720] dark:text-white">
                      {activeCategoryObj ? activeCategoryObj.name : 'All 14 Health Categories'}
                    </span>
                    {activeCategoryObj && (
                      <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 truncate">
                        — {activeCategoryObj.tagline}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {filteredTests.length}{' '}
                      {filteredTests.length === 1 ? 'panel' : 'panels'} shown
                    </span>
                    {selectedCategoryId !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setSelectedCategoryId('all')}
                        className="text-xs font-bold text-[#0D9488] hover:underline cursor-pointer"
                      >
                        View all categories
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Dynamic Test Groups & Cards */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedCategoryId}-${testFilterMode}`}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="space-y-7"
                >
                  {groupedTests.length === 0 ? (
                    <div className="rounded-[24px] bg-white/90 dark:bg-[#0B1E2E]/90 border border-dashed border-[#0A1720]/15 dark:border-slate-600 p-10 text-center space-y-3">
                      <p className="text-base font-bold text-[#0A1720] dark:text-white">
                        No tests match your current search or filter.
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                        Try clearing your search term, switching back to All Tests, or browsing across all 14 health categories.
                      </p>
                      <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setTestSearch('');
                            setTestFilterMode('all');
                          }}
                          className="px-4 py-2 rounded-full bg-[#0A1720] dark:bg-teal-500 dark:text-[#06131D] text-white text-xs font-bold cursor-pointer hover:bg-[#142C3E] dark:hover:bg-teal-400"
                        >
                          Reset Test Filters
                        </button>
                        {selectedCategoryId !== 'all' && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCategoryId('all');
                              setTestFilterMode('all');
                            }}
                            className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-[#0A1720]/15 dark:border-slate-600 text-[#0A1720] dark:text-slate-100 text-xs font-bold cursor-pointer hover:border-[#16B8A6]"
                          >
                            Search All 14 Categories
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    groupedTests.map(({ groupName, items }) => (
                      <div key={groupName} className="space-y-3.5">
                        <div className="flex items-center justify-between px-1">
                          <div className="flex items-center gap-2">
                            <Layers className="w-3.5 h-3.5 text-[#0D9488]" />
                            <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-300">
                              {groupName}
                            </h3>
                          </div>
                          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                            {items.length} {items.length === 1 ? 'test' : 'tests'}
                          </span>
                        </div>

                        <div className="space-y-3.5">
                          {items.map((test) => (
                            <TestAccordionCard
                              key={test.id}
                              test={test}
                              categoryName={
                                selectedCategoryId === 'all'
                                  ? categoryNameMap[test.categoryId]
                                  : null
                              }
                              isExpanded={expandedTestIds.includes(test.id)}
                              isSelected={selectedTestIds.includes(test.id)}
                              onToggleExpand={handleToggleExpand}
                              onToggleSelect={handleToggleSelect}
                            />
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Sticky Bottom Booking Summary Bar */}
          <StickyBookingBar
            selectedTests={selectedTests}
            totalPlaceholderPrice={totalPlaceholderPrice}
            onRemoveTest={handleToggleSelect}
            onClearAll={handleClearAll}
            onContinue={() => setIsBookingModalOpen(true)}
          />
        </div>

        {/* Booking Confirmation / Flow Integration Modal */}
        <TestBookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          selectedTests={selectedTests}
          totalPlaceholderPrice={totalPlaceholderPrice}
          onRemoveTest={handleToggleSelect}
          onNavigate={onNavigate}
        />
      </section>
    </MotionConfig>
  );
}
