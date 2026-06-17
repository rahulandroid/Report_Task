# Field Reporting API

This document describes the backend API for the Field Reporting Tool (MongoDB + Mongoose).

Base URL: http://localhost:3001

Error format

- All errors return JSON: { "error": "message" }

Endpoints

1. POST /reports
- Description: Create a new report.
- Body (application/json): { "agentName": string, "location": string }
- Validation: agentName and location required.
- Server sets startedAt.
- Response: 201 Created
  {
    "id": "<reportId>",
    "agentName": "...",
    "location": "...",
    "status": "draft",
    "startedAt": "ISO timestamp",
    "submittedAt": null,
    "attachments": []
  }

2. GET /reports
- Description: List all reports (excludes soft-deleted).
- Response: 200 OK — array of report objects.

3. GET /reports/:id
- Description: Return a single report by id.
- Response: 200 OK report object or 404 { "error": "Report not found" }

4. POST /reports/:id/attachments
- Description: Append one or more attachments.
- Body: { "urls": ["https://...", "https://..."] }
- receivedAt is set server-side to current time for each attachment.
- Validation: urls required, non-empty array of non-empty strings.
- Response: 200 OK — updated report

5. PATCH /reports/:id/submit
- Description: Mark report submitted and set submittedAt to server time.
- Errors: 404 if not found; 400 if already submitted.
- Response: 200 OK — updated report

6. PATCH /reports/:id
- Description: Update agentName and/or location.
- Body: { "agentName"?: string, "location"?: string }
- Validation: if present, fields must be non-empty strings.
- Response: 200 OK — updated report

7. PATCH /reports/:id/delete
- Description: Soft-delete report (deleted flag set).
- Response: 200 OK — updated report

8. DELETE /reports/:id
- Description: Hard-delete report from DB.
- Response: 204 No Content

Notes
- Timestamps (startedAt, submittedAt, attachments.receivedAt) are always generated server-side and ignored from requests.
- Soft-deleted reports are excluded from list/get endpoints.

Environment
- MONGODB_URI required to run the backend.

Running
- cd backend
- npm install
- Set MONGODB_URI env var (or use docker-compose in repo)
- npm run dev

Quick curl examples

Create report:
curl -X POST http://localhost:3001/reports -H "Content-Type: application/json" -d '{"agentName":"Jane","location":"Site A"}'

Add attachments:
curl -X POST http://localhost:3001/reports/<ID>/attachments -H "Content-Type: application/json" -d '{"urls":["https://example.com/a.jpg"]}'

Submit report:
curl -X PATCH http://localhost:3001/reports/<ID>/submit

List reports:
curl http://localhost:3001/reports

