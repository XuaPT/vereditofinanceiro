import type { ReactNode } from "react";
import { LocaleSwitch } from "./LocaleSwitch";
import { SiteFooter } from "./SiteFooter";
import { BrandMark } from "./verdicts/BrandMark";
import { VerdictsNav } from "./verdicts/VerdictsNav";

export function LegalDocPage({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="/">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <VerdictsNav locale="pt" />
            <LocaleSwitch current="pt" />
          </div>
        </div>
      </header>
      <main id="conteudo" className="shell legal-doc">
        <section className="hero hero-compact">
          <p className="eyebrow">{kicker}</p>
          <h1>{title}</h1>
        </section>
        {children}
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalDocPage kicker="Portugal" title="Política de privacidade">
      <p>Última atualização: 31/12/2026.</p>
      <h2>Responsável pelo tratamento</h2>
      <p>
        O responsável pelo tratamento dos dados é Bruno Nogueira, responsável
        pelo Veredito Financeiro. Contacto:{" "}
        <a href="mailto:vereditofinanceiro@gmail.com">vereditofinanceiro@gmail.com</a>.
      </p>
      <h2>Alojamento</h2>
      <p>O site está alojado no GitHub Pages.</p>
      <h2>Estatísticas de visitas</h2>
      <p>
        O site usa o GoatCounter para contar visitas. O GoatCounter não usa
        cookies. São guardadas apenas contagens agregadas. Não são recolhidos
        dados pessoais através desta ferramenta.
      </p>
      <h2>Formulários e newsletter</h2>
      <p>
        O site não tem outros formulários que recolham dados pessoais. A
        newsletter semanal pede apenas o email. O Buttondown trata esse email
        como subcontratante, só para enviar a newsletter. Cada email inclui uma
        ligação para cancelar a subscrição.
      </p>
      <h2>Ligações externas</h2>
      <p>
        Algumas páginas incluem ligações para outros sites, incluindo sites de
        operadores e, quando existam, links de afiliado. Esses sites podem
        definir os seus próprios cookies. Esta política não cobre o tratamento
        feito por esses sites.
      </p>
      <h2>Os seus direitos</h2>
      <p>
        Nos termos do RGPD, pode pedir o acesso, a retificação, o apagamento e
        a oposição ao tratamento dos seus dados, escrevendo para{" "}
        <a href="mailto:vereditofinanceiro@gmail.com">vereditofinanceiro@gmail.com</a>.
        Tem também o direito de apresentar reclamação à Comissão Nacional de
        Proteção de Dados (CNPD).
      </p>
    </LegalDocPage>
  );
}

export function TermsPage() {
  return (
    <LegalDocPage kicker="Portugal" title="Termos e condições">
      <p>Última atualização: 31/12/2026.</p>
      <h2>Conteúdo informativo</h2>
      <p>
        O Veredito Financeiro publica conteúdo exclusivamente informativo. O
        conteúdo não constitui aconselhamento financeiro nem incentivo ao jogo.
      </p>
      <h2>Maiores de 18 anos</h2>
      <p>
        O conteúdo sobre jogo destina-se a maiores de 18 anos. +18 | Jogue com
        responsabilidade.
      </p>
      <h2>Links de afiliado</h2>
      <p>
        Alguns links podem ser links de afiliado. Se abrir uma conta através
        deles, o Veredito Financeiro pode receber uma comissão, sem custo
        adicional para si. Uma comissão não altera o Índice de Transparência.
        Os critérios estão na{" "}
        <a href="/vereditos/casa-legal-metodologia/">metodologia</a>.
      </p>
      <h2>Exatidão e correções</h2>
      <p>
        O site procura manter a informação atualizada e corrigir erros. Se
        encontrar um erro, escreva para{" "}
        <a href="mailto:vereditofinanceiro@gmail.com">vereditofinanceiro@gmail.com</a>.
      </p>
      <h2>Ligações de jogo em Portugal</h2>
      <p>
        Na secção portuguesa, o Veredito Financeiro liga exclusivamente a
        entidades de jogo licenciadas pelo SRIJ (Serviço de Regulação e
        Inspeção de Jogos) em Portugal.
      </p>
      <h2>Jogo responsável</h2>
      <p>+18 | Jogue com responsabilidade. Linha Vida / SICAD.</p>
      <p>
        Apoio: Linha 1414 (dias úteis, 10h–18h) ·{" "}
        <a href="https://www.icad.pt" target="_blank" rel="noopener noreferrer">
          icad.pt
        </a>
        .
      </p>
      <h2>Limites de responsabilidade</h2>
      <p>
        A informação pode ficar desatualizada ou conter erros. Confirme sempre
        a licença e as condições no site oficial do regulador e do operador
        antes de decidir. O Veredito Financeiro não responde por decisões
        tomadas com base neste conteúdo, nem pelo funcionamento ou pelas
        práticas de sites de terceiros.
      </p>
    </LegalDocPage>
  );
}
