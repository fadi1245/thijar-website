import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { deleteJobApplication } from "../../api/job-applications/job-applications.api";
import { jobApplicationsKeys } from "../../api/job-applications/job-applications.keys";

export function useDeleteJobApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await deleteJobApplication(id);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: jobApplicationsKeys.admin(),
      });
    },
  });
}