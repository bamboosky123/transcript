// src/utils/gpaUtils.js

export const GRADE_MAP = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'D-': 0.7,
  'F': 0.0, 'WF': 0.0,
};

const PE_KEYWORDS = ['pe course', 'pe ', 'ts track', 'ts crs', 'athletics', 'ath7', 'track q'];
const AP_PREFIXES = ['ap '];

export function isPE(courseName = '') {
  const lower = courseName.toLowerCase();
  return PE_KEYWORDS.some((k) => lower.includes(k));
}

export function isAP(courseName = '') {
  const lower = courseName.toLowerCase();
  return AP_PREFIXES.some((p) => lower.startsWith(p));
}

export function gradePoints(grade) {
  return GRADE_MAP[grade] !== undefined ? GRADE_MAP[grade] : null;
}

export function weightedPoints(grade, apCourse) {
  const pts = gradePoints(grade);
  if (pts === null) return null;
  return apCourse ? Math.min(pts + 1, 5.0) : pts;
}

/**
 * Calculate GPA from a list of course objects.
 * @param {Array} courses
 * @param {boolean} weighted  – use weighted points (AP +1)
 * @param {boolean} academicOnly – exclude PE / athletics
 * @returns {number}
 */
export function calcGPA(courses, weighted = false, academicOnly = false) {
  let totalPoints = 0;
  let totalCredits = 0;

  for (const c of courses) {
    if (academicOnly && c.isPE) continue;
    const pts = weighted ? c.wPoints : c.points;
    if (pts === null || pts === undefined) continue;
    totalPoints += pts * (c.credits || 5);
    totalCredits += c.credits || 5;
  }

  return totalCredits > 0 ? totalPoints / totalCredits : 0;
}

/**
 * Annotate raw course data with computed fields.
 */
export function annotateCourse(raw, index) {
  const apFlag = isAP(raw.course);
  const peFlag = isPE(raw.course);
  const pts = gradePoints(raw.grade);
  return {
    ...raw,
    id: raw.id || String(index),
    isAP: apFlag,
    isPE: peFlag,
    points: pts,
    wPoints: weightedPoints(raw.grade, apFlag),
  };
}

/** Group courses by [year, sem] and return per-semester GPA rows. */
export function semesterGPAs(courses) {
  const sems = [
    { year: 9, sem: 1 }, { year: 9, sem: 2 },
    { year: 10, sem: 1 }, { year: 10, sem: 2 },
    { year: 11, sem: 1 }, { year: 11, sem: 2 },
    { year: 12, sem: 1 }, { year: 12, sem: 2 },
  ];

  return sems
    .map(({ year, sem }) => {
      const list = courses.filter((c) => c.year === year && c.sem === sem);
      if (!list.length) return null;
      return {
        label: `Gr${year}-S${sem}`,
        unweighted: parseFloat(calcGPA(list, false, false).toFixed(2)),
        weighted: parseFloat(calcGPA(list, true, false).toFixed(2)),
        academic: parseFloat(calcGPA(list, false, true).toFixed(2)),
      };
    })
    .filter(Boolean);
}

export const ALL_GRADES = ['A+','A','A-','B+','B','B-','C+','C','C-','D+','D','D-','F','WP','WF'];
