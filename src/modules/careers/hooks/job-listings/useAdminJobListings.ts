import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import type { JobListingsQuery } from "../../types/job-listings.types";
import { jobListingsKeys } from "../../api/job-listing/job-listings.keys";
import { getAdminJobListings } from "../../api/job-listing/job-listings.api";

export function useAdminJobListings(query: JobListingsQuery = {}) {
  return useQuery({
    queryKey: jobListingsKeys.adminList(query),
    queryFn: async () => {
      try {
        const response = await getAdminJobListings(query);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}