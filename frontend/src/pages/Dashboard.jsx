import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";

const statCards = [
  { key: "total", label: "Total Complaints", className: "stat-total" },
  { key: "pending", label: "Pending", className: "stat-pending" },
  { key: "inProgress", label: "In Progress", className: "stat-in-progress" },
  { key: "resolved", label: "Resolved", className: "stat-resolved" },
];

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getDashboardStats();
      setStats({
        total: data.total ?? 0,
        pending: data.pending ?? 0,
        inProgress: data.inProgress ?? 0,
        resolved: data.resolved ?? 0,
      });
    } catch (err) {
      setError(err.message || "Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">
            Overview of campus facility complaints raised by students.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadStats}
          disabled={loading}
        >
          Refresh
        </button>
      </div>

      {loading && <div className="state-box">Loading dashboard...</div>}

      {error && !loading && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && stats && (
        <>
          <div className="stats-grid">
            {statCards.map((card) => (
              <div key={card.key} className={`stat-card ${card.className}`}>
                <span className="stat-label">{card.label}</span>
                <span className="stat-value">{stats[card.key]}</span>
              </div>
            ))}
          </div>

          <div className="quick-actions">
            <Link to="/submit" className="btn btn-primary">
              Submit a Complaint
            </Link>
            <Link to="/complaints" className="btn btn-secondary">
              View All Complaints
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
