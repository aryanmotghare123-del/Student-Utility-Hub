import React, { useState, useMemo } from 'react';
import { Clock, Calendar, Gift, Copy, Check } from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function AgeCalculator() {
  const [dob, setDob] = useState('2004-05-15');
  const [asOfDate, setAsOfDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [copied, setCopied] = useState(false);

  // Calculate detailed age metrics
  const ageData = useMemo(() => {
    if (!dob || !asOfDate) return null;

    const birth = new Date(dob);
    const target = new Date(asOfDate);

    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
      return null;
    }

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    // Total units
    const diffMs = target.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    // Next Birthday Countdown
    const nextBdayYear = target.getFullYear();
    let nextBday = new Date(nextBdayYear, birth.getMonth(), birth.getDate());
    if (nextBday < target) {
      nextBday = new Date(nextBdayYear + 1, birth.getMonth(), birth.getDate());
    }
    const daysToNextBday = Math.ceil((nextBday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24));
    const nextBdayDayOfWeek = nextBday.toLocaleDateString('en-US', { weekday: 'long' });

    // Western Zodiac
    const getZodiac = (m, d) => {
      const month = m + 1;
      if ((month === 3 && d >= 21) || (month === 4 && d <= 19)) return { name: 'Aries ♈', trait: 'Courageous & Energetic' };
      if ((month === 4 && d >= 20) || (month === 5 && d <= 20)) return { name: 'Taurus ♉', trait: 'Reliable & Patient' };
      if ((month === 5 && d >= 21) || (month === 6 && d <= 20)) return { name: 'Gemini ♊', trait: 'Adaptable & Curious' };
      if ((month === 6 && d >= 21) || (month === 7 && d <= 22)) return { name: 'Cancer ♋', trait: 'Intuitive & Protective' };
      if ((month === 7 && d >= 23) || (month === 8 && d <= 22)) return { name: 'Leo ♌', trait: 'Generous & Charismatic' };
      if ((month === 8 && d >= 23) || (month === 9 && d <= 22)) return { name: 'Virgo ♍', trait: 'Analytical & Practical' };
      if ((month === 9 && d >= 23) || (month === 10 && d <= 22)) return { name: 'Libra ♎', trait: 'Harmonious & Diplomatic' };
      if ((month === 10 && d >= 23) || (month === 11 && d <= 21)) return { name: 'Scorpio ♏', trait: 'Passionate & Resourceful' };
      if ((month === 11 && d >= 22) || (month === 12 && d <= 21)) return { name: 'Sagittarius ♐', trait: 'Optimistic & Adventurous' };
      if ((month === 12 && d >= 22) || (month === 1 && d <= 19)) return { name: 'Capricorn ♑', trait: 'Disciplined & Ambitious' };
      if ((month === 1 && d >= 20) || (month === 2 && d <= 18)) return { name: 'Aquarius ♒', trait: 'Innovative & Visionary' };
      return { name: 'Pisces ♓', trait: 'Compassionate & Artistic' };
    };

    // Chinese Zodiac
    const chineseZodiacs = ['Rat 🐀', 'Ox 🐂', 'Tiger 🐅', 'Rabbit 🐇', 'Dragon 🐉', 'Snake 🐍', 'Horse 🐎', 'Goat 🐐', 'Monkey 🐒', 'Rooster 🐓', 'Dog 🐕', 'Pig 🐖'];
    const chineseZodiac = chineseZodiacs[(birth.getFullYear() - 4) % 12];

    // Generation
    let generation = 'Gen Z';
    const birthYear = birth.getFullYear();
    if (birthYear >= 2013) generation = 'Gen Alpha';
    else if (birthYear >= 1997) generation = 'Gen Z (Zoomers)';
    else if (birthYear >= 1981) generation = 'Millennial (Gen Y)';
    else if (birthYear >= 1965) generation = 'Gen X';
    else generation = 'Baby Boomers';

    const isBirthdayToday = daysToNextBday === 0 || (birth.getMonth() === target.getMonth() && birth.getDate() === target.getDate());

    return {
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      daysToNextBday,
      nextBdayDayOfWeek,
      zodiac: getZodiac(birth.getMonth(), birth.getDate()),
      chineseZodiac,
      generation,
      isBirthdayToday
    };
  }, [dob, asOfDate]);

  const handleReset = () => {
    setDob('2004-01-01');
    setAsOfDate(new Date().toISOString().split('T')[0]);
  };

  const copySummary = () => {
    if (!ageData) return;
    const text = `Age Report - Student Utility Hub\nExact Age: ${ageData.years} Years, ${ageData.months} Months, ${ageData.days} Days\nTotal Days Lived: ${ageData.totalDays.toLocaleString()}\nNext Birthday: ${ageData.daysToNextBday} days away (${ageData.nextBdayDayOfWeek})\nZodiac: ${ageData.zodiac.name}\nCalculated at: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <ToolLayout
      toolId="age-calculator"
      title="Exact Age & Birthday Calculator"
      subtitle="Calculate your precise age in years, months, and days, plus explore next birthday countdowns and milestones."
      icon={Clock}
      colorClass="tool-icon-violet"
      badge="Utility"
      onReset={handleReset}
      seoTitle="Exact Age Calculator Online - Years, Months, Days | Student Utility Hub"
      seoDescription="Free accurate age calculator for students, eligibility checks, exam forms, and birthday countdowns."
      methodology={
        <div>
          <p>
            The Exact Age Calculator computes the elapsed duration between your Date of Birth and a target date, accurately handling leap years and varying days per month.
          </p>
          <div className="formula-card">
            Age = Target Date (Year/Month/Day) − Birth Date (Year/Month/Day)
          </div>
        </div>
      }
      faqs={[
        {
          q: 'Why do leap years matter in age calculation?',
          a: 'A leap year has 366 days instead of 365. This calculator precisely accounts for leap days (February 29) across all intervening years.'
        },
        {
          q: 'Can I calculate age for competitive exam eligibility?',
          a: 'Yes, change the "Age at Date" field to the cutoff date specified in your exam notification (e.g. UPSC, GATE, GRE cutoff).'
        }
      ]}
    >
      <div className="tool-workspace two-col">
        {/* Left Inputs */}
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '1.25rem' }}>
            <Calendar size={20} color="var(--primary-600)" />
            <span>Select Dates</span>
          </h2>

          <div className="form-group">
            <label className="form-label">Date of Birth (DOB)</label>
            <input
              type="date"
              className="form-input"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              max={asOfDate}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Age at the Date of</label>
            <input
              type="date"
              className="form-input"
              value={asOfDate}
              onChange={(e) => setAsOfDate(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button 
                type="button" 
                className="btn btn-secondary btn-sm"
                onClick={() => setAsOfDate(new Date().toISOString().split('T')[0])}
                style={{ fontSize: '0.75rem' }}
              >
                Set to Today
              </button>
            </div>
          </div>
        </div>

        {/* Right Output */}
        <div>
          {ageData ? (
            <div className="result-box primary-theme">
              {ageData.isBirthdayToday && (
                <div style={{ background: '#fef08a', color: '#854d0e', padding: '0.35rem 1rem', borderRadius: 'var(--radius-full)', fontWeight: 800, fontSize: '0.85rem', display: 'inline-block', marginBottom: '0.75rem' }}>
                  🎉 Happy Birthday! Wishing you great success! 🎂
                </div>
              )}

              <div className="result-label">Your Exact Age</div>
              <div className="result-value-large" style={{ color: 'var(--primary-700)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)' }}>
                {ageData.years} <span style={{ fontSize: '1.2rem', color: 'var(--slate-500)', fontWeight: 600 }}>Years</span> {ageData.months} <span style={{ fontSize: '1.2rem', color: 'var(--slate-500)', fontWeight: 600 }}>Mo</span> {ageData.days} <span style={{ fontSize: '1.2rem', color: 'var(--slate-500)', fontWeight: 600 }}>Days</span>
              </div>

              {/* Next Birthday Banner */}
              <div style={{ background: 'white', borderRadius: 'var(--radius-md)', padding: '1rem', marginTop: '1.25rem', border: '1px solid rgba(0,0,0,0.06)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--navy-900)', fontSize: '0.95rem' }}>
                  <Gift size={18} color="#ec4899" />
                  <span>Next Birthday in: {ageData.daysToNextBday} Days ({ageData.nextBdayDayOfWeek})</span>
                </div>
              </div>

              {/* Stats Breakdown */}
              <div className="result-stats-grid">
                <div className="result-stat-card">
                  <div className="label">Total Months</div>
                  <div className="val">{ageData.totalMonths.toLocaleString()}</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Total Weeks</div>
                  <div className="val">{ageData.totalWeeks.toLocaleString()}</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Total Days</div>
                  <div className="val">{ageData.totalDays.toLocaleString()}</div>
                </div>
                <div className="result-stat-card">
                  <div className="label">Total Hours</div>
                  <div className="val">{ageData.totalHours.toLocaleString()}</div>
                </div>
              </div>

              {/* Fun Insights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.75rem', marginTop: '1rem', textAlign: 'left' }}>
                <div style={{ background: 'white', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-400)', fontWeight: 700, textTransform: 'uppercase' }}>Zodiac</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-900)' }}>{ageData.zodiac.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-500)' }}>{ageData.zodiac.trait}</div>
                </div>
                <div style={{ background: 'white', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-400)', fontWeight: 700, textTransform: 'uppercase' }}>Chinese Zodiac</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-900)' }}>{ageData.chineseZodiac}</div>
                </div>
                <div style={{ background: 'white', padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.05)' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--slate-400)', fontWeight: 700, textTransform: 'uppercase' }}>Generation</div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-900)' }}>{ageData.generation}</div>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <button onClick={copySummary} className="btn btn-primary" style={{ width: '100%' }}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copied ? 'Age Summary Copied!' : 'Copy Age Report'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--slate-500)' }}>
              Please select a valid Date of Birth prior to the target date.
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
