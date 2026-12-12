# Deploy Portainer — RedeProtege

A VPS já tem Traefik e Portainer. O Traefik atende os hosts `*.judify.com.br` na rede `judify-network`, com o resolver `letsencryptresolver`. O RedeProtege entra nesse mesmo Traefik, em `redeprotege.org`.

Não suba outro Traefik: as portas 80 e 443 já estão ocupadas.

## Imagens

Publicadas em `linux/amd64` e `linux/arm64`:

- `michaelsoliveira/redeprotege_api:v0.1.0`
- `michaelsoliveira/redeprotege_web:v0.1.0`

A imagem web foi construída com `NEXT_PUBLIC_APP_URL=https://redeprotege.org`. Esse valor entra no build. Se o domínio mudar, reconstrua a imagem web.

## DNS

`redeprotege.org` já aponta para o IP da VPS.

`www.redeprotege.org` ainda não tem registro DNS. Não coloque `www` no roteador antes disso: o Let's Encrypt falha o certificado se um dos nomes não apontar para a VPS.

## Stack no Portainer

1. Confirme a rede do Traefik:
   ```bash
   docker network ls | grep judify-network
   ```
2. Stacks → Add stack → Name: `redeprotege`
3. Cole `deploy/portainer/redeprotege-stack.portainer.yml`
4. Environment variables:
   ```env
   IMAGE_TAG=v0.1.0
   DOMAIN=redeprotege.org
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=
   POSTGRES_DB=redeprotege
   JWT_SECRET=
   RUN_SEED_ON_BOOT=true
   SEED_ADMIN_NAME=Administrador RedeProtege
   SEED_ADMIN_EMAIL=
   SEED_ADMIN_PASSWORD=
   ```
   Gere `JWT_SECRET` e `POSTGRES_PASSWORD` novos. Não reutilize senha de desenvolvimento.
5. Deploy the stack.
6. Depois que a API subir e o seed rodar, volte `RUN_SEED_ON_BOOT=false` e atualize o stack.

## Conferência

```bash
curl -I https://redeprotege.org
```

O certificado deve ser de `redeprotege.org`, emitido pelo Let's Encrypt. O portal fica em `/` e o painel em `/admin/login`.
