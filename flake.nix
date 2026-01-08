{
  description = "Production Laravel application with PostgreSQL";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-24.05";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        
        # PHP with all Laravel-required extensions
        php = pkgs.php83.buildEnv {
          extensions = ({ enabled, all }: 
            # Start with default enabled extensions but remove duplicates
            let
              defaults = enabled;
              additional = with all; [
                # Core extensions for Laravel (excluding ones in 'enabled')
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
                # xml is already in enabled, don't duplicate
                
                # Recommended extensions
                gd
                intl
                opcache
                zip
                redis
                
                # Additional useful extensions
                exif
                # iconv is built-in to PHP, no separate extension needed
                imagick
                soap
                xsl
              ];
            in
              defaults ++ additional
          );
          extraConfig = ''
            memory_limit = 512M
            upload_max_filesize = 50M
            post_max_size = 50M
            max_execution_time = 300
            
            # OPcache settings for production
            opcache.enable=1
            opcache.memory_consumption=256
            opcache.interned_strings_buffer=16
            opcache.max_accelerated_files=10000
            opcache.validate_timestamps=0
            opcache.save_comments=1
            opcache.fast_shutdown=1
          '';
        };

        # Composer using the same PHP version
        composer = pkgs.php83Packages.composer;

        # Node.js for asset compilation (Vite/Mix)
        nodejs = pkgs.nodejs_20;

      in
      {
        # Development shell
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            php
            composer
            nodejs
            nodePackages.npm
            postgresql_15
            nginx
            redis
            
            # Useful development tools
            git
            curl
            wget
            jq
          ];

          shellHook = ''
            # Make composer global bin available
            export PATH="$HOME/.config/composer/vendor/bin:$PATH"
            export PGHOST="$PWD/.devdata/postgres/socket"
            
            # Install Laravel installer if not present
            if ! command -v laravel &> /dev/null; then
              echo "📦 Installing Laravel installer..."
              composer global require laravel/installer --quiet 2>/dev/null || true
            fi
            
            echo "Laravel Development Environment"
            echo "PHP version: $(php -v | head -n 1)"
            echo "Composer version: $(composer --version)"
            echo "Node version: $(node --version)"
            echo "PostgreSQL client: $(psql --version)"
            if command -v laravel &> /dev/null; then
              echo "Laravel installer: $(laravel --version 2>/dev/null | head -n1 || echo 'installed')"
            fi
            echo ""
            echo "Create new project: laravel new my-app"
            echo "Or run 'php artisan serve' to start the development server"
          '';
        };

        # NixOS module for production deployment
        nixosModules.laravel = { config, lib, pkgs, ... }: 
          with lib;
          let
            cfg = config.services.laravel;
          in {
            options.services.laravel = {
              enable = mkEnableOption "Laravel application";

              domain = mkOption {
                type = types.str;
                example = "example.com";
                description = "Domain name for the Laravel application";
              };

              dataDir = mkOption {
                type = types.path;
                default = "/var/www/laravel";
                description = "Directory containing the Laravel application";
              };

              user = mkOption {
                type = types.str;
                default = "laravel";
                description = "User account under which Laravel runs";
              };

              group = mkOption {
                type = types.str;
                default = "laravel";
                description = "Group under which Laravel runs";
              };

              database = {
                name = mkOption {
                  type = types.str;
                  default = "laravel";
                  description = "PostgreSQL database name";
                };

                user = mkOption {
                  type = types.str;
                  default = "laravel";
                  description = "PostgreSQL user";
                };

                createLocally = mkOption {
                  type = types.bool;
                  default = true;
                  description = "Whether to create the database locally";
                };
              };

              phpPackage = mkOption {
                type = types.package;
                default = php;
                description = "PHP package to use";
              };
            };

            config = mkIf cfg.enable {
              # Create user and group
              users.users.${cfg.user} = {
                isSystemUser = true;
                group = cfg.group;
                home = cfg.dataDir;
                createHome = true;
              };

              users.groups.${cfg.group} = {};

              # PostgreSQL setup
              services.postgresql = {
                enable = true;
                ensureDatabases = mkIf cfg.database.createLocally [ cfg.database.name ];
                ensureUsers = mkIf cfg.database.createLocally [{
                  name = cfg.database.user;
                  ensureDBOwnership = true;
                }];
              };

              # Redis for cache/queue
              services.redis.servers."laravel" = {
                enable = true;
                port = 6379;
                bind = "127.0.0.1";
              };

              # PHP-FPM configuration
              services.phpfpm.pools.laravel = {
                user = cfg.user;
                group = cfg.group;
                phpPackage = cfg.phpPackage;
                
                settings = {
                  "listen.owner" = config.services.nginx.user;
                  "listen.group" = config.services.nginx.group;
                  "pm" = "dynamic";
                  "pm.max_children" = 50;
                  "pm.start_servers" = 10;
                  "pm.min_spare_servers" = 5;
                  "pm.max_spare_servers" = 20;
                  "pm.max_requests" = 500;
                  
                  # Environment variables for Laravel
                  "env[PATH]" = lib.makeBinPath [ pkgs.php ];
                  "php_admin_value[error_log]" = "/var/log/phpfpm/laravel-error.log";
                  "php_admin_flag[log_errors]" = "on";
                  "LANG" = "en_US.UTF-8";
                  "LC_ALL" = "en_US.UTF-8";
                };
              };

              # Nginx configuration
              services.nginx = {
                enable = true;
                
                recommendedGzipSettings = true;
                recommendedOptimisation = true;
                recommendedProxySettings = true;
                recommendedTlsSettings = true;

                virtualHosts.${cfg.domain} = {
                  root = "${cfg.dataDir}/public";
                  
                  locations = {
                    "/" = {
                      index = "index.php";
                      tryFiles = "$uri $uri/ /index.php?$query_string";
                    };

                    "~ \\.php$" = {
                      extraConfig = ''
                        fastcgi_pass unix:${config.services.phpfpm.pools.laravel.socket};
                        fastcgi_index index.php;
                        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
                        include ${pkgs.nginx}/conf/fastcgi_params;
                        include ${pkgs.nginx}/conf/fastcgi.conf;
                        
                        fastcgi_intercept_errors off;
                        fastcgi_buffer_size 16k;
                        fastcgi_buffers 4 16k;
                        fastcgi_connect_timeout 300;
                        fastcgi_send_timeout 300;
                        fastcgi_read_timeout 300;
                      '';
                    };

                    "~ /\\.(?!well-known)" = {
                      extraConfig = "deny all;";
                    };
                  };

                  extraConfig = ''
                    add_header X-Frame-Options "SAMEORIGIN";
                    add_header X-Content-Type-Options "nosniff";
                    add_header X-XSS-Protection "1; mode=block";
                    
                    charset utf-8;
                    
                    location = /favicon.ico { access_log off; log_not_found off; }
                    location = /robots.txt  { access_log off; log_not_found off; }
                    
                    error_page 404 /index.php;
                  '';
                };
              };

              # Systemd service for Laravel queue worker
              systemd.services.laravel-queue = {
                description = "Laravel Queue Worker";
                after = [ "postgresql.service" "redis-laravel.service" ];
                wantedBy = [ "multi-user.target" ];

                serviceConfig = {
                  Type = "simple";
                  User = cfg.user;
                  Group = cfg.group;
                  Restart = "always";
                  RestartSec = 3;
                  WorkingDirectory = cfg.dataDir;
                  ExecStart = "${cfg.phpPackage}/bin/php ${cfg.dataDir}/artisan queue:work --sleep=3 --tries=3 --max-time=3600";
                };
              };

              # Systemd timer for Laravel scheduler
              systemd.timers.laravel-scheduler = {
                description = "Laravel Task Scheduler";
                wantedBy = [ "timers.target" ];
                timerConfig = {
                  OnCalendar = "*:0/1";
                  Unit = "laravel-scheduler.service";
                };
              };

              systemd.services.laravel-scheduler = {
                description = "Laravel Task Scheduler";
                serviceConfig = {
                  Type = "oneshot";
                  User = cfg.user;
                  Group = cfg.group;
                  WorkingDirectory = cfg.dataDir;
                  ExecStart = "${cfg.phpPackage}/bin/php ${cfg.dataDir}/artisan schedule:run";
                };
              };
            };
          };

        # Packages
        packages.default = pkgs.stdenv.mkDerivation {
          name = "laravel-app";
          src = builtins.path {
            path = ./.;
            name = "laravel-app-source";
            filter = path: type:
              # Exclude .devdata directory and its contents
              let
                baseName = baseNameOf path;
              in
                baseName != ".devdata" &&
                baseName != "node_modules" &&
                baseName != ".git";
          };
          
          buildInputs = [ php composer nodejs ];
          
          buildPhase = ''
            export HOME=$TMPDIR
            composer install --no-dev --optimize-autoloader --no-interaction
            npm ci
            npm run build
          '';
          
          installPhase = ''
            mkdir -p $out
            cp -r * $out/
            
            # Set proper permissions
            chmod -R 755 $out
            chmod -R 775 $out/storage $out/bootstrap/cache
          '';
        };
      }
    );
}
