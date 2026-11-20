FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./

RUN npm install -g npm@latest
RUN npm install --force

COPY . .
RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN apk update && apk upgrade --no-cache

# копируем только нужное для рантайма
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./

EXPOSE 3000

CMD ["npm", "start"]