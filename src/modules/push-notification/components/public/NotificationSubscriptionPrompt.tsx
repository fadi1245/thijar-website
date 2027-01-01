import { BellRing } from "lucide-react";

import { useNotificationSubscription } from "../../hooks/useNotificationSubscription";

export function NotificationSubscriptionPrompt() {
  const {
    isPromptVisible,
    enableNotifications,
    declineNotifications,
  } = useNotificationSubscription();

  if (!isPromptVisible) {
    return null;
  }

  return (
    <aside
      role="region"
      aria-labelledby="notification-prompt-title"
      className="fixed bottom-5 right-5 z-[100] w-[calc(100%-2.5rem)] max-w-sm rounded-2xl border border-[hsl(var(--primary)/.15)] bg-white p-5 text-[hsl(var(--primary))] shadow-xl"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eaf5f6]">
          <BellRing className="h-5 w-5 text-[hsl(var(--accent))]" />
        </div>

        <div>
          <h2
            id="notification-prompt-title"
            className="font-display text-lg font-bold"
          >
            Stay updated with THIJAR
          </h2>

          <p className="mt-1 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
            Receive important announcements, product updates and
            new job vacancy notifications directly in your browser.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={enableNotifications}
          className="focus-ring flex-1 rounded-xl bg-[hsl(var(--primary))] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Enable notifications
        </button>

        <button
          type="button"
          onClick={declineNotifications}
          className="focus-ring rounded-xl border border-[hsl(var(--primary)/.15)] px-4 py-3 text-sm font-semibold transition hover:bg-[#eaf5f6]"
        >
          Not now
        </button>
      </div>
    </aside>
  );
}