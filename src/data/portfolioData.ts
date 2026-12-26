import {
  AchievementItem,
  EducationItem,
  Project,
  RecreatedCertificate,
  SkillCardItem,
} from '../types';
import shieldDebate2026 from '../assets/images/shield_debate_2026_1798303009795.jpg';
import shieldSsc12024 from '../assets/images/shield_ssc1_2024_1798303007968.jpg';
import shieldGrade94th from '../assets/images/shield_grade9_4th_1798303010285.jpg';
import shieldFirst202021 from '../assets/images/shield_first_2020_21_1798303011128.jpg';
import shieldFirst201920 from '../assets/images/shield_first_2019_20_1798303010427.jpg';
import shieldThird201920 from '../assets/images/shield_third_2019_20_1798303011598.jpg';

export const PERSONAL_INFO = {
  name: 'Mueez Ahmed',
  title: 'Vibe Coder & SE Student at FAST-NUCES Islamabad',
  tagline: 'I build clean, mobile-responsive concept websites using AI-assisted workflows.',
  location: 'Rawalpindi & Islamabad, Pakistan',
  email: 'abumueez2008@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mueez-ahmed-359087429/',
  instagramName: 'MNAX Studios',
  instagramHandle: 'mnaxstudios',
  instagramUrl: 'https://www.instagram.com/mnaxstudios/',
  youtubeName: 'MNAX Studios',
  youtubeHandle: '@mnaxstudios',
  youtubeUrl: 'https://www.youtube.com/@mnaxstudios',
  zunkTownName: 'ZunkTown',
  zunkTownHandle: '@ZunkTown',
  zunkTownUrl: 'https://www.youtube.com/@ZunkTown',
  bio: "I am a Vibe Coder and current Software Engineering student at FAST-NUCES Islamabad (2026 Intake, Ongoing). I turn fresh ideas into clean, mobile-responsive concept websites using AI-assisted workflows — exploring interactive drives, coding platforms, creative studios, salons, clinics, gyms, and dining experiences.",
  stats: [
    { label: 'Live Projects', value: '11 Live Projects' },
    { label: 'FAST-NUCES Islamabad', value: 'BS SE Ongoing' },
    { label: 'FBISE ICS', value: '954/1100 (86.7%)' },
    { label: 'FBISE Matriculation', value: '924/1100 (84.0%)' },
  ],
};

export const CORE_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'urdu-debate',
    title: 'Urdu Debate',
    issuer: 'Inter-School Championship',
    position: '1st Position',
    description:
      'Awarded 1st Position for persuasive delivery, clarity, and confident public speaking in Urdu debate.',
  },
  {
    id: 'cricket-scorer',
    title: 'Inter-School Cricket',
    issuer: 'Inter-School Tournament',
    position: 'Top Scorer',
    description:
      'Recognised as Top Scorer as a left-hand batsman and pace bowler across the inter-school cricket tournament.',
  },
  {
    id: 'athletic-sprint',
    title: 'Annual Athletic Sprint Race',
    issuer: 'School Sports & Athletics',
    position: '2nd Position',
    description:
      'Secured 2nd Position in the annual athletic sprint race through consistent pace, discipline, and training.',
  },
];

