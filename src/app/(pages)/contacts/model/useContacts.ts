"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchContacts } from "../api/fetchContacts";

export const useContacts = () => {
  const locale = useLocale();

  return useQuery({
    queryKey: ["contacts", locale],
    queryFn: () => fetchContacts(locale),
  });
};
