export const APPLICATION_STATUSES = [
    "pending",
    "contacted",
    "rejected",
    "onboarded",
  ] as const;
  
  export type ApplicationStatus =
    (typeof APPLICATION_STATUSES)[number];
  
  // ---------- Application data ----------
  
  export interface JobApplication {
    id: string;
    jobId: string | null;
    name: string;
    email: string;
    phone: string;
    jobTitle: string;
    appliedAt: string;
    status: ApplicationStatus;
  }
  
  export interface JobApplicationDetails {
    id: string;
    jobTitle: string;
    name: string;
    email: string;
    phone: string;
    coverNote: string;
    appliedAt: string;
    status: ApplicationStatus;
  }
  
  export interface CreatedJobApplication extends JobApplicationDetails {
    jobId: string | null;
    cvFileName: string;
    cvContentType: string;
    cvSizeBytes: number;
  }
  
  export interface JobApplicationStatusData {
    id: string;
    status: ApplicationStatus;
  }
  
  export interface JobApplicationDeleteData {
    id: string;
    isDeleted: boolean;
    deletedAt: string;
  }
  
  // ---------- Request payloads ----------
  
  export interface CreateJobApplicationPayload {
    jobId: string;
    name: string;
    email: string;
    phone: string;
    coverNote?: string;
    cv: File;
  }
  
  export interface UpdateJobApplicationStatusPayload {
    status: ApplicationStatus;
  }
  
  // ---------- Query ----------
  
  export interface JobApplicationsQuery {
    limit?: number;
    cursor?: string;
    direction?: "next" | "prev";
    status?: ApplicationStatus;
  }
  
  // ---------- Response wrappers ----------
  
  export interface JobApplicationsListResponse {
    status: string;
    message: string;
    data: JobApplication[];
    pagination: Record<string, unknown>;
  }
  
  export interface JobApplicationDetailsResponse {
    status: string;
    message: string;
    data: {
      application: JobApplicationDetails;
    };
  }
  
  export interface CreatedJobApplicationResponse {
    status: string;
    message: string;
    data: {
      application: CreatedJobApplication;
    };
  }
  
  export interface JobApplicationCvResponse {
    status: string;
    message: string;
    data: {
      cvDownloadUrl: string;
    };
  }
  
  export interface JobApplicationStatusResponse {
    status: string;
    message: string;
    data: {
      application: JobApplicationStatusData;
    };
  }
  
  export interface JobApplicationDeleteResponse {
    status: string;
    message: string;
    data: JobApplicationDeleteData;
  }