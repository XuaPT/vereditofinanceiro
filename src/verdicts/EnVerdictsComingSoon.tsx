import { site } from "../data/site";
import { VerdictChrome } from "./VerdictChrome";

const followLinks = [
  { href: site.instagramUrl, label: "Instagram", handle: site.instagramHandle },
  { href: site.tiktokUrl, label: "TikTok", handle: site.tiktokHandle },
  { href: site.xUrl, label: "X", handle: site.xHandle },
] as const;

export function EnVerdictsComingSoon() {
  return (
    <VerdictChrome locale="en">
      <section className="hero">
        <p className="eyebrow">Verdicts</p>
        <h1>International verdicts — coming soon</h1>
        <p className="hero-lead">
          We are preparing verdicts on international cases based only on public
          regulator and court decisions. Follow us on Instagram, TikTok and X
          for updates.
        </p>
      </section>
      <ul className="en-follow-links">
        {followLinks.map((item) => (
          <li key={item.href}>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label} {item.handle}
            </a>
          </li>
        ))}
      </ul>
    </VerdictChrome>
  );
}

export function EnVerdictsComingSoonCard() {
  return (
    <section className="latest-verdicts en-verdicts-soon" aria-labelledby="en-verdicts-soon-title">
      <p className="notice-kicker">Verdicts</p>
      <h2 id="en-verdicts-soon-title">International verdicts coming soon</h2>
      <p>
        We are preparing verdicts on international cases based only on public
        regulator and court decisions.
      </p>
      <a className="locale-card-cta" href="/en/verdicts/">
        Open verdicts →
      </a>
    </section>
  );
}
