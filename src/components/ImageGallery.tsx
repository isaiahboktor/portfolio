import { useState } from "react";

type Img = { src: string; alt: string; fit?: "cover" | "contain" };

export default function ImageGallery({ images }: { images: Img[] }) {
  const [active, setActive] = useState(0);

  if (!images || images.length === 0) return null;
  const main = images[active];

  return (
    <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d]">
      <div className="flex items-center justify-between gap-4 border-b border-white/8 px-5 py-5 sm:px-7">
        <div>
          <div className="eyebrow">Project gallery</div>
          <div className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">Design and build evidence</div>
        </div>
        <div className="font-mono text-[10px] text-zinc-600">
          {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
        </div>
      </div>

      <div className="overflow-hidden bg-black/30">
        <img
          src={main.src}
          alt={main.alt}
          className={`h-[420px] w-full md:h-[560px] ${
            main.fit === "contain" ? "object-contain p-6" : "object-cover"
          }`}
          loading="eager"
          decoding="async"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 border-t border-white/8 p-3 sm:grid-cols-6">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`overflow-hidden rounded-xl border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${
                i === active
                  ? "border-cyan-200/40 bg-cyan-200/10"
                  : "border-white/8 bg-white/[0.025] opacity-55 hover:opacity-100"
              }`}
              aria-label={`View image ${i + 1}: ${img.alt}`}
              aria-pressed={i === active}
              type="button"
            >
              <img
                src={img.src}
                alt=""
                className={`h-16 w-full sm:h-20 ${
                  img.fit === "contain" ? "object-contain p-1" : "object-cover"
                }`}
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
