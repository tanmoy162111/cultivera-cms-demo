export default function TagChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 bg-sky-500/10 text-sky-400 border border-sky-500/30 px-3 py-0.5 rounded-full text-xs">
      {label}
      {onRemove && (
        <button onClick={onRemove} className="ml-1 text-sky-500 hover:text-sky-300 leading-none">&times;</button>
      )}
    </span>
  )
}
