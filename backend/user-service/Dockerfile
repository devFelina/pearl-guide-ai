FROM node:20-alpine AS build
WORKDIR /repo

COPY package.json package-lock.json* ./
COPY tsconfig.base.json ./
COPY shared/types/package.json shared/types/
COPY backend/user-service/package.json backend/user-service/
RUN npm install

COPY shared/types shared/types
COPY backend/user-service backend/user-service
RUN npm run build -w shared/types
RUN npm run build -w @pearl-guide/user-service

FROM node:20-alpine AS runtime
WORKDIR /app

COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/shared/types/dist ./shared/types/dist
COPY --from=build /repo/shared/types/package.json ./shared/types/package.json
COPY --from=build /repo/backend/user-service/dist ./dist
COPY --from=build /repo/backend/user-service/package.json ./package.json

EXPOSE 3001
CMD ["node", "dist/index.js"]
