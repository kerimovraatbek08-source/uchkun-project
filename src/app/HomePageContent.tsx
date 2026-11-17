"use client";

import { useQuery } from "@tanstack/react-query";
import { Hero } from "@/widgets/home-sections/hero/Hero";
import { AboutSection } from "@/widgets/home-sections/about/AboutSection";
import { DirectionsSection } from "@/widgets/home-sections/directions/DirectionsSection";
import { NewsSection } from "@/widgets/home-sections/news/NewsSection";
import { fetchHome, type HomeResponse } from "@/shared/api/fetchHome";

export function HomePageContent() {
  const { data } = useQuery<HomeResponse>({
    queryKey: ["home"],
    queryFn: fetchHome,
  });

  return (
    <main className="home">
      <Hero banners={data?.banners} />
      <AboutSection about={data?.about} />
      <DirectionsSection directions={data?.directions} />
      <NewsSection news={data?.news} />
    </main>
  );
}
