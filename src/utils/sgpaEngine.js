/**
 * Pure SGPA Calculation Engine.
 * 
 * Standard credit-weighted formula:
 * SGPA = Sum(Credits * GradePoint) / Sum(Credits)
 * 
 * Guarantees:
 * 1. Independent of UI position or array order.
 * 2. Strict ID-based subject matching.
 * 3. Centralized grade point resolution.
 * 4. Precision rounding without floating-point drift.
 * 5. Robust validation & edge-case defense.
 */

import { GRADE_SCALES, getGradePoint } from '../data/sgpaData.js';

/**
 * Validates a subject record.
 * @param {Object} sub 
 * @param {string} scaleId 
 * @returns {Object} validation result
 */
export function validateSubject(sub, scaleId = '10-point') {
  if (!sub || typeof sub !== 'object') {
    return { isValid: false, error: 'Invalid subject object.' };
  }
  if (!sub.id) {
    return { isValid: false, error: 'Subject ID is required.' };
  }
  const credits = Number(sub.credits);
  if (isNaN(credits) || credits <= 0) {
    return { isValid: false, error: `Subject "${sub.name || sub.id}" has invalid credits: ${sub.credits}` };
  }

  // Check grade if supplied
  if (sub.grade !== undefined && sub.grade !== null && sub.grade !== '') {
    const expectedPoints = getGradePoint(scaleId, sub.grade);
    if (expectedPoints === null) {
      return { isValid: false, error: `Invalid grade "${sub.grade}" for scale "${scaleId}".` };
    }
  }

  return { isValid: true };
}

/**
 * Calculates SGPA for a given list of subjects and scale.
 * 
 * @param {Object} params
 * @param {Array} params.subjects - Array of subject items { id, name, credits, grade, gradePoint }
 * @param {string} params.scaleId - '10-point' or '4-point'
 * @returns {Object} Calculation result
 */
export function calculateSgpa({ subjects = [], scaleId = '10-point' }) {
  if (!Array.isArray(subjects) || subjects.length === 0) {
    return {
      sgpa: 0,
      totalCredits: 0,
      earnedCredits: 0,
      totalGradePoints: 0,
      percentage: 0,
      isComplete: false,
      filledCount: 0,
      totalCount: 0,
      passedCredits: 0,
      backlogCount: 0,
      subjectBreakdowns: [],
      error: 'No subjects provided.'
    };
  }

  const scale = GRADE_SCALES[scaleId] || GRADE_SCALES['10-point'];
  let totalConfiguredCredits = 0;
  let totalGradePoints = 0;
  let filledCount = 0;
  let passedCredits = 0;
  let backlogCount = 0;
  const breakdowns = [];
  const seenIds = new Set();
  const errors = [];

  for (const sub of subjects) {
    // Check for duplicate ID
    if (seenIds.has(sub.id)) {
      errors.push(`Duplicate subject ID detected: ${sub.id}`);
    }
    seenIds.add(sub.id);

    const credits = Number(sub.credits);
    const validCredits = !isNaN(credits) && credits > 0 ? credits : 0;
    totalConfiguredCredits += validCredits;

    const grade = sub.grade !== undefined && sub.grade !== null ? String(sub.grade).trim() : '';
    let gradePoint = null;

    if (grade !== '') {
      gradePoint = getGradePoint(scaleId, grade);
      if (gradePoint !== null) {
        filledCount++;
        const pointsEarned = validCredits * gradePoint;
        totalGradePoints += pointsEarned;

        if (gradePoint > 0) {
          passedCredits += validCredits;
        } else {
          backlogCount++;
        }

        breakdowns.push({
          id: sub.id,
          name: sub.name || 'Untitled Subject',
          code: sub.code || '',
          type: sub.type || 'Theory',
          credits: validCredits,
          grade,
          gradePoint,
          pointsEarned: Number(pointsEarned.toFixed(4)),
          isPassed: gradePoint > 0
        });
        continue;
      }
    }

    // Unfilled or invalid grade
    breakdowns.push({
      id: sub.id,
      name: sub.name || 'Untitled Subject',
      code: sub.code || '',
      type: sub.type || 'Theory',
      credits: validCredits,
      grade: null,
      gradePoint: null,
      pointsEarned: 0,
      isPassed: null
    });
  }

  const totalCount = subjects.length;
  const isComplete = filledCount === totalCount && totalCount > 0;

  if (totalConfiguredCredits === 0 || filledCount === 0) {
    return {
      sgpa: 0,
      totalCredits: totalConfiguredCredits,
      earnedCredits: passedCredits,
      totalGradePoints: 0,
      percentage: 0,
      isComplete,
      filledCount,
      totalCount,
      passedCredits,
      backlogCount,
      subjectBreakdowns: breakdowns,
      errors: errors.length ? errors : null
    };
  }

  // Formula: Sum(Credits * GradePoint) / Sum(Credits)
  const rawSgpa = totalGradePoints / totalConfiguredCredits;
  const roundedSgpa = Math.round((rawSgpa + Number.EPSILON) * 100) / 100;

  // Percentage equivalent calculation
  // 10-point standard (AICTE / UGC): SGPA * 9.5
  // 4.0 standard: (SGPA / 4.0) * 100
  const rawPercentage = scaleId === '10-point'
    ? rawSgpa * 9.5
    : (rawSgpa / 4.0) * 100;
  const roundedPercentage = Math.round((rawPercentage + Number.EPSILON) * 100) / 100;

  return {
    sgpa: roundedSgpa,
    rawSgpa,
    totalCredits: totalConfiguredCredits,
    earnedCredits: passedCredits,
    totalGradePoints: Math.round((totalGradePoints + Number.EPSILON) * 100) / 100,
    percentage: Math.max(0, Math.min(100, roundedPercentage)),
    isComplete,
    filledCount,
    totalCount,
    passedCredits,
    backlogCount,
    subjectBreakdowns: breakdowns,
    errors: errors.length ? errors : null
  };
}

