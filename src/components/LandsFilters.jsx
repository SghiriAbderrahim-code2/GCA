import { ALL_SOIL_TYPES_OPTION, SOIL_TYPES } from '../soilTypes.js'
import FieldErrorMessage from './FieldErrorMessage.jsx'

export default function LandsFilters({
  searchTerm,
  selectedSoilType,
  locationErrorMessage,
  onChangeSearchTerm,
  onChangeSelectedSoilType,
}) {
  return (
    <section className="filters-bar" aria-label="بحث وتصفية الأراضي">
      <div className="field-group">
        <label className="field-label" htmlFor="land-search-input">
          ابحث باسم الأرض
        </label>
        <input
          id="land-search-input"
          className="field-input"
          type="search"
          value={searchTerm}
          placeholder="مثال: قطعة الحرشة"
          onChange={(event) => onChangeSearchTerm(event.target.value)}
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="soil-type-filter">
          نوع التربة
        </label>
        <select
          id="soil-type-filter"
          className="field-input"
          value={selectedSoilType}
          onChange={(event) => onChangeSelectedSoilType(event.target.value)}
        >
          <option value={ALL_SOIL_TYPES_OPTION}>كل أنواع التربة</option>
          {SOIL_TYPES.map((soilType) => (
            <option key={soilType} value={soilType}>
              {soilType}
            </option>
          ))}
        </select>
      </div>

      <FieldErrorMessage message={locationErrorMessage} />
    </section>
  )
}
