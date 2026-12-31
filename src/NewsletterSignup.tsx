export function NewsletterSignup() {
  return (
    <section className="newsletter shell" aria-labelledby="newsletter-titulo">
      <h2 id="newsletter-titulo">Newsletter semanal do Veredito</h2>
      <p>
        Uma vez por semana: o veredito factual sobre influenciadores, corretoras
        e casas de apostas reguladas em Portugal. Sem acusações, com fontes.
        Grátis, cancelas quando quiseres.
      </p>
      <form
        className="newsletter-form"
        action="https://buttondown.com/api/emails/embed-subscribe/vereditofinanceiro"
        method="post"
        target="_blank"
      >
        <label htmlFor="newsletter-email">O teu email</label>
        <div className="newsletter-row">
          <input
            id="newsletter-email"
            type="email"
            name="email"
            required
            autoComplete="email"
          />
          <button type="submit">Subscrever</button>
        </div>
      </form>
      <p className="newsletter-note">
        Ao subscrever, recebes um email para confirmar. Usamos o Buttondown para
        enviar a newsletter; ver a{" "}
        <a href="/privacidade/">Política de Privacidade</a>.
      </p>
    </section>
  );
}
