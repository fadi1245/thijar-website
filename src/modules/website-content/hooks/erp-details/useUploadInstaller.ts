
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { uploadInstaller } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

import type { UploadInstallerInput } from "../../types/erp-details.types";

export const useUploadInstaller = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UploadInstallerInput) => uploadInstaller(input),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: erpDetailsKeys.adminInstaller(),
      });
    },
  });
};
