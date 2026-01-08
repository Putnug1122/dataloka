#!/usr/bin/env bash
# dev-services.sh - Start development services using Nix

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="${SCRIPT_DIR}/.devdata"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

print_info() {
  echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
  echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warn() {
  echo -e "${YELLOW}[WARN]${NC} $1"
}

print_error() {
  echo -e "${RED}[ERROR]${NC} $1"
}

# Create data directories
setup_dirs() {
  mkdir -p "${DATA_DIR}/postgres"
  # mkdir -p "${DATA_DIR}/postgres/socket"
  mkdir -p "${DATA_DIR}/redis"
  mkdir -p "${DATA_DIR}/logs"
}

start_postgres() {
  print_info "Starting PostgreSQL..."

  # Check if PostgreSQL is already initialized by looking for PG_VERSION file
  if [ ! -f "${DATA_DIR}/postgres/PG_VERSION" ]; then
    # If directory exists but is not properly initialized, clean it up completely
    if [ -d "${DATA_DIR}/postgres" ]; then
      print_warn "PostgreSQL data directory exists but is not initialized. Cleaning up..."
      # Nuke the entire directory to ensure initdb gets a clean slate
      rm -rf "${DATA_DIR}/postgres"
      mkdir -p "${DATA_DIR}/postgres"
    fi
    
    print_info "Initializing PostgreSQL database..."
    # Set locale for initdb - use C locale to avoid locale issues in Nix
    export LC_ALL=C
    initdb -D "${DATA_DIR}/postgres" -U postgres --locale=C --encoding=UTF8
  fi

  # Create socket directory (This is the correct place to do it)
  mkdir -p "${DATA_DIR}/postgres/socket"

  # Start PostgreSQL with custom socket directory
  pg_ctl -D "${DATA_DIR}/postgres" \
    -l "${DATA_DIR}/logs/postgres.log" \
    -o "-k ${DATA_DIR}/postgres/socket" \
    start

  # Wait for PostgreSQL to be ready
  sleep 2

  # Create database and user if they don't exist
  if ! psql -U postgres -h "${DATA_DIR}/postgres/socket" -lqt | cut -d \| -f 1 | grep -qw laravel; then
    print_info "Creating Laravel database..."
    createdb -U postgres -h "${DATA_DIR}/postgres/socket" laravel
  fi

  print_success "PostgreSQL is running on port 5432"
  print_info "Socket location: ${DATA_DIR}/postgres/socket"
}

# Start Redis
start_redis() {
  print_info "Starting Redis..."

  # Ensure Redis directory exists and is writable
  mkdir -p "${DATA_DIR}/redis"
  chmod 755 "${DATA_DIR}/redis"

  redis-server --daemonize yes \
    --port 6379 \
    --dir "${DATA_DIR}/redis" \
    --logfile "${DATA_DIR}/logs/redis.log" \
    --pidfile "${DATA_DIR}/redis/redis.pid" \
    --bind 127.0.0.1 \
    --protected-mode yes

  # Wait for Redis to start
  sleep 1

  # Check if Redis actually started
  if redis-cli ping >/dev/null 2>&1; then
    print_success "Redis is running on port 6379"
  else
    print_error "Redis failed to start. Check ${DATA_DIR}/logs/redis.log for details"
    if [ -f "${DATA_DIR}/logs/redis.log" ]; then
      echo ""
      echo "Last 10 lines of Redis log:"
      tail -10 "${DATA_DIR}/logs/redis.log"
    fi
    return 1
  fi
}

# Stop PostgreSQL
stop_postgres() {
  print_info "Stopping PostgreSQL..."
  if [ -f "${DATA_DIR}/postgres/postmaster.pid" ]; then
    pg_ctl -D "${DATA_DIR}/postgres" stop
    print_success "PostgreSQL stopped"
  else
    print_warn "PostgreSQL is not running"
  fi
}

# Stop Redis
stop_redis() {
  print_info "Stopping Redis..."
  if [ -f "${DATA_DIR}/redis/redis.pid" ]; then
    redis-cli shutdown
    print_success "Redis stopped"
  else
    print_warn "Redis is not running"
  fi
}

# Check service status
check_status() {
  echo ""
  echo "=== Service Status ==="
  echo ""

  # PostgreSQL
  if [ -f "${DATA_DIR}/postgres/postmaster.pid" ] && pg_ctl -D "${DATA_DIR}/postgres" status >/dev/null 2>&1; then
    echo -e "PostgreSQL: ${GREEN}RUNNING${NC} (port 5432)"
    echo "  Data: ${DATA_DIR}/postgres"
    echo "  Logs: ${DATA_DIR}/logs/postgres.log"
  else
    echo -e "PostgreSQL: ${RED}STOPPED${NC}"
  fi

  echo ""

  # Redis
  if redis-cli ping >/dev/null 2>&1; then
    echo -e "Redis:      ${GREEN}RUNNING${NC} (port 6379)"
    echo "  Data: ${DATA_DIR}/redis"
    echo "  Logs: ${DATA_DIR}/logs/redis.log"
  else
    echo -e "Redis:      ${RED}STOPPED${NC}"
  fi

  echo ""
}

# Show logs
show_logs() {
  local service=$1

  case $service in
  postgres | postgresql)
    if [ -f "${DATA_DIR}/logs/postgres.log" ]; then
      tail -f "${DATA_DIR}/logs/postgres.log"
    else
      print_error "PostgreSQL log file not found"
    fi
    ;;
  redis)
    if [ -f "${DATA_DIR}/logs/redis.log" ]; then
      tail -f "${DATA_DIR}/logs/redis.log"
    else
      print_error "Redis log file not found"
    fi
    ;;
  *)
    print_error "Unknown service: $service"
    echo "Available services: postgres, redis"
    ;;
  esac
}

