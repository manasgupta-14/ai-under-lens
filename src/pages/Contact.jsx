import { Hero, Section } from '../components/Blocks.jsx'
import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'

export default function Contact() {
  return (
    <>
<Hero pill="Contact" title="Tell us what brings you here." text="Ask a question, share an idea or point out a mistake."><Link className="btn ghost" to="/young-researchers">I am a student</Link> <Link className="btn ghost" to="/universities">I am from a university</Link> <Link className="btn ghost" to="/industry">I work in industry</Link> <Link className="btn ghost" to="/researchers">I am a researcher</Link></Hero>
<Section title="Send a message" mid>
<p>Email: not published yet. Place: Gurugram, India.</p><br />
<Form done="Thank you. We have received your message and will reply by email." fields={[['Full name *'], ['Email *', 'email'], ['Topic *', 'select', ['Research', 'Claim or question', 'Young Researchers Program', 'Universities', 'Industry', 'Talks', 'A mistake on the website']], ['Your message *', 'area']]} />
</Section>
    </>
  )
}
