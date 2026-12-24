import { Link, useNavigate } from "react-router-dom";
import MedicineForm from "../components/MedicineForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";

export default function AddMedicine() {
  const { token } = useAuth();
  const navigate = useNavigate();

  async function createMedicine(values) {
    await apiRequest("/medicines", {
      method: "POST",
      token,
      body: JSON.stringify(values)
    });
    navigate("/dashboard", { replace: true, state: { notice: "Medicine added to your schedule." } });
  }

  return (
    <section className="form-page">
      <div className="breadcrumb"><Link to="/dashboard">Dashboard</Link><span>/</span><span>Add medicine</span></div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR SCHEDULE</span>
          <h1>Add a medicine</h1>
          <p>Set a date and time to create an in-app reminder.</p>
        </div>
      </div>
      <div className="form-panel">
        <div className="form-panel-heading">
          <div className="form-panel-icon" aria-hidden="true">✚</div>
          <div><h2>Medicine details</h2><p>Fields marked with * are required.</p></div>
        </div>
        <MedicineForm onSubmit={createMedicine} submitLabel="Save medicine" />
      </div>
      <p className="medical-disclaimer">This tool does not replace professional medical advice.</p>
    </section>
  );
}
