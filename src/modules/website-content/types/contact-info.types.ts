export const CONTACT_KINDS = [
    "email",
    "phone",
    "location",
    "other",
  ] as const;
  
  export type ContactKind = (typeof CONTACT_KINDS)[number];
  
  export interface PublicContactInfo {
    id: string;
    kind: ContactKind;
    label: string;
    value: string;
  }
  
  export interface AdminContactInfo extends PublicContactInfo {
    sortOrder: number;
  }
  
  export interface CreateContactInfoPayload {
    kind: ContactKind;
    label: string;
    value: string;
  }
  
  export type UpdateContactInfoPayload =
    Partial<CreateContactInfoPayload>;
  
  export interface PublicContactInfoListResponse {
    status: string;
    message: string;
    data: PublicContactInfo[];
  }
  
  export interface AdminContactInfoListResponse {
    status: string;
    message: string;
    data: AdminContactInfo[];
  }
  
  export interface ContactInfoMutationResponse {
    status: string;
    message: string;
    data: AdminContactInfo;
  }
  
  export interface ContactInfoDeleteResponse {
    status: string;
    message: string;
    data: {
      id: string;
      isDeleted: boolean;
      deletedAt: string;
    };
  }