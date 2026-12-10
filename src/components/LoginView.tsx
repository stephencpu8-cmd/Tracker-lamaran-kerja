import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import {
  GoogleColorMark,
  IosCloudSyncIcon,
  IosPasskeyIcon,
  IosShareTrayIcon,
  IosTicketPassIcon,
  JalurSquircleLogo,
} from './icons/IosIcons';

interface LoginViewProps {
  onGoogleLogin: () => Promise<void>;
  onGuestLogin: () => void;
  authError: string | null;
  isSigningIn: boolean;
}

const PREVIEW_TICKETS = [
  {
    no: 'No. 003',
    company: 'Ruangguru',
    role: 'Frontend Engineer',
    stage: 'Wawancara',
    meta: 'Jum, 11 Des · 10.00',
    accent: 'bg-[#FFCF33] text-[#101828]',
    stamp: null,
  },
  {
    no: 'No. 004',
    company: 'Gojek',
    role: 'Product Designer',
    stage: 'Screening',
    meta: 'Follow-up · Hari ini',
    accent: 'bg-[#2338E8] text-white',
    stamp: null,
  },
  {
    no: 'No. 001',
    company: 'Sirclo',
    role: 'Web Developer',
    stage: 'Diterima',
    meta: 'Onboarding · 4 Jan',
    accent: 'bg-[#1F8F5F] text-white',
    stamp: 'DITERIMA',
  },
];

