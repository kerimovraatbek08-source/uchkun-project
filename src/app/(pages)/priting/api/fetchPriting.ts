import { $api } from "@/shared/api/api";

export interface PrintingBanner {
  id: number;
  banner_title: string;
  banner_description: string;
  image: string | null;
}
export interface PrintingFlagman {
  id: number;
  about_title: string;
  about_description: string;
  image: string | null;
  about_image_caption: string;
}
export interface PrintingAdvantage {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface PrintingInfo {
  advantages: PrintingAdvantage[];
  quote: string;
}

export const fetchPrintingBanner = (locale: string = "ru") =>
  $api.get<PrintingBanner, PrintingBanner>("/print-books/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
export const fetchPrintingFlagman = (locale: string = "ru") =>
  $api.get<PrintingFlagman, PrintingFlagman>("/print-books/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
export const fetchPrintingInfo = (locale: string = "ru") =>
  $api.get<PrintingInfo, PrintingInfo>("/print-books/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
