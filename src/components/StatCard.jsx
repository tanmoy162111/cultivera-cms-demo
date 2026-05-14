export default function StatCard({ label, value, sub }) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
      <div className="text-slate-500 text-[10px] tracking-widest uppercase mb-1">{label.toUpperCase()}</div>
      <div className="text-slate-100 text-2xl font-bold">{value}</div>
      {sub && <div className="text-slate-500 text-xs mt-1">{sub}</div>}
    </div>
  )
}
