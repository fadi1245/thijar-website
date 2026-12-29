import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateClientLogo } from "../../api/client-logos/client-logos.api";
import { clientLogoKeys } from "../../api/client-logos/client-logos.keys";
import type { UpdateClientLogoPayload } from "../../types/client-logos.types";

interface UpdateClientLogoVariables {
  id: string;
  payload: UpdateClientLogoPayload;
}

export function useUpdateClientLogo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateClientLogoVariables) =>
      updateClientLogo(id, payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: clientLogoKeys.all,
      });
    },
  });
}