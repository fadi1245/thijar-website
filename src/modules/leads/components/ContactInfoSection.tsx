import { Info, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

import { SectionLabel } from "../../../components/shared/SectionLabel";

import { usePublicContactInfo } from "@/modules/website-content/hooks/contact-info/usePublicContactInfo";
import type { ContactKind } from "@/modules/website-content/types/contact-info.types";

const kindIcons: Record<ContactKind, LucideIcon> = {
  email: Mail,
  phone: Phone,
  location: MapPin,
  other: Info,
};

export function ContactInfoSection() {
  const {
    data: contactInfoResponse,
    isPending,
    isError,
    error,
    refetch,
  } = usePublicContactInfo();

  const contactItems = contactInfoResponse?.data ?? [];

  return (
    <div>
      <SectionLabel>THE SHORTCUT</SectionLabel>

      <h2 className="font-display mt-5 text-4xl font-extrabold leading-[1.03] tracking-tighter text-primary">
        A direct line to a useful next step.
      </h2>

      <div className="mt-10 grid gap-5">
        {isPending ? (
          <p
            role="status"
            className="text-sm text-muted-foreground"
          >
            Loading contact information...
          </p>
        ) : isError ? (
          <div className="grid gap-3">
            <p role="alert" className="text-sm text-red-600">
              {error.message}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="focus-ring w-fit text-sm font-semibold text-primary hover:underline"
            >
              Try again
            </button>
          </div>
        ) : contactItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Contact information is currently unavailable.
          </p>
        ) : (
          contactItems.map((item) => {
            const Icon = kindIcons[item.kind];

            const href =
              item.kind === "email"
                ? `mailto:${item.value}`
                : item.kind === "phone"
                  ? `tel:${item.value.replace(/[^\d+]/g, "")}`
                  : undefined;

            const content = (
              <>
                <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" />

                <span>
                  <span className="block text-xs text-muted-foreground">
                    {item.label}
                  </span>

                  <span className="mt-1 block wrap-break-word text-sm font-bold text-primary">
                    {item.value}
                  </span>
                </span>
              </>
            );

            return href ? (
              <a
                key={item.id}
                href={href}
                className="focus-ring flex items-start gap-4 rounded-xl border border-border p-4 hover:border-[hsl(var(--accent)/.5)]"
              >
                {content}
              </a>
            ) : (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-xl border border-border p-4"
              >
                {content}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}