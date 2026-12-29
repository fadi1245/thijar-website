import { useMemo, useState } from "react";
import { Eye, Inbox, Search } from "lucide-react";

import {
  LEAD_STATUSES,
  type LeadListItem,
  type LeadStatus,
} from "@/modules/leads/types/leads.types";

import {
  useAdminLeads,
  useDeleteLead,
} from "@/modules/leads/hooks/leads";

import { AdminPanel } from "../shared/AdminPanel";
import { Button, IconButton } from "../shared/Button";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { EmptyState } from "../shared/EmptyState";
import { inputClass } from "../shared/FormField";
import { StatusPill } from "../shared/StatusPill";
import { leadStatusMeta } from "./LeadStatus";
import { formatDate } from "@/lib/formData";
import { LeadDetailModal } from "./LeadsDetailModal";

export function LeadsPanel() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toDelete, setToDelete] = useState<LeadListItem | null>(null);

  const {
    data: leads = [],
    isPending,
    isError,
    error,
  } = useAdminLeads({
    limit: 100,
    direction: "next",
  });

  const deleteLead = useDeleteLead();

  const selected = leads.find((lead) => lead.id === selectedId) ?? null;

  const newCount = leads.filter((lead) => lead.status === "new").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return leads
      .filter(
        (lead) => statusFilter === "all" || lead.status === statusFilter,
      )
      .filter(
        (lead) =>
          !q ||
          lead.name.toLowerCase().includes(q) ||
          (lead.email ?? "").toLowerCase().includes(q) ||
          (lead.company ?? "").toLowerCase().includes(q) ||
          (lead.service ?? "").toLowerCase().includes(q) ||
          (lead.message ?? "").toLowerCase().includes(q),
      )
      .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
  }, [leads, query, statusFilter]);

  function handleDelete() {
    if (!toDelete) return;

    deleteLead.reset();

    deleteLead.mutate(toDelete.id, {
      onSuccess: () => {
        setToDelete(null);
        setSelectedId(null);
      },
    });
  }

  return (
    <AdminPanel
      title="Contact form leads"
      description={`${leads.length} ${leads.length === 1 ? "lead" : "leads"}, ${newCount} new.`}
    >
      {/* Filters */}
      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_12rem]">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, company, email or message"
            aria-label="Search leads"
            className={`${inputClass} !mt-0 pl-10`}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as "all" | LeadStatus)
          }
          aria-label="Filter by status"
          className={`${inputClass} !mt-0`}
        >
          <option value="all">All statuses</option>

          {LEAD_STATUSES.map((status) => (
            <option key={status} value={status}>
              {leadStatusMeta[status].label}
            </option>
          ))}
        </select>
      </div>

      {deleteLead.isError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {deleteLead.error.message || "Failed to delete lead."}
        </p>
      )}

      {isPending ? (
        <p className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Loading leads...
        </p>
      ) : isError ? (
        <p role="alert" className="py-8 text-center text-sm text-red-600">
          {error instanceof Error ? error.message : "Failed to load leads."}
        </p>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={leads.length === 0 ? "No leads yet" : "No leads found"}
          text={
            leads.length === 0
              ? "Messages sent through the Contact us form will show up here."
              : "Try a different search or status filter."
          }
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-hidden rounded-xl border border-[hsl(var(--primary)/.12)] md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#eaf5f6] text-xs text-[hsl(var(--muted-foreground))]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Service
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Message
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Received
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-right font-semibold"
                  >
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[hsl(var(--primary)/.1)]">
                {filtered.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#eaf5f6]/50">
                    <td className="px-4 py-3">
                      <p className="font-bold text-[hsl(var(--primary))]">
                        {lead.name}
                      </p>

                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        {lead.email || "No email provided"}
                      </p>

                      {lead.company && (
                        <p className="text-xs text-[hsl(var(--muted-foreground))]">
                          {lead.company}
                        </p>
                      )}
                    </td>

                    <td className="px-4 py-3 text-[hsl(var(--primary))]">
                      {lead.service || "—"}
                    </td>

                    <td className="max-w-xs px-4 py-3 text-[hsl(var(--muted-foreground))]">
                      <p className="truncate">
                        {lead.message || "No message provided"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-[hsl(var(--primary))]">
                      {formatDate(lead.receivedAt)}
                    </td>

                    <td className="px-4 py-3">
                      <StatusPill tone={leadStatusMeta[lead.status].tone}>
                        {leadStatusMeta[lead.status].label}
                      </StatusPill>
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <IconButton
                          label={`View ${lead.name}'s message`}
                          onClick={() => setSelectedId(lead.id)}
                        >
                          <Eye className="h-4 w-4" />
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="grid gap-3 md:hidden">
            {filtered.map((lead) => (
              <li
                key={lead.id}
                className="rounded-xl border border-[hsl(var(--primary)/.12)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-[hsl(var(--primary))]">
                      {lead.name}
                    </p>

                    <p className="mt-0.5 break-words text-xs text-[hsl(var(--muted-foreground))]">
                      {lead.email || "No email provided"}
                    </p>
                  </div>

                  <StatusPill tone={leadStatusMeta[lead.status].tone}>
                    {leadStatusMeta[lead.status].label}
                  </StatusPill>
                </div>

                {(lead.company || lead.service) && (
                  <p className="mt-2 text-xs font-semibold text-[hsl(var(--primary))]">
                    {[lead.company, lead.service].filter(Boolean).join(" · ")}
                  </p>
                )}

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[hsl(var(--muted-foreground))]">
                  {lead.message || "No message provided"}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">
                    {formatDate(lead.receivedAt)}
                  </span>

                  <Button
                    variant="secondary"
                    onClick={() => setSelectedId(lead.id)}
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {selected && (
        <LeadDetailModal
          leadId={selected.id}
          onDelete={() => setToDelete(selected)}
          onClose={() => setSelectedId(null)}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete lead?"
          message={`The lead from "${toDelete.name}" will be removed from the admin panel. This can't be undone.`}
          onCancel={() => setToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </AdminPanel>
  );
}