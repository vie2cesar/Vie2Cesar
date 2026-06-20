import Reveal from "./Reveal";
import Laurel from "./Laurel";
import Divider from "./Divider";
import { authorBio } from "@/lib/content";

/** Section « L'auteur » — bio courte, volontairement discrète. */
export default function Author() {
  return (
    <section id="auteur" className="relative scroll-mt-24 py-28 sm:py-36">
      <div className="container-px">
        <Reveal stagger={0.12} className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">L'auteur</p>
          {/* Emblème au laurier à la place d'un portrait : l'auteur reste anonyme. */}
          <div className="mt-8 flex justify-center">
            <Laurel size={92} />
          </div>
          <h2 className="mt-6 font-display text-2xl uppercase tracking-[0.1em] text-bone-pure sm:text-3xl">
            {authorBio.name}
          </h2>
          <Divider className="my-9" />
          <p className="font-serif text-2xl italic leading-relaxed text-bone-muted">
            {authorBio.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
