import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { AnimatePresence, motion } from 'motion/react';
import { auth, googleProvider } from './lib/firebase';
import {
  appendRouteStep,
  createApplicationInFirestore,
  deleteApplicationInFirestore,
  ensureUserProfile,
  getNextGuestTicketNo,
  loadGuestApplications,
  moveApplicationStageInFirestore,
  sanitizeApplicationPayload,
  saveGuestApplications,
  seedSampleApplicationsInFirestore,
  subscribeApplications,
  updateApplicationInFirestore,
} from './lib/storage';
import { createSampleApplications, diffDaysFromToday } from './lib/seedData';
import { ApplicationStatus, JobApplication, UserProfile } from './types/application';
import { LoginView } from './components/LoginView';
import { DepartureBanner } from './components/DepartureBanner';
import { KanbanBoard } from './components/KanbanBoard';
import { DetailDrawer } from './components/DetailDrawer';
import { AddApplicationModal } from './components/AddApplicationModal';
import { ExportCsvModal } from './components/ExportCsvModal';
import { EmptyBoardState } from './components/EmptyBoardState';
import { StageMoveSheet } from './components/StageMoveSheet';
import {
  IosCheckIcon,
  IosPlusIcon,
  IosSearchLoupeIcon,
  IosShareTrayIcon,
  IosSignOutIcon,
  JalurSquircleLogo,
} from './components/icons/IosIcons';

