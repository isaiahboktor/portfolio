import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[65vh] flex-col justify-center py-20">
      <div className="eyebrow">404 / Route not found</div>
      <h1 className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-7xl">That page doesn’t exist.</h1>
      <p className="mt-5 max-w-xl leading-7 text-zinc-500">The project index is still right where you left it.</p>
      <Link to="/projects" className="button-primary mt-8 self-start">
        Go to projects
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
