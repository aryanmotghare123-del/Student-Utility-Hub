import React, { useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { 
  QrCode, 
  Download, 
  Copy, 
  Check, 
  Wifi, 
  Link as LinkIcon, 
  FileText, 
  Mail, 
  Phone, 
  User, 
  Palette
} from 'lucide-react';
import ToolLayout from '../components/ToolLayout';

export default function QrCodeGenerator() {
  const [qrType, setQrType] = useState('url'); // 'url', 'text', 'wifi', 'email', 'phone', 'vcard'
  
  // Input fields
  const [urlInput, setUrlInput] = useState('https://studentutilityhub.com');
  const [textInput, setTextInput] = useState('Student Utility Hub - Free College Tools');
  
  // Wifi
  const [wifiSsid, setWifiSsid] = useState('Campus_Wi-Fi_Student');
  const [wifiPassword, setWifiPassword] = useState('CampusConnect2026');
  const [wifiEncryption, setWifiEncryption] = useState('WPA');
  const [wifiHidden, setWifiHidden] = useState(false);

  // Email
  const [emailTo, setEmailTo] = useState('admissions@university.edu');
  const [emailSubject, setEmailSubject] = useState('Query regarding Semester Course Registration');
  const [emailBody, setEmailBody] = useState('Hello,\nI would like to inquire about course enrollment.');

  // Phone
  const [phoneNumber, setPhoneNumber] = useState('+1234567890');

  // vCard
  const [vcardName, setVcardName] = useState('Aryan Student');
  const [vcardEmail, setVcardEmail] = useState('aryan@student.edu');
  const [vcardPhone, setVcardPhone] = useState('+1234567890');
  const [vcardOrg, setVcardOrg] = useState('Computer Science Dept.');
  const [vcardUrl, setVcardUrl] = useState('https://github.com/aryan');

  // Customization
  const [fgColor, setFgColor] = useState('#0f172a');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const [level, setLevel] = useState('M'); // L, M, Q, H
  const [includeMargin, setIncludeMargin] = useState(true);

  const [copied, setCopied] = useState(false);

  // Generate payload string
  const getQrPayload = () => {
    switch (qrType) {
      case 'url':
        return urlInput.trim() || 'https://';
      case 'text':
        return textInput || ' ';
      case 'wifi':
        return `WIFI:T:${wifiEncryption};S:${wifiSsid};P:${wifiPassword};H:${wifiHidden ? 'true' : 'false'};;`;
      case 'email':
        return `mailto:${emailTo}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      case 'phone':
        return `tel:${phoneNumber}`;
      case 'vcard':
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcardName}\nORG:${vcardOrg}\nTEL:${vcardPhone}\nEMAIL:${vcardEmail}\nURL:${vcardUrl}\nEND:VCARD`;
      default:
        return 'https://studentutilityhub.com';
    }
  };

  const payload = getQrPayload();

  const downloadPNG = () => {
    const canvas = document.getElementById('qr-canvas-element');
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `student-hub-qr-${qrType}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const downloadSVG = () => {
    const svg = document.getElementById('qr-svg-element');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `student-hub-qr-${qrType}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setUrlInput('https://studentutilityhub.com');
    setFgColor('#0f172a');
    setBgColor('#ffffff');
    setSize(256);
    setIncludeMargin(true);
  };

  return (
    <ToolLayout
      toolId="qr-generator"
      title="Student QR Code Generator"
      subtitle="Create free, customizable QR codes for links, Wi-Fi connections, contact cards, and text notes."
      icon={QrCode}
      colorClass="tool-icon-amber"
      badge="Utility"
      onReset={handleReset}
      seoTitle="Free QR Code Generator for Students & Campus | Student Utility Hub"
      seoDescription="Generate high resolution QR codes for URLs, Wi-Fi networks, student vCards, emails, and PDFs with custom colors and instant PNG/SVG download."
      methodology={
        <div>
          <p>
            Quick Response (QR) codes are 2D optical barcodes that store structured alphanumeric payloads, readable by any smartphone camera.
          </p>
          <ul>
            <li><strong>Wi-Fi QRs:</strong> Allow roommates and project teammates to scan and connect without manually typing long passwords.</li>
            <li><strong>vCard QRs:</strong> Embed your contact details directly on your student ID, resume, or presentation slides.</li>
            <li><strong>Error Correction Level:</strong> High (H) allows up to 30% damage/obscuration while remaining scannable.</li>
          </ul>
        </div>
      }
      faqs={[
        {
          q: 'Do generated QR codes ever expire?',
          a: 'No! These are static QR codes generated directly inside your browser. They contain raw data and will work forever without relying on any external server.'
        },
        {
          q: 'Can I download the QR code in vector SVG format?',
          a: 'Yes, we provide both high-resolution PNG for digital use and scalable SVG for print posters, presentations, and project banners.'
        }
      ]}
    >
      {/* QR Type Selection Pills */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
        {[
          { id: 'url', label: 'URL / Link', icon: LinkIcon },
          { id: 'wifi', label: 'Wi-Fi Network', icon: Wifi },
          { id: 'text', label: 'Plain Text', icon: FileText },
          { id: 'email', label: 'Email', icon: Mail },
          { id: 'phone', label: 'Phone Number', icon: Phone },
          { id: 'vcard', label: 'Student vCard', icon: User }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setQrType(item.id)}
              className={`filter-pill ${qrType === item.id ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Icon size={14} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="tool-workspace two-col">
        {/* Left Column: Input Details & Customization */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h2 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <span>1. Enter Content</span>
            </h2>

            {qrType === 'url' && (
              <div className="form-group">
                <label className="form-label">Website or Document URL</label>
                <input
                  type="url"
                  className="form-input"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.edu/project.pdf"
                />
              </div>
            )}

            {qrType === 'text' && (
              <div className="form-group">
                <label className="form-label">Plain Text / Notes</label>
                <textarea
                  className="form-textarea"
                  rows={4}
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Enter project notes, timetable, or info..."
                />
              </div>
            )}

            {qrType === 'wifi' && (
              <div>
                <div className="form-group">
                  <label className="form-label">Network Name (SSID)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={wifiSsid}
                    onChange={(e) => setWifiSsid(e.target.value)}
                    placeholder="Hostel_WiFi"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Wi-Fi Password</label>
                  <input
                    type="text"
                    className="form-input"
                    value={wifiPassword}
                    onChange={(e) => setWifiPassword(e.target.value)}
                    placeholder="Password"
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Security Type</label>
                    <select
                      className="form-select"
                      value={wifiEncryption}
                      onChange={(e) => setWifiEncryption(e.target.value)}
                    >
                      <option value="WPA">WPA / WPA2 / WPA3</option>
                      <option value="WEP">WEP</option>
                      <option value="nopass">None (Open Network)</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ display: 'flex', alignItems: 'center', marginTop: '1.75rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                      <input
                        type="checkbox"
                        checked={wifiHidden}
                        onChange={(e) => setWifiHidden(e.target.checked)}
                      />
                      <span>Hidden SSID</span>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {qrType === 'email' && (
              <div>
                <div className="form-group">
                  <label className="form-label">Recipient Email</label>
                  <input
                    type="email"
                    className="form-input"
                    value={emailTo}
                    onChange={(e) => setEmailTo(e.target.value)}
                    placeholder="professor@university.edu"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Subject Line</label>
                  <input
                    type="text"
                    className="form-input"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder="Assignment Submission"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Message Body</label>
                  <textarea
                    className="form-textarea"
                    rows={3}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder="Dear Professor..."
                  />
                </div>
              </div>
            )}

            {qrType === 'phone' && (
              <div className="form-group">
                <label className="form-label">Phone / WhatsApp Number (with Country Code)</label>
                <input
                  type="tel"
                  className="form-input"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            )}

            {qrType === 'vcard' && (
              <div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={vcardName}
                      onChange={(e) => setVcardName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      className="form-input"
                      value={vcardPhone}
                      onChange={(e) => setVcardPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-input"
                      value={vcardEmail}
                      onChange={(e) => setVcardEmail(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">College / Organization</label>
                    <input
                      type="text"
                      className="form-input"
                      value={vcardOrg}
                      onChange={(e) => setVcardOrg(e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Website / Portfolio URL</label>
                  <input
                    type="url"
                    className="form-input"
                    value={vcardUrl}
                    onChange={(e) => setVcardUrl(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Customization Options */}
          <div className="card">
            <h3 className="card-title" style={{ marginBottom: '1.25rem' }}>
              <Palette size={18} color="var(--primary-600)" />
              <span>2. Style & Colors</span>
            </h3>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">QR Code Color</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="color"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    style={{ width: '42px', height: '42px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                  />
                  <input
                    type="text"
                    className="form-input"
                    value={fgColor}
                    onChange={(e) => setFgColor(e.target.value)}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Background Color</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    style={{ width: '42px', height: '42px', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                  />
                  <input
                    type="text"
                    className="form-input"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Error Correction Level</label>
                <select
                  className="form-select"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option value="L">Low (7% recovery)</option>
                  <option value="M">Medium (15% recovery)</option>
                  <option value="Q">Quartile (25% recovery)</option>
                  <option value="H">High (30% recovery - Recommended for printing)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Output Size: {size}px</label>
                <input
                  type="range"
                  min="128"
                  max="512"
                  step="32"
                  value={size}
                  onChange={(e) => setSize(parseInt(e.target.value, 10))}
                  style={{ width: '100%', accentColor: 'var(--primary-600)', marginTop: '0.5rem' }}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '0.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem' }}>
                <input
                  type="checkbox"
                  checked={includeMargin}
                  onChange={(e) => setIncludeMargin(e.target.checked)}
                />
                <span>Include Quiet Zone Margin (recommended)</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Live QR Preview & Export */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <div className="card" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
            <span className="tool-badge badge-popular" style={{ marginBottom: '1rem' }}>Live QR Preview</span>

            <div 
              style={{
                background: bgColor,
                padding: '1.5rem',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: '1.5rem'
              }}
            >
              {/* Visible Canvas for PNG export */}
              <QRCodeCanvas
                id="qr-canvas-element"
                value={payload}
                size={Math.min(260, size)}
                fgColor={fgColor}
                bgColor={bgColor}
                level={level}
                includeMargin={includeMargin}
              />

              {/* Hidden SVG for vector export */}
              <div style={{ display: 'none' }}>
                <QRCodeSVG
                  id="qr-svg-element"
                  value={payload}
                  size={size}
                  fgColor={fgColor}
                  bgColor={bgColor}
                  level={level}
                  includeMargin={includeMargin}
                />
              </div>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <button onClick={downloadPNG} className="btn btn-primary">
                  <Download size={16} />
                  <span>Download PNG</span>
                </button>
                <button onClick={downloadSVG} className="btn btn-secondary">
                  <Download size={16} />
                  <span>Download SVG</span>
                </button>
              </div>

              <button onClick={handleCopyLink} className="btn btn-outline-primary" style={{ width: '100%' }}>
                {copied ? <Check size={16} color="var(--success-500)" /> : <Copy size={16} />}
                <span>{copied ? 'Payload Copied!' : 'Copy Raw QR Data'}</span>
              </button>
            </div>

            <div style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--slate-400)', maxWidth: '280px', wordBreak: 'break-all' }}>
              <strong>Encoded Payload:</strong> {payload.length > 50 ? payload.substring(0, 50) + '...' : payload}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
