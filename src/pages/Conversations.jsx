import { Hero, Section, Cards, Join } from '../components/Blocks.jsx'

export default function Conversations() {
  return (
    <>
      <Hero pill="Leadership Conversations · Planned" title="Real experience, honest answers." text="A planned series of talks with founders, technology leaders, researchers and people who use AI at work. No talks have been published yet." />
      <Section title="We plan to ask everyone">
        <Cards items={[["The problem", "What are you solving, and for whom?"],
        ["What is different", "How was it done before, and what makes your approach better?"],
        ["Proof", "What shows that it works?"],
        ["Limits and responsibility", "Where does it fail, and who answers for harmful results?"],
        ["Students", "What should students study next?"]]} />
      </Section>
      <Section title="Ways to join" alt>
        <Cards items={[["Write", "Send short answers in your own time."],
        ["Talk", "Have a short conversation."],
        ["Review", "Comment on a research question."],
        ["Teach", "Hold a session on a topic you know."]]} />
      </Section>
      <Join title="Join a talk" text="Tell us your field and the format you like." label="Join a talk" to="/contact" />
    </>
  )
}