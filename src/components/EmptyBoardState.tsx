import React from 'react';
import { motion } from 'motion/react';
import { IosPlusIcon, IosTicketPassIcon } from './icons/IosIcons';

interface EmptyBoardStateProps {
  onAddApplication: () => void;
  onLoadSampleData: () => void;
  isSeeding: boolean;
}

export const EmptyBoardState: React.FC<EmptyBoardStateProps> = ({
  onAddApplication,
  onLoadSampleData,
  isSeeding,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl border border-[#101828]/8 p-8 sm:p-12 text-center max-w-xl mx-auto my-6"
    >
      {/* Animated Boarding Pass Illustration */}
      <div className="flex justify-center mb-6">
        <div className="relative flex items-center justify-center gap-2.5 bg-[#F2F4F8] px-6 py-5 rounded-2xl">
          <div className="w-12 h-16 rounded-lg border border-dashed border-[#2338E8]/30 bg-white/70 flex flex-col justify-start p-2">
            <span className="w-6 h-1 rounded-full bg-[#2338E8]/25" />
          </div>
          <div className="w-12 h-16 rounded-lg border border-dashed border-[#2338E8]/30 bg-white/70 flex flex-col justify-start p-2">
            <span className="w-6 h-1 rounded-full bg-[#2338E8]/25" />
          </div>
          <div className="w-12 h-16 rounded-lg border border-dashed border-[#2338E8]/30 bg-white/70 flex flex-col justify-start p-2">
            <span className="w-6 h-1 rounded-full bg-[#2338E8]/25" />
          </div>

          <motion.div
            animate={{ y: [0, -5, 0], rotate: [-8, -5, -8] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-14 h-10 rounded-xl bg-[#2338E8] text-white shadow-lg shadow-[#2338E8]/30 flex items-center justify-center"
          >
            <IosPlusIcon size={20} />
          </motion.div>
        </div>
      </div>

      <h3 className="font-display text-2xl sm:text-3xl text-[#101828] tracking-tight text-balance mb-2.5">
        Tiket pertamamu belum dicetak.
      </h3>
      <p className="text-sm text-[#101828]/65 leading-relaxed max-w-md mx-auto mb-7">
        Tambahkan lamaran pertama untuk memulai perjalanan karier. Kartunya bisa digeser antarkolom saat ada kabar baru.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <motion.button
          type="button"
          onClick={onAddApplication}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="w-full sm:w-auto min-h-[46px] px-6 py-3 rounded-xl bg-[#FFCF33] text-[#101828] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#F5C21E] transition-colors cursor-pointer"
        >
          <IosPlusIcon size={17} />
          <span>Tambah lamaran</span>
        </motion.button>

        <motion.button
          type="button"
          disabled={isSeeding}
          onClick={onLoadSampleData}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="w-full sm:w-auto min-h-[46px] px-5 py-3 rounded-xl bg-[#F2F4F8] text-[#101828] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#E4E8F0] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <IosTicketPassIcon size={17} />
          <span>{isSeeding ? 'Menyiapkan contoh...' : 'Muat 13 contoh lamaran'}</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
