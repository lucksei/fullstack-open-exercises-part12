FROM node:22-trixie-slim AS build-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

RUN npm run build

# NOTE: Uncomment to run tests on production
# RUN npm run test 

FROM nginx

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
COPY ./nginx.conf /etc/nginx/nginx.conf