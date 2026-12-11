FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM node:22-bookworm-slim AS runner

WORKDIR /app

COPY --chown=node:node --from=build /app/.next/standalone ./

COPY --chown=node:node --from=build /app/.next/static ./.next/static

ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

USER node

CMD ["node", "server.js"]
