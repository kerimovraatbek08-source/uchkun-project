import $api from "@/shared/api/api";

export interface VacanciesTypes {
  title: string;
  description: string;
  hero_image: string | null;
  resume_email: string;
  footer: string;
  vacancies: [
    {
      id: number;
      phone: string;
      points: [
        {
          id: number;
          text: string;
        }
      ];
      requirements: [string];
      title: string;
    }
  ]
}

export const fetchVacancies = (locale: string = "ru") => 
  $api.get<VacanciesTypes, VacanciesTypes>("/vacancies/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });