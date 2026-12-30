FROM node:22-alpine
WORKDIR /app
ENV npm_config_fetch_retries=5 npm_config_fetch_timeout=600000
COPY backend/package*.json ./
RUN npm ci --omit=dev
COPY backend/server.js ./
COPY src/data ./src/data
USER node
EXPOSE 5000
CMD ["node", "server.js"]
