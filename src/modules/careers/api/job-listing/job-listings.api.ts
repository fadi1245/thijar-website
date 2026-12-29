import { apiClient } from "@/api/axios/api-client";
import type {
  JobListingDeleteResponse,
  JobListingDetailsResponse,
  JobListingMutationResponse,
  JobListingPayload,
  JobListingsListResponse,
  JobListingsQuery,
} from "../../types/job-listings.types";

const DEFAULT_QUERY: JobListingsQuery = {
  limit: 100,
  direction: "next",
};

// ---------- Public ----------

export async function getPublicJobListings(
  query: JobListingsQuery = {},
): Promise<JobListingsListResponse> {
  const response = await apiClient.get<JobListingsListResponse>(
    "/job-listings/jobs",
    {
      params: { ...DEFAULT_QUERY, ...query },
    },
  );

  return response.data;
}

export async function getPublicJobListing(
  id: string,
): Promise<JobListingDetailsResponse> {
  const response = await apiClient.get<JobListingDetailsResponse>(
    `/job-listings/${encodeURIComponent(id)}`,
  );

  return response.data;
}

// ---------- Admin ----------

export async function getAdminJobListings(
  query: JobListingsQuery = {},
): Promise<JobListingsListResponse> {
  const response = await apiClient.get<JobListingsListResponse>(
    "/admin/job-listings/jobs",
    {
      params: { ...DEFAULT_QUERY, ...query },
    },
  );

  return response.data;
}

export async function getAdminJobListing(
  id: string,
): Promise<JobListingDetailsResponse> {
  const response = await apiClient.get<JobListingDetailsResponse>(
    `/admin/job-listings/${encodeURIComponent(id)}`,
  );

  return response.data;
}

export async function createJobListing(
  payload: JobListingPayload,
): Promise<JobListingMutationResponse> {
  const response = await apiClient.post<JobListingMutationResponse>(
    "/admin/job-listing",
    payload,
  );

  return response.data;
}

export async function updateJobListing(
  id: string,
  payload: JobListingPayload,
): Promise<JobListingMutationResponse> {
  const response = await apiClient.patch<JobListingMutationResponse>(
    `/admin/job-listing/${encodeURIComponent(id)}`,
    payload,
  );

  return response.data;
}

export async function deleteJobListing(
  id: string,
): Promise<JobListingDeleteResponse> {
  const response = await apiClient.delete<JobListingDeleteResponse>(
    `/admin/job-listing/${encodeURIComponent(id)}`,
  );

  return response.data;
}