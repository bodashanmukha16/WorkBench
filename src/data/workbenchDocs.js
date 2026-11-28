export const PLATFORM_METRICS = [
  { label: "Tier 1: Student Ecosystem", value: "7 Services", subtext: "Exams • Materials • Compilers • LMS • Attendance" },
  { label: "Tier 2: College Roles", value: "3 Core Roles", subtext: "Admin Role • HOD Role • Staff Role" },
  { label: "Tier 3: Super Admins", value: "100% Isolated", subtext: "Physical MongoDB Separation (wb_org_[id])" },
  { label: "Exam Proxy Reduction", value: "0%", subtext: "Subnet & IPv4 Whitelisted Exam Guard" },
];

export const COLLEGE_ADMIN_FEATURES = [
  {
    id: "student-crud",
    icon: "fa-user-graduate",
    title: "Student Data CRUD & Interactive Template",
    badge: "FULL ROSTER MANAGEMENT",
    color: "text-blue-600 bg-blue-50 border-blue-200",
    desc: "Create, view, update, search, and delete student records with instant roll number verification and interactive dossier template previews.",
    points: ["Roll Number Prefix auto-resolution", "Branch, Year, & Section filtering", "Verified A4 PDF Dossier generation"]
  },
  {
    id: "exam-crud",
    icon: "fa-file-signature",
    title: "Examinations Lifecycle CRUD Engine",
    badge: "MID-TERMS & LAB PRACTICALS",
    color: "text-indigo-600 bg-indigo-50 border-indigo-200",
    desc: "Schedule, edit, activate, or close mid-term exams, semester finals, and placement mocks with custom time limits and passing criteria.",
    points: ["Status controls (🟢 Active, ⏰ Upcoming, 🔒 Closed)", "Subject code mapping", "Instant submission link to wb_results_db"]
  },
  {
    id: "branch-isolation",
    icon: "fa-sitemap",
    title: "Branch Isolation & Role Access Control",
    badge: "ADMIN vs HOD vs STAFF ROLES",
    color: "text-purple-600 bg-purple-50 border-purple-200",
    desc: "Admins oversee all college departments. HODs are strictly scoped to their own branch. Staff mark period attendance and upload notes.",
    points: ["Admin Role: Global All-Branch Visibility", "HOD Role: Respective Department Scoped", "Staff Role: Assigned Classes & Attendance"]
  },
  {
    id: "attendance-taking",
    icon: "fa-clipboard-user",
    title: "Period Attendance Marking & Logs",
    badge: "SUBJECT & PERIOD SESSIONS",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    desc: "Lecturers and HODs mark period attendance per subject, track present/absent counts, and maintain immutable academic register logs.",
    points: ["Period-by-period session marking", "Subject-wise attendance matrix", "Automated 75% shortage alert trigger"]
  },
  {
    id: "ip-config",
    icon: "fa-network-wired",
    title: "Computer Lab IPv4 Subnet Configuration",
    badge: "EXAM SECURITY IP POOL",
    color: "text-cyan-600 bg-cyan-50 border-cyan-200",
    desc: "Register and manage Whitelisted Computer Lab IPv4 addresses (e.g., 192.168.29.x) to restrict student exam logins to campus labs.",
    points: ["Lab IPv4 subnet pool registration", "IP restriction toggle per exam", "Prevent external proxy test attempts"]
  },
  {
    id: "status-reports",
    icon: "fa-chart-column",
    title: "Comprehensive Status & Audit Reports",
    badge: "NAAC & NIRF COMPLIANCE",
    color: "text-amber-600 bg-amber-50 border-amber-200",
    desc: "Generate institution-wide academic status reports, day-wise session logs, month-wise summaries, and student eligibility standing lists.",
    points: ["Day-Wise, Month-Wise, & Year-Wise reports", "Shortage (<65%) & Condonation lists", "Printable executive audit registers"]
  },
  {
    id: "rbac-management",
    icon: "fa-user-shield",
    title: "Role-Wise Data Access Matrix (3 Roles)",
    badge: "ADMIN • HOD • STAFF",
    color: "text-rose-600 bg-rose-50 border-rose-200",
    desc: "Enforces 3 distinct operational roles: Admin Role (Full College Control), HOD Role (Branch Scoped CRUD), and Staff Role (Attendance & Notes).",
    points: ["Admin Role: All Branches & IP Configs", "HOD Role: Own Department CRUD & Exams", "Staff Role: Period Marking & Lecture Notes"]
  }
];

