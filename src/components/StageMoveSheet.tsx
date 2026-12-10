import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ApplicationStatus, JobApplication, STAGES } from '../types/application';
import { IosCheckIcon, StageSymbol } from './icons/IosIcons';

interface StageMoveSheetProps {
  application: JobApplication | null;
  onClose: () => void;
  onSelectStage: (app: JobApplication, stage: ApplicationStatus) => void;
}

export const StageMoveSheet: React.FC<StageMoveSheetProps> = ({
  application,
  onClose,
  onSelectStage,
}) => {
  return (
    <AnimatePresence>
      {application && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#101828]/45 backdrop-blur-xs"
          />
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative z-10 w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-safe shadow-2xl"
          >
            <div className="w-10 h-1.5 rounded-full bg-[#101828]/15 mx-auto mb-4 sm:hidden" />

            <div className="mb-4">
              <p className="text-xs font-mono text-[#101828]/50">{application.ticketNo}</p>
              <h3 className="font-display text-lg text-[#101828] truncate">
                Pindahkan {application.company}
              </h3>
              <p className="text-xs text-[#101828]/60 mt-0.5">
                Pilih gerbang tahap lamaran terbaru.
              </p>
            </div>

            <div className="space-y-1.5">
              {STAGES.map((stage) => {
                const isCurrent = application.status === stage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      onSelectStage(application, stage.id);
                      onClose();
                    }}
                    className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl flex items-center justify-between text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#EAEDFF] text-[#2338E8] font-bold'
                        : 'hover:bg-[#F2F4F8] text-[#101828] font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-3 text-sm">
                      <StageSymbol status={stage.id} size={18} />
                      <span>{stage.label}</span>
                    </span>
                    {isCurrent && <IosCheckIcon size={17} />}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full min-h-[46px] rounded-2xl bg-[#F2F4F8] text-sm font-semibold text-[#101828] hover:bg-[#E4E8F0] transition-colors cursor-pointer"
            >
              Batal
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
