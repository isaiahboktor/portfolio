import PdfEmbed from "../components/PdfEmbed";

export default function Resume() {
  const resumeUrl = "/pdfs/Resume.pdf";

  return (
    <div className="page-shell pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="eyebrow">Resume / Mechanical engineering</div>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">Isaiah Boktor</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            Download or view my resume inline below.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href="mailto:isaiahboktor@gmail.com" className="button-secondary">
            Email
          </a>
          <a href={resumeUrl} target="_blank" rel="noreferrer" className="button-primary">
            Open resume
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d] p-3 sm:p-4">
        <PdfEmbed src={resumeUrl} title="Isaiah Boktor resume PDF" />
      </div>
    </div>
  );
}
