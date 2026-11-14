import { DocumentBanner, DriverDocuments, DocumentsCard } from "@/widgets";
import { PageHero } from "@/shared/ui/PageHero";

const page = () => {
  return (
    <div>
      <PageHero
        title="Документы"
        description="Современные технологии, надежная защита и высокий уровень качества."
        breadcrumbs={[
          { label: "Деятельность", href: "" },
          { label: "Документы", href: "/document" },
        ]}
        bgImage="/fon.svg"
      />
      <DocumentBanner />
      <DriverDocuments />
      <DocumentsCard />
    </div>
  );
};

export default page;
