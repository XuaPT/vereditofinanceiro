type LocaleSwitchProps = {
  current: "pt" | "br";
};

export function LocaleSwitch({ current }: LocaleSwitchProps) {
  return (
    <nav className="locale-switch" aria-label="Versão do site">
      <a href="/" aria-current={current === "pt" ? "page" : undefined}>
        🇵🇹 PT
      </a>
      <span aria-hidden="true">|</span>
      <a href="/br/" aria-current={current === "br" ? "page" : undefined}>
        🇧🇷 BR
      </a>
    </nav>
  );
}
