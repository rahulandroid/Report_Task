import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchReport, formatDateTime, submitReport } from "./api";

interface ReportDetailProps {
  reportId: string;
}

export function ReportDetail({ reportId }: ReportDetailProps) {
  console.log(reportId);
  const queryClient = useQueryClient();
   
  const {
    data: report,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["report", reportId],
    queryFn: () => fetchReport(reportId),
  });

  const submitMutation = useMutation({
    mutationFn: () => submitReport(reportId),
    onSuccess: (updatedReport) => {
      queryClient.setQueryData(["report", reportId], updatedReport);
    },
  });

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  if (!report) {
    return <p>Error: Report not found</p>;
  }

  const isSubmitted = report.status === "submitted";

  return (
    <div>
      <h1>Report Detail</h1>
      <p>
        <strong>Agent:</strong> {report.agentName}
      </p>
      <p>
        <strong>Location:</strong> {report.location}
      </p>
      <p>
        <strong>Status:</strong> {report.status}
      </p>
      <p>
        <strong>Started at:</strong> {formatDateTime(report.startedAt)}
      </p>

      <h2>Attachments</h2>
      {report?.attachments?.length === 0 ? (
        <p>No attachments</p>
      ) : (
        <ul>
          {report?.attachments?.map((attachment) => (
            <li key={attachment.id}>
              {attachment.url} — {formatDateTime(attachment.receivedAt)}
            </li>
          ))}
        </ul>
      )}

      <button
        disabled={isSubmitted || submitMutation.isPending}
        onClick={() => submitMutation.mutate()}
      >
        {isSubmitted ? "Already submitted" : "Submit"}
      </button>

      {submitMutation.error && (
        <p>Error: {submitMutation.error.message}</p>
      )}
    </div>
  );
}
