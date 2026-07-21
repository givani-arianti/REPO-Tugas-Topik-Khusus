from fastapi import APIRouter
from app.services.elastic_service import search_books
from typing import Optional

router = APIRouter(prefix="/search", tags=["🔍 Pencarian"])

@router.get("/books", summary="Cari buku dengan Elasticsearch")
async def cari_buku(q: str, genre: Optional[str] = None):
    """
    Cari buku berdasarkan keyword.
    - **q**: kata kunci pencarian (judul / penulis / deskripsi)
    - **genre**: filter genre (opsional), contoh: fiksi, sains, novel
    """
    results = await search_books(query=q, genre=genre)
    return {
        "keyword": q,
        "genre_filter": genre,
        "total": len(results),
        "results": results
    }
