import { PageHero } from "@/shared/ui/PageHero";
import { EnterpriseDocuments } from "./EnterpriseDocuments";
import { EnterpriseDirections } from "./EnterpriseDirections";
import { EnterprisePartnership } from "./EnterprisePartnership";

export function EnterprisePage() {
  return (
    <main className="bg-[#f7f7f7]">
      <PageHero
        title="О предприятии"
        description="Надёжный партнёр в сфере промышленного производства и инновационных решений"
        breadcrumbs={[{ label: "О нас", href: "/enterprise" }, { label: "О предприятии", href: "/enterprise" }]}
        bgImage="/figma/ce9aa.png"
      />
      <div className="mx-auto w-full max-w-[1440px] bg-[#f8f8f8] px-[10px] py-8 min-[640px]:px-12 min-[640px]:py-16 lg:px-16">
        <EnterpriseDocuments />
        <EnterprisePartnership />
        <EnterpriseDirections />
      </div>
    </main>
  );
}
