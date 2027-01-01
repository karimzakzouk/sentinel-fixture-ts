FROM node:22-alpine
WORKDIR /app
ARG GIT_REV=unknown
LABEL org.opencontainers.image.source="https://github.com/karimzakzouk/sentinel-fixture-ts"
LABEL org.opencontainers.image.revision="$GIT_REV"
COPY . .
EXPOSE 8083
ENTRYPOINT ["node", "server.mjs"]
