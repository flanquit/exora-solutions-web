import { Link } from 'react-router-dom'

export default function Logo({ compact = false, onClick }) {
  return (
    <Link className={`logo ${compact ? 'logo--compact' : ''}`} to="/" onClick={onClick} aria-label="Exora Solutions — home">
      <img src="/images/logo.png" alt="Exora Solutions" />
    </Link>
  )
}
