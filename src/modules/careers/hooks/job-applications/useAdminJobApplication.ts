import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { getAdminJobApplication } from "../../api/job-applications/job-applications.api";
import { jobApplicationsKeys } from "../../api/job-applications/job-applications.keys";

export function useAdminJobApplication(id: string) {
  return useQuery({
    queryKey: jobApplicationsKeys.adminDetail(id),
    queryFn: async () => {
      try {
        const response = await getAdminJobApplication(id);
        return response.data.application;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
    enabled: Boolean(id),
  });
}