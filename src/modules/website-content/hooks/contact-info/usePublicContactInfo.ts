import { useQuery } from "@tanstack/react-query";

import { getPublicContactInfo } from "../../api/contact-info/contact-info.api";
import { contactInfoKeys } from "../../api/contact-info/contact-info.keys";

export function usePublicContactInfo() {
  return useQuery({
    queryKey: contactInfoKeys.publicList(),

    queryFn: ({ signal }) => getPublicContactInfo(signal),

    // Matches the backend's 60-second public cache policy.
    staleTime: 60_000,

    refetchOnWindowFocus: true,
  });
}