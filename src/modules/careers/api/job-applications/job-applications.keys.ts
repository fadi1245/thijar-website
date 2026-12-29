import type { JobApplicationsQuery } from "../../types/job-applications.types";

export const jobApplicationsKeys = {
  all: ["job-applications"] as const,

  public: () => [...jobApplicationsKeys.all, "public"] as const,

  admin: () => [...jobApplicationsKeys.all, "admin"] as const,

  adminLists: () => [...jobApplicationsKeys.admin(), "list"] as const,

  adminList: (query: JobApplicationsQuery) =>
    [...jobApplicationsKeys.adminLists(), query] as const,

  adminDetail: (id: string) =>
    [...jobApplicationsKeys.admin(), "detail", id] as const,

  adminCv: (id: string) =>
    [...jobApplicationsKeys.admin(), "cv", id] as const,
};