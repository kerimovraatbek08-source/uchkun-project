import { $api } from "./api";

export interface SocialLink {
  id: number;
  name: string;
  title: string;
  url: string;
  icon: string;
  order: number;
  is_active: boolean;
}

export interface SocialLinksResponse {
  results: SocialLink[];
  social_networks?: SocialLink[];
  social_links?: SocialLink[];
  social_media?: Record<string, string>;
}

export const fetchSocialLinks = () =>
  $api.get<SocialLinksResponse, SocialLinksResponse>("/social-links/");
