import { Hero, Section, Cards } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'

export default function Apply() {
  return (
    <>
      <Hero pill="Student application" title="Your first question starts here." text="Applications are not open yet. You can prepare your answers now and keep a copy." tags={["Voluntary", "Unpaid", "Any subject"]} />
      <Section title="Before you begin">
        <Cards items={[["What to expect", "About 12 weeks at 4–6 hours a week, fitted around college. Unpaid and voluntary."], ["What you earn", "An AI Under Lens certificate when you complete the agreed work."], ["What happens next", "Prepare your answers now. Once applications open, we review them and talk with you about fit and terms before you join."]]} />
      </Section>
      <Section title="Prepare your answers" mid>
        <Form local fields={[['Full name *'], ['Email *', 'email'], ['College or university *'], ['Course *'], ['Year *', 'select', ['1st year', '2nd year', '3rd year', '4th year', '5th year']], ['Topic *', 'select', ['Technology', 'Business', 'Trust', 'Law', 'People', 'New ideas']], ['A real problem you want to study *', 'area'], ['Why do you want to join? *', 'area'], ['Hours you can give each week *', 'select', ['Less than 4', '4 to 6', 'More than 6']]]} checks={["I understand the program is unpaid.", "I am 18 or older, or I have my parent’s consent.", "I have not included sensitive information."]} />
      </Section>
    </>
  )
}