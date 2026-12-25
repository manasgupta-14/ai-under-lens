import { Hero, Section, Cards } from '../components/Blocks.jsx'
import Zigzag from '../components/Zigzag.jsx'
import Form from '../components/Form.jsx'

export default function Universities() {
  return (
    <>
<Hero pill="Universities" title="Let your students research real problems." text="Along with regular classes. We are at the founding stage and invite universities to shape this with us." />
<Section title="What students get">
<Cards items={[["Learn by doing", "Ask, check and write."],
["Subjects meet", "Engineering, law, commerce and design look at one problem."],
["Classroom meets real life", "Real products and real questions."],
["Seeds of new ventures", "Problems from industry can spark student innovation and startups."]]} />
</Section>
<Section title="Start where it suits you" alt>
<Cards items={[["Tell students", "Share the program page. Proposed."],
["Involve a teacher", "Agree the time they can give. Proposed."],
["Research together", "Agree the scope, roles and credit in writing. Possible later."]]} />
</Section>
<Section title="Picture this" mid>
<p>This is an example, not a past project. A commerce teacher asks, “Can AI help small shops?” Three students test a few tools and bring back a short report for class.</p><br />
<Zigzag items={[["Write to us", "A short form is enough."], ["Share your goals", "Tell us about your students."], ["Agree in writing", "Scope, roles and credit."], ["Start small", "Grow only if it works."]]} />
</Section>
<Section title="Talk to us" mid>
<Form button="Talk to us" fields={[['Full name *'], ['Email *', 'email'], ['University or college *'], ['Your position *'], ['How would you like to take part? *', 'select', ['Tell students', 'Involve a teacher', 'Research together']], ['What would you like to discuss? *', 'area']]} />
</Section>
    </>
  )
}
