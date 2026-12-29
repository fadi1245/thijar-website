import { useMutation } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { submitJobApplication } from "../../api/job-applications/job-applications.api";
import type { CreateJobApplicationPayload } from "../../types/job-applications.types";

export function useSubmitJobApplication() {
  return useMutation({
    mutationFn: async (payload: CreateJobApplicationPayload) => {
      try {
        const response = await submitJobApplication(payload);
        return response.data.application;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}