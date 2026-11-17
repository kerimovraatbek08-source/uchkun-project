"use client";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchPrintingBanner,  fetchPrintingFlagman, fetchPrintingInfo } from "@/app/(pages)/priting/api/fetchPriting";


export const usePrintingBanner = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["print-banner", currentLang],
    queryFn: () => fetchPrintingBanner(currentLang),
  });
};

export const usePrintingFlagman = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["print-flagman", currentLang],
    queryFn: () => fetchPrintingFlagman(currentLang),
  });
};

export const usePrintingInfo = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["print-info", currentLang],
    queryFn: () => fetchPrintingInfo(currentLang),
  });
};