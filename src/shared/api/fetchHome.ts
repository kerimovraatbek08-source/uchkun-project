import { $api } from "./api";

export interface HomeBanner {
  title: string;
  subtitle: string;
  button_text: string;
  button_url: string;
  image: string | null;
  order: number;
  is_active: boolean;
}

export interface HomeStatistic {
  id: number;
  value: string;
  label: string;
  order: number;
}

export interface HomeDirection {
  id: string;
  title: string;
  url: string;
  image: string | null;
}

export interface HomeNews {
  id?: number;
  title: string;
  image: string | null;
  short_description: string;
  url?: string;
  link?: string;
}

export interface HomeResponse {
  banners: HomeBanner[];
  about: {
    title: string;
    description: string;
    statistics: HomeStatistic[];
  };
  directions: HomeDirection[];
  news: HomeNews[];
}

export const fetchHome = () => $api.get<HomeResponse, HomeResponse>("/home/");
