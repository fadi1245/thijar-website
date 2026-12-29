import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import type { JobListingPayload } from "../../types/job-listings.types";
import { createJobListing } from "../../api/job-listing/job-listings.api";
import { jobListingsKeys } from "../../api/job-listing/job-listings.keys";

export function useCreateJobListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: JobListingPayload) => {
      try {
        const response = await createJobListing(payload);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: jobListingsKeys.all,
      });
    },
  });
}