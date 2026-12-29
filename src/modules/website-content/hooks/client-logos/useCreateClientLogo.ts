import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createClientLogo } from "../../api/client-logos/client-logos.api";
import { clientLogoKeys } from "../../api/client-logos/client-logos.keys";
import type { CreateClientLogoPayload } from "../../types/client-logos.types";

export function useCreateClientLogo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateClientLogoPayload) =>
      createClientLogo(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: clientLogoKeys.all,
      });
    },
  });
}