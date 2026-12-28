import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Outlet, useLocation } from "react-router";

import { Header } from "@/shared/components/layouts/Header";
import { Footer } from "@/shared/components/layouts/Footer";

export function RootLayout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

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
      {isAdmin ? (
        <Outlet />
      ) : (
        <>
          <Header />
          <Outlet />
          <Footer />
        </>
      )}
    </MotionConfig>
  );
}