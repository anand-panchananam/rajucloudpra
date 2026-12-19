# Stage 1: Build phase
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Stage 2: Production runtime phase
FROM node:20-alpine AS final
WORKDIR /app

# Copy dependencies and application source
COPY package*.json ./
RUN npm install --omit=dev

COPY --from=build /app/index.js ./index.js

ENV PORT=8080
EXPOSE 8080

# Run as non-root user for security
USER node

CMD ["node", "index.js"]
