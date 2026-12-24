import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
}

function ComplaintList({ complaints, loading, error, onRetry }) {
  if (loading) {
    return <div className="state-box">Loading complaints...</div>;
  }

  if (error) {
    return (
      <div className="alert alert-error" role="alert">
        <span>{error}</span>
        {onRetry && (
          <button type="button" className="btn btn-small" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (!complaints || complaints.length === 0) {
    return (
      <div className="state-box">
        <p>No complaints found.</p>
        <Link to="/submit" className="btn btn-primary">
          Submit a Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Student Name</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Raised On</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => (
            <tr key={complaint._id}>
              <td>{complaint.rollNumber}</td>
              <td>{complaint.studentName}</td>
              <td>{complaint.category}</td>
              <td>{complaint.location}</td>
              <td>
                <StatusBadge status={complaint.status} />
              </td>
              <td>{formatDate(complaint.createdAt)}</td>
              <td>
                <Link
                  to={`/complaints/${complaint._id}`}
                  className="btn btn-small btn-secondary"
                >
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
