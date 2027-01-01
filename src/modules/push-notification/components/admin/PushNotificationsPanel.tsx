import { useState } from "react";
import { BellRing, Plus } from "lucide-react";

import { AdminPanel } from "@/modules/admin/components/shared/AdminPanel";
import { Button } from "@/modules/admin/components/shared/Button";

import { useAdminPushNotifications } from "../../hooks/useAdminPushNotifications";
import { useSendPushNotification } from "../../hooks/useSendPushNotification";

import type { SendPushNotificationPayload } from "../../types/push-notifications.types";

import { PushNotificationFormModal } from "./PushNotificationFormModal";
import { PushNotificationHistory } from "./PushNotificationHistory";
import { PushNotificationDetailsModal } from "./PushNotificationDetailsModal";

export function PushNotificationsPanel() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedNotificationId, setSelectedNotificationId] = useState<
    string | null
  >(null);

  const {
    data: historyResponse,
    isPending,
    isError,
    error,
  } = useAdminPushNotifications({
    limit: 20,
    direction: "next",
  });

  const sendNotification = useSendPushNotification();

  const notifications = historyResponse?.data ?? [];

  function handleSend(payload: SendPushNotificationPayload) {
    sendNotification.mutate(payload, {
      onSuccess: () => {
        setIsFormOpen(false);
      },
    });
  }

  function handleOpenForm() {
    sendNotification.reset();
    setIsFormOpen(true);
  }

  return (
    <>
      <AdminPanel
        title="Push notifications"
        description="Send browser notifications to subscribed users and review previously sent notifications."
        action={
          <Button onClick={handleOpenForm}>
            <Plus className="h-4 w-4" />
            Send notification
          </Button>
        }
      >
        {sendNotification.isError && !isFormOpen && (
          <p role="alert" className="mb-4 text-sm text-red-600">
            {sendNotification.error.message ||
              "Failed to send notification. Please try again."}
          </p>
        )}

        {isPending ? (
          <div className="animate-pulse space-y-3" aria-busy="true">
            <div className="h-24 rounded-xl bg-slate-100" />
            <div className="h-24 rounded-xl bg-slate-100" />
            <div className="h-24 rounded-xl bg-slate-100" />
          </div>
        ) : isError ? (
          <p role="alert" className="text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "Failed to load notification history."}
          </p>
        ) : notifications.length === 0 ? (
          <div className="py-6 text-center">
            <BellRing className="mx-auto h-10 w-10 text-[hsl(var(--muted-foreground))]" />
            <p className="mt-3 font-semibold text-[hsl(var(--primary))]">
              No notifications sent yet
            </p>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              Send your first push notification to subscribed users.
            </p>
          </div>
        ) : (
          <PushNotificationHistory
            notifications={notifications}
            onSelect={setSelectedNotificationId}
          />
        )}
      </AdminPanel>

      {isFormOpen && (
        <PushNotificationFormModal
          onSend={handleSend}
          onClose={() => setIsFormOpen(false)}
          isPending={sendNotification.isPending}
          serverError={sendNotification.error?.message}
        />
      )}

      {selectedNotificationId && (
        <PushNotificationDetailsModal
          id={selectedNotificationId}
          onClose={() => setSelectedNotificationId(null)}
        />
      )}
    </>
  );
}