export const LEAD_STATUSES = ["new", "contacted", "closed"] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

// ---------- Lead data ----------

export interface LeadListItem {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  service: string;
  phoneConsent: boolean;
  message: string | null;
  status: LeadStatus;
  receivedAt: string;
}

export interface LeadDetails extends LeadListItem {
  phoneConsentAt: string | null;
  updatedAt?: string;
}

export interface CreatedLead extends LeadDetails {}

// ---------- Request payloads ----------

export interface CreateLeadPayload {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  service: string;
  phoneConsent: boolean;
  message?: string;
}

export interface UpdateLeadStatusPayload {
  status: LeadStatus;
}

// ---------- Query ----------

export interface LeadsQuery {
  limit?: number;
  cursor?: string;
  direction?: "next" | "prev";
}

// ---------- Response wrappers ----------

export interface LeadsListResponse {
  status: string;
  message: string;
  data: LeadListItem[];
  pagination: Record<string, unknown>;
}

export interface LeadDetailsResponse {
  status: string;
  message: string;
  data: {
    lead: LeadDetails;
  };
}

export interface CreateLeadResponse {
  status: string;
  message: string;
  data: {
    lead: CreatedLead;
  };
}

export interface UpdateLeadResponse {
  status: string;
  message: string;
  data: {
    lead: LeadDetails;
  };
}

export interface DeleteLeadResponse {
  status: string;
  message: string;
  data: {
    id: string;
    isDeleted: boolean;
    deletedAt: string;
  };
}