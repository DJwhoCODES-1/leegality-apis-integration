# Leegality API Integration – Backend README

This document describes the Leegality-related APIs implemented in this backend service. These APIs act as an abstraction layer over Leegality's official REST APIs and are exposed to be consumed by internal or external clients.

---

## Base Information

- **Base URL (local)**: `http://localhost:<PORT>`
- **Authentication**: Handled internally using `X-Auth-Token` configured via environment variables
- **External Provider**: Leegality Sandbox API (`https://sandbox.leegality.com`)

---

## 1. Create Signing Request

### Description

Creates a new eSigning request using a published Leegality Workflow. This API initiates the signing process and generates signer-specific signing URLs.

### Endpoint

```
POST /api/leegality/sign-request
```

### Input (Request Body)

```json
{
  "file": {
    "name": "Agreement.pdf",
    "file": "<BASE64_ENCODED_PDF>",
    "fields": null
  },
  "invitees": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "9999999999"
    }
  ],
  "irn": "INTERNAL_REF_001"
}
```

> `profileId` is automatically injected from environment configuration and should not be passed explicitly.

### Output (Response)

```json
{
  "documentId": "LG123456789",
  "irn": "INTERNAL_REF_001",
  "invitees": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "signUrl": "https://sandbox.leegality.com/sign/..."
    }
  ]
}
```

---

## 2. Get Transaction Status

### Description

Fetches the current status of a signing transaction. Also returns the signed document and audit trail if the transaction is completed.

### Endpoint

```
GET /api/leegality/sign-request/:documentId
```

### Input (Path Parameter)

| Parameter  | Type   | Required | Description                          |
| ---------- | ------ | -------- | ------------------------------------ |
| documentId | string | Yes      | Unique Leegality document identifier |

### Output (Response)

```json
{
  "documentId": "LG123456789",
  "status": "COMPLETED",
  "files": [],
  "auditTrail": "<BASE64_PDF>",
  "signers": []
}
```

---

## 3. Delete Document

### Description

Deletes a Leegality document permanently. Deleted documents cannot be retrieved again.

### Endpoint

```
DELETE /api/leegality/sign-request/:documentId
```

### Input (Path Parameter)

| Parameter  | Type   | Required |
| ---------- | ------ | -------- |
| documentId | string | Yes      |

### Output (Response)

```json
{
  "success": true
}
```

---

## 4. Search Documents

### Description

Searches documents using query text, status filters, pagination, or internal reference numbers.

### Endpoint

```
GET /api/leegality/sign-request
```

### Input (Query Parameters)

| Parameter | Type   | Required | Description                                       |
| --------- | ------ | -------- | ------------------------------------------------- |
| q         | string | No       | Search keyword (name, documentId, IRN)            |
| status    | string | No       | DRAFT, SENT, RECEIVED, SIGNED, COMPLETED, EXPIRED |
| max       | number | No       | Max records (default: 20, max: 40)                |
| offset    | number | No       | Pagination offset                                 |

### Output (Response)

```json
{
  "total": 2,
  "documents": [
    {
      "name": "Agreement.pdf",
      "documentId": "LG123456789",
      "irn": "INTERNAL_REF_001",
      "status": "COMPLETED"
    }
  ]
}
```

---

## 5. Reactivate Expired Document

### Description

Reactivates an expired signing request within 30 days of expiry. Unsigned stamped documents cannot be reactivated.

### Endpoint

```
POST /api/leegality/sign-request/reactivate
```

### Input (Request Body)

```json
{
  "documentId": "LG123456789",
  "expiryDays": 10
}
```

### Output (Response)

```json
{
  "documentId": "LG123456789",
  "requests": [
    {
      "name": "John Doe",
      "signUrl": "https://sandbox.leegality.com/sign/...",
      "expiryDate": "2026-01-15"
    }
  ]
}
```

---

## 6. Resend Signing Notifications

### Description

Resends signing notifications to one or more signers using their signing URLs.

### Endpoint

```
POST /api/leegality/sign-request/resend
```

### Input (Request Body)

```json
{
  "signUrls": ["https://sandbox.leegality.com/sign/..."]
}
```

### Constraints

- Minimum: 1 sign URL
- Maximum: 15 sign URLs per request

### Output (Response)

```json
{
  "invitations": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "status": 1,
      "message": "Notification resent successfully"
    }
  ]
}
```

---

## Error Handling

All APIs return appropriate HTTP status codes:

- `400` – Validation or missing parameters
- `500` – Internal server or Leegality API errors

Standard error response format:

```json
{
  "message": "Error description"
}
```

---

## Notes

- All Leegality authentication tokens are managed server-side
- Clients never interact with Leegality directly
- This layer ensures validation, consistency, and abstraction

---

## Status

✔ APIs implemented
✔ Type-safe service & client layers
✔ Production-ready structure
