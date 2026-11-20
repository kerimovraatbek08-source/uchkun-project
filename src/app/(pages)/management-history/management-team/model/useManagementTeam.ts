import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import {
  fetchLeadership,
  fetchLeadershipBanner,
} from "../api/fetchManagementTeam";

export const useLeadership = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["leadership", currentLang],
    queryFn: () => fetchLeadership(currentLang),
  });
};

export const useLeadershipBanner = () => {
  const currentLang = useLocale();

  return useQuery({
    queryKey: ["leadership-banner", currentLang],
    queryFn: () => fetchLeadershipBanner(currentLang),
  });
};
