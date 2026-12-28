import { useQuery } from "@tanstack/react-query";

import { getCurrentAdmin } from "../api/auth.api";
import { authKeys } from "../api/auth.keys";

export function useCurrentAdmin() {
  return useQuery({
    queryKey: authKeys.currentAdmin(),
    queryFn: getCurrentAdmin,
    staleTime: 30_000,
    retry: 1,
  });
}