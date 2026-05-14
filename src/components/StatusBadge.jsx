const styles = {
  published: 'bg-green-500/10 text-green-400 border border-green-500/30',
  draft: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
}

export default function StatusBadge({ status }) {
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${styles[status] ?? styles.draft}`}>
      {status === 'published' ? 'Published' : 'Draft'}
    </span>
  )
}
