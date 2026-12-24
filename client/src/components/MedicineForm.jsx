import { useState } from "react";
import { getDefaultSchedule } from "../utils/medicineStatus.js";

export default function MedicineForm({ initialValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(() => {
    const defaults = getDefaultSchedule();
    return {
      medicineName: initialValues?.medicineName || "",
      dosage: initialValues?.dosage || "",
      date: initialValues?.date || defaults.date,
      time: initialValues?.time || defaults.time,
      notes: initialValues?.notes || ""
    };
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit(values);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="medicine-form" onSubmit={handleSubmit}>
      {error && <div className="alert alert--error" role="alert">{error}</div>}
      <label className="field">
        <span>Medicine name <span className="required-mark">*</span></span>
        <input
          autoComplete="off"
          maxLength="100"
          name="medicineName"
          onChange={updateField}
          placeholder="e.g. Vitamin D"
          required
          value={values.medicineName}
        />
      </label>
      <label className="field">
        <span>Dosage <span className="required-mark">*</span></span>
        <input
          maxLength="100"
          name="dosage"
          onChange={updateField}
          placeholder="e.g. 1 tablet"
          required
          value={values.dosage}
        />
      </label>
      <div className="field-row">
        <label className="field">
          <span>Date <span className="required-mark">*</span></span>
          <input name="date" onChange={updateField} required type="date" value={values.date} />
        </label>
        <label className="field">
          <span>Time <span className="required-mark">*</span></span>
          <input name="time" onChange={updateField} required type="time" value={values.time} />
        </label>
      </div>
      <label className="field">
        <span>Notes <span className="optional-label">Optional</span></span>
        <textarea
          maxLength="500"
          name="notes"
          onChange={updateField}
          placeholder="Add a note for yourself"
          rows="4"
          value={values.notes}
        />
      </label>
      <div className="form-actions">
        <button className="button button--primary" disabled={loading} type="submit">
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
