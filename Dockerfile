# Step 1: build the React app
FROM node:22-alpine AS build
WORKDIR /app
ENV npm_config_fetch_retries=5 npm_config_fetch_timeout=600000
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
ENV VITE_API_BASE_URL=http://localhost:8088
RUN npx vite build --base=/

# Step 2: serve it with nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
