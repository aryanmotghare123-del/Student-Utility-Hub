import React, { useState, useMemo } from 'react';
import { 
  ArrowLeftRight, 
  Ruler, 
  Scale, 
  HardDrive, 
  Thermometer, 
  Gauge, 
  Clock, 
  Layers, 
  Copy, 
  Check, 
  Sparkles 
} from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

const UNIT_DEFINITIONS = {
  length: {
    name: 'Length & Distance',
    icon: Ruler,
    base: 'm',
    units: {
      m: { name: 'Meters (m)', factor: 1 },
      km: { name: 'Kilometers (km)', factor: 1000 },
      cm: { name: 'Centimeters (cm)', factor: 0.01 },
      mm: { name: 'Millimeters (mm)', factor: 0.001 },
      in: { name: 'Inches (in)', factor: 0.0254 },
      ft: { name: 'Feet (ft)', factor: 0.3048 },
      yd: { name: 'Yards (yd)', factor: 0.9144 },
      mi: { name: 'Miles (mi)', factor: 1609.344 },
      nmi: { name: 'Nautical Miles', factor: 1852 }
    }
  },
  mass: {
    name: 'Mass & Weight',
    icon: Scale,
    base: 'kg',
    units: {
      kg: { name: 'Kilograms (kg)', factor: 1 },
      g: { name: 'Grams (g)', factor: 0.001 },
      mg: { name: 'Milligrams (mg)', factor: 0.000001 },
      lb: { name: 'Pounds (lbs)', factor: 0.45359237 },
      oz: { name: 'Ounces (oz)', factor: 0.02834952 },
      ton: { name: 'Metric Tons (t)', factor: 1000 }
    }
  },
  storage: {
    name: 'Digital Data Storage',
    icon: HardDrive,
    base: 'B',
    units: {
      B: { name: 'Bytes (B)', factor: 1 },
      KB: { name: 'Kilobytes (KB)', factor: 1024 },
      MB: { name: 'Megabytes (MB)', factor: 1024 * 1024 },
      GB: { name: 'Gigabytes (GB)', factor: 1024 * 1024 * 1024 },
      TB: { name: 'Terabytes (TB)', factor: 1024 * 1024 * 1024 * 1024 },
      b: { name: 'Bits (b)', factor: 0.125 },
      Kb: { name: 'Kilobits (Kb)', factor: 128 },
      Mb: { name: 'Megabits (Mb)', factor: 131072 }
    }
  },
  temperature: {
    name: 'Temperature',
    icon: Thermometer,
    units: {
      C: { name: 'Celsius (°C)' },
      F: { name: 'Fahrenheit (°F)' },
      K: { name: 'Kelvin (K)' }
    }
  },
  speed: {
    name: 'Speed & Velocity',
    icon: Gauge,
    base: 'mps',
    units: {
      mps: { name: 'Meters per second (m/s)', factor: 1 },
      kph: { name: 'Kilometers per hour (km/h)', factor: 0.2777778 },
      mph: { name: 'Miles per hour (mph)', factor: 0.44704 },
      knot: { name: 'Knots (kn)', factor: 0.514444 },
      fps: { name: 'Feet per second (ft/s)', factor: 0.3048 }
    }
  },
  time: {
    name: 'Time Duration',
    icon: Clock,
    base: 's',
    units: {
      s: { name: 'Seconds (s)', factor: 1 },
      ms: { name: 'Milliseconds (ms)', factor: 0.001 },
      min: { name: 'Minutes (min)', factor: 60 },
      h: { name: 'Hours (h)', factor: 3600 },
      d: { name: 'Days (d)', factor: 86400 },
      w: { name: 'Weeks (w)', factor: 604800 },
      mo: { name: 'Months (30 days)', factor: 2592000 },
      y: { name: 'Years (365 days)', factor: 31536000 }
    }
  },
  area: {
    name: 'Area',
    icon: Layers,
    base: 'sqm',
    units: {
      sqm: { name: 'Square Meters (m²)', factor: 1 },
      sqkm: { name: 'Square Kilometers (km²)', factor: 1000000 },
      sqft: { name: 'Square Feet (ft²)', factor: 0.092903 },
      acre: { name: 'Acres (ac)', factor: 4046.8564 },
      hectare: { name: 'Hectares (ha)', factor: 10000 },
      sqyd: { name: 'Square Yards (yd²)', factor: 0.836127 }
    }
  }
};

