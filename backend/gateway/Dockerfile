FROM node:20-alpine AS build
WORKDIR /repo

COPY package.json package-lock.json* ./
COPY tsconfig.base.json ./
COPY shared/types/package.json shared/types/
COPY backend/gateway/package.json backend/gateway/
RUN npm install

COPY shared/types shared/types
COPY backend/gateway backend/gateway
RUN npm run build -w shared/types
RUN npm run build -w @pearl-guide/gateway

FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/shared/types/dist ./shared/types/dist
COPY --from=build /repo/shared/types/package.json ./shared/types/package.json
COPY --from=build /repo/backend/gateway/dist ./dist
COPY --from=build /repo/backend/gateway/package.json ./package.json

EXPOSE 3000
CMD ["node", "dist/index.js"]
