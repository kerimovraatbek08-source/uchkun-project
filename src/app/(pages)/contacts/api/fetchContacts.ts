import { $api } from "@/shared/api/api";

export interface ContactPhone {
  id?: number;
  name?: string;
  title?: string;
  label?: string;
  value?: string;
  phone?: string;
  number?: string;
}

export interface ContactInfo {
  address?: string | null;
  email?: string | null;
}

export interface ContactsData {
  banner: {
    title: string;
    description: string;
    image: string | null;
  };
  info: ContactInfo | null;
  phones: ContactPhone[];
}

export const fetchContacts = (locale: string) =>
  $api.get<ContactsData, ContactsData>("/contacts/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });
