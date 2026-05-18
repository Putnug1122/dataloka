#!/bin/sh
set -e

echo "==> Starting Dataloka..."

# Wait for MySQL to be ready (using actual DB credentials)
if [ -n "$DB_HOST" ]; then
    echo "==> Waiting for MySQL at $DB_HOST:${DB_PORT:-3306}..."
    timeout=60
    while ! php -r "
        try {
            new PDO(
                'mysql:host=${DB_HOST};port=${DB_PORT:-3306};dbname=${DB_DATABASE}',
                '${DB_USERNAME}',
                '${DB_PASSWORD}',
                [PDO::ATTR_TIMEOUT => 3]
            );
            exit(0);
        } catch (Exception \$e) {
            exit(1);
        }
    " 2>/dev/null; do
        timeout=$((timeout - 1))
        if [ $timeout -le 0 ]; then
            echo "ERROR: MySQL did not become ready in time"
            exit 1
        fi
        sleep 1
    done
    echo "==> MySQL is ready."
fi

cd /var/www/html

# Create .env from container environment (Laravel requires this file to exist)
echo "==> Writing .env from environment..."
cat > .env <<EOF
APP_NAME=${APP_NAME:-Dataloka}
APP_ENV=${APP_ENV:-production}
APP_DEBUG=${APP_DEBUG:-false}
APP_URL=${APP_URL:-http://localhost}
APP_KEY=${APP_KEY:-}

DB_CONNECTION=${DB_CONNECTION:-mysql}
DB_HOST=${DB_HOST:-mysql}
DB_PORT=${DB_PORT:-3306}
DB_DATABASE=${DB_DATABASE:-dataloka}
DB_USERNAME=${DB_USERNAME:-dataloka}
DB_PASSWORD=${DB_PASSWORD:-secret}

REDIS_HOST=${REDIS_HOST:-redis}
REDIS_PORT=${REDIS_PORT:-6379}

CACHE_STORE=${CACHE_STORE:-redis}
SESSION_DRIVER=${SESSION_DRIVER:-redis}
QUEUE_CONNECTION=${QUEUE_CONNECTION:-redis}

INERTIA_SSR_ENABLED=${INERTIA_SSR_ENABLED:-true}
INERTIA_SSR_URL=${INERTIA_SSR_URL:-http://127.0.0.1:13714}
EOF
chown app:app .env

# Generate key if not set or invalid (must start with "base64:" and be long enough)
case "$APP_KEY" in
    base64:?????????*) ;; # valid — at least base64: + 9 chars
    *)
        echo "==> Generating application key..."
        php artisan key:generate --force
        # Export the generated key so config:cache picks it up
        export APP_KEY=$(grep '^APP_KEY=' .env | cut -d '=' -f2-)
        echo "==> APP_KEY set to: $APP_KEY"
        ;;
esac

# Cache config/routes/views for performance
echo "==> Caching configuration..."
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache

# Storage link
php artisan storage:link 2>/dev/null || true

# Run migrations (safe for production — will not destroy data)
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    echo "==> Running migrations..."
    php artisan migrate --force --no-interaction
fi

# Seed only if explicitly requested (e.g., first deploy)
if [ "${RUN_SEEDER:-false}" = "true" ]; then
    echo "==> Running database seeder..."
    php artisan db:seed --force --no-interaction
fi

# Import SQL dump if provided (e.g., mount a .sql file)
if [ -n "$IMPORT_SQL_FILE" ] && [ -f "$IMPORT_SQL_FILE" ]; then
    echo "==> Importing SQL dump: $IMPORT_SQL_FILE"
    mysql -h "$DB_HOST" -P "${DB_PORT:-3306}" -u "$DB_USERNAME" -p"$DB_PASSWORD" "$DB_DATABASE" < "$IMPORT_SQL_FILE"
    echo "==> SQL import complete."
fi

echo "==> Application ready. Starting services..."
exec "$@"
