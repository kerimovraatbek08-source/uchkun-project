"use client";
import FlagmanSection from "@/widgets/priting-section/flagman/FlagmanSection";
import { PageHero } from "@/shared/ui/PageHero";
import { Info } from "@/widgets/priting-section/info-section/Info";
import { usePrintingBanner } from "./model/usePriting";
import { useTranslations } from "next-intl";

const page = () => {
  const t = useTranslations("Printing");
  const { data } = usePrintingBanner();


  return (
    <div>
      <PageHero
        title={data?.banner_title || t("title")}
        description={data?.banner_description || t("description")}
        breadcrumbs={[
          { label: t("activities"), href: "/" },
          { label: data?.banner_title || t("title"), href: "/priting" },
        ]}
        bgImage="/fon.svg"
      />

      <FlagmanSection />
      <Info />
    </div>
  );
};

export default page;
