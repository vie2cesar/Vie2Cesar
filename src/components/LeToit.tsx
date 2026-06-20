import Reveal from "./Reveal";
import Divider from "./Divider";
import CityLights from "./CityLights";
import { prologue } from "@/lib/content";

/**
 * Section « Le Toit » — la scène fondatrice du livre.
 * Texte du prologue, posé sur un champ de lumières urbaines minimal. La ville
 * « scintille en contrebas » ; tout le reste est silence et noir.
 */
export default function LeToit() {
  return (
    <section
      id="toit"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center overflow-hidden py-28"
    >
      <CityLights />

      <div className="container-px relative z-10 text-center">
        <Reveal stagger={0.14}>
          <p className="eyebrow">{prologue.label}</p>
          <h2 className="mt-4 font-serif text-6xl leading-none text-bone-pure sm:text-8xl">
            {prologue.title}
          </h2>
          <Divider className="my-10" />
          <p className="mx-auto max-w-2xl font-serif text-3xl italic leading-snug text-bone sm:text-4xl">
            {prologue.lead}
          </p>
        </Reveal>

        <Reveal stagger={0.12} className="mx-auto mt-10 max-w-2xl space-y-6">
          {prologue.lines.map((line, i) => (
            <p key={i} className="font-body text-lg leading-relaxed text-bone-muted sm:text-xl">
              {line}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
