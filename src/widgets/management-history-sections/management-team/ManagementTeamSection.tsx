"use client";

import { FC } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PersonCard } from "@/shared/ui/PersonCard";
import { BASE_URL } from "@/shared/constants/baseUrl";
import type { PersonProps } from "../board-of-directors/BoardOfDirectorsSection";

interface ManagementTeamSectionProps {
  isFull?: boolean;
  title?: string;
  allMembersLabel?: string;
  allMembersUrl?: string;
  leaders?: PersonProps[];
}

const getImageUrl = (img?: string | null) => {
  if (!img) return "/Директор.png";
  return img.startsWith("http")
    ? img
    : `${(BASE_URL || "").replace(/\/$/, "")}${img}`;
};

export const ManagementTeamSection: FC<ManagementTeamSectionProps> = ({
  isFull = false,
  title,
  allMembersLabel,
  allMembersUrl = "/management-history/management-team",
  leaders = [],
}) => {
  const t = useTranslations("Management");
  const sectionTitle = title ?? t("leaders");
  const mobileSectionTitle = sectionTitle.replace(
    /^Руководящий(?=\s|$)/i,
    "Рук",
  );
  const viewAllLabel = allMembersLabel ?? t("allMembers");
  const visibleLeaders = isFull ? leaders : leaders.slice(0, 4);

  const words = viewAllLabel.trim().split(/\s+/);
  const firstWord = words[0] ?? "";
  const restWords = words.slice(1).join(" ");

  return (
    <section>
      <div className="flex justify-between items-start gap-4 mb-[30px] md:mb-[40px]">
        <div>
          <h2 className="text-[36px] sm:text-[48px] font-semibold text-custom-primary leading-[1.1] tracking-tight">
            {mobileSectionTitle !== sectionTitle ? (
              <>
                <span className="sm:hidden">{mobileSectionTitle}</span>
                <span className="hidden sm:inline">{sectionTitle}</span>
              </>
            ) : (
              sectionTitle
            )}
          </h2>
          <div className="w-[57px] h-[2px] bg-custom-secondary mt-[12px] md:mt-[16px]"></div>
        </div>

        {isFull ? (
          <Link
            href="/management-history"
            className="group flex items-center gap-[10px] sm:gap-[12px] text-[24px] sm:text-[28px] font-semibold text-custom-primary leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
          >
            <svg
              className="w-[25px] h-[25px] sm:w-[33px] sm:h-[33px] transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            <span>{t("back")}</span>
          </Link>
        ) : (
          <Link
            href={allMembersUrl || "/management-history/management-team"}
            className="group grid grid-cols-[auto_1fr] items-center gap-x-[8px] gap-y-[2px] sm:flex sm:items-center sm:gap-0 text-[24px] sm:text-[28px] font-semibold text-custom-primary leading-[1.1] sm:leading-none mt-[8px] hover:opacity-80 transition-opacity shrink-0"
          >
            <span className="row-start-1 col-start-1">{firstWord}</span>
            {restWords && (
              <span className="row-start-2 col-span-2 sm:ml-[0.25em]">
                {restWords}
              </span>
            )}
            <svg
              className="row-start-1 col-start-2 justify-self-start w-[25px] h-[25px] sm:w-[33px] sm:h-[33px] sm:ml-[10px] transform group-hover:translate-x-1 transition-transform shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {visibleLeaders.map((person, index) => (
          <div
            key={person.id}
            className={
              !isFull
                ? `${index === 1 ? "hidden sm:block" : ""} ${index >= 2 ? "hidden lg:block" : ""}`
                : ""
            }
          >
            <PersonCard
              name={person.full_name}
              role={person.position}
              imageUrl={getImageUrl(person.image)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
