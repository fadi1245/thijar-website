import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { getAdminLead } from "../../api/leads/leads.api";
import { leadsKeys } from "../../api/leads/leads.keys";

export function useAdminLead(id: string) {
  return useQuery({
    queryKey: leadsKeys.adminDetail(id),
    queryFn: async () => {
      try {
        const response = await getAdminLead(id);
        return response.data.lead;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
    enabled: Boolean(id),
  });
}