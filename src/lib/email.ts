import { Resend } from "resend";
import { book } from "@/lib/content";

/**
 * Envoi de l'ebook par email via Resend, avec le PDF EN PIÈCE JOINTE.
 *
 * Le PDF est servi depuis /public/files (nom non-devinable) ; on le récupère
 * côté serveur au moment de l'envoi et on l'attache à l'email. L'acheteur reçoit
 * donc directement le fichier, sans lien à cliquer ni URL exposée.
 */

// Chemin public du PDF (modifiable via env si tu changes le fichier).
const EBOOK_PUBLIC_PATH =
  process.env.EBOOK_FILE_PATH ?? "/files/la-vie-de-cesar-a39f7c2e8b41.pdf";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY manquante — ajoute-la dans .env.local / Vercel.");
  return new Resend(key);
}

/** Récupère le PDF depuis /public pour l'attacher à l'email. */
async function getEbookAttachment(): Promise<{ filename: string; content: Buffer } | null> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  try {
    const res = await fetch(`${siteUrl}${EBOOK_PUBLIC_PATH}`, { cache: "no-store" });
    if (!res.ok) return null;
    const content = Buffer.from(await res.arrayBuffer());
    return { filename: "La Vie de Cesar.pdf", content };
  } catch {
    return null;
  }
}

export async function sendEbookEmail(to: string, customerName?: string) {
  const resend = getResend();
  const from = process.env.EMAIL_FROM ?? "César III <onboarding@resend.dev>";
  const greeting = customerName ? `${customerName},` : "Bonjour,";

  const attachment = await getEbookAttachment();
  // Filet de sécurité : si le PDF n'a pas pu être récupéré, on met un lien.
  const fallbackUrl = process.env.NEXT_PUBLIC_SITE_URL
    ? `${process.env.NEXT_PUBLIC_SITE_URL}${EBOOK_PUBLIC_PATH}`
    : null;

  const bodyLine = attachment
    ? "Votre exemplaire au format eBook est en pièce jointe de cet email (PDF)."
    : fallbackUrl
      ? `Votre exemplaire est disponible ici : ${fallbackUrl}`
      : "Votre exemplaire arrive séparément.";

  return resend.emails.send({
    from,
    to,
    subject: `Votre exemplaire — ${book.title}`,
    attachments: attachment ? [attachment] : undefined,
    text: `${greeting}\n\nMerci d'avoir choisi « ${book.title} ».\n\n${bodyLine}\n\nBonne lecture.\n${book.author}`,
    html: `
      <div style="background:#000000;padding:48px 24px;font-family:Georgia,'Times New Roman',serif;color:#F4F3F1;">
        <div style="max-width:520px;margin:0 auto;text-align:center;">
          <p style="font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#A8A7A3;margin:0;">${book.author}</p>
          <h1 style="font-size:34px;letter-spacing:2px;margin:10px 0 6px;color:#FFFFFF;text-transform:uppercase;">${book.title}</h1>
          <p style="font-size:14px;font-style:italic;color:#A8A7A3;margin:0 0 28px;">${book.subtitle}</p>
          <hr style="border:none;border-top:1px solid rgba(255,255,255,0.15);width:60px;margin:0 auto 28px;"/>
          <p style="font-size:17px;line-height:1.7;color:#F4F3F1;text-align:left;">${greeting}</p>
          <p style="font-size:17px;line-height:1.7;color:#C9C2B4;text-align:left;">
            Merci pour votre confiance. ${bodyLine}
          </p>
          ${
            !attachment && fallbackUrl
              ? `<p style="margin:28px 0;"><a href="${fallbackUrl}" style="display:inline-block;background:#FFFFFF;color:#000000;text-decoration:none;padding:14px 30px;font-family:Helvetica,Arial,sans-serif;font-weight:bold;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Télécharger l'eBook</a></p>`
              : ""
          }
          <hr style="border:none;border-top:1px solid rgba(255,255,255,0.15);margin:32px 0;"/>
          <p style="font-size:14px;font-style:italic;line-height:1.7;color:#8A8576;">Bonne lecture.<br/>${book.author}</p>
        </div>
      </div>
    `,
  });
}
