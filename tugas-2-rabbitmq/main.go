package main

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/redis/go-redis/v9"
)

var ctx = context.Background()
var rdb *redis.Client

type Todo struct {
	ID        int    `json:"id"`
	Judul     string `json:"judul"`
	Selesai   bool   `json:"selesai"`
	Dibuat    string `json:"dibuat"`
}

func connectRedis() {
	rdb = redis.NewClient(&redis.Options{
		Addr: "localhost:6379",
	})
	_, err := rdb.Ping(ctx).Result()
	if err != nil {
		panic("❌ Gagal konek Redis: " + err.Error())
	}
	fmt.Println("✅ Redis terhubung!")
}

func getNextID() int {
	id, _ := rdb.Incr(ctx, "todo:next_id").Result()
	return int(id)
}

func getAllTodos() []Todo {
	keys, _ := rdb.Keys(ctx, "todo:item:*").Result()
	var todos []Todo
	for _, key := range keys {
		val, err := rdb.Get(ctx, key).Result()
		if err != nil {
			continue
		}
		var t Todo
		if err := json.Unmarshal([]byte(val), &t); err == nil {
			todos = append(todos, t)
		}
	}
	return todos
}

func jsonResponse(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func handleTodos(w http.ResponseWriter, r *http.Request) {
	if r.Method == "OPTIONS" {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		w.WriteHeader(200)
		return
	}

	switch r.Method {
	case "GET":
		todos := getAllTodos()
		if todos == nil {
			todos = []Todo{}
		}
		jsonResponse(w, 200, map[string]interface{}{"status": "ok", "data": todos})

	case "POST":
		var t Todo
		if err := json.NewDecoder(r.Body).Decode(&t); err != nil {
			jsonResponse(w, 400, map[string]string{"error": "Format JSON salah"})
			return
		}
		if strings.TrimSpace(t.Judul) == "" {
			jsonResponse(w, 400, map[string]string{"error": "Judul tidak boleh kosong"})
			return
		}
		t.ID = getNextID()
		t.Selesai = false
		t.Dibuat = time.Now().Format("02/01/2006 15:04")

		data, _ := json.Marshal(t)
		rdb.Set(ctx, fmt.Sprintf("todo:item:%d", t.ID), string(data), 0)
		jsonResponse(w, 201, map[string]interface{}{"status": "ok", "data": t})
	}
}

func handleTodoByID(w http.ResponseWriter, r *http.Request) {
	if r.Method == "OPTIONS" {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		w.WriteHeader(200)
		return
	}

	parts := strings.Split(r.URL.Path, "/")
	id, err := strconv.Atoi(parts[len(parts)-1])
	if err != nil {
		jsonResponse(w, 400, map[string]string{"error": "ID tidak valid"})
		return
	}
	key := fmt.Sprintf("todo:item:%d", id)

	switch r.Method {
	case "PUT":
		val, err := rdb.Get(ctx, key).Result()
		if err != nil {
			jsonResponse(w, 404, map[string]string{"error": "Todo tidak ditemukan"})
			return
		}
		var t Todo
		json.Unmarshal([]byte(val), &t)
		t.Selesai = !t.Selesai
		data, _ := json.Marshal(t)
		rdb.Set(ctx, key, string(data), 0)
		jsonResponse(w, 200, map[string]interface{}{"status": "ok", "data": t})

	case "DELETE":
		deleted, _ := rdb.Del(ctx, key).Result()
		if deleted == 0 {
			jsonResponse(w, 404, map[string]string{"error": "Todo tidak ditemukan"})
			return
		}
		jsonResponse(w, 200, map[string]string{"status": "ok", "pesan": "Todo berhasil dihapus"})
	}
}

func main() {
	connectRedis()

	http.HandleFunc("/todos", handleTodos)
	http.HandleFunc("/todos/", handleTodoByID)

	fmt.Println("🚀 Server berjalan di http://localhost:8080")
	fmt.Println("📋 Endpoint:")
	fmt.Println("   GET    /todos       → lihat semua todo")
	fmt.Println("   POST   /todos       → tambah todo baru")
	fmt.Println("   PUT    /todos/{id}  → toggle selesai/belum")
	fmt.Println("   DELETE /todos/{id}  → hapus todo")

	http.ListenAndServe(":8080", nil)
}
