"use client"

import { PageHero } from "@/shared/ui/PageHero";
import { VacanciesCard } from "@/widgets/vacancies-sections/vacancies-card/VacanciesCard";
import { useVacancies } from "./model/useVacancies";
import { BASE_URL } from '@/shared/constants/baseUrl';

export default function VacanciesPage() {
  const { data } = useVacancies();

  const bgImage = data?.hero_image
    ? data.hero_image.startsWith("http")
      ? data.hero_image
      : `${(BASE_URL || "").replace(/\/$/, "")}${data.hero_image}`
    : "/fon.svg";

  return (
    <div className="bg-[#F2F4F7]">
      <PageHero
        title={data?.title}
        bgImage={bgImage}
        description={data?.description}
        breadcrumbs={[
          { label: `${data?.title}`, href: '/vacancies' },
        ]}
      />
      <VacanciesCard />
    </div>
  );
}
