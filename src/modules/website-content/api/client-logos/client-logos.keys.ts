import type { ClientLogosPaginationParams } from "../../types/client-logos.types";

export const clientLogoKeys = {
  all: ["website-content", "client-logos"] as const,

  lists: () => [...clientLogoKeys.all, "list"] as const,

  publicList: (params: ClientLogosPaginationParams = {}) =>
    [...clientLogoKeys.lists(), "public", params] as const,

  adminList: (params: ClientLogosPaginationParams = {}) =>
    [...clientLogoKeys.lists(), "admin", params] as const,
};