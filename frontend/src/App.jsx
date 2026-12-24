import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SubmitComplaint from "./pages/SubmitComplaint";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import NotFound from "./pages/NotFound";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">AKSHAY SHEORAN</p>
      <p className="footer-roll">Roll No: CSE 12 | 2500320100145</p>
      <p className="footer-note">
        Campus Facility Complaint Management System
      </p>
    </footer>
  );
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/complaints/:id" element={<ComplaintDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
