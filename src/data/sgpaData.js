/**
 * Centralized SGPA Grade Scales & Official Semester Curriculum Configurations.
 * Follows RTMNU / UGC CBCS Credit System & US 4.0 Scales.
 */

export const GRADE_SCALES = {
  '10-point': {
    id: '10-point',
    name: '10-Point Scale (RTMNU / UGC / AICTE / CBCS)',
    maxGpa: 10,
    grades: [
      { grade: 'O', label: 'O (Outstanding) — 10', points: 10, description: 'Outstanding' },
      { grade: 'A+', label: 'A+ (Excellent) — 9', points: 9, description: 'Excellent' },
      { grade: 'A', label: 'A (Very Good) — 8', points: 8, description: 'Very Good' },
      { grade: 'B+', label: 'B+ (Good) — 7', points: 7, description: 'Good' },
      { grade: 'B', label: 'B (Above Average) — 6', points: 6, description: 'Above Average' },
      { grade: 'P', label: 'P (Pass) — 5', points: 5, description: 'Pass' },
      { grade: 'F', label: 'F (Fail) — 0', points: 0, description: 'Fail / Backlog' }
    ]
  },
  '4-point': {
    id: '4-point',
    name: '4.0 GPA Scale (US / International)',
    maxGpa: 4.0,
    grades: [
      { grade: 'A', label: 'A (4.00) — Superior', points: 4.0, description: 'Superior' },
      { grade: 'A-', label: 'A- (3.70) — Excellent', points: 3.7, description: 'Excellent' },
      { grade: 'B+', label: 'B+ (3.30) — Very Good', points: 3.3, description: 'Very Good' },
      { grade: 'B', label: 'B (3.00) — Good', points: 3.0, description: 'Good' },
      { grade: 'B-', label: 'B- (2.70) — Above Average', points: 2.7, description: 'Above Average' },
      { grade: 'C+', label: 'C+ (2.30) — Average', points: 2.3, description: 'Average' },
      { grade: 'C', label: 'C (2.00) — Below Average', points: 2.0, description: 'Below Average' },
      { grade: 'D', label: 'D (1.00) — Minimum Pass', points: 1.0, description: 'Passing' },
      { grade: 'F', label: 'F (0.00) — Fail', points: 0.0, description: 'Fail' }
    ]
  }
};

/**
 * Grade point lookup helper
 */
export function getGradePoint(scaleId, gradeKey) {
  const scale = GRADE_SCALES[scaleId] || GRADE_SCALES['10-point'];
  const match = scale.grades.find(g => g.grade === gradeKey);
  return match ? match.points : null;
}

/**
 * Official semester curriculum schemes.
 * Scalable for multiple semesters and universities.
 */
