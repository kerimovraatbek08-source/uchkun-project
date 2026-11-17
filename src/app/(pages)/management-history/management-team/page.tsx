"use client";

import { PageHero } from "@/shared/ui/PageHero";
import { ManagementTeamSection } from "@/widgets/management-history-sections";
import { useLeadership, useLeadershipBanner } from "./model/useManagementTeam";
import { BASE_URL } from "@/shared/constants/baseUrl";

export default function ManagementTeamPage() {
  const { data: leaders, isLoading: isLeadersLoading } = useLeadership();
  const { data: banner, isLoading: isBannerLoading } = useLeadershipBanner();

  const bgImage = banner?.image
    ? banner.image.startsWith("http")
      ? banner.image
      : `${(BASE_URL || "").replace(/\/$/, "")}${banner.image}`
    : "/Фон.png";

  if (isLeadersLoading || isBannerLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="w-10 h-10 border-4 border-custom-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="w-full pb-24 bg-[#FAFAFA] overflow-hidden">
      <PageHero
        title={banner?.title ?? "Руководящий состав"}
        description={banner?.description ?? ""}
        breadcrumbs={[
          { label: "О нас", href: "" },
          { label: "Управление и история", href: "/management-history" },
          {
            label: banner?.title ?? "Руководящий состав",
            href: "/management-history/management-team",
          },
        ]}
        bgImage={bgImage}
      />

      <div className="container mt-15 sm:mt-10">
        <ManagementTeamSection isFull leaders={leaders} />
      </div>
    </main>
  );
}