export const LoginView: React.FC<LoginViewProps> = ({
  onGoogleLogin,
  onGuestLogin,
  authError,
  isSigningIn,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Subtle pointer parallax for desktop showcase deck
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [5, -5]), { stiffness: 180, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-6, 6]), { stiffness: 180, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="min-h-screen bg-[#F2F4F8] text-[#101828] flex flex-col lg:flex-row">
      {/* Left / Top Showcase Canvas in Kobalt */}
      <section
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative lg:w-[52%] bg-[#2338E8] text-white px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12 flex flex-col justify-between overflow-hidden"
      >
        {/* Subtle architectural boarding grid lines (clean geometric precision) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />

        {/* Brand Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex items-center gap-3"
        >
          <JalurSquircleLogo size={42} />
          <span className="font-display text-2xl tracking-tight text-white">Jalur</span>
        </motion.div>

        {/* Kinetic Boarding Pass Stack (Desktop + Tablet) */}
        <div className="relative z-10 my-8 lg:my-0 flex flex-col items-start">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-mono tracking-wider text-white/75 mb-3"
          >
            BOARDING PASS KARIER
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] tracking-tight text-white max-w-lg text-balance mb-6 lg:mb-10"
          >
            Setiap lamaran punya rute menuju diterima.
          </motion.h1>

          {/* Interactive 3-Card Boarding Pass Deck */}
          <div className="w-full max-w-md [perspective:1100px]">
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative h-[205px] sm:h-[220px] w-full select-none"
            >
              {PREVIEW_TICKETS.map((ticket, idx) => {
                const offset = (idx - activeIndex + PREVIEW_TICKETS.length) % PREVIEW_TICKETS.length;
                const isFront = offset === 0;
                const yOffset = offset * 14;
                const scale = 1 - offset * 0.055;
                const zIndex = PREVIEW_TICKETS.length - offset;
                const opacity = isFront ? 1 : offset === 1 ? 0.84 : 0.62;

                return (
                  <motion.button
                    key={ticket.no}
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % PREVIEW_TICKETS.length)}
                    initial={false}
                    animate={{
                      y: yOffset,
                      scale,
                      opacity,
                      zIndex,
                    }}
                    whileHover={isFront ? { y: -4 } : undefined}
                    whileTap={isFront ? { scale: 0.985 } : undefined}
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    style={{ zIndex }}
                    className="absolute inset-x-0 top-0 text-left bg-white text-[#101828] rounded-2xl p-5 shadow-xl shadow-[#101828]/25 cursor-pointer ticket-notch-mask"
                    aria-label={`Lihat pratinjau tiket ${ticket.company}`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#101828]/55 font-mono tabular-nums mb-2">
                      <span>{ticket.no}</span>
                      <span>{ticket.stage}</span>
                    </div>

                    <div className="relative pr-16">
                      <div className="font-display text-2xl leading-tight text-[#101828] truncate">
                        {ticket.company}
                      </div>
                      <div className="text-sm text-[#101828]/70 font-medium mt-0.5 truncate">
                        {ticket.role}
                      </div>

                      {ticket.stamp && (
                        <motion.span
                          initial={{ scale: 1.25, rotate: -14, opacity: 0 }}
                          animate={{ scale: 1, rotate: -9, opacity: 0.92 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                          className="absolute right-0 top-1 border-2 border-[#1F8F5F] text-[#1F8F5F] font-display text-[11px] tracking-wider px-2 py-0.5 rounded-md"
                        >
                          {ticket.stamp}
                        </motion.span>
                      )}
                    </div>

                    {/* Dashed tear line */}
                    <div className="my-4 border-t border-dashed border-[#101828]/20" />

                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-[#101828]/60">Jadwal terpantau</span>
                      <span className={`px-2.5 py-1 rounded-lg font-mono text-[11px] tabular-nums ${ticket.accent}`}>
                        {ticket.meta}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            <div className="mt-5 flex items-center justify-between text-xs text-white/75">
              <span>Ketuk tiket untuk melihat urutan perjalanan</span>
              <div className="flex items-center gap-1.5">
                {PREVIEW_TICKETS.map((t, i) => (
                  <button
                    key={t.no}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Pilih tiket ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === activeIndex ? 'w-6 bg-[#FFCF33]' : 'w-2 bg-white/35 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clean footer line */}
        <div className="relative z-10 hidden lg:flex items-center gap-4 text-xs text-white/70">
          <span>6 Gerbang Progres</span>
          <span aria-hidden="true">·</span>
          <span>Sinkronisasi Cloud & Mobile</span>
          <span aria-hidden="true">·</span>
          <span>Ekspor CSV Siap Pakai</span>
        </div>
      </section>

      {/* Right / Bottom Auth Panel */}
      <main className="flex-1 flex items-center justify-center px-5 py-8 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[420px] bg-white rounded-3xl p-6 sm:p-8 border border-[#101828]/8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="w-11 h-11 rounded-2xl bg-[#EAEDFF] text-[#2338E8] flex items-center justify-center">
              <IosPasskeyIcon size={24} />
            </div>
            <span className="text-xs font-medium text-[#101828]/55">
              Akses Pribadi
            </span>
          </div>

          <h2 className="font-display text-2xl text-[#101828] tracking-tight mb-2 text-balance">
            Masuk ke Papan Jalur
          </h2>
          <p className="text-sm text-[#101828]/65 leading-relaxed mb-6">
            Simpan seluruh lamaran, jadwal wawancara, dan catatan HR dalam satu papan yang sinkron di desktop maupun ponsel.
          </p>

          {authError && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 rounded-2xl bg-[#C2452F]/10 border border-[#C2452F]/25 px-4 py-3 text-xs text-[#C2452F] font-medium leading-relaxed"
              role="alert"
            >
              {authError}
            </motion.div>
          )}

          {/* Primary Google Sign-In */}
          <motion.button
            type="button"
            disabled={isSigningIn}
            onClick={() => void onGoogleLogin()}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#101828] text-white font-semibold text-sm flex items-center justify-center gap-3 hover:bg-[#1D2939] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
              <GoogleColorMark size={15} />
            </span>
            <span>{isSigningIn ? 'Menghubungkan akun...' : 'Masuk dengan Google'}</span>
          </motion.button>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#101828]/10" />
            <span className="text-xs text-[#101828]/45">atau uji coba langsung</span>
            <div className="h-px flex-1 bg-[#101828]/10" />
          </div>

          {/* Instant Demo Sandbox Button */}
          <motion.button
            type="button"
            onClick={onGuestLogin}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#FFCF33] text-[#101828] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#F5C21E] transition-colors cursor-pointer"
          >
            <IosTicketPassIcon size={18} />
            <span>Masuk Mode Uji Coba (Lokal)</span>
          </motion.button>

          {/* Clean unboxed capability list */}
          <div className="mt-7 pt-6 border-t border-[#101828]/8 space-y-3.5">
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#F2F4F8] text-[#2338E8] flex items-center justify-center shrink-0">
                <IosCloudSyncIcon size={17} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#101828]">Sinkronisasi lintas perangkat</p>
                <p className="text-xs text-[#101828]/60 mt-0.5">
                  Akun Google menyimpan tiket secara real-time di web dan mobile.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#F2F4F8] text-[#2338E8] flex items-center justify-center shrink-0">
                <IosShareTrayIcon size={16} />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#101828]">Ekspor CSV siap spreadsheet</p>
                <p className="text-xs text-[#101828]/60 mt-0.5">
                  Unduh rekap lamaran beserta catatan untuk Excel atau Google Sheets.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
