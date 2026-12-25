import { Link } from 'react-router-dom'
import { Words, Section, Cards, Join } from '../components/Blocks.jsx'
import Mac from '../components/Mac.jsx'
import Zigzag from '../components/Zigzag.jsx'
import Net from '../components/Net.jsx'
import Orbit from '../components/Orbit.jsx'

const JOURNEY = [['Choose', 'Learn how research works and pick your question.', 'Weeks 1–2'], ['Dig in', 'Study real products and problems. Collect proof and compare.', 'Weeks 3–6'], ['Create', 'Write your report, use feedback and finish it.', 'Weeks 7–12'], ['What next', 'A certificate if you finish. More may follow if it suits both sides.', 'Afterwards']]

const ASKS = ['Does it really work?', 'Where is the proof?', 'Who does it help?', 'Where does it fail?', 'What happens to your data?', 'Who is responsible?']

export default function Home() {
  return (
    <>
<section className="hero"><Net /><div className="wrap split"><div>
<h1><Words text="Look beyond the claims." /></h1>
<p><b>AI companies say a lot. We check what is really true.</b></p>
<p>AI Under Lens is an independent research initiative. We study AI products, look for proof and explain what we find in simple words. We also help college students learn to do this research.</p>
<Link className="btn" to="/research">See what we research</Link> <Link className="btn ghost" to="/young-researchers">Explore the program</Link>
</div><Orbit /></div></section>
<div className="tape"><div>{[...ASKS, ...ASKS].map((a, i) => <span key={i}>{a}</span>)}</div></div>
<Section title="What we do, in three lines">
<Cards items={[["We check AI", "What does an AI tool do well? Where does it fail? Is there proof?"],
["We listen to people at work", "People who use AI every day tell us the real problems."],
["We help students grow", "Students study those problems and create work they can show."]]} />
</Section>
<Section title="Two ways we work" alt>
<Cards items={[["Research", "Drafts available. We test big statements about AI against real evidence. Example: do AI tutors really help students learn?", "See what we research", "/research"],
["Young Researchers Program", "Proposed. About 12 weeks to research one real AI question, along with college. Unpaid, with a certificate when you finish the agreed work.", "Explore the program", "/young-researchers"],
["Leadership talks", "Planned. Founders, researchers and working professionals share what they have seen, with reasons.", "About the talks", "/conversations"],
["New ideas", "We study unsolved problems at work and ask where a careful new solution could help.", "See the questions", "/research"]]} />
</Section>
<Section title="Why this matters">
<Cards items={[["A promise is not proof", "Know what has been tested before you trust it."],
["A degree is a start", "Practice on real problems shows you where you fit."],
["Nobody sees everything alone", "Industry knows the problem. Students and researchers bring new eyes."]]} />
</Section>
<Section title="Where do you fit?" alt>
<Cards items={[["A student", "Learn to research a real AI question. This is unpaid, and it is not a job or internship.", "Explore the program", "/young-researchers"],
["A university", "Give students research practice along with classes.", "Talk to us", "/universities"],
["Working in industry", "Tell us a problem you face and help study it.", "Share a problem", "/industry"],
["A researcher or teacher", "Study AI with people from other subjects.", "Research with us", "/researchers"],
["A professional", "Share what you know, or point a curious student our way.", "Refer a student", "/refer"]]} />
</Section>
<Section title="You heard it. But is it true?">
<Mac />
</Section>
<Section title="Your journey" intro="The proposed 12 weeks of the Young Researchers Program." mid alt>
<Zigzag items={JOURNEY} />
</Section>
<Join title="Do you know a student who asks why?" text="Sharing the program with them could open a direction they had not thought of." label="Refer a student" to="/refer" />
<Join title="Is there an AI question on your mind?" text="Tell us. It takes a short form." label="Ask your question" to="/contact" />
    </>
  )
}