export const COLLEGE_ROLES_MATRIX = [
  {
    role: "Admin Role",
    title: "College Principal / Director / Admin",
    badge: "FULL COLLEGE CONTROL",
    color: "bg-indigo-600 text-white",
    borderColor: "border-indigo-200",
    bgCard: "vibrant-card",
    icon: "fa-user-gear",
    desc: "Has complete global visibility across ALL departments in the college (CSE, ECE, EEE, MECH, CIVIL).",
    access: [
      "Can perform Student & Faculty CRUD across all branches",
      "Registers & manages Whitelisted Computer Lab IP Pools",
      "Schedule & monitor college-wide examinations",
      "Accesses NAAC/NIRF compliance status reports & master dossiers"
    ]
  },
  {
    role: "HOD Role",
    title: "Head of Department (HOD)",
    badge: "DEPARTMENT SCOPED",
    color: "bg-blue-600 text-white",
    borderColor: "border-blue-200",
    bgCard: "vibrant-card-blue",
    icon: "fa-user-tie",
    desc: "Strictly scoped to their own respective branch (e.g., CSE HOD can only manage CSE students and faculty).",
    access: [
      "Student CRUD restricted strictly to their own branch",
      "Schedules & manages department mid-terms & lab exams",
      "Monitors department period attendance & shortage lists (<65%)",
      "Manages branch curriculum subject catalogs & credits"
    ]
  },
  {
    role: "Staff Role",
    title: "Faculty Lecturer / Staff",
    badge: "CLASS & PERIOD MARKING",
    color: "bg-emerald-600 text-white",
    borderColor: "border-emerald-200",
    bgCard: "vibrant-card-emerald",
    icon: "fa-chalkboard-user",
    desc: "Assigned to specific subject periods and classes for daily teaching and attendance operations.",
    access: [
      "Marks period-by-period daily student attendance",
      "Uploads R23/R20/R19 lecture notes & lab manuals",
      "Views assigned subject rosters & student attendance lists",
      "Reviews period session log history"
    ]
  }
];

export const STUDENT_SERVICES = [
  {
    id: "materials",
    icon: "fa-book-bookmark",
    title: "Academic Materials for All Regulations",
    badge: "R23 / R20 / R19 SYLLABUS HUB",
    color: "text-indigo-600 bg-indigo-50 border-indigo-200",
    desc: "Well-organized academic repository providing semester-wise and branch-wise lecture notes, lab manuals, assignment sheets, and previous year question papers (PYQs).",
    features: ["Branch-wise & Semester-wise filtering", "Regulation R23/R20/R19 updated syllabus", "1-click PDF download & preview"]
  },
  {
    id: "compilers",
    icon: "fa-code",
    title: "In-Browser Online Code Compilers",
    badge: "NO SOFTWARE INSTALLATION NEEDED",
    color: "text-blue-600 bg-blue-50 border-blue-200",
    desc: "Write, compile, and execute C, C++, Java, Python, and Web code directly inside the browser. Practice lab code anytime from desktop or mobile devices.",
    features: ["Multi-language execution engine", "Real-time stdout/stderr console", "Mobile-responsive code editor"]
  },
  {
    id: "softwares",
    icon: "fa-download",
    title: "Lab Softwares & IDE Download Hub",
    badge: "ACADEMIC SOFTWARE REPOSITORY",
    color: "text-cyan-600 bg-cyan-50 border-cyan-200",
    desc: "Direct access to essential IDEs, compilers, database tools, and software development kits required for college lab practicals and coursework.",
    features: ["Verified academic software links", "Setup guides for Windows/Linux", "Version-matched lab tools"]
  },
  {
    id: "attendance",
    icon: "fa-chart-pie",
    title: "Subject-Wise Attendance Tracking & Alerts",
    badge: "SHORTAGE WARNING GUARD",
    color: "text-purple-600 bg-purple-50 border-purple-200",
    desc: "Monitor attendance percentage subject-by-subject, view total classes held vs attended, and receive instant alerts if attendance drops below the 75% eligibility threshold.",
    features: ["Subject-wise percentage breakdown", "Eligibility standing (Eligible / Condonation / Shortage)", "Period session history"]
  },
  {
    id: "exams",
    icon: "fa-shield-halved",
    title: "Secure Proctored Examination Portal",
    badge: "SUBNET IPv4 LAB LOCKDOWN",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    desc: "Proctored environment for mid-term exams, practical assessments, and placement mock tests featuring computer lab IPv4 verification and countdown timers.",
    features: ["Subnet IPv4 lab whitelist check", "Proctored lockdown viewer", "Instant submission to wb_results_db"]
  },
  {
    id: "announcements",
    icon: "fa-bullhorn",
    title: "Academic Announcements & Updates Portal",
    badge: "DEPARTMENT NOTIFICATIONS",
    color: "text-amber-600 bg-amber-50 border-amber-200",
    desc: "Stay updated with important academic circulars, exam timetables, fee reminders, event notices, and department updates broadcasted by college admins and HODs.",
    features: ["Real-time department circulars", "Exam schedule calendar", "Important deadline alerts"]
  },
  {
    id: "edutech",
    icon: "fa-graduation-cap",
    title: "EduTech Course Catalog & LMS",
    badge: "INDUSTRY-READY LEARNING",
    color: "text-teal-600 bg-teal-50 border-teal-200",
    desc: "Direct enrollment in industry-ready tech courses featuring topic video lectures, progress tracking, quiz assessments, and database persistence.",
    features: ["Curated video course catalog", "Topic-by-topic progress tracking", "Course completion certificates"]
  }
];

