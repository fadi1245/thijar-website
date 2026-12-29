
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { saveWebLink } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

import type { CreateWebLinkInput } from "../../types/erp-details.types";

export const useSaveWebLink = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateWebLinkInput) => saveWebLink(input),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: erpDetailsKeys.adminWebLink(),
        }),
        queryClient.invalidateQueries({
          queryKey: erpDetailsKeys.publicWebLink(),
        }),
      ]);
    },
  });
};
