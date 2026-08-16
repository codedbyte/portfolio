export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  isFeatured: boolean;
  category: string;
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

export interface PortfolioData {
  personalInfo: {
    name: string;
    role: string;
    education: string;
    university: string;
    primaryFocus: string;
  };
  skills: string[];
  projects: Project[];
  journey: {
    education: Education;
    credentials: Credential[];
    currentDirection: CurrentDirection;
  };
}
