import { useCallback, useEffect, useState } from "react";

import {
  getOneSignalSubscriptionState,
  initializeOneSignal,
  requestPushSubscription,
} from "../services/onesignal";

const DECISION_STORAGE_KEY = "thijar-push-notification-decision";

type NotificationDecision = "accepted" | "declined";

function getSavedDecision(): NotificationDecision | null {
  try {
    const decision = localStorage.getItem(DECISION_STORAGE_KEY);

    if (decision === "accepted" || decision === "declined") {
      return decision;
    }

    return null;
  } catch {
    return null;
  }
}

function saveDecision(decision: NotificationDecision) {
  try {
    localStorage.setItem(DECISION_STORAGE_KEY, decision);
  } catch (error) {
    console.error("Unable to save notification preference:", error);
  }
}

export function useNotificationSubscription() {
  const [isPromptVisible, setIsPromptVisible] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkSubscription() {
      // Don't show the invitation if the visitor already made a decision.
      if (getSavedDecision()) {
        return;
      }

      await initializeOneSignal();

      if (!isMounted) return;

      const state = getOneSignalSubscriptionState();

      // Don't show the invitation on unsupported browsers.
      if (!state.isSupported) {
        return;
      }

      // Already subscribed or browser permission has been decided.
      if (state.isSubscribed || state.permission === "granted") {
        saveDecision("accepted");
        return;
      }

      if (state.permission === "denied") {
        saveDecision("declined");
        return;
      }

      // First visit without a previous decision.
      setIsPromptVisible(true);
    }

    checkSubscription().catch((error: unknown) => {
      console.error("Unable to check notification subscription:", error);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const enableNotifications = useCallback(() => {
    // Hide and remember the invitation immediately.
    saveDecision("accepted");
    setIsPromptVisible(false);

    // This call is initiated directly by the visitor's button click.
    try {
      requestPushSubscription()
        .then((isSubscribed) => {
          if (!isSubscribed) {
            saveDecision("declined");
          }
        })
        .catch((error: unknown) => {
          console.error("Unable to enable push notifications:", error);
        });
    } catch (error) {
      console.error("Unable to enable push notifications:", error);
    }
  }, []);

  const declineNotifications = useCallback(() => {
    saveDecision("declined");
    setIsPromptVisible(false);
  }, []);

  return {
    isPromptVisible,
    enableNotifications,
    declineNotifications,
  };
}