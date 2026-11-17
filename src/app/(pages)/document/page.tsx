import { DocumentBanner, DriverDocuments, DocumentsCard } from "@/widgets";
import { DocumentPageHero } from "./DocumentPageHero";

const page = () => {
  return (
    <div>
      <DocumentPageHero />
      <DocumentBanner />
      <DriverDocuments />
      <DocumentsCard />
    </div>
  );
};

export default page;
