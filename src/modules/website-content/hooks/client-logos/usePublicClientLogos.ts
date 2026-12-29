import { useQuery } from "@tanstack/react-query";

import { getPublicClientLogos } from "../../api/client-logos/client-logos.api";
import { clientLogoKeys } from "../../api/client-logos/client-logos.keys";
import type { ClientLogosPaginationParams } from "../../types/client-logos.types";

const SIGNED_URL_REFRESH_INTERVAL = 6 * 24 * 60 * 60 * 1000;

export function usePublicClientLogos(
  params: ClientLogosPaginationParams = { limit: 100, direction: "next" },
) {
  return useQuery({
    queryKey: clientLogoKeys.publicList(params),

    queryFn: ({ signal }) => getPublicClientLogos(params, signal),

    staleTime: 60_000,

    refetchOnWindowFocus: true,

    // Refresh signed S3 URLs before their seven-day expiration.
    refetchInterval: SIGNED_URL_REFRESH_INTERVAL,
  });
}