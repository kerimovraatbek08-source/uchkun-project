import type { Metadata } from "next";
import { EnterprisePage } from "@/widgets/enterprise";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  return {
    title: t("enterpriseTitle"),
    description: t("enterpriseDescription"),
  };
}

export default function Page() {
  return <EnterprisePage />;
}
