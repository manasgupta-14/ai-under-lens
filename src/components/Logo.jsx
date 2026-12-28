import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" />
        <circle cx="20" cy="20" r="11" className="faint" />
        <circle cx="20" cy="20" r="6" className="dot" />
      </svg>
      <span>AI Under Lens<small>BEYOND THE CLAIMS</small></span>
    </Link>
  )
}
