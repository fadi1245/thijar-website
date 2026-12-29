import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteContactInfo } from "../../api/contact-info/contact-info.api";
import { contactInfoKeys } from "../../api/contact-info/contact-info.keys";

export function useDeleteContactInfo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteContactInfo(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: contactInfoKeys.all,
      });
    },
  });
}