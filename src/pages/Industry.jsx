import { Hero, Section, Heading, Cards } from '../components/Blocks.jsx'
import Form from '../components/Form.jsx'
import { OPTIONS } from '../unseen.js'

export default function Industry() {
  return (
    <>
      <Hero eyebrow="Industry participation" title="Connect experience with emerging potential." text="An invitation to founders, CEOs, CTOs, investors, researchers and practitioners to discover fresh perspectives, develop relationships and explore meaningful research and emerging talent." />
      <Section>
        <Heading eyebrow="Ways to participate" title="Create value through knowledge exchange" />
        <Cards items={[
          ['Suggest a research problem', 'Bring an industry challenge into focus and invite new perspectives on problems worth solving.', '◉'],
          ['Share a perspective', 'Share an insight in writing or conversation and help shape understanding of your domain.', '◎'],
          ['Review a research idea', 'Offer feedback on emerging research ideas and discover different ways of looking at your sector.', '◇'],
        ]} />
      </Section>
      <Section alt>
        <Heading eyebrow="Industry outcomes" title="Discover new perspectives and possibilities" />
        <Cards items={[
          ['Emerging talent', 'Engage with curious undergraduate researchers and explore future talent relationships as mutual interests develop.'],
          ['Research insights', 'Exchange knowledge, frame important questions and explore new perspectives on industry challenges.'],
          ['New collaborations', 'Connect with the academic and research ecosystem and explore potential innovation or commercial opportunities.'],
        ]} />
        <div className="two form-row gap">
          <div><h2>Explore industry collaboration</h2><p>Choose a topic or format that fits your interests and availability. Future collaboration can evolve through mutual fit.</p></div>
          <Form title="Industry participation inquiry" fields={[['Full name *'], ['Professional email *', 'email'], ['Organization *'], ['Role / designation *'], ['Preferred engagement *', 'select', OPTIONS.industry], ['Tell us about your area of interest *', 'area']]} />
        </div>
      </Section>
    </>
  )
}