# Main script
case "${1:-}" in
start)
  setup_dirs
  start_postgres
  start_redis
  echo ""
  check_status
  echo ""
  print_success "All services started!"
  echo ""
  echo "Next steps:"
  echo "  1. Configure .env with these database settings:"
  echo "     DB_CONNECTION=pgsql"
  echo "     DB_HOST=${DATA_DIR}/postgres/socket"
  echo "     DB_PORT=5432"
  echo "     DB_DATABASE=laravel"
  echo "     DB_USERNAME=postgres"
  echo ""
  echo "     Note: Using Unix socket for better performance."
  echo "     Alternatively, you can use DB_HOST=127.0.0.1 for TCP connection."
  echo ""
  echo "  2. Run migrations: php artisan migrate"
  echo "  3. Start Laravel: php artisan serve"
  echo ""
  ;;
stop)
  stop_postgres
  stop_redis
  echo ""
  print_success "All services stopped"
  ;;
restart)
  stop_postgres
  stop_redis
  sleep 2
  start_postgres
  start_redis
  check_status
  ;;
status)
  check_status
  ;;
logs)
  if [ -z "${2:-}" ]; then
    print_error "Please specify a service: postgres or redis"
    exit 1
  fi
  show_logs "$2"
  ;;
clean)
  print_warn "This will DELETE all data in ${DATA_DIR}"
  read -p "Are you sure? (yes/no): " confirm
  if [ "$confirm" = "yes" ]; then
    stop_postgres
    stop_redis
    rm -rf "${DATA_DIR}"
    print_success "Data cleaned"
  else
    print_info "Cancelled"
  fi
  ;;
*)
  echo "Laravel Development Services Manager (Nix)"
  echo ""
  echo "Usage: $0 {start|stop|restart|status|logs|clean}"
  echo ""
  echo "Commands:"
  echo "  start    - Start all services (PostgreSQL, Redis)"
  echo "  stop     - Stop all services"
  echo "  restart  - Restart all services"
  echo "  status   - Show service status"
  echo "  logs     - Show logs (usage: $0 logs <service>)"
  echo "  clean    - Remove all data (WARNING: destructive)"
  echo ""
  exit 1
  ;;
esac
