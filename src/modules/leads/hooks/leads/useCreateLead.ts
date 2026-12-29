import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { createLead } from "../../api/leads/leads.api";
import { leadsKeys } from "../../api/leads/leads.keys";
import type { CreateLeadPayload } from "../../types/leads.types";

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CreateLeadPayload) => {
      try {
        const response = await createLead(payload);
        return response.data.lead;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: leadsKeys.admin(),
      });
    },
  });
}