type OneSignalClient = typeof import("react-onesignal").default;

let initializationPromise: Promise<void> | null = null;
let oneSignalClient: OneSignalClient | null = null;

export function initializeOneSignal(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (initializationPromise) {
    return initializationPromise;
  }

  const appId = import.meta.env.VITE_ONESIGNAL_APP_ID;

  if (!appId) {
    return Promise.reject(
      new Error("VITE_ONESIGNAL_APP_ID is not configured."),
    );
  }

  initializationPromise = import("react-onesignal")
    .then(async ({ default: OneSignal }) => {
      await OneSignal.init({
        appId,
        autoResubscribe: true,

        promptOptions: {
          slidedown: {
            prompts: [
              {
                type: "push",
                autoPrompt: false,
                delay: {},
              },
            ],
          },
        },
        welcomeNotification: {
          disable: true,
          message: "Thanks for subscribing!",
        },

        ...(import.meta.env.DEV && {
          allowLocalhostAsSecureOrigin: true,
        }),
      });

      oneSignalClient = OneSignal;
    })
    .catch((error: unknown) => {
      initializationPromise = null;
      oneSignalClient = null;
      throw error;
    });

  return initializationPromise;
}

function getOneSignalClient(): OneSignalClient {
  if (!oneSignalClient) {
    throw new Error("OneSignal has not been initialized.");
  }

  return oneSignalClient;
}

export function getOneSignalSubscriptionState() {
  const OneSignal = getOneSignalClient();

  return {
    isSupported: OneSignal.Notifications.isPushSupported(),
    permission: OneSignal.Notifications.permissionNative,
    isSubscribed: OneSignal.User.PushSubscription.optedIn === true,
  };
}

export function requestPushSubscription(): Promise<boolean> {
  const OneSignal = getOneSignalClient();

  if (!OneSignal.Notifications.isPushSupported()) {
    return Promise.resolve(false);
  }

  // Browser permission already exists: restore the OneSignal subscription.
  if (OneSignal.Notifications.permissionNative === "granted") {
    return OneSignal.User.PushSubscription.optIn().then(
      () => OneSignal.User.PushSubscription.optedIn === true,
    );
  }

  // Trigger the native browser permission prompt.
  return OneSignal.Notifications.requestPermission();
}