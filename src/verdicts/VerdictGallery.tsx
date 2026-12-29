import { useRef, useState } from "react";
import { coverSrc, type Verdict, type VerdictLocale } from "../data/verdicts";
import { copyFor } from "./copy";

export function VerdictGallery({
  verdict,
  locale,
}: {
  verdict: Verdict;
  locale: VerdictLocale;
}) {
  const copy = copyFor(locale);
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function go(next: number) {
    const node = scroller.current;
    if (!node) {
      return;
    }
    const clamped = Math.max(0, Math.min(5, next));
    const child = node.children[clamped] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(clamped);
  }

  return (
    <section className="verdict-gallery" aria-labelledby="slides-titulo">
      <div className="verdict-gallery-head">
        <h2 id="slides-titulo">{copy.slides}</h2>
        <p>
          {active + 1} / 6
        </p>
      </div>
      <div
        className="verdict-gallery-track"
        ref={scroller}
        onScroll={(event) => {
          const node = event.currentTarget;
          const width = node.clientWidth || 1;
          setActive(Math.round(node.scrollLeft / width));
        }}
      >
        {Array.from({ length: 6 }, (_, index) => (
          <figure key={index} className="verdict-slide">
            <picture>
              <source srcSet={coverSrc(verdict, index + 1, "webp")} type="image/webp" />
              <img
                src={coverSrc(verdict, index + 1, "jpg")}
                alt={`${verdict.title} — slide ${index + 1}`}
                width={1080}
                height={1350}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            </picture>
          </figure>
        ))}
      </div>
      <div className="verdict-gallery-controls">
        <button type="button" onClick={() => go(active - 1)} disabled={active === 0}>
          {copy.galleryPrev}
        </button>
        <button type="button" onClick={() => go(active + 1)} disabled={active === 5}>
          {copy.galleryNext}
        </button>
      </div>
    </section>
  );
}
