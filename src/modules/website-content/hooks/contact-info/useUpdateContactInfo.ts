import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateContactInfo } from "../../api/contact-info/contact-info.api";
import { contactInfoKeys } from "../../api/contact-info/contact-info.keys";
import type { UpdateContactInfoPayload } from "../../types/contact-info.types";

interface UpdateContactInfoVariables {
  id: string;
  payload: UpdateContactInfoPayload;
}

export function useUpdateContactInfo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateContactInfoVariables) =>
      updateContactInfo(id, payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: contactInfoKeys.all,
      });
    },
  });
}