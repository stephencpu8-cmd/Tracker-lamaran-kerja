import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from './firebase';
import { ApplicationStatus, JobApplication, RouteStep, UserProfile } from '../types/application';
import { createSampleApplications, getTodayIso } from './seedData';

const GUEST_STORAGE_KEY = 'jalur_guest_applications_v1';
const GUEST_COUNTER_KEY = 'jalur_guest_counter_v1';

// Strict input sanitization matching firebase-blueprint.json boundaries
export function sanitizeApplicationPayload(input: {
  company: string;
  role: string;
  status: ApplicationStatus;
  appliedDate: string;
  followUpDate?: string;
  interviewDate?: string;
  interviewTime?: string;
  interviewPlace?: string;
  jobUrl?: string;
  notes?: string;
}) {
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  const today = getTodayIso();

  const company = input.company.trim().slice(0, 120) || 'Perusahaan';
  const role = input.role.trim().slice(0, 120) || 'Posisi';
  const appliedDate = isoPattern.test(input.appliedDate) ? input.appliedDate : today;
  const followUpDate = input.followUpDate && isoPattern.test(input.followUpDate) ? input.followUpDate : '';
  const interviewDate = input.interviewDate && isoPattern.test(input.interviewDate) ? input.interviewDate : '';
  const interviewTime = (input.interviewTime || '').trim().slice(0, 16);
  const interviewPlace = (input.interviewPlace || '').trim().slice(0, 120);
  const jobUrl = (input.jobUrl || '').trim().slice(0, 500);
  const notes = (input.notes || '').trim().slice(0, 2000);

  return {
    company,
    role,
    status: input.status,
    appliedDate,
    followUpDate,
    interviewDate,
    interviewTime,
    interviewPlace,
    jobUrl,
    notes,
  };
}

export function appendRouteStep(route: RouteStep[], newStatus: ApplicationStatus): RouteStep[] {
  const today = getTodayIso();
  const safeRoute = route.length > 0 ? [...route] : [{ status: newStatus, date: today }];
  const last = safeRoute[safeRoute.length - 1];
  if (last.status === newStatus) {
    return safeRoute.slice(0, 12);
  }
  const updated = [...safeRoute, { status: newStatus, date: today }];
  if (updated.length > 12) {
    return [updated[0], ...updated.slice(updated.length - 11)];
  }
  return updated;
}

