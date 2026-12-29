
export interface ApiResponse<T> {
    status: string;
    message: string;
    data: T;
  }
  
  export interface InstallerRelease {
    id: string;
    version: string;
    fileName: string;
    fileKey: string;
    sizeBytes: number;
    checksumSha256: string;
    uploadedAt: string;
  }
  
  export interface InstallerDetails {
    id: string;
    fileName: string;
    version: string;
    sizeBytes: number;
    uploadedAt: string;
  }
  
  export interface GetInstallerResponse
    extends ApiResponse<{
      installer: InstallerDetails | null;
    }> {}
  
  export interface UploadInstallerResponse
    extends ApiResponse<{
      release: InstallerRelease;
    }> {}
  
  export interface UpdateInstallerResponse
    extends ApiResponse<{
      installer: InstallerDetails;
    }> {}
  
  export interface DeleteInstallerResponse {
    status: string;
    message: string;
  }
  
  export interface UploadInstallerInput {
    version: string;
    file: File;
  }
  
  export interface UpdateInstallerInput {
    id: string;
    version: string;
  }
  
  export interface CreateWebLinkInput {
    WebLink: string;
  }
  
  export interface WebLinkDetails {
    key: string;
    value: string;
    updatedAt: string;
  }
  
  export interface SaveWebLinkResponse
    extends ApiResponse<{
      WebLink: WebLinkDetails;
    }> {}
  
  export interface GetWebLinkResponse
    extends ApiResponse<{
      webLink: string;
      updatedAt: string;
    }> {}
  