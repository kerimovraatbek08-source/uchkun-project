import $api from "@/shared/api/api";

export interface MarkingTypes {
  breadcrumbs:Breadcrumb[];
  center: {
    contact_us: {
      button_text: string;
      button_url: string;
      description: string;
      title: string;
    },
    contacts: {
      email: string;
      phone: string;
      website: string;
    }
    title: string;
    description: string;
    image: string;
  };
  hero: {
    title: string;
    subtitle: string;
    image: string;
  }
  plates: {
    features: [
      {
        id: number;
        title: string;
        icon: string;
      }
    ]
    title: string;
    description: string;
  };
  fuel: {
    features: [
      {
        id: number;
        title: string;
        icon: string;
        description: string;
      }
    ]
    title: string;
    description: string;
  };
  updated_at: string;
}

type Breadcrumb = {
  title: string;
  url: string;
  is_current: boolean;
}

export const fetchMarking = (locale: string = "ru") =>
  $api.get<MarkingTypes, MarkingTypes>("/marking/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });