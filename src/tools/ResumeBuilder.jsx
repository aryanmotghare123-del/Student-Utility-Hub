import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Printer, 
  Plus, 
  Trash2, 
  User, 
  GraduationCap, 
  Briefcase, 
  FolderGit2, 
  Award, 
  Sparkles, 
  Palette,
  RotateCcw,
  Mail,
  Phone,
  MapPin,
  Globe,
  Link as LinkIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import ToolLayout from '../components/ToolLayout';

const DEFAULT_RESUME_DATA = {
  personal: {
    fullName: 'Alex Morgan',
    jobTitle: 'Computer Science Undergraduate & Aspiring Software Engineer',
    email: 'alex.morgan@college.edu',
    phone: '+1 (555) 234-5678',
    location: 'Boston, MA',
    website: 'alexmorgan.dev',
    linkedin: 'linkedin.com/in/alexmorgan',
    github: 'github.com/alexmorgan'
  },
  summary: 'Motivated 3rd-year Computer Science student with strong foundations in Data Structures, Full-stack Web Development, and Cloud Computing. Passionate about solving real-world challenges through clean, maintainable code and active open-source contributions.',
  education: [
    {
      id: 1,
      institution: 'State University of Technology',
      degree: 'B.S. in Computer Science and Engineering',
      duration: '2023 - 2027 (Expected)',
      grade: 'CGPA: 8.92 / 10.0',
      location: 'Boston, MA'
    },
    {
      id: 2,
      institution: 'St. Xavier Senior High School',
      degree: 'High School Diploma (Science & Mathematics)',
      duration: '2021 - 2023',
      grade: 'Score: 94.5%',
      location: 'Boston, MA'
    }
  ],
  skills: {
    languages: 'JavaScript, TypeScript, Python, C++, Java, SQL, HTML5, CSS3',
    frameworks: 'React, Node.js, Express, Tailwind CSS, Vite, RESTful APIs',
    tools: 'Git, GitHub, VS Code, Docker, Postman, Linux, Vercel'
  },
  projects: [
    {
      id: 1,
      title: 'Student Utility Hub - Academic Toolkit',
      techStack: 'React, Vite, LocalStorage, Web APIs',
      link: 'studentutilityhub.com',
      bullets: [
        'Engineered an all-in-one suite of 8 academic calculators used by 5,000+ university peers.',
        'Implemented instant client-side GPA forecasting and ATS-compliant resume generator.',
        'Designed high-performance responsive UI achieving 100% Google Lighthouse score.'
      ]
    },
    {
      id: 2,
      title: 'Automated Campus Attendance Tracker',
      techStack: 'Python, OpenCV, SQLite',
      link: 'github.com/alexmorgan/attendance-cam',
      bullets: [
        'Developed automated face-recognition attendance pipeline processing 60+ students per minute.',
        'Reduced manual attendance roll-call duration by 85% during semester lab examinations.'
      ]
    }
  ],
  experience: [
    {
      id: 1,
      company: 'TechCorp Innovations',
      role: 'Frontend Engineering Intern',
      duration: 'Jun 2025 - Aug 2025',
      location: 'Remote',
      bullets: [
        'Collaborated in an agile team to build reusable React components for student portal dashboards.',
        'Refactored legacy state handlers, improving client bundle load times by 28%.'
      ]
    }
  ],
  certifications: [
    'AWS Certified Cloud Practitioner (2025)',
    'Meta Front-End Developer Professional Certificate (Coursera)',
    'Dean\'s Academic Honor List - Semester 1, 2, and 3'
  ]
};

