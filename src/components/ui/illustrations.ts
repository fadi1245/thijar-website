import { lazy } from "react";

// Desktop-only hero artwork (see PageHero): each is split into its own chunk
// and only downloaded when the viewport is wide enough to show it.
export const AboutHeroIllustration = lazy(() => import("../../modules/about/components/illustration/AboutHeroIllustration"));
export const CareerIllustration = lazy(() => import("../../modules/careers/components/illustration/CareerIllustration"));
export const ContactUsIllustration = lazy(() => import("../../modules/leads/components/illustration/ContactUsIllustration"));
export const ERPIllustration = lazy(() => import("../../modules/erp/components/illustration/ERPIllustration"));
export const ServiceIllustration = lazy(() => import("../../modules/service/components/illustration/ServiceIllustration"));
