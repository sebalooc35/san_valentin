# ---------- Build stage ----------
FROM oven/bun:1.1.30-alpine AS build
WORKDIR /app

# Copia manifests primero para cache
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# Copia el resto y build
COPY . .
RUN bun run build

# ---------- Runtime stage ----------
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

