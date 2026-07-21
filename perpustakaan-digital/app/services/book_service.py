from app.config import db
from app.services.elastic_service import index_book, delete_book_index
from bson import ObjectId
from datetime import datetime

collection = db["books"]

def serialize(doc) -> dict:
    """Ubah format MongoDB document jadi dict biasa"""
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

async def create_book(data: dict) -> str:
    data["created_at"] = datetime.utcnow().isoformat()
    result = await collection.insert_one(data)
    book_id = str(result.inserted_id)
    # Hapus _id agar tidak error saat di-serialize oleh Elasticsearch
    es_data = {k: v for k, v in data.items() if k != "_id"}
    await index_book(book_id, es_data)
    return book_id

async def get_all_books() -> list:
    books = await collection.find().to_list(100)
    return [serialize(b) for b in books]

async def get_book(book_id: str) -> dict:
    book = await collection.find_one({"_id": ObjectId(book_id)})
    return serialize(book) if book else None

async def update_book(book_id: str, data: dict) -> dict:
    # Hapus key yang None
    data = {k: v for k, v in data.items() if v is not None}
    await collection.update_one(
        {"_id": ObjectId(book_id)},
        {"$set": data}
    )
    # Hapus _id jika terbawa agar tidak error
    es_data = {k: v for k, v in data.items() if k != "_id"}
    await index_book(book_id, es_data)
    return await get_book(book_id)

async def delete_book(book_id: str):
    await collection.delete_one({"_id": ObjectId(book_id)})
    await delete_book_index(book_id)
