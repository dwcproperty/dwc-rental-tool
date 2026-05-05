export function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="stat-card">
      <Icon size={20} aria-hidden="true" />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
