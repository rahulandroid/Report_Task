import { isValidObjectId } from "mongoose";
import { AppError } from "../errors/AppError";
import { IReport, Report } from "../models/Report";

export type ReportResponse = ReturnType<IReport["toJSON"]>;

function findReportOrThrow(id: string, includeDeleted = false): Promise<IReport | null> {
  if (!isValidObjectId(id)) {
    return Promise.resolve(null);
  }
  if (includeDeleted) return Report.findById(id);
  return Report.findOne({ _id: id, deleted: { $ne: true } });
}

export async function findAll(): Promise<ReportResponse[]> {
  const reports = await Report.find({ deleted: { $ne: true } });
  return reports.map((report) => report.toJSON() as ReportResponse);
}

export async function createReport(
  agentName: string,
  location: string
): Promise<ReportResponse> {
  const report = await Report.create({ agentName, location });
  return report.toJSON() as ReportResponse;
}

export async function getReportById(id: string): Promise<ReportResponse | null> {
  const report = await findReportOrThrow(id);
  return report ? (report.toJSON() as ReportResponse) : null;
}

export async function addAttachments(
  id: string,
  urls: string[]
): Promise<ReportResponse> {
  const report = await findReportOrThrow(id);
  if (!report) {
    throw new AppError(404, "Report not found");
  }

  const now = new Date();
  report.attachments.push(
    ...urls.map((url) => ({ url, receivedAt: now } as IReport["attachments"][number]))
  );
  await report.save();

  return report.toJSON() as ReportResponse;
}

export async function submitReport(id: string): Promise<ReportResponse> {
  const report = await findReportOrThrow(id);
  if (!report) {
    throw new AppError(404, "Report not found");
  }
  if (report.status === "submitted") {
    throw new AppError(400, "Report is already submitted");
  }

  report.status = "submitted";
  report.submittedAt = new Date();
  await report.save();

  return report.toJSON() as ReportResponse;
}

export async function updateReport(
  id: string,
  fields: { agentName?: string; location?: string }
): Promise<ReportResponse> {
  const report = await findReportOrThrow(id);
  if (!report) {
    throw new AppError(404, "Report not found");
  }

  if (fields.agentName !== undefined) report.agentName = fields.agentName;
  if (fields.location !== undefined) report.location = fields.location;

  await report.save();
  return report.toJSON() as ReportResponse;
}

export async function softDeleteReport(id: string): Promise<ReportResponse> {
  const report = await findReportOrThrow(id);
  if (!report) {
    throw new AppError(404, "Report not found");
  }
  report.deleted = true;
  await report.save();
  return report.toJSON() as ReportResponse;
}

export async function deleteReport(id: string): Promise<void> {
  const report = await findReportOrThrow(id, true);
  if (!report) {
    throw new AppError(404, "Report not found");
  }
  await Report.findByIdAndDelete(id);
}

