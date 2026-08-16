import { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: 'Derick Rono',
    role: 'Software Engineer',
    education: '3rd Year Software Engineering Student',
    university: 'Multimedia University of Kenya',
    primaryFocus: 'Software Engineering / Backend Development',
  },
  techStack: {
    primary: ['JavaScript', 'TypeScript', 'NestJS', 'PostgreSQL'],
    categories: {
      frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'],
      backend: ['TypeScript', 'NestJS'],
      databases: ['PostgreSQL', 'MongoDB', 'Supabase'],
      languages: ['Python'],
      tools: ['Git', 'Ubuntu', 'Vercel']
    },
    currentFocus: 'I\'m currently focused on going deeper into backend engineering and learning how to build reliable, maintainable systems and products.'
  },
  projects: [
    {
      id: 'lunelle-backend',
      number: '01',
      title: 'Lunelle E-Commerce Backend',
      category: 'BACKEND / API',
      description: 'I built Lunelle\'s backend as a modular e-commerce REST API using NestJS, TypeScript, and MongoDB. It provides authentication, product catalog management, variants, cart and checkout processing, orders, promotions, wishlists, reviews, notifications, and newsletter subscriptions.',
      technologies: ['NestJS', 'TypeScript', 'MongoDB', 'Mongoose', 'JWT', 'Passport.js'],
      githubUrl: 'https://github.com/codedbyte/lunelle-backend',
      image: '/images/project1.png',
      imageAlt: 'Lunelle e-commerce admin dashboard',
      imageWidth: 1356,
      imageHeight: 595,
      isFeatured: true,
    },
    {
      id: 'lunelle-product-manager',
      number: '02',
      title: 'Lunelle Product Manager',
      category: 'FULL-STACK / PRODUCT',
      description: 'I built this full-stack e-commerce platform combining a customer storefront with a protected administration dashboard for managing products, inventory, orders, and store activity. It includes a customer-facing shopping experience and a protected administration experience with analytics and revenue visualization.',
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Lucide React'],
      githubUrl: 'https://github.com/codedbyte/product-manager',
      liveUrl: 'https://lunelle-management.vercel.app',
      image: '/images/project2.png',
      imageAlt: 'Lunelle product management storefront and dashboard',
      imageWidth: 1356,
      imageHeight: 595,
      isFeatured: true,
    },
    {
      id: 'spotify-clone',
      number: '03',
      title: 'Spotify Clone',
      category: 'FRONTEND / UI',
      description: 'I built this Spotify-inspired music streaming interface as a frontend challenge to deepen my React and responsive UI development skills. Highlights include a responsive interface, music player UI, playlist and album views, and sidebar navigation.',
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
      githubUrl: 'https://github.com/codedbyte/spotify-clone',
      liveUrl: 'https://spotify-clone-ashen-phi.vercel.app/',
      image: '/images/project3.png',
      imageAlt: 'Spotify-inspired music streaming interface',
      imageWidth: 1356,
      imageHeight: 595,
      isFeatured: true,
    },
  ],
  journey: {
    education: {
      institution: 'Multimedia University of Kenya',
      program: 'Bachelor of Science in Software Engineering',
      startDate: 'September 2024',
      expectedEndDate: 'April 2028',
      currentStatus: 'Currently in 3rd Year',
    },
    credentials: [
      {
        name: 'Legacy Responsive Web Design',
        issuer: 'freeCodeCamp',
        date: 'June 2024',
      },
      {
        name: 'Python Developer',
        issuer: 'SoloLearn',
        date: 'November 2025',
      },
      {
        name: 'AI for Software Developers',
        issuer: 'Moringa School',
        date: 'December 2025',
      },
    ],
    currentDirection: {
      positioning: 'I\'m currently focusing on backend engineering and product development.',
      focusAreas: 'Building scalable APIs, database architecture, and full-stack product development.',
      founder: {
        role: 'Founder',
        company: 'Pullstack',
        description: 'I also founded Pullstack, where I work on larger software projects and solutions.',
        url: 'https://pullstack.net',
      },
    },
  },
  contact: {
    email: 'codedbyteofficial@gmail.com',
    socials: {
      github: 'https://github.com/codedbyte',
      linkedin: 'https://www.linkedin.com/in/derickrono',
      x: 'https://x.com/codedbyte',
      instagram: 'https://www.instagram.com/codedbyte',
      leetcode: 'https://leetcode.com/u/byderickrono/',
    },
    pullstack: 'https://pullstack.net',
  },
};
