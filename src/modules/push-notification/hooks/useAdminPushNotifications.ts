import { useQuery } from "@tanstack/react-query";

import { normalizeApiError } from "@/api/axios/api-error";

import { getAdminPushNotifications } from "../api/push-notifications.api";
import { pushNotificationsKeys } from "../api/push-notifications.keys";
import type { PushNotificationsQuery } from "../types/push-notifications.types";

export function useAdminPushNotifications(
  query: PushNotificationsQuery = {},
) {
  return useQuery({
    queryKey: pushNotificationsKeys.adminList(query),

    queryFn: async () => {
      try {
        const response = await getAdminPushNotifications(query);
        return response;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },
  });
}