export type ApplicationStatus =
  | 'Terkirim'
  | 'Screening'
  | 'Wawancara'
  | 'Penawaran'
  | 'Diterima'
  | 'Ditolak';

export interface RouteStep {
  status: ApplicationStatus;
  date: string; // YYYY-MM-DD
}

export interface JobApplication {
  id: string;
  ownerId: string;
  ticketNo: string; // e.g. "No. 012"
  company: string;
  role: string;
  status: ApplicationStatus;
  appliedDate: string; // YYYY-MM-DD
  followUpDate: string; // YYYY-MM-DD or ""
  interviewDate: string; // YYYY-MM-DD or ""
  interviewTime: string; // e.g. "10.00" or ""
  interviewPlace: string; // e.g. "Google Meet" or ""
  jobUrl: string;
  notes: string;
  route: RouteStep[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  nextTicketNumber: number;
}

export interface StageConfig {
  id: ApplicationStatus;
  label: string;
  shortLabel: string;
  emptyHint: string;
}

export const STAGES: StageConfig[] = [
  {
    id: 'Terkirim',
    label: 'Terkirim',
    shortLabel: 'Terkirim',
    emptyHint: 'Belum ada lamaran baru di gerbang ini.',
  },
  {
    id: 'Screening',
    label: 'Screening',
    shortLabel: 'Screening',
    emptyHint: 'Lamaran yang sedang ditinjau HR akan muncul di sini.',
  },
  {
    id: 'Wawancara',
    label: 'Wawancara',
    shortLabel: 'Wawancara',
    emptyHint: 'Seret tiket saat jadwal wawancara sudah ditetapkan.',
  },
  {
    id: 'Penawaran',
    label: 'Penawaran',
    shortLabel: 'Penawaran',
    emptyHint: 'Negosiasi gaji dan offering letter dicatat di sini.',
  },
  {
    id: 'Diterima',
    label: 'Diterima',
    shortLabel: 'Diterima',
    emptyHint: 'Seret kartu ke sini kalau ada kabar baik.',
  },
  {
    id: 'Ditolak',
    label: 'Ditolak',
    shortLabel: 'Ditolak',
    emptyHint: 'Riwayat lamaran yang belum berjodoh tetap tersimpan rapi.',
  },
];
