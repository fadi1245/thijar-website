import { useMutation, useQueryClient } from "@tanstack/react-query";

import { normalizeApiError } from "@/api/axios/api-error";

import { sendPushNotification } from "../api/push-notifications.api";
import { pushNotificationsKeys } from "../api/push-notifications.keys";
import type { SendPushNotificationPayload } from "../types/push-notifications.types";

export function useSendPushNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: SendPushNotificationPayload) => {
      try {
        const response = await sendPushNotification(payload);
        return response.data.notification;
      } catch (error) {
        throw normalizeApiError(error);
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: pushNotificationsKeys.admin(),
      });
    },
  });
}