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
}
