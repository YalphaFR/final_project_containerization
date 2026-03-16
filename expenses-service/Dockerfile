# 1. Using Node 20 as your friend did for consistency
FROM node:20-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy dependencies first
COPY package*.json ./

# 4. Install production dependencies only
RUN npm install --production

# 5. Copy the source code
COPY src ./src

# 6. Run as a non-root user 
USER 1001

# 7. Expose your API port
EXPOSE 3000

# 8. HEALTHCHECK
HEALTHCHECK --interval=30s --timeout=5s \
  CMD wget -qO- http://localhost:3000/health || exit 1

# 9. Start the server
CMD ["node", "src/server.js"]