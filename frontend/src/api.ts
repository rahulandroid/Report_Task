export interface Attachment {
  id: string;
  url: string;
  receivedAt: string;
}

export interface Report {
  id: string;
  agentName: string;
  location: string;
  status: "draft" | "submitted";
  startedAt: string;
  submittedAt: string | null;
  attachments: Attachment[];
}

export interface ApiError {
  error: string;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body: ApiError = await response.json().catch(() => ({
      error: "Request failed",
    }));
    throw new Error(body.error);
  }
  return response.json();
}

export async function fetchReports(): Promise<Report[]> {
  const response = await fetch(`/reports`);
  return handleResponse<Report[]>(response);
}

export async function fetchReport(id: string): Promise<Report> {
  const response = await fetch(`/reports/${id}`);
  return handleResponse<Report>(response);
}

export async function createReport(agentName: string, location: string): Promise<Report> {
  const response = await fetch(`/reports`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ agentName, location }),
  });
  return handleResponse<Report>(response);
}

export async function updateReport(id: string, data: { agentName?: string; location?: string }): Promise<Report> {
  const response = await fetch(`/reports/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<Report>(response);
}

export async function deleteReport(id: string): Promise<void> {
  const response = await fetch(`/reports/${id}`, { method: "DELETE" });
  if (!response.ok) {
    const body: ApiError = await response.json().catch(() => ({ error: "Request failed" }));
    throw new Error(body.error);
  }
}

export async function submitReport(id: string): Promise<Report> {
  const response = await fetch(`/reports/${id}/submit`, {
    method: "PATCH",
  });
  return handleResponse<Report>(response);
}

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}
