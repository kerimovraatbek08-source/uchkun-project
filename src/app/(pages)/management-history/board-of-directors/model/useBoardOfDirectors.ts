import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchBoardOfDirectors } from "../api/fetchBoardOfDirectors";

export const useBoardOfDirectors = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["board-of-directors", currentLang],
    queryFn: () => fetchBoardOfDirectors(currentLang),
  });
};
