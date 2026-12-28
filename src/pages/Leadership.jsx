import { Hero, Section, Heading, Cards, Steps, Note, Join } from '../components/Blocks.jsx'

export default function Leadership() {
  return (
    <>
      <Hero eyebrow="Leadership conversations" title="Ideas deserve a deeper conversation." text="An invitation to founders, technology leaders, researchers and practitioners to exchange perspectives on innovation, industry challenges and new possibilities." />
      <Section>
        <Heading eyebrow="Conversation agenda" title="Beyond the product pitch" />
        <Cards items={[
          ['What problem matters?', 'Who experiences the problem, and what alternatives are available?', '◉'],
          ['What differentiates the solution?', 'How do technical capability, implementation and business context shape outcomes?', '◇'],
          ['What should we question?', 'What limitations, unexpected results or responsibilities deserve attention?', '◎'],
        ]} />
      </Section>
      <Section alt>
        <div className="head"><h2>Flexible ways to participate</h2><p>Share industry experience, discover emerging perspectives and help frame questions that matter. Choose a written perspective, focused discussion, research question or knowledge exchange according to your interests and availability.</p></div>
        <Steps items={[
          ['1', 'Share a perspective', 'A focused written response.'],
          ['2', 'Discuss a problem', 'A short exploratory conversation.'],
          ['3', 'Review an insight', 'Feedback on a relevant research question.'],
          ['4', 'Exchange knowledge', 'An agreed discussion or knowledge session.'],
        ]} />
        <Note>The conversation series is being developed. We welcome expressions of interest from professionals who want to exchange ideas and explore future collaboration.</Note>
      </Section>
      <Join title="Join the conversation" text="Contribute your perspective, connect with emerging ideas and explore meaningful collaborations." label="Contribute your perspective" to="/industry/" />
    </>
  )
}
