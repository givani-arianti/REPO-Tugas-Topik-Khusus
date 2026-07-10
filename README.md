# 📝 Todo App — Golang + Redis

Aplikasi Todo sederhana menggunakan **Golang** sebagai backend dan **Redis** sebagai database.

---

## 📦 Struktur Project

```
redis-todoapp/
├── main.go        ← Backend API (Golang)
├── index.html     ← Frontend (HTML + JS)
├── go.mod         ← Dependency Golang
└── README.md      ← Panduan ini
```

---

## ⚙️ Cara Menjalankan

### 1. Pastikan Redis sudah berjalan (di Ubuntu/WSL)
```bash
sudo service redis-server start
```

### 2. Install dependency Golang
Buka terminal di VSCode (Ctrl+`) lalu jalankan:
```bash
go mod tidy
```

### 3. Jalankan server
```bash
go run main.go
```
Server akan berjalan di: http://localhost:8080

### 4. Buka frontend
Buka file `index.html` di browser kamu.

---

## 📌 API Endpoints

| Method | Endpoint       | Fungsi                  |
|--------|----------------|-------------------------|
| GET    | /todos         | Ambil semua todo        |
| POST   | /todos         | Tambah todo baru        |
| PUT    | /todos/{id}    | Toggle selesai/belum    |
| DELETE | /todos/{id}    | Hapus todo              |

---

## 📍 Contoh Penggunaan API (cURL)

```bash
# Tambah todo
curl -X POST http://localhost:8080/todos \
  -H "Content-Type: application/json" \
  -d '{"judul": "Belajar Redis"}'

# Lihat semua todo
curl http://localhost:8080/todos

# Toggle selesai (ID: 1)
curl -X PUT http://localhost:8080/todos/1

# Hapus todo (ID: 1)
curl -X DELETE http://localhost:8080/todos/1
```
