"use client";

import { ContactsPage } from "@/widgets/contacts";
import { PageHero } from "@/shared/ui/PageHero";
import { useTranslations } from "next-intl";
import { useContacts } from "./model/useContacts";

export default function Page() {
  const t = useTranslations("Contacts");
  const { data } = useContacts();
  const title = data?.banner.title || t("heroTitle");

  return (
    <div>
      <PageHero
        title={title}
        bgImage={data?.banner.image || "/Фон.png"}
        description={data?.banner.description || t("heroDescription")}
        breadcrumbs={[{ label: title, href: "/contacts" }]}
      />
      <ContactsPage />
    </div>
  );
}
