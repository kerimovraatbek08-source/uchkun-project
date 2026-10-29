import { PageHero } from "@/shared/ui/PageHero";
import {
  BoardOfDirectorsSection,
  ManagementTeamSection,
  HistoryEventsSection,
} from "@/widgets/management-history-sections";

export default function ManagementHistoryPage() {
  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={
          <>
            Управление и <br /> история
          </>
        }
        description={
          <>
            Надежный партнер в сфере
            <br />
            промышленного производства и
            <br />
            инновационных решений
          </>
        }
        breadcrumbs={[
          { label: "О нас", href: "" },
          { label: "Управление и история", href: "/management-history" },
        ]}
        bgImage="/Фон.png"
      />

      <div className="container mt-[60px] sm:mt-[40px] space-y-[60px] lg:space-y-[80px]">
        <BoardOfDirectorsSection />
        <ManagementTeamSection />
        <HistoryEventsSection />
      </div>
    </main>
  );
}
