export function getMedicineStatus(medicine, now = new Date()) {
  if (medicine.status === "taken") {
    return "taken";
  }

  const scheduledAt = new Date(`${medicine.date}T${medicine.time}:00`);
  if (Number.isNaN(scheduledAt.getTime())) {
    return "upcoming";
  }
  if (scheduledAt > now) {
    return "upcoming";
  }
  if (now.getTime() - scheduledAt.getTime() < 60_000) {
    return "due";
  }
  return "missed";
}

export function getDefaultSchedule() {
  const scheduled = new Date();
  scheduled.setMinutes(Math.ceil((scheduled.getMinutes() + 1) / 5) * 5, 0, 0);
  const date = [
    scheduled.getFullYear(),
    String(scheduled.getMonth() + 1).padStart(2, "0"),
    String(scheduled.getDate()).padStart(2, "0")
  ].join("-");
  const time = `${String(scheduled.getHours()).padStart(2, "0")}:${String(scheduled.getMinutes()).padStart(2, "0")}`;
  return { date, time };
}

export function formatMedicineDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

export function formatMedicineTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  return new Date(2000, 0, 1, hour, minute).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit"
  });
}
