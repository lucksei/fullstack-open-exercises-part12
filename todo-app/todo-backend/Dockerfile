FROM node:20-trixie-slim

WORKDIR /usr/src/app

COPY --chown=node:node . .

ENV DEBUG=playground:*


RUN npm ci --omit=dev

USER node

CMD ["npm", "start"]
