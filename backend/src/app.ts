import express from "express";
import cors from "cors";
import reportsRoutes from "./routes/reports.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/reports", reportsRoutes);

app.use(errorHandler);

export default app;
