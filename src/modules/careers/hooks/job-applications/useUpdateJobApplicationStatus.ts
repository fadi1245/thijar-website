import { useMutation, useQueryClient } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { updateJobApplicationStatus } from "../../api/job-applications/job-applications.api";
import { jobApplicationsKeys } from "../../api/job-applications/job-applications.keys";
import type {
  ApplicationStatus,
  UpdateJobApplicationStatusPayload,
} from "../../types/job-applications.types";

interface UpdateJobApplicationStatusVariables {
  id: string;
  status: ApplicationStatus;
}

export function useUpdateJobApplicationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: UpdateJobApplicationStatusVariables) => {
      try {
        const payload: UpdateJobApplicationStatusPayload = { status };
        const response = await updateJobApplicationStatus(id, payload);
        return response.data.application;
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