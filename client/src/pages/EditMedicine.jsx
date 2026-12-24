import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import MedicineForm from "../components/MedicineForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";

export default function EditMedicine() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [medicine, setMedicine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest(`/medicines/${id}`, { token })
      .then((data) => {
        if (active) setMedicine(data.medicine);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id, token]);

  async function updateMedicine(values) {
    await apiRequest(`/medicines/${id}`, {
      method: "PUT",
      token,
      body: JSON.stringify(values)
    });
    navigate("/dashboard", { replace: true, state: { notice: "Medicine details updated." } });
  }

  return (
    <section className="form-page">
      <div className="breadcrumb"><Link to="/dashboard">Dashboard</Link><span>/</span><span>Edit medicine</span></div>
      <div className="page-heading">
        <div>
          <span className="eyebrow">YOUR SCHEDULE</span>
          <h1>Edit medicine</h1>
          <p>Update the details for this reminder.</p>
        </div>
      </div>
      {loading ? (
        <div className="loading-state"><span className="spinner" /> Loading medicine...</div>
      ) : error ? (
        <div className="alert alert--error" role="alert">{error} <Link to="/dashboard">Return to dashboard</Link></div>
      ) : (
        <div className="form-panel">
          <div className="form-panel-heading">
            <div className="form-panel-icon" aria-hidden="true">✎</div>
            <div><h2>Medicine details</h2><p>Fields marked with * are required.</p></div>
          </div>
          <MedicineForm initialValues={medicine} onSubmit={updateMedicine} submitLabel="Save changes" />
        </div>
      )}
      <p className="medical-disclaimer">This tool does not replace professional medical advice.</p>
    </section>
  );
}
