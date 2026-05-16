.PHONY: dev dev-frontend dev-backend build clean

# Start both frontend and backend in dev mode
dev:
	@echo "Starting frontend (Vite) and backend (Go) ..."
	@trap 'kill 0' EXIT; \
		cd frontend && pnpm dev & \
		cd backend && go run . &

# Frontend dev server only
dev-frontend:
	cd frontend && pnpm dev

# Backend dev server only
dev-backend:
	cd backend && go run .

# Production build
build:
	cd frontend && pnpm install && pnpm build
	cd backend && go build -o airplane-war .

# Clean build artifacts
clean:
	rm -rf backend/static
	rm -f backend/airplane-war
	rm -rf frontend/node_modules
