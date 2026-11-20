import { $api } from "@/shared/api/api";
import type { PersonItem } from "../../api/fetchManagementHistory";

export interface LeadershipBanner {
  id: number;
  title: string;
  description: string;
  image: string | null;
}

export const fetchLeadership = (locale: string = "ru") =>
  $api.get<PersonItem[], PersonItem[]>("/leadership/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });

export const fetchLeadershipBanner = (locale: string = "ru") =>
  $api.get<LeadershipBanner, LeadershipBanner>("/leadership/banner/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
