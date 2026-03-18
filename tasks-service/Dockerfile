FROM --platform=linux/amd64 node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 8002
# Pas de build ici, on lance directement le serveur
CMD ["node", "src/server.js"]