// All 9 uploaded certificates & real studio-cleaned acrylic shields (plus crisp card summaries)
export const RECREATED_CERTIFICATES: RecreatedCertificate[] = [
  {
    id: 'ieee-speed-programming',
    kind: 'ieee-cert',
    heading: 'CERTIFICATE OF PARTICIPATION',
    awardLabel: 'Speed Programming',
    recipient: 'Mueez Ahmed',
    issuer: 'IEEE · FAST-NUCES',
    subIssuer: 'FAST Software Engineering Society (SES)',
    sessionOrDate: 'FAST-NUCES Islamabad',
    details:
      'For actively participating in Speed Programming and demonstrating enthusiasm, dedication, and commitment throughout the competition.',
    signatories: [
      { name: 'Mr. Bilal Khalid Dar', role: 'Mentor-SES / Lecturer, Software Engineering' },
      { name: 'Dr. Atif Aftab Ahmed Jilani', role: 'Head of Department, Software Engineering' },
    ],
    accentHex: '#004B9B',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_20.42.58_4b07333b.jpeg',
    imageAlt: 'IEEE FAST-NUCES Certificate of Participation in Speed Programming awarded to Mueez Ahmed',
    isShieldPhoto: false,
  },
  {
    id: 'ieee-arduino-workshop',
    kind: 'arduino-cert',
    heading: 'CERTIFICATE OF COMPLETION',
    awardLabel: 'Arduino Hands-On Workshop',
    recipient: 'Mueez Ahmed Malik',
    issuer: 'IEEE Computer Society · SEAL',
    subIssuer: 'FAST-NUCES Islamabad',
    sessionOrDate: '16–17 October 2026',
    details:
      'For demonstrating practical knowledge of Arduino Uno, basic electronics, programming, and hands-on circuit building.',
    signatories: [{ name: 'HoD - Software Engineering', role: 'FAST-NUCES Islamabad' }],
    accentHex: '#0081A7',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_20.32.44_ec02321e.jpeg',
    imageAlt: 'IEEE Computer Society SEAL Arduino Hands-On Workshop Certificate awarded to Mueez Ahmed Malik',
    isShieldPhoto: false,
  },
  {
    id: 'spsc-debate-2026',
    kind: 'debate-trophy',
    heading: 'Speech & Debate Competition',
    awardLabel: '3rd Position',
    recipient: 'Mueez Ahmed',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Affiliated with FBISE & Cambridge University',
    sessionOrDate: 'Session 2026–2027',
    details:
      'Awarded 3rd Position in the Speech & Debate Competition held during the 2026–2027 academic session.',
    accreditations: ['British Council', 'Microsoft Certified School', 'University of Cambridge'],
    accentHex: '#C81E1E',
    imageSrc: shieldDebate2026,
    imageAlt: 'Springfield Public School & College Speech & Debate Competition 3rd Position acrylic shield, Session 2026-2027',
    isShieldPhoto: true,
  },
  {
    id: 'spsc-ssc1-2024',
    kind: 'shield',
    heading: 'Commemorative Appreciation Shield',
    awardLabel: 'Best Wishes · SSC-I',
    recipient: 'Mueez Ahmed Malik',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Quality Education Since 1984',
    sessionOrDate: 'SSC-I · 2023–2024',
    details:
      'Presented to Mueez Ahmed Malik wishing the very best for the future, from SSC-I 2023–2024.',
    accentHex: '#15803D',
    imageSrc: shieldSsc12024,
    imageAlt: 'Springfield Public School & College commemorative acrylic shield presented to Mueez Ahmed Malik, SSC-I 2023-2024',
    isShieldPhoto: true,
  },
  {
    id: 'spsc-grade9-4th',
    kind: 'debate-trophy',
    heading: 'FBISE Grade IX Honour',
    awardLabel: '4th Position',
    recipient: 'Mueez Ahmed Malik',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Affiliated with FBISE & Cambridge University',
    sessionOrDate: 'Session 2022–2023',
    details:
      'Secured 4th Position in FBISE Grade IX examinations during the 2022–2023 academic session.',
    accreditations: ['British Council', 'Microsoft Certified School', 'University of Cambridge'],
    accentHex: '#C81E1E',
    imageSrc: shieldGrade94th,
    imageAlt: 'Springfield Public School & College 4th Position FBISE Grade IX acrylic shield for Mueez Ahmed Malik, Session 2022-2023',
    isShieldPhoto: true,
  },
  {
    id: 'spsc-first-2020-21',
    kind: 'shield',
    heading: 'Academic Excellence Shield',
    awardLabel: 'First Position',
    recipient: 'Mueez Ahmed',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Quality Education Since 1984',
    sessionOrDate: 'Session 2020–2021',
    details:
      'Awarded First Position for outstanding academic standing throughout the 2020–2021 session.',
    accentHex: '#FF4D00',
    imageSrc: shieldFirst202021,
    imageAlt: 'Springfield Public School & College First Position acrylic shield, Session 2020-2021',
    isShieldPhoto: true,
  },
  {
    id: 'spsc-first-2019-20',
    kind: 'shield',
    heading: 'Academic Excellence Shield',
    awardLabel: 'First Position',
    recipient: 'Mueez Ahmed',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Quality Education Since 1984',
    sessionOrDate: 'Session 2019–2020',
    details:
      'Awarded First Position in recognition of consistent academic merit during Session 2019–2020.',
    accentHex: '#B91C1C',
    imageSrc: shieldFirst201920,
    imageAlt: 'Springfield Public School & College First Position acrylic shield, Session 2019-2020',
    isShieldPhoto: true,
  },
  {
    id: 'spsc-third-2019-20',
    kind: 'shield',
    heading: 'Academic Merit Shield',
    awardLabel: 'Third Position',
    recipient: 'Mueez Ahmed',
    issuer: 'Springfield Public School & College',
    subIssuer: 'Quality Education Since 1984',
    sessionOrDate: 'Session 2019–2020',
    details:
      'Awarded Third Position shield in recognition of strong academic performance during Session 2019–2020.',
    accentHex: '#1E3A5F',
    imageSrc: shieldThird201920,
    imageAlt: 'Springfield Public School & College Third Position acrylic shield, Session 2019-2020',
    isShieldPhoto: true,
  },
  {
    id: 'pisj-first-2019',
    kind: 'school-cert',
    heading: 'Annual Examination Certificate',
    awardLabel: '1st Position · Class V-D',
    recipient: 'Mueez Ahmed',
    issuer: 'Pakistan International School Jeddah',
    subIssuer: 'Jeddah, Saudi Arabia · English Medium',
    sessionOrDate: '04 April 2019 · Session 2018–2019',
    details:
      'Awarded to Mueez Ahmed (Class V, Section D, English Medium) for securing 1st Position in the Annual Examination, 2019.',
    signatories: [
      { name: 'Vice Principal / Headmistress', role: 'PIS Jeddah' },
      { name: 'Principal', role: 'PIS Jeddah' },
    ],
    accentHex: '#166534',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_20.31.41_61267c5b.jpeg',
    imageAlt: 'Pakistan International School Jeddah 1st Position Annual Examination Certificate awarded to Mueez Ahmed, 2019',
    rotateClass: '-rotate-90',
    isShieldPhoto: false,
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'fast-nuces',
    institution: 'FAST-NUCES Islamabad',
    degree: 'BS Software Engineering',
    duration: '2026 Intake – Ongoing',
    score: 'Ongoing',
    boardOrCampus: 'Islamabad Campus',
    label: 'Undergraduate · Current',
    description:
      'Studying BS Software Engineering at FAST-NUCES Islamabad while building concept websites and university projects using AI-assisted workflows.',
    highlights: [
      '2026 Intake, undergraduate programme ongoing',
      'Active participant in IEEE Speed Programming and Arduino Hands-On Workshop',
      'Built GearVault as a FAST-NUCES SE-B Group 08 university project',
    ],
  },
  {
    id: 'aps-ordnance',
    institution: 'FBISE ICS (APS Ordnance Road)',
    degree: 'Intermediate in Computer Science',
    duration: '2024 – 2026',
    score: '954/1100',
    percentage: '86.7%',
    boardOrCampus: 'Federal Board (FBISE)',
    label: 'Intermediate · ICS',
    description:
      'Completed FBISE ICS in Computer Science, Mathematics, and Physics with 954 out of 1100 marks (86.7%).',
    highlights: [
      '954/1100 (86.7%) under Federal Board (FBISE)',
      'Strong grounding in mathematics, logic, and computer science',
      'Balanced academics with coding experiments and athletics',
    ],
  },
  {
    id: 'spsc-matric',
    institution: 'Springfield Public School & College',
    degree: 'FBISE Matriculation',
    duration: '2022 – 2024',
    score: '924/1100',
    percentage: '84.0%',
    boardOrCampus: 'Federal Board (FBISE)',
    label: 'Secondary School · SSC',
    description:
      'Completed FBISE Matriculation with 924 out of 1100 marks (84.0%) alongside multiple academic shields and debate honours.',
    highlights: [
      '924/1100 (84.0%) under Federal Board (FBISE)',
      'Multiple academic position shields and 1st Position Urdu Debate',
      '4th Position in FBISE Grade IX (Session 2022–2023)',
    ],
  },
];

