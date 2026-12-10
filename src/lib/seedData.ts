import { JobApplication } from '../types/application';

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayIso(): string {
  return toIsoDate(new Date());
}

export function addDaysIso(baseIso: string, days: number): string {
  const base = baseIso ? parseIsoLocal(baseIso) : new Date();
  base.setDate(base.getDate() + days);
  return toIsoDate(base);
}

export function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function diffDaysFromToday(iso: string): number {
  if (!iso) return 9999;
  const target = parseIsoLocal(iso);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}

export function formatIdShortDate(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '-';
  const dt = parseIsoLocal(iso);
  return `${dt.getDate()} ${MONTHS_ID[dt.getMonth()]}`;
}

export function formatIdFullDate(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '-';
  const dt = parseIsoLocal(iso);
  return `${dt.getDate()} ${MONTHS_ID[dt.getMonth()]} ${dt.getFullYear()}`;
}

export function formatIdWeekdayDate(iso: string): string {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '-';
  const dt = parseIsoLocal(iso);
  return `${DAYS_ID[dt.getDay()]}, ${dt.getDate()} ${MONTHS_ID[dt.getMonth()]}`;
}

export function formatRelativeCountdown(iso: string): string {
  const diff = diffDaysFromToday(iso);
  if (diff < -1) return `Lewat ${Math.abs(diff)} hari`;
  if (diff === -1) return 'Kemarin';
  if (diff === 0) return 'Hari ini';
  if (diff === 1) return 'Besok';
  if (diff <= 7) return `${diff} hari lagi`;
  return formatIdShortDate(iso);
}

export interface FollowUpMeta {
  label: string;
  valueText: string;
  tone: 'overdue' | 'today' | 'normal';
}

export function getFollowUpMeta(app: JobApplication): FollowUpMeta {
  if (app.status === 'Diterima') {
    return {
      label: 'Masuk',
      valueText: app.interviewDate ? formatIdShortDate(app.interviewDate) : formatIdShortDate(app.followUpDate || app.appliedDate),
      tone: 'normal',
    };
  }
  if (!app.followUpDate) {
    return {
      label: 'Follow-up',
      valueText: 'Belum diatur',
      tone: 'normal',
    };
  }
  const diff = diffDaysFromToday(app.followUpDate);
  if (diff < 0) {
    return {
      label: 'Follow-up',
      valueText: `Lewat ${Math.abs(diff)} hari`,
      tone: 'overdue',
    };
  }
  if (diff === 0) {
    return {
      label: 'Follow-up',
      valueText: 'Hari ini',
      tone: 'today',
    };
  }
  if (diff === 1) {
    return {
      label: 'Follow-up',
      valueText: 'Besok',
      tone: 'normal',
    };
  }
  return {
    label: 'Follow-up',
    valueText: formatIdShortDate(app.followUpDate),
    tone: 'normal',
  };
}

