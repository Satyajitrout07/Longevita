FROM node:22-alpine AS frontend-build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

COPY .env.docker .env

EXPOSE 3000

CMD ["npm","run","dev","--","--host","0.0.0.0"]