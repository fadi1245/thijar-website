import { useQuery } from "@tanstack/react-query";

import { normalizeApiError } from "@/api/axios/api-error";

import { getAdminPushNotification } from "../api/push-notifications.api";
import { pushNotificationsKeys } from "../api/push-notifications.keys";

export function useAdminPushNotification(id: string) {
  return useQuery({
    queryKey: pushNotificationsKeys.adminDetail(id),

    queryFn: async () => {
      try {
        const response = await getAdminPushNotification(id);
        return response.data.notification;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    enabled: Boolean(id),
  });
}