# Multi-stage Dockerfile for LocalClaw Gateway Service
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY packages/gateway/package*.json ./packages/gateway/
COPY packages/skills/package*.json ./packages/skills/
COPY packages/models/package*.json ./packages/models/
COPY packages/types/package*.json ./packages/types/

# Install dependencies
RUN npm ci

# Copy source code
COPY packages/gateway ./packages/gateway
COPY packages/skills ./packages/skills
COPY packages/models ./packages/models
COPY packages/types ./packages/types

# Build packages
RUN npm run build -- --filter=@localclaw/*

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S localclaw && \
    adduser -S -u 1001 -G localclaw localclaw

# Copy built packages
COPY --from=builder --chown=localclaw:localclaw /app/packages/gateway/dist ./packages/gateway/dist
COPY --from=builder --chown=localclaw:localclaw /app/packages/skills/dist ./packages/skills/dist
COPY --from=builder --chown=localclaw:localclaw /app/packages/models/dist ./packages/models/dist
COPY --from=builder --chown=localclaw:localclaw /app/packages/types/dist ./packages/types/dist
COPY --from=builder --chown=localclaw:localclaw /app/node_modules ./node_modules
COPY --from=builder --chown=localclaw:localclaw /app/package*.json ./

# Switch to non-root user
USER localclaw

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start the application
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "packages/gateway/dist/index.js"]
