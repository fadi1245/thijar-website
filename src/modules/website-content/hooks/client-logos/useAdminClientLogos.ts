import { useQuery } from "@tanstack/react-query";

import { getAdminClientLogos } from "../../api/client-logos/client-logos.api";
import { clientLogoKeys } from "../../api/client-logos/client-logos.keys";
import type { ClientLogosPaginationParams } from "../../types/client-logos.types";

const SIGNED_URL_REFRESH_INTERVAL = 6 * 24 * 60 * 60 * 1000;

export function useAdminClientLogos(
  params: ClientLogosPaginationParams = { limit: 100, direction: "next" },
) {
  return useQuery({
    queryKey: clientLogoKeys.adminList(params),

    queryFn: ({ signal }) => getAdminClientLogos(params, signal),

    staleTime: 5 * 60 * 1000,

    refetchOnWindowFocus: true,

    refetchInterval: SIGNED_URL_REFRESH_INTERVAL,
  });
}