export default function ResumeBuilder() {
  const [resume, setResume] = useState(() => {
    const saved = localStorage.getItem('suh_resume_draft');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* ignore invalid json */ }
    }
    return DEFAULT_RESUME_DATA;
  });

  const [activeTab, setActiveTab] = useState('personal'); // 'personal', 'summary', 'education', 'skills', 'projects', 'experience', 'certs'
  const [accentColor, setAccentColor] = useState('#2563eb');
  const [fontStyle, setFontStyle] = useState('sans'); // 'sans', 'serif'

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('suh_resume_draft', JSON.stringify(resume));
  }, [resume]);

  const handlePrint = () => {
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    window.print();
  };

  const handleLoadDemo = () => {
    setResume(DEFAULT_RESUME_DATA);
  };

  const handleClearAll = () => {
    setResume({
      personal: { fullName: '', jobTitle: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '' },
      summary: '',
      education: [],
      skills: { languages: '', frameworks: '', tools: '' },
      projects: [],
      experience: [],
      certifications: []
    });
  };

  // Education Helpers
  const addEducation = () => {
    const newId = Date.now();
    setResume({
      ...resume,
      education: [...resume.education, { id: newId, institution: '', degree: '', duration: '', grade: '', location: '' }]
    });
  };

  const updateEducation = (id, field, value) => {
    setResume({
      ...resume,
      education: resume.education.map(e => e.id === id ? { ...e, [field]: value } : e)
    });
  };

  const removeEducation = (id) => {
    setResume({
      ...resume,
      education: resume.education.filter(e => e.id !== id)
    });
  };

  // Project Helpers
  const addProject = () => {
    const newId = Date.now();
    setResume({
      ...resume,
      projects: [...resume.projects, { id: newId, title: '', techStack: '', link: '', bullets: [''] }]
    });
  };

  const updateProject = (id, field, value) => {
    setResume({
      ...resume,
      projects: resume.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    });
  };

  const removeProject = (id) => {
    setResume({
      ...resume,
      projects: resume.projects.filter(p => p.id !== id)
    });
  };

  // Experience Helpers
  const addExperience = () => {
    const newId = Date.now();
    setResume({
      ...resume,
      experience: [...resume.experience, { id: newId, company: '', role: '', duration: '', location: '', bullets: [''] }]
    });
  };

  const updateExperience = (id, field, value) => {
    setResume({
      ...resume,
      experience: resume.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    });
  };

  const removeExperience = (id) => {
    setResume({
      ...resume,
      experience: resume.experience.filter(exp => exp.id !== id)
    });
  };

  return (
    <ToolLayout
      toolId="resume-builder"
      title="ATS Student Resume Builder"
      subtitle="Create a clean, ATS-compliant single-page resume with live visual preview and instant 1-click PDF print."
      icon={FileText}
      colorClass="tool-icon-rose"
      badge="Career"
      seoTitle="Free Student Resume Builder - ATS Compliant PDF | Student Utility Hub"
      seoDescription="Build high-impact college student resumes with instant ATS layout, project highlights, live preview, and direct PDF download."
      methodology={
        <div>
          <p>
            An Applicant Tracking System (ATS) scans resumes for standard section headings, clear font hierarchy, and plain text keywords without complex tables or images.
          </p>
          <ul>
            <li><strong>Single Page Rule:</strong> College students and recent grads should keep resumes to 1 clean page.</li>
            <li><strong>Action Verbs:</strong> Begin bullet points with strong action verbs (e.g. <em>Engineered, Developed, Spearheaded</em>).</li>
            <li><strong>Quantifiable Impact:</strong> Highlight numbers and percentages (e.g. <em>"improved speed by 28%"</em>).</li>
          </ul>
        </div>
      }
      faqs={[
        {
          q: 'How do I download the resume as a PDF?',
          a: 'Click the "Print / Save PDF" button. In your browser print dialog, choose "Destination: Save as PDF", set margins to "Default", and save.'
        },
        {
          q: 'Is my data stored securely?',
          a: 'Yes, 100%! All your information stays stored locally in your browser\'s local storage. None of your resume content is sent to any external server.'
        }
      ]}
    >
      {/* Top Action Bar */}
      <div className="card no-print" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Palette size={16} color="var(--primary-600)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Theme Accent:</span>
            {['#2563eb', '#0f172a', '#059669', '#7c3aed', '#dc2626'].map(col => (
              <button
                key={col}
                type="button"
                onClick={() => setAccentColor(col)}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: col,
                  border: accentColor === col ? '2px solid #000' : '2px solid white',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Font:</span>
            <button
              className={`filter-pill ${fontStyle === 'sans' ? 'active' : ''}`}
              onClick={() => setFontStyle('sans')}
              style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
            >
              Modern Sans
            </button>
            <button
              className={`filter-pill ${fontStyle === 'serif' ? 'active' : ''}`}
              onClick={() => setFontStyle('serif')}
              style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
            >
              Classic Serif
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button onClick={handleLoadDemo} className="btn btn-secondary btn-sm" title="Load sample student profile">
            <Sparkles size={14} />
            <span>Load Demo</span>
          </button>
          <button onClick={handleClearAll} className="btn btn-secondary btn-sm" title="Clear form">
            <RotateCcw size={14} />
            <span>Clear</span>
          </button>
          <button onClick={handlePrint} className="btn btn-primary btn-sm">
            <Printer size={15} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Split-Screen Workspace: Left Form, Right Live A4 Sheet */}
      <div className="tool-workspace two-col">
        {/* Left Column: Form Sections */}
        <div className="resume-editor-col" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Section Navigation Tabs */}
          <div style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
            {[
              { id: 'personal', label: 'Contact', icon: User },
              { id: 'summary', label: 'Summary', icon: FileText },
              { id: 'education', label: 'Education', icon: GraduationCap },
              { id: 'skills', label: 'Skills', icon: Award },
              { id: 'projects', label: 'Projects', icon: FolderGit2 },
              { id: 'experience', label: 'Experience', icon: Briefcase }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`filter-pill ${activeTab === tab.id ? 'active' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', whiteSpace: 'nowrap', padding: '0.4rem 0.8rem', fontSize: '0.825rem' }}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form Tab 1: Personal Details */}
          {activeTab === 'personal' && (
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Personal & Contact Details</h3>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.fullName}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, fullName: e.target.value } })}
                    placeholder="e.g. Alex Morgan"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Professional Headline</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.jobTitle}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, jobTitle: e.target.value } })}
                    placeholder="e.g. B.Tech Computer Science Student"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    value={resume.personal.email}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, email: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    className="form-input"
                    value={resume.personal.phone}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, phone: e.target.value } })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Location (City, Country)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.location}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, location: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Portfolio / Website</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.website}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, website: e.target.value } })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.linkedin}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, linkedin: e.target.value } })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">GitHub URL</label>
                  <input
                    type="text"
                    className="form-input"
                    value={resume.personal.github}
                    onChange={(e) => setResume({ ...resume, personal: { ...resume.personal, github: e.target.value } })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Form Tab 2: Summary */}
          {activeTab === 'summary' && (
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Professional Summary / Objective</h3>
              <div className="form-group">
                <textarea
                  className="form-textarea"
                  rows={6}
                  value={resume.summary}
                  onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                  placeholder="Summarize your academic focus, core technical competencies, and aspirations in 3-4 impactful sentences..."
                />
              </div>
            </div>
          )}

          {/* Form Tab 3: Education */}
          {activeTab === 'education' && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Education History</h3>
                <button onClick={addEducation} className="btn btn-primary btn-sm">
                  <Plus size={14} />
                  <span>Add Degree</span>
                </button>
              </div>

              {resume.education.map((edu, idx) => (
                <div key={edu.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Education #{idx + 1}</span>
                    <button onClick={() => removeEducation(edu.id)} className="btn-icon-only btn-danger" style={{ padding: '0.3rem' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">College / University</label>
                      <input
                        type="text"
                        className="form-input"
                        value={edu.institution}
                        onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Degree / Branch</label>
                      <input
                        type="text"
                        className="form-input"
                        value={edu.degree}
                        onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Graduation Year / Duration</label>
                      <input
                        type="text"
                        className="form-input"
                        value={edu.duration}
                        onChange={(e) => updateEducation(edu.id, 'duration', e.target.value)}
                        placeholder="2023 - 2027"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CGPA / Percentage</label>
                      <input
                        type="text"
                        className="form-input"
                        value={edu.grade}
                        onChange={(e) => updateEducation(edu.id, 'grade', e.target.value)}
                        placeholder="CGPA: 8.9 / 10.0"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Form Tab 4: Skills */}
          {activeTab === 'skills' && (
            <div className="card">
              <h3 className="card-title" style={{ marginBottom: '1rem' }}>Technical & Core Skills</h3>
              <div className="form-group">
                <label className="form-label">Programming Languages (Comma-separated)</label>
                <input
                  type="text"
                  className="form-input"
                  value={resume.skills.languages}
                  onChange={(e) => setResume({ ...resume, skills: { ...resume.skills, languages: e.target.value } })}
                  placeholder="Java, Python, C++, JavaScript"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Frameworks & Libraries</label>
                <input
                  type="text"
                  className="form-input"
                  value={resume.skills.frameworks}
                  onChange={(e) => setResume({ ...resume, skills: { ...resume.skills, frameworks: e.target.value } })}
                  placeholder="React, Node.js, Express, Tailwind CSS"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Developer Tools & Platforms</label>
                <input
                  type="text"
                  className="form-input"
                  value={resume.skills.tools}
                  onChange={(e) => setResume({ ...resume, skills: { ...resume.skills, tools: e.target.value } })}
                  placeholder="Git, Docker, VS Code, Postman, Linux"
                />
              </div>
            </div>
          )}

          {/* Form Tab 5: Projects */}
          {activeTab === 'projects' && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Academic & Personal Projects</h3>
                <button onClick={addProject} className="btn btn-primary btn-sm">
                  <Plus size={14} />
                  <span>Add Project</span>
                </button>
              </div>

              {resume.projects.map((proj, idx) => (
                <div key={proj.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Project #{idx + 1}</span>
                    <button onClick={() => removeProject(proj.id)} className="btn-icon-only btn-danger" style={{ padding: '0.3rem' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Project Title</label>
                      <input
                        type="text"
                        className="form-input"
                        value={proj.title}
                        onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Technologies Used</label>
                      <input
                        type="text"
                        className="form-input"
                        value={proj.techStack}
                        onChange={(e) => updateProject(proj.id, 'techStack', e.target.value)}
                        placeholder="React, Node.js, MongoDB"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Bullet Points (One per line)</label>
                    <textarea
                      className="form-textarea"
                      rows={3}
                      value={proj.bullets.join('\n')}
                      onChange={(e) => updateProject(proj.id, 'bullets', e.target.value.split('\n'))}
                      placeholder="Bullet 1&#10;Bullet 2"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Form Tab 6: Experience */}
          {activeTab === 'experience' && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Experience & Internships</h3>
                <button onClick={addExperience} className="btn btn-primary btn-sm">
                  <Plus size={14} />
                  <span>Add Experience</span>
                </button>
              </div>

              {resume.experience.map((exp, idx) => (
                <div key={exp.id} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Experience #{idx + 1}</span>
                    <button onClick={() => removeExperience(exp.id)} className="btn-icon-only btn-danger" style={{ padding: '0.3rem' }}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Company / Organization</label>
                      <input
                        type="text"
                        className="form-input"
                        value={exp.company}
                        onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Role / Job Title</label>
                      <input
                        type="text"
                        className="form-input"
                        value={exp.role}
                        onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Duration & Location</label>
                    <input
                      type="text"
                      className="form-input"
                      value={exp.duration}
                      onChange={(e) => updateExperience(exp.id, 'duration', e.target.value)}
                      placeholder="Jun 2025 - Aug 2025 | Remote"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Key Responsibilities (One per line)</label>
                    <textarea
                      className="form-textarea"
                      rows={3}
                      value={exp.bullets.join('\n')}
                      onChange={(e) => updateExperience(exp.id, 'bullets', e.target.value.split('\n'))}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Live A4 Resume Preview (Printable Area) */}
        <div className="resume-preview-container">
          <div 
            id="printable-resume" 
            className="resume-sheet"
            style={{ 
              fontFamily: fontStyle === 'serif' ? 'Georgia, serif' : 'Inter, system-ui, sans-serif'
            }}
          >
            {/* Header */}
            <div className="resume-header" style={{ borderBottomColor: accentColor }}>
              <div className="resume-name">{resume.personal.fullName || 'YOUR NAME'}</div>
              <div className="resume-role" style={{ color: accentColor }}>{resume.personal.jobTitle || 'STUDENT / ASPIRING PROFESSIONAL'}</div>
              
              <div className="resume-contacts">
                {resume.personal.email && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Mail size={13} />
                    {resume.personal.email}
                  </span>
                )}
                {resume.personal.phone && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Phone size={13} />
                    {resume.personal.phone}
                  </span>
                )}
                {resume.personal.location && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin size={13} />
                    {resume.personal.location}
                  </span>
                )}
                {resume.personal.linkedin && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <LinkIcon size={13} />
                    {resume.personal.linkedin}
                  </span>
                )}
                {resume.personal.github && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Globe size={13} />
                    {resume.personal.github}
                  </span>
                )}
              </div>
            </div>

            {/* Summary */}
            {resume.summary && (
              <div>
                <div className="resume-section-title" style={{ borderBottomColor: accentColor + '40', color: accentColor }}>Summary</div>
                <p style={{ fontSize: '0.875rem', color: '#334155', lineHeight: 1.5 }}>
                  {resume.summary}
                </p>
              </div>
            )}

            {/* Education */}
            {resume.education.length > 0 && (
              <div>
                <div className="resume-section-title" style={{ borderBottomColor: accentColor + '40', color: accentColor }}>Education</div>
                {resume.education.map((edu) => (
                  <div key={edu.id} className="resume-item">
                    <div className="resume-item-header">
                      <span>{edu.institution || 'University Name'}</span>
                      <span style={{ fontWeight: 500, fontSize: '0.85rem' }}>{edu.duration}</span>
                    </div>
                    <div className="resume-item-sub">
                      <span>{edu.degree}</span>
                      <span style={{ fontWeight: 600, color: '#0f172a' }}>{edu.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Skills */}
            {(resume.skills.languages || resume.skills.frameworks || resume.skills.tools) && (
              <div>
                <div className="resume-section-title" style={{ borderBottomColor: accentColor + '40', color: accentColor }}>Technical Skills</div>
                <div style={{ fontSize: '0.875rem', lineHeight: 1.6 }}>
                  {resume.skills.languages && <div><strong>Languages:</strong> {resume.skills.languages}</div>}
                  {resume.skills.frameworks && <div><strong>Frameworks & Libraries:</strong> {resume.skills.frameworks}</div>}
                  {resume.skills.tools && <div><strong>Tools & Platforms:</strong> {resume.skills.tools}</div>}
                </div>
              </div>
            )}

            {/* Projects */}
            {resume.projects.length > 0 && (
              <div>
                <div className="resume-section-title" style={{ borderBottomColor: accentColor + '40', color: accentColor }}>Projects</div>
                {resume.projects.map((proj) => (
                  <div key={proj.id} className="resume-item">
                    <div className="resume-item-header">
                      <span>{proj.title}</span>
                      <span style={{ fontWeight: 500, fontSize: '0.8rem', color: accentColor }}>{proj.techStack}</span>
                    </div>
                    <ul className="resume-bullet-list">
                      {proj.bullets.filter(b => b.trim()).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Experience */}
            {resume.experience.length > 0 && (
              <div>
                <div className="resume-section-title" style={{ borderBottomColor: accentColor + '40', color: accentColor }}>Experience & Internships</div>
                {resume.experience.map((exp) => (
                  <div key={exp.id} className="resume-item">
                    <div className="resume-item-header">
                      <span>{exp.company}</span>
                      <span style={{ fontWeight: 500, fontSize: '0.85rem' }}>{exp.duration}</span>
                    </div>
                    <div className="resume-item-sub">
                      <span style={{ fontWeight: 600 }}>{exp.role}</span>
                    </div>
                    <ul className="resume-bullet-list">
                      {exp.bullets.filter(b => b.trim()).map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
