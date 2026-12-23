# RedeProtege

Plataforma pública de informação e orientação sobre violência doméstica e familiar (Lei nº 11.340/2006 — Lei Maria
da Penha), com um painel administrativo para gestão do conteúdo. Importado de um protótipo do Claude Design
(`RedeProtege.dc.html`) e implementado como aplicação completa: front-end, API, banco de dados e infraestrutura de
deploy.

## Arquitetura

```
apps/
  web/    Next.js (App Router) — portal público em "/" e painel admin em "/admin/*"
  api/    NestJS + Prisma + PostgreSQL — API interna, nunca exposta à internet
```

- **Portal público** (`apps/web/src/app/(public)`): sem cadastro, sem login, sem coleta de dados pessoais. Inclui
  o botão "Sair do site" (saída rápida), que troca a página instantaneamente para um site de clima disfarçado
  (`/tempo`) sem depender de rede.
- **Painel admin** (`apps/web/src/app/admin`): protegido por `middleware.ts` + verificação server-side redundante.
  CRUD de conteúdo com fluxo rascunho → publicado (papéis `EDITOR` rascunha, `ADMIN` publica).
- **API** (`apps/api`): nunca é exposta publicamente, nem em produção — só `apps/web` fala com ela, pela rede
  interna do Docker. O navegador nunca faz requisições diretas à API; tudo passa pelo BFF em
  `apps/web/src/app/api/*`.

Veja o plano completo de arquitetura, o checklist de segurança e as decisões de modelagem em
`~/.claude/plans/rustling-wishing-allen.md` (gerado durante o planejamento desta implementação).

## Como rodar localmente

### 1. Variáveis de ambiente

```bash
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Gere um `JWT_SECRET` forte (`openssl rand -base64 48`) e use o **mesmo valor** em `.env` e em
`apps/api/.env`/`apps/web/.env`. Defina `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` — essas são as credenciais do
usuário admin criado pelo seed.

### 2. Com Docker (recomendado)

```bash
echo "127.0.0.1 redeprotege.local" | sudo tee -a /etc/hosts
pnpm docker:up
```

O `docker-entrypoint.sh` da API roda `prisma migrate deploy` e, em dev (`RUN_SEED_ON_BOOT=true`), popula o banco
automaticamente. Acesse:
- Portal público: http://redeprotege.local
- Painel admin: http://redeprotege.local/admin/login

### 3. Sem Docker

```bash
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev   # roda api (porta 4000) e web (porta 3000) juntos
```

Nesse modo, ajuste `INTERNAL_API_URL=http://localhost:4000` em `apps/web/.env`.

## Identidade visual

Segue o canvas "RedeProtege — Identidade visual" (Claude Design): símbolo de escudo formado por uma rede de
pessoas conectadas, paleta **Ameixa** `#2E1A47`, **Violeta** `#6B3FA0`, **Lilás** `#C9B3E6`, **Lavanda**
`#F5F0FA` e **Âmbar** `#F2B544`.

- Tokens: `apps/web/src/styles/tokens.css` (paleta `--rp-*` e tokens semânticos).
- Padrões do portal: `apps/web/src/styles/brand.css` (prefixo `rp-`); kit admin em `components.css` (`ci-`).
- Marca: `apps/web/src/components/brand/` — `Logo`/`BrandSymbol`, ícones (traço 1,75 px, grade 24 px) e
  ilustrações de seção.
- Favicon (`icon.svg`) e capa de compartilhamento (`opengraph-image.tsx`) ficam em `(public)/` e `admin/`,
  **nunca** no layout raiz: a página disfarce `/tempo` não pode exibir nenhum traço da marca.

### Fontes

**Bricolage Grotesque** (títulos) e **Atkinson Hyperlegible** (texto), via `next/font/google`. O Next baixa os
arquivos durante o `next build` e os serve do próprio domínio, então a CSP `font-src 'self'` continua valendo
e nenhuma requisição vai ao Google em runtime. O build precisa de acesso à internet para baixá-las.

## Notícias e tarja "Amapá agora"

- **Notícias próprias** (`/noticias`): o painel tem a seção *Notícias*, com imagem de capa. Editores criam
  rascunhos, e só administradores publicam (rota `/publish`; o `status` não é aceito no corpo da criação).
- **Imagens**: enviadas em *Notícias → Imagem de capa* e guardadas no Postgres (`media_assets`). Todo upload é
  **reprocessado com `sharp`**: o formato é detectado pelo conteúdo, a imagem é redimensionada (até 1600 px),
  convertida para WebP e **perde todos os metadados EXIF, inclusive GPS**, para não expor a localização de vítimas
  ou de quem fotografou. São servidas pelo próprio domínio em `/media/<id>`, com cache imutável.
- **Tarja automática**: a API coleta manchetes de feeds RSS (por padrão, buscas do Google News sobre violência
  contra a mulher no Amapá) e só guarda as que citam o tema **e** o Amapá ou um município do estado (manchete ou
  veículo). Fica apenas manchete, link, veículo e data, sem texto integral nem imagem de terceiros. A moderação
  fica em *Manchetes automáticas*, que permite ocultar, mostrar, excluir ou coletar na hora.

| Variável | Padrão | Efeito |
|---|---|---|
| `NEWS_FEED_ENABLED` | `true` | Liga/desliga a coleta |
| `NEWS_FEED_INTERVAL_MINUTES` | `30` | Intervalo entre coletas (mínimo 5) |
| `NEWS_FEED_AUTO_PUBLISH` | `true` | `false` = manchetes novas entram ocultas e aguardam aprovação |
| `NEWS_FEED_URLS` | — | Feeds RSS próprios (separados por vírgula), substituindo os padrões |

A tarja tem botão de pausa e de fechar, pausa com mouse/foco e respeita `prefers-reduced-motion` (WCAG 2.2.2).
Nada é gravado no navegador: fechada, ela reaparece ao recarregar.

## Dados de exemplo (seed)

O seed (`apps/api/prisma/seed.ts`) recria o conteúdo de demonstração do protótipo original: os 6 tipos de
violência do art. 7º da Lei Maria da Penha, 4 direitos, 5 perguntas frequentes, os 3 telefones úteis (190/180/100),
2 guias de serviço, 6 situações do quiz e 7 organizações de exemplo em Macapá/AP e Belém/PA.

**Atenção**: as organizações entram como **rascunho** e não aparecem no portal. Só a DEAM traz dados da página
oficial da Polícia Civil do Amapá; as demais são fictícias. Confirme endereço, telefone e horário com cada órgão,
informe a fonte e publique pelo painel. A migração `2_content_review` aplica a mesma regra a bancos já semeados,
sem alterar registros editados pela equipe.

Regras de publicação: o `status` só muda pelas rotas `/publish` e `/unpublish` (papel `ADMIN`), e nenhum conteúdo,
exceto notícias, é publicado sem fonte. Um `EDITOR` ainda pode alterar o texto de um item já publicado.

## Segurança

- API interna nunca exposta (nem porta publicada, nem rota no Traefik em produção).
- Sessão admin em cookie `httpOnly` + `Secure` (prod) + `SameSite=Strict`; JWT assinado pela API, verificado
  localmente pelo middleware do Next e novamente pela própria API a cada chamada.
- Senhas com `argon2id`; rate limiting no login; trilha de auditoria (`AuditLog`) em toda mutação administrativa.
- CSP restrita a `'self'`, sem fontes/scripts/CDNs de terceiros.
- Nenhuma resposta do quiz "Isso é violência?" é enviada ao servidor — o estado vive só no navegador.
