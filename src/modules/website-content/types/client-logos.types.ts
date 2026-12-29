export type PaginationDirection = "next" | "prev";

export interface ClientLogo {
  id: string;
  name: string;
  imageUrl: string;
}

export interface ClientLogosPaginationParams {
  limit?: number;
  cursor?: string;
  direction?: PaginationDirection;
}

export interface ClientLogosPagination {
  total: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  nextCursor: string | null;
  prevCursor: string | null;
}

export interface ClientLogosListResponse {
  status: string;
  message: string;
  data: ClientLogo[];
  pagination: ClientLogosPagination;
}

export interface ClientLogoMutationResponse {
  status: string;
  message: string;
  data: ClientLogo;
}

export interface ClientLogoDeleteResponse {
  status: string;
  message: string;
  data: {
    id: string;
    isDeleted: boolean;
    deletedAt: string;
  };
}

export interface CreateClientLogoPayload {
  name: string;
  image: File;
}

export interface UpdateClientLogoPayload {
  name?: string;
  image?: File;
}