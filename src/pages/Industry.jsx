import { Hero, Section, Cards } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'

export default function Industry() {
  const go = () => document.getElementById('other')?.scrollIntoView({ behavior: 'smooth' })
  return (
    <>
<Hero pill="Industry" title="You see the problem. Help us study it." text="You know what happens when a tool is used every day: what it costs, where it fails and what people need."><button type="button" className="ghost" onClick={go}>Other ways to help</button></Hero>
<Section title="From your words to research" intro="These are examples, not past projects.">
<Cards items={[["“Every seller says their chatbot saves money.”", "We ask: is there proof that it does? You may get a summary of the studies."],
["“Which AI tool is safe for customer data?”", "We ask: what do the makers say about privacy, and what is missing? You may get a risk note."],
["“Our small clinic still does this by hand.”", "We ask: is there a good tool for this task yet? You may get an opportunity report."]]} />
</Section>
<Section title="What you may gain">
<Cards items={[["Fresh talent", "Meet curious undergraduates and see how they think."], ["Useful findings", "Look at your sector’s challenges from another angle."], ["New partners", "Connect with academics and explore ideas worth building together."]]} />
</Section>
<Section title="Share a problem" mid alt>
<p>Do not send confidential information. We cannot study every problem, results stay honest and hiring is not guaranteed.</p><br />
<Form button="Share a problem" done="Thank you. We cannot study every question, but we have recorded yours." fields={[['What should we look into? *', 'area'], ['Who would the answer help? *'], ['Email *', 'email']]} />
</Section>
<Section id="other" title="Other ways to help" mid intro="Share your view or comment on a research idea.">
<Form fields={[['Full name *'], ['Email *', 'email'], ['Organisation *'], ['Your role *'], ['What would you like to do? *', 'select', ['Share my view', 'Comment on a research idea']], ['Your area of work *', 'area']]} />
</Section>
    </>
  )
}
