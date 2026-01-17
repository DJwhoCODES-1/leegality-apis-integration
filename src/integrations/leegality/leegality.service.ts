import { WORKFLOW_REGISTRY } from "../workflow/workflow.registry";
import { LeegalityClient } from "./leegality.client";

export class LeegalityService {
  static async createSigningRequest(input: {
    workflowType: keyof typeof WORKFLOW_REGISTRY;
    document: { name: string; base64: string };
    invitees: Array<{ name: string; email: string; phone: string }>;
    customerId: string;
  }) {
    const workflow = WORKFLOW_REGISTRY[input.workflowType];
    if (!workflow) throw new Error("Invalid workflow type");

    const irn = `KYC_${input.customerId}_${Date.now()}`;

    const payload = {
      profileId: workflow.profileId,
      irn,
      file: {
        name: input.document.name,
        file: input.document.base64,
        // fields: null,
      },
      invitees: input.invitees,
    };

    const response: any = await LeegalityClient.createSignRequest(payload);

    console.log({ response });

    if (response?.status !== 1) {
      throw new Error(response?.messages?.[0]?.message || "Leegality error");
    }

    return {
      irn,
      documentId: response.data.documentId,
      invitees: response.data.invitees,
    };
  }

  static async getTransactionStatus(documentId: string) {
    if (!documentId) throw new Error("documentId is required");

    const response: any = await LeegalityClient.getTransactionDetails(
      documentId
    );

    if (response.status !== 1) {
      throw new Error(
        response.messages?.[0]?.message || "Failed to fetch transaction status"
      );
    }

    return response.data;
  }

  static async deleteDocument(documentId: string) {
    if (!documentId) {
      throw new Error("documentId is required to delete a document");
    }

    const response: any = await LeegalityClient.deleteDocument(documentId);

    if (response.status !== 1) {
      throw new Error(
        response.messages?.[0]?.message || "Failed to delete document"
      );
    }

    return true;
  }

  static async searchDocuments(input: {
    q?: string;
    status?: string;
    max?: number;
    offset?: number;
  }) {
    const response: any = await LeegalityClient.searchDocuments({
      q: input.q,
      status: input.status,
      max: input.max ?? 20,
      offset: input.offset ?? 0,
    });

    if (response.status !== 1) {
      throw new Error(
        response.messages?.[0]?.message || "Failed to search documents"
      );
    }

    return response.data;
  }

  static async reactivateDocument(input: {
    documentId: string;
    expiryDays?: number;
    expiryTime?: number;
  }) {
    if (!input.documentId)
      throw new Error("documentId is required to reactivate a document");

    if (input.expiryDays && (input.expiryDays < -1 || input.expiryDays > 30)) {
      throw new Error("expiryDays must be between -1 and 30");
    }

    const response: any = await LeegalityClient.reactivateDocument(input);

    if (response.status !== 1) {
      throw new Error(
        response.messages?.[0]?.message || "Failed to reactivate document"
      );
    }

    return response.data;
  }

  static async resendNotifications(signUrls: string[]) {
    if (!Array.isArray(signUrls) || signUrls.length === 0) {
      throw new Error("signUrls must be a non-empty array");
    }

    if (signUrls.length > 15) {
      throw new Error("Maximum 15 signUrls allowed per request");
    }

    const response: any = await LeegalityClient.resendNotifications(signUrls);

    if (response.status !== 1) {
      throw new Error(
        response.messages?.[0]?.message || "Failed to resend notifications"
      );
    }

    return response.data;
  }

  static async markDocumentComplete(documentId: string) {
    const response: any = await LeegalityClient.markComplete(documentId);
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to mark complete"
      );
    return response.data;
  }

  static async deleteInvitee(documentId: string, inviteeEmail: string) {
    const response: any = await LeegalityClient.deleteInvitee(
      documentId,
      inviteeEmail
    );
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to delete invitee"
      );
    return true;
  }

  static async getDocumentDetails(documentId: string) {
    const response: any = await LeegalityClient.getDocumentDetails(documentId);
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to get document details"
      );
    return response.data;
  }

  static async listCompletedDocuments() {
    const response: any = await LeegalityClient.listCompletedDocuments();
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to list completed documents"
      );
    return response.data;
  }

  static async fetchDocumentFiles(documentId: string) {
    const response: any = await LeegalityClient.fetchDocumentFiles(documentId);
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to fetch document files"
      );
    return response.data;
  }

  static async activateInvitee(documentId: string, inviteeEmail: string) {
    const response: any = await LeegalityClient.activateInvitee(
      documentId,
      inviteeEmail
    );
    if (response.status !== 1)
      throw new Error(
        response.messages?.[0]?.message || "Failed to activate invitee"
      );
    return response.data;
  }
}
