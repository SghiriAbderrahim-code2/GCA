import { useState } from 'react'
import { Link } from 'react-router-dom'
import { loadArchivedLands, unarchiveLand, deleteLand } from '../storage.js'
import EmptyStateMessage from '../components/EmptyStateMessage.jsx'
import LandListItem from '../components/LandListItem.jsx'

export default function ArchivedLandsPage() {
  const [archivedLands, setArchivedLands] = useState(() => loadArchivedLands())

  function refreshArchivedLands() {
    setArchivedLands(loadArchivedLands())
  }

  function handleUnarchiveLand(landToUnarchive) {
    const confirmationMessage = `هل أنت متأكد من إلغاء أرشفة أرض "${landToUnarchive.name}"؟ ستظهر مرة أخرى في القائمة الرئيسية.`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    unarchiveLand(landToUnarchive.id)
    refreshArchivedLands()
  }

  function handleDeleteLand(landToDelete) {
    const confirmationMessage = `هل أنت متأكد من حذف أرض "${landToDelete.name}" نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    deleteLand(landToDelete.id)
    refreshArchivedLands()
  }

  return (
    <div className="page">
      <header className="page__header archive-page__header">
        <div className="page__heading-group">
          <h1 className="page-title archive-page__title">الأراضي المؤرشفة</h1>
          <p className="page-subtitle">
            عدد الأراضي المؤرشفة: <strong>{archivedLands.length}</strong>
          </p>
        </div>
        <Link className="button button--secondary" to="/">
          العودة للرئيسية
        </Link>
      </header>

      {archivedLands.length === 0 ? (
        <EmptyStateMessage message="لا توجد أراضٍ مؤرشفة." />
      ) : (
        <div className="lands-list">
          {archivedLands.map((land) => (
            <LandListItem
              key={land.id}
              land={land}
              onDeleteLand={handleDeleteLand}
              onArchiveLand={handleUnarchiveLand}
            />
          ))}
        </div>
      )}
    </div>
  )
}