import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";

import type { JobListingsQuery } from "../../types/job-listings.types";
import { jobListingsKeys } from "../../api/job-listing/job-listings.keys";
import { getPublicJobListings } from "../../api/job-listing/job-listings.api";

export function usePublicJobListings(query: JobListingsQuery = {}) {
  return useQuery({
    queryKey: jobListingsKeys.publicList(query),
    queryFn: async () => {
      try {
        const response = await getPublicJobListings(query);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}