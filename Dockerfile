FROM node:20-alpine

RUN apk add --no-cache bash curl git libc6-compat

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

ARG PORT=5000
EXPOSE ${PORT}

CMD ["npx", "nodemon", "--legacy-watch", "--watch", "src", "--watch", "prisma", "--ext", "js,json,ts", "--exec", "node src/server.js"]
