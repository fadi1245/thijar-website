import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteClientLogo } from "../../api/client-logos/client-logos.api";
import { clientLogoKeys } from "../../api/client-logos/client-logos.keys";

export function useDeleteClientLogo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteClientLogo(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: clientLogoKeys.all,
      });
    },
  });
}