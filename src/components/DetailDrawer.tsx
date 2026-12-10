import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ApplicationStatus, JobApplication, STAGES } from '../types/application';
import { addDaysIso, formatIdFullDate, getTodayIso } from '../lib/seedData';
import {
  IosCalendarBadgeIcon,
  IosCheckIcon,
  IosChevronBackIcon,
  IosChevronDownIcon,
  IosExternalArrowIcon,
  IosLinkCapsuleIcon,
} from './icons/IosIcons';

interface DetailDrawerProps {
  application: JobApplication | null;
  onClose: () => void;
  onSave: (
    existing: JobApplication,
    updates: {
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
    }
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const DetailDrawer: React.FC<DetailDrawerProps> = ({
  application,
  onClose,
  onSave,
  onDelete,
}) => {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<ApplicationStatus>('Terkirim');
  const [appliedDate, setAppliedDate] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewTime, setInterviewTime] = useState('');
  const [interviewPlace, setInterviewPlace] = useState('');
  const [jobUrl, setJobUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (application) {
      setCompany(application.company);
      setRole(application.role);
      setStatus(application.status);
      setAppliedDate(application.appliedDate);
      setFollowUpDate(application.followUpDate || '');
      setInterviewDate(application.interviewDate || '');
      setInterviewTime(application.interviewTime || '');
      setInterviewPlace(application.interviewPlace || '');
      setJobUrl(application.jobUrl || '');
      setNotes(application.notes || '');
      setConfirmDelete(false);
      setIsSaving(false);
      setIsDeleting(false);
    }
  }, [application]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!application || !company.trim() || !role.trim()) return;
    setIsSaving(true);
    try {
      await onSave(application, {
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
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!application) return;
    setIsDeleting(true);
    try {
      await onDelete(application.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  const normalizedHref =
    jobUrl.trim() && !/^https?:\/\//i.test(jobUrl.trim())
      ? `https://${jobUrl.trim()}`
      : jobUrl.trim();

  return (
    <AnimatePresence>
      {application && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101828]/45 backdrop-blur-xs"
          />

          {/* Slide-over Panel (Desktop 480px, Mobile Full-Screen Sheet) */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-full lg:w-[480px] h-full bg-[#F2F4F8] flex flex-col shadow-2xl overflow-hidden"
            aria-label="Detail lamaran"
          >
            {/* Mobile Top Nav Bar */}
            <div className="lg:hidden sticky top-0 z-20 bg-[#F2F4F8]/90 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-[#101828]/8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Kembali"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white text-[#2338E8] flex items-center justify-center shadow-xs cursor-pointer"
              >
                <IosChevronBackIcon size={18} />
              </button>
              <span className="font-heading font-bold text-base text-[#101828]">
                Detail lamaran
              </span>
              <span className="text-xs font-semibold text-[#101828]/55 pr-2">Jalur</span>
            </div>

            {/* Scrollable Body */}
            <form id="detail-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              {/* Kobalt Boarding Header Card */}
              <div className="rounded-2xl bg-[#2338E8] text-white p-5 relative">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-mono text-white/75 tabular-nums">
                    {application.ticketNo}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#FFCF33] text-[#101828] text-xs font-bold">
                      {status}
                    </span>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Tutup panel"
                      className="hidden lg:flex w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white items-center justify-center transition-colors cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  maxLength={120}
                  required
                  aria-label="Nama perusahaan"
                  className="w-full bg-transparent font-display text-2xl sm:text-3xl text-white placeholder:text-white/50 focus:outline-none focus:bg-white/10 rounded-lg px-1 -mx-1 transition-colors"
                />
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  maxLength={120}
                  required
                  aria-label="Posisi yang dilamar"
                  className="w-full bg-transparent text-sm text-white/85 placeholder:text-white/50 focus:outline-none focus:bg-white/10 rounded-lg px-1 -mx-1 mt-1 transition-colors"
                />
              </div>

              {/* Status & Tanggal Kirim */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#101828]/75 mb-1.5">
                    Status
                  </label>
                  <div className="relative">
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                      className="w-full min-h-[44px] appearance-none rounded-xl bg-white border border-[#101828]/12 px-3.5 pr-9 text-sm font-medium text-[#101828] focus:outline-none focus:border-[#2338E8] cursor-pointer"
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
                  <label className="block text-xs font-semibold text-[#101828]/75 mb-1.5">
                    Tanggal kirim
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={appliedDate}
                      onChange={(e) => setAppliedDate(e.target.value)}
                      required
                      className="w-full min-h-[44px] rounded-xl bg-white border border-[#101828]/12 px-3.5 text-sm font-medium text-[#101828] tabular-nums focus:outline-none focus:border-[#2338E8]"
                    />
                  </div>
                </div>
              </div>

              {/* Follow-up & Quick Presets */}
              <div>
                <label className="block text-xs font-semibold text-[#101828]/75 mb-1.5">
                  Follow-up
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-white border border-[#101828]/12 px-3.5 text-sm font-medium text-[#101828] tabular-nums focus:outline-none focus:border-[#2338E8]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {[
                    { label: 'Besok', days: 1 },
                    { label: '+3 hari', days: 3 },
                    { label: '+1 minggu', days: 7 },
                  ].map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setFollowUpDate(addDaysIso(getTodayIso(), preset.days))}
                      className="min-h-[34px] px-3 rounded-lg bg-white border border-[#101828]/12 text-xs font-semibold text-[#101828]/80 hover:border-[#2338E8] hover:text-[#2338E8] transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                  {followUpDate && (
                    <button
                      type="button"
                      onClick={() => setFollowUpDate('')}
                      className="min-h-[34px] px-2.5 text-xs font-medium text-[#101828]/50 hover:text-[#C2452F] transition-colors cursor-pointer"
                    >
                      Kosongkan
                    </button>
                  )}
                </div>
              </div>

              {/* Interview Schedule Block (Visible when Wawancara or already filled) */}
              {(status === 'Wawancara' || interviewDate || interviewPlace) && (
                <div className="rounded-2xl bg-white border border-[#2338E8]/20 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#2338E8]">
                    <IosCalendarBadgeIcon size={16} />
                    <span>Jadwal Wawancara (Keberangkatan)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-[#101828]/65 mb-1">
                        Tanggal
                      </label>
                      <input
                        type="date"
                        value={interviewDate}
                        onChange={(e) => setInterviewDate(e.target.value)}
                        className="w-full min-h-[40px] rounded-xl bg-[#F2F4F8] px-3 text-xs font-medium text-[#101828] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#101828]/65 mb-1">
                        Jam
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: 10.00"
                        maxLength={16}
                        value={interviewTime}
                        onChange={(e) => setInterviewTime(e.target.value)}
                        className="w-full min-h-[40px] rounded-xl bg-[#F2F4F8] px-3 text-xs font-medium text-[#101828] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#101828]/65 mb-1">
                      Tempat / Platform
                    </label>
                    <input
                      type="text"
                      placeholder="Google Meet, Zoom, atau alamat kantor"
                      maxLength={120}
                      value={interviewPlace}
                      onChange={(e) => setInterviewPlace(e.target.value)}
                      className="w-full min-h-[40px] rounded-xl bg-[#F2F4F8] px-3 text-xs font-medium text-[#101828] focus:outline-none focus:ring-2 focus:ring-[#2338E8]"
                    />
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-[#101828]/75 mb-1.5">
                  Catatan
                </label>
                <textarea
                  rows={4}
                  maxLength={2000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Kontak HR, ekspektasi gaji, atau catatan studi kasus..."
                  className="w-full rounded-2xl bg-white border border-[#101828]/12 p-3.5 text-sm text-[#101828] leading-relaxed focus:outline-none focus:border-[#2338E8] resize-none"
                />
              </div>

              {/* Job URL */}
              <div>
                <label className="block text-xs font-semibold text-[#101828]/75 mb-1.5">
                  Tautan lowongan
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      maxLength={500}
                      value={jobUrl}
                      onChange={(e) => setJobUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full min-h-[44px] rounded-xl bg-white border border-[#101828]/12 pl-3.5 pr-9 text-sm text-[#101828] focus:outline-none focus:border-[#2338E8]"
                    />
                    <IosLinkCapsuleIcon
                      size={16}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#2338E8]"
                    />
                  </div>
                  {normalizedHref && (
                    <a
                      href={normalizedHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Buka tautan lowongan di tab baru"
                      className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-[#101828]/12 text-[#2338E8] hover:bg-[#EAEDFF] flex items-center justify-center transition-colors"
                    >
                      <IosExternalArrowIcon size={17} />
                    </a>
                  )}
                </div>
              </div>

              {/* Rute Lamaran Timeline */}
              <div className="rounded-2xl bg-white border border-[#101828]/8 p-4">
                <p className="text-[11px] font-bold tracking-wide text-[#101828]/55 mb-3">
                  Rute lamaran
                </p>
                <div className="space-y-2.5">
                  {[...application.route].reverse().map((step, index) => {
                    const isLatest = index === 0;
                    return (
                      <div key={`${step.status}-${step.date}-${index}`} className="flex items-center gap-3 text-xs">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            isLatest ? 'bg-[#2338E8]' : 'bg-[#101828]/25'
                          }`}
                        />
                        <span className={isLatest ? 'font-bold text-[#101828]' : 'text-[#101828]/70'}>
                          {step.status}
                          {isLatest ? ', sekarang' : ''}
                        </span>
                        <span aria-hidden="true" className="text-[#101828]/35">
                          ·
                        </span>
                        <span className="text-[#101828]/55 tabular-nums">
                          {formatIdFullDate(step.date)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delete Action with Inline 2-Step Confirmation */}
              <div className="pt-1 pb-2">
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="text-xs font-bold text-[#C2452F] hover:underline py-2 cursor-pointer"
                  >
                    Hapus lamaran
                  </button>
                ) : (
                  <div className="rounded-2xl bg-[#FCEAE8] border border-[#C2452F]/25 p-3.5 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#C2452F]">
                      Hapus tiket {application.company}?
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        className="px-3 py-1.5 rounded-lg bg-white text-xs font-semibold text-[#101828] cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => void handleConfirmDelete()}
                        className="px-3 py-1.5 rounded-lg bg-[#C2452F] text-xs font-bold text-white cursor-pointer disabled:opacity-60"
                      >
                        {isDeleting ? 'Menghapus...' : 'Ya, hapus'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>

            {/* Sticky Bottom Action Bar */}
            <div className="bg-white border-t border-[#101828]/8 px-5 py-3.5 pb-safe flex items-center gap-3">
              <motion.button
                type="submit"
                form="detail-form"
                disabled={isSaving}
                whileTap={{ scale: 0.985 }}
                className="flex-1 min-h-[48px] rounded-xl bg-[#101828] lg:bg-[#101828] text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#1E293B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <IosCheckIcon size={17} />
                <span>{isSaving ? 'Menyimpan...' : 'Simpan perubahan'}</span>
              </motion.button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
