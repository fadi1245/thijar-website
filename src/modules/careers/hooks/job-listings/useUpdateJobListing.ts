import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import type { JobListingPayload } from "../../types/job-listings.types";
import { updateJobListing } from "../../api/job-listing/job-listings.api";
import { jobListingsKeys } from "../../api/job-listing/job-listings.keys";

interface UpdateJobListingVariables {
  id: string;
  payload: JobListingPayload;
}

export function useUpdateJobListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, payload }: UpdateJobListingVariables) => {
      try {
        const response = await updateJobListing(id, payload);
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