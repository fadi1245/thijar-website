import { Button } from "@/modules/admin/components/shared/Button";
import { Modal } from "@/modules/admin/components/shared/Modal";

import { useAdminPushNotification } from "../../hooks/useAdminPushNotification";
import type {
  PushNotificationCategory,
  PushNotificationStatus,
} from "../../types/push-notifications.types";

interface PushNotificationDetailsModalProps {
  id: string;
  onClose: () => void;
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

function formatDate(value: string | null) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1 border-b border-[hsl(var(--primary)/.08)] py-3 sm:grid-cols-[140px_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-[hsl(var(--muted-foreground))]">
        {label}
      </dt>
      <dd className="min-w-0 break-words text-sm text-[hsl(var(--primary))]">
        {children}
      </dd>
    </div>
  );
}

export function PushNotificationDetailsModal({
  id,
  onClose,
}: PushNotificationDetailsModalProps) {
  const {
    data: notification,
    isPending,
    isError,
    error,
  } = useAdminPushNotification(id);

  return (
    <Modal
      title="Notification details"
      onClose={onClose}
      footer={
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      }
    >
      {isPending ? (
        <div className="space-y-3 py-4" aria-busy="true">
          <div className="h-5 w-1/3 animate-pulse rounded bg-slate-200" />
          <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
        </div>
      ) : isError ? (
        <p role="alert" className="py-4 text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "Failed to load notification details."}
        </p>
      ) : notification ? (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
              {CATEGORY_LABELS[notification.category]}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[notification.status]}`}
            >
              {STATUS_LABELS[notification.status]}
            </span>
          </div>

          <div className="rounded-xl bg-[#eaf5f6]/60 p-4">
            <h3 className="break-words text-lg font-bold text-[hsl(var(--primary))]">
              {notification.title}
            </h3>

            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-[hsl(var(--muted-foreground))]">
              {notification.message}
            </p>
          </div>

          <dl className="mt-4">
            <DetailRow label="Category">
              {CATEGORY_LABELS[notification.category]}
            </DetailRow>

            <DetailRow label="Status">
              {STATUS_LABELS[notification.status]}
            </DetailRow>

            <DetailRow label="Destination URL">
              {notification.url ? (
                <a
                  href={notification.url}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all font-medium text-[hsl(var(--accent))] underline"
                >
                  {notification.url}
                </a>
              ) : (
                "—"
              )}
            </DetailRow>

            <DetailRow label="Sent by">
              {notification.sentBy?.name ||
                notification.sentBy?.email ||
                "—"}
            </DetailRow>

            <DetailRow label="Created at">
              {formatDate(notification.createdAt)}
            </DetailRow>

            <DetailRow label="Sent at">
              {formatDate(notification.sentAt)}
            </DetailRow>

            <DetailRow label="Last updated">
              {formatDate(notification.updatedAt)}
            </DetailRow>

            <DetailRow label="OneSignal ID">
              {notification.oneSignalId || "—"}
            </DetailRow>
          </dl>
        </div>
      ) : null}
    </Modal>
  );
}