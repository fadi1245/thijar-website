import { apiClient } from "@/api/axios/api-client";

import type {
  CreateJobApplicationPayload,
  CreatedJobApplicationResponse,
  JobApplicationCvResponse,
  JobApplicationDeleteResponse,
  JobApplicationDetailsResponse,
  JobApplicationsListResponse,
  JobApplicationsQuery,
  JobApplicationStatusResponse,
  UpdateJobApplicationStatusPayload,
} from "../../types/job-applications.types";

const DEFAULT_QUERY: JobApplicationsQuery = {
  limit: 100,
  direction: "next",
};

// ---------- Public ----------

export async function submitJobApplication(
  payload: CreateJobApplicationPayload,
): Promise<CreatedJobApplicationResponse> {
  const formData = new FormData();

  formData.append("jobId", payload.jobId);
  formData.append("name", payload.name);
  formData.append("email", payload.email);
  formData.append("phone", payload.phone);
  formData.append("cv", payload.cv);

  if (payload.coverNote?.trim()) {
    formData.append("coverNote", payload.coverNote.trim());
  }

  const response = await apiClient.post<CreatedJobApplicationResponse>(
    "/job-applications",
    formData,
  );

  return response.data;
}

// ---------- Admin ----------

export async function getAdminJobApplications(
  query: JobApplicationsQuery = {},
): Promise<JobApplicationsListResponse> {
  const response = await apiClient.get<JobApplicationsListResponse>(
    "/admin/job-applications",
    {
      params: { ...DEFAULT_QUERY, ...query },
    },
  );

  return response.data;
}

export async function getAdminJobApplication(
  id: string,
): Promise<JobApplicationDetailsResponse> {
  const response = await apiClient.get<JobApplicationDetailsResponse>(
    `/admin/job-applications/${encodeURIComponent(id)}`,
  );

  return response.data;
}

export async function getJobApplicationCvDownloadUrl(
  id: string,
): Promise<JobApplicationCvResponse> {
  const response = await apiClient.get<JobApplicationCvResponse>(
    `/admin/job-applications/${encodeURIComponent(id)}/cv`,
  );

  return response.data;
}

export async function updateJobApplicationStatus(
  id: string,
  payload: UpdateJobApplicationStatusPayload,
): Promise<JobApplicationStatusResponse> {
  const response = await apiClient.patch<JobApplicationStatusResponse>(
    `/admin/job-applications/${encodeURIComponent(id)}/status`,
    payload,
  );

  return response.data;
}

export async function deleteJobApplication(
  id: string,
): Promise<JobApplicationDeleteResponse> {
  const response = await apiClient.delete<JobApplicationDeleteResponse>(
    `/admin/job-applications/${encodeURIComponent(id)}`,
  );

  return response.data;
}