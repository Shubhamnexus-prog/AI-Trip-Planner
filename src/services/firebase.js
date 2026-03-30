// Firebase Auth & Firestore Service
import {
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, googleProvider, db } from '../firebase/config';

// ===== AUTH =====
export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function signOut() {
  return firebaseSignOut(auth);
}

export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// ===== FIRESTORE: TRIPS =====
export async function saveTrip(userId, tripData) {
  const tripsRef = collection(db, 'trips');
  return addDoc(tripsRef, {
    userId,
    ...tripData,
    createdAt: serverTimestamp(),
  });
}

export async function getUserTrips(userId) {
  const tripsRef = collection(db, 'trips');
  const q = query(tripsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteTrip(tripId) {
  return deleteDoc(doc(db, 'trips', tripId));
}
