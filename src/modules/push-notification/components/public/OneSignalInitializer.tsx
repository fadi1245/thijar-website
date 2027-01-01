import { useEffect } from "react";

import { initializeOneSignal } from "../../services/onesignal";

export function OneSignalInitializer() {
  useEffect(() => {
    let isMounted = true;

    initializeOneSignal().catch((error: unknown) => {
      if (isMounted) {
        console.error(
          "Failed to initialize OneSignal:",
          error,
        );
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}