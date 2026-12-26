import React, { useEffect, useState } from 'react';
import {
  Activity, ArrowLeft, ArrowRight, Bell, Check, ChevronDown, CreditCard,
  Download, FileHeart, FlaskConical, House, Landmark, LayoutDashboard,
  LockKeyhole, MessageSquare, Search, Settings, ShieldCheck, Smartphone,
  Sun, Moon, Wallet, CalendarDays,
} from 'lucide-react';
import { useHealthData } from '../context/HealthContext';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../api/api';

const paymentMethods = [
  { label: 'UPI', detail: 'UPI apps and QR payments', Icon: Smartphone },
  { label: 'Credit / Debit Card', detail: 'Visa · Mastercard · RuPay', Icon: CreditCard },
  { label: 'Net Banking', detail: 'All major banks', Icon: Landmark },
  { label: 'Wallets', detail: 'Supported digital wallets', Icon: Wallet },
];
const navItems = [
  [LayoutDashboard, 'Dashboard'], [FileHeart, 'Health Records'],
  [FlaskConical, 'Lab Reports'], [CalendarDays, 'Appointments'],
  [ShieldCheck, 'My Plan'], [CreditCard, 'Payments'],
  [MessageSquare, 'Messages'], [Settings, 'Settings'],
];
const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(value);
const loadCheckout = () => {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function PaymentPage({ onNavigateDashboard, onNavigateHome, isDark, toggleDarkMode }) {
  const { member } = useHealthData();
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [planId, setPlanId] = useState('');
  const [cycle, setCycle] = useState('YEARLY');
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [paying, setPaying] = useState(false);
  const [notice, setNotice] = useState('');
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    let active = true;
    apiRequest('/payments/plans')
      .then((response) => {
        if (!active) return;
        const catalog = response.data || [];
        setPlans(catalog);
        setPlanId(catalog[0]?.id || '');
      })
      .catch((error) => active && setNotice(error.message || 'Could not load plans.'))
      .finally(() => active && setLoadingPlans(false));
    return () => { active = false; };
  }, []);

  const plan = plans.find((item) => item.id === planId);
  const subtotal = plan ? (cycle === 'MONTHLY' ? plan.priceMonthly : plan.priceYearly) : 0;
  const tax = plan ? Math.round(Math.round(subtotal * 100 * plan.taxRateBps / 10000) / 100) : 0;
  const total = subtotal + tax;

  const beginCheckout = async (event) => {
    event.preventDefault();
    if (!plan || paying) return;
    setNotice('');
    setPaying(true);
    try {
      const loaded = await loadCheckout();
      if (!loaded) throw new Error('Secure checkout could not load. Please try again.');
      const order = await apiRequest('/payments/orders', {
        method: 'POST',
        body: JSON.stringify({ planId: plan.id, cycle }),
      });
      const details = order.data;
      const checkout = new window.Razorpay({
        key: details.keyId,
        amount: details.amount,
        currency: details.currency,
        name: 'Longevita',
        description: details.plan.name + ' health plan',
        order_id: details.orderId,
        prefill: {
          name: details.member.name || user?.fullName || member?.name || '',
          email: details.member.email || user?.email || '',
        },
        theme: { color: '#00bd91' },
        handler: async (response) => {
          try {
            const result = await apiRequest('/payments/verify', {
              method: 'POST',
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            setReceipt(result.data);
            setNotice('');
          } catch (error) {
            setNotice(error.message || 'Payment confirmation is pending. Your account will update after the provider confirms it.');
          } finally {
            setPaying(false);
          }
        },
        modal: { ondismiss: () => setPaying(false) },
      });
      checkout.on('payment.failed', (response) => {
        setNotice(response.error?.description || 'Payment was not completed. You can try again.');
        setPaying(false);
      });
      checkout.open();
    } catch (error) {
      setNotice(error.message || 'Could not start checkout. Please try again.');
      setPaying(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[radial-gradient(ellipse_at_65%_10%,#E6FAF7_0%,#F8FAFC_57%,#ffffff_100%)] dark:bg-[radial-gradient(ellipse_at_65%_10%,#102a40_0%,#071827_57%,#04111f_100%)] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      <aside className="hidden md:flex w-[218px] shrink-0 flex-col border-r border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#061525] px-3 py-5">
        <button onClick={onNavigateHome} className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700/50 px-2 pb-5 text-left text-base font-bold text-[#0A1C2A] dark:text-white">
          <span className="text-xl text-emerald-500 dark:text-emerald-400">✓</span>Longevita
        </button>
        <nav className="mt-6 grid gap-1">
          {navItems.map(([Icon, label]) => (
            <button key={label} onClick={label === 'Dashboard' ? onNavigateDashboard : undefined}
              className={label === 'Payments' ? 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs bg-teal-50 dark:bg-blue-950/80 text-teal-800 dark:text-white shadow-[inset_3px_0_#0D9488] dark:shadow-[inset_3px_0_#12a3ff]' : 'flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'}>
              <Icon size={15}/>{label}
            </button>
          ))}
        </nav>
        <button onClick={onNavigateHome} className="mt-auto rounded-lg bg-purple-50 dark:bg-purple-950 px-3 py-2.5 text-left text-xs text-purple-800 dark:text-purple-100">↗ &nbsp;Exit to Website</button>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center gap-3 border-b border-slate-200 dark:border-slate-700/50 bg-white/90 dark:bg-[#071a2b] px-4 sm:px-7">
          <button onClick={onNavigateDashboard} className="rounded p-1 text-slate-600 dark:text-slate-300 md:hidden" aria-label="Back to dashboard"><ArrowLeft size={18}/></button>
          <label className="flex h-9 w-full max-w-[280px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 text-slate-400">
            <Search size={14}/><input className="min-w-0 bg-transparent text-xs text-slate-800 dark:text-white outline-none placeholder:text-slate-400" placeholder="Search..." aria-label="Search"/>
          </label>
          <div className="ml-auto flex items-center gap-3 sm:gap-4">
            <span className="hidden rounded-md border border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-950 px-3 py-2 text-[10px] text-purple-800 dark:text-purple-100 sm:inline">◉ &nbsp;Member View</span>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={17} className="text-amber-400" /> : <Moon size={17} />}
            </button>
            <button className="text-slate-500 dark:text-slate-300" aria-label="Notifications"><Bell size={17}/></button>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white">{(member?.initials || user?.fullName?.slice(0, 2) || 'LP').toUpperCase()}</span>
          </div>
        </header>

        <main className="grid min-h-[calc(100vh-4rem)] place-items-center p-3 sm:p-6 lg:p-9">
          <div className="grid w-full max-w-5xl gap-4 lg:grid-cols-[.72fr_1.65fr]">
            <section className="relative hidden min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-teal-100 dark:border-cyan-900/60 bg-gradient-to-br from-white to-[#E6FAF7] dark:from-[#0b2338] dark:to-[#072d38] p-7 text-center shadow-xl lg:flex">
              <div className="grid h-40 w-36 place-items-center rounded-[45%] border border-teal-200 dark:border-teal-300/20 bg-teal-50 dark:bg-teal-300/10 text-teal-600 dark:text-teal-300 shadow-[0_0_50px_rgba(13,148,136,0.18)] dark:shadow-[0_0_50px_#00b8c844]"><ShieldCheck size={88} strokeWidth={1.3}/></div>
              <div className="mt-8"><span className="text-emerald-500 dark:text-emerald-400">✦</span><h2 className="mt-2 text-lg font-bold text-[#0A1C2A] dark:text-white">Your health, protected.</h2><p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">Secure checkout for care you can count on.</p></div>
            </section>

            <section className="rounded-2xl border border-teal-100 dark:border-cyan-900/60 bg-white dark:bg-gradient-to-br dark:from-[#0b2338] dark:to-[#072d38] p-4 shadow-xl sm:p-6">
              {receipt ? (
                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                  <div className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_0_40px_#00ca8d58]"><Check size={42} strokeWidth={3}/></div>
                  <h1 className="mt-5 text-2xl font-bold text-[#0A1C2A] dark:text-white">Payment Successful!</h1>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Your {receipt.planName} plan is now active.</p>
                  <div className="mt-5 grid w-full max-w-md gap-3 rounded-xl border border-teal-100 dark:border-cyan-800 bg-teal-50/70 dark:bg-cyan-950/60 p-4 text-left text-xs text-slate-700 dark:text-slate-100">
                    <p className="flex justify-between gap-3"><span>Transaction ID</span><strong>{receipt.transactionId}</strong></p>
                    <p className="flex justify-between"><span>Payment Amount</span><strong>{money(receipt.amountPaise / 100)}</strong></p>
                  </div>
                  <button onClick={onNavigateDashboard} className="mt-4 flex h-11 w-full max-w-md items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-600 text-sm font-bold text-white"><House size={16}/> Go to Dashboard</button>
                  <button onClick={() => window.print()} className="mt-2 flex h-11 w-full max-w-md items-center justify-center gap-2 rounded-full border border-emerald-500 text-sm text-emerald-700 dark:text-emerald-300"><Download size={15}/> View Receipt</button>
                  <small className="mt-4 text-slate-500 dark:text-slate-400">Thank you for choosing Longevita <span className="text-emerald-500 dark:text-emerald-400">♥</span></small>
                </div>
              ) : (
                <>
                  <div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 dark:bg-emerald-400/15 text-emerald-600 dark:text-emerald-300"><LockKeyhole size={21}/></span><div><h1 className="text-lg font-bold text-[#0A1C2A] dark:text-white">Secure Payment</h1><p className="text-[11px] text-slate-500 dark:text-slate-400">Complete your payment securely</p></div></div>
                  <form onSubmit={beginCheckout} className="grid gap-6 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <h2 className="mb-3 text-xs font-bold text-[#0A1C2A] dark:text-white">Plan Details</h2>
                      {loadingPlans ? <p className="text-xs text-slate-500 dark:text-slate-400">Loading plans…</p> : plans.length ? (
                        <>
                          <label htmlFor="payment-plan" className="mb-1 block text-[10px] text-slate-500 dark:text-slate-400">Choose your plan</label>
                          <div className="relative">
                            <select id="payment-plan" value={planId} onChange={(event) => setPlanId(event.target.value)} className="h-9 w-full appearance-none rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0c2638] px-3 pr-8 text-xs text-slate-800 dark:text-white">
                              {plans.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                            </select>
                            <ChevronDown className="pointer-events-none absolute right-3 top-3 text-slate-500 dark:text-slate-300" size={14}/>
                          </div>
                          <div className="mt-3 flex items-center gap-3 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 p-3"><Activity size={19} className="text-amber-500 dark:text-amber-300"/><div><strong className="block text-[11px] text-[#0A1C2A] dark:text-white">{plan?.name}</strong><small className="text-[9px] text-emerald-800/80 dark:text-emerald-100/70">{plan?.features?.join(' · ')}</small></div></div>
                          <div className="mt-3 flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 p-1 text-[10px]">
                            {['MONTHLY', 'YEARLY'].map((item) => (
                              <button key={item} type="button" onClick={() => setCycle(item)} className={cycle === item ? 'flex-1 rounded-md px-3 py-2 font-semibold bg-[#0A1C2A] dark:bg-slate-700 text-white' : 'flex-1 rounded-md px-3 py-2 font-semibold text-slate-500 dark:text-slate-400'}>{item === 'YEARLY' ? 'Yearly' : 'Monthly'}</button>
                            ))}
                          </div>
                          <div className="border-b border-slate-200 dark:border-slate-700 py-3"><strong className="text-lg text-[#0A1C2A] dark:text-white">{money(subtotal)}</strong><span className="ml-2 text-[10px] text-slate-500 dark:text-slate-400">per {cycle === 'YEARLY' ? 'year' : 'month'}</span></div>
                          <div className="grid gap-2 border-b border-slate-200 dark:border-slate-700 py-3 text-[10px] text-slate-600 dark:text-slate-300">
                            <p className="flex justify-between"><span>Plan Amount</span><strong>{money(subtotal)}</strong></p>
                            <p className="flex justify-between"><span>GST ({plan ? plan.taxRateBps / 100 : 18}%)</span><strong>{money(tax)}</strong></p>
                            <p className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-2 font-bold text-[#0A1C2A] dark:text-white"><span>Total Amount</span><strong className="text-base text-emerald-600 dark:text-emerald-400">{money(total)}</strong></p>
                          </div>
                        </>
                      ) : <p className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-800 dark:text-amber-100">{notice || 'No active plans are available.'}</p>}
                    </div>

                    <div>
                      <h2 className="mb-3 text-xs font-bold text-[#0A1C2A] dark:text-white">Secure Payment Method</h2>
                      <p className="mb-3 text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">Choose UPI, card, net banking or a supported wallet in Razorpay’s secure checkout.</p>
                      <div className="grid gap-2">
                        {paymentMethods.map(({ label, detail, Icon }) => (
                          <div key={label} className="flex h-[47px] items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 px-2"><Icon size={16} className="text-slate-500 dark:text-slate-300"/><span><strong className="block text-[10px] text-[#0A1C2A] dark:text-white">{label}</strong><small className="text-[9px] text-slate-500 dark:text-slate-400">{detail}</small></span></div>
                        ))}
                      </div>
                      <button disabled={!plan || paying || loadingPlans} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-600 text-xs font-bold text-white shadow-lg shadow-emerald-950/20 dark:shadow-emerald-950/50 disabled:cursor-not-allowed disabled:opacity-50"><LockKeyhole size={14}/>{paying ? 'Opening secure checkout…' : 'Continue to secure payment'}<ArrowRight size={15}/></button>
                      <p className="mt-2 flex justify-center gap-1 text-[9px] text-slate-500 dark:text-slate-400"><ShieldCheck size={12} className="text-emerald-500 dark:text-emerald-400"/> Payment details are handled by Razorpay</p>
                    </div>
                  </form>
                  {notice && plans.length > 0 && <p role="alert" className="mt-4 rounded-lg border border-amber-200 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 p-3 text-xs text-amber-800 dark:text-amber-100">{notice}</p>}
                </>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
