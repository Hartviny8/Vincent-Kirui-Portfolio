/**
 * Content shapes for the portfolio.
 *
 * Optional fields exist so that information ABSENT from the CV can simply be
 * omitted — the UI hides whatever isn't provided rather than inventing filler.
 * Notably: there are no proficiency percentages or "years of experience" fields,
 * because the CV does not state any.
 */

export type ProjectStatus = 'Live' | 'In Development';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** Free-form; the Projects filter tabs are derived from these values. */
  category: string;
  image: string;
  techStack: string[];
  status: ProjectStatus;
  features?: string[];
  highlights?: string[];
  role?: string;
  demoUrl?: string;
  githubUrl?: string;
  /**
   * Caption shown beneath the cover image. Set this on any project whose
   * screenshot contains placeholder organisations, names or figures, so a
   * viewer is never left to assume a real client deployment.
   */
  imageNote?: string;
  /**
   * Extra screenshots shown in the project modal, beneath the cover.
   * NEVER add a screenshot containing a real person's contact details.
   */
  gallery?: { src: string; caption: string }[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description?: string;
  skills: { name: string }[];
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  techUsed?: string[];
}

export interface Experience {
  id: string;
  role: string;
  companyOrOrg: string;
  description: string;
  achievements: string[];
  skills: string[];
  type: 'education' | 'freelance' | 'remote' | 'volunteer';
  /** Omitted when the CV does not state a period. */
  period?: string;
  /** Omitted when the CV does not state a location. */
  location?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  icon: string;
  skills: string[];
  /** Only set when a genuine, checkable record exists. */
  credentialId?: string;
  verifyUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  description: string;
  icon: string;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
  useCase: string;
}
