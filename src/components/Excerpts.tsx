import Reveal from "./Reveal";
import { excerpts } from "@/lib/content";

/** Section « Extraits » — trois citations courtes du livre. */
export default function Excerpts() {
  return (
    <section
      id="extraits"
      className="relative scroll-mt-24 border-y border-bone/10 py-28 sm:py-36"
    >
      <div className="container-px">
        <Reveal stagger={0.1} className="text-center">
          <p className="eyebrow">Extraits</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-5xl leading-tight text-bone-pure sm:text-6xl">
            Quelques lignes
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border border-bone/10 bg-bone/10 md:grid-cols-3">
          {excerpts.map((ex, i) => (
            <Reveal key={i} y={30} delay={i * 0.08}>
              <figure className="flex h-full flex-col justify-between gap-8 bg-ink p-8 sm:p-10">
                <span aria-hidden="true" className="font-serif text-6xl leading-[0.4] text-bone/25">
                  “
                </span>
                <blockquote className="font-serif text-2xl italic leading-snug text-bone">
                  {ex.text}
                </blockquote>
                <figcaption className="caps text-[0.62rem] text-bone-dim">{ex.source}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
