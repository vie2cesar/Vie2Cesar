import Reveal from "./Reveal";
import BookCover from "./BookCover";
import Divider from "./Divider";
import { book } from "@/lib/content";

/**
 * Section « Le manifeste » — l'avant-propos du livre + mise en scène 3D du livre.
 * Composition asymétrique : texte à gauche, couverture flottante à droite.
 */
export default function Manifeste() {
  return (
    <section id="manifeste" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-px grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal stagger={0.12}>
          <p className="eyebrow">Avant-propos</p>
          <h2 className="mt-6 max-w-xl font-serif text-4xl italic leading-[1.1] text-bone-pure sm:text-5xl">
            César n'a jamais existé. Et pourtant, tu le connais déjà.
          </h2>
          <Divider width="w-24" className="my-9 !mx-0" />
          <div className="max-w-prose space-y-5 font-body text-[1.15rem] leading-[1.75] text-bone-muted">
            {book.pitch.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </Reveal>

        <Reveal y={40} delay={0.1} className="lg:pl-6">
          <BookCover />
        </Reveal>
      </div>
    </section>
  );
}
