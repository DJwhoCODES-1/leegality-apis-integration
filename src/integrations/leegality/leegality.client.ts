import axios from "axios";
import { env } from "../../config/env";

const BASE_URL = env.LEEGALITY_BASE_URL_PRODUCTION;
const AUTH_TOKEN = env.LEEGALITY_AUTH_TOKEN;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "X-Auth-Token": AUTH_TOKEN,
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export class LeegalityClient {
  // 1. Create eSign Request
  static async createSignRequest(payload: any) {
    console.dir({ payload }, { depth: null });
    try {
      console.log({ BASE_URL });
      const { data } = await api.post("/v3.0/sign/request", payload);
      return data;
    } catch (error) {
      console.log("Error aa gaya:", error);
    }
  }

  // 2. Get transaction status / document details
  static async getTransactionDetails(documentId: string) {
    const { data } = await api.get("/v3.0/sign/request", {
      params: { documentId },
    });
    return data;
  }

  // 3. Delete document
  static async deleteDocument(documentId: string) {
    const { data } = await api.delete("/v3.0/sign/request", {
      params: { documentId },
    });
    return data;
  }

  // 4. Search documents
  static async searchDocuments(params: any) {
    const { data } = await api.get("/v3.0/sign/request/list", { params });
    return data;
  }

  // 5. Reactivate expired document
  static async reactivateDocument(payload: any) {
    const { data } = await api.post("/v3.0/sign/request/reactivate", payload);
    return data;
  }

  // 6. Resend notifications
  static async resendNotifications(signUrls: string[]) {
    const { data } = await api.post("/v3.0/sign/request/resend", { signUrls });
    return data;
  }

  // 7. Mark document complete
  static async markComplete(documentId: string) {
    const { data } = await api.post("/v3.0/sign/request/complete", {
      documentId,
    });
    return data;
  }

  // 8. Delete an invitee from a document
  static async deleteInvitee(documentId: string, inviteeEmail: string) {
    const { data } = await api.delete("/v3.0/sign/request/invitation", {
      params: { documentId, inviteeEmail },
    });
    return data;
  }

  // 9. Get document details
  static async getDocumentDetails(documentId: string) {
    const { data } = await api.get("/v3.0/document/details", {
      params: { documentId },
    });
    return data;
  }

  // 10. List completed documents
  static async listCompletedDocuments() {
    const { data } = await api.get("/v3.0/document/completed");
    return data;
  }

  // 11. Fetch document files / audit trail / attachments
  static async fetchDocumentFiles(documentId: string) {
    const { data } = await api.get("/v3.0/document/fetchDocument", {
      params: { documentId },
    });
    return data;
  }

  // 12. Activate an invitee
  static async activateInvitee(documentId: string, inviteeEmail: string) {
    const { data } = await api.put("/v3.1/invitation/activate", {
      documentId,
      inviteeEmail,
    });
    return data;
  }
}
