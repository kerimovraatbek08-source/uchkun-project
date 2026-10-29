import { Hero } from '@/widgets/home-sections/hero/Hero';
import { AboutSection } from '@/widgets/home-sections/about/AboutSection';
import { DirectionsSection } from '@/widgets/home-sections/directions/DirectionsSection';
import { NewsSection } from '@/widgets/home-sections/news/NewsSection';

export default function Home() {
  // throw new error('Тестовая ошибка')
  return (
    <main className="home">
      <Hero />
      <AboutSection />
      <DirectionsSection />
      <NewsSection />
    </main>
  );
}
