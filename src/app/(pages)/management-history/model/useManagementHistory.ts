import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchManagementHistory } from "../api/fetchManagementHistory";

export const useManagementHistory = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["management-history", currentLang],
    queryFn: () => fetchManagementHistory(currentLang),
  });
};
