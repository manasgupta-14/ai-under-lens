import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line bg-linear-to-b from-[#edf2ff] to-[#dfe8ff] pt-8 text-[#1c2547] dark:border-0 dark:from-transparent dark:to-[#02040d] dark:pt-10 dark:text-white">
      <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr] lg:gap-16">
        <div className="sm:col-span-2 lg:col-span-1"><Link className="logo mb-3 !inline-flex" to="/">
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle className="ring" cx="20" cy="20" r="17" />
            <circle cx="20" cy="20" r="11" opacity=".4" />
            <circle className="dot" cx="20" cy="20" r="6" />
          </svg>
          <span>AI Under Lens<small>BEYOND THE CLAIMS</small>
          </span>
        </Link>
          <p className="text-inherit opacity-80">Look beyond the claims. Independent AI research, real problems and new researchers.</p>
          <Link className="btn mt-4" to="/contact">Get in touch</Link>
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="mb-1 font-bold">Explore</h4>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/about">About</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/research">Research</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/claim-check">Claim Check</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/conversations">Leadership Conversations</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/young-researchers">Young Researchers Program</Link>
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="mb-1 font-bold">Participate</h4>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/universities">Universities</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/industry">Industry</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/researchers">Researchers and academics</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/apply">Student application</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/refer">Refer a student</Link>
          <Link className="w-fit text-sm opacity-75 hover:underline hover:opacity-100 !text-inherit !bg-none" to="/contact">Contact</Link>
        </div>
      </div>
      <div className="wrap mt-5 flex flex-wrap justify-between gap-4 border-t border-line pt-3 text-sm opacity-80">
        <span>© 2026 AI Under Lens</span>
        <span>Founding-stage initiative · Gurugram, India</span>
      </div>
      <div className="py-2 w-max animate-[run_24s_linear_infinite] whitespace-nowrap text-[14vw] leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_#2f5fe0] dark:[-webkit-text-stroke-color:#60a5fa]" aria-hidden="true">AI Under Lens ◎ AI Under Lens ◎ </div>
    </footer>
  )
}