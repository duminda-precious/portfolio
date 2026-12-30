import { getCv, getHome, getSite, getSocialLinks } from "@/lib/content";

import { Contact } from "./HomeSections";

/**
 * The Home page's closing contact block (headline, three steps, email,
 * WhatsApp, resume), fetched and ready to drop at the foot of another page.
 * The Work page and every case study end with it (Duminda, 2026-12-30), in
 * place of the old one-line "Work with me" card, so the ask is the same
 * everywhere.
 */
export async function ContactSection({ className }: { className?: string }) {
  const [home, socials, site, cv] = await Promise.all([
    getHome(),
    getSocialLinks(),
    getSite(),
    getCv(),
  ]);

  const email = socials
    .find((s) => s.label === "Email")
    ?.href.replace("mailto:", "");
  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent("I've got something for you")}`
    : null;

  return (
    <div className={className}>
      <Contact
        data={home.contact}
        mailto={mailto}
        whatsapp={site.whatsapp}
        resumePdf={cv.pdf}
      />
    </div>
  );
}
