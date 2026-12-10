import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ApplicationStatus, JobApplication, STAGES } from '../types/application';
import { DesktopTicketCard, MobileTicketRow } from './TicketCard';
import { StageSymbol } from './icons/IosIcons';

interface KanbanBoardProps {
  applications: JobApplication[];
  activeMobileStage: ApplicationStatus;
  onChangeMobileStage: (stage: ApplicationStatus) => void;
  onSelectApplication: (app: JobApplication) => void;
  onMoveApplication: (app: JobApplication, targetStatus: ApplicationStatus) => void;
  onRequestQuickMove: (app: JobApplication) => void;
  searchQuery: string;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  applications,
  activeMobileStage,
  onChangeMobileStage,
  onSelectApplication,
  onMoveApplication,
  onRequestQuickMove,
  searchQuery,
}) => {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<ApplicationStatus | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, app: JobApplication) => {
    setDraggingId(app.id);
    e.dataTransfer.setData('text/plain', app.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverStage(null);
  };

  const handleDropOnStage = (e: React.DragEvent<HTMLDivElement>, targetStage: ApplicationStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggingId;
    setDraggingId(null);
    setDragOverStage(null);
    if (!id) return;
    const found = applications.find((a) => a.id === id);
    if (found && found.status !== targetStage) {
      onMoveApplication(found, targetStage);
    }
  };

  const mobileStageApps = applications.filter((a) => a.status === activeMobileStage);

  return (
    <>
      {/* Desktop 6-Column Boarding Pass Kanban Board */}
      <div className="hidden lg:block overflow-x-auto pb-4">
        <div className="grid grid-cols-6 gap-3.5 min-w-[1160px] items-start">
          {STAGES.map((stage) => {
            const stageApps = applications.filter((a) => a.status === stage.id);
            const isOver = dragOverStage === stage.id;
            const draggingApp = draggingId ? applications.find((a) => a.id === draggingId) : null;
            const showDropSlot = isOver && draggingApp && draggingApp.status !== stage.id;

            return (
              <div
                key={stage.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  if (dragOverStage !== stage.id) {
                    setDragOverStage(stage.id);
                  }
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setDragOverStage(null);
                  }
                }}
                onDrop={(e) => handleDropOnStage(e, stage.id)}
                className={`rounded-2xl p-2.5 min-h-[520px] transition-colors duration-150 ${
                  isOver
                    ? 'bg-white/16 ring-2 ring-white/50'
                    : 'bg-[#192BC2]/55 border border-white/12'
                }`}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between px-1.5 py-2 mb-2 text-white">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-white/85 shrink-0">
                      <StageSymbol status={stage.id} size={15} />
                    </span>
                    <h3 className="text-xs font-bold tracking-wide truncate">
                      {stage.label}
                    </h3>
                  </div>
                  <span className="text-xs font-mono font-semibold text-white/80 tabular-nums shrink-0">
                    {stageApps.length}
                  </span>
                </div>

                {/* Drop Here Affordance */}
                <AnimatePresence>
                  {showDropSlot && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                      animate={{ opacity: 1, height: 52, marginBottom: 10 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                      className="rounded-xl border-2 border-dashed border-[#FFCF33] bg-[#FFCF33]/15 flex items-center justify-center text-xs font-bold text-[#FFCF33]"
                    >
                      Lepas di sini
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Ticket List */}
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {stageApps.map((app) => (
                      <DesktopTicketCard
                        key={app.id}
                        application={app}
                        isDragging={draggingId === app.id}
                        onSelect={onSelectApplication}
                        onDragStart={handleDragStart}
                        onDragEnd={handleDragEnd}
                      />
                    ))}
                  </AnimatePresence>

                  {stageApps.length === 0 && !showDropSlot && (
                    <div className="rounded-xl border border-dashed border-white/25 px-3 py-6 text-center text-xs text-white/70 leading-relaxed">
                      {searchQuery
                        ? 'Tidak ada tiket yang cocok di gerbang ini.'
                        : stage.emptyHint}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Stage Tabs & List */}
      <div className="lg:hidden space-y-4">
        {/* Interactive Stage Selector Grid (2 rows of 3 on narrow mobile, single-line controls) */}
        <div
          className="grid grid-cols-3 gap-2"
          role="tablist"
          aria-label="Pilih gerbang status lamaran"
        >
          {STAGES.map((stage) => {
            const count = applications.filter((a) => a.status === stage.id).length;
            const active = activeMobileStage === stage.id;

            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeMobileStage(stage.id)}
                className={`relative min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'bg-[#E6E9F0] text-[#101828]/80 hover:bg-[#DCE0EA]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobileActiveStagePill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-xl bg-[#2338E8]"
                  />
                )}
                <span className="relative z-10 truncate">{stage.shortLabel}</span>
                <span
                  className={`relative z-10 font-mono tabular-nums text-[11px] ${
                    active ? 'text-white/85' : 'text-[#101828]/55'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Section Heading */}
        <div className="flex items-center justify-between pt-1">
          <h3 className="font-display text-lg text-[#101828]">
            {activeMobileStage}
          </h3>
          <span className="text-xs text-[#101828]/55 tabular-nums">
            {mobileStageApps.length} tiket
          </span>
        </div>

        {/* Filtered Tickets */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {mobileStageApps.map((app) => (
              <MobileTicketRow
                key={app.id}
                application={app}
                onSelect={onSelectApplication}
                onQuickMove={onRequestQuickMove}
              />
            ))}
          </AnimatePresence>

          {mobileStageApps.length === 0 && (
            <div className="rounded-2xl bg-white border border-[#101828]/8 px-5 py-8 text-center">
              <p className="text-sm font-semibold text-[#101828]">
                {searchQuery ? 'Tidak ada hasil pencarian' : `Belum ada di ${activeMobileStage}`}
              </p>
              <p className="text-xs text-[#101828]/60 mt-1 leading-relaxed">
                {searchQuery
                  ? 'Coba kata kunci perusahaan atau posisi lain.'
                  : STAGES.find((s) => s.id === activeMobileStage)?.emptyHint}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
