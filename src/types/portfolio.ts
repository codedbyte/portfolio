export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  isFeatured: boolean;
}

export interface Education {
  institution: string;
  program: string;
  startDate: string;
  expectedEndDate: string;
  currentStatus: string;
}

export interface Credential {
  name: string;
  issuer: string;
  date: string;
}

export interface CurrentDirection {
  positioning: string;
  focusAreas: string;
  founder: {
    role: string;
    company: string;
    description: string;
    url: string;
  };
}

export interface TechStack {
  primary: string[];
  categories: {
    frontend: string[];
    backend: string[];
    databases: string[];
    languages: string[];
    tools: string[];
  };
  currentFocus: string;
  futureDirection?: string;
}

export interface Contact {
  email: string;
  socials: {
    github: string;
    linkedin: string;
    x: string;
    instagram: string;
    leetcode: string;
  };
  pullstack: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    role: string;
    education: string;
    university: string;
    primaryFocus: string;
  };
  techStack: TechStack;
  projects: Project[];
  journey: {
    education: Education;
    credentials: Credential[];
    currentDirection: CurrentDirection;
  };
  contact: Contact;
}
