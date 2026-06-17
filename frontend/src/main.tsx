import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./styles.css";
import { ReportDetail } from "./ReportDetail";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReportList from "./ReportList";
const queryClient = new QueryClient();

const reportId = new URLSearchParams(window.location.search).get("id") ?? "";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ReportList />} />
          <Route
            path="/ReportDetail"
            element={<ReportDetail reportId={reportId} />}
          />
          <Route
            path="/reports/:id"
            element={<ReportDetail reportId={reportId} />}
          />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
