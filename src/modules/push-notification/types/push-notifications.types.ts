export const PUSH_NOTIFICATION_CATEGORIES = [
    "announcement",
    "job_vacancy",
    "product_update",
  ] as const;
  
  export type PushNotificationCategory =
    (typeof PUSH_NOTIFICATION_CATEGORIES)[number];
  
  export const PUSH_NOTIFICATION_STATUSES = [
    "pending",
    "sending",
    "sent",
    "failed",
  ] as const;
  
  export type PushNotificationStatus =
    (typeof PUSH_NOTIFICATION_STATUSES)[number];
  
  /* ---------- Notification data ---------- */
  
  export interface PushNotificationSender {
    id: string;
    name: string | null;
    email: string;
  }
  
  export interface SentPushNotification {
    id: string;
    title: string;
    message: string;
    url: string | null;
    category: PushNotificationCategory;
    status: PushNotificationStatus;
    oneSignalId: string | null;
    sentById: string | null;
    sentAt: string | null;
    createdAt: string;
    updatedAt: string;
  }
  
  export interface PushNotificationListItem {
    id: string;
    title: string;
    message: string;
    url: string | null;
    category: PushNotificationCategory;
    status: PushNotificationStatus;
    oneSignalId: string | null;
    sentAt: string | null;
    createdAt: string;
    sentBy: PushNotificationSender | null;
  }
  
  export interface PushNotificationDetails
    extends PushNotificationListItem {
    updatedAt: string;
  }
  
  /* ---------- Request payloads ---------- */
  
  export interface SendPushNotificationPayload {
    title: string;
    message: string;
    url?: string;
    category: PushNotificationCategory;
  }
  
  /* ---------- Query ---------- */
  
  export interface PushNotificationsQuery {
    limit?: number;
    cursor?: string;
    direction?: "next" | "prev";
  }
  
  /* ---------- Response wrappers ---------- */
  
  export interface PushNotificationResponse<T> {
    status: string;
    message: string;
    data: T;
  }
  
  export type SendPushNotificationResponse =
    PushNotificationResponse<{
      notification: SentPushNotification;
    }>;
  
  export interface PushNotificationsListResponse {
    status: string;
    message: string;
    data: PushNotificationListItem[];
    pagination: Record<string, unknown>;
  }
  
  export type PushNotificationDetailsResponse =
    PushNotificationResponse<{
      notification: PushNotificationDetails;
    }>;