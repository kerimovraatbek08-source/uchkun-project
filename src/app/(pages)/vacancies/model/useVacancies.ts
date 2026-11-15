import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchVacancies } from "../api/fetchVacancies";

export const useVacancies = () => {
  const currentLang = useLocale();  
  
  return useQuery({
    queryKey: ["vacancies", currentLang],
    queryFn: () => fetchVacancies(currentLang),
  });
}