import { Link } from "react-router-dom";
import ReminderBadge from "./ReminderBadge.jsx";
import { formatMedicineDate, formatMedicineTime } from "../utils/medicineStatus.js";

export default function MedicineCard({ medicine, reminderStatus, onDelete, onTaken }) {
  const taken = medicine.status === "taken";

  return (
    <article className="medicine-card">
      <div className="medicine-card-top">
        <div className="medicine-symbol" aria-hidden="true">✚</div>
        <ReminderBadge status={reminderStatus} />
      </div>
      <h3>{medicine.medicineName}</h3>
      <p className="medicine-dosage">{medicine.dosage}</p>
      <div className="medicine-details">
        <span><span aria-hidden="true">▣</span> {formatMedicineDate(medicine.date)}</span>
        <span><span aria-hidden="true">◷</span> {formatMedicineTime(medicine.time)}</span>
      </div>
      {medicine.notes && <p className="medicine-notes">{medicine.notes}</p>}
      <div className="medicine-card-actions">
        <Link className="button button--small button--secondary" to={`/medicines/${medicine._id}/edit`}>
          Edit
        </Link>
        <button
          className="button button--small button--danger-ghost"
          onClick={() => onDelete(medicine)}
          type="button"
        >
          Delete
        </button>
        <button
          className={`button button--small ${taken ? "button--taken" : "button--primary"}`}
          disabled={taken}
          onClick={() => onTaken(medicine)}
          type="button"
        >
          {taken ? "Taken" : "Mark taken"}
        </button>
      </div>
    </article>
  );
}
