"use client";

import { useTranslations } from "next-intl";
import { PageHero } from "@/shared/ui/PageHero";
import { SecurityPrintingBottom } from "./SecurityPrintingBottom";
import { SecurityPrintingSection } from "./SecurityPrintingSection";
import { useSecurityPrinting } from "./model/useSecurityPrinting";

export default function SecurityPrintingPage() {
  const t = useTranslations("Navigation");
  const pageT = useTranslations("Printing");
  const { data } = useSecurityPrinting();

  return (
    <div>
      <PageHero
        title={data?.hero_title ?? pageT("securePrinting")}
        description={data?.hero_description ?? ""}
        breadcrumbs={[
          { label: t("activities"), href: "" },
          {
            label: data?.hero_title ?? pageT("securePrinting"),
            href: "/security-printing",
          },
        ]}
        bgImage={data?.hero_image ?? "/fon.svg"}
      />

      {data && (
        <>
          <SecurityPrintingSection
            title={data.banknote_title}
            description={data.banknote_description}
            image={data.banknote_image}
            features={data.banknote_features}
          />
          <SecurityPrintingSection
            title={data.excise_title}
            description={data.excise_description}
            image={data.excise_image}
            features={data.excise_features}
            imageFirst
          />
          <SecurityPrintingBottom
            title={data.bottom_title}
            description={data.bottom_description}
            benefits={data.benefits}
          />
        </>
      )}
    </div>
  );
}
