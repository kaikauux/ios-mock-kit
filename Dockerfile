FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM python:3.12-alpine
WORKDIR /srv
COPY --from=build /app/dist ./
ENV PORT=8080
EXPOSE 8080
CMD ["sh", "-c", "python -m http.server ${PORT} --directory /srv"]