const GUEST_MODE_KEY = 'jalur_guest_mode_active';

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isGuestMode, setIsGuestMode] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(GUEST_MODE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUrgent, setOnlyUrgent] = useState(false);
  const [activeMobileStage, setActiveMobileStage] = useState<ApplicationStatus>('Terkirim');

  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [quickMoveApp, setQuickMoveApp] = useState<JobApplication | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Subscribe to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsGuestMode(false);
        try {
          sessionStorage.removeItem(GUEST_MODE_KEY);
        } catch {
          // ignore
        }
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Load user profile & Firestore applications OR guest local applications
  useEffect(() => {
    if (!authReady) return;

    if (firebaseUser) {
      let unsubApps: (() => void) | undefined;
      let cancelled = false;
      setDataLoading(true);

      ensureUserProfile(firebaseUser)
        .then((profile) => {
          if (cancelled) return;
          setUserProfile(profile);
          unsubApps = subscribeApplications(firebaseUser.uid, (apps) => {
            if (!cancelled) {
              setApplications(apps);
              setDataLoading(false);
            }
          });
        })
        .catch(() => {
          if (!cancelled) setDataLoading(false);
        });

      return () => {
        cancelled = true;
        unsubApps?.();
      };
    }

    if (isGuestMode) {
      setApplications(loadGuestApplications());
      setDataLoading(false);
      return;
    }

    setApplications([]);
    setUserProfile(null);
    setDataLoading(false);
  }, [authReady, firebaseUser, isGuestMode]);

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setIsSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Jendela login ditutup sebelum selesai. Silakan coba lagi atau gunakan Mode Uji Coba.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Pop-up login diblokir oleh browser. Izinkan pop-up atau gunakan Mode Uji Coba Lokal.');
      } else {
        setAuthError('Gagal masuk dengan Google. Pastikan koneksi stabil atau gunakan Mode Uji Coba Lokal.');
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleGuestLogin = () => {
    setAuthError(null);
    setIsGuestMode(true);
    try {
      sessionStorage.setItem(GUEST_MODE_KEY, 'true');
    } catch {
      // ignore
    }
    showToast('Masuk dalam Mode Uji Coba Lokal');
  };

  const handleSignOut = async () => {
    setSelectedAppId(null);
    setQuickMoveApp(null);
    if (firebaseUser) {
      await signOut(auth);
    }
    setIsGuestMode(false);
    try {
      sessionStorage.removeItem(GUEST_MODE_KEY);
    } catch {
      // ignore
    }
  };

  // Filtered applications
  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      const matchesSearch =
        !q ||
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        app.ticketNo.toLowerCase().includes(q);
      if (!matchesSearch) return false;

      if (onlyUrgent) {
        if (!app.followUpDate || app.status === 'Diterima' || app.status === 'Ditolak') {
          return false;
        }
        return diffDaysFromToday(app.followUpDate) <= 0;
      }
      return true;
    });
  }, [applications, searchQuery, onlyUrgent]);

  const selectedApplication = useMemo(
    () => applications.find((a) => a.id === selectedAppId) || null,
    [applications, selectedAppId]
  );

  // KPI metrics
  const stats = useMemo(() => {
    const activeCount = applications.filter(
      (a) => a.status !== 'Diterima' && a.status !== 'Ditolak'
    ).length;
    const todayFollowUps = applications.filter(
      (a) =>
        a.followUpDate &&
        a.status !== 'Diterima' &&
        a.status !== 'Ditolak' &&
        diffDaysFromToday(a.followUpDate) === 0
    ).length;
    const overdueFollowUps = applications.filter(
      (a) =>
        a.followUpDate &&
        a.status !== 'Diterima' &&
        a.status !== 'Ditolak' &&
        diffDaysFromToday(a.followUpDate) < 0
    ).length;
    return { activeCount, todayFollowUps, overdueFollowUps };
  }, [applications]);

  // CRUD handlers supporting both Firestore & Guest Sandbox seamlessly
  const handleCreateApplication = async (input: {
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
  }) => {
    if (firebaseUser) {
      await createApplicationInFirestore(firebaseUser.uid, input);
    } else {
      const clean = sanitizeApplicationPayload(input);
      const newApp: JobApplication = {
        id: `guest_${Date.now()}`,
        ownerId: 'guest_local',
        ticketNo: getNextGuestTicketNo(),
        ...clean,
        route: [{ status: clean.status, date: clean.appliedDate }],
      };
      const next = [newApp, ...applications];
      setApplications(next);
      saveGuestApplications(next);
    }
    setActiveMobileStage(input.status);
    showToast(`Tiket ${input.company} dicetak di ${input.status}`);
  };

  const handleSaveApplication = async (
    existingApp: JobApplication,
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
  ) => {
    if (firebaseUser) {
      await updateApplicationInFirestore(firebaseUser.uid, existingApp, updates);
    } else {
      const clean = sanitizeApplicationPayload(updates);
      const nextRoute = appendRouteStep(existingApp.route, clean.status);
      const next = applications.map((a) =>
        a.id === existingApp.id ? { ...a, ...clean, route: nextRoute } : a
      );
      setApplications(next);
      saveGuestApplications(next);
    }
    showToast(`Perubahan tiket ${updates.company} disimpan`);
  };

  const handleMoveApplication = async (app: JobApplication, targetStatus: ApplicationStatus) => {
    if (app.status === targetStatus) return;
    if (firebaseUser) {
      await moveApplicationStageInFirestore(firebaseUser.uid, app, targetStatus);
    } else {
      const nextRoute = appendRouteStep(app.route, targetStatus);
      const next = applications.map((a) =>
        a.id === app.id ? { ...a, status: targetStatus, route: nextRoute } : a
      );
      setApplications(next);
      saveGuestApplications(next);
    }
    if (targetStatus === 'Diterima') {
      showToast(`Selamat! Tiket ${app.company} dicap Diterima.`);
    } else {
      showToast(`${app.company} dipindah ke ${targetStatus}`);
    }
  };

  const handleDeleteApplication = async (id: string) => {
    if (firebaseUser) {
      await deleteApplicationInFirestore(firebaseUser.uid, id);
    } else {
      const next = applications.filter((a) => a.id !== id);
      setApplications(next);
      saveGuestApplications(next);
    }
    showToast('Tiket lamaran dihapus');
  };

  const handleLoadSampleData = async () => {
    setIsSeeding(true);
    try {
      if (firebaseUser) {
        await seedSampleApplicationsInFirestore(firebaseUser.uid);
      } else {
        const samples = createSampleApplications('guest_local');
        setApplications(samples);
        saveGuestApplications(samples);
      }
      showToast('13 contoh tiket perjalanan dimuat');
    } finally {
      setIsSeeding(false);
    }
  };

  // Auth loading gate
  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#F2F4F8] flex items-center justify-center">
        <motion.div
          animate={{ scale: [0.96, 1.03, 0.96] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3"
        >
          <JalurSquircleLogo size={52} />
          <span className="font-display text-lg text-[#101828]">Jalur</span>
        </motion.div>
      </div>
    );
  }

  // Login screen when neither signed in nor in guest mode
  if (!firebaseUser && !isGuestMode) {
    return (
      <LoginView
        onGoogleLogin={handleGoogleLogin}
        onGuestLogin={handleGuestLogin}
        authError={authError}
        isSigningIn={isSigningIn}
      />
    );
  }

  const displayName =
    userProfile?.displayName ||
    firebaseUser?.displayName ||
    (isGuestMode ? 'Mode Uji Coba' : 'Kandidat');
  const initials = displayName.trim().slice(0, 1).toUpperCase();

  return (
    <div className="min-h-screen bg-[#F2F4F8] lg:bg-[#2338E8] text-[#101828] flex flex-col">
      {/* Mobile Sticky Top Header (<= 56px height) */}
      <header className="lg:hidden sticky top-0 z-30 bg-[#F2F4F8]/90 backdrop-blur-md border-b border-[#101828]/8 px-4 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 shrink-0">
          <JalurSquircleLogo size={32} />
          <span className="font-display text-xl text-[#101828] tracking-tight whitespace-nowrap">
            Jalur
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsExportOpen(true)}
            className="min-h-[40px] px-3 rounded-xl bg-[#E4E8F0] text-[#101828] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <IosShareTrayIcon size={15} className="text-[#2338E8]" />
            <span>Ekspor CSV</span>
          </button>

          <button
            type="button"
            onClick={() => void handleSignOut()}
            title={isGuestMode ? 'Kembali ke Halaman Login' : 'Keluar'}
            aria-label={isGuestMode ? 'Kembali ke Halaman Login' : 'Keluar akun'}
            className="min-w-[40px] min-h-[40px] rounded-xl bg-white border border-[#101828]/10 text-[#101828] flex items-center justify-center cursor-pointer"
          >
            <IosSignOutIcon size={16} />
          </button>
        </div>
      </header>

      {/* Desktop Top Bar in Kobalt */}
      <header className="hidden lg:block max-w-[1440px] w-full mx-auto px-6 pt-5 pb-3">
        <div className="flex items-center justify-between gap-6">
          {/* Zone 1: Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <JalurSquircleLogo size={36} />
            <span className="font-display text-xl text-white tracking-tight whitespace-nowrap">
              Jalur
            </span>
          </div>

          {/* Zone 2: Search */}
          <div className="flex-1 max-w-md relative">
            <IosSearchLoupeIcon
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-white/70"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari perusahaan atau posisi"
              className="w-full h-10 rounded-xl bg-[#192BC2] border border-white/15 pl-10 pr-4 text-sm text-white placeholder:text-white/65 focus:outline-none focus:bg-[#1524A8] focus:border-white/40 transition-colors"
            />
          </div>

          {/* Zone 3: Actions & Account */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsExportOpen(true)}
              className="h-10 px-4 rounded-xl bg-[#192BC2] border border-white/20 text-white text-xs font-semibold flex items-center gap-2 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <IosShareTrayIcon size={15} />
              <span>Ekspor CSV</span>
            </button>

            <motion.button
              type="button"
              onClick={() => setIsAddOpen(true)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="h-10 px-4 rounded-xl bg-[#FFCF33] text-[#101828] text-xs font-bold flex items-center gap-1.5 hover:bg-[#F5C21E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <IosPlusIcon size={15} />
              <span>Tambah lamaran</span>
            </motion.button>

            <div className="h-6 w-px bg-white/20 mx-1" />

            <div className="flex items-center gap-2">
              {firebaseUser?.photoURL ? (
                <img
                  src={firebaseUser.photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full border border-white/30 object-cover"
                />
              ) : (
                <span className="w-8 h-8 rounded-full bg-white/20 text-white font-bold text-xs flex items-center justify-center">
                  {initials}
                </span>
              )}
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="h-9 px-3 rounded-xl text-xs font-medium text-white/85 hover:text-white hover:bg-white/12 flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <IosSignOutIcon size={14} />
                <span>{isGuestMode ? 'Login Google' : 'Keluar'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Unboxed Status Metrics & Filter Strip */}
        <div className="mt-3.5 flex items-center justify-between gap-4 text-xs text-white/90">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-semibold tabular-nums">
              {stats.activeCount} lamaran aktif
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="font-semibold text-[#FFCF33] tabular-nums">
              {stats.todayFollowUps} follow-up hari ini
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <span className="font-semibold text-white/85 tabular-nums">
              {stats.overdueFollowUps} lewat jadwal
            </span>

            {(stats.todayFollowUps > 0 || stats.overdueFollowUps > 0) && (
              <button
                type="button"
                onClick={() => setOnlyUrgent((v) => !v)}
                className={`ml-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  onlyUrgent
                    ? 'bg-[#FFCF33] text-[#101828]'
                    : 'bg-white/14 text-white hover:bg-white/22'
                }`}
              >
                {onlyUrgent ? 'Tampilkan semua tiket' : 'Filter tindak lanjut'}
              </button>
            )}
          </div>

          <span className="text-white/70 whitespace-nowrap">
            {firebaseUser
              ? `Tersimpan otomatis di akun ${displayName}`
              : 'Tersimpan lokal di perangkat ini (Mode Uji Coba)'}
          </span>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 lg:px-6 pt-4 pb-24 lg:pb-8 space-y-4">
        {/* Departure Hero Banner */}
        <DepartureBanner
          applications={applications}
          onSelectApplication={(app) => setSelectedAppId(app.id)}
        />

        {/* Mobile Search Bar */}
        <div className="lg:hidden relative">
          <IosSearchLoupeIcon
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#101828]/45"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari perusahaan atau posisi"
            className="w-full min-h-[44px] rounded-2xl bg-white border border-[#101828]/8 pl-10 pr-4 text-sm text-[#101828] placeholder:text-[#101828]/45 focus:outline-none focus:border-[#2338E8]"
          />
        </div>

        {/* Loading State */}
        {dataLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-3.5 pt-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-44 lg:h-96 rounded-2xl bg-white/60 lg:bg-white/12 animate-pulse"
              />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <EmptyBoardState
            onAddApplication={() => setIsAddOpen(true)}
            onLoadSampleData={() => void handleLoadSampleData()}
            isSeeding={isSeeding}
          />
        ) : (
          <KanbanBoard
            applications={filteredApplications}
            activeMobileStage={activeMobileStage}
            onChangeMobileStage={setActiveMobileStage}
            onSelectApplication={(app) => setSelectedAppId(app.id)}
            onMoveApplication={(app, target) => void handleMoveApplication(app, target)}
            onRequestQuickMove={(app) => setQuickMoveApp(app)}
            searchQuery={searchQuery}
          />
        )}
      </main>

      {/* Mobile Sticky Bottom Primary CTA (Compact <= 72px, well within 15% mobile cap) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 px-4 pt-2 pb-safe bg-gradient-to-t from-[#F2F4F8] via-[#F2F4F8]/95 to-transparent">
        <motion.button
          type="button"
          onClick={() => setIsAddOpen(true)}
          whileTap={{ scale: 0.98 }}
          className="w-full min-h-[48px] rounded-2xl bg-[#FFCF33] text-[#101828] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#101828]/12 cursor-pointer"
        >
          <IosPlusIcon size={17} />
          <span>Tambah Lamaran</span>
        </motion.button>
      </div>

      {/* Interactive Drawers & Modals */}
      <DetailDrawer
        application={selectedApplication}
        onClose={() => setSelectedAppId(null)}
        onSave={handleSaveApplication}
        onDelete={handleDeleteApplication}
      />

      <AddApplicationModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreate={handleCreateApplication}
      />

      <ExportCsvModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        applications={applications}
      />

      <StageMoveSheet
        application={quickMoveApp}
        onClose={() => setQuickMoveApp(null)}
        onSelectStage={(app, stage) => void handleMoveApplication(app, stage)}
      />

      {/* Non-blocking Floating Spring Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 450, damping: 30 }}
            className="pointer-events-none fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#101828] text-white text-xs font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-5 h-5 rounded-full bg-[#FFCF33] text-[#101828] flex items-center justify-center">
              <IosCheckIcon size={12} />
            </span>
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
