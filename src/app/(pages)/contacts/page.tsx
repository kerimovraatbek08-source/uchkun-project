import type { Metadata } from "next";
import { ContactsPage } from "@/widgets/contacts";

export const metadata: Metadata = {
  title: "Контакты | Учкун",
  description: "Контактная информация и расположение офиса ОАО «Учкун».",
};

export default function Page() {
  return <ContactsPage />;
}
