import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchReports, createReport, updateReport, deleteReport } from "./api";
import { Link } from "react-router-dom";

export default function ReportList() {
  const queryClient = useQueryClient();
  const {
    data: reports,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["reports"],
    queryFn: fetchReports,
  });

  const createMut = useMutation({
    mutationFn: ({
      agentName,
      location,
    }: {
      agentName: string;
      location: string;
    }) => createReport(agentName, location),
    onSuccess: () => queryClient.invalidateQueries(["reports"]),
  });

  const updateMut = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { agentName?: string; location?: string };
    }) => updateReport(id, data),
    onSuccess: () => queryClient.invalidateQueries(["reports"]),
  });

  const deleteMut = useMutation({
    mutationFn: (id: string) => deleteReport(id),
    onSuccess: () => queryClient.invalidateQueries(["reports"]),
  });

  const [form, setForm] = useState({ agentName: "", location: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ agentName: "", location: "" });

  if (isLoading) return <div>Loading reports...</div>;
  if (error) return <div>Failed to load reports</div>;

  return (
    <div>
      <h2>Reports Dashboard</h2>

      <h3>Create report</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          createMut.mutate({
            agentName: form.agentName,
            location: form.location,
          });
          setForm({ agentName: "", location: "" });
        }}
      >
        <input
          placeholder="Agent name"
          value={form.agentName}
          onChange={(e) => setForm({ ...form, agentName: e.target.value })}
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <button type="submit" disabled={createMut.isLoading}>
          Add
        </button>
        {createMut.error && <div>Error creating report</div>}
      </form>

      <h3>Existing reports</h3>
      <table border={1}>
        <thead>
          <tr>
            <th>Agent</th>
            <th>Location</th>
            <th>Status</th>
            <th>ID</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((r: any) => (
            <tr key={r.id}>
              <td>
                {editingId === r.id ? (
                  <input
                    value={editForm.agentName}
                    onChange={(e) =>
                      setEditForm({ ...editForm, agentName: e.target.value })
                    }
                  />
                ) : (
                  r.agentName
                )}
              </td>
              <td>
                {editingId === r.id ? (
                  <input
                    value={editForm.location}
                    onChange={(e) =>
                      setEditForm({ ...editForm, location: e.target.value })
                    }
                  />
                ) : (
                  r.location
                )}
              </td>
              <td>{r.status}</td>
              <td>{r.id}</td>
              <td>
                <Link to={`/reports/${r.id}`}>View</Link>
                {editingId === r.id ? (
                  <>
                    <button
                      onClick={() => {
                        updateMut.mutate({
                          id: r.id,
                          data: {
                            agentName: editForm.agentName,
                            location: editForm.location,
                          },
                        });
                        setEditingId(null);
                      }}
                    >
                      Save
                    </button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(r.id);
                        setEditForm({
                          agentName: r.agentName,
                          location: r.location,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm("Delete this report?")) {
                          deleteMut.mutate(r.id);
                        }
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
