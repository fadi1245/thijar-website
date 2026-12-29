import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { getAdminLeads } from "../../api/leads/leads.api";
import { leadsKeys } from "../../api/leads/leads.keys";
import type { LeadsQuery } from "../../types/leads.types";

export function useAdminLeads(query: LeadsQuery = {}) {
  return useQuery({
    queryKey: leadsKeys.adminList(query),
    queryFn: async () => {
      try {
        const response = await getAdminLeads(query);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}