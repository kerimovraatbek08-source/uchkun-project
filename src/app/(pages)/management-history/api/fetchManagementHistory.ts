import { $api } from "@/shared/api/api";

export interface ManagementHistoryPageInfo {
  id: number;
  title: string;
  description: string;
  image: string | null;
  directors_title: string;
  leadership_title: string;
  history_title: string;
  all_members_label: string;
  directors_url: string;
  leadership_url: string;
}

export interface PersonItem {
  id: number;
  full_name: string;
  position: string;
  image: string | null;
  order?: number;
}

export interface HistoryEventItem {
  id: number;
  year: number; // С бэкенда приходит число!
  title: string;
  description: string;
  image: string | null;
  order: number;
}

export interface ManagementHistoryResponse {
  page: ManagementHistoryPageInfo;
  directors: PersonItem[];
  leaders: PersonItem[];
  history: HistoryEventItem[]; // ⚠️ Проверь в Swagger: возможно "history_events" или "events"
}

export const fetchManagementHistory = (locale: string = "ru") =>
  $api.get<ManagementHistoryResponse, ManagementHistoryResponse>(
    "/management_history/",
    {
      params: { lang: locale },
      headers: { "Accept-Language": locale },
    },
  );
