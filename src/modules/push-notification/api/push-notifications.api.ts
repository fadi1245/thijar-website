import { apiClient } from "@/api/axios/api-client";

import type {
  PushNotificationDetailsResponse,
  PushNotificationsListResponse,
  PushNotificationsQuery,
  SendPushNotificationPayload,
  SendPushNotificationResponse,
} from "../types/push-notifications.types";

const DEFAULT_QUERY: PushNotificationsQuery = {
  limit: 20,
  direction: "next",
};

// ---------- Admin ----------

export async function sendPushNotification(
  payload: SendPushNotificationPayload,
): Promise<SendPushNotificationResponse> {
  const response = await apiClient.post<SendPushNotificationResponse>(
    "/admin/push-notifications",
    payload,
  );

  return response.data;
}

export async function getAdminPushNotifications(
  query: PushNotificationsQuery = {},
): Promise<PushNotificationsListResponse> {
  const response = await apiClient.get<PushNotificationsListResponse>(
    "/admin/push-notifications",
    {
      params: { ...DEFAULT_QUERY, ...query },
    },
  );

  return response.data;
}

export async function getAdminPushNotification(
  id: string,
): Promise<PushNotificationDetailsResponse> {
  const response = await apiClient.get<PushNotificationDetailsResponse>(
    `/admin/push-notifications/${encodeURIComponent(id)}`,
  );

  return response.data;
}