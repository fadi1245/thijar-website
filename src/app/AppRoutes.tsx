import { Route, Routes } from "react-router";

import { AppLayout } from "@/app/layouts/AppLayout";
import { PublicLayout } from "@/app/layouts/PublicLayout";

import {
  RouteErrorBoundary,
  NotFound,
} from "@/app/errors/RouteStatus";

import { HomePage } from "@/modules/home/pages";
import { AboutPage } from "@/modules/about/pages/about-us";
import { ServicesPage } from "@/modules/service/pages/service";
import { ERPPage } from "@/modules/erp/pages/erp";
import { CareersPage } from "@/modules/careers/pages/careers";
import { ContactPage } from "@/modules/leads/pages/contact-us";
import { AdminPage } from "@/modules/admin/pages/AdminPage";

import { GuestRoute } from "@/routes/GuestRoute";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { AdminLoginPage } from "@/modules/auth/pages/AdminLoginPage";

export function AppRoutes() {
  return (
    <RouteErrorBoundary>
      <Routes>
        <Route element={<AppLayout />}>
          {/* Public website */}
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about-us" element={<AboutPage />} />
            <Route path="service" element={<ServicesPage />} />
            <Route path="erp" element={<ERPPage />} />
            <Route path="careers" element={<CareersPage />} />
            <Route path="contact-us" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          {/* Authentication */}
          <Route
            path="admin-login"
            element={
              <GuestRoute>
                <AdminLoginPage />
              </GuestRoute>
            }
          />

          {/* Protected admin application */}
          <Route
            path="admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </RouteErrorBoundary>
  );
}