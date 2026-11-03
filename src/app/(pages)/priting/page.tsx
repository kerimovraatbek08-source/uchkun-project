import FlagmanSection from "@/widgets/priting-section/flagman/FlagmanSection";
import { PageHero } from "@/shared/ui/PageHero";
import { Info } from "@/widgets/priting-section/info-section/Info";

const page = () => {
  return (
    <div>
      <PageHero
        title="Печать книг"
        description="Современные технологии, надежная защита и высокий уровень качества."
        breadcrumbs={[
          { label: "Деятельность", href: "/" },
          { label: "Печать книг", href: "/priting" },
        ]}
        bgImage="/fon.svg"
      />

      <FlagmanSection />
      <Info />
    </div>
  );
};

export default page;
