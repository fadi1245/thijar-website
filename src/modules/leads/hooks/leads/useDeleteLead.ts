import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { deleteLead } from "../../api/leads/leads.api";
import { leadsKeys } from "../../api/leads/leads.keys";

export function useDeleteLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await deleteLead(id);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({
        queryKey: leadsKeys.admin(),
      });

      queryClient.removeQueries({
        queryKey: leadsKeys.adminDetail(id),
      });
    },
  });
}