FROM node:22-trixie-slim

WORKDIR /usr/src/app

COPY --chown=node:node . .

ENV DEBUG=playground:*

RUN npm install 
# && npm install --global cross-env express

USER node

CMD ["npm", "run", "dev", "--", "--host"]