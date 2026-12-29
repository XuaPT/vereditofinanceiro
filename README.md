# Veredito Financeiro

Hub público, em português europeu, com corretoras reguladas na UE/CMVM, as 18 marcas ativas licenciadas pelo SRIJ e ferramentas oficiais de verificação.

A página `/br/` é a versão em português do Brasil, com corretoras reguladas pela CVM/B3, plataformas de acesso a ativos no exterior e ferramentas oficiais. Enquanto a MP 1.394/2026 estiver em vigor, essa página não lista casas de apostas.

A página `/en/` é a versão global em inglês, com corretoras por região, operadores de apostas licenciados por jurisdição e registos oficiais.

Os vereditos públicos estão em `/vereditos/` (Portugal), `/br/vereditos/` (Brasil) e `/en/verdicts/` (casos internacionais). A série «Casa legal à lupa» está só em `/vereditos/`. O botão «Site oficial» de cada operador usa o campo `officialUrl` em `src/data/casa-legal.ts`. Essas páginas não usam links de afiliado.

## Contacto

O email público está em `src/data/site.ts`, no campo `contactEmail`.

## Links de afiliado

Os destinos de Portugal estão em `src/data/entities.ts`. Os destinos do Brasil estão em `src/data/br-entities.ts`. Os destinos da página global estão em `src/data/global-entities.ts`.

1. Abra o ficheiro da página correspondente.
2. Encontre a entidade.
3. Cole o link aprovado no campo `affiliateUrl`.
4. Guarde.

Se `affiliateUrl` estiver vazio, o botão usa `officialUrl`. Os links da CMVM, do SRIJ, da CVM, do Banco Central e da SPA devem ficar sem afiliação.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Produção

```bash
npm run build
npm run preview
```
