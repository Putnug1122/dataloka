# shell.nix - Development environment (alternative to flakes)

{ pkgs ? import <nixpkgs> {} }:

let
  php = pkgs.php83.buildEnv {
    extensions = ({ enabled, all }: enabled ++ (with all; [
      # Essential Laravel extensions
      bcmath
      ctype
      curl
      dom
      fileinfo
      filter
      mbstring
      openssl
      pdo
      pdo_pgsql
      pgsql
      session
      tokenizer
      xml
      
      # Recommended extensions
      gd
      intl
      opcache
      zip
      redis
      
      # Additional extensions
      exif
      iconv
      imagick
      soap
      xsl
    ]));
    
    extraConfig = ''
      memory_limit = 512M
      upload_max_filesize = 50M
      post_max_size = 50M
      max_execution_time = 300
      
      # Development settings
      display_errors = On
      display_startup_errors = On
      error_reporting = E_ALL
      
      # OPcache for development
      opcache.enable=1
      opcache.revalidate_freq=0
      opcache.validate_timestamps=1
    '';
  };

in pkgs.mkShell {
  buildInputs = with pkgs; [
    # PHP and Composer
    php
    phpPackages.composer
    
    # Node.js for frontend assets
    nodejs_20
    nodePackages.npm
    
    # Database
    postgresql_15
    
    # Web server
    nginx
    
    # Cache/Queue
    redis
    
    # Development tools
    git
    curl
    wget
    jq
    
    # Optional: Database GUI tools
    # dbeaver
    # pgcli
  ];

  shellHook = ''
    echo "╔══════════════════════════════════════════════════════════╗"
    echo "║       Laravel Development Environment (Nix)             ║"
    echo "╚══════════════════════════════════════════════════════════╝"
    echo ""
    echo "📦 Installed packages:"
    echo "   • PHP $(php -v | head -n 1 | cut -d' ' -f2)"
    echo "   • Composer $(composer --version --no-ansi | cut -d' ' -f3)"
    echo "   • Node.js $(node --version)"
    echo "   • PostgreSQL $(psql --version | cut -d' ' -f3)"
    echo "   • Nginx $(nginx -v 2>&1 | cut -d'/' -f2)"
    echo "   • Redis $(redis-server --version | cut -d'=' -f2 | cut -d' ' -f1)"
    echo ""
    echo "🔧 PHP Extensions enabled:"
    php -m | grep -E '^(bcmath|curl|gd|intl|mbstring|opcache|pdo_pgsql|redis|zip)$' | sed 's/^/   • /'
    echo ""
    echo "🚀 Quick start commands:"
    echo "   composer install          # Install PHP dependencies"
    echo "   npm install              # Install Node dependencies"
    echo "   cp .env.example .env     # Create environment file"
    echo "   php artisan key:generate # Generate application key"
    echo "   php artisan migrate      # Run database migrations"
    echo "   php artisan serve        # Start development server"
    echo ""
    echo "📚 Database setup (PostgreSQL):"
    echo "   initdb -D ./pgdata       # Initialize database cluster"
    echo "   pg_ctl -D ./pgdata start # Start PostgreSQL"
    echo "   createdb laravel         # Create database"
    echo ""
  '';

  # Environment variables
  COMPOSER_MEMORY_LIMIT = "-1";
  PGDATA = "./pgdata";
}