export const SEMESTER_SCHEMES = [
  {
    id: 'rtmnu-cse-sem4',
    name: 'RTMNU B.Tech CSE — 4th Semester',
    badge: 'Official Curriculum',
    university: 'Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)',
    branch: 'Computer Science & Engineering',
    semester: 4,
    totalCredits: 24,
    scaleId: '10-point',
    isPreset: true,
    subjects: [
      {
        id: 'rtmnu-cse-s4-dmgt',
        name: 'Discrete Mathematics & Graph Theory',
        code: 'BTECH-CSE-401',
        type: 'Theory',
        credits: 3
      },
      {
        id: 'rtmnu-cse-s4-dspd',
        name: 'Data Structure & Program Design',
        code: 'BTECH-CSE-402',
        type: 'Theory',
        credits: 4
      },
      {
        id: 'rtmnu-cse-s4-dspd-lab',
        name: 'Data Structure & Program Design Lab (Practical)',
        code: 'BTECH-CSE-402P',
        type: 'Practical',
        credits: 1
      },
      {
        id: 'rtmnu-cse-s4-dbms',
        name: 'Database Management Systems',
        code: 'BTECH-CSE-403',
        type: 'Theory',
        credits: 3
      },
      {
        id: 'rtmnu-cse-s4-dbms-lab',
        name: 'Database Management Systems Lab (Practical)',
        code: 'BTECH-CSE-403P',
        type: 'Practical',
        credits: 1
      },
      {
        id: 'rtmnu-cse-s4-cn',
        name: 'Computer Networks',
        code: 'BTECH-CSE-404',
        type: 'Theory',
        credits: 3
      },
      {
        id: 'rtmnu-cse-s4-toc',
        name: 'Theory of Computation',
        code: 'BTECH-CSE-405',
        type: 'Theory',
        credits: 4
      },
      {
        id: 'rtmnu-cse-s4-sp',
        name: 'System Programming',
        code: 'BTECH-CSE-406',
        type: 'Theory',
        credits: 3
      },
      {
        id: 'rtmnu-cse-s4-cw2',
        name: 'Computer Workshop-II (Practical)',
        code: 'BTECH-CSE-407P',
        type: 'Practical',
        credits: 1
      },
      {
        id: 'rtmnu-cse-s4-internship',
        name: 'Internship',
        code: 'BTECH-CSE-408',
        type: 'Practical',
        credits: 1
      }
    ]
  },
  {
    id: 'rtmnu-cse-sem3',
    name: 'RTMNU B.Tech CSE — 3rd Semester',
    badge: 'Curriculum Scheme',
    university: 'Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)',
    branch: 'Computer Science & Engineering',
    semester: 3,
    totalCredits: 23,
    scaleId: '10-point',
    isPreset: true,
    subjects: [
      { id: 'rtmnu-cse-s3-am3', name: 'Applied Mathematics-III', code: 'BTECH-CSE-301', type: 'Theory', credits: 4 },
      { id: 'rtmnu-cse-s3-ade', name: 'Analog & Digital Electronics', code: 'BTECH-CSE-302', type: 'Theory', credits: 3 },
      { id: 'rtmnu-cse-s3-ade-lab', name: 'Analog & Digital Electronics Lab', code: 'BTECH-CSE-302P', type: 'Practical', credits: 1 },
      { id: 'rtmnu-cse-s3-oops', name: 'Object Oriented Programming', code: 'BTECH-CSE-303', type: 'Theory', credits: 3 },
      { id: 'rtmnu-cse-s3-oops-lab', name: 'Object Oriented Programming Lab', code: 'BTECH-CSE-303P', type: 'Practical', credits: 1 },
      { id: 'rtmnu-cse-s3-coa', name: 'Computer Organization & Architecture', code: 'BTECH-CSE-304', type: 'Theory', credits: 4 },
      { id: 'rtmnu-cse-s3-de', name: 'Digital Electronics / Principles of Design', code: 'BTECH-CSE-305', type: 'Theory', credits: 3 },
      { id: 'rtmnu-cse-s3-cw1', name: 'Computer Workshop-I', code: 'BTECH-CSE-306P', type: 'Practical', credits: 1 },
      { id: 'rtmnu-cse-s3-evs', name: 'Environmental Studies', code: 'BTECH-CSE-307', type: 'Theory', credits: 3 }
    ]
  },
  {
    id: 'custom-scheme',
    name: 'Custom / Universal Semester (Any University / Branch)',
    badge: 'Customizable',
    university: 'Universal / Any University',
    branch: 'Any Branch',
    semester: null,
    totalCredits: null,
    scaleId: '10-point',
    isPreset: false,
    subjects: [
      { id: 'custom-sub-1', name: 'Subject 1', code: '', type: 'Theory', credits: 4 },
      { id: 'custom-sub-2', name: 'Subject 2', code: '', type: 'Theory', credits: 4 },
      { id: 'custom-sub-3', name: 'Subject 3', code: '', type: 'Theory', credits: 3 },
      { id: 'custom-sub-4', name: 'Subject 4', code: '', type: 'Theory', credits: 3 },
      { id: 'custom-sub-5', name: 'Practical Lab 1', code: '', type: 'Practical', credits: 1 }
    ]
  }
];
