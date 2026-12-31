import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Calendar, MapPin, CheckCircle2, ArrowRight, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useHealthData } from '../../context/HealthContext';
import { healthTestingService } from '../../services/healthTestingService';
import { formatInr } from '../../data/healthTestingData';

export default function TestBookingModal({
  isOpen,
  onClose,
  selectedTests,
  totalPlaceholderPrice,
  onRemoveTest,
  onNavigate,
}) {
  const prefersReducedMotion = useReducedMotion();
  const { user } = useAuth();
  const { bookAppointment } = useHealthData();

  const [collectionMode, setCollectionMode] = useState('Home Collection');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (selectedTests.length === 0) return;

    setSubmitting(true);

    const formattedDate = preferredDate
      ? new Date(preferredDate).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
      : 'Flexible Schedule';

    const testNames = selectedTests.map((t) => t.name);
    const draft = {
      tests: selectedTests.map((t) => ({ id: t.id, name: t.name, categoryId: t.categoryId })),
      collectionMode,
      preferredDate: formattedDate,
      placeholderEstimate: totalPlaceholderPrice,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    healthTestingService.savePendingBookingDraft(draft);
    await healthTestingService.submitBookingRequest(draft);

    if (user) {
      bookAppointment({
        doctor: 'Longevita Preventive Care Team',
        specialty: `${testNames.length} Selected Test Panel${testNames.length > 1 ? 's' : ''}`,
        date: formattedDate,
        time: '08:30 AM',
        type: collectionMode,
        notes: `${testNames.join(', ')}${notes.trim() ? ` — ${notes.trim()}` : ''}`,
      });
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  const handleProceedToAccount = () => {
    setSubmitted(false);
    onClose();
    if (onNavigate) {
      onNavigate(user ? 'dashboard' : 'signup');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1720]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[28px] bg-[#FCFBF7] dark:bg-[#0B1E2E] border border-[#0A1720]/12 dark:border-slate-700 shadow-2xl p-6 sm:p-8 text-[#0A1720] dark:text-slate-100 max-h-[90vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking summary"
              className="absolute top-5 right-5 w-9 h-9 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-[#0A1720] dark:hover:text-white hover:bg-[#F7F3EB] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#16B8A6]/15 text-[#0D9488] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3
                  id="booking-modal-title"
                  className="text-2xl font-extrabold tracking-tight text-[#0A1720] dark:text-white"
                >
                  {user ? 'Test Panel Request Added' : 'Your Test Selection Is Ready'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                  {user
                    ? 'Your selected panels and preferred collection details have been added to your Member Dashboard appointments.'
                    : 'We saved your selected panels. Create your Longevita account or sign in to finalize lab scheduling and clinician review.'}
                </p>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleProceedToAccount}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0A1720] dark:bg-teal-500 dark:text-[#06131D] text-white text-sm font-bold hover:bg-[#142C3E] dark:hover:bg-teal-400 transition-colors cursor-pointer"
                  >
                    <span>{user ? 'Open Member Dashboard' : 'Continue to Sign Up'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="w-full sm:w-auto px-5 py-3 rounded-full border border-[#0A1720]/15 dark:border-slate-600 text-sm font-semibold text-[#0A1720] dark:text-slate-100 hover:bg-[#F7F3EB] dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Keep Exploring
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#16B8A6]/12 text-[#0D9488] text-[11px] font-bold uppercase tracking-[0.1em] mb-2">
                    Booking Summary
                  </span>
                  <h3
                    id="booking-modal-title"
                    className="text-2xl font-extrabold tracking-tight text-[#0A1720] dark:text-white"
                  >
                    Review Your Selected Tests
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Confirm your panel selection and preferred collection option.
                  </p>
                </div>

                {/* Selected Tests List */}
                <div className="rounded-2xl bg-white dark:bg-slate-800/80 border border-[#0A1720]/10 dark:border-slate-700 p-4 space-y-2.5 max-h-48 overflow-y-auto">
                  {selectedTests.map((test) => (
                    <div
                      key={test.id}
                      className="flex items-center justify-between gap-3 py-1.5 border-b last:border-b-0 border-slate-100 dark:border-slate-700"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0A1720] dark:text-white truncate">
                          {test.name}
                        </div>
                        <div className="text-[11px] text-slate-500">{test.sampleType}</div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span className="text-xs font-bold text-[#0A1720] dark:text-white">
                          {formatInr(test.placeholderPrice)}*
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveTest(test.id)}
                          aria-label={`Remove ${test.name}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Collection Option */}
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2">
                    Collection Preference
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Home Collection', 'Partner Lab Visit'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setCollectionMode(mode)}
                        className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                          collectionMode === mode
                            ? 'bg-[#0D9488] text-white border-[#0D9488] dark:bg-[#14B8A6] dark:text-[#06241F] dark:border-[#14B8A6]'
                            : 'bg-[#EDFAF5] text-[#0A1720] border-[#0A1720]/12 hover:border-[#16B8A6] hover:bg-[#D1FAE5] dark:bg-slate-800 dark:text-slate-200 dark:border-slate-600'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#16B8A6]" />
                        <span>{mode}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date & Notes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="booking-preferred-date"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="booking-preferred-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#0A1720]/12 dark:border-slate-600 text-xs sm:text-sm text-[#0A1720] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
                    >
                      Goals or Notes (Optional)
                    </label>
                    <input
                      id="booking-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Morning draw preferred"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-[#0A1720]/12 dark:border-slate-600 text-xs sm:text-sm text-[#0A1720] dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#16B8A6]"
                    />
                  </div>
                </div>

                {/* Footer Summary */}
                <div className="pt-3 border-t border-[#0A1720]/10 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Estimated Placeholder Total
                    </div>
                    <div className="text-xl font-extrabold text-[#0A1720] dark:text-white">
                      {formatInr(totalPlaceholderPrice)}*{' '}
                      <span className="text-xs font-normal text-slate-500">
                        ({selectedTests.length} {selectedTests.length === 1 ? 'panel' : 'panels'})
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || selectedTests.length === 0}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#16B8A6] hover:bg-[#0D9488] text-[#0A1720] hover:text-white text-sm font-bold shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    <span>{submitting ? 'Saving...' : 'Continue to Booking'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-500">
                  *Placeholder estimates are shown for illustrative planning only; confirmed pricing is provided during clinical scheduling.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
