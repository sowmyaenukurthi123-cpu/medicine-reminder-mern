const medicineFields = ["medicineName", "dosage", "date", "time", "notes"];
const fieldLabels = {
  medicineName: "Medicine name",
  dosage: "Dosage",
  date: "Date",
  time: "Time"
};

function isValidCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validateMedicineInput(input, { partial = false } = {}) {
  const errors = [];
  const value = {};
  const body =
    input && typeof input === "object" && !Array.isArray(input) ? input : {};

  for (const field of medicineFields) {
    if (partial && !Object.hasOwn(body, field)) {
      continue;
    }

    const rawValue = body[field];
    if (field === "notes") {
      if (rawValue !== undefined && typeof rawValue !== "string") {
        errors.push("Notes must be text.");
      } else {
        value.notes = (rawValue || "").trim();
      }
      continue;
    }

    if (typeof rawValue !== "string" || !rawValue.trim()) {
      errors.push(`${fieldLabels[field]} is required.`);
      continue;
    }

    value[field] = rawValue.trim();
  }

  if (value.medicineName && value.medicineName.length > 100) {
    errors.push("Medicine name must be 100 characters or fewer.");
  }
  if (value.dosage && value.dosage.length > 100) {
    errors.push("Dosage must be 100 characters or fewer.");
  }
  if (value.date && !isValidCalendarDate(value.date)) {
    errors.push("Enter a valid medicine date.");
  }
  if (value.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(value.time)) {
    errors.push("Enter a valid time in 24-hour format.");
  }
  if (value.notes && value.notes.length > 500) {
    errors.push("Notes must be 500 characters or fewer.");
  }

  return { errors, value };
}
