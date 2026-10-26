import { PageHero } from "@/shared/ui/PageHero";
import { VacanciesCard } from "@/widgets/vacancies-sections/vacancies-card/VacanciesCard";

export default function VacanciesPage() {
  return (
    <div className="bg-[#F2F4F7]">
      <PageHero
        title="Вакансии"
        bgImage="/Фон.png"
        description="Мы всегда ищем талантливых и целеустремлённых людей, которые хотят развиваться вместе с нами."
        breadcrumbs={[
          { label: 'Вакансии', href: '/vacancies' },
        ]}
      />
      <VacanciesCard />
    </div>
  );
}
