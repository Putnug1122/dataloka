# Laravel Development Environment with Nix

A complete Laravel development setup using Nix flakes with PostgreSQL and Redis.

## Quick Start

### 1. Initial Setup

```bash
# Enter Nix development shell (with direnv)
direnv allow

# Or manually
nix develop

# Make the script executable
chmod +x dev-services.sh
```

### 2. Start Services

```bash
./dev-services.sh start
```

This will start:
- PostgreSQL on port 5432
- Redis on port 6379

### 3. Configure Laravel

Update your `.env` file:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=laravel
DB_USERNAME=postgres
DB_PASSWORD=

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

**Note:** You can also use Unix socket for PostgreSQL for better performance:
```env
DB_HOST=/path/to/your/project/.devdata/postgres/socket
```

### 4. Run Migrations

```bash
php artisan migrate
```

### 5. Start Laravel

```bash
php artisan serve
```

## Service Management

### Available Commands

```bash
./dev-services.sh start      # Start all services
./dev-services.sh stop       # Stop all services
./dev-services.sh restart    # Restart all services
./dev-services.sh status     # Check service status
./dev-services.sh logs redis # View Redis logs
./dev-services.sh logs postgres # View PostgreSQL logs
./dev-services.sh clean      # Remove all data (destructive!)
```

### Check Service Status

```bash
./dev-services.sh status
```

## Troubleshooting

### Nix Flake Error: "unsupported type"

If you get an error like:
```
error: file '.devdata/postgres/socket/.s.PGSQL.5432' has an unsupported type
```

**Solution:**
1. The `.devdata` directory should be excluded from git (already in `.gitignore`)
2. Exit and re-enter the Nix shell:
   ```bash
   exit
   direnv allow
   # or
   nix develop
   ```

The updated `flake.nix` now explicitly excludes `.devdata` from evaluation.

### Redis Stops Immediately

**Check the logs:**
```bash
./dev-services.sh logs redis
```

**Common causes:**
1. Port 6379 already in use
2. Permission issues with data directory

**Solutions:**
```bash
# Check if another Redis is running
ps aux | grep redis

# Kill existing Redis
pkill redis-server

# Clean and restart
./dev-services.sh clean
./dev-services.sh start
```

### PostgreSQL Connection Issues

**Using Unix Socket (recommended):**
```bash
# Test connection
psql -U postgres -h .devdata/postgres/socket -d laravel

# Laravel .env
DB_HOST=/full/path/to/project/.devdata/postgres/socket
```

**Using TCP:**
```bash
# Test connection
psql -U postgres -h 127.0.0.1 -d laravel

# Laravel .env
DB_HOST=127.0.0.1
```

### Port Already in Use

**PostgreSQL (5432):**
```bash
# Find process using port
lsof -i :5432

# Stop the process
./dev-services.sh stop
```

**Redis (6379):**
```bash
# Find process using port
lsof -i :6379

# Kill if needed
pkill redis-server
```

### Clean Start

If services are acting weird:
```bash
# This will DELETE all data
./dev-services.sh clean

# Start fresh
./dev-services.sh start
```

## Directory Structure

```
.
├── .devdata/              # Development data (git ignored)
│   ├── postgres/          # PostgreSQL data
│   │   └── socket/        # Unix socket files
│   ├── redis/             # Redis data
│   └── logs/              # Service logs
├── dev-services.sh        # Service management script
├── flake.nix             # Nix development environment
└── .envrc                # direnv configuration
```

## What's Included

### PHP Extensions
- Core: bcmath, ctype, curl, dom, fileinfo, filter, mbstring, openssl, pdo, session, tokenizer, xml
- Database: pdo_pgsql, pgsql, redis
- Utilities: gd, intl, opcache, zip, exif, imagick, soap, xsl

### Development Tools
- PHP 8.3
- Composer
- Node.js 20
- PostgreSQL 15
- Redis
- Nginx

### Production Deployment

The flake includes a NixOS module for production deployment. See `flake.nix` for the full configuration.

## Additional Notes

### Locale Issues

If you encounter locale errors, the script uses `LC_ALL=C` to ensure compatibility across different systems.

### Performance

- Unix sockets are faster than TCP for local connections
- The default PostgreSQL configuration is optimized for development
- For production, adjust the NixOS module settings in `flake.nix`

## Support

For issues with:
- Laravel: https://laravel.com/docs
- Nix: https://nixos.org/manual/nix/stable/
- PostgreSQL: https://www.postgresql.org/docs/
- Redis: https://redis.io/docs/

## License

This development environment setup is provided as-is for use with your Laravel projects.
