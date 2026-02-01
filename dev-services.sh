#!/usr/bin/env bash
# dev-services.sh - Start development services using Nix (MySQL version)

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
    mkdir -p "${DATA_DIR}/mysql"
    mkdir -p "${DATA_DIR}/redis"
    mkdir -p "${DATA_DIR}/logs"
}

# Start MySQL
start_mysql() {
    print_info "Starting MySQL..."
    
    if [ ! -d "${DATA_DIR}/mysql/mysql" ]; then
        print_info "Initializing MySQL database..."
        mysqld --initialize-insecure \
               --datadir="${DATA_DIR}/mysql" \
               --user=$(whoami) 2>&1 | tee "${DATA_DIR}/logs/mysql-init.log"
    fi
    
    # Start MySQL server
    mysqld --datadir="${DATA_DIR}/mysql" \
           --socket="${DATA_DIR}/mysql/mysql.sock" \
           --pid-file="${DATA_DIR}/mysql/mysql.pid" \
           --port=3306 \
           --bind-address=127.0.0.1 \
           --skip-networking=0 \
           --user=$(whoami) \
           > "${DATA_DIR}/logs/mysql.log" 2>&1 &
    
    # Wait for MySQL to be ready
    print_info "Waiting for MySQL to start..."
    for i in {1..30}; do
        if mysql --socket="${DATA_DIR}/mysql/mysql.sock" -u root -e "SELECT 1;" > /dev/null 2>&1; then
            break
        fi
        sleep 1
    done
    
    # Create Laravel database if it doesn't exist
    if ! mysql --socket="${DATA_DIR}/mysql/mysql.sock" -u root -e "USE laravel;" > /dev/null 2>&1; then
        print_info "Creating Laravel database..."
        mysql --socket="${DATA_DIR}/mysql/mysql.sock" -u root -e "CREATE DATABASE laravel CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
    fi
    
    print_success "MySQL is running on port 3306"
    print_info "Socket: ${DATA_DIR}/mysql/mysql.sock"
}

# Start Redis
start_redis() {
    print_info "Starting Redis..."
    
    redis-server --daemonize yes \
                 --port 6379 \
                 --dir "${DATA_DIR}/redis" \
                 --logfile "${DATA_DIR}/logs/redis.log" \
                 --pidfile "${DATA_DIR}/redis/redis.pid"
    
    sleep 1
    print_success "Redis is running on port 6379"
}

# Stop MySQL
stop_mysql() {
    print_info "Stopping MySQL..."
    if [ -f "${DATA_DIR}/mysql/mysql.pid" ]; then
        kill $(cat "${DATA_DIR}/mysql/mysql.pid") 2>/dev/null || true
        sleep 2
        print_success "MySQL stopped"
    else
        print_warn "MySQL is not running"
    fi
}

# Stop Redis
stop_redis() {
    print_info "Stopping Redis..."
    if [ -f "${DATA_DIR}/redis/redis.pid" ]; then
        redis-cli shutdown 2>/dev/null || true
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
    
    # MySQL
    if [ -f "${DATA_DIR}/mysql/mysql.pid" ] && kill -0 $(cat "${DATA_DIR}/mysql/mysql.pid") 2>/dev/null; then
        echo -e "MySQL:      ${GREEN}RUNNING${NC} (port 3306)"
        echo "  Socket: ${DATA_DIR}/mysql/mysql.sock"
        echo "  Data:   ${DATA_DIR}/mysql"
        echo "  Logs:   ${DATA_DIR}/logs/mysql.log"
        echo "  Connect: mysql --socket=${DATA_DIR}/mysql/mysql.sock -u root"
    else
        echo -e "MySQL:      ${RED}STOPPED${NC}"
    fi
    
    echo ""
    
    # Redis
    if redis-cli ping > /dev/null 2>&1; then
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
        mysql)
            if [ -f "${DATA_DIR}/logs/mysql.log" ]; then
                tail -f "${DATA_DIR}/logs/mysql.log"
            else
                print_error "MySQL log file not found"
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
            echo "Available services: mysql, redis"
            ;;
    esac
}

# Main script
case "${1:-}" in
    start)
        setup_dirs
        start_mysql
        start_redis
        echo ""
        check_status
        echo ""
        print_success "All services started!"
        echo ""
        echo "Next steps:"
        echo "  1. Configure .env with these database settings:"
        echo "     DB_CONNECTION=mysql"
        echo "     DB_HOST=127.0.0.1"
        echo "     DB_PORT=3306"
        echo "     DB_DATABASE=laravel"
        echo "     DB_USERNAME=root"
        echo "     DB_PASSWORD="
        echo ""
        echo "  2. Or use socket connection:"
        echo "     DB_CONNECTION=mysql"
        echo "     DB_SOCKET=${DATA_DIR}/mysql/mysql.sock"
        echo "     DB_DATABASE=laravel"
        echo "     DB_USERNAME=root"
        echo "     DB_PASSWORD="
        echo ""
        echo "  3. Run migrations: php artisan migrate"
        echo "  4. Start Laravel: php artisan serve"
        echo ""
        ;;
    stop)
        stop_mysql
        stop_redis
        echo ""
        print_success "All services stopped"
        ;;
    restart)
        stop_mysql
        stop_redis
        sleep 2
        start_mysql
        start_redis
        check_status
        ;;
    status)
        check_status
        ;;
    logs)
        if [ -z "${2:-}" ]; then
            print_error "Please specify a service: mysql or redis"
            exit 1
        fi
        show_logs "$2"
        ;;
    clean)
        print_warn "This will DELETE all data in ${DATA_DIR}"
        read -p "Are you sure? (yes/no): " confirm
        if [ "$confirm" = "yes" ]; then
            stop_mysql
            stop_redis
            rm -rf "${DATA_DIR}"
            print_success "Data cleaned"
        else
            print_info "Cancelled"
        fi
        ;;
    console)
        if [ -f "${DATA_DIR}/mysql/mysql.sock" ]; then
            mysql --socket="${DATA_DIR}/mysql/mysql.sock" -u root
        else
            print_error "MySQL is not running. Start it with: $0 start"
            exit 1
        fi
        ;;
    *)
        echo "Laravel Development Services Manager (Nix + MySQL)"
        echo ""
        echo "Usage: $0 {start|stop|restart|status|logs|console|clean}"
        echo ""
        echo "Commands:"
        echo "  start    - Start all services (MySQL, Redis)"
        echo "  stop     - Stop all services"
        echo "  restart  - Restart all services"
        echo "  status   - Show service status"
        echo "  logs     - Show logs (usage: $0 logs <service>)"
        echo "  console  - Open MySQL console"
        echo "  clean    - Remove all data (WARNING: destructive)"
        echo ""
        exit 1
        ;;
esac
