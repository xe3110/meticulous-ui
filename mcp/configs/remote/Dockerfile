FROM node:24-alpine
# Pin a version for repeatable deployments: --build-arg VERSION=x.y.z
ARG VERSION=latest
RUN npm install --global --omit=peer meticulous-ui@$VERSION
USER node
ENV PORT=3333
EXPOSE 3333
HEALTHCHECK CMD wget -qO- http://127.0.0.1:$PORT/health || exit 1
CMD ["meticulous-ui", "mcp", "--http", "--host", "0.0.0.0"]
