import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { deleteJobListing } from "../../api/job-listing/job-listings.api";
import { jobListingsKeys } from "../../api/job-listing/job-listings.keys";

export function useDeleteJobListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await deleteJobListing(id);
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