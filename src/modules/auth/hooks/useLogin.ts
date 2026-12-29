import { useMutation, useQueryClient } from "@tanstack/react-query";

import { loginAdmin } from "../api/auth.api";
import { authKeys } from "../api/auth.keys";
import type { LoginCredentials } from "../types/auth.types";

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) =>
      loginAdmin(credentials),

    retry: false,

    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: authKeys.currentAdmin(),
      });
    },

    onSuccess: (session) => {
      queryClient.setQueryData(
        authKeys.currentAdmin(),
        session,
      );
    },
  });
}