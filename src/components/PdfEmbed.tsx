type Props = {
  src: string;           // e.g. "/pdfs/Quantum.pdf"
  title: string;
};

export default function PdfEmbed({ src, title }: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/8 bg-black/40">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        className="block h-[78vh] min-h-[620px] w-full"
        style={{ border: 0 }}
      />
    </div>
  );
}
