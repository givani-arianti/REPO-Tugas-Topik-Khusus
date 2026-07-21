from fastapi import APIRouter, HTTPException
from app.models.book import BookCreate, BookUpdate
from app.services import book_service

router = APIRouter(prefix="/books", tags=["📚 Buku"])

@router.post("/", summary="Tambah buku baru")
async def create_book(book: BookCreate):
    book_id = await book_service.create_book(book.dict())
    return {"message": "Buku berhasil ditambahkan", "id": book_id}

@router.get("/", summary="Lihat semua buku")
async def get_all_books():
    return await book_service.get_all_books()

@router.get("/{book_id}", summary="Detail buku")
async def get_book(book_id: str):
    book = await book_service.get_book(book_id)
    if not book:
        raise HTTPException(status_code=404, detail="Buku tidak ditemukan")
    return book

@router.put("/{book_id}", summary="Update data buku")
async def update_book(book_id: str, book: BookUpdate):
    updated = await book_service.update_book(book_id, book.dict())
    if not updated:
        raise HTTPException(status_code=404, detail="Buku tidak ditemukan")
    return updated

@router.delete("/{book_id}", summary="Hapus buku")
async def delete_book(book_id: str):
    await book_service.delete_book(book_id)
    return {"message": "Buku berhasil dihapus"}
