FROM node:22-bookworm-slim
COPY --from=python:3.11-slim /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
RUN npm install -g @openai/codex@0.180.0 --no-audit --no-fund
USER node
RUN mkdir -m 700 /home/node/.codex
WORKDIR /work
ENTRYPOINT ["codex"]
