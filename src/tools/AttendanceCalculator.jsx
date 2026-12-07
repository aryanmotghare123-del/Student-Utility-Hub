import React, { useState } from 'react';
import { 
  CalendarCheck, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  Copy, 
  Check, 
  ShieldCheck, 
  Zap
} from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function AttendanceCalculator() {
  const [activeMode, setActiveMode] = useState('overall'); // 'overall' or 'subjectwise'
  
  // Overall Mode State
  const [classesHeld, setClassesHeld] = useState('50');
  const [classesAttended, setClassesAttended] = useState('42');
  const [targetPercentage, setTargetPercentage] = useState(75);

  // Subject-wise State
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Data Structures', held: '30', attended: '26' },
    { id: 2, name: 'Computer Networks', held: '28', attended: '20' },
    { id: 3, name: 'Operating Systems', held: '25', attended: '18' },
    { id: 4, name: 'Mathematics IV', held: '32', attended: '28' }
  ]);

  const [copied, setCopied] = useState(false);

  // Calculate Overall stats
  const calculateOverallStats = () => {
    const held = parseInt(classesHeld, 10);
    const attended = parseInt(classesAttended, 10);
    const target = parseFloat(targetPercentage);

    if (isNaN(held) || isNaN(attended) || held <= 0 || attended < 0 || attended > held) {
      return null;
    }

    const currentPerc = (attended / held) * 100;
    const isAboveTarget = currentPerc >= target;

    let bunksPossible = 0;
    let classesNeeded = 0;

    if (isAboveTarget) {
      bunksPossible = Math.floor((attended * 100 - target * held) / target);
    } else {
      classesNeeded = Math.ceil((target * held - attended * 100) / (100 - target));
    }

    return {
      held,
      attended,
      currentPerc: parseFloat(currentPerc.toFixed(2)),
      isAboveTarget,
      bunksPossible: Math.max(0, bunksPossible),
      classesNeeded: Math.max(0, classesNeeded),
      target
    };
  };

  const stats = calculateOverallStats();

  const addSubject = () => {
    const nextId = subjects.length ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
    setSubjects([...subjects, { id: nextId, name: `Subject ${subjects.length + 1}`, held: '20', attended: '16' }]);
  };

  const removeSubject = (id) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleReset = () => {
    setClassesHeld('40');
    setClassesAttended('30');
    setTargetPercentage(75);
  };

  const copySummary = () => {
    if (!stats) return;
    const message = `Student Utility Hub - Attendance Report\nClasses: ${stats.attended}/${stats.held} (${stats.currentPerc}%)\nTarget: ${stats.target}%\n${stats.isAboveTarget ? `Safe Bunks Available: ${stats.bunksPossible} classes` : `Need to attend: ${stats.classesNeeded} consecutive classes`}\nCalculated at: ${window.location.href}`;
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      toolId="attendance-calculator"
      title="College Attendance & Bunk Calculator"
      subtitle="Track your attendance percentage, calculate safe bunks, and find out classes needed to reach 75% or 85%."
      icon={CalendarCheck}
      colorClass="tool-icon-cyan"
      badge="Popular"
      onReset={handleReset}
      seoTitle="College Attendance Calculator & Safe Bunk Planner | Student Utility Hub"
      seoDescription="Calculate attendance percentage, safe classes to bunk, and classes required to reach 75% minimum criteria for college exams."
      methodology={
        <div>
          <p>
            Universities mandate minimum attendance (typically 75% or 80%) to be eligible for semester end exams.
          </p>
          <div className="formula-card">
            Current Attendance (%) = (Attended Classes ÷ Total Classes Held) × 100
          </div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '1rem 0 0.5rem' }}>Bunk & Recovery Formulas:</h4>
          <ul>
            <li><strong>When Attendance ≥ Target:</strong> Safe Bunks = ⌊ (Attended × 100 − Target × Held) ÷ Target ⌋</li>
            <li><strong>When Attendance &lt; Target:</strong> Classes Needed = ⌈ (Target × Held − Attended × 100) ÷ (100 − Target) ⌉</li>
          </ul>
        </div>
      }
      faqs={[
        {
          q: 'What does "Safe Bunks" mean?',
          a: 'Safe bunks is the number of upcoming classes you can skip without letting your overall attendance drop below your target percentage (e.g. 75%).'
        },
        {
          q: 'What if I attend classes on alternate days?',
          a: 'The "classes needed" formula assumes you attend consecutive classes without missing. Missing additional classes will increase the recovery count.'
        },
        {
          q: 'Why 75% attendance rule is enforced?',
          a: 'Most statutory bodies (UGC, AICTE, Bar Council, Medical Council) establish 75% minimum attendance as prerequisite for hall ticket issuance.'
        }
      ]}
    >
      {/* Mode Switcher */}
      <div className="segmented-tabs" style={{ maxWidth: '500px', margin: '0 auto 2rem' }}>
        <button
          className={`segmented-tab-btn ${activeMode === 'overall' ? 'active' : ''}`}
          onClick={() => setActiveMode('overall')}
        >
          Overall Attendance
        </button>
        <button
          className={`segmented-tab-btn ${activeMode === 'subjectwise' ? 'active' : ''}`}
          onClick={() => setActiveMode('subjectwise')}
        >
          Subject-by-Subject
        </button>
      </div>

      {activeMode === 'overall' && (
        <div className="tool-workspace two-col">
          {/* Left Form */}
          <div className="card">
            <h2 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <CalendarCheck size={20} color="var(--primary-600)" />
              <span>Attendance Details</span>
            </h2>

            <div className="form-group">
              <label className="form-label">Total Classes Conducted (Held)</label>
              <input
                type="number"
                min="1"
                className="form-input"
                value={classesHeld}
                onChange={(e) => setClassesHeld(e.target.value)}
                placeholder="e.g. 50"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Total Classes Attended</label>
              <input
                type="number"
                min="0"
                max={classesHeld}
                className="form-input"
                value={classesAttended}
                onChange={(e) => setClassesAttended(e.target.value)}
                placeholder="e.g. 42"
              />
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ margin: 0 }}>Target Attendance Criteria</label>
                <span style={{ fontWeight: 700, color: 'var(--primary-600)', fontSize: '0.95rem' }}>{targetPercentage}%</span>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                {[65, 75, 80, 85].map(pct => (
                  <button
                    key={pct}
                    type="button"
                    className={`filter-pill ${targetPercentage === pct ? 'active' : ''}`}
                    onClick={() => setTargetPercentage(pct)}
                    style={{ flex: 1, padding: '0.4rem', fontSize: '0.85rem' }}
                  >
                    {pct}%
                  </button>
                ))}
              </div>

              <input
                type="range"
                min="50"
                max="95"
                step="1"
                value={targetPercentage}
                onChange={(e) => setTargetPercentage(parseInt(e.target.value, 10))}
                style={{ width: '100%', accentColor: 'var(--primary-600)' }}
              />
            </div>
          </div>

          {/* Right Live Status */}
          <div>
            {stats ? (
              <div className={`result-box ${stats.currentPerc >= stats.target ? 'primary-theme' : 'danger-theme'}`}>
                <div className="result-label">Current Attendance Percentage</div>
                <div className="result-value-large" style={{ color: stats.currentPerc >= stats.target ? 'var(--primary-700)' : 'var(--danger-600)' }}>
                  {stats.currentPerc}%
                </div>

                {/* Status Badge */}
                <div 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.4rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    background: 'white',
                    color: stats.currentPerc >= stats.target ? 'var(--success-600)' : 'var(--danger-600)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {stats.currentPerc >= stats.target ? (
                    <>
                      <CheckCircle2 size={16} />
                      <span>Safe Zone (Eligible for Exams)</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle size={16} />
                      <span>Shortage Warning (Risk of Detention)</span>
                    </>
                  )}
                </div>

                {/* Bunk / Need Advice Box */}
                <div 
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                    marginTop: '1.25rem',
                    textAlign: 'left',
                    border: '1px solid rgba(0,0,0,0.06)'
                  }}
                >
                  {stats.isAboveTarget ? (
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success-600)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                        <ShieldCheck size={20} />
                        <span>You can safely bunk {stats.bunksPossible} {stats.bunksPossible === 1 ? 'class' : 'classes'}!</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
                        Skipping up to {stats.bunksPossible} upcoming classes will still keep your attendance at or above {stats.target}%.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger-600)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.35rem' }}>
                        <Zap size={20} />
                        <span>Attend next {stats.classesNeeded} {stats.classesNeeded === 1 ? 'class' : 'classes'} consecutively!</span>
                      </div>
                      <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)' }}>
                        You must attend the next {stats.classesNeeded} classes without missing any to reach the required {stats.target}% threshold.
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick stats grid */}
                <div className="result-stats-grid">
                  <div className="result-stat-card">
                    <div className="label">Attended</div>
                    <div className="val">{stats.attended} / {stats.held}</div>
                  </div>
                  <div className="result-stat-card">
                    <div className="label">Missed / Bunked</div>
                    <div className="val">{stats.held - stats.attended} classes</div>
                  </div>
                  <div className="result-stat-card">
                    <div className="label">Target Level</div>
                    <div className="val">{stats.target}%</div>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <button onClick={copySummary} className="btn btn-primary" style={{ width: '100%' }}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Summary Copied!' : 'Copy Attendance Report'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--slate-500)' }}>
                Please enter valid classes conducted and attended (Attended cannot exceed Held).
              </div>
            )}
          </div>
        </div>
      )}

      {activeMode === 'subjectwise' && (
        <div className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Subject-wise Attendance Tracker</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--slate-500)', marginTop: '0.2rem' }}>
                Track individual subject requirements with a {targetPercentage}% minimum criteria.
              </p>
            </div>
            <button onClick={addSubject} className="btn btn-primary btn-sm">
              <Plus size={16} />
              <span>Add Subject</span>
            </button>
          </div>

          <div className="calc-table-container">
            <table className="calc-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th style={{ width: '110px' }}>Held</th>
                  <th style={{ width: '110px' }}>Attended</th>
                  <th>Current %</th>
                  <th>Status & Action</th>
                  <th style={{ width: '40px' }}></th>
                </tr>
              </thead>
              <tbody>
                {subjects.map((sub, idx) => {
                  const h = parseInt(sub.held, 10) || 0;
                  const a = parseInt(sub.attended, 10) || 0;
                  const valid = h > 0 && a >= 0 && a <= h;
                  const perc = valid ? (a / h) * 100 : 0;
                  const isSafe = perc >= targetPercentage;

                  let actionText = '';
                  if (valid) {
                    if (isSafe) {
                      const bunks = Math.floor((a * 100 - targetPercentage * h) / targetPercentage);
                      actionText = bunks > 0 ? `Can bunk ${bunks} classes` : 'On the edge (0 bunks)';
                    } else {
                      const need = Math.ceil((targetPercentage * h - a * 100) / (100 - targetPercentage));
                      actionText = `Must attend ${need} classes`;
                    }
                  }

                  return (
                    <tr key={sub.id}>
                      <td>
                        <input
                          type="text"
                          className="form-input"
                          value={sub.name}
                          onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                          placeholder={`Subject ${idx + 1}`}
                          style={{ fontWeight: 600 }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          className="form-input"
                          value={sub.held}
                          onChange={(e) => updateSubject(sub.id, 'held', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          max={sub.held}
                          className="form-input"
                          value={sub.attended}
                          onChange={(e) => updateSubject(sub.id, 'attended', e.target.value)}
                        />
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, fontSize: '1rem', color: isSafe ? 'var(--success-600)' : 'var(--danger-600)' }}>
                          {valid ? `${perc.toFixed(1)}%` : '-'}
                        </span>
                      </td>
                      <td>
                        <span 
                          style={{ 
                            fontSize: '0.8rem', 
                            fontWeight: 600, 
                            padding: '0.25rem 0.65rem', 
                            borderRadius: 'var(--radius-full)',
                            background: isSafe ? 'var(--success-50)' : 'var(--danger-50)',
                            color: isSafe ? 'var(--success-700)' : 'var(--danger-600)',
                            display: 'inline-block'
                          }}
                        >
                          {valid ? actionText : 'Invalid counts'}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => removeSubject(sub.id)}
                          disabled={subjects.length <= 1}
                          className="btn-icon-only btn-danger"
                          style={{ padding: '0.35rem' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <button onClick={addSubject} className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem' }}>
            <Plus size={14} />
            <span>Add Another Subject</span>
          </button>
        </div>
      )}
    </ToolLayout>
  );
}
