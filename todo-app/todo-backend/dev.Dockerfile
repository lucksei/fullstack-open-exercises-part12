FROM node:20-trixie-slim

WORKDIR /usr/src/app

COPY --chown=node:node . .

ENV DEBUG=playground:*

RUN npm install

USER node

CMD ["npm", "run", "dev", "--", "--host"]