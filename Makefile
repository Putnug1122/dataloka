# =============================================================================
# Dataloka — Docker deployment helpers
# Usage: make <target>
# =============================================================================

.PHONY: help build up down restart logs shell update deploy \
        db-dump db-import db-seed db-fresh db-shell \
        cache-clear queue-restart

COMPOSE = docker compose
APP     = $(COMPOSE) exec app
MYSQL   = $(COMPOSE) exec mysql
MYSQL_T = $(COMPOSE) exec -T mysql

# Default
help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

# ---------------------------------------------------------------------------
# Lifecycle
# ---------------------------------------------------------------------------

build: ## Build the Docker image (no cache)
	$(COMPOSE) build --no-cache

build-fast: ## Build the Docker image (with cache)
	$(COMPOSE) build

up: ## Start all services
	$(COMPOSE) up -d

down: ## Stop all services
	$(COMPOSE) down

restart: ## Restart all services
	$(COMPOSE) restart

logs: ## Tail logs (all services)
	$(COMPOSE) logs -f --tail=100

logs-app: ## Tail app logs only
	$(COMPOSE) logs -f --tail=100 app

shell: ## Open a shell inside the app container
	$(APP) sh

# ---------------------------------------------------------------------------
# Deployment & Updates
# ---------------------------------------------------------------------------

deploy: ## Full deploy: build + up + migrate
	$(COMPOSE) build
	$(COMPOSE) up -d
	@echo "✅ Deployed. Migrations run automatically on startup."

update: ## Pull latest code, rebuild, and redeploy (zero-downtime-ish)
	git pull
	$(COMPOSE) build
	$(COMPOSE) up -d --force-recreate app
	@echo "✅ Updated and redeployed."

rollback: ## Rollback last migration batch
	$(APP) php artisan migrate:rollback --force

# ---------------------------------------------------------------------------
# Database
# ---------------------------------------------------------------------------

BACKUP_DIR = database/backups
TIMESTAMP  = $(shell date +%Y%m%d_%H%M%S)

db-dump: ## Dump the database to database/backups/
	@mkdir -p $(BACKUP_DIR)
	$(MYSQL_T) sh -c 'mysqldump -u "$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE" --single-transaction --routines --triggers' \
		> $(BACKUP_DIR)/dump_$(TIMESTAMP).sql
	@echo "✅ Dumped to $(BACKUP_DIR)/dump_$(TIMESTAMP).sql"

db-dump-gz: ## Dump the database (gzipped)
	@mkdir -p $(BACKUP_DIR)
	$(MYSQL_T) sh -c 'mysqldump -u "$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE" --single-transaction --routines --triggers' \
		| gzip > $(BACKUP_DIR)/dump_$(TIMESTAMP).sql.gz
	@echo "✅ Dumped to $(BACKUP_DIR)/dump_$(TIMESTAMP).sql.gz"

db-import: ## Import a SQL file: make db-import FILE=database/backups/dump.sql
	@if [ -z "$(FILE)" ]; then echo "Usage: make db-import FILE=path/to/file.sql"; exit 1; fi
	$(MYSQL_T) sh -c 'mysql -u "$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE"' < $(FILE)
	@echo "✅ Imported $(FILE)"

db-import-gz: ## Import a gzipped SQL: make db-import-gz FILE=path/to/dump.sql.gz
	@if [ -z "$(FILE)" ]; then echo "Usage: make db-import-gz FILE=path/to/file.sql.gz"; exit 1; fi
	gunzip -c $(FILE) | $(MYSQL_T) sh -c 'mysql -u "$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE"'
	@echo "✅ Imported $(FILE)"

db-seed: ## Run database seeders
	$(APP) php artisan db:seed --force
	@echo "✅ Seeding complete."

db-fresh: ## Drop all tables + migrate + seed (DESTRUCTIVE)
	@echo "⚠️  This will DESTROY all data. Press Ctrl+C to cancel..."
	@sleep 3
	$(APP) php artisan migrate:fresh --seed --force
	@echo "✅ Fresh database with seeds."

db-shell: ## Open MySQL CLI
	$(MYSQL) sh -c 'mysql -u "$$MYSQL_USER" -p"$$MYSQL_PASSWORD" "$$MYSQL_DATABASE"'

# ---------------------------------------------------------------------------
# Maintenance
# ---------------------------------------------------------------------------

cache-clear: ## Clear all Laravel caches
	$(APP) php artisan optimize:clear

cache-warm: ## Rebuild all caches
	$(APP) php artisan optimize

queue-restart: ## Restart queue workers
	$(APP) php artisan queue:restart

migrate: ## Run pending migrations
	$(APP) php artisan migrate --force

tinker: ## Open Laravel tinker
	$(APP) php artisan tinker
