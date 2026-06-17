# Field Reporting Tool

Full-stack field reporting application for the technical assessment.

## Backend

Node.js / Express REST API with **MongoDB and Mongoose**.

### Setup

```bash
cd backend
npm install
docker compose up -d
npm run dev
```

API runs at `http://localhost:3001`.

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/reports` | Create a report (`agentName`, `location` required) |
| GET | `/reports/:id` | Get a report by ID |
| POST | `/reports/:id/attachments` | Add attachments (`urls` array required) |
| PATCH | `/reports/:id/submit` | Submit a report |

Error responses use the shape `{ "error": "message" }`.

## Frontend

React + TypeScript component using React Query.

### Setup

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173?id=<report-id>` to view a report.

The Vite dev server proxies `/reports` requests to the backend.

## Quick test

```bash
# Create a report
curl -X POST http://localhost:3001/reports \
  -H "Content-Type: application/json" \
  -d '{"agentName":"Jane Doe","location":"Site A"}'

# Add attachments (replace ID)
curl -X POST http://localhost:3001/reports/<ID>/attachments \
  -H "Content-Type: application/json" \
  -d '{"urls":["https://example.com/photo1.jpg","https://example.com/photo2.jpg"]}'

# View in browser
# http://localhost:5173?id=<ID>
```
