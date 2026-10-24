import { PageHero } from "@/shared/ui/PageHero";
import { BoardOfDirectorsSection } from "@/widgets/management-history-sections";

export default function BoardOfDirectorsPage() {
  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={
          <>
            Совет <br /> директоров
          </>
        }
        description="Руководство, структура управления и ключевые этапы развития предприятия"
        breadcrumbs={[
          { label: "Назад", href: "/management-history" }
        ]}
        bgImage="/Фон.png"
      />

      <div className="container mt-[60px] sm:mt-[40px]">
        <BoardOfDirectorsSection isFull />
      </div>
    </main>
  );
}
