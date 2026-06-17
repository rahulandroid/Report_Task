import { Router } from "express";
import * as reportsController from "../controllers/reports.controller";

const router = Router();
router.get("/", reportsController.getAllReports);
router.post("/", reportsController.createReport);
router.get("/:id", reportsController.getReport);
router.post("/:id/attachments", reportsController.addAttachments);
router.patch("/:id/submit", reportsController.submitReport);

// Dashboard CRUD
router.patch("/:id", reportsController.updateReport);
router.patch("/:id/delete", reportsController.softDeleteReport);
router.delete("/:id", reportsController.deleteReport);

export default router;
