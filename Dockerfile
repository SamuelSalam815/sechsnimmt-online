FROM node:26-trixie-slim AS base
WORKDIR /app

# The dev container bind-mounts the repo and runs `npm ci` itself, so this
# stage carries no source and no dependencies.
FROM base AS dev
RUN apt-get update \
  && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*
USER node

FROM base AS build
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY . .
RUN npm run build:node

FROM base AS production-dependencies
COPY package.json package-lock.json .npmrc ./
RUN npm ci --omit=dev

# tsx is a devDependency, and `--omit=dev` also omits a devDependency that the
# install command names. This stage therefore moves tsx to the dependencies of
# its own copy of package.json; production-ts copies the original. The version
# stays the one of package.json and the lockfile.
FROM base AS production-ts-dependencies
COPY package.json package-lock.json .npmrc ./
RUN npm pkg set "dependencies.tsx=$(npm pkg get devDependencies.tsx | tr -d '"')" \
  && npm pkg delete devDependencies.tsx \
  && npm install --omit=dev

FROM base AS production-ts
ENV NODE_ENV=production
COPY package.json tsconfig.json ./
COPY --from=production-ts-dependencies /app/node_modules node_modules
COPY --from=build /app/dist/client dist/client
COPY src/server src/server
COPY src/engine src/engine
USER node
EXPOSE 3000
# The tsx command runs the server in a child process of its own. Node loads tsx
# as a hook instead, so that the resource usage holds one process, as in
# production-js.
CMD ["node", "--import", "tsx", "src/server/main.ts"]

FROM base AS production-js
ENV NODE_ENV=production
COPY package.json ./
COPY --from=production-dependencies /app/node_modules node_modules
COPY --from=build /app/dist dist
USER node
EXPOSE 3000
# Node runs as PID 1 instead of `npm run start:node`, so that it receives the
# stop signal and the resource usage holds no npm process.
CMD ["node", "--conditions=compiled", "dist/server/server/main.js"]
