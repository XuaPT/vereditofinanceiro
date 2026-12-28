# Veredito Financeiro

Hub público, em português europeu, com corretoras reguladas na UE/CMVM, as 18 marcas ativas licenciadas pelo SRIJ e ferramentas oficiais de verificação.

## Contacto

O email público está em `src/data/site.ts`, no campo `contactEmail`.

## Links de afiliado

Todos os destinos estão em `src/data/entities.ts`.

1. Abra esse ficheiro.
2. Encontre a entidade.
3. Cole o link aprovado no campo `affiliateUrl`.
4. Guarde.

Se `affiliateUrl` estiver vazio, o botão usa `officialUrl`. Os links da CMVM e do SRIJ devem ficar sem afiliação.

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
