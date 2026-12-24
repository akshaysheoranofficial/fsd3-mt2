import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/dashboard.service";

const statCards = [
  { key: "total", label: "Total Complaints", className: "stat-total", to: "/complaints" },
  { key: "pending", label: "Pending", className: "stat-pending", to: "/complaints?status=Pending" },
  { key: "inProgress", label: "In Progress", className: "stat-in-progress", to: "/complaints?status=In%20Progress" },
  { key: "resolved", label: "Resolved", className: "stat-resolved", to: "/complaints?status=Resolved" },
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
              <Link
                key={card.key}
                to={card.to}
                className={`stat-card ${card.className}`}
              >
                <span className="stat-label">{card.label}</span>
                <span className="stat-value">{stats[card.key]}</span>
              </Link>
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
