import { Link } from 'react-router-dom'

export default function Logo({ compact = false, onClick }) {
  return (
    <Link className={`logo ${compact ? 'logo--compact' : ''}`} to="/" onClick={onClick} aria-label="Exora Solutions — home">
      <span className="logo__word">
        E<span className="logo__x">X</span>ORA
      </span>
      <span className="logo__sub">SOLUTIONS</span>
    </Link>
  )
}
