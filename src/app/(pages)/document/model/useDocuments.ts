"use client";
import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchDocumentBanner, fetchDocuments} from "@/app/(pages)/document/api/fetchDocuments";

export const useDocumentBanner = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["document-banner", currentLang],
    queryFn: () => fetchDocumentBanner(currentLang),
  });
};
export const useDocuments = () => {
  const currentLang = useLocale();


  return useQuery({
    queryKey: ["document-section", currentLang],
    queryFn: () => fetchDocuments(currentLang),
  });
};