export default function StatusBadge({ isHarvested }) {
  return (
    <span
      className={
        isHarvested ? 'status-badge status-badge--harvested' : 'status-badge status-badge--planted'
      }
    >
      {isHarvested ? 'تم الحصاد' : 'مزروع'}
    </span>
  )
}
