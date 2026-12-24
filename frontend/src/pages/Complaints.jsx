import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import { CATEGORIES, STATUSES, getComplaints } from "../services/complaint.service";

function Complaints() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    rollNumber: "",
    category: "",
    status: "",
    sort: "desc",
  });
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setFilters((prev) => {
      const next = {
        ...prev,
        rollNumber: searchParams.get("rollNumber") || "",
        category: searchParams.get("category") || "",
        status: searchParams.get("status") || "",
      };
      if (
        prev.rollNumber === next.rollNumber &&
        prev.category === next.category &&
        prev.status === next.status
      ) {
        return prev;
      }
      return next;
    });
  }, [searchParams]);

  const loadComplaints = useCallback(async (activeFilters) => {
    setLoading(true);
    setError("");
    try {
      const data = await getComplaints(activeFilters);
      setComplaints(data);
    } catch (err) {
      setError(err.message || "Failed to load complaints");
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadComplaints(filters);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters, loadComplaints]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({ rollNumber: "", category: "", status: "", sort: "desc" });
  };

  const hasFilters =
    filters.rollNumber.trim() !== "" ||
    filters.category !== "" ||
    filters.status !== "" ||
    filters.sort !== "desc";

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="muted">
            Search by roll number and filter complaints by category or status.
          </p>
        </div>
      </div>

      <div className="card filter-card">
        <div className="form-grid filter-grid">
          <div className="form-group">
            <label htmlFor="filter-roll">Search by Roll Number</label>
            <input
              id="filter-roll"
              name="rollNumber"
              type="text"
              value={filters.rollNumber}
              onChange={handleFilterChange}
              placeholder="Enter roll number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="filter-category">Filter by Category</label>
            <select
              id="filter-category"
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-status">Filter by Status</label>
            <select
              id="filter-status"
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
            >
              <option value="">All Statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-sort">Sort By</label>
            <select
              id="filter-sort"
              name="sort"
              value={filters.sort}
              onChange={handleFilterChange}
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>

          <div className="form-group filter-action">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetFilters}
              disabled={!hasFilters}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {!loading && !error && (
        <p className="result-count">
          Showing {complaints.length} complaint
          {complaints.length === 1 ? "" : "s"}
          {hasFilters ? " matching your filters" : ""}.
        </p>
      )}

      <ComplaintList
        complaints={complaints}
        loading={loading}
        error={error}
        onRetry={() => loadComplaints(filters)}
      />
    </section>
  );
}

export default Complaints;
