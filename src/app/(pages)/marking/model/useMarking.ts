import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchMarking } from "../api/fetchMarking";

export const useMarking = () => {
  const currentLang = useLocale();
  
  return useQuery({
    queryKey: ["marking", currentLang],
    queryFn: () => fetchMarking(currentLang),
  });
}