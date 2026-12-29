import { useMemo, useState } from "react";
import { Download, Eye, FileText, Search, Trash2 } from "lucide-react";

import type { Job } from "@/modules/admin/types/admin.types";
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
  type JobApplication,
} from "@/modules/careers/types/job-applications.types";

import {
  useAdminJobApplications,
  useAdminJobApplication,
  useJobApplicationCvDownloadUrl,
  useUpdateJobApplicationStatus,
  useDeleteJobApplication,
} from "@/modules/careers/hooks/job-applications";

import { AdminPanel } from "../shared/AdminPanel";
import { Button, IconButton } from "../shared/Button";
import { ConfirmDialog } from "../shared/ConfirmDialog";
import { EmptyState } from "../shared/EmptyState";
import { inputClass } from "../shared/FormField";
import { Modal } from "../shared/Modal";
import { formatDate } from "@/lib/formData";

const linkButtonClass =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[hsl(var(--primary))] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90";

type StatusFilter = "all" | ApplicationStatus;

const statusLabels: Record<ApplicationStatus, string> = {
  pending: "Pending",
  contacted: "Contacted",
  rejected: "Rejected",
  onboarded: "Onboarded",
};

const statusClasses: Record<ApplicationStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  contacted: "bg-blue-50 text-blue-700",
  rejected: "bg-red-50 text-red-700",
  onboarded: "bg-emerald-50 text-emerald-700",
};

function triggerCvDownload(url: string) {
  const link = document.createElement("a");

  link.href = url;
  link.style.display = "none";

  document.body.appendChild(link);
  link.click();
  link.remove();
}

/* ---------- Status badge ---------- */

function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

/* ---------- Detail modal ---------- */

function ApplicationDetailModal({
  application,
  onClose,
}: {
  application: JobApplication;
  onClose: () => void;
}) {
  const {
    data: details,
    isPending,
    isError,
    error,
  } = useAdminJobApplication(application.id);

  const updateStatus = useUpdateJobApplicationStatus();
  const cvDownload = useJobApplicationCvDownloadUrl();

  const handleCvDownload = () => {
    cvDownload.mutate(application.id, {
      onSuccess: (url) => {
        triggerCvDownload(url);
      },
    });
  };

  const rows: [string, React.ReactNode][] = [
    ["Applied for", details?.jobTitle ?? application.jobTitle],
    [
      "Email",
      <a
        key="e"
        href={`mailto:${application.email}`}
        className="hover:underline"
      >
        {application.email}
      </a>,
    ],
    [
      "Phone",
      <a
        key="p"
        href={`tel:${application.phone.replace(/\s/g, "")}`}
        className="hover:underline"
      >
        {application.phone}
      </a>,
    ],
    ["Applied on", formatDate(application.appliedAt)],
  ];

  const currentStatus = details?.status ?? application.status;

  return (
    <Modal
      title={application.name}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>

          <button
            type="button"
            onClick={handleCvDownload}
            disabled={cvDownload.isPending}
            className={`${linkButtonClass} disabled:cursor-not-allowed disabled:opacity-60`}
          >
            <Download className="h-4 w-4" />
            {cvDownload.isPending ? "Preparing CV..." : "View CV"}
          </button>
        </>
      }
    >
      {isPending && (
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Loading application details...
        </p>
      )}

      {isError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "Failed to load application details."}
        </p>
      )}

      {cvDownload.isError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {cvDownload.error.message || "Failed to prepare CV download."}
        </p>
      )}

      <dl className="grid gap-4">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-[hsl(var(--muted-foreground))]">
              {label}
            </dt>
            <dd className="mt-0.5 break-words text-sm font-bold text-[hsl(var(--primary))]">
              {value}
            </dd>
          </div>
        ))}

        <div>
          <dt className="text-xs text-[hsl(var(--muted-foreground))]">
            Application status
          </dt>

          <dd className="mt-2">
            <select
              value={currentStatus}
              disabled={!details || updateStatus.isPending}
              onChange={(event) => {
                updateStatus.mutate({
                  id: application.id,
                  status: event.target.value as ApplicationStatus,
                });
              }}
              className={inputClass}
            >
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {statusLabels[status]}
                </option>
              ))}
            </select>
          </dd>

          {updateStatus.isPending && (
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              Updating status...
            </p>
          )}

          {updateStatus.isError && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {updateStatus.error.message ||
                "Failed to update application status."}
            </p>
          )}
        </div>

        <div>
          <dt className="text-xs text-[hsl(var(--muted-foreground))]">
            Cover note
          </dt>
          <dd className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-[hsl(var(--primary))]">
            {isPending
              ? "Loading..."
              : details?.coverNote || "No cover note was added."}
          </dd>
        </div>
      </dl>
    </Modal>
  );
}

/* ---------- Panel ---------- */

