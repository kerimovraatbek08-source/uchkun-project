import { $api } from "@/shared/api/api";

export interface NewsBanner {
  id: number;
  title: string;
  description: string;
  image: string | null;
}

export interface News {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    id: number;
    title: string;
    short_description: string;
    image: string | null;
    created_at: string;
  }[];
}


export interface NewsDetail {
  id: number;
  title: string;
  title_ru?: string;
  title_ky?: string;
  title_en?: string;
  short_description: string;
  short_description_ru?: string;
  short_description_ky?: string;
  short_description_en?: string;
  description: string;
  description_ru?: string;
  description_ky?: string;
  description_en?: string;
  image: string | null;
  created_at: string;
}


export const fetchNewsBanner = (locale: string = "ru") =>
  $api.get<NewsBanner, NewsBanner>("/news/banner/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });

export const fetchNews = (locale: string = "ru") =>
  $api.get<News, News>("/news/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });

export const fetchNewsDetail = (id: number, locale: string = "ru") =>
  $api.get<NewsDetail, NewsDetail>(`/news/${id}/`, {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
