import { Request, Response, NextFunction } from "express";
import { LeegalityService } from "./leegality.service";

export const createKycSignRequest = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { workflowType } = req.body;

    // if (!req.user) {
    //   return res.status(401).json({ message: "Unauthorized" });
    // }

    if (!req.file) {
      return res.status(400).json({ message: "PDF missing" });
    }

    const document = {
      name: req.file.originalname,
      base64: req.file.buffer.toString("base64"),
      additionalFiles: null,
    };

    const invitees = JSON.parse(req.body.invitees);

    const result = await LeegalityService.createSigningRequest({
      workflowType,
      document,
      invitees,
      customerId: "devanshu",
      // customerId: req.user.id || "devanshu",
    });

    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

export const getKycSignRequestStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.params;

    if (!documentId) {
      return res.status(400).json({ message: "documentId is required" });
    }

    const result = await LeegalityService.getTransactionStatus(documentId);

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const deleteKycDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.params;

    if (!documentId) {
      return res.status(400).json({ message: "documentId is required" });
    }

    const result = await LeegalityService.deleteDocument(documentId);

    res.status(200).json({ success: result });
  } catch (err) {
    next(err);
  }
};

export const searchKycDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { q, status, max, offset } = req.query;

    const result = await LeegalityService.searchDocuments({
      q: q as string,
      status: status as string,
      max: max ? Number(max) : undefined,
      offset: offset ? Number(offset) : undefined,
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const reactivateKycDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId, expiryDays, expiryTime } = req.body;

    if (!documentId) {
      return res.status(400).json({ message: "documentId is required" });
    }

    const result = await LeegalityService.reactivateDocument({
      documentId,
      expiryDays,
      expiryTime,
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const resendKycNotifications = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { signUrls } = req.body;

    if (!Array.isArray(signUrls) || signUrls.length === 0) {
      return res.status(400).json({
        message: "signUrls must be a non-empty array",
      });
    }

    if (signUrls.length > 15) {
      return res.status(400).json({
        message: "Maximum 15 signUrls allowed per request",
      });
    }

    const result = await LeegalityService.resendNotifications(signUrls);

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const markKycComplete = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.body;
    if (!documentId)
      return res.status(400).json({ message: "documentId is required" });

    const result = await LeegalityService.markDocumentComplete(documentId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const deleteKycInvitee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId, inviteeEmail } = req.body;
    if (!documentId || !inviteeEmail)
      return res
        .status(400)
        .json({ message: "documentId and inviteeEmail are required" });

    const result = await LeegalityService.deleteInvitee(
      documentId,
      inviteeEmail
    );
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const getKycDocumentDetails = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.params;
    if (!documentId)
      return res.status(400).json({ message: "documentId is required" });

    const result = await LeegalityService.getDocumentDetails(documentId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const listCompletedKycDocuments = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await LeegalityService.listCompletedDocuments();
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const fetchKycDocumentFiles = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.params;
    if (!documentId)
      return res.status(400).json({ message: "documentId is required" });

    const result = await LeegalityService.fetchDocumentFiles(documentId);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

export const activateKycInvitee = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId, inviteeEmail } = req.body;
    if (!documentId || !inviteeEmail)
      return res
        .status(400)
        .json({ message: "documentId and inviteeEmail are required" });

    const result = await LeegalityService.activateInvitee(
      documentId,
      inviteeEmail
    );
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
