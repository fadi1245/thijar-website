import { apiClient } from "@/api/axios/api-client";
import { normalizeApiError } from "@/api/axios/api-error";

import type {
  AdminContactInfoListResponse,
  ContactInfoDeleteResponse,
  ContactInfoMutationResponse,
  CreateContactInfoPayload,
  PublicContactInfoListResponse,
  UpdateContactInfoPayload,
} from "../../types/contact-info.types";

// Fetch public contact information.
export async function getPublicContactInfo(
  signal?: AbortSignal,
): Promise<PublicContactInfoListResponse> {
  try {
    const response = await apiClient.get<PublicContactInfoListResponse>(
      "/public/contact-info",
      { signal },
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Fetch contact information for the admin dashboard.
export async function getAdminContactInfo(
  signal?: AbortSignal,
): Promise<AdminContactInfoListResponse> {
  try {
    const response = await apiClient.get<AdminContactInfoListResponse>(
      "/admin/contact-info",
      { signal },
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Create contact information.
export async function createContactInfo(
  payload: CreateContactInfoPayload,
): Promise<ContactInfoMutationResponse> {
  try {
    const response = await apiClient.post<ContactInfoMutationResponse>(
      "/admin/contact-info",
      payload,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Update contact information.
export async function updateContactInfo(
  id: string,
  payload: UpdateContactInfoPayload,
): Promise<ContactInfoMutationResponse> {
  try {
    const response = await apiClient.patch<ContactInfoMutationResponse>(
      `/admin/contact-info/${id}`,
      payload,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Soft-delete contact information.
export async function deleteContactInfo(
  id: string,
): Promise<ContactInfoDeleteResponse> {
  try {
    const response = await apiClient.delete<ContactInfoDeleteResponse>(
      `/admin/contact-info/${id}`,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}