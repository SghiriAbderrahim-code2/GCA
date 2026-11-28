export default function FieldErrorMessage({ message }) {
  if (!message) {
    return null
  }
  return <p className="field-error">{message}</p>
}
