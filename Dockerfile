FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

FROM deps AS test
COPY . .
RUN npm test

FROM deps
COPY server.js ./
COPY api ./api
COPY public ./public
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION PORT=3000
USER node
EXPOSE 3000
CMD ["node", "server.js"]
