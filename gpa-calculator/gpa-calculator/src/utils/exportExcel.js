// src/utils/exportExcel.js
import * as XLSX from 'xlsx';
import { calcGPA } from './gpaUtils';

/**
 * Export all courses + GPA summary to an .xlsx file.
 * @param {Array} courses  – annotated course array
 * @param {string} studentName
 */
export function exportToExcel(courses, studentName = 'Student') {
  // ── Course rows ────────────────────────────────────────────────────────────
  const headers = [
    'Course', 'Grade', 'Points (Unweighted)', 'Points (Weighted)',
    'Credits', 'Year', 'Semester', 'Type', 'In Academic GPA',
  ];

  const dataRows = courses.map((c) => [
    c.course,
    c.grade,
    c.points !== null ? c.points : '',
    c.wPoints !== null ? c.wPoints : '',
    c.credits,
    `Grade ${c.year}`,
    `Semester ${c.sem}`,
    c.isAP ? 'AP' : c.isPE ? 'PE / Athletics' : 'Core',
    c.isPE ? 'No' : 'Yes',
  ]);

  // ── GPA summary ────────────────────────────────────────────────────────────
  const summary = [
    [],
    ['GPA Summary'],
    ['Unweighted GPA (4.0 scale)', calcGPA(courses, false, false).toFixed(2)],
    ['Weighted GPA (AP courses +1 pt)', calcGPA(courses, true, false).toFixed(2)],
    ['Academic GPA (excludes PE & athletics)', calcGPA(courses, false, true).toFixed(2)],
    [],
    ['Grading Scale'],
    ['A / A+', 4.0], ['A-', 3.7],
    ['B+', 3.3], ['B', 3.0], ['B-', 2.7],
    ['C+', 2.3], ['C', 2.0], ['C-', 1.7],
    ['D+', 1.3], ['D', 1.0], ['D-', 0.7],
    ['F / WF', 0.0],
    [],
    ['Notes'],
    ['AP courses receive +1 point added to the base grade points.'],
    ['PE and athletics courses are excluded from the Academic GPA.'],
  ];

  const aoa = [headers, ...dataRows, ...summary];
  const ws = XLSX.utils.aoa_to_sheet(aoa);

  // Column widths
  ws['!cols'] = [
    { wch: 32 }, { wch: 8 }, { wch: 22 }, { wch: 20 },
    { wch: 9 }, { wch: 10 }, { wch: 11 }, { wch: 16 }, { wch: 18 },
  ];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'GPA Data');
  XLSX.writeFile(wb, `${studentName.replace(/\s+/g, '_')}_GPA.xlsx`);
}
