import { Link } from 'react-router-dom'

export default function LandNotFoundMessage() {
  return (
    <div className="not-found">
      <h1 className="page-title">الأرض غير موجودة</h1>
      <p className="page-subtitle">
        لم نعثر على هذه الأرض. ربما تم حذفها أو أن الرابط غير صحيح.
      </p>
      <Link className="button button--primary" to="/">
        العودة إلى الصفحة الرئيسية
      </Link>
    </div>
  )
}
