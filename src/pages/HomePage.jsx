import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ALL_SOIL_TYPES_OPTION } from '../soilTypes.js'
import { archiveLand, deleteLand, loadAllLands } from '../storage.js'
import EmptyStateMessage from '../components/EmptyStateMessage.jsx'
import LandsFilters from '../components/LandsFilters.jsx'
import LandsList from '../components/LandsList.jsx'

export default function HomePage() {
  const [registeredLands, setRegisteredLands] = useState(() => loadAllLands())
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSoilType, setSelectedSoilType] = useState(ALL_SOIL_TYPES_OPTION)

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()

  const visibleLands = registeredLands.filter((land) => {
    const matchesSearchTerm =
      normalizedSearchTerm === '' || land.name.toLowerCase().includes(normalizedSearchTerm)
    const matchesSoilType =
      selectedSoilType === ALL_SOIL_TYPES_OPTION || land.soilType === selectedSoilType
    return matchesSearchTerm && matchesSoilType
  })

  function refreshRegisteredLands() {
    setRegisteredLands(loadAllLands())
  }

  function handleDeleteLand(landToDelete) {
    const confirmationMessage = `هل أنت متأكد من حذف أرض "${landToDelete.name}"؟`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    deleteLand(landToDelete.id)
    refreshRegisteredLands()
  }

  function handleArchiveLand(landToArchive) {
    const confirmationMessage = `هل أنت متأكد من أرشفة أرض "${landToArchive.name}"؟ ستختفي من القائمة الرئيسية لكن يمكن استعادتها من الأرشيف.`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    archiveLand(landToArchive.id)
    refreshRegisteredLands()
  }

  function handleChangeSearchTerm(nextSearchTerm) {
    setSearchTerm(nextSearchTerm)
  }

  function handleChangeSelectedSoilType(nextSoilType) {
    setSelectedSoilType(nextSoilType)
  }

  return (
    <div className="page">
      <header className="page__header">
        <div className="page__heading-group">
          <h1 className="page-title">سجل الأراضي الفلاحية</h1>
          <p className="land-count">
            عدد الأراضي المسجلة: <strong>{registeredLands.length}</strong>
          </p>
        </div>
        <Link className="button button--primary" to="/lands/new">
          إضافة أرض جديدة
        </Link>
      </header>

      <LandsFilters
        searchTerm={searchTerm}
        selectedSoilType={selectedSoilType}
        onChangeSearchTerm={handleChangeSearchTerm}
        onChangeSelectedSoilType={handleChangeSelectedSoilType}
      />

      {registeredLands.length === 0 ? (
        <EmptyStateMessage
          message="لا توجد أراضٍ مسجلة بعد. ابدأ بتسجيل أول أرض فلاحية."
          actionContent={
            <Link className="button button--primary" to="/lands/new">
              إضافة أرض جديدة
            </Link>
          }
        />
      ) : (
        <LandsList
          lands={visibleLands}
          hasAnyRegisteredLand={registeredLands.length > 0}
          searchTerm={searchTerm}
          selectedSoilType={selectedSoilType}
          onDeleteLand={handleDeleteLand}
          onArchiveLand={handleArchiveLand}
        />
      )}
    </div>
  )
}
