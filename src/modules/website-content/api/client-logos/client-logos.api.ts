import { apiClient } from "@/api/axios/api-client";
import { normalizeApiError } from "@/api/axios/api-error";

import type {
  ClientLogoDeleteResponse,
  ClientLogoMutationResponse,
  ClientLogosListResponse,
  ClientLogosPaginationParams,
  CreateClientLogoPayload,
  UpdateClientLogoPayload,
} from "../../types/client-logos.types";

// Fetch public client logos.
export async function getPublicClientLogos(
  params: ClientLogosPaginationParams = {},
  signal?: AbortSignal,
): Promise<ClientLogosListResponse> {
  try {
    const response = await apiClient.get<ClientLogosListResponse>(
      "/public/client-logos",
      {
        params,
        signal,
      },
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Fetch client logos for the admin dashboard.
export async function getAdminClientLogos(
  params: ClientLogosPaginationParams = {},
  signal?: AbortSignal,
): Promise<ClientLogosListResponse> {
  try {
    const response = await apiClient.get<ClientLogosListResponse>(
      "/admin/client-logos",
      {
        params,
        signal,
      },
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Create a client logo.
export async function createClientLogo(
  payload: CreateClientLogoPayload,
): Promise<ClientLogoMutationResponse> {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("image", payload.image);

  try {
    const response = await apiClient.post<ClientLogoMutationResponse>(
      "/admin/client-logos",
      formData,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Update a client logo.
export async function updateClientLogo(
  id: string,
  payload: UpdateClientLogoPayload,
): Promise<ClientLogoMutationResponse> {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.image) {
    formData.append("image", payload.image);
  }

  try {
    const response = await apiClient.patch<ClientLogoMutationResponse>(
      `/admin/client-logos/${id}`,
      formData,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

// Soft-delete a client logo.
export async function deleteClientLogo(
  id: string,
): Promise<ClientLogoDeleteResponse> {
  try {
    const response = await apiClient.delete<ClientLogoDeleteResponse>(
      `/admin/client-logos/${id}`,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}