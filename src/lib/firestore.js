import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  getCountFromServer
} from 'firebase/firestore';
import { db } from './firebase';

export const userCollection = (uid, name) => collection(db, 'users', uid, name);
export const userDoc = (uid, name, id) => doc(db, 'users', uid, name, id);

export const createUserProfile = (uid, payload) =>
  addDoc(collection(db, 'users', uid, 'profile'), {
    ...payload,
    created_at: serverTimestamp()
  });

export const createRecord = (uid, collectionName, payload) =>
  addDoc(userCollection(uid, collectionName), {
    ...payload,
    created_at: serverTimestamp()
  });

export const updateRecord = (uid, collectionName, id, payload) =>
  updateDoc(userDoc(uid, collectionName, id), payload);

export const deleteRecord = (uid, collectionName, id) =>
  deleteDoc(userDoc(uid, collectionName, id));

export const subscribeCollection = (uid, collectionName, callback) => {
  const q = query(userCollection(uid, collectionName), orderBy('created_at', 'desc'));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

export const subscribeInstallmentsByStudent = (uid, studentId, callback) => {
  const q = query(
    userCollection(uid, 'installments'),
    where('student_id', '==', studentId),
    orderBy('due_date', 'asc')
  );
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
};

export const subscribePaymentsByStudent = (uid, studentId, callback) => {
  const q = query(
    userCollection(uid, 'payments'),
    where('student_id', '==', studentId),
    orderBy('payment_date', 'desc')
  );
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
};

export const getCollectionCount = async (uid, collectionName) => {
  const snapshot = await getCountFromServer(userCollection(uid, collectionName));
  return snapshot.data().count;
};
