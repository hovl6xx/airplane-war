package handler

import (
	"encoding/json"
	"net/http"
)

type scoreRequest struct {
	Score int `json:"score"`
}

type scoreResponse struct {
	Accepted bool `json:"accepted"`
}

func SubmitScore() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
			return
		}

		var req scoreRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			http.Error(w, "invalid json", http.StatusBadRequest)
			return
		}

		if req.Score < 0 || req.Score > 1_000_000 {
			http.Error(w, "score out of range", http.StatusBadRequest)
			return
		}

		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(scoreResponse{Accepted: true})
	}
}
