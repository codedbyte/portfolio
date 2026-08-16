import { portfolioData } from '@/data/portfolio';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">
        {portfolioData.personalInfo.name}
      </h1>
      <p className="text-xl opacity-70">
        Portfolio coming together.
      </p>
    </main>
  );
}
