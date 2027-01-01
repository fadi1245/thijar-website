import { BellRing, ChevronRight } from "lucide-react";

import { EmptyState } from "@/modules/admin/components/shared/EmptyState";

import type {
  PushNotificationCategory,
  PushNotificationListItem,
  PushNotificationStatus,
} from "../../types/push-notifications.types";

interface PushNotificationHistoryProps {
  notifications: PushNotificationListItem[];
  onSelect: (id: string) => void;
}

const CATEGORY_LABELS: Record<PushNotificationCategory, string> = {
  announcement: "Announcement",
  job_vacancy: "Job vacancy",
  product_update: "Product update",
};

const STATUS_STYLES: Record<PushNotificationStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  sending: "bg-blue-50 text-blue-700",
  sent: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
};

const STATUS_LABELS: Record<PushNotificationStatus, string> = {
  pending: "Pending",
  sending: "Sending",
  sent: "Sent",
  failed: "Failed",
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function PushNotificationHistory({
  notifications,
  onSelect,
}: PushNotificationHistoryProps) {
  if (notifications.length === 0) {
    return (
      <EmptyState
        icon={BellRing}
        title="No notifications yet"
        text="Notifications you send will appear here."
      />
    );
  }

  return (
    <ul className="grid gap-3">
      {notifications.map((notification) => (
        <li key={notification.id}>
          <button
            type="button"
            onClick={() => onSelect(notification.id)}
            className="focus-ring group flex w-full flex-col gap-3 rounded-xl border border-[hsl(var(--primary)/.12)] bg-white p-4 text-left transition hover:border-[hsl(var(--accent)/.5)] hover:shadow-sm sm:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <h3 className="break-words font-semibold text-[hsl(var(--primary))]">
                  {notification.title}
                </h3>

                <p className="mt-1 line-clamp-2 break-words text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                  {notification.message}
                </p>
              </div>

              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                  STATUS_STYLES[notification.status]
                }`}
              >
                {STATUS_LABELS[notification.status]}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[hsl(var(--primary)/.08)] pt-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[hsl(var(--muted-foreground))]">
                <span>{CATEGORY_LABELS[notification.category]}</span>

                <span aria-hidden="true">·</span>

                <span>
                  {formatDate(notification.sentAt ?? notification.createdAt)}
                </span>

                {notification.sentBy && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      {notification.sentBy.name ||
                        notification.sentBy.email}
                    </span>
                  </>
                )}
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[hsl(var(--primary))] transition group-hover:text-[hsl(var(--accent))]">
                View details
                <ChevronRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  );
}