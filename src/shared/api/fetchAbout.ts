import { $api } from "./api";

export interface AboutDocumentItem {
  id: number;
  title: string;
  file: string;
}

export interface AboutFeature {
  id: number;
  title: string;
  icon: string | null;
}

export interface AboutActivity {
  id: number;
  title: string;
  description: string;
  image: string | null;
  number: string;
}

export interface AboutResponse {
  hero: { title: string; subtitle: string; image: string | null };
  documents: { title: string; description: string; image: string | null; items: AboutDocumentItem[] };
  partnership: { title: string; description: string; image: string | null; features: AboutFeature[] };
  activities: { title: string; items: AboutActivity[] };
  updated_at: string;
}

export const fetchAbout = () => $api.get<AboutResponse, AboutResponse>("/about/");
