import { $api } from "@/shared/api/api";
import type { PersonItem } from "../../api/fetchManagementHistory";

export interface BoardOfDirectorsResponse {
  id: number;
  hero_title: string;
  hero_description: string;
  hero_image: string | null;
  page_title: string;
  directors: PersonItem[];
}

export const fetchBoardOfDirectors = (locale: string = "ru") =>
  $api.get<BoardOfDirectorsResponse, BoardOfDirectorsResponse>(
    "/board-of-directors/",
    {
      params: { lang: locale },
      headers: { "Accept-Language": locale },
    },
  );
