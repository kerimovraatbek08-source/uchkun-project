"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import {
  fetchNewsBanner,
  fetchNewsDetail,
  fetchNews,
} from "../api/fetchNews";

export const useNewsBanner = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["news-banner", currentLang],
    queryFn: () => fetchNewsBanner(currentLang),
  });
};

export const useNews = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["news", currentLang],
    queryFn: () => fetchNews(currentLang),
  });
};

export const useNewsDetail = (id: number) => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["news-detail", id, currentLang],
    queryFn: () => fetchNewsDetail(id, currentLang),
    enabled: !!id,
  });
};