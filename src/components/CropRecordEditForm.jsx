import { useState } from 'react'
import FieldErrorMessage from './FieldErrorMessage.jsx'

export default function CropRecordEditForm({ cropRecord, onCancel, onSave }) {
  const [cropName, setCropName] = useState(() => cropRecord.cropName)
  const [plantingDate, setPlantingDate] = useState(() => cropRecord.plantingDate)
  const [harvestDate, setHarvestDate] = useState(() => cropRecord.harvestDate)
  const [validationErrors, setValidationErrors] = useState({
    cropName: '',
    plantingDate: '',
    harvestDate: '',
  })

  function collectValidationErrors() {
    const errors = { cropName: '', plantingDate: '', harvestDate: '' }

    if (cropName.trim() === '') {
      errors.cropName = 'يرجى إدخال اسم المحصول.'
    }
    if (plantingDate === '') {
      errors.plantingDate = 'يرجى إدخال تاريخ الزراعة.'
    }
    if (harvestDate !== '' && plantingDate !== '' && harvestDate < plantingDate) {
      errors.harvestDate = 'لا يمكن أن يكون تاريخ الحصاد قبل تاريخ الزراعة.'
    }

    return errors
  }

  function handleFormSubmit(event) {
    event.preventDefault()

    const errors = collectValidationErrors()
    setValidationErrors(errors)

    const hasAnyError = Object.values(errors).some((errorMessage) => errorMessage !== '')
    if (hasAnyError) {
      return
    }

    onSave({
      cropName: cropName.trim(),
      plantingDate,
      harvestDate,
    })
  }

  return (
    <form className="form-grid form-grid--edit" onSubmit={handleFormSubmit} noValidate>
      <div className="field-group">
        <label className="field-label" htmlFor="edit-crop-name-input">
          اسم المحصول
        </label>
        <input
          id="edit-crop-name-input"
          className={
            validationErrors.cropName ? 'field-input field-input--invalid' : 'field-input'
          }
          type="text"
          value={cropName}
          placeholder="مثال: القمح"
          onChange={(event) => setCropName(event.target.value)}
        />
        <FieldErrorMessage message={validationErrors.cropName} />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="edit-planting-date-input">
          تاريخ الزراعة
        </label>
        <input
          id="edit-planting-date-input"
          className={
            validationErrors.plantingDate ? 'field-input field-input--invalid' : 'field-input'
          }
          type="date"
          value={plantingDate}
          onChange={(event) => setPlantingDate(event.target.value)}
        />
        <FieldErrorMessage message={validationErrors.plantingDate} />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="edit-harvest-date-input">
          تاريخ الحصاد (اختياري)
        </label>
        <input
          id="edit-harvest-date-input"
          className={
            validationErrors.harvestDate ? 'field-input field-input--invalid' : 'field-input'
          }
          type="date"
          value={harvestDate}
          onChange={(event) => setHarvestDate(event.target.value)}
        />
        <FieldErrorMessage message={validationErrors.harvestDate} />
      </div>

      <div className="form-grid__actions">
        <button type="submit" className="button button--primary">
          حفظ التعديلات
        </button>
        <button type="button" className="button button--secondary" onClick={onCancel}>
          إلغاء
        </button>
      </div>
    </form>
  )
}