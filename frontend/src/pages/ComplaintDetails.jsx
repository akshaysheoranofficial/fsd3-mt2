import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  STATUSES,
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from "../services/complaint.service";

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
}

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const loadComplaint = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaintById(id);
      setComplaint(data);
      setStatus(data.status);
    } catch (err) {
      setError(err.message || "Failed to load complaint");
      setComplaint(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadComplaint();
  }, [loadComplaint]);

  const handleUpdateStatus = async (event) => {
    event.preventDefault();
    setUpdating(true);
    setActionError("");
    setMessage("");
    try {
      const updated = await updateComplaint(complaint._id, { status });
      setComplaint(updated);
      setStatus(updated.status);
      setMessage(`Status updated to ${updated.status}.`);
    } catch (err) {
      setActionError(err.message || "Failed to update status");
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this complaint?"
    );
    if (!confirmed) return;

    setDeleting(true);
    setActionError("");
    try {
      await deleteComplaint(complaint._id);
      navigate("/complaints");
    } catch (err) {
      setActionError(err.message || "Failed to delete complaint");
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="state-box">Loading complaint details...</div>;
  }

  if (error) {
    return (
      <section>
        <div className="alert alert-error" role="alert">
          {error}
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </section>
    );
  }

  if (!complaint) {
    return (
      <section>
        <div className="state-box">Complaint not found.</div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Complaint Details</h1>
          <p className="muted">Complaint ID: {complaint._id}</p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </div>

      {message && (
        <div className="alert alert-success" role="status">
          {message}
        </div>
      )}
      {actionError && (
        <div className="alert alert-error" role="alert">
          {actionError}
        </div>
      )}

      <div className="card details-card">
        <div className="details-header">
          <h2>{complaint.studentName}</h2>
          <StatusBadge status={complaint.status} />
        </div>

        <dl className="details-grid">
          <div>
            <dt>Student Name</dt>
            <dd>{complaint.studentName}</dd>
          </div>
          <div>
            <dt>Roll Number</dt>
            <dd>{complaint.rollNumber}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{complaint.email}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{complaint.category}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{complaint.location}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <StatusBadge status={complaint.status} />
            </dd>
          </div>
          <div>
            <dt>Created At</dt>
            <dd>{formatDate(complaint.createdAt)}</dd>
          </div>
          <div>
            <dt>Updated At</dt>
            <dd>{formatDate(complaint.updatedAt)}</dd>
          </div>
          <div className="details-full">
            <dt>Description</dt>
            <dd className="description-text">{complaint.description}</dd>
          </div>
        </dl>
      </div>

      <div className="card action-card">
        <h2>Update Status</h2>
        <form className="status-form" onSubmit={handleUpdateStatus}>
          <div className="form-group">
            <label htmlFor="status">Complaint Status</label>
            <select
              id="status"
              name="status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={updating || deleting}
            >
              {updating ? "Updating..." : "Update Status"}
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={updating || deleting}
            >
              {deleting ? "Deleting..." : "Delete Complaint"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ComplaintDetails;
