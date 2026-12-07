# Student Utility Hub 🎓

> **A modern, responsive, and all-in-one web application built for college and university students.**
> Contains 8 fully functional, accurate calculators and productivity tools with zero paywalls, instant client-side execution, and clean PDF exports.

---

## 🌟 Key Features & Tools Included

### 1. 🎓 CGPA Calculator (`/tools/cgpa-calculator`)
- **Semester-wise Cumulative GPA:** Supports custom semesters, dynamic subject credit weights, and automatic CGPA calculation using standard formula: $\text{CGPA} = \frac{\sum (\text{SGPA} \times \text{Credits})}{\sum \text{Credits}}$.
- **CGPA ⇋ Percentage Converter:** Standard AICTE/CBSE 9.5 multiplier, direct 10-point converter, and regional conversions.
- **Target CGPA Planner:** Calculates what minimum SGPA you must maintain in future semesters to achieve your graduation target.
- **Academic Classification & Confetti:** Instant First Class / Distinction badge and celebratory confetti on high scores.

### 2. 🧮 SGPA Calculator (`/tools/sgpa-calculator`)
- **Course Grade Point Calculation:** Calculates single-semester grade points across courses with credit weightings.
- **Grading Systems:** Toggle between **10-Point Indian Scale (UGC / AICTE: O, A+, A, B+, B, C, P, F)** and **4.0 GPA US / International Scale**.
- **Grade Summary Export:** One-click copy and grade point breakdown.

### 3. 📊 Percentage Calculator (`/tools/percentage-calculator`)
- **Exam Marks Percentage:** Aggregate marks input or subject-by-subject dynamic grade sheet.
- **General Percentage:** "What is X% of Y?" and "X is what percentage of Y?".
- **Percentage Change:** Computes percentage increases and decreases between exam terms.
- **Target Finals Goal:** Determines exact marks needed in upcoming finals or internals to reach an overall percentage target.

### 4. 📅 Attendance Calculator & Safe Bunk Planner (`/tools/attendance-calculator`)
- **Real-Time Attendance Status:** Safe zone and detention shortage alert thresholds.
- **Safe Bunk Calculator:** Tells you exactly how many consecutive upcoming classes you can skip while staying above your target percentage (e.g. 75% or 85%).
- **Catch-Up Simulator:** Tells you how many consecutive classes you must attend without missing if currently short of attendance.
- **Subject-by-Subject Tracker:** Manage attendance individually for multiple subjects.

### 5. ⏰ Exact Age & Birthday Calculator (`/tools/age-calculator`)
- **Exact Age Breakdown:** Precise age in years, months, and days.
- **Duration Metrics:** Total days, weeks, months, hours, and seconds lived.
- **Next Birthday Countdown:** Countdown with day of the week for the upcoming birthday.
- **Zodiac & Milestones:** Western Zodiac sign traits, Chinese Zodiac animal, and generational classification (Gen Z, Gen Alpha, Millennial).

### 6. 📱 QR Code Generator (`/tools/qr-generator`)
- **Multi-Type Generation:** URLs, Plain Text / Notes, Wi-Fi Networks (SSID, Password, WPA/WEP), Email, Phone Numbers, and Student vCards.
- **Customization:** Custom foreground & background colors, error correction levels (L, M, Q, H), and size adjustments.
- **Vector & Raster Downloads:** Instant **Download PNG** and **Download SVG** vector formats.

### 7. 🔄 Unit Converter (`/tools/unit-converter`)
- **7 Conversion Categories:** Length, Mass/Weight, Digital Data Storage (Binary Bytes/MB/GB), Temperature (C/F/K), Speed, Time, and Area.
- **Live Multi-Unit Matrix:** Displays entered quantity converted into all category units simultaneously.
- **Precision Slider:** Customizable 0 to 8 decimal precision.

### 8. 📄 ATS-Compliant Student Resume Builder (`/tools/resume-builder`)
- **Step-by-Step Sections:** Personal Info, Professional Summary, Education, Technical Skills, Projects, and Experience/Internships.
- **Real-Time Live Preview:** Split-screen responsive A4 preview with instant updates.
- **Theme Accents & Fonts:** Multiple accent colors (Classic Blue, Slate Navy, Emerald, Purple) and Serif/Sans typography.
- **Sample Profile Loader:** 1-Click "Load Demo Profile" to instantly populate a full student resume.
- **1-Click PDF Export:** Optimized print stylesheet (`@media print`) enabling clean, unclipped single-page PDF saving via browser print dialog.

---

## 🎨 Design & Architecture Highlights

- **Design System:** Sleek blue and white palette with glassmorphism accents, soft shadows, responsive typography (`Plus Jakarta Sans` & `Inter`), and micro-interactions.
- **Global Search Modal (`Ctrl + K`):** Quick-launch search dialog accessible from anywhere on the site.
- **Privacy First (Client-Side Only):** Zero personal data or grade inputs are transmitted to external servers. All drafts are stored in `localStorage`.
- **Google AdSense Ready:** Pre-configured semantic `<aside>` advertisement containers (`leaderboard`, `banner`, `rectangle`) labeled with `data-ad-slot` ready for ad integration.
- **SEO Optimized:** Dynamic document titles, meta descriptions, OpenGraph tags, and semantic HTML5 headings.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)
- NPM

### Installation

```bash
# 1. Clone or navigate to the project directory
cd "Student Utility Hub"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Visit `http://localhost:5173/` in your browser.

### Building for Production

```bash
npm run build
```

This compiles optimized static assets into the `dist/` folder ready for deployment on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.

---

## 📂 Project Structure

```
Student Utility Hub/
├── public/
│   └── favicon.svg           # Custom SVG graduation cap favicon
├── src/
│   ├── components/
│   │   ├── AdSlot.jsx        # Google AdSense ready container component
│   │   ├── Footer.jsx        # 4-column footer with links & disclaimer
│   │   ├── Navbar.jsx        # Sticky navigation with mobile drawer & Ctrl+K search
│   │   ├── SearchModal.jsx   # Global quick search overlay
│   │   └── ToolLayout.jsx    # Standard layout wrapper with SEO, FAQs & related tools
│   ├── data/
│   │   └── toolsData.js      # Metadata, categories, and routes for tools
│   ├── pages/
│   │   ├── HomePage.jsx      # Hero section, filterable tools grid, feature highlights, FAQs
│   │   ├── AboutPage.jsx     # Mission, values, and technology overview
│   │   ├── ContactPage.jsx   # Interactive student feedback form
│   │   ├── PrivacyPolicyPage.jsx # Privacy policy & client-side data disclosures
│   │   └── TermsPage.jsx     # Terms of service & academic disclaimers
│   ├── tools/
│   │   ├── CgpaCalculator.jsx
│   │   ├── SgpaCalculator.jsx
│   │   ├── PercentageCalculator.jsx
│   │   ├── AttendanceCalculator.jsx
│   │   ├── AgeCalculator.jsx
│   │   ├── QrCodeGenerator.jsx
│   │   ├── UnitConverter.jsx
│   │   └── ResumeBuilder.jsx
│   ├── App.jsx               # React Router configuration & scroll management
│   ├── index.css             # Design tokens, utility classes, and print stylesheets
│   └── main.jsx              # Application entry point with BrowserRouter
├── index.html                # SEO meta tags, Google Fonts, and favicon
├── package.json
└── vite.config.js
```

---

## 📄 License
MIT License - Built with care for students worldwide.