export function ApplicationsPanel({ jobs }: { jobs: Job[] }) {
  const [jobFilter, setJobFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<JobApplication | null>(null);
  const [toDelete, setToDelete] = useState<JobApplication | null>(null);

  const {
    data: applications = [],
    isPending,
    isError,
    error,
  } = useAdminJobApplications({
    limit: 100,
    direction: "next",
    ...(statusFilter !== "all" ? { status: statusFilter } : {}),
  });

  const cvDownload = useJobApplicationCvDownloadUrl();
  const deleteApplication = useDeleteJobApplication();

  const handleCvDownload = (id: string) => {
    cvDownload.reset();
  
    cvDownload.mutate(id, {
      onSuccess: (url) => {
        triggerCvDownload(url);
      },
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return applications
      .filter((application) => {
        return jobFilter === "all" || application.jobId === jobFilter;
      })
      .filter((application) => {
        return (
          !q ||
          application.name.toLowerCase().includes(q) ||
          application.email.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.appliedAt.localeCompare(a.appliedAt));
  }, [applications, jobFilter, query]);

  const handleDelete = () => {
    if (!toDelete) return;

    deleteApplication.reset();

    deleteApplication.mutate(toDelete.id, {
      onSuccess: () => {
        if (selected?.id === toDelete.id) {
          setSelected(null);
        }

        setToDelete(null);
      },
    });
  };

  const mutationError = deleteApplication.error ?? cvDownload.error;

  return (
    <AdminPanel
      title="Applications"
      description={`${applications.length} applications received through the careers page.`}
    >
      {/* Filters */}
      <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_16rem] lg:grid-cols-[1fr_16rem_12rem]">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or email"
            aria-label="Search applications"
            className={`${inputClass} !mt-0 pl-10`}
          />
        </div>

        <select
          value={jobFilter}
          onChange={(event) => setJobFilter(event.target.value)}
          aria-label="Filter by job"
          className={`${inputClass} !mt-0`}
        >
          <option value="all">All jobs</option>

          {jobs.map((job) => (
            <option key={job.id} value={job.id}>
              {job.title}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(event.target.value as StatusFilter)
          }
          aria-label="Filter by application status"
          className={`${inputClass} !mt-0`}
        >
          <option value="all">All statuses</option>

          {APPLICATION_STATUSES.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
      </div>

      {mutationError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {mutationError.message || "Something went wrong. Please try again."}
        </p>
      )}

      {isPending ? (
        <p className="py-8 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Loading applications...
        </p>
      ) : isError ? (
        <p role="alert" className="py-8 text-center text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "Failed to load applications."}
        </p>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No applications found"
          text="Try a different search or filter."
        />
      ) : (
        <>
          {/* Desktop table */}
          <div className="hidden overflow-x-auto rounded-xl border border-[hsl(var(--primary)/.12)] md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#eaf5f6] text-xs text-[hsl(var(--muted-foreground))]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Applicant
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Applied for
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Phone
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Date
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
                {filtered.map((application) => (
                  <tr
                    key={application.id}
                    className="hover:bg-[#eaf5f6]/50"
                  >
                    <td className="px-4 py-3">
                      <p className="font-bold text-[hsl(var(--primary))]">
                        {application.name}
                      </p>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        {application.email}
                      </p>
                    </td>

                    <td className="px-4 py-3 text-[hsl(var(--primary))]">
                      {application.jobTitle}
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-[hsl(var(--primary))]">
                      {application.phone}
                    </td>

                    <td className="px-4 py-3">
                      <ApplicationStatusBadge status={application.status} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-[hsl(var(--primary))]">
                      {formatDate(application.appliedAt)}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <IconButton
                          label={`View ${application.name}'s application`}
                          onClick={() => setSelected(application)}
                        >
                          <Eye className="h-4 w-4" />
                        </IconButton>

                        <button
                          type="button"
                          onClick={() => handleCvDownload(application.id)}
                          disabled={cvDownload.isPending}
                          aria-label={`View ${application.name}'s CV`}
                          title="View CV"
                          className="focus-ring grid h-9 w-9 place-items-center rounded-lg border border-[hsl(var(--primary)/.14)] bg-white text-[hsl(var(--primary))] transition hover:border-[hsl(var(--accent)/.5)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Download className="h-4 w-4" />
                        </button>

                        <IconButton
                          label={`Delete ${application.name}'s application`}
                          tone="danger"
                          onClick={() => setToDelete(application)}
                        >
                          <Trash2 className="h-4 w-4" />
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
            {filtered.map((application) => (
              <li
                key={application.id}
                className="rounded-xl border border-[hsl(var(--primary)/.12)] p-4"
              >
                <p className="font-bold text-[hsl(var(--primary))]">
                  {application.name}
                </p>

                <p className="mt-0.5 break-words text-xs text-[hsl(var(--muted-foreground))]">
                  {application.email}
                </p>

                <p className="mt-3 text-sm text-[hsl(var(--primary))]">
                  {application.jobTitle}
                </p>

                <div className="mt-2">
                  <ApplicationStatusBadge status={application.status} />
                </div>

                <p className="mt-2 text-xs text-[hsl(var(--muted-foreground))]">
                  {formatDate(application.appliedAt)}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => setSelected(application)}
                  >
                    <Eye className="h-4 w-4" />
                    Details
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() => handleCvDownload(application.id)}
                    disabled={cvDownload.isPending}
                  >
                    <Download className="h-4 w-4" />
                    CV
                  </Button>

                  <IconButton
                    label={`Delete ${application.name}'s application`}
                    tone="danger"
                    onClick={() => setToDelete(application)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </IconButton>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {/* Application details */}
      {selected && (
        <ApplicationDetailModal
          application={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Delete confirmation */}
      {toDelete && (
        <ConfirmDialog
          title="Delete application?"
          message={`"${toDelete.name}'s" application will be removed from the admin panel. This action cannot be undone.`}
          onCancel={() => setToDelete(null)}
          onConfirm={handleDelete}
        />
      )}
    </AdminPanel>
  );
}