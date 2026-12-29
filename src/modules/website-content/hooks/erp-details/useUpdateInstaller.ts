
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateInstaller } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

import type { UpdateInstallerInput } from "../../types/erp-details.types";

export const useUpdateInstaller = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateInstallerInput) => updateInstaller(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: erpDetailsKeys.adminInstaller(),
      });
    },
  });
};
