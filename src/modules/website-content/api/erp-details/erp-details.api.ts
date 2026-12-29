
import { apiClient } from "@/api/axios/api-client";
import { normalizeApiError } from "@/api/axios/api-error";

import type {
  CreateWebLinkInput,
  DeleteInstallerResponse,
  GetInstallerResponse,
  GetWebLinkResponse,
  SaveWebLinkResponse,
  UpdateInstallerInput,
  UpdateInstallerResponse,
  UploadInstallerInput,
  UploadInstallerResponse,
} from "../../types/erp-details.types";

export const getAdminInstaller = async (): Promise<GetInstallerResponse> => {
  try {
    const response = await apiClient.get<GetInstallerResponse>(
      "/admin/erp-downloads/installer",
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const uploadInstaller = async (
  input: UploadInstallerInput,
): Promise<UploadInstallerResponse> => {
  try {
    const formData = new FormData();

    formData.append("version", input.version);
    formData.append("file", input.file);

    const response = await apiClient.post<UploadInstallerResponse>(
      "/admin/erp-downloads/installer/upload",
      formData,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const updateInstaller = async (
  input: UpdateInstallerInput,
): Promise<UpdateInstallerResponse> => {
  try {
    const response = await apiClient.patch<UpdateInstallerResponse>(
      `/admin/erp-downloads/installer/${encodeURIComponent(input.id)}`,
      { version: input.version },
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const deleteInstaller =
  async (): Promise<DeleteInstallerResponse> => {
    try {
      const response = await apiClient.delete<DeleteInstallerResponse>(
        "/admin/erp-downloads/installer",
      );

      return response.data;
    } catch (error) {
      throw normalizeApiError(error);
    }
  };

export const getAdminWebLink = async (): Promise<GetWebLinkResponse> => {
  try {
    const response = await apiClient.get<GetWebLinkResponse>(
      "/admin/web-link",
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const saveWebLink = async (
  input: CreateWebLinkInput,
): Promise<SaveWebLinkResponse> => {
  try {
    const response = await apiClient.put<SaveWebLinkResponse>(
      "/admin/web-link",
      input,
    );

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};

export const getPublicWebLink = async (): Promise<GetWebLinkResponse> => {
  try {
    const response = await apiClient.get<GetWebLinkResponse>("/web-link");

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};
