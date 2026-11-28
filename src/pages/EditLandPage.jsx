import { useNavigate, useParams } from 'react-router-dom'
import { findLandById, updateLand } from '../storage.js'
import LandForm from '../components/LandForm.jsx'
import LandNotFoundMessage from '../components/LandNotFoundMessage.jsx'

export default function EditLandPage() {
  const { landId } = useParams()
  const navigate = useNavigate()
  const existingLand = findLandById(landId)

  if (existingLand === null) {
    return <LandNotFoundMessage />
  }

  function handleUpdateLand(updatedLandData) {
    const updatedLand = updateLand(landId, updatedLandData)
    if (updatedLand === null) {
      window.alert('تعذّر تحديث بيانات الأرض. يرجى المحاولة مرة أخرى.')
      return
    }
    navigate(`/lands/${landId}`)
  }

  return (
    <div className="page">
      <header className="page__header">
        <div className="page__heading-group">
          <h1 className="page-title">تعديل الأرض</h1>
          <p className="page-subtitle">غيّر ما تحتاجه ثم اضغط حفظ.</p>
        </div>
      </header>

      <LandForm
        initialLand={existingLand}
        submitButtonLabel="حفظ التعديلات"
        cancelLinkPath={`/lands/${landId}`}
        onSubmitLand={handleUpdateLand}
      />
    </div>
  )
}
