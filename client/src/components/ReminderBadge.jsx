const labels = {
  due: "Due now",
  upcoming: "Upcoming",
  missed: "Missed",
  taken: "Taken"
};

export default function ReminderBadge({ status }) {
  return (
    <span className={`reminder-badge reminder-badge--${status}`}>
      <span className="badge-dot" aria-hidden="true" />
      {labels[status] || "Upcoming"}
    </span>
  );
}
