FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY src ./src

USER 1001

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s \
 CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "src/server.js"]