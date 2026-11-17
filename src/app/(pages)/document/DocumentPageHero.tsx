"use client";

import { PageHero } from "@/shared/ui/PageHero";
import { useDocumentBanner } from "./model/useDocuments";
import { useTranslations } from "next-intl";
import { BASE_URL } from "@/shared/constants/baseUrl";

export function DocumentPageHero() {
  const t = useTranslations("Navigation");
  const { data } = useDocumentBanner();

  const bgImage = data?.image
    ? data.image.startsWith("http")
      ? data.image
      : `${(BASE_URL || "").replace(/\/$/, "")}${data.image}`
    : "/fon.svg";

  return (
    <PageHero
      title={data?.title}
      description={data?.description}
      breadcrumbs={[
        { label: t("activities"), href: "" },
        { label: `${data?.title}`, href: "/document" },
      ]}
      bgImage={bgImage}
    />
  );
}
