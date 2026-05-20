.PHONY: test fmt vet dev dev-web build-web install-web lint-web preview-web
.PHONY: test-problem test-phase test-topic test-all build-api dev-api

# Go (run from backend/)
test:
	$(MAKE) -C backend test

fmt:
	$(MAKE) -C backend fmt

vet:
	$(MAKE) -C backend vet

test-problem test-phase test-topic test-all:
	$(MAKE) -C backend $@

# Frontend (run from frontend/)
dev dev-web:
	$(MAKE) -C frontend dev

build-web:
	$(MAKE) -C frontend build

install-web:
	$(MAKE) -C frontend install

lint-web:
	$(MAKE) -C frontend lint

preview-web:
	$(MAKE) -C frontend preview

# API + static (production-style)
build-api:
	cd backend && go build -o ../bin/codearena-api ./cmd/api

dev-api:
	cd backend && go run ./cmd/api
