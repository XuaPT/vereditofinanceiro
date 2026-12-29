type LocaleSwitchProps = {
  current: "pt" | "br" | "en";
};

export function LocaleSwitch({ current }: LocaleSwitchProps) {
  const label = current === "en" ? "Site version" : "Versão do site";

  return (
    <nav className="locale-switch" aria-label={label}>
      <a href="/" aria-current={current === "pt" ? "page" : undefined}>
        🇵🇹 PT
      </a>
      <span aria-hidden="true">|</span>
      <a href="/br/" aria-current={current === "br" ? "page" : undefined}>
        🇧🇷 BR
      </a>
      <span aria-hidden="true">|</span>
      <a href="/en/" aria-current={current === "en" ? "page" : undefined}>
        EN
      </a>
    </nav>
  );
}
