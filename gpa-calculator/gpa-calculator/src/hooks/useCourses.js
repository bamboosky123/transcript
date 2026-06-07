// src/hooks/useCourses.js
import { useState, useEffect, useCallback } from 'react';
import {
  getCourses,
  replaceCourses,
  updateCourse,
  addCourse,
  deleteCourse,
} from '../firebase/transcriptService';
import { annotateCourse } from '../utils/gpaUtils';

export function useCourses(userId) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ── Load ───────────────────────────────────────────────────────────────────
  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getCourses(userId);
      setCourses(data.map((c, i) => annotateCourse(c, i)));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  // ── Bulk replace (after transcript upload) ─────────────────────────────────
  const importCourses = useCallback(async (newCourses) => {
    setLoading(true);
    try {
      await replaceCourses(userId, newCourses);
      setCourses(newCourses);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // ── Update one grade ───────────────────────────────────────────────────────
  const changeGrade = useCallback(async (courseId, newGrade) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.id !== courseId) return c;
        return annotateCourse({ ...c, grade: newGrade }, 0);
      })
    );
    await updateCourse(userId, courseId, { grade: newGrade });
  }, [userId]);

  // ── Add one course ─────────────────────────────────────────────────────────
  const addOne = useCallback(async (courseData) => {
    const id = await addCourse(userId, courseData);
    const annotated = annotateCourse({ ...courseData, id }, courses.length);
    setCourses((prev) => [...prev, annotated]);
  }, [userId, courses.length]);

  // ── Delete one course ──────────────────────────────────────────────────────
  const removeOne = useCallback(async (courseId) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    await deleteCourse(userId, courseId);
  }, [userId]);

  return { courses, loading, error, importCourses, changeGrade, addOne, removeOne, reload: load };
}
