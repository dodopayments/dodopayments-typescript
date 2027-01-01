# Dockerfile for Dodo Payments MCP Server
#
# This Dockerfile builds a Docker image for the MCP Server.
#
# To build the image locally:
#   docker build -f packages/mcp-server/Dockerfile -t dodopayments/mcp:local .
#
# To run the image:
#   docker run -i dodopayments/mcp:local [OPTIONS]
#
# Common options:
#   --tool=<name>              Include specific tools
#   --resource=<name>          Include tools for specific resources
#   --operation=read|write     Filter by operation type
#   --client=<type>            Set client compatibility (e.g., claude, cursor)
#   --transport=<type>         Set transport type (stdio or http)
#   --host=<address>           Address to listen on with http transport
#
# For a full list of options:
#   docker run -i dodopayments/mcp:local --help
#
# Note: The MCP server uses stdio transport by default. Docker's -i flag
# enables interactive mode, allowing the container to communicate over stdin/stdout.
#
# With http transport, the server listens on 127.0.0.1 by default, which a published
# port cannot reach. So also set --host:
#   docker run -p 127.0.0.1:3000:3000 dodopayments/mcp:local --transport=http --host=0.0.0.0

# Build stage. It runs on the platform of the host, because its output is the same for each platform
FROM --platform=$BUILDPLATFORM node:24-alpine AS builder

# Enable corepack to use pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Install bash for build script
RUN apk add --no-cache bash openssl

# Set working directory
WORKDIR /build

# Copy entire repository
COPY . .

# Set CI environment variable so pnpm install runs without prompts
ENV CI=true

# Install all dependencies and build everything
RUN pnpm install --frozen-lockfile && \
    pnpm build

# Keep only what the server needs at runtime
RUN rm -rf node_modules packages/mcp-server/node_modules && \
    pnpm install --frozen-lockfile --prod --ignore-scripts && \
    mkdir -p /app/packages/mcp-server && \
    mv package.json node_modules dist /app && \
    (cd packages/mcp-server && mv package.json node_modules dist /app/packages/mcp-server)

FROM denoland/deno:alpine-2.9.10

# Install node and npm
RUN apk add --no-cache nodejs npm

ENV LD_LIBRARY_PATH=/usr/lib:/usr/local/lib

# Let Deno find its glibc libraries without LD_LIBRARY_PATH too. With http transport,
# the sandbox gets only PATH, HOME and DENO_DIR from the environment.
RUN ln -s /usr/local/lib "/usr/lib/$(uname -m)-linux-gnu"

# Add non-root user
RUN addgroup -g 1001 -S nodejs && adduser -S nodejs -u 1001

# Set working directory
WORKDIR /app

# Copy the build results, preserving directory structure
COPY --from=builder --chown=nodejs:nodejs /app .

# Change ownership to nodejs user
RUN chown nodejs:nodejs /app && chown -R nodejs:nodejs /deno-dir

# Switch to non-root user
USER nodejs

# The MCP server uses stdio transport by default
# No exposed ports needed for stdio communication

# Set the entrypoint to the MCP server
ENTRYPOINT ["node", "packages/mcp-server/dist/index.js"]

# Allow passing arguments to the MCP server
CMD []
