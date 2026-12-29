import { useMutation } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { getJobApplicationCvDownloadUrl } from "../../api/job-applications/job-applications.api";

export function useJobApplicationCvDownloadUrl() {
  return useMutation({
    mutationFn: async (id: string) => {
      try {
        const response = await getJobApplicationCvDownloadUrl(id);
        return response.data.cvDownloadUrl;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}