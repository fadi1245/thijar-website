import type { LeadsQuery } from "../../types/leads.types";

export const leadsKeys = {
  all: ["leads"] as const,

  admin: () => [...leadsKeys.all, "admin"] as const,

  adminLists: () => [...leadsKeys.admin(), "list"] as const,

  adminList: (query: LeadsQuery) =>
    [...leadsKeys.adminLists(), query] as const,

  adminDetail: (id: string) =>
    [...leadsKeys.admin(), "detail", id] as const,
};