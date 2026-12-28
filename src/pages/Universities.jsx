import { Hero, Section, Heading, Cards, Note } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'
import { OPTIONS } from '../unseen.js'

export default function Universities() {
  return (
    <>
      <Hero eyebrow="University partnerships" title="Connect education with industry realities." text="Extend academic excellence into industry-linked learning, multidisciplinary research, innovation and meaningful student development." />
      <Section>
        <Heading eyebrow="Three ways to collaborate" title="Start where it works for your institution" />
        <Cards items={[
          ['Outreach partner', 'Introduce interested students to an academic-parallel project that can broaden industry understanding and career direction.', '◎'],
          ['Academic collaborator', 'Identify curious students, align projects with academic priorities and explore faculty–industry knowledge exchange.', '◇'],
          ['Institutional research partner', 'Explore joint research, collaborative publications, innovation projects and institutional knowledge exchange by mutual agreement.', '▥'],
        ]} />
      </Section>
      <Section alt>
        <Heading eyebrow="Value for institutions" title="Create opportunities beyond the curriculum" />
        <Cards items={[
          ['Student development', 'Build research aptitude, independent thinking, industry readiness and career clarity alongside formal education.'],
          ['Academic collaboration', 'Explore faculty engagement, interdisciplinary projects and opportunities for joint research outputs.'],
          ['Industry & innovation', 'Build links with industry perspectives and discover practical challenges that can inspire innovation and entrepreneurship.'],
        ]} />
        <Note>University participation is a founding-stage invitation. Scope, academic recognition and institutional arrangements will be mutually agreed.</Note>
        <div className="head gap"><h2>Explore institutional collaboration</h2><p>Tell us how your institution would like to participate.</p></div>
        <Form title="University collaboration inquiry" fields={[['Your full name *'], ['Professional email *', 'email'], ['Institution name *'], ['Designation *'], ['Proposed participation *', 'select', OPTIONS.university], ['What would you like to explore? *', 'area']]} />
      </Section>
    </>
  )
}
