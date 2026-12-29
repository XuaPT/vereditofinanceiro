type LocaleSwitchProps = {
  current: "pt" | "br" | "en";
  hrefs?: { pt?: string; br?: string; en?: string };
};

export function LocaleSwitch({ current, hrefs }: LocaleSwitchProps) {
  const label = current === "en" ? "Site version" : "Versão do site";

  return (
    <nav className="locale-switch" aria-label={label}>
      <a href={hrefs?.pt ?? "/"} aria-current={current === "pt" ? "page" : undefined}>
        🇵🇹 PT
      </a>
      <span aria-hidden="true">|</span>
      <a href={hrefs?.br ?? "/br/"} aria-current={current === "br" ? "page" : undefined}>
        🇧🇷 BR
      </a>
      <span aria-hidden="true">|</span>
      <a href={hrefs?.en ?? "/en/"} aria-current={current === "en" ? "page" : undefined}>
        EN
      </a>
    </nav>
  );
}
