import { Hero, Section, Cards } from '../components/Blocks.jsx'
import { Link } from 'react-router-dom'
import Form from '../components/Form.jsx'

export default function Researchers() {
  return (
    <>
<Hero pill="Researchers and academics" title="One question. Many minds." text="AI in a hospital is not only a technology question. It is also about cost, law and patient care. Study it with us."><Link className="btn ghost" to="/research">See our questions</Link></Hero>
<Section title="You can">
<Cards items={[["Improve a question", "Or point out missed studies. Proposed."],
["Give feedback", "On student work. Proposed."],
["Teach", "A method or topic. Proposed."],
["Plan a joint study", "With agreed roles and credit. Possible later."]]} />
</Section>
<Section title="Research with us" mid>
<Form button="Research with us" fields={[['Full name *'], ['Email *', 'email'], ['University or organisation *'], ['Your research field *'], ['What would you like to do? *', 'select', ['Improve a question', 'Give feedback', 'Teach', 'Plan a joint study']], ['Tell us more *', 'area']]} />
</Section>
    </>
  )
}