export default function UnitConverter() {
  const [category, setCategory] = useState('length');
  const [inputValue, setInputValue] = useState('100');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('ft');
  const [precision, setPrecision] = useState(4);
  const [copiedKey, setCopiedKey] = useState(null);

  // Switch category defaults
  const handleCategoryChange = (newCat) => {
    setCategory(newCat);
    const catKeys = Object.keys(UNIT_DEFINITIONS[newCat].units);
    setFromUnit(catKeys[0]);
    setToUnit(catKeys[1] || catKeys[0]);
  };

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  // Convert Temperature
  const convertTemperature = (val, from, to) => {
    let celsius = 0;
    if (from === 'C') celsius = val;
    else if (from === 'F') celsius = (val - 32) * (5 / 9);
    else if (from === 'K') celsius = val - 273.15;

    if (to === 'C') return celsius;
    if (to === 'F') return (celsius * 9 / 5) + 32;
    if (to === 'K') return celsius + 273.15;
    return celsius;
  };

  // Generic conversion
  const convertValue = (val, from, to, cat) => {
    const num = parseFloat(val);
    if (isNaN(num)) return 0;

    if (cat === 'temperature') {
      return convertTemperature(num, from, to);
    }

    const catDef = UNIT_DEFINITIONS[cat];
    const fromFactor = catDef.units[from]?.factor || 1;
    const toFactor = catDef.units[to]?.factor || 1;

    // Convert to base, then to target
    const inBase = num * fromFactor;
    return inBase / toFactor;
  };

  const calculatedResult = useMemo(() => {
    return convertValue(inputValue, fromUnit, toUnit, category);
  }, [inputValue, fromUnit, toUnit, category]);

  const allCategoryConversions = useMemo(() => {
    const unitsObj = UNIT_DEFINITIONS[category].units;
    const list = [];
    Object.keys(unitsObj).forEach(uKey => {
      const conv = convertValue(inputValue, fromUnit, uKey, category);
      list.push({
        unitKey: uKey,
        name: unitsObj[uKey].name,
        value: conv
      });
    });
    return list;
  }, [inputValue, fromUnit, category]);

  const copyToClipboard = (text, key) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  const handleReset = () => {
    setInputValue('1');
    setPrecision(4);
  };

  return (
    <ToolLayout
      toolId="unit-converter"
      title="Student Multi-Unit Converter"
      subtitle="Convert measurements across 7 engineering and science categories with instant multi-unit tables."
      icon={ArrowLeftRight}
      colorClass="tool-icon-slate"
      badge="Utility"
      onReset={handleReset}
      seoTitle="Online Unit Converter for Science & Engineering Students | Student Utility Hub"
      seoDescription="Convert length, mass, digital data, temperature, speed, area, and time with high precision formulas and multi-unit breakdown."
      methodology={
        <div>
          <p>
            Standard SI base unit conversions utilize high-precision floating point ratios for accurate academic and engineering calculations.
          </p>
          <div className="formula-card">
            Target Value = (Input Value × Source Unit Factor) ÷ Target Unit Factor
          </div>
        </div>
      }
      faqs={[
        {
          q: 'Does the storage converter use binary (1024) or decimal (1000)?',
          a: 'Our digital storage converter uses the standard binary byte multiplier (1 KB = 1,024 Bytes; 1 MB = 1,024 KB), aligning with computer science coursework and operating system standards.'
        }
      ]}
    >
      {/* Category Selection Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
        {Object.keys(UNIT_DEFINITIONS).map((key) => {
          const cat = UNIT_DEFINITIONS[key];
          const Icon = cat.icon;
          return (
            <button
              key={key}
              onClick={() => handleCategoryChange(key)}
              className={`filter-pill ${category === key ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Icon size={14} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      <div className="tool-workspace two-col">
        {/* Left Inputs */}
        <div className="card">
          <h2 className="card-title" style={{ marginBottom: '1.25rem' }}>
            <span>Convert {UNIT_DEFINITIONS[category].name}</span>
          </h2>

          <div className="form-group">
            <label className="form-label">Input Value</label>
            <input
              type="number"
              step="any"
              className="form-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter amount..."
              style={{ fontSize: '1.1rem', fontWeight: 600 }}
            />
          </div>

          <div className="form-row" style={{ alignItems: 'flex-end' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">From Unit</label>
              <select
                className="form-select"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
              >
                {Object.keys(UNIT_DEFINITIONS[category].units).map((uKey) => (
                  <option key={uKey} value={uKey}>
                    {UNIT_DEFINITIONS[category].units[uKey].name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ paddingBottom: '1.25rem' }}>
              <button
                type="button"
                onClick={swapUnits}
                className="btn btn-secondary btn-icon-only"
                title="Swap Units"
              >
                <ArrowLeftRight size={18} />
              </button>
            </div>

            <div className="form-group" style={{ flex: 1 }}>
              <label className="form-label">To Unit</label>
              <select
                className="form-select"
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
              >
                {Object.keys(UNIT_DEFINITIONS[category].units).map((uKey) => (
                  <option key={uKey} value={uKey}>
                    {UNIT_DEFINITIONS[category].units[uKey].name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
              <label className="form-label">Precision Decimals: {precision}</label>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              value={precision}
              onChange={(e) => setPrecision(parseInt(e.target.value, 10))}
              style={{ width: '100%', accentColor: 'var(--primary-600)' }}
            />
          </div>
        </div>

        {/* Right Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="result-box primary-theme">
            <div className="result-label">Converted Output</div>
            <div 
              className="result-value-large" 
              style={{ 
                color: 'var(--primary-700)', 
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                wordBreak: 'break-word'
              }}
            >
              {calculatedResult.toLocaleString(undefined, { maximumFractionDigits: precision })}
            </div>
            <div className="result-subtext" style={{ fontSize: '1rem', fontWeight: 600 }}>
              {UNIT_DEFINITIONS[category].units[toUnit]?.name}
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <button 
                onClick={() => copyToClipboard(calculatedResult.toFixed(precision), 'main')} 
                className="btn btn-primary" 
                style={{ width: '100%' }}
              >
                {copiedKey === 'main' ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedKey === 'main' ? 'Copied Result!' : 'Copy Converted Value'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-unit Matrix Table */}
      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 className="card-title" style={{ marginBottom: '1rem' }}>
          <Sparkles size={18} color="var(--primary-600)" />
          <span>All {UNIT_DEFINITIONS[category].name} Conversions for {inputValue || 0} {UNIT_DEFINITIONS[category].units[fromUnit]?.name}</span>
        </h3>

        <div className="calc-table-container">
          <table className="calc-table">
            <thead>
              <tr>
                <th>Unit</th>
                <th>Converted Value</th>
                <th style={{ width: '100px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {allCategoryConversions.map((row) => (
                <tr key={row.unitKey} style={{ background: row.unitKey === toUnit ? 'var(--primary-50)' : 'transparent' }}>
                  <td style={{ fontWeight: 600 }}>{row.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', color: 'var(--navy-900)' }}>
                    {row.value.toLocaleString(undefined, { maximumFractionDigits: precision })}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      onClick={() => copyToClipboard(row.value.toFixed(precision), row.unitKey)}
                      className="btn btn-secondary btn-sm"
                      style={{ padding: '0.3rem 0.6rem' }}
                    >
                      {copiedKey === row.unitKey ? <Check size={13} color="var(--success-600)" /> : <Copy size={13} />}
                      <span>{copiedKey === row.unitKey ? 'Copied' : 'Copy'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ToolLayout>
  );
}
