# =============================================================================
# Multi-stage Dockerfile for Laravel + Inertia/React (PHP 8.3, Nginx, MySQL)
# Optimized for lightweight production deployment on VPS
# =============================================================================

# ---------------------------------------------------------------------------
# Stage 1: Composer — install PHP dependencies
# ---------------------------------------------------------------------------
FROM composer:2 AS composer-builder

WORKDIR /build

# Copy only what composer needs first (better layer caching)
COPY composer.json composer.lock ./
RUN composer install \
    --no-dev \
    --no-scripts \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader \
    --ignore-platform-reqs

# Copy full source for post-install scripts (package:discover, etc.)
COPY . .
RUN composer dump-autoload --optimize --no-dev


# ---------------------------------------------------------------------------
# Stage 2: Node.js — build frontend assets
# Requires PHP because @laravel/vite-plugin-wayfinder calls php artisan
# ---------------------------------------------------------------------------
FROM node:20-alpine AS node-builder

WORKDIR /build

# Install PHP (needed by wayfinder vite plugin during build)
# Note: php83-json is built-in since PHP 8.0; include ctype/session for Laravel bootstrap
RUN apk add --no-cache \
    php83 php83-tokenizer php83-mbstring php83-openssl php83-phar \
    php83-fileinfo php83-dom php83-xml php83-xmlwriter php83-ctype \
    php83-session php83-curl php83-iconv \
    && ln -sf /usr/bin/php83 /usr/bin/php

# Install node deps first (cached unless package files change)
COPY package.json package-lock.json* ./
RUN npm ci --prefer-offline --no-audit

# Copy full application source (artisan + routes needed by wayfinder)
COPY . .
COPY --from=composer-builder /build/vendor ./vendor

# Create a minimal .env so artisan can bootstrap during build
# (the real .env is mounted at runtime, not available during docker build)
RUN echo "APP_KEY=base64:$(head -c 32 /dev/urandom | base64)" > .env

# Build frontend assets
RUN npm run build

# Remove build-time .env (runtime .env is injected via docker-compose)
RUN rm -f .env


# ---------------------------------------------------------------------------
# Stage 3: Production image — PHP-FPM + Nginx + Supervisor (single container)
# ---------------------------------------------------------------------------
FROM php:8.3-fpm-alpine AS production

# Build args for easy version bumps
ARG UID=1000
ARG GID=1000

# Install system dependencies (minimal alpine packages)
RUN apk add --no-cache \
    nginx \
    supervisor \
    curl \
    zip unzip \
    libpng libjpeg-turbo libwebp freetype \
    icu-libs \
    libzip \
    imagemagick \
    libxml2 \
    libxslt \
    oniguruma \
    mysql-client \
    redis \
    && apk add --no-cache --virtual .build-deps \
    $PHPIZE_DEPS \
    libpng-dev libjpeg-turbo-dev libwebp-dev freetype-dev \
    icu-dev \
    libzip-dev \
    imagemagick-dev \
    libxml2-dev \
    libxslt-dev \
    oniguruma-dev \
    linux-headers \
    && docker-php-ext-configure gd \
        --with-freetype --with-jpeg --with-webp \
    && docker-php-ext-install -j$(nproc) \
        bcmath \
        exif \
        gd \
        intl \
        mbstring \
        opcache \
        pdo_mysql \
        soap \
        xsl \
        zip \
        pcntl \
    && pecl install redis imagick \
    && docker-php-ext-enable redis imagick \
    && apk del .build-deps \
    && rm -rf /tmp/pear /var/cache/apk/*

# PHP production config
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
COPY docker/php.ini "$PHP_INI_DIR/conf.d/99-app.ini"

# Nginx config
COPY docker/nginx.conf /etc/nginx/http.d/default.conf
RUN rm -f /etc/nginx/http.d/default.conf.bak

# Supervisor config
COPY docker/supervisord.conf /etc/supervisord.conf

# Create app user
RUN addgroup -g $GID app && adduser -u $UID -G app -D -h /var/www/html app

# Set workdir
WORKDIR /var/www/html

# Copy application code from build stages
COPY --from=composer-builder --chown=app:app /build/vendor ./vendor
COPY --chown=app:app . .
COPY --from=node-builder --chown=app:app /build/public/build ./public/build

# Remove dev files from final image
RUN rm -rf \
    node_modules \
    tests \
    .git \
    .github \
    docker \
    resources/js \
    resources/css \
    flake.nix \
    flake.lock \
    Makefile \
    docker-compose*.yml \
    Dockerfile \
    .dockerignore \
    *.md

# Create required directories and fix permissions
RUN mkdir -p \
    storage/app/public \
    storage/framework/{cache,sessions,testing,views} \
    storage/logs \
    bootstrap/cache \
    database/backups \
    && chown -R app:app storage bootstrap/cache database/backups \
    && chmod -R 775 storage bootstrap/cache

# Copy entrypoint
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Create log dirs for nginx/supervisor
RUN mkdir -p /var/log/nginx /var/log/supervisor /run/nginx \
    && chown -R app:app /var/log/nginx

EXPOSE 80

ENTRYPOINT ["/entrypoint.sh"]
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
