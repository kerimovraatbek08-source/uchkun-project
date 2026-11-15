"use client";

import { PageHero } from "@/shared/ui/PageHero";
import { BoardOfDirectorsSection } from "@/widgets/management-history-sections";
import { useBoardOfDirectors } from "./model/useBoardOfDirectors";
import { BASE_URL } from "@/shared/constants/baseUrl";

export default function BoardOfDirectorsPage() {
  const { data, isLoading } = useBoardOfDirectors();

  const bgImage = data?.hero_image
    ? data.hero_image.startsWith("http")
      ? data.hero_image
      : `${(BASE_URL || "").replace(/\/$/, "")}${data.hero_image}`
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
        title={data?.hero_title ?? "Совет директоров"}
        description={data?.hero_description ?? ""}
        breadcrumbs={[
          { label: "О нас", href: "" },
          { label: "Управление и история", href: "/management-history" },
          {
            label: data?.hero_title ?? "Совет директоров",
            href: "/management-history/board-of-directors",
          },
        ]}
        bgImage={bgImage}
      />

      <div className="container mt-[60px] sm:mt-[40px]">
        <BoardOfDirectorsSection
          isFull
          title={data?.page_title}
          directors={data?.directors}
        />
      </div>
    </main>
  );
}
