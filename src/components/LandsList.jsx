import { Link } from 'react-router-dom'
import EmptyStateMessage from './EmptyStateMessage.jsx'
import LandListItem from './LandListItem.jsx'

export default function LandsList({
  lands,
  hasAnyRegisteredLand,
  searchTerm,
  selectedSoilType,
  onDeleteLand,
  onArchiveLand,
}) {
  if (lands.length === 0) {
    if (!hasAnyRegisteredLand) {
      return (
        <EmptyStateMessage
          message="لا توجد أراضٍ مسجلة بعد. أضف أول أرض لتبدأ."
          actionContent={
            <Link className="button button--primary" to="/lands/new">
              إضافة أرض جديدة
            </Link>
          }
        />
      )
    }

    const filtersDescription =
      searchTerm.trim() !== '' || selectedSoilType !== null
        ? 'لا توجد أراضٍ مطابقة لمعايير البحث الحالية.'
        : 'لا توجد أراضٍ لعرضها.'

    return <EmptyStateMessage message={filtersDescription} />
  }

  return (
    <div className="lands-list">
      {lands.map((land) => (
        <LandListItem
          key={land.id}
          land={land}
          onDeleteLand={onDeleteLand}
          onArchiveLand={onArchiveLand}
        />
      ))}
    </div>
  )
}
