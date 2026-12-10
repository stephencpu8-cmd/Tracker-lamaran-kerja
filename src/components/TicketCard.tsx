import React from 'react';
import { motion } from 'motion/react';
import { JobApplication } from '../types/application';
import { formatIdShortDate, getFollowUpMeta } from '../lib/seedData';
import {
  CompanyMonogram,
  IosChevronRightIcon,
  IosMoveArrowsIcon,
} from './icons/IosIcons';

interface TicketCardProps {
  application: JobApplication;
  isDragging?: boolean;
  onSelect: (app: JobApplication) => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>, app: JobApplication) => void;
  onDragEnd?: () => void;
  onQuickMove?: (app: JobApplication) => void;
}

export const DesktopTicketCard: React.FC<TicketCardProps> = ({
  application,
  isDragging = false,
  onSelect,
  onDragStart,
  onDragEnd,
}) => {
  const followUp = getFollowUpMeta(application);
  const isAccepted = application.status === 'Diterima';
  const isRejected = application.status === 'Ditolak';

  const footerToneClass =
    followUp.tone === 'overdue'
      ? 'bg-[#C2452F] text-white'
      : followUp.tone === 'today'
      ? 'bg-[#FFCF33] text-[#101828]'
      : 'bg-white text-[#101828]';

  const footerLabelTone =
    followUp.tone === 'overdue'
      ? 'text-white/75'
      : followUp.tone === 'today'
      ? 'text-[#101828]/70'
      : 'text-[#101828]/50';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: isDragging ? 0.55 : 1, y: 0, scale: isDragging ? 0.98 : 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
    >
      <div
        draggable
        onDragStart={(e) => onDragStart?.(e, application)}
        onDragEnd={() => onDragEnd?.()}
        onClick={() => onSelect(application)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(application);
          }
        }}
        className={`relative rounded-[14px] bg-white text-[#101828] overflow-hidden cursor-grab active:cursor-grabbing select-none ticket-notch-mask shadow-sm hover:shadow-md transition-shadow focus-visible:outline-2 focus-visible:outline-[#FFCF33] ${
          isRejected ? 'bg-[#ECEEF3] text-[#101828]/80' : ''
        }`}
      >
        {/* Top Body */}
        <div className="px-3.5 pt-3 pb-3 relative">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#101828]/50 tabular-nums mb-1.5">
            <span>{application.ticketNo}</span>
            <span>{formatIdShortDate(application.appliedDate)}</span>
          </div>

          <h4 className="font-display text-[16px] leading-tight text-[#101828] truncate">
            {application.company}
          </h4>
          <p className="text-xs font-medium text-[#101828]/65 truncate mt-0.5">
            {application.role}
          </p>

          {!isRejected && application.notes && (
            <p className="text-[11px] leading-snug text-[#101828]/70 mt-2.5 line-clamp-2 min-h-[30px]">
              {application.notes}
            </p>
          )}

          {/* Tactile Rubber Stamp for Outcome Gates */}
          {isAccepted && (
            <motion.span
              initial={{ scale: 1.35, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: -10, opacity: 0.95 }}
              transition={{ type: 'spring', stiffness: 460, damping: 20 }}
              className="pointer-events-none absolute right-2.5 top-8 border-2 border-[#1F8F5F] bg-[#E8F6EF]/90 text-[#1F8F5F] font-display text-[10px] tracking-wider px-2 py-0.5 rounded"
            >
              DITERIMA
            </motion.span>
          )}
          {isRejected && (
            <motion.span
              initial={{ scale: 1.3, rotate: -14, opacity: 0 }}
              animate={{ scale: 1, rotate: -9, opacity: 0.85 }}
              transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              className="pointer-events-none absolute right-2.5 top-7 border-2 border-[#101828]/45 bg-[#E2E5EC]/90 text-[#101828]/70 font-display text-[10px] tracking-wider px-2 py-0.5 rounded"
            >
              DITOLAK
            </motion.span>
          )}
        </div>

        {/* Perforated Tear Line */}
        {!isRejected && (
          <div className="border-t border-dashed border-[#101828]/18 mx-2.5" />
        )}

        {/* Bottom Boarding Stub */}
        {!isRejected && (
          <div className={`px-3.5 py-2.5 flex items-center justify-between gap-2 ${footerToneClass}`}>
            <div>
              <p className={`text-[10px] ${footerLabelTone}`}>Dikirim</p>
              <p className="text-[11px] font-bold tabular-nums leading-tight">
                {formatIdShortDate(application.appliedDate)}
              </p>
            </div>
            <div className="text-right">
              <p className={`text-[10px] ${footerLabelTone}`}>{followUp.label}</p>
              <p className="text-[11px] font-bold tabular-nums leading-tight">
                {followUp.valueText}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const MobileTicketRow: React.FC<TicketCardProps> = ({
  application,
  onSelect,
  onQuickMove,
}) => {
  const followUp = getFollowUpMeta(application);
  const isOverdue = followUp.tone === 'overdue';
  const isToday = followUp.tone === 'today';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className="bg-white rounded-2xl border border-[#101828]/8 overflow-hidden"
    >
      <div className="p-4 flex items-center gap-3.5">
        <button
          type="button"
          onClick={() => onSelect(application)}
          className="flex-1 min-w-0 flex items-center gap-3.5 text-left cursor-pointer"
        >
          <CompanyMonogram company={application.company} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-heading font-bold text-base text-[#101828] truncate">
                {application.company}
              </h4>
            </div>
            <p className="text-xs text-[#101828]/65 truncate mt-0.5">
              {application.role}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1 shrink-0">
          {onQuickMove && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickMove(application);
              }}
              aria-label={`Pindahkan ${application.company}`}
              className="min-w-[44px] min-h-[44px] rounded-xl text-[#2338E8] hover:bg-[#EAEDFF] flex items-center justify-center transition-colors cursor-pointer"
            >
              <IosMoveArrowsIcon size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={() => onSelect(application)}
            aria-label={`Buka detail ${application.company}`}
            className="min-w-[36px] min-h-[44px] rounded-xl text-[#101828]/40 flex items-center justify-center cursor-pointer"
          >
            <IosChevronRightIcon size={17} />
          </button>
        </div>
      </div>

      {/* Bottom unboxed hairline metadata bar */}
      <button
        type="button"
        onClick={() => onSelect(application)}
        className="w-full px-4 py-2.5 border-t border-[#101828]/6 flex items-center justify-between text-xs cursor-pointer"
      >
        <span className="text-[#101828]/55 tabular-nums">
          Dikirim · {formatIdShortDate(application.appliedDate)}
        </span>
        <span
          className={`font-semibold tabular-nums ${
            isOverdue
              ? 'text-[#C2452F]'
              : isToday
              ? 'text-[#9A6500]'
              : 'text-[#2338E8]'
          }`}
        >
          {isOverdue ? 'Follow-up terlewat' : `${followUp.label} · ${followUp.valueText}`}
        </span>
      </button>
    </motion.div>
  );
};
