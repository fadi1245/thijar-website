import { useMutation, useQueryClient } from "@tanstack/react-query";

import { logoutAdmin } from "../api/auth.api";
import { authKeys } from "../api/auth.keys";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutAdmin,

    retry: false,

    onSuccess: () => {
      queryClient.setQueryData(
        authKeys.currentAdmin(),
        null,
      );
    },

    onError: async () => {
      // Logout failed. Verify whether the server session is still valid.
      await queryClient.invalidateQueries({
        queryKey: authKeys.currentAdmin(),
      });
    },
  });
}