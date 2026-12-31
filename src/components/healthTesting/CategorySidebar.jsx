import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Search, X, Sparkles, Check } from 'lucide-react';

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'popular', label: 'Popular' },
  { id: 'selected', label: 'Selected' },
];

export default function CategorySidebar({
  categories,
  selectedCategoryId,
  onSelectCategory,
  categorySearch,
  onCategorySearchChange,
  categoryFilter,
  onCategoryFilterChange,
  testCountsByCategory,
  selectedCountsByCategory,
  totalTestCount,
  totalSelectedCount,
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Mobile Category Search & Horizontal Scroll Rail */}
      <div className="md:hidden mb-6 space-y-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={categorySearch}
              onChange={(e) => onCategorySearchChange(e.target.value)}
              placeholder="Search health categories..."
              aria-label="Search health categories"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white dark:bg-slate-800/80 border border-[#0A1720]/10 dark:border-slate-600 text-sm text-[#0A1720] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16B8A6]/40 focus:border-[#16B8A6] shadow-xs"
            />
            {categorySearch && (
              <button
                type="button"
                onClick={() => onCategorySearchChange('')}
                aria-label="Clear category search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-slate-400 hover:text-[#0A1720] dark:hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          role="list"
          aria-label="Health categories"
          className="flex items-center gap-2 overflow-x-auto pb-2 -mx-5 px-5 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          <div role="listitem" className="snap-start shrink-0">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-pressed={selectedCategoryId === 'all'}
            className={`snap-start shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors duration-200 cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-sm dark:bg-[#14B8A6] dark:text-[#06241F] dark:border-[#14B8A6]'
                : 'bg-[#EDFAF5] text-[#0A1720] border-[#0A1720]/12 hover:border-[#16B8A6] hover:bg-[#D1FAE5] dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600'
            }`}
          >
            <span>All Categories</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                selectedCategoryId === 'all'
                  ? 'bg-[#16B8A6] text-[#0A1720]'
                  : 'bg-[#F7F3EB] dark:bg-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {totalTestCount}
            </span>
          </button>
          </div>

          {categories.map((cat) => {
            const isSelected = selectedCategoryId === cat.id;
            const count = testCountsByCategory[cat.id] || 0;
            const selectedInCat = selectedCountsByCategory[cat.id] || 0;
            return (
              <div role="listitem" key={cat.id} className="snap-start shrink-0">
              <button
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={isSelected}
                className={`snap-start shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0D9488] text-white border-[#0D9488] shadow-sm dark:bg-[#14B8A6] dark:text-[#06241F] dark:border-[#14B8A6]'
                    : 'bg-[#EDFAF5] text-[#0A1720] border-[#0A1720]/12 hover:border-[#16B8A6] hover:bg-[#D1FAE5] dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600'
                }`}
              >
                <span>{cat.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isSelected
                      ? 'bg-[#16B8A6] text-[#0A1720]'
                      : 'bg-[#F7F3EB] dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {count}
                </span>
                {selectedInCat > 0 && (
                  <span
                    aria-label={`${selectedInCat} selected`}
                    className="w-2 h-2 rounded-full bg-[#16B8A6]"
                  />
                )}
              </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tablet & Desktop Sticky Category Sidebar */}
      <aside
        aria-label="Health categories navigation"
        className="hidden md:col-span-4 md:sticky md:top-[84px] md:block md:self-start lg:col-span-4 lg:top-[104px]"
      >
        <div className="rounded-[26px] bg-white/95 dark:bg-[#0B1E2E]/90 border border-[#0A1720]/8 dark:border-slate-700/70 shadow-[0_18px_45px_-20px_rgba(10,23,32,0.12)] p-4 lg:p-5">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div>
              <h3 className="text-[15px] font-bold text-[#0A1720] dark:text-white tracking-[-0.01em]">
                Health Categories
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select a focus area to explore panels
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#F7F3EB] dark:bg-slate-800 border border-[#0A1720]/8 dark:border-slate-600 text-[11px] font-bold text-[#0A1720] dark:text-slate-100">
              {categories.length}
            </span>
          </div>

          {/* Search Categories */}
          <div className="relative mb-3">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={categorySearch}
              onChange={(e) => onCategorySearchChange(e.target.value)}
              placeholder="Search categories..."
              aria-label="Search health categories"
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#FCFBF7] dark:bg-slate-800/80 border border-[#0A1720]/10 dark:border-slate-600 text-[13px] text-[#0A1720] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-[#16B8A6]/35 focus:border-[#16B8A6] transition-all"
            />
            {categorySearch && (
              <button
                type="button"
                onClick={() => onCategorySearchChange('')}
                aria-label="Clear category search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#0A1720] dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filter Categories */}
          <div
            role="group"
            aria-label="Filter categories"
            className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F7F3EB] dark:bg-slate-800/80 mb-3.5"
          >
            {CATEGORY_FILTERS.map((f) => {
              const active = categoryFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onCategoryFilterChange(f.id)}
                  aria-pressed={active}
                  className={`py-1.5 px-2 rounded-lg text-[11.5px] font-semibold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-xs dark:bg-[#14B8A6] dark:text-[#06241F]'
                      : 'text-[#0A1720] hover:bg-[#D1FAE5] dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700/80'
                  }`}
                >
                  {f.label}
                  {f.id === 'selected' && totalSelectedCount > 0 ? ` (${totalSelectedCount})` : ''}
                </button>
              );
            })}
          </div>

          {/* Category List */}
          <div className="space-y-1.5 max-h-[470px] overflow-y-auto pr-1">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              aria-pressed={selectedCategoryId === 'all'}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-left transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                selectedCategoryId === 'all'
                  ? 'bg-[#0D9488] text-white shadow-md dark:bg-[#14B8A6] dark:text-[#06241F]'
                  : 'bg-[#EDFAF5] text-[#0A1720] border border-transparent hover:border-[#16B8A6]/40 hover:bg-[#D1FAE5] dark:bg-slate-800/70 dark:text-slate-100 dark:hover:bg-slate-700/80 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Sparkles
                  className={`w-4 h-4 shrink-0 ${
                    selectedCategoryId === 'all' ? 'text-white dark:text-[#06241F]' : 'text-[#0D9488]'
                  }`}
                />
                <span className="text-[13.5px] font-semibold truncate">
                  All Health Areas
                </span>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                  selectedCategoryId === 'all'
                    ? 'bg-[#16B8A6] text-[#0A1720]'
                    : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-600'
                }`}
              >
                {totalTestCount}
              </span>
            </button>

            {categories.length === 0 ? (
              <div className="py-8 px-4 text-center rounded-2xl bg-[#FCFBF7] dark:bg-slate-800/70 border border-dashed border-slate-200 dark:border-slate-600">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  No categories match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onCategorySearchChange('');
                    onCategoryFilterChange('all');
                  }}
                  className="mt-2 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                >
                  Reset category filters
                </button>
              </div>
            ) : (
              categories.map((cat) => {
                const isSelected = selectedCategoryId === cat.id;
                const count = testCountsByCategory[cat.id] || 0;
                const selectedInCat = selectedCountsByCategory[cat.id] || 0;

                return (
                  <motion.button
                    key={cat.id}
                    type="button"
                    layout={!prefersReducedMotion}
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                    className={`group relative w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl text-left transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                      isSelected
                        ? 'bg-[#0D9488] text-white shadow-[0_10px_25px_-10px_rgba(13,148,136,0.45)] dark:bg-[#14B8A6] dark:text-[#06241F]'
                        : 'bg-transparent text-[#0A1720] hover:bg-[#EDFAF5] dark:text-slate-100 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1.5 top-2.5 bottom-2.5 w-1 rounded-full bg-[#16B8A6]"
                      />
                    )}

                    <div className={`min-w-0 ${isSelected ? 'pl-2' : ''}`}>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13.5px] font-semibold truncate">
                          {cat.name}
                        </span>
                        {selectedInCat > 0 && (
                          <span
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                              isSelected
                                ? 'bg-white/20 text-white dark:bg-[#06241F]/15 dark:text-[#06241F]'
                                : 'bg-[#16B8A6]/15 text-[#0D9488]'
                            }`}
                          >
                            <Check className="w-2.5 h-2.5" />
                            {selectedInCat}
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-[11px] truncate mt-0.5 ${
                          isSelected ? 'text-white/80 dark:text-[#06241F]/70' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {cat.tagline}
                      </p>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#16B8A6] text-[#0A1720]'
                          : 'bg-[#F7F3EB] dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-white dark:group-hover:bg-slate-700'
                      }`}
                    >
                      {count}
                    </span>
                  </motion.button>
                );
              })
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
