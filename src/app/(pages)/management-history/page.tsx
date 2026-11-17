"use client";

import { PageHero } from "@/shared/ui/PageHero";
import {
  BoardOfDirectorsSection,
  ManagementTeamSection,
  HistoryEventsSection,
} from "@/widgets/management-history-sections";
import { useManagementHistory } from "./model/useManagementHistory";
import { BASE_URL } from "@/shared/constants/baseUrl";

export default function ManagementHistoryPage() {
  const { data, isLoading } = useManagementHistory();

  const bgImage = data?.page?.image
    ? data.page.image.startsWith("http")
      ? data.page.image
      : `${(BASE_URL || "").replace(/\/$/, "")}${data.page.image}`
    : "/Фон.png";

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="w-10 h-10 border-4 border-custom-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={data?.page?.title ?? "Управление и история"}
        description={data?.page?.description ?? ""}
        breadcrumbs={[
          { label: "О нас", href: "" },
          {
            label: data?.page?.title ?? "Управление и история",
            href: "/management-history",
          },
        ]}
        bgImage={bgImage}
      />

      <div className="container mt-[60px] sm:mt-[40px] space-y-[60px] lg:space-y-[80px]">
        <BoardOfDirectorsSection
          title={data?.page?.directors_title}
          allMembersLabel={data?.page?.all_members_label}
          allMembersUrl="/management-history/board-of-directors"
          directors={data?.directors}
        />

        <ManagementTeamSection
          title={data?.page?.leadership_title}
          allMembersLabel={data?.page?.all_members_label}
          allMembersUrl="/management-history/management-team"
          leaders={data?.leaders}
        />

        <HistoryEventsSection
          title={data?.page?.history_title}
          events={data?.history}
        />
      </div>
    </main>
  );
}
