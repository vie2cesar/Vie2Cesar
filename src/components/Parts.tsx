import Reveal from "./Reveal";
import GoldThread from "./GoldThread";
import Divider from "./Divider";
import { parts, prologue, epilogue } from "@/lib/content";

/**
 * Section « Le livre » — les 5 parties et leurs 15 chapitres, présentées comme
 * les étapes d'un chemin. Le filet blanc (GoldThread) se dessine au scroll et
 * relie les parties : le fil conducteur du manifeste. Prologue et épilogue
 * encadrent l'ensemble.
 */
export default function Parts() {
  return (
    <section id="parties" className="relative scroll-mt-24 py-28 sm:py-36">
      <GoldThread />

      <div className="container-px relative z-10">
        <Reveal stagger={0.1} className="text-center">
          <p className="eyebrow">Le livre</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-serif text-5xl leading-tight text-bone-pure sm:text-6xl">
            Cinq parties, quinze chapitres
          </h2>
          <p className="mx-auto mt-4 max-w-md font-body text-lg text-bone-muted">
            Une seule trajectoire, de l'enfance à l'héritage.
          </p>
        </Reveal>

        {/* Prologue */}
        <Reveal className="mt-20 text-center">
          <p className="caps text-xs text-bone-dim">{prologue.label}</p>
          <p className="mt-2 font-serif text-2xl italic text-bone">{prologue.title}</p>
        </Reveal>

        <ol className="mt-16 space-y-16 sm:space-y-24">
          {parts.map((part, i) => {
            const alignRight = i % 2 === 1;
            return (
              <li key={part.numeral}>
                <Reveal
                  stagger={0.1}
                  className={`mx-auto flex max-w-xl flex-col gap-5 ${
                    alignRight ? "md:ml-auto md:items-end md:text-right" : "md:mr-auto"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl text-bone-pure sm:text-5xl">
                      {part.numeral}
                    </span>
                    <span className="caps text-[0.65rem] text-bone-dim">Partie {part.index}</span>
                  </div>

                  <h3 className="font-serif text-3xl leading-tight text-bone-pure sm:text-4xl">
                    {part.title}
                  </h3>

                  <p
                    className={`max-w-md font-serif text-xl italic leading-relaxed text-bone-muted ${
                      alignRight ? "md:border-r md:pr-5" : "md:border-l md:pl-5"
                    } border-bone/25`}
                  >
                    « {part.quote} »
                  </p>

                  {/* Chapitres réels. */}
                  <ul
                    className={`mt-1 flex flex-col gap-1.5 text-sm text-bone-dim ${
                      alignRight ? "md:items-end" : ""
                    }`}
                  >
                    {part.chapters.map((ch, ci) => (
                      <li key={ci} className="flex items-baseline gap-2.5">
                        <span aria-hidden="true" className="text-bone-faint">—</span>
                        <span className="font-body text-base text-bone-muted">{ch}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ol>

        {/* Épilogue */}
        <Reveal className="mt-20 text-center">
          <Divider className="mb-10" />
          <p className="caps text-xs text-bone-dim">{epilogue.label}</p>
          <p className="mt-2 font-serif text-2xl italic text-bone">{epilogue.title}</p>
        </Reveal>
      </div>
    </section>
  );
}
