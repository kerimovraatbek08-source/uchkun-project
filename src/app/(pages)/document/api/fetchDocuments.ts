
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

export interface DocumentFeature {
  id: number;
  title: string;
  description: string;
  icon: string | null;
  order: number;
}

export interface Document {
  id: number;
  title: string;
  description: string;
  image: string | null;
  order: number;
  features: DocumentFeature[];
}

export const fetchDocuments = (locale: string = "ru") =>
  $api.get<Document[], Document[]>("/documents/sections", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });



