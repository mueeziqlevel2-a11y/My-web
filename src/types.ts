export interface Project {
  id: string;
  title: string;
  category: 'Studio' | 'Coding' | 'University' | 'Salon' | 'Clinic' | 'Gym' | 'Restaurant' | 'All';
  description: string;
  conceptType: string;
  tags: string[];
  features: string[];
  liveUrl?: string;
  stats?: string;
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

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  position: string;
  description: string;
}

export interface SkillGroup {
  name: string;
  subtitle: string;
  skills: {
    name: string;
    detail: string;
  }[];
}
