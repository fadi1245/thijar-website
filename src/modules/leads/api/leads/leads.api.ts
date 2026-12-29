import { apiClient } from "@/api/axios/api-client";

import type {
  CreateLeadPayload,
  CreateLeadResponse,
  DeleteLeadResponse,
  LeadDetailsResponse,
  LeadsListResponse,
  LeadsQuery,
  UpdateLeadResponse,
  UpdateLeadStatusPayload,
} from "../../types/leads.types";

const DEFAULT_QUERY: LeadsQuery = {
  limit: 100,
  direction: "next",
};

// ---------- Public ----------

export async function createLead(
  payload: CreateLeadPayload,
): Promise<CreateLeadResponse> {
  const response = await apiClient.post<CreateLeadResponse>(
    "/leads",
    payload,
  );

  return response.data;
}

// ---------- Admin ----------

export async function getAdminLeads(
  query: LeadsQuery = {},
): Promise<LeadsListResponse> {
  const response = await apiClient.get<LeadsListResponse>(
    "/admin/leads",
    {
      params: { ...DEFAULT_QUERY, ...query },
    },
  );

  return response.data;
}

export async function getAdminLead(
  id: string,
): Promise<LeadDetailsResponse> {
  const response = await apiClient.get<LeadDetailsResponse>(
    `/admin/leads/${encodeURIComponent(id)}`,
  );

  return response.data;
}

export async function updateLeadStatus(
  id: string,
  payload: UpdateLeadStatusPayload,
): Promise<UpdateLeadResponse> {
  const response = await apiClient.patch<UpdateLeadResponse>(
    `/admin/leads/${encodeURIComponent(id)}`,
    payload,
  );

  return response.data;
}

export async function deleteLead(
  id: string,
): Promise<DeleteLeadResponse> {
  const response = await apiClient.delete<DeleteLeadResponse>(
    `/admin/leads/${encodeURIComponent(id)}`,
  );

  return response.data;
}