import { Router } from "express";
import {
  createKycSignRequest,
  getKycSignRequestStatus,
  deleteKycDocument,
  searchKycDocuments,
  reactivateKycDocument,
  resendKycNotifications,
  markKycComplete,
  deleteKycInvitee,
  getKycDocumentDetails,
  listCompletedKycDocuments,
  fetchKycDocumentFiles,
  activateKycInvitee,
} from "./integrations/leegality/leegality.controller";
import { upload } from "./middlewares/upload.middleware";

const router = Router();

router.post(
  "/kyc/sign-request",
  upload.single("document"),
  createKycSignRequest
);

router.get("/kyc/status/:documentId", getKycSignRequestStatus);

router.delete("/kyc/:documentId", deleteKycDocument);

router.get("/kyc", searchKycDocuments);

router.post("/kyc/reactivate", reactivateKycDocument);

router.post("/kyc/resend", resendKycNotifications);

router.post("/kyc/complete", markKycComplete);

router.delete("/kyc/invitation", deleteKycInvitee);

router.get("/kyc/details/:documentId", getKycDocumentDetails);

router.get("/kyc/completed", listCompletedKycDocuments);

router.get("/kyc/fetch/:documentId", fetchKycDocumentFiles);

router.put("/kyc/invitee/activate", activateKycInvitee);

export default router;
