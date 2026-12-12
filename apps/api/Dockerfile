# syntax=docker/dockerfile:1
FROM node:20-alpine AS base
# openssl: o Prisma procura libssl em /lib e /lib64, mas no Alpine ela vive em
# /usr/lib. Sem o CLI para consultar, ele assume openssl-1.1.x e carrega um
# query engine que não existe na imagem.
RUN apk add --no-cache openssl
RUN corepack enable && corepack prepare pnpm@9 --activate
WORKDIR /repo

FROM base AS builder
COPY package.json pnpm-lock.yaml* pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/package.json
RUN pnpm install --filter api... --frozen-lockfile || pnpm install --filter api...
COPY apps/api apps/api
RUN pnpm --filter api exec prisma generate
RUN pnpm --filter api build

FROM base AS runner
ENV NODE_ENV=production
WORKDIR /repo
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder /repo/apps/api/package.json apps/api/package.json
COPY --from=builder /repo/apps/api/node_modules apps/api/node_modules
COPY --from=builder /repo/node_modules node_modules
COPY --from=builder /repo/apps/api/dist apps/api/dist
COPY --from=builder /repo/apps/api/prisma apps/api/prisma
# tsconfig: o seed roda via ts-node no boot e precisa dele em runtime.
COPY --from=builder /repo/apps/api/tsconfig.json apps/api/tsconfig.json
COPY --from=builder /repo/apps/api/docker-entrypoint.sh apps/api/docker-entrypoint.sh
RUN chmod +x apps/api/docker-entrypoint.sh && chown -R app:app /repo

WORKDIR /repo/apps/api
USER app
EXPOSE 4000
ENTRYPOINT ["./docker-entrypoint.sh"]
