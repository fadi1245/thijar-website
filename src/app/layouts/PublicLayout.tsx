import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NotificationSubscriptionPrompt } from "@/modules/push-notification/components/public/NotificationSubscriptionPrompt";
import { OneSignalInitializer } from "@/modules/push-notification/components/public/OneSignalInitializer";
import { Outlet } from "react-router";


export function PublicLayout() {
  return (
    <>
    <OneSignalInitializer />
    <NotificationSubscriptionPrompt/>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}