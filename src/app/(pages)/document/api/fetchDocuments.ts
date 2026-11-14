import { $api } from "@/shared/api/api";

export interface DocumentBanner {
  id: number;
  title: string;
  description: string;
  image: string | null;
}

export const fetchDocumentBanner = (locale: string = "ru") =>
  $api.get<DocumentBanner, DocumentBanner>("/documents/banner/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