/**
 * Returns performance classification details for a given SGPA.
 */
export function getSgpaPerformance(sgpa, scaleId = '10-point', backlogCount = 0) {
  if (backlogCount > 0) {
    return {
      label: `${backlogCount} Backlog${backlogCount > 1 ? 's' : ''} (Needs Clearance)`,
      badgeClass: 'badge-danger',
      color: '#dc2626',
      bg: '#fef2f2',
      status: 'backlog'
    };
  }

  if (scaleId === '10-point') {
    if (sgpa >= 9.0) return { label: 'Outstanding (First Class with Distinction) 🌟', color: '#059669', bg: '#ecfdf5', status: 'outstanding' };
    if (sgpa >= 8.0) return { label: 'Excellent (First Class with Distinction) 🎯', color: '#059669', bg: '#ecfdf5', status: 'excellent' };
    if (sgpa >= 7.0) return { label: 'Very Good (First Class) 📘', color: '#2563eb', bg: '#eff6ff', status: 'very-good' };
    if (sgpa >= 6.0) return { label: 'Good (First Class) 👍', color: '#2563eb', bg: '#eff6ff', status: 'good' };
    if (sgpa >= 5.0) return { label: 'Second Class (Pass) 📑', color: '#d97706', bg: '#fffbeb', status: 'pass' };
    return { label: 'Fail / Low Score ⚠️', color: '#dc2626', bg: '#fef2f2', status: 'fail' };
  }

  // 4.0 scale
  if (sgpa >= 3.8) return { label: 'Summa Cum Laude / Dean\'s List 🌟', color: '#059669', bg: '#ecfdf5', status: 'outstanding' };
  if (sgpa >= 3.5) return { label: 'Magna Cum Laude 🎯', color: '#059669', bg: '#ecfdf5', status: 'excellent' };
  if (sgpa >= 3.0) return { label: 'Good Standing 📘', color: '#2563eb', bg: '#eff6ff', status: 'good' };
  if (sgpa >= 2.0) return { label: 'Satisfactory / Passing 📑', color: '#d97706', bg: '#fffbeb', status: 'pass' };
  return { label: 'Academic Probation / Low GPA ⚠️', color: '#dc2626', bg: '#fef2f2', status: 'fail' };
}
