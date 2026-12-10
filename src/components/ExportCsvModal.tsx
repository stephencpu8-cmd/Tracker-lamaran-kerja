import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { JobApplication } from '../types/application';
import { formatIdShortDate, getFollowUpMeta, getTodayIso } from '../lib/seedData';
import { IosChevronBackIcon, IosShareTrayIcon } from './icons/IosIcons';

interface ExportCsvModalProps {
  isOpen: boolean;
  onClose: () => void;
  applications: JobApplication[];
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/\r?\n/g, ' ').trim();
  if (/[",]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export const ExportCsvModal: React.FC<ExportCsvModalProps> = ({
  isOpen,
  onClose,
  applications,
}) => {
  const [includeNotes, setIncludeNotes] = useState(true);
  const [includeRejected, setIncludeRejected] = useState(true);

  const rejectedCount = useMemo(
    () => applications.filter((a) => a.status === 'Ditolak').length,
    [applications]
  );

  const exportRows = useMemo(
    () => (includeRejected ? applications : applications.filter((a) => a.status !== 'Ditolak')),
    [applications, includeRejected]
  );

  const previewRows = exportRows.slice(0, 3);
  const filename = `lamaran-${getTodayIso()}.csv`;

  const handleDownloadCsv = () => {
    const headers = includeNotes
      ? ['perusahaan', 'posisi', 'status', 'tanggal_kirim', 'follow_up', 'catatan']
      : ['perusahaan', 'posisi', 'status', 'tanggal_kirim', 'follow_up'];

    const lines = [
      headers.join(','),
      ...exportRows.map((app) => {
        const cols = [
          escapeCsvCell(app.company),
          escapeCsvCell(app.role),
          escapeCsvCell(app.status),
          escapeCsvCell(app.appliedDate),
          escapeCsvCell(app.followUpDate || '-'),
        ];
        if (includeNotes) {
          cols.push(escapeCsvCell(app.notes || ''));
        }
        return cols.join(',');
      }),
    ];

    // UTF-8 BOM for seamless Excel & Google Sheets compatibility
    const csvContent = '\uFEFF' + lines.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onClose();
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
            aria-label="Ekspor ke CSV"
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
                Ekspor ke CSV
              </span>
              <span className="text-xs font-semibold text-[#101828]/55 pr-2">Jalur</span>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-5">
              {/* Hero Summary Banner */}
              <div className="rounded-2xl bg-[#2338E8] sm:bg-transparent text-white sm:text-[#101828] p-5 sm:p-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-semibold tracking-wide text-white/75 sm:hidden">
                    Data lamaran
                  </span>
                  <span className="text-xs font-mono text-white/80 sm:hidden">CSV</span>
                </div>
                <h2 className="font-display text-2xl tracking-tight">Ekspor ke CSV</h2>
                <p className="text-sm text-white/85 sm:text-[#101828]/65 mt-1 leading-relaxed">
                  {exportRows.length} lamaran akan diunduh sebagai satu berkas. Bisa dibuka di Excel atau Google Sheets.
                </p>
              </div>

              {/* iOS-style Toggle Switches */}
              <div className="rounded-2xl bg-white sm:bg-[#F2F4F8] border border-[#101828]/8 divide-y divide-[#101828]/8">
                <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#101828]">
                    Sertakan catatan
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeNotes}
                    onClick={() => setIncludeNotes((v) => !v)}
                    className={`w-12 h-7 rounded-full p-0.5 transition-colors duration-200 cursor-pointer shrink-0 ${
                      includeNotes ? 'bg-[#2338E8]' : 'bg-[#101828]/20'
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                      className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
                        includeNotes ? 'ml-auto' : 'ml-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="px-4 py-3.5 flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-[#101828]">
                    Sertakan yang berstatus Ditolak ({rejectedCount})
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={includeRejected}
                    onClick={() => setIncludeRejected((v) => !v)}
                    className={`w-12 h-7 rounded-full p-0.5 transition-colors duration-200 cursor-pointer shrink-0 ${
                      includeRejected ? 'bg-[#2338E8]' : 'bg-[#101828]/20'
                    }`}
                  >
                    <motion.span
                      layout
                      transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                      className={`block w-6 h-6 rounded-full bg-white shadow-sm ${
                        includeRejected ? 'ml-auto' : 'ml-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Preview Table */}
              <div className="rounded-2xl bg-white border border-[#101828]/10 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#101828]/8 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#101828]">Pratinjau CSV</span>
                  <span className="text-[11px] font-medium text-[#2338E8]">
                    {previewRows.length} baris pertama
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#101828]/8 text-[#101828]/55 font-mono">
                        <th className="py-2.5 px-4 font-medium">Perusahaan</th>
                        <th className="py-2.5 px-3 font-medium">Posisi</th>
                        <th className="py-2.5 px-3 font-medium">Status</th>
                        <th className="py-2.5 px-4 font-medium text-right">Follow-up</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#101828]/6">
                      {previewRows.map((row) => {
                        const fu = getFollowUpMeta(row);
                        return (
                          <tr key={row.id} className="text-[#101828]">
                            <td className="py-2.5 px-4 font-semibold truncate max-w-[110px]">
                              {row.company}
                            </td>
                            <td className="py-2.5 px-3 text-[#101828]/75 truncate max-w-[130px]">
                              {row.role}
                            </td>
                            <td className="py-2.5 px-3 font-medium whitespace-nowrap">
                              {row.status}
                            </td>
                            <td className="py-2.5 px-4 text-right font-mono tabular-nums whitespace-nowrap text-[#101828]/75">
                              {row.followUpDate
                                ? fu.tone === 'overdue'
                                  ? 'Terlewat'
                                  : formatIdShortDate(row.followUpDate)
                                : '-'}
                            </td>
                          </tr>
                        );
                      })}
                      {previewRows.length === 0 && (
                        <tr>
                          <td colSpan={4} className="py-6 text-center text-[#101828]/55">
                            Belum ada data untuk diekspor.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 sm:px-7 py-4 pb-safe bg-white border-t border-[#101828]/8 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="hidden sm:inline-flex min-h-[44px] px-5 rounded-xl bg-[#F2F4F8] text-sm font-semibold text-[#101828] hover:bg-[#E4E8F0] items-center justify-center transition-colors cursor-pointer"
              >
                Batal
              </button>
              <motion.button
                type="button"
                disabled={exportRows.length === 0}
                onClick={handleDownloadCsv}
                whileTap={{ scale: 0.985 }}
                className="w-full sm:w-auto min-h-[46px] px-5 rounded-xl bg-[#2338E8] sm:bg-[#101828] text-white text-sm font-bold flex items-center justify-center gap-2 hover:opacity-95 disabled:opacity-50 transition-opacity cursor-pointer"
              >
                <IosShareTrayIcon size={17} />
                <span className="truncate">Unduh {filename}</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
