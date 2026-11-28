import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  addCropRecord,
  archiveLand,
  deleteCropRecord,
  deleteLand,
  findLandById,
  unarchiveLand,
  updateCropRecord,
} from '../storage.js'
import { getLandIconSymbol, getSoilTypeIcon } from '../landIcons.js'
import CropRecordForm from '../components/CropRecordForm.jsx'
import CropRecordsTable from '../components/CropRecordsTable.jsx'
import GoogleMapsLink from '../components/GoogleMapsLink.jsx'
import LandNotFoundMessage from '../components/LandNotFoundMessage.jsx'

export default function LandDetailsPage() {
  const { landId } = useParams()
  const navigate = useNavigate()
  const [registeredLand, setRegisteredLand] = useState(() => findLandById(landId))

  function refreshRegisteredLand() {
    setRegisteredLand(findLandById(landId))
  }

  if (registeredLand === null) {
    return <LandNotFoundMessage />
  }

  const landIconSymbol = getLandIconSymbol(registeredLand.iconId)
  const soilTypeIcon = getSoilTypeIcon(registeredLand.soilType)

  function handleDeleteLand() {
    const confirmationMessage = `هل أنت متأكد من حذف أرض "${registeredLand.name}"؟`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    deleteLand(landId)
    navigate('/')
  }

  function handleArchiveLand() {
    const actionText = registeredLand.isArchived ? 'إلغاء أرشفة' : 'أرشفة'
    const confirmationMessage = `هل أنت متأكد من ${actionText} أرض "${registeredLand.name}"؟`
    if (!window.confirm(confirmationMessage)) {
      return
    }
    if (registeredLand.isArchived) {
      unarchiveLand(landId)
    } else {
      archiveLand(landId)
    }
    refreshRegisteredLand()
  }

  function handleAddCropRecord(cropRecordData) {
    addCropRecord(landId, cropRecordData)
    refreshRegisteredLand()
  }

  function handleDeleteCropRecord(cropRecordToDelete) {
    deleteCropRecord(landId, cropRecordToDelete.id)
    refreshRegisteredLand()
  }

  function handleSaveCropRecordEdit(cropRecordId, updatedFields) {
    updateCropRecord(landId, cropRecordId, updatedFields)
    refreshRegisteredLand()
  }

  return (
    <div className="page">
      <header className="page__header">
        <div className="page__heading-group">
          <h1 className="page-title">
            <span className="page-title__icon" aria-hidden="true">{landIconSymbol}</span>
            {registeredLand.name}
          </h1>
          <p className="page-subtitle">تفاصيل الأرض وسجل الزراعة بها.</p>
        </div>
        <div className="page__actions">
          <Link className="button button--gold" to={`/lands/${landId}/edit`}>
            تعديل الأرض
          </Link>
          <button
            type="button"
            className={
              registeredLand.isArchived ? 'button button--secondary' : 'button button--warning'
            }
            onClick={handleArchiveLand}
          >
            {registeredLand.isArchived ? 'إلغاء الأرشفة' : 'أرشفة الأرض'}
          </button>
          <button type="button" className="button button--danger" onClick={handleDeleteLand}>
            حذف الأرض
          </button>
        </div>
      </header>

      <section className="card summary-card" aria-label="ملخص الأرض">
        <h2 className="section-title">ملخص الأرض</h2>
        <dl className="summary-list">
          <div className="summary-list__item">
            <dt>الأيقونة</dt>
            <dd>
              <span className="land-icon-display" aria-hidden="true">{landIconSymbol}</span>
            </dd>
          </div>
          <div className="summary-list__item">
            <dt>المساحة</dt>
            <dd>{registeredLand.area} هكتار</dd>
          </div>
          <div className="summary-list__item">
            <dt>نوع التربة</dt>
            <dd>
              <span className="soil-icon" aria-hidden="true">{soilTypeIcon}</span>
              {registeredLand.soilType}
            </dd>
          </div>
          <div className="summary-list__item">
            <dt>الموقع</dt>
            <dd>
              <GoogleMapsLink
                latitude={registeredLand.latitude}
                longitude={registeredLand.longitude}
              />
            </dd>
          </div>
        </dl>
      </section>

      <section className="card" aria-label="سجل الزراعة">
        <h2 className="section-title">سجل الزراعة</h2>
        <CropRecordsTable
          cropRecords={registeredLand.cropRecords ?? []}
          onDeleteCropRecord={handleDeleteCropRecord}
          onEditCropRecord={handleSaveCropRecordEdit}
        />
      </section>

      <CropRecordForm onAddCropRecord={handleAddCropRecord} />
    </div>
  )
}
