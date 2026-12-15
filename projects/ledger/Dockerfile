FROM node:22.16.0-slim
WORKDIR /app
COPY ledger.mjs server.mjs index.html ./
RUN mkdir /data && chown node:node /data
USER node
ENV HOST=0.0.0.0 PORT=3000 LEDGER_DB=/data/ledger.sqlite
EXPOSE 3000
CMD ["node","server.mjs"]
