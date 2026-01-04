FROM node:18-bullseye-slim

WORKDIR /usr/src/app

COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi

COPY . .

RUN mkdir -p ./logs && chown -R node:node ./logs

USER node

EXPOSE 8080

CMD ["npm", "start"]
