import { Link } from 'react-router-dom'
import GoogleMapsLink from './GoogleMapsLink.jsx'
import { getLandIconSymbol, getSoilTypeIcon } from '../landIcons.js'

export default function LandListItem({ land, onDeleteLand, onArchiveLand }) {
  const landIconSymbol = getLandIconSymbol(land.iconId)
  const soilTypeIcon = getSoilTypeIcon(land.soilType)

  return (
    <article className="land-card">
      <div className="land-card__header">
        <h2 className="land-card__name">
          <Link to={`/lands/${land.id}`}>
            <span className="land-card__icon" aria-hidden="true">{landIconSymbol}</span>
            {land.name}
          </Link>
        </h2>
        <span className="land-card__area">{land.area} هكتار</span>
      </div>

      <p className="land-card__soil">
        <span className="soil-icon" aria-hidden="true">{soilTypeIcon}</span>
        نوع التربة: {land.soilType}
      </p>

      <div className="land-card__actions">
        <GoogleMapsLink latitude={land.latitude} longitude={land.longitude} />
        <Link className="button button--gold" to={`/lands/${land.id}/edit`}>
          تعديل
        </Link>
        <button
          type="button"
          className="button button--secondary"
          onClick={() => onArchiveLand(land)}
        >
          أرشفة
        </button>
        <button
          type="button"
          className="button button--danger"
          onClick={() => onDeleteLand(land)}
        >
          حذف
        </button>
      </div>
    </article>
  )
}
