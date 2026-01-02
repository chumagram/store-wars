FROM node:18-bullseye-slim

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

RUN mkdir -p ./logs && chown -R node:node ./logs

USER node

EXPOSE 8080

CMD ["npm", "start"]