export async function ensureUserProfile(user: User): Promise<UserProfile> {
  const userRef = doc(db, 'users', user.uid);
  const path = `users/${user.uid}`;
  try {
    const snap = await getDoc(userRef);
    const displayName = (user.displayName || user.email?.split('@')[0] || 'Kandidat').slice(0, 100);
    const email = (user.email || 'user@jalur.app').slice(0, 200);
    const photoURL = (user.photoURL || '').slice(0, 500);

    if (!snap.exists()) {
      const profile: UserProfile = {
        uid: user.uid,
        displayName,
        email,
        ...(photoURL ? { photoURL } : {}),
        nextTicketNumber: 1,
      };
      await setDoc(userRef, {
        ...profile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return profile;
    }

    const data = snap.data() as UserProfile;
    if (data.displayName !== displayName || (photoURL && data.photoURL !== photoURL)) {
      await updateDoc(userRef, {
        displayName,
        ...(photoURL ? { photoURL } : {}),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      uid: user.uid,
      displayName,
      email: data.email || email,
      photoURL: photoURL || data.photoURL,
      nextTicketNumber: typeof data.nextTicketNumber === 'number' ? data.nextTicketNumber : 1,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeApplications(
  uid: string,
  onData: (apps: JobApplication[]) => void
): () => void {
  const path = `users/${uid}/applications`;
  const q = query(
    collection(db, path),
    where('ownerId', '==', uid),
    orderBy('updatedAt', 'desc'),
    limit(150)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: JobApplication[] = snapshot.docs.map((d) => ({
        ...(d.data() as Omit<JobApplication, 'id'>),
        id: d.id,
      }));
      onData(list);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function createApplicationInFirestore(
  uid: string,
  input: {
    company: string;
    role: string;
    status: ApplicationStatus;
    appliedDate: string;
    followUpDate?: string;
    interviewDate?: string;
    interviewTime?: string;
    interviewPlace?: string;
    jobUrl?: string;
    notes?: string;
  }
): Promise<string> {
  const userRef = doc(db, 'users', uid);
  const appsCol = collection(db, `users/${uid}/applications`);
  const newAppRef = doc(appsCol);
  const clean = sanitizeApplicationPayload(input);

  try {
    await runTransaction(db, async (tx) => {
      const userSnap = await tx.get(userRef);
      const currentNum =
        userSnap.exists() && typeof userSnap.data().nextTicketNumber === 'number'
          ? userSnap.data().nextTicketNumber
          : 1;
      const ticketNo = `No. ${String(currentNum).padStart(3, '0')}`;

      tx.update(userRef, {
        nextTicketNumber: currentNum + 1,
        updatedAt: serverTimestamp(),
      });

      tx.set(newAppRef, {
        ownerId: uid,
        ticketNo,
        ...clean,
        route: [{ status: clean.status, date: clean.appliedDate }],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    return newAppRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${uid}/applications/${newAppRef.id}`);
  }
}

export async function updateApplicationInFirestore(
  uid: string,
  existingApp: JobApplication,
  updates: {
    company: string;
    role: string;
    status: ApplicationStatus;
    appliedDate: string;
    followUpDate?: string;
    interviewDate?: string;
    interviewTime?: string;
    interviewPlace?: string;
    jobUrl?: string;
    notes?: string;
  }
): Promise<void> {
  const path = `users/${uid}/applications/${existingApp.id}`;
  const clean = sanitizeApplicationPayload(updates);
  const nextRoute = appendRouteStep(existingApp.route, clean.status);

  try {
    await updateDoc(doc(db, path), {
      ...clean,
      route: nextRoute,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function moveApplicationStageInFirestore(
  uid: string,
  existingApp: JobApplication,
  nextStatus: ApplicationStatus
): Promise<void> {
  if (existingApp.status === nextStatus) return;
  const path = `users/${uid}/applications/${existingApp.id}`;
  const nextRoute = appendRouteStep(existingApp.route, nextStatus);

  try {
    await updateDoc(doc(db, path), {
      status: nextStatus,
      route: nextRoute,
      interviewDate: existingApp.interviewDate || '',
      interviewTime: existingApp.interviewTime || '',
      interviewPlace: existingApp.interviewPlace || '',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteApplicationInFirestore(uid: string, appId: string): Promise<void> {
  const path = `users/${uid}/applications/${appId}`;
  try {
    await deleteDoc(doc(db, path));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function seedSampleApplicationsInFirestore(uid: string): Promise<void> {
  const samples = createSampleApplications(uid);
  const batch = writeBatch(db);
  const userRef = doc(db, 'users', uid);

  batch.update(userRef, {
    nextTicketNumber: 16,
    updatedAt: serverTimestamp(),
  });

  for (const sample of samples) {
    const ref = doc(db, `users/${uid}/applications`, sample.id);
    batch.set(ref, {
      ...sample,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${uid}/applications`);
  }
}

// --- Local Sandbox Storage (for Guest Demo Testing Mode) ---
export function loadGuestApplications(): JobApplication[] {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (!raw) {
      const seeded = createSampleApplications('guest_local');
      localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(seeded));
      localStorage.setItem(GUEST_COUNTER_KEY, '16');
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return createSampleApplications('guest_local');
  }
}

export function saveGuestApplications(apps: JobApplication[]): void {
  try {
    localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(apps));
  } catch {
    // ignore quota error
  }
}

export function getNextGuestTicketNo(): string {
  try {
    const current = Number(localStorage.getItem(GUEST_COUNTER_KEY) || '16');
    const next = Number.isFinite(current) ? current : 16;
    localStorage.setItem(GUEST_COUNTER_KEY, String(next + 1));
    return `No. ${String(next).padStart(3, '0')}`;
  } catch {
    return `No. ${String(Math.floor(Math.random() * 900) + 100)}`;
  }
}
