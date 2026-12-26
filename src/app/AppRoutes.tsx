import { Route, Routes } from "react-router";

import { RootLayout } from "@/components/layout/RootLayout";
import { RouteErrorBoundary, NotFound } from "@/components/layout/RouteStatus";

import { HomePage } from "@/routes";
import { AboutPage } from "@/routes/about-us";
import { ServicesPage } from "@/routes/service";
import { ERPPage } from "@/routes/erp";
import { CareersPage } from "@/routes/careers";
import { ContactPage } from "@/routes/contact-us";
import { AdminPage } from "@/routes/admin";

export function AppRoutes() {
  return (
    <RouteErrorBoundary>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about-us" element={<AboutPage />} />
          <Route path="service" element={<ServicesPage />} />
          <Route path="erp" element={<ERPPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="contact-us" element={<ContactPage />} />

          <Route path="admin" element={<AdminPage />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </RouteErrorBoundary>
  );
}