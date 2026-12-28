import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

const EXPLORE = [['/about/', 'About'], ['/research/', 'Research & Intelligence'], ['/leadership/', 'Leadership Conversations'], ['/yrp/', 'Young Researchers Program']]
const PARTICIPATE = [['/universities/', 'University Partnerships'], ['/industry/', 'Industry Participation'], ['/apply/', 'Student Application'], ['/refer/', 'Refer a Researcher'], ['/contact/', 'Contact']]

const List = ({ title, items }) => (
  <div><h4>{title}</h4>{items.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
)

export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div>
          <Logo full />
          <p>Independent research, industry perspectives and emerging talent — connecting knowledge, relationships and opportunities beyond the headlines.</p>
        </div>
        <List title="Explore" items={EXPLORE} />
        <List title="Participate" items={PARTICIPATE} />
      </div>
      <div className="wrap legal"><span>© 2026 AI Under Lens</span><span>Founding-stage initiative · Gurugram, India</span></div>
    </footer>
  )
}
