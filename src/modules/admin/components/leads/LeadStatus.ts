import type { LeadStatus } from "@/modules/leads/types/leads.types";

export const leadStatusMeta: Record<
  LeadStatus,
  { label: string; tone: "amber" | "blue" | "slate" }
> = {
  new: { label: "New", tone: "amber" },
  contacted: { label: "Contacted", tone: "blue" },
  closed: { label: "Closed", tone: "slate" },
};