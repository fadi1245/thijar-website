export type JobEmploymentType =
  | "full_time"
  | "part_time"
  | "contract"
  | "internship";

export type JobListingStatus = "open" | "closed";

export interface JobListing {
  id: string;
  title: string;
  location: string;
  employmentType: JobEmploymentType;
  experience: string;
  description: string;
  status: JobListingStatus;
}

export interface JobListingDetails extends JobListing {
  createdAt: string;
  updatedAt: string;
}

export interface JobListingMutationResult extends JobListing {
  createdAt: string;
}

export interface JobListingDeleteResult {
  id: string;
  isDeleted: boolean;
  deletedAt: string;
}

export interface JobListingsQuery {
  limit?: number;
  cursor?: string;
  direction?: "next" | "prev";
}

/**
 * Common response wrapper returned by the backend.
 */
export interface JobListingsResponse<T> {
  status: string | boolean;
  message: string;
  data: T;
}

export interface JobListingsListResponse
  extends JobListingsResponse<JobListing[]> {
  pagination: Record<string, unknown>;
}

export type JobListingDetailsResponse =
  JobListingsResponse<JobListingDetails>;

export type JobListingMutationResponse =
  JobListingsResponse<JobListingMutationResult>;

export type JobListingDeleteResponse =
  JobListingsResponse<JobListingDeleteResult>;

export interface JobListingPayload {
  title: string;
  location: string;
  employmentType: JobEmploymentType;
  experience: string;
  description: string;
  status: JobListingStatus;
}