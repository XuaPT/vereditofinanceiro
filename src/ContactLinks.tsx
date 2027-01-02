import { contactMailto, site } from "./data/site";

type Locale = "pt" | "br" | "en";

const copy = {
  pt: {
    title: "Contactos",
    intro: "Redes e email públicos do Veredito Financeiro.",
    instagram: "Instagram",
    x: "X",
    pinterest: "Pinterest",
    email: "Email",
  },
  br: {
    title: "Contato",
    intro: "Redes e e-mail públicos do Veredito Financeiro.",
    instagram: "Instagram",
    x: "X",
    pinterest: "Pinterest",
    email: "E-mail",
  },
  en: {
    title: "Contact",
    intro: "Public social profiles and email for Veredito Financeiro.",
    instagram: "Instagram",
    x: "X",
    pinterest: "Pinterest",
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

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 3.2A8.8 8.8 0 0 0 8.7 20c-.1-.8-.2-2 .1-2.9l1.1-4.5s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 2.8-2.2 2.8-4.8 0-2-1.4-3.5-3.9-3.5-2.8 0-4.6 2.1-4.6 4.5 0 .8.2 1.4.6 1.9.1.1.1.2.1.4l-.2.9c0 .3-.2.4-.5.2-1.3-.5-1.9-2-1.9-3.6 0-2.7 2.3-6 6.8-6 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.4-5.1 6.4-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.8-.8 1.8-1.2 2.4A8.8 8.8 0 1 0 12 3.2Z"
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
    id: "x",
    href: site.xUrl,
    handle: site.xHandle,
    icon: XIcon,
    external: true,
  },
  {
    id: "pinterest",
    href: site.pinterestUrl,
    handle: site.pinterestHandle,
    icon: PinterestIcon,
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
