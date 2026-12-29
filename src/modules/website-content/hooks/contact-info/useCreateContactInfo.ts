import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createContactInfo } from "../../api/contact-info/contact-info.api";
import { contactInfoKeys } from "../../api/contact-info/contact-info.keys";
import type { CreateContactInfoPayload } from "../../types/contact-info.types";

export function useCreateContactInfo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateContactInfoPayload) =>
      createContactInfo(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: contactInfoKeys.all,
      });
    },
  });
}