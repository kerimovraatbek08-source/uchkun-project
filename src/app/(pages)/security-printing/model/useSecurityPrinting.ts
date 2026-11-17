"use client";

import { useQuery } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { fetchSecurityPrinting } from "../api/fetchSecurityPrinting";

export const useSecurityPrinting = () => {
  const locale = useLocale();

  return useQuery({
    queryKey: ["security-printing", locale],
    queryFn: () => fetchSecurityPrinting(locale),
  });
};
