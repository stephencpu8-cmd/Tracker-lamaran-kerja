import React from 'react';
import { motion } from 'motion/react';
import { JobApplication } from '../types/application';
import {
  diffDaysFromToday,
  formatIdWeekdayDate,
  formatRelativeCountdown,
} from '../lib/seedData';
import {
  IosCalendarBadgeIcon,
  IosChevronRightIcon,
  IosFlagUrgentIcon,
} from './icons/IosIcons';

interface DepartureBannerProps {
  applications: JobApplication[];
  onSelectApplication: (app: JobApplication) => void;
}

export const DepartureBanner: React.FC<DepartureBannerProps> = ({
  applications,
  onSelectApplication,
}) => {
  // Find nearest upcoming interview
  const upcomingInterviews = applications
    .filter((a) => a.status === 'Wawancara' && a.interviewDate)
    .sort((a, b) => a.interviewDate.localeCompare(b.interviewDate));

  const nextInterview =
    upcomingInterviews.find((a) => diffDaysFromToday(a.interviewDate) >= 0) ||
    upcomingInterviews[0] ||
    null;

  // Find nearest urgent follow-up (today, overdue, or tomorrow)
  const urgentFollowUp = applications
    .filter((a) => a.followUpDate && a.status !== 'Diterima' && a.status !== 'Ditolak')
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate))
    .find((a) => diffDaysFromToday(a.followUpDate) <= 1);

  if (applications.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl bg-[#1A2AC4] border border-white/15 px-5 py-4 text-white"
      >
        <p className="text-xs font-mono text-white/75 mb-1">Papan Lamaran</p>
        <h2 className="font-display text-xl sm:text-2xl text-white">Mulai perjalananmu</h2>
        <p className="text-sm text-white/80 mt-0.5">
          Pantau setiap tahap lamaran dari Terkirim sampai Diterima dalam satu papan.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-2.5">
      {/* Desktop Boarding-Pass Departure Banner */}
      {nextInterview ? (
        <motion.button
          type="button"
          onClick={() => onSelectApplication(nextInterview)}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.995 }}
          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
          className="hidden lg:flex w-full text-left bg-white text-[#101828] rounded-2xl overflow-hidden shadow-lg shadow-[#101828]/15 banner-notch-mask cursor-pointer group"
        >
          <div className="flex-1 px-6 py-4 flex items-center justify-between gap-6">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#101828]/55 mb-0.5">
                Keberangkatan berikutnya
              </p>
              <h2 className="font-display text-3xl text-[#101828] tracking-tight truncate group-hover:text-[#2338E8] transition-colors">
                {nextInterview.company}
              </h2>
              <p className="text-xs text-[#101828]/65 mt-1 truncate">
                {nextInterview.role}
                {nextInterview.notes ? ` · ${nextInterview.notes}` : ''}
              </p>
            </div>

            <div className="flex items-center gap-7 shrink-0 pr-2">
              <div>
                <p className="text-[11px] text-[#101828]/50 mb-0.5">Tanggal</p>
                <p className="font-heading font-bold text-base text-[#101828] tabular-nums whitespace-nowrap">
                  {formatIdWeekdayDate(nextInterview.interviewDate)}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#101828]/50 mb-0.5">Jam</p>
                <p className="font-heading font-bold text-base text-[#101828] tabular-nums whitespace-nowrap">
                  {nextInterview.interviewTime || 'Fleksibel'}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#101828]/50 mb-0.5">Tempat</p>
                <p className="font-heading font-bold text-base text-[#101828] whitespace-nowrap">
                  {nextInterview.interviewPlace || 'Online'}
                </p>
              </div>
            </div>
          </div>

          {/* Perforated vertical dashed divider */}
          <div className="w-[260px] shrink-0 bg-[#FFCF33] border-l-2 border-dashed border-[#101828]/20 px-6 py-4 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#101828]/70">Berangkat dalam</p>
            <p className="font-display text-2xl text-[#101828] leading-tight mt-0.5">
              {formatRelativeCountdown(nextInterview.interviewDate)}
            </p>
            <p className="text-xs text-[#101828]/75 mt-1 line-clamp-1">
              Ketuk untuk buka detail & persiapan
            </p>
          </div>
        </motion.button>
      ) : (
        <div className="hidden lg:flex items-center justify-between bg-white/12 border border-white/18 rounded-2xl px-6 py-4 text-white">
          <div>
            <p className="text-xs text-white/75">Keberangkatan berikutnya</p>
            <p className="font-display text-xl text-white mt-0.5">
              Belum ada jadwal wawancara terpasang
            </p>
          </div>
          <p className="text-xs text-white/80">
            Pindahkan tiket ke kolom Wawancara dan isi tanggal agar muncul di sini.
          </p>
        </div>
      )}

      {/* Mobile Compact Departure Card + Urgent Follow-up Banner */}
      <div className="lg:hidden space-y-2.5">
        {nextInterview && (
          <motion.button
            type="button"
            onClick={() => onSelectApplication(nextInterview)}
            whileTap={{ scale: 0.985 }}
            className="w-full text-left rounded-2xl bg-[#2338E8] text-white p-4 shadow-md shadow-[#2338E8]/20 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-[11px] font-semibold tracking-wide text-white/80">
                Wawancara Berikutnya
              </span>
              <span className="px-2.5 py-0.5 rounded-lg bg-white/15 text-xs font-medium text-white whitespace-nowrap">
                {nextInterview.interviewPlace || 'Online'}
              </span>
            </div>
            <h2 className="font-display text-2xl text-white leading-tight truncate">
              {nextInterview.company}
            </h2>
            <div className="mt-2 flex items-center gap-2 text-xs text-white/90 tabular-nums">
              <IosCalendarBadgeIcon size={15} />
              <span>
                {formatIdWeekdayDate(nextInterview.interviewDate)}
                {nextInterview.interviewTime ? ` · ${nextInterview.interviewTime}` : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#FFCF33]">
                {formatRelativeCountdown(nextInterview.interviewDate)}
              </span>
            </div>
          </motion.button>
        )}

        {urgentFollowUp && (
          <motion.button
            type="button"
            onClick={() => onSelectApplication(urgentFollowUp)}
            whileTap={{ scale: 0.985 }}
            className="w-full text-left rounded-2xl bg-[#FFF3C4] border border-[#FFCF33] px-4 py-3 flex items-center justify-between gap-3 cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-[#FFCF33] text-[#101828] flex items-center justify-center shrink-0">
                <IosFlagUrgentIcon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold text-[#101828]/65">
                  Tenggat Terdekat · {urgentFollowUp.company}
                </p>
                <p className="font-heading font-bold text-sm text-[#101828] truncate">
                  Follow-up {formatRelativeCountdown(urgentFollowUp.followUpDate)}
                </p>
              </div>
            </div>
            <IosChevronRightIcon size={16} className="text-[#101828]/50 shrink-0" />
          </motion.button>
        )}
      </div>
    </div>
  );
};
