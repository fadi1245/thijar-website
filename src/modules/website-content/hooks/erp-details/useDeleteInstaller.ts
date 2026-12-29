
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteInstaller } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

export const useDeleteInstaller = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteInstaller,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: erpDetailsKeys.adminInstaller(),
      });
    },
  });
};
