import { useNavigate } from 'react-router-dom'
import { addLand } from '../storage.js'
import LandForm from '../components/LandForm.jsx'

export default function NewLandPage() {
  const navigate = useNavigate()

  function handleAddLand(landData) {
    const createdLand = addLand(landData)
    if (createdLand === null) {
      window.alert('تعذّر حفظ الأرض. يرجى المحاولة مرة أخرى.')
      return
    }
    navigate(`/lands/${createdLand.id}`)
  }

  return (
    <div className="page">
      <header className="page__header">
        <div className="page__heading-group">
          <h1 className="page-title">إضافة أرض جديدة</h1>
          <p className="page-subtitle">
            عبّئ معلومات الأرض ثم انقر على الخريطة لتحديد موقعها بالضبط.
          </p>
        </div>
      </header>

      <LandForm
        submitButtonLabel="حفظ الأرض"
        cancelLinkPath="/"
        onSubmitLand={handleAddLand}
      />
    </div>
  )
}
