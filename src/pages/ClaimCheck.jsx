import { Hero, Section, Cards, Join } from '../components/Blocks.jsx'

const CHECKS = [
  ['Work', 'AI coding tools make developers faster.', 'Not always', 'One trial saw a big gain on a small task. Another saw experts slow down on their own projects.'],
  ['Education', 'AI detectors can reliably tell if a student used AI.', 'Not reliably', 'Tools have missed AI text and wrongly flagged human writing.'],
  ['Education', 'AI tutors help students learn more.', 'It depends', 'A guided tutor helped in one trial. An open chatbot hurt exam marks in another.'],
]
const BARS = [['2023 study', 'Average of seven detectors', 61.3], ['2026 study', 'One newer paid detector', 23.1]]
const SOURCES = [['OpenAI, 2023', 'https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/'], ['Liang et al., 2023', 'https://arxiv.org/abs/2304.02819'], ['Al Ali et al., EACL 2026 (student workshop)', 'https://aclanthology.org/2026.eacl-srw.20/']]

const PANEL = 'rounded-[20px] border border-line bg-card p-7'
const LABEL = 'mb-2.5 block text-xs font-bold tracking-wider text-acc uppercase'

export default function ClaimCheck() {
  return (
    <>
      <Hero pill="Claim Check" title="You heard it. But is it true?" text="We take one statement about AI, check the proof and give a clear result." tags={["Drafts", "Checked 24 December 2026"]} />
      <Section title="Three checks" mid>
        <div className="mt-8 grid gap-5.5 lg:grid-cols-3">{CHECKS.map(([area, claim, result, why]) => (
          <article className="flex flex-col rounded-[20px] border border-t-4 border-line border-t-blue-500 bg-card p-7" key={claim}>
            <small className={LABEL}>{area} · Draft</small><h3 className="mb-5 lg:min-h-[4.2em]">“{claim}”</h3><b className="self-start rounded-full bg-blue-600 px-4 py-1.5 text-white">{result}</b><p className="mt-4">{why}</p>
          </article>
        ))}</div>
      </Section>
      <Section title="One check, up close: AI detectors" mid alt>
        <div className="mx-auto mt-8 grid max-w-[1040px] gap-5 lg:grid-cols-[1fr_1.35fr]">
          <div className={PANEL}><small className={LABEL}>The question</small><p className="mt-2.5">The key word is <b>“reliably”</b>. How often does a detector get it wrong?</p><p className="mt-2.5">OpenAI withdrew its own AI-text detector in July 2023 because it was not accurate enough.</p></div>
          <div className={PANEL}><small className={LABEL}>The evidence: human essays wrongly marked as AI</small>
            {BARS.map(([year, what, n]) => <div className="my-4.5" key={year}><div className="flex items-baseline justify-between gap-3"><span><b>{year}</b> · {what}</span><strong className="text-3xl text-acc">{n}%</strong></div><i className="mt-2 block h-3 overflow-hidden rounded-full bg-line"><em className="block h-full rounded-full bg-linear-to-r from-indigo-500 to-blue-500" style={{ width: n + '%' }} /></i></div>)}
            <p className="mt-2.5">Both studies used the same 91 English essays by non-native writers.</p>
          </div>
          <div className="rounded-[20px] bg-linear-to-br from-blue-600 to-indigo-600 p-7 text-white"><small className="mb-2.5 block text-xs font-bold uppercase">Result</small><h3 className="text-3xl">Contradicted</h3><p className="mt-2.5 text-white">Things improved, but mistakes remain.</p></div>
          <div className={PANEL}><small className={LABEL}>Keep in mind</small><p className="mt-2.5">The second number comes from a side test of one tool. That study mostly looked at Czech writing and found no regular bias there. We have not tested Indian English.</p></div>
          <div className="col-span-full flex flex-wrap items-center justify-center gap-2.5"><small className="text-xs font-bold text-acc uppercase">Sources</small>{SOURCES.map(([name, url]) => <a className="rounded-full border border-line px-4 py-2 text-sm text-ink no-underline hover:border-blue-500" key={url} href={url} target="_blank" rel="noreferrer">{name} ↗</a>)}</div>
        </div>
      </Section>
      <Section title="Our four results" mid intro="These are drafts. A person has not reviewed them yet. If we find a mistake, we will fix it and say what changed.">
        <Cards items={[["Supported", "Good independent proof agrees."], ["Mixed evidence", "True in some cases, or studies disagree."], ["No evidence found", "We found no test of the claim."], ["Contradicted", "The proof goes against the claim as worded."]]} />
      </Section>
      <Join title="Heard something you doubt?" text="Send it to us." label="Send us a claim" to="/contact" />
    </>
  )
}
