import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { Journey } from '@/components/sections/Journey';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Journey />
      </main>
    </>
  );
}
