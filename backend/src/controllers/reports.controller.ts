import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";
import * as reportsService from "../services/reports.service";

function getParamId(req: Request): string {
  const id = req.params.id;
  return Array.isArray(id) ? id[0] : id;
}

export async function getAllReports(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const reports = await reportsService.findAll();
    res.json(reports);
  } catch (err) {
    next(err);
  }
}

export async function createReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { agentName, location } = req.body;

    if (!agentName || typeof agentName !== "string" || agentName.trim() === "") {
      throw new AppError(400, "agentName is required");
    }
    if (!location || typeof location !== "string" || location.trim() === "") {
      throw new AppError(400, "location is required");
    }

    const report = await reportsService.createReport(
      agentName.trim(),
      location.trim()
    );
    res.status(201).json(report);
  } catch (err) {
    next(err);
  }
}

export async function getReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const report = await reportsService.getReportById(getParamId(req));
    if (!report) {
      throw new AppError(404, "Report not found");
    }
    res.json(report);
  } catch (err) {
    next(err);
  }
}

export async function addAttachments(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { urls } = req.body;

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      throw new AppError(400, "urls is required and must be a non-empty array");
    }

    if (!urls.every((url) => typeof url === "string" && url.trim() !== "")) {
      throw new AppError(400, "Each url must be a non-empty string");
    }

    const report = await reportsService.addAttachments(
      getParamId(req),
      urls.map((url: string) => url.trim())
    );
    res.json(report);
  } catch (err) {
    next(err);
  }
}

export async function submitReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const report = await reportsService.submitReport(getParamId(req));
    res.json(report);
  } catch (err) {
    next(err);
  }
}

export async function updateReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { agentName, location } = req.body as {
      agentName?: string;
      location?: string;
    };

    if (agentName !== undefined && (typeof agentName !== "string" || agentName.trim() === "")) {
      throw new AppError(400, "agentName must be a non-empty string");
    }
    if (location !== undefined && (typeof location !== "string" || location.trim() === "")) {
      throw new AppError(400, "location must be a non-empty string");
    }

    const updated = await reportsService.updateReport(getParamId(req), {
      agentName: agentName?.trim(),
      location: location?.trim(),
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function softDeleteReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const deleted = await reportsService.softDeleteReport(getParamId(req));
    res.json(deleted);
  } catch (err) {
    next(err);
  }
}

export async function deleteReport(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    await reportsService.deleteReport(getParamId(req));
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
