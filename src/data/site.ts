/**
 * Dados de contacto e identidade do hub.
 * Para alterar o email público, edite apenas contactEmail.
 */

export const site = {
  name: "Veredito Financeiro",
  handle: "@vereditofinanceiro",
  contactEmail: "vereditofinanceiro@gmail.com",
  instagramUrl: "https://www.instagram.com/vereditofinanceiro/",
  xUrl: "https://x.com/vereditofinance",
  pinterestUrl: "https://pt.pinterest.com/vereditofinanceiro/",
  instagramHandle: "@vereditofinanceiro",
  xHandle: "@vereditofinance",
  pinterestHandle: "vereditofinanceiro",
} as const;

export function contactMailto(): string {
  const email = site.contactEmail.trim();
  if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)) {
    return "";
  }

  return `mailto:${email}`;
}
