from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import book_routes, member_routes, loan_routes, search_routes, user_routes, booking_routes
from app.services.elastic_service import create_index
from app.services.user_service import create_default_admin

app = FastAPI(
    title="📚 Sistem Perpustakaan Digital",
    description="API untuk manajemen buku, anggota, dan peminjaman dengan fitur pencarian Elasticsearch",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    await create_index()
    await create_default_admin()
    print("Server siap! Elasticsearch index sudah terbuat.")

# Daftarkan semua router
app.include_router(book_routes.router)
app.include_router(member_routes.router)
app.include_router(loan_routes.router)
app.include_router(search_routes.router)
app.include_router(user_routes.router)
app.include_router(booking_routes.router)

@app.get("/", tags=["Root"])
def root():
    return {
        "message": "Selamat datang di Sistem Perpustakaan Digital 📚",
        "docs": "Buka /docs untuk dokumentasi API lengkap"
    }
