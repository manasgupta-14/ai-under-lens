import { Link } from 'react-router-dom'
import mark from '../assets/logo-mark.png'
import fullLight from '../assets/logo-full-light.png'

// full: logo with tagline, white lettering for the dark footer
export default function Logo({ full }) {
  return (
    <Link className={full ? 'logo full' : 'logo'} to="/">
      <img src={full ? fullLight : mark} alt={full ? 'AI Under Lens. Beyond claims. Into capabilities.' : 'AI Under Lens'} />
    </Link>
  )
}
