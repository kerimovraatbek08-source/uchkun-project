import type { Metadata } from "next";
import { EnterprisePage } from "@/widgets/enterprise";

export const metadata: Metadata = {
  title: "О предприятии | Учкун",
  description: "Информация о предприятии ОАО «Учкун».",
};

export default function Page() {
  return <EnterprisePage />;
}
