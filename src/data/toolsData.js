export const TOOLS_DATA = [
  {
    id: 'cgpa-calculator',
    title: 'CGPA Calculator',
    shortDesc: 'Calculate your Cumulative GPA from semester SGPAs & credit hours with target score planning.',
    path: '/tools/cgpa-calculator',
    category: 'academic',
    badge: 'Popular',
    iconName: 'GraduationCap',
    colorClass: 'tool-icon-blue',
    features: ['Semester-wise weighting', 'Percentage to CGPA conversion', 'Target CGPA planner']
  },
  {
    id: 'sgpa-calculator',
    title: 'SGPA Calculator',
    shortDesc: 'Calculate your Semester Grade Point Average from subject course credits and letter grades.',
    path: '/tools/sgpa-calculator',
    category: 'academic',
    badge: 'Academic',
    iconName: 'Calculator',
    colorClass: 'tool-icon-indigo',
    features: ['10-point and 4.0 scales', 'Unlimited subject rows', 'Credit weightage calculation']
  },
  {
    id: 'percentage-calculator',
    title: 'Percentage Calculator',
    shortDesc: 'Calculate exam marks percentage, fractional changes, and target marks needed for exams.',
    path: '/tools/percentage-calculator',
    category: 'academic',
    badge: 'Essential',
    iconName: 'Percent',
    colorClass: 'tool-icon-emerald',
    features: ['Marks to % converter', 'Subject marks aggregator', 'Percentage change & target marks']
  },
  {
    id: 'attendance-calculator',
    title: 'Attendance Calculator',
    shortDesc: 'Track your current class attendance and find out how many classes you can bunk or need to attend.',
    path: '/tools/attendance-calculator',
    category: 'productivity',
    badge: 'Popular',
    iconName: 'CalendarCheck',
    colorClass: 'tool-icon-cyan',
    features: ['Safe bunk calculator', 'Target 75%/85% projection', 'Detailed attendance status']
  },
  {
    id: 'age-calculator',
    title: 'Age Calculator',
    shortDesc: 'Calculate exact age in years, months, days, hours, plus next birthday countdown & zodiac milestones.',
    path: '/tools/age-calculator',
    category: 'utility',
    badge: 'Utility',
    iconName: 'Clock',
    colorClass: 'tool-icon-violet',
    features: ['Exact Y/M/D precision', 'Next birthday countdown', 'Zodiac & life timeline']
  },
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    shortDesc: 'Generate customized, high-resolution QR codes for URLs, Wi-Fi networks, text, and contact cards.',
    path: '/tools/qr-generator',
    category: 'utility',
    badge: 'Utility',
    iconName: 'QrCode',
    colorClass: 'tool-icon-amber',
    features: ['Custom colors & logo', 'Wi-Fi & vCard support', 'Instant PNG/SVG download']
  },
  {
    id: 'unit-converter',
    title: 'Unit Converter',
    shortDesc: 'Multi-category converter for Length, Mass, Digital Storage, Temperature, Speed, and Area.',
    path: '/tools/unit-converter',
    category: 'utility',
    badge: 'Utility',
    iconName: 'ArrowLeftRight',
    colorClass: 'tool-icon-slate',
    features: ['7 conversion categories', 'Instant live conversions', 'Precision slider & copy']
  },
  {
    id: 'resume-builder',
    title: 'Simple Resume Builder',
    shortDesc: 'Build clean, ATS-compliant student resumes in minutes with live preview and 1-click PDF print.',
    path: '/tools/resume-builder',
    category: 'career',
    badge: 'Career',
    iconName: 'FileText',
    colorClass: 'tool-icon-rose',
    features: ['ATS-friendly format', 'Live split-screen preview', 'Direct PDF export']
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All Tools' },
  { id: 'academic', label: 'Academic & Grades' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'career', label: 'Career & Resume' },
  { id: 'utility', label: 'Daily Utilities' }
];
