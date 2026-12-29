import type { JobListingsQuery } from "../../types/job-listings.types";

export const jobListingsKeys = {
  all: ["job-listings"] as const,

  public: () => [...jobListingsKeys.all, "public"] as const,
  publicLists: () => [...jobListingsKeys.public(), "list"] as const,
  publicList: (query: JobListingsQuery) =>
    [...jobListingsKeys.publicLists(), query] as const,
  publicDetail: (id: string) =>
    [...jobListingsKeys.public(), "detail", id] as const,

  admin: () => [...jobListingsKeys.all, "admin"] as const,
  adminLists: () => [...jobListingsKeys.admin(), "list"] as const,
  adminList: (query: JobListingsQuery) =>
    [...jobListingsKeys.adminLists(), query] as const,
  adminDetail: (id: string) =>
    [...jobListingsKeys.admin(), "detail", id] as const,
};