# --- Build stage ---
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# --- Production stage ---
FROM nginx:1.27-alpine
WORKDIR /usr/share/nginx/html

COPY --from=build /app/dist .

# Replace global nginx.conf
COPY nginx-global.conf /etc/nginx/nginx.conf

# Replace site config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Fix permissions for non-root user
RUN mkdir -p /var/cache/nginx && \
    chown -R nginx:nginx /var/cache/nginx && \
    mkdir -p /run/nginx && \
    chown -R nginx:nginx /run/nginx

USER nginx

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost/ || exit 1
