FROM node:20-trixie-slim AS build-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

ARG VITE_BACKEND_URL
ENV VITE_BACKEND_URL=${VITE_BACKEND_URL}

RUN npm run build

RUN npm run test

FROM nginx

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html

