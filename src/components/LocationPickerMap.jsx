import { useEffect, useRef, useState } from 'react'
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import FieldErrorMessage from './FieldErrorMessage.jsx'

const MEKNES_CENTER_LATITUDE = 33.8935
const MEKNES_CENTER_LONGITUDE = -5.5473
const DEFAULT_MAP_ZOOM = 13
const DETAIL_MAP_ZOOM = 16

/** Listens for clicks on the map and reports the picked point to the form. */
function MapClickHandler({ onPickLocation }) {
  useMapEvents({
    click(event) {
      onPickLocation(event.latlng.lat, event.latlng.lng)
    },
  })
  return null
}

/** Keeps a reference to the live Leaflet map so buttons outside can move it. */
function MapInstanceReporter({ mapInstanceRef }) {
  const mapInstance = useMap()

  useEffect(() => {
    mapInstanceRef.current = mapInstance
  }, [mapInstance, mapInstanceRef])

  return null
}

export default function LocationPickerMap({
  selectedLatitude,
  selectedLongitude,
  onPickLocation,
}) {
  const mapInstanceRef = useRef(null)
  const [geolocationErrorMessage, setGeolocationErrorMessage] = useState('')
  const [isLocatingUser, setIsLocatingUser] = useState(false)

  const hasSelectedLocation =
    typeof selectedLatitude === 'number' && typeof selectedLongitude === 'number'

  const mapCenter = hasSelectedLocation
    ? [selectedLatitude, selectedLongitude]
    : [MEKNES_CENTER_LATITUDE, MEKNES_CENTER_LONGITUDE]

  function handleUseCurrentLocation() {
    if (!('geolocation' in navigator)) {
      setGeolocationErrorMessage('المتصفح لا يدعم تحديد الموقع الجغرافي.')
      return
    }

    setIsLocatingUser(true)
    setGeolocationErrorMessage('')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setIsLocatingUser(false)
        setGeolocationErrorMessage('')
        onPickLocation(latitude, longitude)
        mapInstanceRef.current?.setView([latitude, longitude], DETAIL_MAP_ZOOM)
      },
      (positionError) => {
        setIsLocatingUser(false)
        setGeolocationErrorMessage(
          `تعذّر تحديد موقعك الحالي (رمز الخطأ: ${positionError.code}). يمكنك النقر على الخريطة بدلاً من ذلك.`,
        )
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }

  return (
    <div className="location-picker">
      <MapContainer
        className="location-picker__map"
        center={mapCenter}
        zoom={DEFAULT_MAP_ZOOM}
        scrollWheelZoom
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapInstanceReporter mapInstanceRef={mapInstanceRef} />
        <MapClickHandler onPickLocation={onPickLocation} />
        {hasSelectedLocation ? (
          <Marker position={[selectedLatitude, selectedLongitude]} />
        ) : null}
      </MapContainer>

      <div className="location-picker__toolbar">
        <p className="location-picker__hint">
          {hasSelectedLocation
            ? `الموقع المحدد: ${selectedLatitude.toFixed(5)}, ${selectedLongitude.toFixed(5)}`
            : 'انقر على الخريطة لتحديد موقع الأرض.'}
        </p>
        <button
          type="button"
          className="button button--secondary"
          onClick={handleUseCurrentLocation}
          disabled={isLocatingUser}
        >
          {isLocatingUser ? 'جارٍ تحديد الموقع…' : 'استخدم موقعي الحالي'}
        </button>
      </div>

      <FieldErrorMessage message={geolocationErrorMessage} />
    </div>
  )
}
