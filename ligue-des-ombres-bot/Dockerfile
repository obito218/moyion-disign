# Image de production du bot. Les statistiques sont dans /app/data : monte un volume dessus.
#   docker build -t ligue-des-ombres-bot .
#   docker run -d --name ligue-des-ombres-bot --restart unless-stopped --env-file .env -v ldo-data:/app/data ligue-des-ombres-bot
FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src
ENV NODE_ENV=production
VOLUME ["/app/data"]
CMD ["node", "src/index.js"]