export const TIERS_DATA = {
  student: {
    tier: "Tier 1",
    title: "Student Portal & Academic Ecosystem",
    subtitle: "Comprehensive Student Academic Hub, Online Compilers, Materials & Exams",
    badge: "TIER 1 • STUDENT LEARNING HUB",
    color: "from-emerald-600 to-teal-600",
    bgLight: "bg-emerald-50",
    borderColor: "border-emerald-200",
    textColor: "text-emerald-900",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80",
    description: "A complete student-centric academic hub providing materials for all regulations, in-browser online compilers, software downloads, attendance tracking, announcements, EduTech course LMS, and proctored exam security.",
    features: [
      { name: "Academic Materials for All Regulations", desc: "Lecture notes, lab manuals, and PYQs organized semester-wise and branch-wise." },
      { name: "In-Browser Online Code Compilers", desc: "Execute C, C++, Java, Python, and Web code directly from browser without software setup." },
      { name: "Subject Attendance Tracking & Alerts", desc: "Real-time attendance percentage with shortage warnings below 75%." },
      { name: "Proctored Exam Lockdown & Lab IP Guard", desc: "Secure test viewer with IPv4 computer lab whitelist check and submission to wb_results_db." },
      { name: "EduTech Course Catalog & LMS", desc: "Featured tech courses with video lectures, progress tracking, and certificates." }
    ]
  },
  orgadmin: {
    tier: "Tier 2",
    title: "College Roles & Faculty Governance Portal",
    subtitle: "Admin Role (All Branches) • HOD Role (Respective Branch) • Staff Role (Attendance & Notes)",
    badge: "TIER 2 • CAMPUS OPERATING SYSTEM",
    color: "from-blue-600 to-indigo-600",
    bgLight: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-900",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&auto=format&fit=crop&q=80",
    description: "Enforces 3 distinct operational roles: Admin Role (Full College Control), HOD Role (Respective Department Scoped CRUD), and Staff Role (Period Attendance Marking & Material Uploads).",
    features: [
      { name: "Admin Role (Full College Control)", desc: "Global visibility across all branches; manages student CRUD, lab IP pools, and college-wide exams." },
      { name: "HOD Role (Respective Branch Scoped)", desc: "Strictly isolated to their own branch; manages department student CRUD, mid-terms, and shortage lists." },
      { name: "Staff Role (Lecturer Attendance Marking)", desc: "Marks period-by-period daily student attendance and uploads R23/R20/R19 lecture notes & manuals." }
    ]
  },
  superadmin: {
    tier: "Tier 3",
    title: "Super Admins Master Control Portal",
    subtitle: "Centralized Enterprise Governance & Multi-Tenant Database Orchestration",
    badge: "TIER 3 • GLOBAL PLATFORM OVERHEAD",
    color: "from-purple-600 to-indigo-600",
    bgLight: "bg-purple-50",
    borderColor: "border-purple-200",
    textColor: "text-purple-900",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop&q=80",
    description: "The top-level orchestration portal designed for platform owners and multi-college university system administrators to provision, monitor, and enforce global security across all registered institutions.",
    features: [
      { name: "Dynamic College Onboarding", desc: "1-click provisioning of physical tenant databases (wb_org_[orgId]) with pre-seeded departments, courses, and roles." },
      { name: "Lab IP Restriction Master Toggle", desc: "Global and college-specific lockdown switches enforcing examination access only from whitelisted campus computer lab IP pools." },
      { name: "Enterprise Storage & User Quota Monitor", desc: "Real-time tracking of MongoDB document counts, active student enrollments, faculty size, and database storage utilization." },
      { name: "College Code Mapping Registry", desc: "Automated routing rules mapping student roll number prefixes (e.g. '19KH' ➔ SVCK, '23A9' ➔ AITS) to tenant databases." }
    ]
  }
};
