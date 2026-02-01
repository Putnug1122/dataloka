#!/usr/bin/env bash
# phpmyadmin-serve.sh - Start phpMyAdmin development server

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DATA_DIR="${SCRIPT_DIR}/.devdata"
PMA_DIR="${SCRIPT_DIR}/.devdata/phpmyadmin"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if MySQL is running
check_mysql() {
    if [ ! -f "${DATA_DIR}/mysql/mysql.pid" ]; then
        print_error "MySQL is not running!"
        echo "Start it with: ./dev-services.sh start"
        exit 1
    fi
}

# Setup phpMyAdmin
setup_phpmyadmin() {
    mkdir -p "${PMA_DIR}"
    
    # Find phpMyAdmin path from Nix
    PMA_SOURCE=$(nix-build --no-out-link '<nixpkgs>' -A phpmyadmin 2>/dev/null || echo "")
    
    if [ -z "$PMA_SOURCE" ]; then
        print_error "phpMyAdmin not found in Nix environment"
        echo "Make sure you're in nix-shell or nix develop"
        exit 1
    fi
    
    # Create symlink if it doesn't exist
    if [ ! -L "${PMA_DIR}/phpmyadmin" ]; then
        print_info "Setting up phpMyAdmin..."
        ln -sf "${PMA_SOURCE}/share/phpmyadmin" "${PMA_DIR}/phpmyadmin"
    fi
    
    # Create config file
    cat > "${PMA_DIR}/config.inc.php" << 'EOF'
<?php
/**
 * phpMyAdmin configuration for Laravel development
 */

// Blowfish secret for cookie authentication
$cfg['blowfish_secret'] = 'laravel-nix-dev-secret-key-32chars!!';

// Server configuration
$i = 0;
$i++;
$cfg['Servers'][$i]['auth_type'] = 'cookie';
$cfg['Servers'][$i]['host'] = '127.0.0.1';
$cfg['Servers'][$i]['port'] = '3306';
$cfg['Servers'][$i]['compress'] = false;
$cfg['Servers'][$i]['AllowNoPassword'] = true;

// Use socket if available
$socket = getenv('MYSQL_UNIX_PORT');
if ($socket && file_exists($socket)) {
    $cfg['Servers'][$i]['socket'] = $socket;
    $cfg['Servers'][$i]['host'] = 'localhost';
}

// Directories for saving/uploading files
$cfg['UploadDir'] = '';
$cfg['SaveDir'] = '';

// Default language
$cfg['DefaultLang'] = 'en';

// Disable version check
$cfg['VersionCheck'] = false;

// Theme
$cfg['ThemeDefault'] = 'pmahomme';

// Hide some databases
$cfg['Servers'][$i]['hide_db'] = '^(information_schema|performance_schema|mysql|sys)$';
EOF
    
    print_success "phpMyAdmin configured"
}

# Start phpMyAdmin server
start_server() {
    local PORT=${1:-8080}
    
    print_info "Starting phpMyAdmin on http://localhost:${PORT}"
    echo ""
    echo "MySQL Connection:"
    echo "  • Server: 127.0.0.1:3306"
    echo "  • Username: root"
    echo "  • Password: (leave empty)"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    
    cd "${PMA_DIR}/phpmyadmin"
    MYSQL_UNIX_PORT="${DATA_DIR}/mysql/mysql.sock" \
    php -S "localhost:${PORT}" -t . -c "${PMA_DIR}/config.inc.php"
}

# Main script
case "${1:-}" in
    start)
        check_mysql
        setup_phpmyadmin
        start_server "${2:-8080}"
        ;;
    setup)
        setup_phpmyadmin
        print_success "Setup complete"
        ;;
    *)
        echo "phpMyAdmin Server for Laravel Development"
        echo ""
        echo "Usage: $0 {start|setup} [port]"
        echo ""
        echo "Commands:"
        echo "  start [port]  - Start phpMyAdmin server (default port: 8080)"
        echo "  setup         - Setup phpMyAdmin without starting"
        echo ""
        echo "Examples:"
        echo "  $0 start       # Start on port 8080"
        echo "  $0 start 9000  # Start on port 9000"
        echo ""
        exit 1
        ;;
esac