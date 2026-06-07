// src/firebase/transcriptService.js
import {
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

// ── Collection helpers ────────────────────────────────────────────────────────
const studentsCol = () => collection(db, 'students');
const coursesCol = (studentId) => collection(db, 'students', studentId, 'courses');

// ── Student ───────────────────────────────────────────────────────────────────

/** Create or update a student document (keyed by uid). */
export async function upsertStudent(uid, data) {
  await setDoc(doc(studentsCol(), uid), { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

/** Fetch student profile. */
export async function getStudent(uid) {
  const snap = await getDocs(query(studentsCol(), where('__name__', '==', uid)));
  return snap.empty ? null : { id: snap.docs[0].id, ...snap.docs[0].data() };
}

// ── Courses ───────────────────────────────────────────────────────────────────

/** Fetch all courses for a student, ordered by year then semester. */
export async function getCourses(studentId) {
  const q = query(coursesCol(studentId), orderBy('year'), orderBy('sem'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

/** Add a single course document. Returns the new doc id. */
export async function addCourse(studentId, courseData) {
  const ref = await addDoc(coursesCol(studentId), {
    ...courseData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

/** Bulk-write an array of courses (replaces all existing). */
export async function replaceCourses(studentId, courses) {
  // Delete existing
  const existing = await getCourses(studentId);
  await Promise.all(existing.map((c) => deleteDoc(doc(coursesCol(studentId), c.id))));

  // Write new
  await Promise.all(
    courses.map((c) =>
      addDoc(coursesCol(studentId), {
        ...c,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    )
  );
}

/** Update a single course field (e.g. grade change). */
export async function updateCourse(studentId, courseId, updates) {
  await updateDoc(doc(coursesCol(studentId), courseId), {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

/** Delete a single course. */
export async function deleteCourse(studentId, courseId) {
  await deleteDoc(doc(coursesCol(studentId), courseId));
}
