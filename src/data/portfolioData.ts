import { CertificateItem, EducationItem, ExperienceItem, Project, SkillGroup } from '../types';

export const PERSONAL_INFO = {
  name: 'Mueez Ahmed',
  roleTitle: 'SE Student at FAST-NUCES Islamabad (2026 Intake · Ongoing)',
  specialty: 'Vibe Coder · Web Development using AI',
  tagline: 'Vibe Coder & SE Student at FAST-NUCES Islamabad · Web Development using AI',
  email: 'abumueez2008@gmail.com',
  location: 'Rawalpindi & Islamabad, Pakistan',
  linkedin: 'https://www.linkedin.com/in/mueez-ahmed-359087429/',
  instagramName: 'MNAX Studios',
  instagramHandle: 'mnaxstudios',
  instagramUrl: 'https://www.instagram.com/mnaxstudios/',
  youtubeName: 'MNAX Studios',
  youtubeHandle: '@mnaxstudios',
  youtubeUrl: 'https://www.youtube.com/@mnaxstudios',
  bio: 'I am a Vibe Coder and current Software Engineering (SE) student at FAST-NUCES Islamabad (admitted 2026, study ongoing). I enjoy building clean, mobile-responsive concept websites as personal web projects using AI-assisted workflows—exploring coding platforms, salons, clinics, gyms, and dining experiences.',
  avatarUrl: '/assets/aistudio/1794731321437_2c22fe2d.jpg',
  stats: [
    { label: 'Live Web Projects', value: '10 Live' },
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
      'Current Software Engineering (SE) student at FAST-NUCES Islamabad (took admission in 2026, study ongoing). Learning programming fundamentals while building personal web projects through vibe coding and AI.',
    highlights: [
      'Current SE Student at FAST-NUCES Islamabad (2026 Intake)',
      'Undergraduate study currently ongoing',
      'Building personal web projects through vibe coding using AI',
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
    role: 'Vibe Coding & Web Development using AI',
    company: 'Personal Web Projects',
    location: 'Rawalpindi & Islamabad',
    period: 'Ongoing',
    description:
      'Designing, building, and deploying clean, mobile-friendly concept websites as self-initiated projects through vibe coding and AI-assisted workflows.',
    achievements: [
      'Created and deployed 9 personal web projects on Netlify and built GearVault as a FAST-NUCES SE-B Group 08 university project on GitHub Pages.',
      'Uses AI-assisted vibe coding alongside React, TypeScript, and Tailwind CSS for fast iteration and clean layouts.',
      'Focuses on responsive mobile design, clear visual hierarchy, and practical interactive flows.',
    ],
    skillsUsed: ['Vibe Coding', 'Web Development using AI', 'React', 'TypeScript', 'Tailwind CSS', 'Netlify', 'GitHub Pages'],
  },
];

export const WEB_PROJECTS: Project[] = [
  {
    id: 'mnaaa',
    title: 'MNAAA',
    category: 'Studio',
    conceptType: 'Fresh Personal Build',
    description:
      'A fresh personal website I created and deployed on Netlify through vibe coding using AI, featuring a clean layout and smooth mobile responsiveness.',
    tags: ['Web Development using AI', 'Vibe Coding', 'Fresh Build', 'Netlify'],
    features: ['Fresh Personal Build', 'Clean Minimal UI', 'Mobile Responsive', 'Live on Netlify'],
    liveUrl: 'https://mnaaa.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
  {
    id: 'mnastudio',
    title: 'MNA Studio',
    category: 'Studio',
    conceptType: 'Fresh Personal Build · Studio',
    description:
      'A fresh personal studio website deployed on Netlify built using AI-assisted workflows, designed as a focused showcase for creative web work.',
    tags: ['Web Development using AI', 'Vibe Coding', 'Fresh Build', 'Netlify'],
    features: ['Fresh Personal Build', 'MNA Studio Showcase', 'Responsive Layout', 'Live on Netlify'],
    liveUrl: 'https://mnastudio.netlify.app/',
    stats: 'Personal Project · Netlify',
  },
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
    id: 'gearvault',
    title: 'GearVault',
    category: 'University',
    conceptType: 'University Project · SE-B Group 08',
    description:
      'A FAST-NUCES Software Engineering (SE-B, Group 08) university web project built to organize and showcase gear and equipment in a clean, structured vault interface.',
    tags: ['University Project', 'FAST-NUCES SE-B', 'Group 08', 'GitHub Pages'],
    features: ['FAST-NUCES SE-B Group 08', 'Structured Gear Catalog', 'Responsive Web UI', 'Live on GitHub Pages'],
    liveUrl: 'https://mueeziqlevel2-a11y.github.io/SE-B_Group08_GearVault/',
    stats: 'University Project · GitHub Pages',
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
    name: 'Vibe Coding & Web Building using AI',
    subtitle: 'AI Workflows & Prototyping',
    skills: [
      { name: 'Vibe Coding using AI', detail: 'Turning ideas into live, interactive websites rapidly using modern AI tools.' },
      { name: 'React & TypeScript', detail: 'Building clean, component-driven web interfaces with AI-assisted iteration.' },
      { name: 'Tailwind CSS & Responsive UI', detail: 'Minimalist, accessible layouts tuned for both desktop and mobile screens.' },
      { name: 'SE Student Foundations', detail: 'Developing core programming and problem-solving skills at FAST-NUCES Islamabad.' },
    ],
  },
  {
    name: 'Deployment & Web Tooling',
    subtitle: 'Hosting & Build Workflow',
    skills: [
      { name: 'Netlify & GitHub Pages', detail: 'Deploying and maintaining personal and university web projects on Netlify and GitHub Pages.' },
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
