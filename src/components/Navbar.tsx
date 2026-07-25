import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { to: "/projects", label: "Projects" },
  { to: "/resume", label: "Resume" }
];

function navClass(isActive: boolean) {
  return `rounded-lg px-3 py-2 text-sm transition ${
    isActive ? "bg-white/[0.07] text-white" : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"
  }`;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#070908]/82 backdrop-blur-xl">
      <div className="page-shell flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3" aria-label="Isaiah Boktor home">
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] font-mono text-xs font-semibold text-zinc-100">
            <span className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
            IB
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-[-0.02em] text-zinc-100 transition group-hover:text-white">
              Isaiah Boktor
            </div>
            <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-600">
              Mechanical engineer
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => navClass(isActive)}>
              {item.label}
            </NavLink>
          ))}
          <span className="mx-2 h-5 w-px bg-white/8" />
          <a
            href="https://github.com/isaiahboktor"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/isaiahboktor/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg px-3 py-2 text-sm text-zinc-500 transition hover:text-white"
          >
            LinkedIn
          </a>
          <a href="mailto:isaiahboktor@gmail.com" className="button-primary ml-2 !px-4 !py-2.5">
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.035] text-zinc-300 md:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          <span className="relative h-4 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-px w-5 bg-current transition ${
                menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-current transition ${
                menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen ? (
        <nav className="border-t border-white/8 bg-[#090b0a] px-5 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => navClass(isActive)}>
                {item.label}
              </NavLink>
            ))}
            <a
              href="https://github.com/isaiahboktor"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm text-zinc-500"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/isaiahboktor/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm text-zinc-500"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:isaiahboktor@gmail.com" className="mt-2 rounded-xl bg-white px-4 py-3 text-center text-sm font-medium text-black">
              Contact Isaiah
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
