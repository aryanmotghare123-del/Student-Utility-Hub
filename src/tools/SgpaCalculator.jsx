import React, { useState, useMemo, useCallback } from 'react';
import { 
  Calculator, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Sparkles,
  BookOpen,
  Award,
  AlertTriangle,
  RotateCcw,
  CheckCircle2,
  Info,
  Layers,
  GraduationCap
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ToolLayout from '../components/ToolLayout';
import { GRADE_SCALES, SEMESTER_SCHEMES, getGradePoint } from '../data/sgpaData';
import { calculateSgpa, getSgpaPerformance } from '../utils/sgpaEngine';

export default function SgpaCalculator() {
  // Active semester scheme selection ('rtmnu-cse-sem4' by default)
  const [selectedSchemeId, setSelectedSchemeId] = useState('rtmnu-cse-sem4');
  const [scaleId, setScaleId] = useState('10-point');
  
  // Find current active scheme
  const currentScheme = useMemo(() => {
    return SEMESTER_SCHEMES.find(s => s.id === selectedSchemeId) || SEMESTER_SCHEMES[0];
  }, [selectedSchemeId]);

  // Subject courses state - stores immutable ID, name, credits, grade, gradePoint
  const [courses, setCourses] = useState(() => {
    const initScheme = SEMESTER_SCHEMES.find(s => s.id === 'rtmnu-cse-sem4') || SEMESTER_SCHEMES[0];
    return initScheme.subjects.map(sub => ({
      id: sub.id,
      name: sub.name,
      code: sub.code || '',
      type: sub.type || 'Theory',
      credits: sub.credits,
      grade: '',
      gradePoint: null
    }));
  });

  const [copied, setCopied] = useState(false);

  // Switch Semester Scheme
  const handleSchemeChange = (schemeId) => {
    setSelectedSchemeId(schemeId);
    const targetScheme = SEMESTER_SCHEMES.find(s => s.id === schemeId) || SEMESTER_SCHEMES[0];
    setCourses(targetScheme.subjects.map(sub => ({
      id: sub.id,
      name: sub.name,
      code: sub.code || '',
      type: sub.type || 'Theory',
      credits: sub.credits,
      grade: '',
      gradePoint: null
    })));
  };

  // Switch Scale
  const handleScaleChange = (newScaleId) => {
    setScaleId(newScaleId);
    // Recalculate grade points for already selected grades under new scale
    setCourses(prevCourses => prevCourses.map(course => {
      if (!course.grade) return course;
      const newPoints = getGradePoint(newScaleId, course.grade);
      return {
        ...course,
        gradePoint: newPoints
      };
    }));
  };

  // Derived calculation result using pure calculation engine
  const result = useMemo(() => {
    return calculateSgpa({ subjects: courses, scaleId });
  }, [courses, scaleId]);

  // Update a single subject's grade
  const handleGradeChange = useCallback((subjectId, newGrade) => {
    setCourses(prevCourses => prevCourses.map(course => {
      if (course.id !== subjectId) return course;
      const gp = newGrade !== '' ? getGradePoint(scaleId, newGrade) : null;
      return {
        ...course,
        grade: newGrade,
        gradePoint: gp
      };
    }));
  }, [scaleId]);

  // Update custom course attributes (in custom mode)
  const handleCourseFieldChange = (subjectId, field, value) => {
    setCourses(prevCourses => prevCourses.map(course => {
      if (course.id !== subjectId) return course;
      if (field === 'credits') {
        const numVal = parseFloat(value);
        return { ...course, credits: isNaN(numVal) ? value : numVal };
      }
      return { ...course, [field]: value };
    }));
  };

  // Add course (custom mode or additional subject)
  const handleAddCourse = () => {
    const nextId = `custom-sub-${Date.now()}`;
    setCourses(prev => [
      ...prev,
      {
        id: nextId,
        name: `Elective / Subject ${prev.length + 1}`,
        code: '',
        type: 'Theory',
        credits: 3,
        grade: '',
        gradePoint: null
      }
    ]);
  };

  // Remove course
  const handleRemoveCourse = (subjectId) => {
    if (courses.length <= 1) return;
    setCourses(prev => prev.filter(c => c.id !== subjectId));
  };

  // Quick Preset Grader (e.g. Test Result, All O, All P, All A+)
  const applyQuickGrades = (presetType) => {
    if (presetType === 'official-test') {
      // Official Test Case for RTMNU 4th Semester
      const testMap = {
        'rtmnu-cse-s4-dmgt': 'P',
        'rtmnu-cse-s4-dspd': 'P',
        'rtmnu-cse-s4-dspd-lab': 'A+',
        'rtmnu-cse-s4-dbms': 'P',
        'rtmnu-cse-s4-dbms-lab': 'A+',
        'rtmnu-cse-s4-cn': 'P',
        'rtmnu-cse-s4-toc': 'P',
        'rtmnu-cse-s4-sp': 'P',
        'rtmnu-cse-s4-cw2': 'O',
        'rtmnu-cse-s4-internship': 'O'
      };

      setSelectedSchemeId('rtmnu-cse-sem4');
      setScaleId('10-point');
      const scheme = SEMESTER_SCHEMES.find(s => s.id === 'rtmnu-cse-sem4');
      setCourses(scheme.subjects.map(sub => {
        const g = testMap[sub.id] || 'P';
        return {
          id: sub.id,
          name: sub.name,
          code: sub.code || '',
          type: sub.type || 'Theory',
          credits: sub.credits,
          grade: g,
          gradePoint: getGradePoint('10-point', g)
        };
      }));
      return;
    }

    setCourses(prevCourses => prevCourses.map(course => {
      const g = presetType;
      const gp = getGradePoint(scaleId, g);
      return {
        ...course,
        grade: g,
        gradePoint: gp
      };
    }));
  };

  // Reset to current scheme without grades
  const handleReset = () => {
    setCourses(currentScheme.subjects.map(sub => ({
      id: sub.id,
      name: sub.name,
      code: sub.code || '',
      type: sub.type || 'Theory',
      credits: sub.credits,
      grade: '',
      gradePoint: null
    })));
  };

  // Confetti celebration
  const triggerCelebrate = () => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Copy result summary
  const copySummary = () => {
    const lines = [
      `🎓 Student Utility Hub — Semester SGPA Report`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Scheme: ${currentScheme.name}`,
      `Grading System: ${scaleId === '10-point' ? '10-Point Scale (RTMNU / UGC)' : '4.0 GPA Scale'}`,
      `Final SGPA: ${result.sgpa.toFixed(2)} / ${scaleId === '10-point' ? '10' : '4.0'}`,
      `Total Semester Credits: ${result.totalCredits}`,
      `Total Grade Points: ${result.totalGradePoints}`,
      `Equivalent Percentage: ${result.percentage}%`,
      `Completed Subjects: ${result.filledCount} / ${result.totalCount}`,
      `Backlogs: ${result.backlogCount}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Subject Breakdown:`,
      ...result.subjectBreakdowns.map((s, idx) => 
        `${idx + 1}. ${s.name}: ${s.credits} Credits | Grade: ${s.grade || 'N/A'} (GP: ${s.gradePoint ?? '-'}) = ${s.pointsEarned} Pts`
      ),
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Calculated at: ${window.location.href}`
    ];

    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const performance = getSgpaPerformance(result.sgpa, scaleId, result.backlogCount);
  const activeGradesList = GRADE_SCALES[scaleId]?.grades || GRADE_SCALES['10-point'].grades;

  return (
    <ToolLayout
      toolId="sgpa-calculator"
      title="Semester SGPA Calculator"
      subtitle="Accurately calculate your Semester Grade Point Average (SGPA) based on official university curriculum credits and earned letter grades."
      icon={Calculator}
      colorClass="tool-icon-indigo"
      badge="Academic & RTMNU"
      onReset={handleReset}
      seoTitle="SGPA Calculator for Engineering & College Students | Student Utility Hub"
      seoDescription="Official SGPA calculator for RTMNU B.Tech CSE 4th Semester, 3rd Semester, and all Indian universities using credit-weighted grade points."
      methodology={
        <div>
          <p>
            The <strong>Semester Grade Point Average (SGPA)</strong> is the official weighted index of academic performance across all courses completed in an academic semester.
          </p>
          <div className="formula-card">
            SGPA = Σ (Course Credit Hours × Course Grade Point) ÷ Σ (Total Course Credit Hours)
          </div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '1.25rem 0 0.5rem', color: 'var(--navy-900)' }}>
            Why Credit Weighting is Essential:
          </h4>
          <p>
            Every university subject has an assigned <strong>Credit Value</strong> based on weekly lecture, tutorial, and practical hours.
            A 4-credit course (such as <em>Data Structure & Program Design</em> or <em>Theory of Computation</em>) carries <strong>4× the impact</strong> on your final SGPA compared to a 1-credit practical lab course.
          </p>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '1.25rem 0 0.5rem', color: 'var(--navy-900)' }}>
            Official RTMNU 4th Semester B.Tech CSE Scheme (Total 24 Credits):
          </h4>
          <ul style={{ fontSize: '0.9rem' }}>
            <li><strong>Discrete Mathematics & Graph Theory:</strong> 3 Credits</li>
            <li><strong>Data Structure & Program Design:</strong> 4 Credits</li>
            <li><strong>Data Structure & Program Design Lab:</strong> 1 Credit</li>
            <li><strong>Database Management Systems:</strong> 3 Credits</li>
            <li><strong>Database Management Systems Lab:</strong> 1 Credit</li>
            <li><strong>Computer Networks:</strong> 3 Credits</li>
            <li><strong>Theory of Computation:</strong> 4 Credits</li>
            <li><strong>System Programming:</strong> 3 Credits</li>
            <li><strong>Computer Workshop-II:</strong> 1 Credit</li>
            <li><strong>Internship:</strong> 1 Credit</li>
          </ul>
        </div>
      }
      faqs={[
        {
          q: 'How is SGPA calculated in RTMNU and UGC CBCS?',
          a: 'SGPA is calculated by multiplying the credit of each subject with the numerical grade point earned in that subject (e.g. O = 10, A+ = 9, A = 8, B+ = 7, B = 6, P = 5, F = 0), summing these points for all subjects, and dividing by the total semester credits.'
        },
        {
          q: 'What is the minimum passing grade point in RTMNU?',
          a: 'Under RTMNU CBCS guidelines, the "P" (Pass) grade carries 5.0 grade points. Failing or backlog subjects receive an "F" grade with 0 grade points.'
        },
        {
          q: 'How do I convert SGPA to Percentage?',
          a: 'Under standard AICTE and RTMNU guidelines, Equivalent Percentage (%) = SGPA × 9.5. For example, an SGPA of 5.75 equals 54.63%.'
        },
        {
          q: 'Can I calculate SGPA for other semesters or branches?',
          a: 'Yes! You can choose other semesters from the Semester Scheme dropdown, or select "Custom / Universal Semester" to add, edit, or customize any subject and credit values.'
        }
      ]}
    >
      {/* Top Controls: Scheme Selector & Scale Selector */}
      <div className="card" style={{ marginBottom: '1.75rem', background: 'white' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <GraduationCap size={16} color="var(--primary-600)" />
              <span>Select Semester Scheme</span>
            </label>
            <select
              className="form-select"
              value={selectedSchemeId}
              onChange={(e) => handleSchemeChange(e.target.value)}
              style={{ fontWeight: 600, borderColor: 'var(--primary-300)' }}
            >
              {SEMESTER_SCHEMES.map(scheme => (
                <option key={scheme.id} value={scheme.id}>
                  {scheme.name} {scheme.totalCredits ? `(${scheme.totalCredits} Credits)` : ''}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '0.78rem', color: 'var(--slate-500)', marginTop: '0.35rem' }}>
              {currentScheme.university}
            </div>
          </div>

          <div>
            <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Layers size={16} color="var(--primary-600)" />
              <span>Grading System Scale</span>
            </label>
            <div className="segmented-tabs" style={{ margin: 0 }}>
              <button
                type="button"
                className={`segmented-tab-btn ${scaleId === '10-point' ? 'active' : ''}`}
                onClick={() => handleScaleChange('10-point')}
              >
                10-Point (RTMNU / UGC)
              </button>
              <button
                type="button"
                className={`segmented-tab-btn ${scaleId === '4-point' ? 'active' : ''}`}
                onClick={() => handleScaleChange('4-point')}
              >
                4.0 GPA (US / Intl)
              </button>
            </div>
          </div>
        </div>

        {/* Quick Test & Helper Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--slate-100)', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--slate-500)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Quick Fill:
            </span>
            {selectedSchemeId === 'rtmnu-cse-sem4' && (
              <button
                type="button"
                onClick={() => applyQuickGrades('official-test')}
                className="btn btn-outline-primary btn-sm"
                title="Fill Official Result Test Case (5.75 SGPA)"
                style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}
              >
                ⭐ Official Result Sample (5.75)
              </button>
            )}
            <button
              type="button"
              onClick={() => applyQuickGrades('O')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}
            >
              All O (10.00)
            </button>
            <button
              type="button"
              onClick={() => applyQuickGrades('A+')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}
            >
              All A+ (9.00)
            </button>
            <button
              type="button"
              onClick={() => applyQuickGrades('P')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem' }}
            >
              All P (5.00)
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem', color: 'var(--danger-600)' }}
          >
            <RotateCcw size={13} />
            <span>Clear Grades</span>
          </button>
        </div>
      </div>

      {/* Main Workspace: 2-Column Split */}
      <div className="tool-workspace two-col">
        {/* Left Column: Subjects & Grade Input Table */}
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <Calculator size={20} color="var(--primary-600)" />
                <span>Subject Grades & Credits</span>
              </h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--slate-500)', marginTop: '0.2rem' }}>
                Select your earned letter grade for each course. Credits are locked to the official scheme.
              </p>
            </div>
            {!currentScheme.isPreset && (
              <button type="button" onClick={handleAddCourse} className="btn btn-primary btn-sm">
                <Plus size={15} />
                <span>Add Subject</span>
              </button>
            )}
          </div>

          {/* Table of Subjects */}
          <div className="calc-table-container">
            <table className="calc-table">
              <thead>
                <tr>
                  <th style={{ minWidth: '180px' }}>Subject Name</th>
                  <th style={{ width: '80px', textAlign: 'center' }}>Credits</th>
                  <th style={{ width: '150px' }}>Grade Earned</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Grade Pt</th>
                  <th style={{ width: '90px', textAlign: 'center' }}>Points</th>
                  {!currentScheme.isPreset && <th style={{ width: '40px' }}></th>}
                </tr>
              </thead>
              <tbody>
                {courses.map((course, idx) => {
                  const subBreakdown = result.subjectBreakdowns.find(b => b.id === course.id);
                  const isFilled = course.grade !== '';
                  return (
                    <tr key={course.id} style={{ background: isFilled ? 'transparent' : 'rgba(248, 250, 252, 0.6)' }}>
                      <td>
                        {currentScheme.isPreset ? (
                          <div>
                            <div style={{ fontWeight: 600, color: 'var(--navy-900)', fontSize: '0.9rem' }}>
                              {course.name}
                            </div>
                            <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.2rem' }}>
                              {course.code && (
                                <span style={{ fontSize: '0.7rem', color: 'var(--slate-500)', background: 'var(--slate-100)', padding: '0.1rem 0.35rem', borderRadius: 'var(--radius-sm)' }}>
                                  {course.code}
                                </span>
                              )}
                              <span style={{ fontSize: '0.7rem', color: course.type === 'Practical' ? 'var(--primary-700)' : 'var(--slate-600)', background: course.type === 'Practical' ? 'var(--primary-50)' : 'var(--slate-100)', padding: '0.1rem 0.35rem', borderRadius: 'var(--radius-sm)' }}>
                                {course.type}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <input
                            type="text"
                            className="form-input"
                            value={course.name}
                            onChange={(e) => handleCourseFieldChange(course.id, 'name', e.target.value)}
                            placeholder={`Subject ${idx + 1}`}
                            style={{ fontWeight: 600, fontSize: '0.88rem' }}
                          />
                        )}
                      </td>

                      {/* Credits Column */}
                      <td style={{ textAlign: 'center' }}>
                        {currentScheme.isPreset ? (
                          <span 
                            style={{ 
                              display: 'inline-block',
                              padding: '0.35rem 0.65rem',
                              background: 'var(--slate-100)',
                              borderRadius: 'var(--radius-md)',
                              fontWeight: 700,
                              fontSize: '0.88rem',
                              color: 'var(--navy-900)'
                            }}
                            title="Official fixed credit for this course"
                          >
                            {course.credits}
                          </span>
                        ) : (
                          <input
                            type="number"
                            step="0.5"
                            min="0.5"
                            max="20"
                            className="form-input"
                            value={course.credits}
                            onChange={(e) => handleCourseFieldChange(course.id, 'credits', e.target.value)}
                            style={{ textAlign: 'center', width: '70px', margin: '0 auto' }}
                          />
                        )}
                      </td>

                      {/* Grade Selector */}
                      <td>
                        <select
                          className="form-select"
                          value={course.grade}
                          onChange={(e) => handleGradeChange(course.id, e.target.value)}
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: course.grade ? 700 : 400,
                            color: course.grade === 'F' ? 'var(--danger-600)' : course.grade ? 'var(--navy-900)' : 'var(--slate-400)',
                            borderColor: course.grade ? 'var(--primary-400)' : 'var(--border-color)'
                          }}
                        >
                          <option value="">— Select Grade —</option>
                          {activeGradesList.map((preset) => (
                            <option key={preset.grade} value={preset.grade}>
                              {preset.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Grade Point Display */}
                      <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--slate-700)', fontSize: '0.88rem' }}>
                        {course.gradePoint !== null ? course.gradePoint : '—'}
                      </td>

                      {/* Earned Weighted Points (Credits x GradePoint) */}
                      <td style={{ textAlign: 'center', fontWeight: 700, color: 'var(--primary-700)', fontSize: '0.88rem' }}>
                        {subBreakdown && subBreakdown.gradePoint !== null ? subBreakdown.pointsEarned : '—'}
                      </td>

                      {/* Remove Button for Custom Scheme */}
                      {!currentScheme.isPreset && (
                        <td>
                          <button
                            type="button"
                            onClick={() => handleRemoveCourse(course.id)}
                            disabled={courses.length <= 1}
                            className="btn-icon-only btn-danger"
                            style={{ padding: '0.35rem', borderRadius: 'var(--radius-sm)', opacity: courses.length <= 1 ? 0.3 : 1 }}
                            title="Remove Course"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <div style={{ fontSize: '0.82rem', color: result.isComplete ? 'var(--success-600)' : 'var(--slate-500)', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
              {result.isComplete ? (
                <>
                  <CheckCircle2 size={16} color="var(--success-500)" />
                  <span>All {result.totalCount} subjects graded</span>
                </>
              ) : (
                <>
                  <Info size={16} color="var(--primary-500)" />
                  <span>{result.filledCount} of {result.totalCount} subjects graded</span>
                </>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {!currentScheme.isPreset && (
                <button type="button" onClick={handleAddCourse} className="btn btn-secondary btn-sm">
                  <Plus size={14} />
                  <span>Add Subject</span>
                </button>
              )}
              {result.sgpa >= (scaleId === '10-point' ? 8.5 : 3.5) && (
                <button type="button" onClick={triggerCelebrate} className="btn btn-outline-primary btn-sm">
                  <Sparkles size={14} />
                  <span>Celebrate Score! 🎉</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Live Result Box & Official Summary */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className={`result-box ${result.backlogCount > 0 ? 'danger-theme' : 'primary-theme'}`}>
            <div className="result-label">Semester Grade Point Average</div>
            <div className="result-value-large" style={{ color: result.backlogCount > 0 ? 'var(--danger-600)' : 'var(--primary-700)' }}>
              {result.sgpa.toFixed(2)}
              <span style={{ fontSize: '1.4rem', color: 'var(--slate-500)', fontWeight: 600 }}>
                {scaleId === '10-point' ? ' / 10' : ' / 4.0'}
              </span>
            </div>

            {/* Performance Status Badge */}
            <div 
              className="result-subtext"
              style={{
                color: performance.color,
                background: performance.bg || 'white',
                fontWeight: 700,
                display: 'inline-block',
                padding: '0.35rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                boxShadow: 'var(--shadow-sm)',
                border: `1px solid ${performance.color}30`
              }}
            >
              {performance.label}
            </div>

            {/* Key Statistics Grid */}
            <div className="result-stats-grid">
              <div className="result-stat-card">
                <div className="label">Total Credits</div>
                <div className="val">{result.totalCredits}</div>
              </div>
              <div className="result-stat-card">
                <div className="label">Grade Points</div>
                <div className="val">{result.totalGradePoints}</div>
              </div>
              <div className="result-stat-card">
                <div className="label">Equivalent %</div>
                <div className="val">{result.percentage}%</div>
              </div>
              <div className="result-stat-card">
                <div className="label">Earned Credits</div>
                <div className="val" style={{ color: result.earnedCredits === result.totalCredits ? 'var(--success-600)' : 'var(--slate-800)' }}>
                  {result.earnedCredits} / {result.totalCredits}
                </div>
              </div>
            </div>

            {/* Backlog Alert if F grade */}
            {result.backlogCount > 0 && (
              <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-md)', fontSize: '0.82rem', color: '#991b1b', display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'left' }}>
                <AlertTriangle size={18} color="#dc2626" style={{ flexShrink: 0 }} />
                <span>
                  <strong>{result.backlogCount} Course(s) with 'F' Grade:</strong> 0 grade points earned, but credit remains in denominator.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button 
                type="button" 
                onClick={copySummary} 
                className="btn btn-primary" 
                style={{ width: '100%' }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'SGPA Summary Copied!' : 'Copy Semester Result Summary'}</span>
              </button>
            </div>
          </div>

          {/* UGC / RTMNU Grading Standard Card */}
          <div className="card" style={{ background: 'var(--slate-50)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Award size={18} color="var(--primary-600)" />
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy-900)', margin: 0 }}>
                {scaleId === '10-point' ? 'RTMNU / UGC Grade Point Mapping' : 'US 4.0 GPA Grade Mapping'}
              </h4>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--slate-700)' }}>
              {activeGradesList.map(g => (
                <div key={g.grade} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ fontWeight: 700, minWidth: '22px', color: g.grade === 'F' ? 'var(--danger-600)' : 'var(--navy-900)' }}>
                    {g.grade}:
                  </span>
                  <span>{g.points} pts ({g.description})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
