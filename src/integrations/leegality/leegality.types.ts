export interface LeegalityInvitee {
  name: string;
  email?: string;
  phone?: string;
}

export interface CreateSignRequestInput {
  profileId: string;
  file?: {
    name: string;
    file?: string; // base64
    fields?: Record<string, any>;
  };
  invitees: LeegalityInvitee[];
  irn: string;
}

export interface LeegalitySigner {
  name: string;
  email?: string;
  phone?: string;
  status: string;
}

export interface LeegalityFile {
  name: string;
  url?: string;
}

export interface LeegalityTransactionDetails {
  documentId: string;
  irn?: string;
  folderId?: string;
  requests: any[];
  files: LeegalityFile[];
  auditTrail?: string;
  signers: LeegalitySigner[];
}

export interface LeegalityDetailsResponse {
  status: number;
  messages: Array<{
    code: string;
    message: string;
  }>;
  data: LeegalityTransactionDetails;
}

export interface LeegalityDeleteResponse {
  status: number;
  messages: Array<{
    code: string;
    message: string;
  }>;
}

export type LeegalityDocumentStatus =
  | "DRAFT"
  | "SENT"
  | "RECEIVED"
  | "SIGNED"
  | "COMPLETED"
  | "EXPIRED";

export interface LeegalitySearchDocument {
  name: string;
  documentId: string;
  irn?: string;
  folderId?: string;
  folderName?: string;
  status: LeegalityDocumentStatus;
}

export interface LeegalitySearchResponse {
  status: number;
  messages: Array<{
    code: string;
    message: string;
  }>;
  data: {
    total: number;
    documents: LeegalitySearchDocument[];
  };
}

export interface LeegalityReactivateRequest {
  documentId: string;
  expiryDays?: number;
  expiryTime?: number;
}

export interface LeegalityReactivatedInvitee {
  name: string;
  email?: string;
  phone?: string;
  signUrl: string;
  active: boolean;
  signed: boolean;
  rejected: boolean;
  expired: boolean;
  expiryDate: string;
  signType: string;
}

export interface LeegalityReactivateResponse {
  status: number;
  messages: Array<{
    code: string;
    message: string;
  }>;
  data: {
    documentId: string;
    irn: string;
    requests: LeegalityReactivatedInvitee[];
  };
}

export interface LeegalityApiMessage {
  code?: string;
  message?: string;
}

export interface LeegalityApiResponse<T = any> {
  status: number;
  messages?: LeegalityApiMessage[];
  data: T;
}
