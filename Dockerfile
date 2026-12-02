FROM node:26-alpine AS builder

WORKDIR /app

# Installa pnpm
RUN npm install -g pnpm

# Copia manifest e lockfile
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Installa dipendenze
RUN pnpm install --frozen-lockfile

# Copia il progetto
COPY . .

# Build Nuxt
RUN pnpm build


# Production
FROM node:26-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY --from=builder /app/.output ./.output

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
