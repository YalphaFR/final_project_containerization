FROM nginx:1.25.4-alpine

COPY nginx.conf /etc/nginx/nginx.conf

USER nginx

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -q --spider http://localhost/ || exit 1
