import { Mail, Trash2 } from "lucide-react";

import {
  LEAD_STATUSES,
  type LeadStatus,
} from "@/modules/leads/types/leads.types";

import { useAdminLead, useUpdateLeadStatus } from "@/modules/leads/hooks/leads";

import { Button } from "../shared/Button";
import { FormField, inputClass } from "../shared/FormField";
import { Modal } from "../shared/Modal";
import { StatusPill } from "../shared/StatusPill";
import { leadStatusMeta } from "./LeadStatus";
import { formatDate } from "@/lib/formData";

const linkButtonClass =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90";

export function LeadDetailModal({
  leadId,
  onDelete,
  onClose,
}: {
  leadId: string;
  onDelete: () => void;
  onClose: () => void;
}) {
  const {
    data: lead,
    isPending,
    isError,
    error,
  } = useAdminLead(leadId);

  const updateStatus = useUpdateLeadStatus();

  function handleStatusChange(status: LeadStatus) {
    if (!lead || status === lead.status) return;

    updateStatus.reset();

    updateStatus.mutate({
      id: lead.id,
      status,
    });
  }

  return (
    <Modal
      title={lead?.name ?? "Lead details"}
      onClose={onClose}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={onDelete}
            className="mr-auto text-red-600"
            disabled={!lead}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>

          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>

          {lead?.email && (
            <a href={`mailto:${lead.email}`} className={linkButtonClass}>
              <Mail className="h-4 w-4" />
              Reply
            </a>
          )}
        </>
      }
    >
      {isPending ? (
        <p className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Loading lead details...
        </p>
      ) : isError ? (
        <p role="alert" className="py-8 text-sm text-red-600">
          {error instanceof Error ? error.message : "Failed to load lead."}
        </p>
      ) : lead ? (
        <>
          <dl className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                  Email
                </dt>

                <dd className="mt-0.5 break-words text-sm font-bold text-[hsl(var(--primary))]">
                  {lead.email ? (
                    <a href={`mailto:${lead.email}`} className="hover:underline">
                      {lead.email}
                    </a>
                  ) : (
                    "Not provided"
                  )}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                  Phone
                </dt>

                <dd className="mt-0.5 text-sm font-bold text-[hsl(var(--primary))]">
                  {lead.phone ? (
                    <a
                      href={`tel:${lead.phone.replace(/\s/g, "")}`}
                      className="hover:underline"
                    >
                      {lead.phone}
                    </a>
                  ) : (
                    "Not provided"
                  )}

                  <span className="mt-1.5 block">
                    <StatusPill
                      tone={lead.phoneConsent ? "green" : "slate"}
                    >
                      {lead.phoneConsent
                        ? "OK to call"
                        : "Email only, no calls"}
                    </StatusPill>
                  </span>
                </dd>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                  Company
                </dt>

                <dd className="mt-0.5 break-words text-sm font-bold text-[hsl(var(--primary))]">
                  {lead.company || "Not provided"}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                  Service interested in
                </dt>

                <dd className="mt-0.5 break-words text-sm font-bold text-[hsl(var(--primary))]">
                  {lead.service || "Not specified"}
                </dd>
              </div>
            </div>

            <div>
              <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                Received
              </dt>

              <dd className="mt-0.5 text-sm font-bold text-[hsl(var(--primary))]">
                {formatDate(lead.receivedAt)}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[hsl(var(--muted-foreground))]">
                Message
              </dt>

              <dd className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-[hsl(var(--primary))]">
                {lead.message || "No message provided."}
              </dd>
            </div>
          </dl>

          <div className="mt-6 border-t border-[hsl(var(--primary)/.12)] pt-5">
            <FormField
              label="Status"
              hint="Track where this lead stands. Only visible to you."
            >
              <select
                value={lead.status}
                disabled={updateStatus.isPending}
                onChange={(event) =>
                  handleStatusChange(event.target.value as LeadStatus)
                }
                className={inputClass}
              >
                {LEAD_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {leadStatusMeta[status].label}
                  </option>
                ))}
              </select>
            </FormField>

            {updateStatus.isPending && (
              <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                Updating lead status...
              </p>
            )}

            {updateStatus.isError && (
              <p role="alert" className="mt-2 text-xs text-red-600">
                {updateStatus.error.message || "Failed to update lead status."}
              </p>
            )}
          </div>
        </>
      ) : null}
    </Modal>
  );
}