import React, { useState } from 'react';
import { Percent, Calculator, Plus, Trash2, Copy, Check, TrendingUp, Target } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function PercentageCalculator() {
  const [activeTab, setActiveTab] = useState('exam'); // 'exam', 'general', 'change', 'target'
  const [copied, setCopied] = useState(false);

  // Mode 1: Exam Marks
  const [examType, setExamType] = useState('total'); // 'total' or 'subjects'
  const [totalObtained, setTotalObtained] = useState('465');
  const [totalMaximum, setTotalMaximum] = useState('500');
  const [subjects, setSubjects] = useState([
    { id: 1, name: 'Physics', obtained: '92', max: '100' },
    { id: 2, name: 'Chemistry', obtained: '88', max: '100' },
    { id: 3, name: 'Mathematics', obtained: '95', max: '100' },
    { id: 4, name: 'English', obtained: '85', max: '100' },
    { id: 5, name: 'Computer Science', obtained: '98', max: '100' }
  ]);

  // Mode 2: General %
  const [genPercent, setGenPercent] = useState('25');
  const [genOfNumber, setGenOfNumber] = useState('480');
  const [numIsWhat, setNumIsWhat] = useState('120');
  const [ofTotal, setOfTotal] = useState('600');

  // Mode 3: % Change
  const [initialVal, setInitialVal] = useState('75');
  const [finalVal, setFinalVal] = useState('90');

  // Mode 4: Target Goal
  const [targetCurrMarks, setTargetCurrMarks] = useState('320');
  const [targetCurrMax, setTargetCurrMax] = useState('400');
  const [targetGoalPerc, setTargetGoalPerc] = useState('85');
  const [targetRemMax, setTargetRemMax] = useState('200');

  const addSubject = () => {
    const nextId = subjects.length ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
    setSubjects([...subjects, { id: nextId, name: `Subject ${subjects.length + 1}`, obtained: '', max: '100' }]);
  };

  const removeSubject = (id) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleReset = () => {
    setTotalObtained('');
    setTotalMaximum('500');
    setSubjects([
      { id: 1, name: 'Subject 1', obtained: '', max: '100' },
      { id: 2, name: 'Subject 2', obtained: '', max: '100' }
    ]);
  };

  // Exam result calculation
  const getExamResult = () => {
    if (examType === 'total') {
      const obt = parseFloat(totalObtained);
      const max = parseFloat(totalMaximum);
      if (!isNaN(obt) && !isNaN(max) && max > 0) {
        const perc = (obt / max) * 100;
        return { obtained: obt, maximum: max, percentage: parseFloat(perc.toFixed(2)) };
      }
      return { obtained: 0, maximum: 0, percentage: 0 };
    } else {
      let sumObt = 0;
      let sumMax = 0;
      subjects.forEach(s => {
        const o = parseFloat(s.obtained);
        const m = parseFloat(s.max);
        if (!isNaN(o) && !isNaN(m) && m > 0) {
          sumObt += o;
          sumMax += m;
        }
      });
      const perc = sumMax > 0 ? (sumObt / sumMax) * 100 : 0;
      return { obtained: sumObt, maximum: sumMax, percentage: parseFloat(perc.toFixed(2)) };
    }
  };

  const examResult = getExamResult();

  const copyExamSummary = () => {
    const text = `Exam Marks Result:\nMarks: ${examResult.obtained} / ${examResult.maximum}\nPercentage: ${examResult.percentage}%\nCalculated at: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      toolId="percentage-calculator"
      title="Student Percentage Calculator"
      subtitle="Calculate exam marks percentages, target exam requirements, and percentage differences easily."
      icon={Percent}
      colorClass="tool-icon-emerald"
      badge="Essential"
      onReset={handleReset}
      seoTitle="Exam Percentage Calculator for Students | Student Utility Hub"
      seoDescription="Calculate student exam marks percentage, subject-wise totals, percentage increases, and target marks needed in finals."
      methodology={
        <div>
          <p>The standard percentage formula calculates a ratio out of 100:</p>
          <div className="formula-card">
            Percentage (%) = (Marks Obtained ÷ Total Maximum Marks) × 100
          </div>
          <p>
            For percentage increase or decrease:
          </p>
          <div className="formula-card">
            Percentage Change (%) = ((Final Value − Initial Value) ÷ Initial Value) × 100
          </div>
        </div>
      }
      faqs={[
        {
          q: 'How do I calculate percentage from 5 or 6 subjects?',
          a: 'Switch to the "Subject-by-Subject" tab, enter marks for each individual subject, and our calculator will aggregate total marks and percentage automatically.'
        },
        {
          q: 'What is considered a distinction percentage?',
          a: 'In most universities and boards, 75% and above is classified as Distinction, 60% to 74.9% as First Class, and 50% to 59.9% as Second Class.'
        }
      ]}
    >
      {/* Mode Tabs */}
      <div className="segmented-tabs" style={{ maxWidth: '680px', margin: '0 auto 2rem' }}>
        <button
          className={`segmented-tab-btn ${activeTab === 'exam' ? 'active' : ''}`}
          onClick={() => setActiveTab('exam')}
        >
          Exam Marks
        </button>
        <button
          className={`segmented-tab-btn ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          General %
        </button>
        <button
          className={`segmented-tab-btn ${activeTab === 'change' ? 'active' : ''}`}
          onClick={() => setActiveTab('change')}
        >
          % Increase / Decrease
        </button>
        <button
          className={`segmented-tab-btn ${activeTab === 'target' ? 'active' : ''}`}
          onClick={() => setActiveTab('target')}
        >
          Target Finals Goal
        </button>
      </div>

      {activeTab === 'exam' && (
        <div className="tool-workspace two-col">
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <div className="card-title">
                <Calculator size={18} color="var(--primary-600)" />
                <span>Input Exam Marks</span>
              </div>
              <div className="filter-pills">
                <button
                  className={`filter-pill ${examType === 'total' ? 'active' : ''}`}
                  onClick={() => setExamType('total')}
                  style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                >
                  Aggregate
                </button>
                <button
                  className={`filter-pill ${examType === 'subjects' ? 'active' : ''}`}
                  onClick={() => setExamType('subjects')}
                  style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}
                >
                  By Subject
                </button>
              </div>
            </div>

            {examType === 'total' ? (
              <div>
                <div className="form-group">
                  <label className="form-label">Total Marks Obtained</label>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    className="form-input"
                    value={totalObtained}
                    onChange={(e) => setTotalObtained(e.target.value)}
                    placeholder="e.g. 465"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Maximum Total Marks</label>
                  <input
                    type="number"
                    step="any"
                    min="1"
                    className="form-input"
                    value={totalMaximum}
                    onChange={(e) => setTotalMaximum(e.target.value)}
                    placeholder="e.g. 500"
                  />
                </div>
              </div>
            ) : (
              <div>
                <div className="calc-table-container">
                  <table className="calc-table">
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Obtained</th>
                        <th>Max</th>
                        <th style={{ width: '40px' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjects.map((sub, idx) => (
                        <tr key={sub.id}>
                          <td>
                            <input
                              type="text"
                              className="form-input"
                              value={sub.name}
                              onChange={(e) => updateSubject(sub.id, 'name', e.target.value)}
                              placeholder={`Subject ${idx + 1}`}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-input"
                              value={sub.obtained}
                              onChange={(e) => updateSubject(sub.id, 'obtained', e.target.value)}
                              placeholder="Score"
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-input"
                              value={sub.max}
                              onChange={(e) => updateSubject(sub.id, 'max', e.target.value)}
                              placeholder="100"
                            />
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
                      ))}
                    </tbody>
                  </table>
                </div>
                <button onClick={addSubject} className="btn btn-secondary btn-sm" style={{ marginTop: '0.5rem' }}>
                  <Plus size={14} />
                  <span>Add Subject</span>
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="result-box primary-theme">
              <div className="result-label">Exam Percentage</div>
              <div className="result-value-large" style={{ color: 'var(--primary-700)' }}>
                {examResult.percentage.toFixed(2)}%
              </div>
              <div 
                className="result-subtext"
                style={{ 
                  color: examResult.percentage >= 75 ? '#059669' : examResult.percentage >= 60 ? '#2563eb' : '#d97706',
                  fontWeight: 700,
                  background: 'white',
                  display: 'inline-block',
                  padding: '0.3rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {examResult.percentage >= 75 ? 'First Class with Distinction 🏆' : examResult.percentage >= 60 ? 'First Division / Class 📘' : examResult.percentage >= 50 ? 'Second Division' : 'Passing Grade'}
              </div>

              {/* Progress visual bar */}
              <div style={{ width: '100%', height: '10px', background: 'var(--slate-200)', borderRadius: '999px', overflow: 'hidden', margin: '1.25rem 0 0.5rem' }}>
                <div 
                  style={{ 
                    height: '100%', 
                    width: `${Math.min(100, Math.max(0, examResult.percentage))}%`, 
                    background: 'linear-gradient(90deg, var(--primary-500), var(--primary-700))',
                    borderRadius: '999px',
                    transition: 'width 0.4s ease'
                  }} 
                />
              </div>

              <div className="result-stats-grid">
                <div className="result-stat-card">
                  <div className="label">Total Marks</div>
                  <div className="val">{examResult.obtained} / {examResult.maximum}</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Equivalent CGPA</div>
                  <div className="val">{(examResult.percentage / 9.5).toFixed(2)}</div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <button onClick={copyExamSummary} className="btn btn-primary" style={{ width: '100%' }}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Copied to Clipboard!' : 'Copy Result'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'general' && (
        <div className="tool-workspace two-col">
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1rem' }}>
              <span>What is X% of Y?</span>
            </h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Percentage (%)</label>
                <input
                  type="number"
                  className="form-input"
                  value={genPercent}
                  onChange={(e) => setGenPercent(e.target.value)}
                  placeholder="e.g. 25"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Of Number (Y)</label>
                <input
                  type="number"
                  className="form-input"
                  value={genOfNumber}
                  onChange={(e) => setGenOfNumber(e.target.value)}
                  placeholder="e.g. 480"
                />
              </div>
            </div>
            <div className="result-box primary-theme" style={{ marginTop: '1rem' }}>
              <div className="result-label">Result</div>
              <div className="result-value-large" style={{ color: 'var(--primary-700)' }}>
                {(() => {
                  const p = parseFloat(genPercent);
                  const n = parseFloat(genOfNumber);
                  return (!isNaN(p) && !isNaN(n)) ? ((p / 100) * n).toLocaleString(undefined, { maximumFractionDigits: 4 }) : '0';
                })()}
              </div>
              <div className="result-subtext">{genPercent}% of {genOfNumber}</div>
            </div>
          </div>

          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1rem' }}>
              <span>X is What % of Y?</span>
            </h3>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Number (X)</label>
                <input
                  type="number"
                  className="form-input"
                  value={numIsWhat}
                  onChange={(e) => setNumIsWhat(e.target.value)}
                  placeholder="e.g. 120"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Total (Y)</label>
                <input
                  type="number"
                  className="form-input"
                  value={ofTotal}
                  onChange={(e) => setOfTotal(e.target.value)}
                  placeholder="e.g. 600"
                />
              </div>
            </div>
            <div className="result-box" style={{ marginTop: '1rem' }}>
              <div className="result-label">Result</div>
              <div className="result-value-large" style={{ color: 'var(--success-700)' }}>
                {(() => {
                  const x = parseFloat(numIsWhat);
                  const y = parseFloat(ofTotal);
                  return (!isNaN(x) && !isNaN(y) && y !== 0) ? ((x / y) * 100).toFixed(2) + '%' : '0.00%';
                })()}
              </div>
              <div className="result-subtext">{numIsWhat} is proportion of {ofTotal}</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'change' && (
        <div className="tool-workspace two-col">
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <TrendingUp size={20} color="var(--primary-600)" />
              <span>Percentage Increase or Decrease</span>
            </h3>
            <div className="form-group">
              <label className="form-label">Initial Value (Before)</label>
              <input
                type="number"
                step="any"
                className="form-input"
                value={initialVal}
                onChange={(e) => setInitialVal(e.target.value)}
                placeholder="e.g. 75"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Final Value (After)</label>
              <input
                type="number"
                step="any"
                className="form-input"
                value={finalVal}
                onChange={(e) => setFinalVal(e.target.value)}
                placeholder="e.g. 90"
              />
            </div>
          </div>

          <div>
            {(() => {
              const init = parseFloat(initialVal);
              const fin = parseFloat(finalVal);
              if (isNaN(init) || isNaN(fin) || init === 0) {
                return (
                  <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    Enter initial and final values to calculate percentage change.
                  </div>
                );
              }
              const diff = fin - init;
              const percChange = (diff / Math.abs(init)) * 100;
              const isIncrease = diff >= 0;

              return (
                <div className={`result-box ${isIncrease ? 'primary-theme' : 'warning-theme'}`}>
                  <div className="result-label">
                    {isIncrease ? 'Percentage Increase' : 'Percentage Decrease'}
                  </div>
                  <div className="result-value-large" style={{ color: isIncrease ? 'var(--primary-700)' : '#d97706' }}>
                    {isIncrease ? '+' : ''}{percChange.toFixed(2)}%
                  </div>
                  <div className="result-subtext">
                    Absolute change: {diff >= 0 ? `+${diff}` : `${diff}`} points
                  </div>

                  <div className="result-stats-grid" style={{ marginTop: '1.5rem' }}>
                    <div className="result-stat-card">
                      <div className="label">Start Value</div>
                      <div className="val">{init}</div>
                    </div>
                    <div className="result-stat-card">
                      <div className="label">End Value</div>
                      <div className="val">{fin}</div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {activeTab === 'target' && (
        <div className="tool-workspace two-col">
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <Target size={20} color="var(--primary-600)" />
              <span>Target Finals Exam Goal</span>
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--slate-600)', marginBottom: '1rem' }}>
              Find out how many marks you must score in final exams/internals to attain your targeted aggregate percentage.
            </p>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Current Marks Scored</label>
                <input
                  type="number"
                  className="form-input"
                  value={targetCurrMarks}
                  onChange={(e) => setTargetCurrMarks(e.target.value)}
                  placeholder="e.g. 320"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Current Max Marks</label>
                <input
                  type="number"
                  className="form-input"
                  value={targetCurrMax}
                  onChange={(e) => setTargetCurrMax(e.target.value)}
                  placeholder="e.g. 400"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Target Goal Percentage (%)</label>
                <input
                  type="number"
                  className="form-input"
                  value={targetGoalPerc}
                  onChange={(e) => setTargetGoalPerc(e.target.value)}
                  placeholder="e.g. 85"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Remaining Exam Max Marks</label>
                <input
                  type="number"
                  className="form-input"
                  value={targetRemMax}
                  onChange={(e) => setTargetRemMax(e.target.value)}
                  placeholder="e.g. 200"
                />
              </div>
            </div>
          </div>

          <div>
            {(() => {
              const curScored = parseFloat(targetCurrMarks);
              const curMax = parseFloat(targetCurrMax);
              const goalPerc = parseFloat(targetGoalPerc);
              const remMax = parseFloat(targetRemMax);

              if (isNaN(curScored) || isNaN(curMax) || isNaN(goalPerc) || isNaN(remMax) || remMax <= 0) {
                return (
                  <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    Fill in valid exam numbers to plan required marks.
                  </div>
                );
              }

              const totalMax = curMax + remMax;
              const requiredTotal = (goalPerc / 100) * totalMax;
              const requiredRem = requiredTotal - curScored;
              const reqPercInRem = (requiredRem / remMax) * 100;

              return (
                <div className={`result-box ${requiredRem > remMax ? 'danger-theme' : 'primary-theme'}`}>
                  <div className="result-label">Marks Needed in Remaining Papers</div>
                  <div className="result-value-large">
                    {Math.max(0, parseFloat(requiredRem.toFixed(1)))}
                    <span style={{ fontSize: '1.4rem', color: 'var(--slate-500)' }}> / {remMax}</span>
                  </div>

                  <div className="result-subtext">
                    You need <strong>{reqPercInRem.toFixed(1)}%</strong> in the upcoming papers.
                  </div>

                  {requiredRem > remMax && (
                    <div style={{ color: 'var(--danger-600)', fontWeight: 700, fontSize: '0.85rem', marginTop: '0.5rem' }}>
                      ⚠️ Even with 100% in remaining exams, maximum possible is {(((curScored + remMax) / totalMax) * 100).toFixed(1)}%.
                    </div>
                  )}

                  <div className="result-stats-grid" style={{ marginTop: '1.5rem' }}>
                    <div className="result-stat-card">
                      <div className="label">Total Syllabus Max</div>
                      <div className="val">{totalMax} marks</div>
                    </div>
                    <div className="result-stat-card">
                      <div className="label">Current %</div>
                      <div className="val">{((curScored / curMax) * 100).toFixed(1)}%</div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
