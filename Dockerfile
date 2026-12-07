FROM alpine:latest

WORKDIR /app

COPY .docker-build/app /usr/local/bin/app
COPY public ./public

RUN mkdir -p storage/app storage/framework/cache storage/framework/sessions storage/logs

EXPOSE 8000

CMD ["app", "serve", "--host", "0.0.0.0", "--port", "8000"]
