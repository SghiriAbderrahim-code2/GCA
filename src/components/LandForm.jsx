import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SOIL_TYPES } from '../soilTypes.js'
import { LAND_ICONS } from '../landIcons.js'
import FieldErrorMessage from './FieldErrorMessage.jsx'
import LocationPickerMap from './LocationPickerMap.jsx'

export default function LandForm({ initialLand, submitButtonLabel, cancelLinkPath, onSubmitLand }) {
  const [landName, setLandName] = useState(initialLand ? initialLand.name : '')
  const [landArea, setLandArea] = useState(initialLand ? String(initialLand.area) : '')
  const [soilType, setSoilType] = useState(
    initialLand ? initialLand.soilType : SOIL_TYPES[0],
  )
  const [iconId, setIconId] = useState(initialLand ? initialLand.iconId : 'default')
  const [latitude, setLatitude] = useState(initialLand ? initialLand.latitude : null)
  const [longitude, setLongitude] = useState(initialLand ? initialLand.longitude : null)
  const [validationErrors, setValidationErrors] = useState({
    name: '',
    area: '',
    location: '',
  })

  function collectValidationErrors() {
    const errors = { name: '', area: '', location: '' }

    if (landName.trim() === '') {
      errors.name = 'يرجى إدخال اسم الأرض.'
    }

    const parsedArea = Number.parseFloat(landArea)
    if (landArea.trim() === '' || Number.isNaN(parsedArea) || parsedArea <= 0) {
      errors.area = 'يرجى إدخال مساحة أكبر من صفر.'
    }

    if (latitude === null || longitude === null) {
      errors.location = 'يرجى تحديد موقع الأرض على الخريطة.'
    }

    return errors
  }

  function handlePickLocation(nextLatitude, nextLongitude) {
    setLatitude(nextLatitude)
    setLongitude(nextLongitude)
    setValidationErrors((previousErrors) => ({ ...previousErrors, location: '' }))
  }

  function handleFormSubmit(event) {
    event.preventDefault()

    const errors = collectValidationErrors()
    setValidationErrors(errors)

    const hasAnyError = Object.values(errors).some((errorMessage) => errorMessage !== '')
    if (hasAnyError) {
      return
    }

    onSubmitLand({
      name: landName.trim(),
      area: Number.parseFloat(landArea),
      soilType,
      latitude,
      longitude,
      iconId,
    })
  }

  return (
    <section className="card form-card">
      <form className="form-grid" onSubmit={handleFormSubmit} noValidate>
        <div className="field-group">
          <label className="field-label" htmlFor="land-name-input">
            اسم الأرض
          </label>
          <input
            id="land-name-input"
            className={
              validationErrors.name ? 'field-input field-input--invalid' : 'field-input'
            }
            type="text"
            value={landName}
            placeholder="مثال: قطعة الحرشة"
            onChange={(event) => setLandName(event.target.value)}
          />
          <FieldErrorMessage message={validationErrors.name} />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="land-area-input">
            المساحة (بالهكتار)
          </label>
          <input
            id="land-area-input"
            className={
              validationErrors.area ? 'field-input field-input--invalid' : 'field-input'
            }
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={landArea}
            placeholder="مثال: 2.5"
            onChange={(event) => setLandArea(event.target.value)}
          />
          <FieldErrorMessage message={validationErrors.area} />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="soil-type-input">
            نوع التربة
          </label>
          <select
            id="soil-type-input"
            className="field-input"
            value={soilType}
            onChange={(event) => setSoilType(event.target.value)}
          >
            {SOIL_TYPES.map((availableSoilType) => (
              <option key={availableSoilType} value={availableSoilType}>
                {availableSoilType}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="land-icon-input">
            أيقونة الأرض
          </label>
          <select
            id="land-icon-input"
            className="field-input"
            value={iconId}
            onChange={(event) => setIconId(event.target.value)}
          >
            {LAND_ICONS.map((availableIcon) => (
              <option key={availableIcon.id} value={availableIcon.id}>
                {availableIcon.symbol} {availableIcon.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group field-group--full">
          <span className="field-label">موقع الأرض</span>
          <LocationPickerMap
            selectedLatitude={latitude}
            selectedLongitude={longitude}
            onPickLocation={handlePickLocation}
          />
          <FieldErrorMessage message={validationErrors.location} />
        </div>

        <div className="form-grid__actions">
          <button type="submit" className="button button--primary">
            {submitButtonLabel}
          </button>
          <Link className="button button--secondary" to={cancelLinkPath}>
            إلغاء
          </Link>
        </div>
      </form>
    </section>
  )
}