export const WEB_PROJECTS: Project[] = [
  {
    id: 'mnaaa',
    number: '01',
    title: 'MNAAA',
    category: 'Studio',
    conceptType: 'Fresh Personal Build',
    description:
      'A crisp personal website created and deployed on Netlify via vibe coding using AI, focused on clean visual rhythm and mobile responsiveness.',
    tags: ['AI Workflows', 'Vibe Coding', 'Netlify'],
    features: ['Fresh Personal Build', 'Clean Minimal UI', 'Mobile Responsive'],
    liveUrl: 'https://mnaaa.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'lime',
  },
  {
    id: 'mnastudio',
    number: '02',
    title: 'MNA Studio',
    category: 'Studio',
    conceptType: 'Creative Studio Concept',
    description:
      'A focused studio showcase deployed on Netlify, built with AI-assisted workflows to present creative direction and digital builds.',
    tags: ['AI Workflows', 'Studio UI', 'Netlify'],
    features: ['Studio Showcase', 'Editorial Layout', 'Responsive Design'],
    liveUrl: 'https://mnastudio.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'orange',
  },
  {
    id: 'codexam',
    number: '03',
    title: 'Codexam',
    category: 'Coding',
    conceptType: 'Coding & Assessment Concept',
    description:
      'A structured web platform concept designed for coding practice, technical assessments, and calm distraction-free exam flows.',
    tags: ['React', 'Tailwind CSS', 'Netlify'],
    features: ['Exam Workflow UI', 'Structured Practice', 'Responsive Layout'],
    liveUrl: 'https://codexam.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'ink',
  },
  {
    id: 'gearvault',
    number: '04',
    title: 'GearVault',
    category: 'University',
    conceptType: 'FAST-NUCES SE-B Group 08',
    description:
      'A FAST-NUCES Software Engineering (SE-B, Group 08) university web project crafted to organise and browse gear in a structured vault interface.',
    tags: ['FAST-NUCES SE-B', 'Group 08', 'GitHub Pages'],
    features: ['University Project', 'Structured Catalogue', 'GitHub Pages'],
    liveUrl: 'https://mueeziqlevel2-a11y.github.io/SE-B_Group08_GearVault/',
    stats: 'University Project · GitHub Pages',
    accent: 'lime',
  },
  {
    id: 'obees-saloon',
    number: '05',
    title: "Obee's Saloon",
    category: 'Salon',
    conceptType: 'Grooming & Beauty Concept',
    description:
      "A mobile-first concept website for Obee's Saloon featuring treatment menus, clear pricing tiers, and an appointment request interface.",
    tags: ['React', 'Tailwind CSS', 'Netlify'],
    features: ['Service Menu', 'Booking Flow UI', 'Mobile First'],
    liveUrl: 'https://obee-s-saloon.netlify.app',
    stats: 'Personal Build · Netlify',
    accent: 'orange',
  },
  {
    id: 'ujs-saloon',
    number: '06',
    title: "UJ's Saloon",
    category: 'Salon',
    conceptType: 'Hair & Styling Concept',
    description:
      "A refined grooming and styling concept built for UJ's Saloon with clean package breakdowns and streamlined appointment calls to action.",
    tags: ['React', 'Responsive UI', 'Netlify'],
    features: ['Styling Packages', 'Appointment CTA', 'Fast Load'],
    liveUrl: 'https://uj-s-saloon.netlify.app',
    stats: 'Personal Build · Netlify',
    accent: 'ink',
  },
  {
    id: 'chees-o-clock',
    number: '07',
    title: "Chees O'Clock Restaurant",
    category: 'Restaurant',
    conceptType: 'Dining & Fast Food Concept',
    description:
      "An interactive digital menu and ordering concept for Chees O'Clock featuring category filtering, combo highlights, and crisp food presentation.",
    tags: ['Digital Menu', 'Responsive UI', 'Netlify'],
    features: ['Categorised Menu', 'Order Flow UI', 'Featured Combos'],
    liveUrl: 'https://cheez-o-clock.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'lime',
  },
  {
    id: 'molvi-on-snacks',
    number: '08',
    title: 'Molvi on Snacks',
    category: 'Restaurant',
    conceptType: 'Snacks & Street Food Concept',
    description:
      'A lively, mobile-friendly concept website showcasing signature snack items, quick menu browsing, and straightforward order navigation.',
    tags: ['React', 'Tailwind CSS', 'Netlify'],
    features: ['Snack Showcase', 'Quick Browsing', 'Touch Responsive'],
    liveUrl: 'https://molvi-on-snackss.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'orange',
  },
  {
    id: 'dentist-clinic',
    number: '09',
    title: 'The Dentist Clinic',
    category: 'Clinic',
    conceptType: 'Dental Healthcare Concept',
    description:
      'A calm, accessible healthcare concept website outlining dental treatments, consultation schedules, and clear booking pathways.',
    tags: ['Healthcare UI', 'Booking Form', 'Netlify'],
    features: ['Treatment Guides', 'Consultation UI', 'Clear Hierarchy'],
    liveUrl: 'https://the-dentist-clinic.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'ink',
  },
  {
    id: 'vision-fitness',
    number: '10',
    title: 'Vision Fitness Gym',
    category: 'Gym',
    conceptType: 'Fitness Club Concept',
    description:
      'A high-energy fitness club concept highlighting membership plans, trainer profiles, and structured weekly training schedules.',
    tags: ['React', 'Membership UI', 'Netlify'],
    features: ['Membership Plans', 'Trainer Profiles', 'Weekly Schedule'],
    liveUrl: 'https://vision-fiitness.netlify.app/',
    stats: 'Personal Build · Netlify',
    accent: 'lime',
  },
  {
    id: 'sunset-drive',
    number: '11',
    title: 'Sunset Drive MNA',
    category: 'Interactive',
    conceptType: 'Interactive Web Experience',
    description:
      'A sleek sunset driving showcase built and deployed on Vercel — pairing atmospheric visuals, smooth motion, and responsive web controls.',
    tags: ['Interactive UI', 'Motion', 'Vercel'],
    features: ['Sunset Aesthetic', 'Smooth Controls', 'Mobile Responsive'],
    liveUrl: 'https://sunset-drive-mna.vercel.app/',
    stats: 'Interactive Build · Vercel',
    accent: 'orange',
  },
];

