import { Hero, Section, Cards, Join } from '../components/Blocks.jsx'
import Zigzag from '../components/Zigzag.jsx'
import { Link } from 'react-router-dom'

const FAQ = [["Will I be paid?", "No."],
["Is this an internship?", "No. It is a research learning program."],
["Do I need coding or AI knowledge?", "No."],
["Is the certificate accredited?", "No. It is issued by AI Under Lens."],
["Will I meet industry people?", "Maybe, if your project needs it and someone is available."],
["What happens after?", "More research, higher study or a project may follow, if it suits both sides. No promise."],
["Where is it?", "We are based in Gurugram. Online or in person is agreed before you join."],
["Can I leave?", "Yes, at any time. It will not affect your college studies."]]

export default function YoungResearchers() {
  return (
    <>
<Hero pill="Young Researchers Program · Proposed" title="Don’t just use AI. Question it." text="Pick a real question, study it step by step and finish work with your own thinking in it. For undergraduates from any subject." tags={["12 weeks", "4–6 hrs weekly", "Unpaid", "Certificate"]}><Link className="btn" to="/apply">How to apply</Link> <Link className="btn ghost" to="/refer">Tell a friend</Link></Hero>
<Section title="Quick facts">
<Cards items={[["How long", "About 12 weeks."],
["Time needed", "4 to 6 hours a week."],
["Cost and pay", "Unpaid. Any fee is still to be confirmed."],
["At the end", "A certificate, if you finish the agreed work."]]} />
<p className="note"><b>Please know:</b> this is not a job, internship, scholarship or placement service, and it does not promise any of these later. Application date, start date, number of places and who will guide you: to be confirmed.</p>
</Section>
<Section title="What you can take with you">
<Cards items={[["A finished report", "For your portfolio."],
["Industry view", "A clearer idea of how an industry works."],
["Stronger skills", "Better thinking and writing."],
["Problem spotting", "The habit of noticing problems worth solving."],
["Career direction", "A better sense of which roles and fields suit you."],
["People", "Contact with other students, and with professionals when a project allows."]]} />
</Section>
<Section title="Pick your angle" intro="Engineering, law, commerce, design, humanities: every subject is welcome.">
<Cards items={[["Tools and technology", "What AI models and agents can actually do."], ["Money and markets", "Who buys, what it earns and what is still missing."], ["Safety and trust", "Privacy, risk and whether people can rely on it."], ["Rules and ethics", "Who is accountable, and what fair use looks like."], ["People and society", "Effects on study, jobs and health."], ["Starting something", "Unsolved needs that could become a venture."]]} />
</Section>
<Section title="Your 12 weeks" alt mid>
<Zigzag items={[["Find your question", "Learn the method and choose a topic.", "Weeks 1–2"], ["Build the picture", "Collect sources and organise what they show.", "Weeks 3–6"], ["Make your case", "Write, take feedback and finish.", "Weeks 7–12"], ["Keep going", "Recognition for finished work. Next steps only if both sides agree.", "Afterwards"]]} />
<p className="note"><b>Sample project:</b> which AI tools try to solve problems in classrooms? Compare them, note who they are for and list what is still unproven.</p>
</Section>
<Section title="Where it can lead" intro="Possible paths, not promises.">
<Cards items={[["Work", "Clearer career choices and professional collaborations."], ["Further study", "A research interest you may want to specialise in."], ["Your own venture", "A gap in the market that you and others could explore."]]} />
</Section>
<Section title="Can I join?" mid alt>
<p>Yes, if you are an undergraduate and curious. You do not need coding, AI knowledge or work experience.</p><br />
<Zigzag items={[["Apply", "Tell us what interests you."], ["Short thinking task", "Show how you think."], ["A conversation", "See if it suits both sides."], ["Read terms and decide", "Join only if you agree."]]} />
</Section>
<Section title="Questions students ask">
{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
</Section>
<Join title="Your first question starts here." text="Prepare your answers before applications open." label="How to apply" to="/apply" />
    </>
  )
}
