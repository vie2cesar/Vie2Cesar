import { Resend } from "resend";
import { book } from "@/lib/content";

/**
 * Envoi de l'ebook par email via Resend.
 *
 * Pourquoi Resend ? API minimale, excellent DX, gabarits possibles en React,
 * offre gratuite généreuse et vérification de domaine simple (DKIM/SPF en
 * quelques clics) — idéal pour un envoi transactionnel unique et fiable.
 */
// Instanciation paresseuse : on ne crée le client qu'à l'appel, pour ne pas
// faire échouer le build/l'import quand RESEND_API_KEY n'est pas encore définie.
function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY manquante — voir .env.example.");
  return new Resend(key);
}

export async function sendEbookEmail(to: string, customerName?: string) {
  const resend = getResend();
  const from = process.env.EMAIL_FROM ?? "César III <onboarding@resend.dev>";
  const downloadUrl = process.env.EBOOK_DOWNLOAD_URL ?? "#";
  const greeting = customerName ? `${customerName},` : "Bonjour,";

  return resend.emails.send({
    from,
    to,
    subject: `Votre exemplaire — ${book.title}`,
    text:
      `${greeting}\n\n` +
      `Merci d'avoir choisi « ${book.title} ».\n\n` +
      `Voici votre exemplaire au format eBook :\n${downloadUrl}\n\n` +
      `Bonne lecture.\n${book.author}`,
    html: `
      <div style="background:#0A0A0A;padding:40px 24px;font-family:Georgia,serif;color:#F2EDE3;">
        <div style="max-width:520px;margin:0 auto;">
          <p style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#C9A66B;">${book.author}</p>
          <h1 style="font-size:30px;margin:8px 0 24px;color:#F2EDE3;">${book.title}</h1>
          <p style="font-size:16px;line-height:1.7;color:#C9C2B4;">${greeting}</p>
          <p style="font-size:16px;line-height:1.7;color:#C9C2B4;">
            Merci d'avoir choisi ce livre. Votre exemplaire au format eBook vous attend.
          </p>
          <p style="margin:32px 0;">
            <a href="${downloadUrl}"
               style="display:inline-block;background:#C9A66B;color:#0A0A0A;text-decoration:none;
                      padding:14px 28px;border-radius:999px;font-family:Helvetica,Arial,sans-serif;
                      font-weight:bold;font-size:15px;">
              Télécharger l'eBook
            </a>
          </p>
          <p style="font-size:14px;line-height:1.7;color:#8A8576;">
            Si le bouton ne fonctionne pas, copiez ce lien dans votre navigateur :<br/>
            <span style="color:#C9A66B;word-break:break-all;">${downloadUrl}</span>
          </p>
          <hr style="border:none;border-top:1px solid rgba(201,166,107,0.2);margin:32px 0;"/>
          <p style="font-size:13px;color:#8A8576;">Bonne lecture.<br/>${book.author}</p>
        </div>
      </div>
    `,
  });
}
