import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ApplicationStatus, STAGES } from '../types/application';
import { addDaysIso, getTodayIso } from '../lib/seedData';
import {
  IosCalendarBadgeIcon,
  IosCheckIcon,
  IosChevronBackIcon,
  IosChevronDownIcon,
  IosLinkCapsuleIcon,
} from './icons/IosIcons';

interface AddApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (input: {
    company: string;
    role: string;
    status: ApplicationStatus;
    appliedDate: string;
    followUpDate: string;
    interviewDate: string;
    interviewTime: string;
    interviewPlace: string;
    jobUrl: string;
    notes: string;
  }) => Promise<void>;
}

export const AddApplicationModal: React.FC<AddApplicationModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<ApplicationStatus>('Terkirim');
  const [appliedDate, setAppliedDate] = useState(getTodayIso());
  const [followUpDate, setFollowUpDate] = useState(addDaysIso(getTodayIso(), 7));
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [interviewPlace, setInterviewPlace] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const today = getTodayIso();
      setCompany('');
      setRole('');
      setStatus('Terkirim');
      setAppliedDate(today);
      setFollowUpDate(addDaysIso(today, 7));
      setInterviewDate('');
      setInterviewTime('');
      setInterviewPlace('');
      setJobUrl('');
      setNotes('');
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    setIsSubmitting(true);
    try {
      await onCreate({
        company,
        role,
        status,
        appliedDate,
        followUpDate,
        interviewDate,
        interviewTime,
        interviewPlace,
        jobUrl,
        notes,
      });
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101828]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative z-10 w-full sm:max-w-[560px] max-h-[94vh] bg-[#F2F4F8] sm:bg-white rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Tambah lamaran"
          >
            {/* Mobile Top Header */}
            <div className="sm:hidden px-4 py-3 flex items-center justify-between border-b border-[#101828]/8 bg-[#F2F4F8]">
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white text-[#2338E8] flex items-center justify-center cursor-pointer"
              >
                <IosChevronBackIcon size={18} />
              </button>
              <span className="font-heading font-bold text-base text-[#101828]">
                Tambah lamaran
              </span>
              <span className="text-xs font-semibold text-[#101828]/55 pr-2">Jalur</span>
            </div>

            <form
              id="add-app-form"
              onSubmit={handleSubmit}
              className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-4"
            >
              {/* Intro Header */}
              <div className="rounded-2xl bg-[#EAEDFF] sm:bg-transparent p-4 sm:p-0">
                <p className="text-[11px] font-bold tracking-wide text-[#2338E8] sm:hidden mb-0.5">
                  Lamaran baru
                </p>
                <h2 className="font-display text-2xl text-[#101828] tracking-tight">
                  Tambah lamaran
                </h2>
                <p className="text-xs text-[#101828]/65 mt-1">
                  Catat posisi dan pantau progresnya di papan perjalanan karier.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                    Perusahaan
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Contoh: Xendit"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 px-3.5 text-sm text-[#101828] placeholder:text-[#101828]/40 focus:outline-none focus:border-[#2338E8] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                    Posisi
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    placeholder="Contoh: UI/UX Designer"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 px-3.5 text-sm text-[#101828] placeholder:text-[#101828]/40 focus:outline-none focus:border-[#2338E8] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                    Status awal
                  </label>
                  <div className="relative">
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                      className="w-full min-h-[44px] appearance-none rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 px-3.5 pr-9 text-sm font-medium text-[#101828] focus:outline-none focus:border-[#2338E8] cursor-pointer"
                    >
                      {STAGES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <IosChevronDownIcon
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#2338E8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                    Tanggal kirim
                  </label>
                  <input
                    type="date"
                    required
                    value={appliedDate}
                    onChange={(e) => setAppliedDate(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 px-3.5 text-sm font-medium text-[#101828] tabular-nums focus:outline-none focus:border-[#2338E8]"
                  />
                </div>
              </div>

              {/* Conditional Interview Section if starting directly in Wawancara */}
              {status === 'Wawancara' && (
                <div className="rounded-2xl bg-[#EAEDFF]/60 border border-[#2338E8]/20 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2338E8]">
                    <IosCalendarBadgeIcon size={16} />
                    <span>Detail Jadwal Wawancara</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="date"
                      value={interviewDate}
                      onChange={(e) => setInterviewDate(e.target.value)}
                      className="w-full min-h-[40px] rounded-xl bg-white px-3 text-xs font-medium text-[#101828] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                    />
                    <input
                      type="text"
                      placeholder="Jam (cth: 10.00)"
                      maxLength={16}
                      value={interviewTime}
                      onChange={(e) => setInterviewTime(e.target.value)}
                      className="w-full min-h-[40px] rounded-xl bg-white px-3 text-xs font-medium text-[#101828] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Platform / Tempat (Google Meet, Zoom, dll)"
                    maxLength={120}
                    value={interviewPlace}
                    onChange={(e) => setInterviewPlace(e.target.value)}
                    className="w-full min-h-[40px] rounded-xl bg-white px-3 text-xs font-medium text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                  Tautan lowongan
                </label>
                <div className="relative">
                  <input
                    type="text"
                    maxLength={500}
                    placeholder="https://"
                    value={jobUrl}
                    onChange={(e) => setJobUrl(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 pl-3.5 pr-9 text-sm text-[#101828] placeholder:text-[#101828]/40 focus:outline-none focus:border-[#2338E8] focus:bg-white transition-colors"
                  />
                  <IosLinkCapsuleIcon
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#2338E8]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                  Follow-up
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="sm:w-44 min-h-[44px] rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 px-3.5 text-sm font-medium text-[#101828] tabular-nums focus:outline-none focus:border-[#2338E8]"
                  />
                  <div className="flex items-center gap-2">
                    {[
                      { label: '+3 hari', days: 3 },
                      { label: '+1 minggu', days: 7 },
                      { label: '+2 minggu', days: 14 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setFollowUpDate(addDaysIso(appliedDate || getTodayIso(), preset.days))}
                        className="min-h-[36px] px-3 rounded-lg bg-white sm:bg-[#F2F4F8] border border-[#101828]/10 text-xs font-semibold text-[#101828]/80 hover:border-[#2338E8] hover:text-[#2338E8] transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#101828] mb-1.5">
                  Catatan
                </label>
                <textarea
                  rows={3}
                  maxLength={2000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Kontak HR, gaji yang dibahas, hal yang perlu disiapkan"
                  className="w-full rounded-xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/12 p-3.5 text-sm text-[#101828] placeholder:text-[#101828]/40 focus:outline-none focus:border-[#2338E8] focus:bg-white transition-colors resize-none"
                />
              </div>
            </form>

            {/* Footer Actions */}
            <div className="px-5 sm:px-7 py-4 pb-safe bg-white border-t border-[#101828]/8 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="hidden sm:inline-flex min-h-[44px] px-5 rounded-xl bg-[#F2F4F8] text-sm font-semibold text-[#101828] hover:bg-[#E4E8F0] items-center justify-center transition-colors cursor-pointer"
              >
                Batal
              </button>
              <motion.button
                type="submit"
                form="add-app-form"
                disabled={isSubmitting}
                whileTap={{ scale: 0.985 }}
                className="w-full sm:w-auto min-h-[46px] px-6 rounded-xl bg-[#2338E8] sm:bg-[#101828] text-white text-sm font-bold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
              >
                <IosCheckIcon size={17} />
                <span>{isSubmitting ? 'Menyimpan...' : 'Simpan lamaran'}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
