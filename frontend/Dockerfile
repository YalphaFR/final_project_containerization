FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5173
# On lance Vite en mode dev, accessible depuis l'extérieur
CMD ["npm", "run", "dev", "--", "--host"]