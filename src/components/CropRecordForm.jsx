import { useState } from 'react'
import FieldErrorMessage from './FieldErrorMessage.jsx'

const EMPTY_FORM_VALUES = {
  cropName: '',
  plantingDate: '',
  harvestDate: '',
}

export default function CropRecordForm({ onAddCropRecord }) {
  const [cropName, setCropName] = useState(EMPTY_FORM_VALUES.cropName)
  const [plantingDate, setPlantingDate] = useState(EMPTY_FORM_VALUES.plantingDate)
  const [harvestDate, setHarvestDate] = useState(EMPTY_FORM_VALUES.harvestDate)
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

    onAddCropRecord({
      cropName: cropName.trim(),
      plantingDate,
      harvestDate,
    })

    setCropName(EMPTY_FORM_VALUES.cropName)
    setPlantingDate(EMPTY_FORM_VALUES.plantingDate)
    setHarvestDate(EMPTY_FORM_VALUES.harvestDate)
    setValidationErrors({
      cropName: '',
      plantingDate: '',
      harvestDate: '',
    })
  }

  return (
    <section className="card form-card" aria-label="إضافة سجل زراعة جديد">
      <h2 className="section-title">إضافة سجل زراعة</h2>

      <form className="form-grid" onSubmit={handleFormSubmit} noValidate>
        <div className="field-group">
          <label className="field-label" htmlFor="crop-name-input">
            اسم المحصول
          </label>
          <input
            id="crop-name-input"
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
          <label className="field-label" htmlFor="planting-date-input">
            تاريخ الزراعة
          </label>
          <input
            id="planting-date-input"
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
          <label className="field-label" htmlFor="harvest-date-input">
            تاريخ الحصاد (اختياري)
          </label>
          <input
            id="harvest-date-input"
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
            إضافة السجل
          </button>
        </div>
      </form>
    </section>
  )
}
