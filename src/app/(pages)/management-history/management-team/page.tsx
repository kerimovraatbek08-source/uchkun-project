import { PageHero } from "@/shared/ui/PageHero";
import { ManagementTeamSection } from "@/widgets/management-history-sections";

export default function ManagementTeamPage() {
  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={
          <>
            Руководящий <br /> состав
          </>
        }
        description="Руководство, структура управления и ключевые этапы развития предприятия"
        breadcrumbs={[
          { label: "Назад", href: "/management-history" }
        ]}
        bgImage="/Фон.png"
      />

      <div className="container mt-[60px] sm:mt-[40px]">
        <ManagementTeamSection isFull />
      </div>
    </main>
  );
}
