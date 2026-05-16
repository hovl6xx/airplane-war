package main

import (
	"embed"
	"io/fs"
	"log"
	"net/http"
	"os"

	"airplane-war/handler"
)

//go:embed static/*
var staticFiles embed.FS

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8000"
	}

	mux := http.NewServeMux()

	// API routes
	mux.HandleFunc("GET /api/health", handler.HealthCheck())
	mux.HandleFunc("POST /api/score", handler.SubmitScore())

	// Serve embedded static files (production)
	staticFS, err := fs.Sub(staticFiles, "static")
	if err != nil {
		log.Printf("static files not embedded (dev mode): %v", err)
	} else {
		fileServer := http.FileServer(http.FS(staticFS))
		mux.Handle("GET /", fileServer)
	}

	log.Printf("airplane-war server starting on :%s", port)
	if err := http.ListenAndServe(":"+port, corsMiddleware(mux)); err != nil {
		log.Fatalf("server failed: %v", err)
	}
}
