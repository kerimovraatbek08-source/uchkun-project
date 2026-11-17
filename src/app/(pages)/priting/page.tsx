"use client";
import FlagmanSection from "@/widgets/priting-section/flagman/FlagmanSection";
import { PageHero } from "@/shared/ui/PageHero";
import { Info } from "@/widgets/priting-section/info-section/Info";
import { usePrintingBanner } from "./model/usePriting";

const page = () => {
 
  const { data } = usePrintingBanner();


  return (
    <div>
      <PageHero
        title={data?.banner_title || "Печать книг"}
        description={data?.banner_description || "Современные технологии, надежная защита и высокий уровень качества."}
        breadcrumbs={[
          { label: "Деятельность", href: "/" },
          { label: "Печать книг", href: "/printing" },
        ]}
        bgImage="/fon.svg"
      />

      <FlagmanSection />
      <Info />
    </div>
  );
};

export default page;
