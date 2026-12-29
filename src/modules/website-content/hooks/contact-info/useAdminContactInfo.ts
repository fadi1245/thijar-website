import { useQuery } from "@tanstack/react-query";

import { getAdminContactInfo } from "../../api/contact-info/contact-info.api";
import { contactInfoKeys } from "../../api/contact-info/contact-info.keys";

export function useAdminContactInfo() {
  return useQuery({
    queryKey: contactInfoKeys.adminList(),

    queryFn: ({ signal }) => getAdminContactInfo(signal),

    // Avoid unnecessary requests when switching dashboard tabs.
    staleTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,
  });
}