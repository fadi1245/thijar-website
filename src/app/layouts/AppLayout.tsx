import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Outlet, useLocation, useNavigationType } from "react-router";

export function AppLayout() {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Reset scroll for new navigations.
  // Preserve browser back/forward navigation behavior.
  useEffect(() => {
    if (navigationType === "POP") return;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.key, navigationType]);
  useEffect(() => {
    let cancelled = false;

    const waitForImages = async () => {
      const images = Array.from(document.images).filter(
        (img) => img.loading !== "lazy",
      );

      await Promise.all(
        images.map(async (img) => {
          if (!img.complete) {
            await new Promise<void>((resolve) => {
              const finish = () => {
                window.clearTimeout(timeout);
                img.removeEventListener("load", finish);
                img.removeEventListener("error", finish);
                resolve();
              };

              const timeout = window.setTimeout(finish, 8000);

              img.addEventListener("load", finish, { once: true });
              img.addEventListener("error", finish, { once: true });
            });
          }

          if (img.naturalWidth > 0 && img.decode) {
            await img.decode().catch(() => {});
          }
        }),
      );
    };

    const hideLoader = async () => {
      const loader = document.getElementById("page-loader");

      if (!loader) return;

      await Promise.all([
        new Promise<void>((resolve) => window.setTimeout(resolve, 1350)),
        document.fonts.ready.catch(() => {}),
        waitForImages(),
      ]);

      if (cancelled) return;

      loader.classList.add("is-leaving");

      window.setTimeout(() => {
        loader.remove();
      }, 720);
    };

    void hideLoader();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Outlet />
    </MotionConfig>
  );
}
