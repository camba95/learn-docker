FROM node:24-alpine3.22

WORKDIR /app

COPY package.json .

ARG NODE_ENV
RUN if [ "$NODE_ENV" = "production" ]; \
      then npm install --only=production; \
      else npm install; \
    fi

COPY . .

ENV PORT=3000
EXPOSE $PORT

CMD ["node", "src/index.js"]
