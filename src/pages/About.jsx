import { Hero, Section, Cards, Join } from '../components/Blocks.jsx'

const PRINCIPLES = [['Proof over publicity', 'A claim stays a claim until something supports it.'],
  ['Wide curiosity', 'We read across technology, money, law and daily life.'],
  ['Open about limits', 'We state our assumptions, gaps and any conflict of interest.'],
  ['Care for people', 'We ask permission, protect privacy, give credit and keep talks constructive.']]

const STAGES = [['Ready now', 'This website, three draft claim checks and one draft brief.'],
  ['Planned', 'Our first student group, more reports and talks with leaders.'],
  ['Later, perhaps', 'Joint research with universities and industry, and more student projects.']]

const Table = ({ head, rows }) => (
  <div className="w-full overflow-x-auto rounded-2xl border border-line bg-card">
    <table className="w-full border-collapse text-left">
      <thead className="bg-[var(--soft)]"><tr>{head.map(h => <th key={h} scope="col" className="px-8 py-5 font-bold">{h}</th>)}</tr></thead>
      <tbody>{rows.map(([h, p]) => (
        <tr key={h} className="border-t border-line align-top">
          <th scope="row" className="w-[30%] px-8 py-6 font-bold">{h}</th><td className="px-8 py-6 text-[var(--mute)]">{p}</td>
        </tr>
      ))}</tbody>
    </table>
  </div>
)

export default function About() {
  return (
    <>
      <Hero pill="About AI Under Lens" title="We look before we believe." text="An independent initiative that studies AI with evidence, helps people grow and watches for new opportunities." />
      <Section title="Why we exist" mid>
        <p className="!max-w-none text-xl">People need to know what AI can do, what it cannot do yet and how to use it with care. So we look closely at AI products and platforms: what value they really add, what makes them different and whether they can be adopted responsibly.</p>
      </Section>
      <Section title="How we think" alt>
        <Table head={['Principle', 'What it means in our work']} rows={PRINCIPLES} />
      </Section>
      <Section title="What we are building">
        <Cards items={[['Research', 'Findings that separate real progress from noise and point to open opportunities.'],
          ['Conversations', 'Experienced people meet sharp questions and new viewpoints.'],
          ['Young researchers', 'Students learn how industries work and form their own judgement.'],
          ['Opportunities', 'Market gaps, partnerships and career or startup paths worth exploring.']]} />
      </Section>
      <Section title="Where we stand">
        <Table head={['Stage', 'What it includes']} rows={STAGES} />
      </Section>
      <Join title="Help shape what comes next" text="Universities, researchers, industry and curious students are welcome to build this with us." label="Get in touch" to="/contact" />
    </>
  )
}
