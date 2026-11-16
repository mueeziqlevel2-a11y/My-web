import { CertificateItem, EducationItem, ExperienceItem, Project, SkillGroup } from '../types';

export const PERSONAL_INFO = {
  name: 'Mueez Ahmed',
  roleTitle: 'SE Student at FAST-NUCES Islamabad (2026 Intake · Ongoing)',
  specialty: 'Web Development using AI',
  tagline: 'Software Engineering Student at FAST-NUCES Islamabad · Web Development using AI',
  email: 'abumueez2008@gmail.com',
  location: 'Rawalpindi & Islamabad, Pakistan',
  linkedin: 'https://www.linkedin.com/in/mueez-ahmed-359087429/',
  instagramName: 'MNAX Studios',
  instagramHandle: 'mnaxstudios',
  instagramUrl: 'https://www.instagram.com/mnaxstudios/',
  youtubeName: 'MNAX Studios',
  youtubeHandle: '@mnaxstudios',
  youtubeUrl: 'https://www.youtube.com/@mnaxstudios',
  bio: 'I am a current Software Engineering (SE) student at FAST-NUCES Islamabad (admitted 2026, study ongoing) focused on modern web development using AI. I create clean, mobile-responsive concept websites as personal web projects—exploring salons, clinics, gyms, and dining experiences—using structured engineering fundamentals and AI-assisted workflows.',
  avatarUrl: '/assets/aistudio/1794731321437_2c22fe2d.jpg',
  stats: [
    { label: 'Personal Web Projects', value: '7 Live' },
    { label: 'FAST-NUCES Islamabad', value: 'BS SE · Ongoing' },
    { label: 'FBISE ICS (APS)', value: '954 / 1100 (86.7%)' },
    { label: 'FBISE Matriculation', value: '924 / 1100 (84.0%)' },
  ],
};

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'urdu-debate',
    title: 'Urdu Debate Competition',
    issuer: 'Springfield Public School (SPSC)',
    position: '1st Position',
    description:
      'Awarded 1st place for clarity, persuasion, and public speaking in the inter-school Urdu debate championship.',
  },
  {
    id: 'athletic-race',
    title: 'Annual Athletic Sprint Race',
    issuer: 'School Sports & Athletics Board',
    position: '2nd Position',
    description:
      'Earned the silver medal in the annual sprint competition through consistent training, pace, and endurance.',
  },
  {
    id: 'cricket-tournament',
    title: 'Inter-School Cricket Championship',
    issuer: 'Inter-School Cricket Tournament',
    position: 'Top Scorer',
    description:
      'Recognized as Highest Run Scorer as a left-hand batsman and pace bowler across the tournament.',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'fast-nuces',
    institution: 'FAST-NUCES Islamabad',
    degree: 'BS Software Engineering (SE)',
    duration: '2026 – Present',
    score: 'Admitted 2026 · Ongoing',
    boardOrCampus: 'Islamabad Campus',
    label: 'Undergraduate · Current',
    description:
      'Current Software Engineering (SE) student at FAST-NUCES Islamabad (took admission in 2026, study ongoing). Building core foundations in programming, software engineering, and web development using AI.',
    highlights: [
      'Current SE Student at FAST-NUCES Islamabad (2026 Intake)',
      'Undergraduate study currently ongoing',
      'Applying software engineering concepts to personal web projects',
    ],
  },
  {
    id: 'aps-ordnance',
    institution: 'APS Ordnance Road',
    degree: 'Intermediate in Computer Science (FBISE ICS)',
    duration: '2024 – 2026',
    score: '954 / 1100',
    percentage: '86.7%',
    boardOrCampus: 'Federal Board (FBISE)',
    label: 'Intermediate · FBISE ICS',
    description:
      'Completed FBISE ICS (FSc) in Computer Science, Mathematics, and Physics with 954 out of 1100 marks under the Federal Board.',
    highlights: [
      'Scored 954 / 1100 (86.7%) in FBISE ICS examinations',
      'Strong foundation in programming logic and mathematics',
      'Active in inter-school debate, athletics, and cricket',
    ],
  },
  {
    id: 'spsc-matric',
    institution: 'Springfield Public School (SPSC)',
    degree: 'Matriculation in Computer Science',
    duration: '2022 – 2024',
    score: '924 / 1100',
    percentage: '84.0%',
    boardOrCampus: 'Federal Board (FBISE)',
    label: 'Matriculation',
    description:
      'Completed Secondary School Certificate in Computer Science with a strong Federal Board score alongside extracurricular leadership.',
    highlights: [
      'Achieved 924 / 1100 (84.0%) under Federal Board (FBISE)',
      '1st Position winner in school Urdu Debate competition',
      'Built early interest in logic puzzles and digital media',
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'ai-web-dev',
    role: 'Web Development using AI',
    company: 'Personal Web Projects',
    location: 'Rawalpindi & Islamabad',
    period: 'Ongoing',
    description:
      'Designing, building, and deploying clean, mobile-friendly concept websites as self-initiated projects using AI-assisted web development workflows.',
    achievements: [
      'Created and deployed 7 personal web projects on Netlify (Codexam, Obee’s Saloon, UJ’s Saloon, Chees O’Clock, Molvi on Snacks, The Dentist Clinic, and Vision Fitness).',
      'Uses modern AI-assisted development tools alongside React, TypeScript, and Tailwind CSS for clean layout iteration and build quality.',
      'Focuses on responsive mobile design, clear visual hierarchy, and practical interactive flows.',
    ],
    skillsUsed: ['Web Development using AI', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
  },
];

export const WEB_PROJECTS: Project[] = [
  {
    id: 'codexam',
    title: 'Codexam',
    category: 'Coding',
    conceptType: 'Coding & Exam Platform',
    description:
      'A clean web platform I created for coding practice, technical assessments, and structured exam workflows with an intuitive, distraction-free interface.',
    tags: ['Web Development using AI', 'React', 'Tailwind CSS', 'Netlify'],
    features: ['Coding Exam Interface', 'Structured Assessment Flow', 'Responsive Layout', 'Live on Netlify'],
    liveUrl: 'https://codexam.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'obees-saloon',
    title: 'Obee’s Saloon',
    category: 'Salon',
    conceptType: 'Beauty & Grooming Concept',
    description:
      'A clean, mobile-first concept website I created for Obee’s Saloon featuring treatment menus, pricing sections, and an appointment booking interface.',
    tags: ['Web Development using AI', 'React', 'Tailwind CSS', 'Netlify'],
    features: ['Service Menu & Pricing', 'Booking UI Flow', 'Mobile Touch Responsive', 'Live on Netlify'],
    liveUrl: 'https://obee-s-saloon.netlify.app',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'ujs-saloon',
    title: 'UJ’s Saloon',
    category: 'Salon',
    conceptType: 'Hair & Styling Concept',
    description:
      'A refined concept website built for UJ’s Saloon presenting styling packages, grooming services, and streamlined appointment links.',
    tags: ['Web Development using AI', 'React', 'Tailwind CSS', 'Netlify'],
    features: ['Styling Packages', 'Appointment CTA', 'Fast Page Load', 'Live on Netlify'],
    liveUrl: 'https://uj-s-saloon.netlify.app',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'chees-o-clock',
    title: 'Chees O’Clock Restaurant',
    category: 'Restaurant',
    conceptType: 'Dining & Fast Food Concept',
    description:
      'An interactive digital menu and ordering concept created for Chees O’Clock with category filters, combo highlights, and an order flow.',
    tags: ['Web Development using AI', 'Digital Menu', 'Responsive UI', 'Netlify'],
    features: ['Categorized Food Menu', 'Interactive Order Flow', 'Featured Deals', 'Live on Netlify'],
    liveUrl: 'https://cheez-o-clock.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'molvi-on-snacks',
    title: 'Molvi on Snacks',
    category: 'Restaurant',
    conceptType: 'Snacks & Street Food Concept',
    description:
      'A crisp, mobile-friendly website project created for Molvi on Snacks showcasing signature snack items, quick menu browsing, and ordering layout.',
    tags: ['Web Development using AI', 'React', 'Tailwind CSS', 'Netlify'],
    features: ['Snack Menu Showcase', 'Quick Order Flow', 'Mobile Touch Responsive', 'Live on Netlify'],
    liveUrl: 'https://molvi-on-snackss.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'dentist-clinic',
    title: 'The Dentist Clinic',
    category: 'Clinic',
    conceptType: 'Dental Healthcare Concept',
    description:
      'A clear healthcare concept website created for The Dentist Clinic outlining dental treatments, doctor schedules, and consultation booking UI.',
    tags: ['Web Development using AI', 'Healthcare UI', 'Booking Form', 'Netlify'],
    features: ['Treatment Guides', 'Consultation Form UI', 'Direct Contact Layout', 'Live on Netlify'],
    liveUrl: 'https://the-dentist-clinic.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'vision-fitness',
    title: 'Vision Fitness Gym',
    category: 'Gym',
    conceptType: 'Fitness Club Concept',
    description:
      'A structured concept website created for Vision Fitness highlighting membership plans, trainer profiles, and daily gym schedules.',
    tags: ['Web Development using AI', 'React', 'Membership UI', 'Netlify'],
    features: ['Membership Plans', 'Trainer Directory', 'Class Schedules', 'Live on Netlify'],
    liveUrl: 'https://vision-fiitness.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
];

export const SKILLS_CATEGORIES: SkillGroup[] = [
  {
    name: 'Web Development using AI',
    subtitle: 'Core Engineering & AI Workflows',
    skills: [
      { name: 'AI-Assisted Web Development', detail: 'Rapid prototyping, structured UI builds, and clean iteration using modern AI tools.' },
      { name: 'React & TypeScript', detail: 'Component-driven interfaces with strict type safety and predictable state.' },
      { name: 'Tailwind CSS & Responsive UI', detail: 'Minimalist, accessible layouts tuned for both desktop and mobile screens.' },
      { name: 'Software Engineering Foundations', detail: 'Developing core programming and problem-solving skills at FAST-NUCES.' },
    ],
  },
  {
    name: 'Deployment & Web Tooling',
    subtitle: 'Hosting & Build Workflow',
    skills: [
      { name: 'Netlify & Railway Hosting', detail: 'Deploying and maintaining personal web projects on modern cloud platforms.' },
      { name: 'Git & GitHub', detail: 'Version control, structured commits, and organized project repositories.' },
      { name: 'UI Structure & Layout Clarity', detail: 'Turning concept ideas into clean, easy-to-navigate web interfaces.' },
      { name: 'Vite Build Optimization', detail: 'Fast bundle generation and clean asset management.' },
    ],
  },
  {
    name: 'Media & MNAX Studios',
    subtitle: 'Content & Creative Direction',
    skills: [
      { name: 'Video Editing', detail: 'Pacing, cuts, visual transitions, and storytelling for YouTube and Instagram.' },
      { name: 'MNAX Studios Production', detail: 'Managing content creation across @mnaxstudios on YouTube and Instagram.' },
      { name: 'Audio Sync & Sound Design', detail: 'Clean voice balancing, beat alignment, and music integration.' },
      { name: 'Public Speaking & Debate', detail: '1st Position Urdu Debate winner with clear presentation confidence.' },
    ],
  },
];
