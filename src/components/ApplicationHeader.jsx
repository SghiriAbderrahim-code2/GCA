import { Link } from 'react-router-dom'

export default function ApplicationHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link to="/" className="app-header__brand">
          <span className="app-header__brand-mark" aria-hidden="true">
            🌾
          </span>
          <span className="app-header__brand-text">سجل الأراضي الفلاحية</span>
        </Link>
        <nav className="app-header__nav">
          <Link className="app-header__nav-link" to="/archive">
            الأرشيف
          </Link>
        </nav>
        <p className="app-header__tagline">سجّل أرضك وتابع ما تزرعه فيها</p>
      </div>
    </header>
  )
}
