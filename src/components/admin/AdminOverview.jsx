import React, { useMemo, useState } from 'react';
import { ChevronDown, TrendingUp } from 'lucide-react';
import { useHealthData } from '../../context/HealthContext';
import MemberGrowthChart from './MemberGrowthChart';

const TIMEFRAMES = ['Last 7 Days', 'Last 30 Days', 'This Quarter', 'This Year'];

const OVERVIEW_KPIS = [
  {
    id: 'members',
    label: 'Total Members',
    value: '2,450',
    growth: '+12.4%',
    tab: 'members',
  },
  {
    id: 'subscriptions',
    label: 'Active Subscriptions',
    value: '1,980',
    growth: '+8.7%',
    tab: 'subscriptions',
  },
  {
    id: 'revenue',
    label: 'Revenue',
    value: '₹4,85,000',
    growth: '+15.2%',
    tab: 'payments',
  },
  {
    id: 'appointments',
    label: 'Appointments',
    value: '320',
    growth: '+6.1%',
    tab: 'appointments',
  },
];

const MEMBER_GROWTH_BY_TIMEFRAME = {
  'Last 7 Days': [
    { label: 'Mon', value: 2384 },
    { label: 'Tue', value: 2396 },
    { label: 'Wed', value: 2408 },
    { label: 'Thu', value: 2415 },
    { label: 'Fri', value: 2430 },
    { label: 'Sat', value: 2441 },
    { label: 'Sun', value: 2450 },
  ],
  'Last 30 Days': [
    { label: 'Week 1', value: 2280 },
    { label: 'Week 2', value: 2325 },
    { label: 'Week 3', value: 2368 },
    { label: 'Week 4', value: 2412 },
    { label: 'Week 5', value: 2450 },
  ],
  'This Quarter': [
    { label: 'Oct', value: 2140 },
    { label: 'Nov', value: 2295 },
    { label: 'Dec', value: 2450 },
  ],
  'This Year': [
    { label: 'Jan', value: 1680 },
    { label: 'Feb', value: 1745 },
    { label: 'Mar', value: 1810 },
    { label: 'Apr', value: 1895 },
    { label: 'May', value: 1970 },
    { label: 'Jun', value: 2065 },
    { label: 'Jul', value: 2140 },
    { label: 'Aug', value: 2215 },
    { label: 'Sep', value: 2280 },
    { label: 'Oct', value: 2340 },
    { label: 'Nov', value: 2405 },
    { label: 'Dec', value: 2450 },
  ],
};

const FALLBACK_PLANS = [
  { name: 'Essential', percent: 42, color: '#3B82F6' },
  { name: 'Plus', percent: 35, color: '#8B5CF6' },
  { name: 'Premium', percent: 23, color: '#14B8A6' },
];

export default function AdminOverview({ onSelectTab }) {
  const { subscriptionsByPlan } = useHealthData();
  const [timeframe, setTimeframe] = useState('Last 30 Days');

  const growthData = MEMBER_GROWTH_BY_TIMEFRAME[timeframe] || MEMBER_GROWTH_BY_TIMEFRAME['Last 30 Days'];
  const planData = subscriptionsByPlan?.length ? subscriptionsByPlan : FALLBACK_PLANS;

  const donutSize = 180;
  const center = donutSize / 2;
  const radius = 65;
  const strokeWidth = 28;
  const circumference = 2 * Math.PI * radius;

  const slices = useMemo(() => {
    let accumulatedPercent = 0;
    return planData.map((plan) => {
      const strokeDasharray = `${(plan.percent / 100) * circumference} ${circumference}`;
      const strokeDashoffset = -((accumulatedPercent / 100) * circumference);
      accumulatedPercent += plan.percent;
      return {
        ...plan,
        strokeDasharray,
        strokeDashoffset,
      };
    });
  }, [circumference, planData]);

  return (
    <div className="mx-auto max-w-7xl animate-fadeIn space-y-8 overflow-x-clip p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Platform insights and key metrics
          </p>
        </div>

        <div className="relative self-start sm:self-center">
          <label htmlFor="overview-timeframe" className="sr-only">
            Select overview timeframe
          </label>
          <select
            id="overview-timeframe"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-4 pr-9 text-xs font-semibold text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-sm"
          >
            {TIMEFRAMES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {OVERVIEW_KPIS.map((kpi) => (
          <button
            key={kpi.id}
            type="button"
            onClick={() => onSelectTab && onSelectTab(kpi.tab)}
            className="group cursor-pointer rounded-3xl border border-slate-100 bg-white p-5 text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:translate-y-0 motion-reduce:transform-none dark:border-slate-800 dark:bg-[#091724] dark:hover:border-blue-800/60 dark:focus-visible:ring-offset-[#07131D] sm:p-6"
          >
            <p className="text-xs font-semibold text-slate-400">{kpi.label}</p>
            <div className="mt-3">
              <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300 sm:text-3xl">
                {kpi.value}
              </h3>
              <p className="mt-2 flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>{kpi.growth}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        <div className="space-y-4 overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#091724] sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Member Growth
              </h3>
              <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                {timeframe}
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
              2,450 total
            </span>
          </div>

          <MemberGrowthChart key={timeframe} data={growthData} />
        </div>

        <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#091724] sm:p-7">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Subscriptions by Plan
          </h3>

          <div className="flex flex-col items-center justify-center gap-8 pt-4 sm:flex-row">
            <div className="relative flex h-48 w-48 shrink-0 items-center justify-center">
              <svg viewBox={`0 0 ${donutSize} ${donutSize}`} className="h-full w-full -rotate-90">
                {slices.map((slice) => (
                  <circle
                    key={slice.name}
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="transparent"
                    stroke={slice.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={slice.strokeDasharray}
                    strokeDashoffset={slice.strokeDashoffset}
                    className="cursor-pointer transition-all duration-500 hover:opacity-80"
                  />
                ))}
              </svg>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-slate-900 dark:text-white">1,980</span>
                <span className="text-[11px] font-semibold text-slate-400">Subscribers</span>
              </div>
            </div>

            <div className="w-full space-y-3.5 sm:w-auto">
              {planData.map((plan) => (
                <div key={plan.name} className="flex items-center justify-between gap-4 sm:justify-start">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: plan.color }}
                    />
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
                      {plan.name}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white sm:text-sm">
                    {plan.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
