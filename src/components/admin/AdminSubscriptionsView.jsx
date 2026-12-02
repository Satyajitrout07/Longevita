import React, { useEffect, useState } from 'react';
import { Check, CreditCard, Sparkles } from 'lucide-react';
import { useHealthData } from '../../context/HealthContext';
import { apiRequest } from '../../api/api';

const money = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(amount);

export default function AdminSubscriptionsView() {
  const { subscriptionsByPlan } = useHealthData();
  const [billingCycle, setBillingCycle] = useState('YEARLY');
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest('/payments/plans')
      .then((response) => active && setCatalog(response.data || []))
      .catch((error) => active && setCatalogError(error.message || 'Could not load plans.'))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto space-y-10 animate-fadeIn">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">Choose a plan</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Personalised preventive care for every stage of life</p>
        <div className="pt-3 flex items-center justify-center">
          <div className="inline-flex items-center p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700">
            <button type="button" onClick={() => setBillingCycle('MONTHLY')} className={billingCycle === 'MONTHLY' ? 'px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white'}>Monthly</button>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setBillingCycle('YEARLY')} className={billingCycle === 'YEARLY' ? 'px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white'}>Yearly</button>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#2563EB] text-white mr-1 shadow-xs">Save 20%</span>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-sm text-slate-500">Loading plans…</p>
      ) : catalogError ? (
        <p role="alert" className="mx-auto max-w-xl rounded-xl border border-amber-300 bg-amber-50 p-4 text-center text-sm text-amber-800">{catalogError}</p>
      ) : catalog.length ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {catalog.map((plan, index) => {
            const price = billingCycle === 'YEARLY' ? plan.priceYearly : plan.priceMonthly;
            const cycleLabel = billingCycle === 'YEARLY' ? 'year' : 'month';
            const featured = index === 1;
            return (
              <article key={plan.id} className={featured ? 'bg-white dark:bg-[#091724] rounded-3xl p-7 border-2 border-[#818CF8] dark:border-indigo-500 shadow-lg flex flex-col justify-between transition-all hover:shadow-xl' : 'bg-white dark:bg-[#091724] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between transition-all hover:shadow-md'}>
                {featured && <div className="mb-3 text-center"><span className="px-3.5 py-1 rounded-full text-[11px] font-bold bg-[#6366F1] text-white uppercase tracking-wider">Most Popular</span></div>}
                <div>
                  <div className="flex items-center gap-2">
                    {featured ? <Sparkles className="h-4 w-4 text-indigo-500"/> : <CreditCard className="h-4 w-4 text-teal-600"/>}
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                  </div>
                  <p className="mt-2 min-h-10 text-xs text-slate-500 dark:text-slate-400">{plan.description}</p>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{money(price)}</span>
                    <span className="text-xs text-slate-400 font-medium">/ {cycleLabel}</span>
                  </div>
                  <ul className="space-y-3.5 pt-5 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300">
                    {plan.features.map((feature) => <li key={feature} className="flex items-center gap-2.5"><Check className="w-4 h-4 text-emerald-500 shrink-0 stroke-[2.5]"/><span>{feature}</span></li>)}
                  </ul>
                </div>
                <div className="pt-8">
                  <button type="button" onClick={() => alert(plan.name + ' plan selected.')} className={featured ? 'w-full py-3.5 px-4 rounded-2xl bg-[#0A1C2A] dark:bg-indigo-600 text-white font-bold text-sm hover:bg-[#142C3E] transition-colors cursor-pointer shadow-xs' : 'w-full py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer shadow-xs'}>
                    Get Started
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="text-center text-sm text-slate-500">No active plans are available.</p>
      )}

      <div className="bg-white dark:bg-[#091724] rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-800 shadow-xs max-w-5xl mx-auto space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Subscription Distribution &amp; Platform MRR</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {subscriptionsByPlan.map((plan) => (
            <div key={plan.name} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{plan.name} Tier</span>
                <span className="text-xs font-extrabold text-blue-600">{plan.percent}%</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{plan.count} Active</p>
              <p className="text-xs text-slate-400 mt-0.5">Price: {plan.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
