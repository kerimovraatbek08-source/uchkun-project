"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHero } from "@/shared/ui/PageHero";
import { fetchAbout, type AboutResponse } from "@/shared/api/fetchAbout";
import { EnterpriseDocuments } from "./EnterpriseDocuments";
import { EnterpriseDirections } from "./EnterpriseDirections";
import { EnterprisePartnership } from "./EnterprisePartnership";
import { useLocale, useTranslations } from "next-intl";

export function EnterprisePage() {
  const locale = useLocale();
  const t = useTranslations("Enterprise");
  const { data } = useQuery<AboutResponse>({ queryKey: ["about", locale], queryFn: fetchAbout });
  const hero = data?.hero;

  return (
    <main className="bg-[#f7f7f7]">
      <PageHero
        title={hero?.title ?? t("heroTitle")}
        description={hero?.subtitle ?? t("heroDescription")}
        breadcrumbs={[{ label: t("aboutUs"), href: "/enterprise" }, { label: hero?.title ?? t("heroTitle"), href: "/enterprise" }]}
        bgImage={hero?.image ?? "/figma/ce9aa.png"}
      />
      <div className="mx-auto w-full max-w-[1440px] bg-[#f8f8f8] px-[10px] py-8 min-[640px]:px-12 min-[640px]:py-16 lg:px-16">
        <EnterpriseDocuments documents={data?.documents} />
        <EnterprisePartnership partnership={data?.partnership} />
        <EnterpriseDirections activities={data?.activities} />
      </div>
    </main>
  );
}
