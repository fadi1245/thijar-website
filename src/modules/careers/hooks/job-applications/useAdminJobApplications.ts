import { useQuery } from "@tanstack/react-query";
import { normalizeApiError } from "@/api/axios/api-error";
import { getAdminJobApplications } from "../../api/job-applications/job-applications.api";
import { jobApplicationsKeys } from "../../api/job-applications/job-applications.keys";
import type { JobApplicationsQuery } from "../../types/job-applications.types";

export function useAdminJobApplications(query: JobApplicationsQuery = {}) {
  return useQuery({
    queryKey: jobApplicationsKeys.adminList(query),
    queryFn: async () => {
      try {
        const response = await getAdminJobApplications(query);
        return response.data;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}