export function createSampleApplications(ownerId: string): Omit<JobApplication, 'createdAt' | 'updatedAt'>[] {
  const today = getTodayIso();
  const d = (offset: number) => addDaysIso(today, offset);

  return [
    {
      id: 'app_003_ruangguru',
      ownerId,
      ticketNo: 'No. 003',
      company: 'Ruangguru',
      role: 'Frontend Engineer',
      status: 'Wawancara',
      appliedDate: d(-20),
      followUpDate: d(1),
      interviewDate: d(1),
      interviewTime: '10.00',
      interviewPlace: 'Google Meet',
      jobUrl: 'https://career.ruangguru.com/frontend-engineer',
      notes: 'Wawancara teknis 45 menit. Siapkan studi kasus dan pertanyaan soal arsitektur tim.',
      route: [
        { status: 'Terkirim', date: d(-20) },
        { status: 'Screening', date: d(-14) },
        { status: 'Wawancara', date: d(-3) },
      ],
    },
    {
      id: 'app_004_gojek',
      ownerId,
      ticketNo: 'No. 004',
      company: 'Gojek',
      role: 'Product Designer',
      status: 'Wawancara',
      appliedDate: d(-12),
      followUpDate: d(0),
      interviewDate: d(4),
      interviewTime: '14.00',
      interviewPlace: 'Zoom Meeting',
      jobUrl: 'https://gojek.com/careers/product-designer',
      notes: 'HR (Mbak Rina) minta tautan portofolio dan ekspektasi gaji. Tim produk 6 orang; tahap studi kasus 2 jam.',
      route: [
        { status: 'Terkirim', date: d(-12) },
        { status: 'Screening', date: d(-5) },
        { status: 'Wawancara', date: d(-1) },
      ],
    },
    {
      id: 'app_012_tokopedia',
      ownerId,
      ticketNo: 'No. 012',
      company: 'Tokopedia',
      role: 'Frontend Engineer',
      status: 'Terkirim',
      appliedDate: d(-8),
      followUpDate: d(2),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://www.tokopedia.com/careers',
      notes: 'Lewat jalur referral dari Dimas, belum ada kabar dari rekruter.',
      route: [{ status: 'Terkirim', date: d(-8) }],
    },
    {
      id: 'app_008_traveloka',
      ownerId,
      ticketNo: 'No. 008',
      company: 'Traveloka',
      role: 'UI Designer',
      status: 'Terkirim',
      appliedDate: d(-10),
      followUpDate: d(-2),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://www.traveloka.com/en-id/careers',
      notes: 'Portofolio sudah dikirim lewat email. Perlu follow-up ke HR minggu ini.',
      route: [{ status: 'Terkirim', date: d(-10) }],
    },
    {
      id: 'app_015_kreavi',
      ownerId,
      ticketNo: 'No. 015',
      company: 'Kreavi',
      role: 'Web Developer',
      status: 'Terkirim',
      appliedDate: d(-3),
      followUpDate: d(4),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://kreavi.com',
      notes: 'Posisi remote, gaji dibahas saat wawancara tahap awal.',
      route: [{ status: 'Terkirim', date: d(-3) }],
    },
    {
      id: 'app_010_telkomsel',
      ownerId,
      ticketNo: 'No. 010',
      company: 'Telkomsel Digital',
      role: 'Frontend Developer',
      status: 'Screening',
      appliedDate: d(-9),
      followUpDate: d(1),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://recruitment.telkomsel.com',
      notes: 'Tes logika online 45 menit, tautan pengerjaan sudah diterima di email.',
      route: [
        { status: 'Terkirim', date: d(-9) },
        { status: 'Screening', date: d(-3) },
      ],
    },
    {
      id: 'app_013_akulaku',
      ownerId,
      ticketNo: 'No. 013',
      company: 'Akulaku',
      role: 'UI/UX Designer',
      status: 'Screening',
      appliedDate: d(-7),
      followUpDate: d(3),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://www.akulaku.com/careers',
      notes: 'Menunggu jadwal wawancara HR setelah lolos review CV & portofolio.',
      route: [
        { status: 'Terkirim', date: d(-7) },
        { status: 'Screening', date: d(-2) },
      ],
    },
    {
      id: 'app_006_blibli',
      ownerId,
      ticketNo: 'No. 006',
      company: 'Blibli',
      role: 'UX Designer',
      status: 'Screening',
      appliedDate: d(-16),
      followUpDate: d(2),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://careers.blibli.com',
      notes: 'Studi kasus checkout flow sudah dikumpulkan Senin pagi.',
      route: [
        { status: 'Terkirim', date: d(-16) },
        { status: 'Screening', date: d(-6) },
      ],
    },
    {
      id: 'app_002_xendit',
      ownerId,
      ticketNo: 'No. 002',
      company: 'Xendit',
      role: 'Frontend Developer',
      status: 'Penawaran',
      appliedDate: d(-28),
      followUpDate: d(4),
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: 'https://www.xendit.co/en/careers/',
      notes: 'Balas penawaran sebelum 5 hari kerja. Sedang negosiasi tunjangan WFH dan BPJS keluarga.',
      route: [
        { status: 'Terkirim', date: d(-28) },
        { status: 'Screening', date: d(-21) },
        { status: 'Wawancara', date: d(-12) },
        { status: 'Penawaran', date: d(-1) },
      ],
    },
    {
      id: 'app_001_sirclo',
      ownerId,
      ticketNo: 'No. 001',
      company: 'Sirclo',
      role: 'Web Developer',
      status: 'Diterima',
      appliedDate: d(-37),
      followUpDate: '',
      interviewDate: d(25),
      interviewTime: '',
      interviewPlace: 'BSD Green Office Park',
      jobUrl: 'https://www.sirclo.com/career/',
      notes: 'Onboarding mulai awal bulan depan. Kontrak sudah ditandatangani.',
      route: [
        { status: 'Terkirim', date: d(-37) },
        { status: 'Screening', date: d(-30) },
        { status: 'Wawancara', date: d(-20) },
        { status: 'Penawaran', date: d(-10) },
        { status: 'Diterima', date: d(-4) },
      ],
    },
    {
      id: 'app_005_bukalapak',
      ownerId,
      ticketNo: 'No. 005',
      company: 'Bukalapak',
      role: 'Product Designer',
      status: 'Ditolak',
      appliedDate: d(-34),
      followUpDate: '',
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: '',
      notes: 'Belum cocok di tahap review portofolio sistem desain.',
      route: [
        { status: 'Terkirim', date: d(-34) },
        { status: 'Ditolak', date: d(-25) },
      ],
    },
    {
      id: 'app_007_shopee',
      ownerId,
      ticketNo: 'No. 007',
      company: 'Shopee',
      role: 'Frontend Engineer',
      status: 'Ditolak',
      appliedDate: d(-30),
      followUpDate: '',
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: '',
      notes: 'Posisi ditutup karena sudah terisi kandidat internal.',
      route: [
        { status: 'Terkirim', date: d(-30) },
        { status: 'Screening', date: d(-24) },
        { status: 'Ditolak', date: d(-19) },
      ],
    },
    {
      id: 'app_009_ovo',
      ownerId,
      ticketNo: 'No. 009',
      company: 'OVO',
      role: 'UI Engineer',
      status: 'Ditolak',
      appliedDate: d(-26),
      followUpDate: '',
      interviewDate: '',
      interviewTime: '',
      interviewPlace: '',
      jobUrl: '',
      notes: 'Gugur di live coding React state management.',
      route: [
        { status: 'Terkirim', date: d(-26) },
        { status: 'Wawancara', date: d(-18) },
        { status: 'Ditolak', date: d(-14) },
      ],
    },
  ];
}
