package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()

	mux.HandleFunc("GET /api/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]string{
			"status":  "ok",
			"service": "code-arena",
		})
	})

	dist := os.Getenv("STATIC_DIR")
	if dist == "" {
		dist = filepath.Join("..", "..", "frontend", "dist")
	}
	if info, err := os.Stat(dist); err == nil && info.IsDir() {
		dist, _ = filepath.Abs(dist)
		fileServer := http.FileServer(http.Dir(dist))
		mux.Handle("GET /", spaHandler(dist, fileServer))
		log.Printf("serving static files from %s", dist)
	}

	addr := ":" + port
	log.Printf("Code Arena API listening on %s", addr)
	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatal(err)
	}
}

func spaHandler(dist string, fileServer http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if strings.HasPrefix(r.URL.Path, "/api/") {
			http.NotFound(w, r)
			return
		}

		path := filepath.Join(dist, filepath.Clean("/"+r.URL.Path))
		if info, err := os.Stat(path); err == nil && !info.IsDir() {
			fileServer.ServeHTTP(w, r)
			return
		}

		http.ServeFile(w, r, filepath.Join(dist, "index.html"))
	})
}
