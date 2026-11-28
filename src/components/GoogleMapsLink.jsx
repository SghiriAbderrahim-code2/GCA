export default function GoogleMapsLink({ latitude, longitude, className }) {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
  const linkClassName = className
    ? `button button--secondary ${className}`
    : 'button button--secondary'

  return (
    <a className={linkClassName} href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
      عرض على Google Maps
    </a>
  )
}
