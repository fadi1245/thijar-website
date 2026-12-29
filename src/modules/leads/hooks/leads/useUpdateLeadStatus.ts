import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { updateLeadStatus } from "../../api/leads/leads.api";
import { leadsKeys } from "../../api/leads/leads.keys";
import type { UpdateLeadStatusPayload } from "../../types/leads.types";

interface UpdateLeadStatusVariables {
  id: string;
  status: UpdateLeadStatusPayload["status"];
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: UpdateLeadStatusVariables) => {
      try {
        const response = await updateLeadStatus(id, { status });
        return response.data.lead;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: leadsKeys.admin(),
      });

      queryClient.invalidateQueries({
        queryKey: leadsKeys.adminDetail(variables.id),
      });
    },
  });
}