export const SKILL_CARDS: SkillCardItem[] = [
  {
    id: 'ai-vibe-coding',
    name: 'Vibe Coding using AI',
    group: 'Workflow',
    shortNote: 'Concept to live build at pace',
    detail:
      'Directing AI-assisted coding workflows to architect layouts, iterate swiftly, and refine mobile-responsive interfaces without sacrificing clarity.',
    usedIn: 'All 11 live websites',
  },
  {
    id: 'react',
    name: 'React',
    group: 'Core Build',
    shortNote: 'Reusable UI components',
    detail:
      'Structuring clean component hierarchies, interactive filtering bars, modals, timers, and responsive state flows across modern SPAs.',
    usedIn: 'Codexam, Salons, Gym, Portfolio',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    group: 'Core Build',
    shortNote: 'Reliable typed interfaces',
    detail:
      'Enforcing clear data shapes for project catalogues, timelines, certificates, and interactive 3D controls to catch issues early.',
    usedIn: 'Portfolio & React projects',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    group: 'Core Build',
    shortNote: 'Sharp utility styling',
    detail:
      'Crafting bespoke editorial palettes, thick brutalist borders, dual light/dark themes, and fluid mobile-first responsive grids.',
    usedIn: 'Every live web project',
  },
  {
    id: 'vite',
    name: 'Vite',
    group: 'Workflow',
    shortNote: 'Rapid bundling & dev server',
    detail:
      'Fast local compilation, clean asset bundling, and lightweight production builds tuned for quick mobile page loads.',
    usedIn: 'All modern builds',
  },
  {
    id: 'responsive-ui',
    name: 'Responsive UI',
    group: 'Core Build',
    shortNote: 'Mobile-first ergonomics',
    detail:
      'Ensuring touch-friendly targets, balanced typographic scales, and crisp card layouts from small phones to widescreen displays.',
    usedIn: 'All 11 projects',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    group: 'Workflow',
    shortNote: 'Version control & teamwork',
    detail:
      'Managing structured commits, project repositories, and university team collaboration including SE-B Group 08.',
    usedIn: 'GearVault & personal repos',
  },
  {
    id: 'netlify',
    name: 'Netlify',
    group: 'Deployment',
    shortNote: 'Instant continuous deploys',
    detail:
      'Shipping and updating live personal concept sites with fast static hosting and straightforward site management (plus Vercel for Sunset Drive MNA).',
    usedIn: '9 Netlify · 1 Vercel build',
  },
  {
    id: 'github-pages',
    name: 'GitHub Pages',
    group: 'Deployment',
    shortNote: 'University project hosting',
    detail:
      'Publishing open university coursework directly from GitHub repositories for effortless browser sharing.',
    usedIn: 'GearVault (SE-B Group 08)',
  },
];
