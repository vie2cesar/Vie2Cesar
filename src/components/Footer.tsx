import Laurel from "./Laurel";
import { book } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-bone/10 py-14">
      <div className="container-px flex flex-col items-center gap-8 text-center">
        <Laurel size={56} />
        <div>
          <p className="font-display text-sm uppercase tracking-widest2 text-bone-pure">
            {book.title}
          </p>
          <p className="mt-2 font-serif text-base italic text-bone-dim">{book.subtitle}</p>
        </div>
        <div className="font-sans text-[0.7rem] uppercase tracking-widest2 text-bone-dim">
          <p>
            © {year} {book.author}
          </p>
          <p className="mt-2">
            {/* ⚠️ Liens à brancher si besoin (mentions légales, CGV…). */}
            <a href="#" className="link-underline hover:text-bone">
              Mentions légales
            </a>
            <span className="mx-3">·</span>
            <a href="#" className="link-underline hover:text-bone">
              CGV
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
