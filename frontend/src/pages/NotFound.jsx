import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section>
      <div className="card not-found-card">
        <p className="not-found-code">404</p>
        <h1>Page Not Found</h1>
        <p className="muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="quick-actions not-found-actions">
          <Link to="/" className="btn btn-primary">
            Go to Dashboard
          </Link>
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
