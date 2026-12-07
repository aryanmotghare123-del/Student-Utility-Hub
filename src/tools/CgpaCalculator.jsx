import React, { useState, useMemo } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Calculator, 
  Target, 
  Award, 
  Info,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ToolLayout from '../components/ToolLayout';

export default function CgpaCalculator() {
  const [activeTab, setActiveTab] = useState('semesters'); // 'semesters', 'conversion', 'planner'
  
  // Tab 1: Semester-wise CGPA
  const [semesters, setSemesters] = useState([
    { id: 1, name: 'Semester 1', sgpa: '8.5', credits: '20' },
    { id: 2, name: 'Semester 2', sgpa: '8.8', credits: '20' },
    { id: 3, name: 'Semester 3', sgpa: '8.2', credits: '22' },
    { id: 4, name: 'Semester 4', sgpa: '9.0', credits: '22' }
  ]);

  // Tab 2: Percentage / CGPA Converter
  const [convCgpaInput, setConvCgpaInput] = useState('8.5');
  const [convMultiplier, setConvMultiplier] = useState('9.5'); // 9.5 (AICTE/CBSE), 10.0 (Direct)
  const [convPercInput, setConvPercInput] = useState('80.75');

  // Tab 3: Target CGPA Planner
  const [plannerCurrentCgpa, setPlannerCurrentCgpa] = useState('8.0');
  const [plannerCompletedCredits, setPlannerCompletedCredits] = useState('60');
  const [plannerRemainingCredits, setPlannerRemainingCredits] = useState('40');
  const [plannerTargetCgpa, setPlannerTargetCgpa] = useState('8.5');

  const [copied, setCopied] = useState(false);

  // Derived Semester CGPA (No unnecessary useEffect setState)
  const cgpaResult = useMemo(() => {
    let totalCredits = 0;
    let totalPoints = 0;

    semesters.forEach((sem) => {
      const s = parseFloat(sem.sgpa);
      const c = parseFloat(sem.credits);
      if (!isNaN(s) && !isNaN(c) && c > 0 && s >= 0) {
        totalCredits += c;
        totalPoints += s * c;
      }
    });

    if (totalCredits > 0) {
      const calculatedCgpa = totalPoints / totalCredits;
      const calculatedPercentage = calculatedCgpa * 9.5;
      return {
        cgpa: parseFloat(calculatedCgpa.toFixed(2)),
        totalCredits,
        totalPoints: parseFloat(totalPoints.toFixed(2)),
        percentage: parseFloat(calculatedPercentage.toFixed(2))
      };
    }
    return { cgpa: 0, totalCredits: 0, totalPoints: 0, percentage: 0 };
  }, [semesters]);

  // Derived Target Planner SGPA
  const plannerRequiredSgpa = useMemo(() => {
    const currCgpa = parseFloat(plannerCurrentCgpa);
    const compCreds = parseFloat(plannerCompletedCredits);
    const remCreds = parseFloat(plannerRemainingCredits);
    const targCgpa = parseFloat(plannerTargetCgpa);

    if (!isNaN(currCgpa) && !isNaN(compCreds) && !isNaN(remCreds) && !isNaN(targCgpa) && remCreds > 0) {
      const currentPoints = currCgpa * compCreds;
      const totalRequiredPoints = targCgpa * (compCreds + remCreds);
      const requiredRemainingPoints = totalRequiredPoints - currentPoints;
      const requiredSgpa = requiredRemainingPoints / remCreds;
      return parseFloat(requiredSgpa.toFixed(2));
    }
    return null;
  }, [plannerCurrentCgpa, plannerCompletedCredits, plannerRemainingCredits, plannerTargetCgpa]);

  const addSemester = () => {
    const newId = semesters.length ? Math.max(...semesters.map(s => s.id)) + 1 : 1;
    setSemesters([...semesters, { id: newId, name: `Semester ${semesters.length + 1}`, sgpa: '', credits: '20' }]);
  };

  const removeSemester = (id) => {
    if (semesters.length <= 1) return;
    setSemesters(semesters.filter(s => s.id !== id));
  };

  const updateSemester = (id, field, value) => {
    setSemesters(semesters.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleReset = () => {
    setSemesters([
      { id: 1, name: 'Semester 1', sgpa: '', credits: '20' },
      { id: 2, name: 'Semester 2', sgpa: '', credits: '20' }
    ]);
  };

  const triggerCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const copySummary = () => {
    const text = `Student Utility Hub - CGPA Summary\nCumulative CGPA: ${cgpaResult.cgpa} / 10\nApprox. Percentage: ${cgpaResult.percentage}%\nTotal Credits: ${cgpaResult.totalCredits}\nCalculated at: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getClassification = (cgpa) => {
    if (cgpa >= 9.0) return { label: 'Outstanding (First Class with Distinction)', color: '#059669' };
    if (cgpa >= 7.5) return { label: 'First Class with Distinction', color: '#2563eb' };
    if (cgpa >= 6.5) return { label: 'First Class', color: '#4f46e5' };
    if (cgpa >= 5.5) return { label: 'Second Class (Upper)', color: '#d97706' };
    if (cgpa >= 4.0) return { label: 'Pass Class', color: '#64748b' };
    return { label: 'Incomplete / Backlogs', color: '#dc2626' };
  };

  return (
    <ToolLayout
      toolId="cgpa-calculator"
      title="College CGPA Calculator"
      subtitle="Calculate your Cumulative Grade Point Average (CGPA), convert to percentage, and plan target scores."
      icon={GraduationCap}
      colorClass="tool-icon-blue"
      badge="Academic"
      onReset={handleReset}
      seoTitle="CGPA Calculator for College & University Students | Student Utility Hub"
      seoDescription="Free online CGPA calculator with credit weighting, semester-wise calculation, percentage conversion, and future SGPA target planner."
      methodology={
        <div>
          <p>
            Cumulative Grade Point Average (CGPA) is the weighted average of Grade Points obtained in all semesters completed by a student.
          </p>
          <div className="formula-card">
            CGPA = Σ (Semester SGPA × Semester Credit Hours) ÷ Σ (Total Credit Hours)
          </div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '1rem 0 0.5rem' }}>Standard Indian & International Conversion Formulas:</h4>
          <ul>
            <li><strong>AICTE / CBSE Standard Formula:</strong> Percentage (%) = CGPA × 9.5</li>
            <li><strong>Standard Direct Scale:</strong> Percentage (%) = (CGPA ÷ Max GPA) × 100</li>
          </ul>
        </div>
      }
      faqs={[
        {
          q: 'What is the difference between SGPA and CGPA?',
          a: 'SGPA (Semester Grade Point Average) evaluates your academic performance for a single individual semester, whereas CGPA (Cumulative Grade Point Average) measures your overall aggregate score across all completed semesters.'
        },
        {
          q: 'Why do we multiply CGPA by 9.5 to get percentage?',
          a: 'The 9.5 multiplier is the standard formula established by AICTE and CBSE in India. It accounts for the statistical variance of top marks in the 10-point grading system.'
        },
        {
          q: 'Can I calculate CGPA if credit hours are different in each semester?',
          a: 'Yes! This calculator uses weighted credit averages, accurately factoring in credit hour variations between semesters.'
        }
      ]}
    >
      {/* Mode Segmented Tabs */}
      <div className="segmented-tabs" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
        <button
          className={`segmented-tab-btn ${activeTab === 'semesters' ? 'active' : ''}`}
          onClick={() => setActiveTab('semesters')}
        >
          Semester-wise CGPA
        </button>
        <button
          className={`segmented-tab-btn ${activeTab === 'conversion' ? 'active' : ''}`}
          onClick={() => setActiveTab('conversion')}
        >
          CGPA ⇋ Percentage
        </button>
        <button
          className={`segmented-tab-btn ${activeTab === 'planner' ? 'active' : ''}`}
          onClick={() => setActiveTab('planner')}
        >
          Target CGPA Planner
        </button>
      </div>

      {activeTab === 'semesters' && (
        <div className="tool-workspace two-col">
          {/* Left Column: Semester Input Table */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Calculator size={20} color="var(--primary-600)" />
                <span>Enter Semester Details</span>
              </h2>
              <button onClick={addSemester} className="btn btn-primary btn-sm">
                <Plus size={16} />
                <span>Add Semester</span>
              </button>
            </div>

            <div className="calc-table-container">
              <table className="calc-table">
                <thead>
                  <tr>
                    <th>Semester</th>
                    <th>SGPA (0 - 10)</th>
                    <th>Credits</th>
                    <th style={{ width: '50px' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {semesters.map((sem, index) => (
                    <tr key={sem.id}>
                      <td>
                        <input
                          type="text"
                          className="form-input"
                          value={sem.name}
                          onChange={(e) => updateSemester(sem.id, 'name', e.target.value)}
                          placeholder={`Semester ${index + 1}`}
                          style={{ fontWeight: 600 }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="10"
                          className="form-input"
                          value={sem.sgpa}
                          onChange={(e) => updateSemester(sem.id, 'sgpa', e.target.value)}
                          placeholder="e.g. 8.5"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.5"
                          min="1"
                          max="50"
                          className="form-input"
                          value={sem.credits}
                          onChange={(e) => updateSemester(sem.id, 'credits', e.target.value)}
                          placeholder="Credits"
                        />
                      </td>
                      <td>
                        <button
                          onClick={() => removeSemester(sem.id)}
                          disabled={semesters.length <= 1}
                          className="btn-icon-only btn-danger"
                          style={{ padding: '0.4rem', borderRadius: 'var(--radius-sm)', opacity: semesters.length <= 1 ? 0.4 : 1 }}
                          title="Remove Semester"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'space-between', marginTop: '1rem', flexWrap: 'wrap' }}>
              <button onClick={addSemester} className="btn btn-secondary btn-sm">
                <Plus size={14} />
                <span>Add Another Semester</span>
              </button>
              {cgpaResult.cgpa >= 8.5 && (
                <button onClick={triggerCelebrate} className="btn btn-outline-primary btn-sm">
                  <Sparkles size={14} />
                  <span>Celebrate Score! 🎉</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Live CGPA Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="result-box primary-theme">
              <div className="result-label">Cumulative Grade Point Average</div>
              <div className="result-value-large" style={{ color: 'var(--primary-700)' }}>
                {cgpaResult.cgpa.toFixed(2)}
                <span style={{ fontSize: '1.4rem', color: 'var(--slate-500)', fontWeight: 600 }}> / 10</span>
              </div>
              <div 
                className="result-subtext" 
                style={{ 
                  color: getClassification(cgpaResult.cgpa).color, 
                  fontWeight: 700, 
                  background: 'white',
                  display: 'inline-block',
                  padding: '0.3rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {getClassification(cgpaResult.cgpa).label}
              </div>

              <div className="result-stats-grid">
                <div className="result-stat-card">
                  <div className="label">Equivalent %</div>
                  <div className="val">{cgpaResult.percentage}%</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Total Credits</div>
                  <div className="val">{cgpaResult.totalCredits}</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Total Points</div>
                  <div className="val">{cgpaResult.totalPoints}</div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <button onClick={copySummary} className="btn btn-primary" style={{ width: '100%' }}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Summary Copied to Clipboard!' : 'Copy CGPA Summary'}</span>
                </button>
              </div>
            </div>

            {/* Quick Tips */}
            <div className="card" style={{ background: 'var(--slate-50)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-900)', marginBottom: '0.5rem' }}>
                <Info size={16} color="var(--primary-600)" />
                <span>Tip for Accurate Results</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-600)' }}>
                Ensure credit values match your university grade report. Higher credit courses (e.g., Core Lab/Theory with 4 credits) have greater weight on your CGPA than 1-2 credit courses.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'conversion' && (
        <div className="tool-workspace two-col">
          {/* CGPA to Percentage */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <Award size={18} color="var(--primary-600)" />
              <span>CGPA to Percentage (%)</span>
            </h3>
            <div className="form-group">
              <label className="form-label">Enter Your CGPA (10-Point Scale)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                className="form-input"
                value={convCgpaInput}
                onChange={(e) => setConvCgpaInput(e.target.value)}
                placeholder="e.g. 8.5"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Conversion Standard</label>
              <select 
                className="form-select"
                value={convMultiplier}
                onChange={(e) => setConvMultiplier(e.target.value)}
              >
                <option value="9.5">AICTE / CBSE Standard (Multiplier 9.5)</option>
                <option value="10">Direct Percentage (Multiplier 10.0)</option>
                <option value="7.1">Mumbai University Standard (7.1 + 11)</option>
              </select>
            </div>

            <div className="result-box primary-theme" style={{ marginTop: '1.5rem' }}>
              <div className="result-label">Calculated Percentage</div>
              <div className="result-value-large" style={{ color: 'var(--primary-700)' }}>
                {(() => {
                  const val = parseFloat(convCgpaInput);
                  if (isNaN(val)) return '0.00%';
                  if (convMultiplier === '7.1') return (val * 7.1 + 11).toFixed(2) + '%';
                  return (val * parseFloat(convMultiplier)).toFixed(2) + '%';
                })()}
              </div>
              <div className="result-subtext">
                Formula: {convMultiplier === '7.1' ? 'Percentage = (CGPA × 7.1) + 11' : `Percentage = CGPA × ${convMultiplier}`}
              </div>
            </div>
          </div>

          {/* Percentage to CGPA */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <Award size={18} color="var(--indigo-500)" />
              <span>Percentage (%) to CGPA</span>
            </h3>
            <div className="form-group">
              <label className="form-label">Enter Your Percentage (%)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="100"
                className="form-input"
                value={convPercInput}
                onChange={(e) => setConvPercInput(e.target.value)}
                placeholder="e.g. 85.5"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Formula Base</label>
              <div style={{ padding: '0.65rem 0.9rem', background: 'var(--slate-50)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', fontSize: '0.9rem', color: 'var(--slate-600)' }}>
                Standard AICTE / CBSE Divisor (÷ 9.5)
              </div>
            </div>

            <div className="result-box" style={{ marginTop: '1.5rem' }}>
              <div className="result-label">Equivalent CGPA</div>
              <div className="result-value-large" style={{ color: 'var(--success-700)' }}>
                {(() => {
                  const val = parseFloat(convPercInput);
                  if (isNaN(val) || val <= 0) return '0.00';
                  return Math.min(10, (val / 9.5)).toFixed(2);
                })()}
                <span style={{ fontSize: '1.3rem', color: 'var(--slate-500)' }}> / 10</span>
              </div>
              <div className="result-subtext">
                Formula: CGPA = Percentage ÷ 9.5
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'planner' && (
        <div className="tool-workspace two-col">
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <Target size={20} color="var(--primary-600)" />
              <span>Target CGPA Calculator</span>
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--slate-600)', marginBottom: '1.25rem' }}>
              Determine what minimum SGPA you must score in upcoming semesters to achieve your desired graduation CGPA.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Current CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  className="form-input"
                  value={plannerCurrentCgpa}
                  onChange={(e) => setPlannerCurrentCgpa(e.target.value)}
                  placeholder="e.g. 7.8"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Credits Completed</label>
                <input
                  type="number"
                  min="1"
                  className="form-input"
                  value={plannerCompletedCredits}
                  onChange={(e) => setPlannerCompletedCredits(e.target.value)}
                  placeholder="e.g. 60"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Target CGPA Goal</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  className="form-input"
                  value={plannerTargetCgpa}
                  onChange={(e) => setPlannerTargetCgpa(e.target.value)}
                  placeholder="e.g. 8.5"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Remaining Credits</label>
                <input
                  type="number"
                  min="1"
                  className="form-input"
                  value={plannerRemainingCredits}
                  onChange={(e) => setPlannerRemainingCredits(e.target.value)}
                  placeholder="e.g. 40"
                />
              </div>
            </div>
          </div>

          <div>
            {plannerRequiredSgpa !== null ? (
              <div className={`result-box ${plannerRequiredSgpa > 10 ? 'danger-theme' : plannerRequiredSgpa > 9 ? 'warning-theme' : 'primary-theme'}`}>
                <div className="result-label">Required SGPA in Remaining Semesters</div>
                <div className="result-value-large">
                  {plannerRequiredSgpa}
                  <span style={{ fontSize: '1.4rem', color: 'var(--slate-500)' }}> / 10</span>
                </div>
                
                {plannerRequiredSgpa > 10 ? (
                  <div style={{ color: 'var(--danger-600)', fontWeight: 700, fontSize: '0.95rem', marginTop: '0.5rem' }}>
                    ⚠️ Goal Unachievable: You would need an SGPA higher than 10.0. Consider adjusting target CGPA.
                  </div>
                ) : plannerRequiredSgpa <= 0 ? (
                  <div style={{ color: 'var(--success-600)', fontWeight: 700, fontSize: '0.95rem', marginTop: '0.5rem' }}>
                    🎉 You have already exceeded your target goal!
                  </div>
                ) : (
                  <div style={{ color: 'var(--navy-900)', fontWeight: 600, fontSize: '0.95rem', marginTop: '0.5rem' }}>
                    Maintain an average SGPA of <strong>{plannerRequiredSgpa}</strong> across your next {plannerRemainingCredits} credits.
                  </div>
                )}

                <div className="result-stats-grid" style={{ marginTop: '1.5rem' }}>
                  <div className="result-stat-card">
                    <div className="label">Total Degree Credits</div>
                    <div className="val">{parseFloat(plannerCompletedCredits || 0) + parseFloat(plannerRemainingCredits || 0)}</div>
                  </div>
                  <div className="result-stat-card">
                    <div className="label">Current Score</div>
                    <div className="val">{plannerCurrentCgpa} CGPA</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem', color: 'var(--slate-500)' }}>
                Please fill in valid numbers to calculate target requirements.
              </div>
            )}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
