import { contactMailto, site } from "./data/site";

type Locale = "pt" | "br" | "en";

const copy = {
  pt: {
    title: "Contactos",
    intro: "Redes e email públicos do Veredito Financeiro.",
    instagram: "Instagram",
    tiktok: "TikTok",
    x: "X",
    email: "Email",
  },
  br: {
    title: "Contato",
    intro: "Redes e e-mail públicos do Veredito Financeiro.",
    instagram: "Instagram",
    tiktok: "TikTok",
    x: "X",
    email: "E-mail",
  },
  en: {
    title: "Contact",
    intro: "Public social profiles and email for Veredito Financeiro.",
    instagram: "Instagram",
    tiktok: "TikTok",
    x: "X",
    email: "Email",
  },
} as const;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.2 3h2.3c.2 1.7 1.2 3.2 2.7 4.1v2.4a6.4 6.4 0 0 1-2.7-1.1v6.3A5.7 5.7 0 1 1 10.8 9v2.5a3.2 3.2 0 1 0 2.3 3.1V3Z"
      />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M4 4h4.1l4 5.5L16.8 4H20l-6.2 7.2L20.2 20h-4.1l-4.3-5.9L7.2 20H4l6.5-7.6L4 4Z"
      />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4.5 7.2 12 12.4l7.5-5.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const socialLinks = [
  {
    id: "instagram",
    href: site.instagramUrl,
    handle: site.instagramHandle,
    icon: InstagramIcon,
    external: true,
  },
  {
    id: "tiktok",
    href: site.tiktokUrl,
    handle: site.tiktokHandle,
    icon: TikTokIcon,
    external: true,
  },
  {
    id: "x",
    href: site.xUrl,
    handle: site.xHandle,
    icon: XIcon,
    external: true,
  },
] as const;

export function ContactsSection({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const mailto = contactMailto();

  return (
    <section className="contacts" id="contactos" aria-labelledby="contactos-titulo">
      <p className="notice-kicker">{text.title}</p>
      <h2 id="contactos-titulo">{text.title}</h2>
      <p className="contacts-intro">{text.intro}</p>
      <ul className="contacts-list">
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">
                  <Icon />
                </span>
                <span>
                  <strong>{text[item.id]}</strong>
                  <span>{item.handle}</span>
                </span>
              </a>
            </li>
          );
        })}
        {mailto ? (
          <li>
            <a href={mailto}>
              <span className="contact-icon">
                <EmailIcon />
              </span>
              <span>
                <strong>{text.email}</strong>
                <span>{site.contactEmail}</span>
              </span>
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

export function FooterContacts({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const mailto = contactMailto();

  return (
    <nav className="footer-social" aria-label={text.title}>
      {socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${text[item.id]} ${item.handle}`}
          >
            <Icon />
          </a>
        );
      })}
      {mailto ? (
        <a href={mailto} aria-label={`${text.email} ${site.contactEmail}`}>
          <EmailIcon />
        </a>
      ) : null}
    </nav>
  );
}
