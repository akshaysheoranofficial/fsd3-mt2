import { useNavigate } from "react-router-dom";
import ComplaintForm from "../components/ComplaintForm";

function SubmitComplaint() {
  const navigate = useNavigate();

  const handleCreated = (complaint) => {
    if (complaint && complaint._id) {
      navigate(`/complaints/${complaint._id}`);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>Submit Complaint</h1>
          <p className="muted">
            Report an issue related to campus facilities. New complaints start
            with a status of Pending.
          </p>
        </div>
      </div>

      <ComplaintForm onCreated={handleCreated} />
    </section>
  );
}

export default SubmitComplaint;
