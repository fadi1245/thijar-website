import axios from "axios";

interface ApiErrorDetails {
  statusCode?: number;
  code?: string;
  path?: string;
}

interface ApiErrorResponse {
  error?: unknown;
  message?: unknown;
  path?: unknown;
}

export class ApiError extends Error {
  readonly statusCode?: number;
  readonly code?: string;
  readonly path?: string;

  constructor(message: string, details: ApiErrorDetails = {}, cause?: unknown) {
    super(message, { cause });

    this.name = "ApiError";
    this.statusCode = details.statusCode;
    this.code = details.code;
    this.path = details.path;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractMessage(data: unknown): string | undefined {
  if (typeof data === "string") {
    return data;
  }

  if (!isRecord(data)) {
    return undefined;
  }

  const response = data as ApiErrorResponse;

  if (typeof response.message === "string") {
    return response.message;
  }

  if (Array.isArray(response.message)) {
    const messages = response.message.filter(
      (item): item is string => typeof item === "string",
    );

    if (messages.length > 0) {
      return messages.join(". ");
    }
  }

  return undefined;
}

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isAxiosError(error)) {
    const response = error.response;

    if (!response) {
      const isTimeout =
        error.code === "ECONNABORTED" || error.code === "ETIMEDOUT";

      return new ApiError(
        isTimeout
          ? "The request timed out. Please try again."
          : "Unable to connect to the server. Please check your connection.",
        { code: error.code },
        error,
      );
    }

    const data: unknown = response.data;

    const details: ApiErrorDetails = {
      statusCode: response.status,
    };

    const isHtmlResponse =
      typeof data === "string" &&
      /^\s*(?:<!doctype\s+html|<html\b)/i.test(data);

    if (isHtmlResponse) {
      return new ApiError(
        "Unable to connect to the server. Please check your connection.",
        details,
        error,
      );
    }

    if (isRecord(data)) {
      if (typeof data.error === "string") {
        details.code = data.error;
      }

      if (typeof data.path === "string") {
        details.path = data.path;
      }
    }

    return new ApiError(
      extractMessage(data) ?? "Something went wrong. Please try again.",
      details,
      error,
    );
  }

  if (error instanceof Error) {
    return new ApiError(error.message, {}, error);
  }

  return new ApiError("Something went wrong. Please try again.", {}, error);
}
