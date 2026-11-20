import { $api } from "./api";

export interface SearchContent {
  title: string;
  description: string;
  placeholder: string;
  empty_message: string;
}

export interface SearchResult {
  title: string;
  description: string;
  section: string;
  url: string;
}

export interface SearchResultsResponse {
  query: string;
  count: number;
  message: string;
  results: SearchResult[];
}

export const fetchSearchContent = (locale: string) =>
  $api.get<SearchContent, SearchContent>("/search/", {
    params: { lang: locale },
    headers: { "Accept-Language": locale },
  });

export const fetchSearchResults = (query: string, locale: string) =>
  $api.get<SearchResultsResponse, SearchResultsResponse>("/search/results/", {
    params: { q: query, lang: locale },
    headers: { "Accept-Language": locale },
  });
