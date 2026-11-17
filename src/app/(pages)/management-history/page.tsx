"use client";

import { PageHero } from "@/shared/ui/PageHero";
import {
  BoardOfDirectorsSection,
  ManagementTeamSection,
  HistoryEventsSection,
} from "@/widgets/management-history-sections";
import { useManagementHistory } from "./model/useManagementHistory";
import { BASE_URL } from "@/shared/constants/baseUrl";
import { useTranslations } from "next-intl";

export default function ManagementHistoryPage() {
  const t = useTranslations("Management");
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
        title={data?.page?.title ?? t("pageTitle")}
        description={data?.page?.description ?? ""}
        breadcrumbs={[
          { label: t("aboutUs"), href: "" },
          {
            label: data?.page?.title ?? t("pageTitle"),
            href: "/management-history",
          },
        ]}
        bgImage={bgImage}
      />

      <div className="container mt-[60px] sm:mt-[40px] space-y-[60px] lg:space-y-[80px]">
        <BoardOfDirectorsSection
          title={data?.page?.directors_title ?? t("directors")}
          allMembersLabel={data?.page?.all_members_label ?? t("allMembers")}
          allMembersUrl="/management-history/board-of-directors"
          directors={data?.directors}
        />

        <ManagementTeamSection
          title={data?.page?.leadership_title ?? t("leaders")}
          allMembersLabel={data?.page?.all_members_label ?? t("allMembers")}
          allMembersUrl="/management-history/management-team"
          leaders={data?.leaders}
        />

        <HistoryEventsSection
          title={data?.page?.history_title ?? t("history")}
          events={data?.history}
        />
      </div>
    </main>
  );
}
