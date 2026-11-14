import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchDocumentBanner } from "../api/fetchDocuments";

export const useDocumentBanner = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["document-banner", currentLang],
    queryFn: () => fetchDocumentBanner(currentLang),
  });
};
