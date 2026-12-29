export interface AdminProfile {
    id: string;
    email: string;
    name: string | null;
  }
  
  export interface AdminSession {
    admin: AdminProfile;
    expiresAt: string;
  }
  
  export interface LoginCredentials {
    email: string;
    password: string;
  }
  
  export interface MeResponse {
    admin: AdminProfile;
  }
  
  export interface CsrfResponse {
    csrfToken: string;
  }