import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import MedicineCard from "../components/MedicineCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiRequest } from "../utils/api.js";
import { getMedicineStatus } from "../utils/medicineStatus.js";

const filters = [
  { value: "all", label: "All medicines" },
  { value: "due", label: "Due now" },
  { value: "upcoming", label: "Upcoming" },
  { value: "missed", label: "Missed" },
  { value: "taken", label: "Taken" }
];

export default function Dashboard() {
  const { token } = useAuth();
  const location = useLocation();
  const [medicines, setMedicines] = useState([]);
  const [now, setNow] = useState(() => new Date());
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(location.state?.notice || "");

  const loadMedicines = useCallback(async () => {
    setError("");
    try {
      const data = await apiRequest("/medicines", { token });
      setMedicines(data.medicines);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadMedicines();
  }, [loadMedicines]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const records = useMemo(
    () => medicines.map((medicine) => ({
      medicine,
      reminderStatus: getMedicineStatus(medicine, now)
    })),
    [medicines, now]
  );
  const counts = useMemo(
    () => records.reduce(
      (total, record) => {
        total[record.reminderStatus] += 1;
        return total;
      },
      { due: 0, upcoming: 0, missed: 0, taken: 0 }
    ),
    [records]
  );
  const visibleRecords = records.filter(
    ({ reminderStatus }) => activeFilter === "all" || reminderStatus === activeFilter
  );

  async function markAsTaken(medicine) {
    setNotice("");
    try {
      const data = await apiRequest(`/medicines/${medicine._id}/taken`, {
        method: "PATCH",
        token
      });
      setMedicines((current) =>
        current.map((item) => item._id === medicine._id ? data.medicine : item)
      );
      setNotice(`${medicine.medicineName} marked as taken.`);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function deleteMedicine(medicine) {
    if (!window.confirm(`Delete ${medicine.medicineName} from your schedule?`)) {
      return;
    }
    setError("");
    setNotice("");
    try {
      await apiRequest(`/medicines/${medicine._id}`, { method: "DELETE", token });
      setMedicines((current) => current.filter((item) => item._id !== medicine._id));
      setNotice(`${medicine.medicineName} was deleted.`);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <div className="dashboard-page">
      <div className="page-heading dashboard-heading">
        <div>
          <span className="eyebrow">YOUR OVERVIEW</span>
          <h1>Medicine dashboard</h1>
          <p>Here’s a clear view of your schedule for today.</p>
        </div>
        <Link className="button button--primary" to="/medicines/new">
          <span aria-hidden="true">＋</span> Add medicine
        </Link>
      </div>

      <section className="summary-grid" aria-label="Medicine summary">
        <SummaryCard label="Total medicines" value={medicines.length} tone="lavender" icon="✚" />
        <SummaryCard label="Due now" value={counts.due} tone="orange" icon="◷" />
        <SummaryCard label="Upcoming" value={counts.upcoming} tone="blue" icon="↗" />
        <SummaryCard label="Missed" value={counts.missed} tone="red" icon="!" />
        <SummaryCard label="Taken" value={counts.taken} tone="green" icon="✓" />
      </section>

      <section className="schedule-section">
        <div className="section-heading">
          <div>
            <h2>Your schedule</h2>
            <p>{medicines.length === 1 ? "1 medicine in your schedule" : `${medicines.length} medicines in your schedule`}</p>
          </div>
          <div className="schedule-date">
            <span aria-hidden="true">▣</span>
            {now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
          </div>
        </div>

        {(error || notice) && (
          <div className={`alert ${error ? "alert--error" : "alert--success"}`} role={error ? "alert" : "status"}>
            {error || notice}
            <button aria-label="Dismiss message" className="alert-close" onClick={() => { setError(""); setNotice(""); }} type="button">×</button>
          </div>
        )}

        <div className="filter-row" aria-label="Filter medicines">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter.value}
              className={`filter-button${activeFilter === filter.value ? " active" : ""}`}
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              type="button"
            >
              {filter.label}
              {filter.value !== "all" && <span className="filter-count">{counts[filter.value]}</span>}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-state"><span className="spinner" /> Loading your schedule...</div>
        ) : error && medicines.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">!</div>
            <h3>We couldn’t load your schedule</h3>
            <p>Check your connection and try again.</p>
            <button className="button button--secondary" onClick={() => { setLoading(true); loadMedicines(); }} type="button">
              Try again
            </button>
          </div>
        ) : visibleRecords.length > 0 ? (
          <div className="medicine-grid">
            {visibleRecords.map(({ medicine, reminderStatus }) => (
              <MedicineCard
                key={medicine._id}
                medicine={medicine}
                onDelete={deleteMedicine}
                onTaken={markAsTaken}
                reminderStatus={reminderStatus}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon" aria-hidden="true">✚</div>
            <h3>{medicines.length ? "Nothing in this category" : "Your schedule is ready"}</h3>
            <p>
              {medicines.length
                ? "Try another filter to see more of your medicines."
                : "Add a medicine to start keeping your reminders in one place."}
            </p>
            {!medicines.length && (
              <Link className="button button--primary" to="/medicines/new">Add your first medicine</Link>
            )}
          </div>
        )}
      </section>
      <p className="medical-disclaimer">
        MediTrack is an educational reminder tool, not a medical advice or treatment-management system.
      </p>
    </div>
  );
}

function SummaryCard({ label, value, tone, icon }) {
  return (
    <article className={`summary-card summary-card--${tone}`}>
      <span className="summary-icon" aria-hidden="true">{icon}</span>
      <div><p>{label}</p><strong>{value}</strong></div>
    </article>
  );
}
