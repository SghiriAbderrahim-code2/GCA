import { useState } from 'react'
import { formatDisplayDate } from '../dateFormatting.js'
import EmptyStateMessage from './EmptyStateMessage.jsx'
import StatusBadge from './StatusBadge.jsx'
import CropRecordEditForm from './CropRecordEditForm.jsx'

export default function CropRecordsTable({
  cropRecords,
  onDeleteCropRecord,
  onEditCropRecord,
}) {
  const [editingRecordId, setEditingRecordId] = useState(null)

  if (cropRecords.length === 0) {
    return <EmptyStateMessage message="لا توجد سجلات زراعة لهذه الأرض بعد." />
  }

  function handleEditClick(cropRecord) {
    setEditingRecordId(cropRecord.id)
  }

  function handleCancelEdit() {
    setEditingRecordId(null)
  }

  function handleSaveEdit(cropRecordId, updatedFields) {
    onEditCropRecord(cropRecordId, updatedFields)
    setEditingRecordId(null)
  }

  const editingRecord = cropRecords.find((r) => r.id === editingRecordId)

  return (
    <div className="records-table__wrapper">
      <table className="records-table">
        <thead>
          <tr>
            <th scope="col">المحصول</th>
            <th scope="col">تاريخ الزراعة</th>
            <th scope="col">تاريخ الحصاد</th>
            <th scope="col">الحالة</th>
            <th scope="col">إجراء</th>
          </tr>
        </thead>
        <tbody>
          {cropRecords.map((cropRecord) => (
            <tr key={cropRecord.id}>
              <td data-label="المحصول">{cropRecord.cropName}</td>
              <td data-label="تاريخ الزراعة">{formatDisplayDate(cropRecord.plantingDate)}</td>
              <td data-label="تاريخ الحصاد">{formatDisplayDate(cropRecord.harvestDate)}</td>
              <td data-label="الحالة">
                <StatusBadge isHarvested={cropRecord.harvestDate !== ''} />
              </td>
              <td data-label="إجراء">
                <div className="table-actions">
                  <button
                    type="button"
                    className="button button--gold button--small"
                    onClick={() => handleEditClick(cropRecord)}
                  >
                    تعديل
                  </button>
                  <button
                    type="button"
                    className="button button--danger button--small"
                    onClick={() => onDeleteCropRecord(cropRecord)}
                  >
                    حذف
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingRecord && (
        <CropRecordEditForm
          key={editingRecordId}
          cropRecord={editingRecord}
          onCancel={handleCancelEdit}
          onSave={(updatedFields) => handleSaveEdit(editingRecordId, updatedFields)}
        />
      )}
    </div>
  )
}
