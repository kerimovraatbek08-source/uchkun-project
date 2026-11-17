import { $api } from "@/shared/api/api";

export interface SecurityPrintingFeature {
  id: number;
  title: string;
  description?: string;
  icon: string | null;
}

export interface SecurityPrintingData {
  id: number;
  hero_title: string;
  hero_description: string;
  hero_image: string | null;
  banknote_title: string;
  banknote_description: string;
  banknote_image: string | null;
  banknote_features: SecurityPrintingFeature[];
  excise_title: string;
  excise_description: string;
  excise_image: string | null;
  excise_features: SecurityPrintingFeature[];
  bottom_title: string;
  bottom_description: string;
  benefits: SecurityPrintingFeature[];
}

export const fetchSecurityPrinting = (locale: string) =>
  $api.get<SecurityPrintingData, SecurityPrintingData>("/security-printing/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
