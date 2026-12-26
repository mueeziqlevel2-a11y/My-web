export interface Project {
  id: string;
  number: string;
  title: string;
  category: 'Studio' | 'Interactive' | 'Coding' | 'University' | 'Salon' | 'Clinic' | 'Gym' | 'Restaurant' | 'All';
  description: string;
  conceptType: string;
  tags: string[];
  features: string[];
  liveUrl?: string;
  stats?: string;
  accent: 'lime' | 'orange' | 'ink';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  score: string;
  percentage?: string;
  boardOrCampus: string;
  description: string;
  highlights: string[];
  label: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
  skillsUsed: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  position: string;
  description: string;
}

export interface RecreatedCertificate {
  id: string;
  kind: 'ieee-cert' | 'arduino-cert' | 'school-cert' | 'shield' | 'debate-trophy';
  heading: string;
  awardLabel: string;
  recipient: string;
  issuer: string;
  subIssuer?: string;
  sessionOrDate: string;
  details: string;
  accreditations?: string[];
  signatories?: { name: string; role: string }[];
  accentHex: string;
  imageSrc?: string;
  imageAlt?: string;
  rotateClass?: string;
  isShieldPhoto?: boolean;
}

export interface SkillCardItem {
  id: string;
  name: string;
  group: 'Core Build' | 'Workflow' | 'Deployment';
  shortNote: string;
  detail: string;
  usedIn: string;
}
