
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/internships";

const emptyForm = {
  companyName: "",
  role: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  interviewDate: "",
  notes: "",
};

function App() {
  const [internships, setInternships] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchInternships() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not load internship applications.");
      }

      const data = await response.json();
      setInternships(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInternships();
  }, []);

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function openEditForm(internship) {
    setEditingId(internship._id);

    setForm({
      companyName: internship.companyName || "",
      role: internship.role || "",
      applicationDate: internship.applicationDate
        ? new Date(internship.applicationDate).toISOString().slice(0, 10)
        : "",
      status: internship.status || "Applied",
      interviewDate: internship.interviewDate
        ? new Date(internship.interviewDate).toISOString().slice(0, 10)
        : "",
      notes: internship.notes || "",
    });

    setError("");
    setShowForm(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.companyName.trim() || !form.role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          interviewDate: form.interviewDate || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);

      await fetchInternships();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not delete application.");
      }

      await fetchInternships();
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredInternships = internships.filter((item) => {
    const matchesSearch =
      item.companyName.toLowerCase().includes(search.toLowerCase()) ||
      item.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || item.status === filter;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: "Total Applications", value: internships.length },
    { label: "Applied", value: internships.filter((i) => i.status === "Applied").length },
    { label: "Interviews", value: internships.filter((i) => i.status === "Interview").length },
    { label: "Selected", value: internships.filter((i) => i.status === "Selected").length },
    { label: "Rejected", value: internships.filter((i) => i.status === "Rejected").length },
  ];

  function formatDate(date) {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">InternTrack</div>
        <span>Internship Application Manager</span>
      </header>

      <main className="dashboard">
        <section className="heading">
          <div>
            <h1>Your Internship Dashboard</h1>
            <p>Manage and track your internship journey in one place.</p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            + Add Application
          </button>
        </section>

        <section className="stats">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <p>{stat.label}</p>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>My Applications</h2>

            <div className="filters">
              <input
                type="search"
                placeholder="Search company or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p className="empty">Loading applications...</p>
          ) : filteredInternships.length === 0 ? (
            <p className="empty">
              No applications found. Add your first internship application!
            </p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Job Role</th>
                    <th>Applied Date</th>
                    <th>Status</th>
                    <th>Interview Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInternships.map((item) => (
                    <tr key={item._id}>
                      <td>{item.companyName}</td>
                      <td>{item.role}</td>
                      <td>{formatDate(item.applicationDate)}</td>
                      <td>
                        <span className="status">{item.status}</span>
                      </td>
                      <td>{formatDate(item.interviewDate)}</td>
                      <td>
                        <div className="actions">
                          <button onClick={() => openEditForm(item)}>
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(item._id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>
              {editingId ? "Edit Application" : "Add New Application"}
            </h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Company Name *</label>
                  <input
                    required
                    value={form.companyName}
                    onChange={(e) =>
                      setForm({ ...form, companyName: e.target.value })
                    }
                    placeholder="Enter company name"
                  />
                </div>

                <div className="form-group">
                  <label>Job Role *</label>
                  <input
                    required
                    value={form.role}
                    onChange={(e) =>
                      setForm({ ...form, role: e.target.value })
                    }
                    placeholder="Enter job role"
                  />
                </div>

                <div className="form-group">
                  <label>Application Date</label>
                  <input
                    type="date"
                    value={form.applicationDate}
                    onChange={(e) =>
                      setForm({ ...form, applicationDate: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>
                </div>

                <div className="form-group full">
                  <label>Interview Date</label>
                  <input
                    type="date"
                    value={form.interviewDate}
                    onChange={(e) =>
                      setForm({ ...form, interviewDate: e.target.value })
                    }
                  />
                </div>

                <div className="form-group full">
                  <label>Notes</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    placeholder="Add additional notes..."
                  />
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId ? "Save Changes" : "Add Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
