# Bilene Hub

Website do Bilene Hub — alojamentos e experiências na Praia do Bilene, Gaza, Moçambique.

## Stack

- Next.js 16 (App Router) e TypeScript
- Tailwind CSS, shadcn/ui e Lucide Icons
- Framer Motion
- `next/image` e `next/font` (Playfair Display e Plus Jakarta Sans)

## Comandos

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Variáveis de ambiente

Crie `.env.local` para definir a origem canónica em produção:

```bash
NEXT_PUBLIC_SITE_URL=https://www.exemplo.com
```

Esta variável é usada por `metadataBase`, `sitemap.xml` e `robots.txt`. Localmente, o fallback é `http://localhost:3000`.

## Estrutura

```text
design-stitch/       Exports Stitch de referência (não alterar)
public/images/       Imagens locais organizadas por hero, accommodations e activities
src/app/             Rotas, metadata, sitemap, robots e páginas de erro
src/components/      Layout global, secções e componentes por domínio
src/config/          Configuração centralizada do site
src/data/            Dados de acomodações e actividades
src/lib/             Utilitários de reservas e formatação
```

## SEO e rotas

- `/`, `/acomodacoes` e `/actividades` possuem metadata específica e OpenGraph.
- `sitemap.xml` inclui apenas estas rotas canónicas. Estados de filtro e selecção por query string não são conteúdo indexável distinto.
- `robots.txt` permite a indexação pública.

## TODOs para confirmação do cliente

- Confirmar preços, disponibilidade e condições comerciais antes da publicação.
- Substituir imagens secundárias provisórias do Refúgio Tropical e da Villa Duna.
- Confirmar número de casas de banho, comodidades e descrição final de cada casa.
- Confirmar horários, limites de participantes e preços finais das experiências.
- Definir domínio de produção em `NEXT_PUBLIC_SITE_URL`.
