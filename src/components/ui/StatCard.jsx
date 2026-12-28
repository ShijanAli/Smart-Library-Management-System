export default function StatCard({ value, label }) {
  return (
    <div className="text-center">
      <p className="text-brand text-3xl font-bold sm:text-4xl">{value}</p>
      <p className="text-muted mt-1 text-sm">{label}</p>
    </div>
  )
}
