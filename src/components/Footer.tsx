import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#080a09]">
      <div className="page-shell py-10">
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <div className="text-lg font-semibold tracking-[-0.03em] text-white">Isaiah Boktor</div>
            <div className="mt-2 max-w-md text-sm leading-6 text-zinc-600">
              Mechanical engineering, simulation, CAD, experimentation, and hardware validation.
            </div>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/projects" className="text-zinc-500 transition hover:text-white">
              Projects
            </Link>
            <Link to="/resume" className="text-zinc-500 transition hover:text-white">
              Resume
            </Link>
            <a
              href="https://www.linkedin.com/in/isaiahboktor/"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/isaiahboktor"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 transition hover:text-white"
            >
              GitHub
            </a>
            <a href="mailto:isaiahboktor@gmail.com" className="text-zinc-500 transition hover:text-white">
              Email
            </a>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/8 pt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-700 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Isaiah Boktor</span>
          <span>Atlanta, GA • Phoenix, AZ</span>
        </div>
      </div>
    </footer>
  );
}
