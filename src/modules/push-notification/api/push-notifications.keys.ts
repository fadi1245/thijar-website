import type { PushNotificationsQuery } from "../types/push-notifications.types";

export const pushNotificationsKeys = {
  all: ["push-notifications"] as const,

  admin: () => [...pushNotificationsKeys.all, "admin"] as const,

  adminLists: () => [...pushNotificationsKeys.admin(), "list"] as const,

  adminList: (query: PushNotificationsQuery) =>
    [...pushNotificationsKeys.adminLists(), query] as const,

  adminDetail: (id: string) =>
    [...pushNotificationsKeys.admin(), "detail", id] as const,
};