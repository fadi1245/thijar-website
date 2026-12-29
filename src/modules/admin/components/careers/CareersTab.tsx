import { useState } from "react";
import { useAdminJobListings } from "@/modules/careers/hooks/job-listings";
import { AdminPageHeader } from "../shared/AdminPageHeader";
import { ApplicationsPanel } from "./ApplicationPanel";
import { JobsPanel } from "./JobsPanel";
import { SubTabs } from "./SubTabs";

type View = "jobs" | "applications";

const views = [
  { id: "jobs", label: "Jobs" },
  { id: "applications", label: "Applications" },
];

export function CareersTab() {
  const [view, setView] = useState<View>("jobs");

  const { data: jobs = [], isPending, isError, error } = useAdminJobListings();

  return (
    <>
      <AdminPageHeader
        title="Jobs & careers"
        description="Manage job listings and review applications."
      />

      <SubTabs
        items={views}
        value={view}
        onChange={(value) => setView(value as View)}
      />

      {view === "jobs" ? (
        isPending ? (
          <p>Loading job listings...</p>
        ) : isError ? (
          <p role="alert">
            {error instanceof Error
              ? error.message
              : "Failed to load job listings."}
          </p>
        ) : (
          <JobsPanel jobs={jobs} />
        )
      ) : (
        <ApplicationsPanel jobs={jobs} />
      )}
    </>
  );
}
