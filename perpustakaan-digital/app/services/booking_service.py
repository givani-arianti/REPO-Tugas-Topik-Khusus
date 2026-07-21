from app.config import db
from bson import ObjectId
from datetime import datetime

bookings = db["bookings"]
books_col = db["books"]
users_col = db["users"]

def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

async def create_booking(user_id: str, user_email: str, user_nama: str, book_id: str, tanggal_pinjam: str, tanggal_kembali: str, catatan: str) -> str:
    # Cek buku ada dan stok tersedia
    try:
        book = await books_col.find_one({"_id": ObjectId(book_id)})
    except Exception:
        raise ValueError("ID buku tidak valid")
    if not book:
        raise ValueError("Buku tidak ditemukan")
    if book.get("stok", 0) <= 0:
        raise ValueError("Stok buku habis, tidak bisa dipesan")

    # Cek apakah user sudah punya booking pending untuk buku ini
    existing = await bookings.find_one({
        "user_id": user_id,
        "book_id": book_id,
        "status": "pending"
    })
    if existing:
        raise ValueError("Anda sudah memiliki booking pending untuk buku ini")

    data = {
        "user_id": user_id,
        "user_email": user_email,
        "user_nama": user_nama,
        "book_id": book_id,
        "book_judul": book.get("judul", "-"),
        "book_penulis": book.get("penulis", "-"),
        "tanggal_pinjam": tanggal_pinjam,
        "tanggal_kembali": tanggal_kembali,
        "catatan": catatan,
        "status": "pending",
        "pesan_admin": "",
        "tanggal_booking": datetime.utcnow().strftime("%Y-%m-%d %H:%M"),
        "tanggal_update": datetime.utcnow().strftime("%Y-%m-%d %H:%M"),
    }
    result = await bookings.insert_one(data)
    return str(result.inserted_id)

async def get_all_bookings() -> list:
    cursor = bookings.find().sort("tanggal_booking", -1)
    return [serialize(doc) async for doc in cursor]

async def get_user_bookings(user_id: str) -> list:
    cursor = bookings.find({"user_id": user_id}).sort("tanggal_booking", -1)
    return [serialize(doc) async for doc in cursor]

async def get_pending_count() -> int:
    return await bookings.count_documents({"status": "pending"})

async def get_confirmed_booking_users() -> list:
    cursor = bookings.find({"status": "confirmed"}).sort("tanggal_booking", -1)
    unique_users = {}
    async for doc in cursor:
        uid = doc["user_id"]
        if uid not in unique_users:
            unique_users[uid] = {
                "id": uid,
                "nama": doc.get("user_nama", ""),
                "email": doc.get("user_email", ""),
                "book_id": doc.get("book_id", ""),
                "tanggal_pinjam": doc.get("tanggal_pinjam", ""),
                "tanggal_kembali": doc.get("tanggal_kembali", "")
            }
    return list(unique_users.values())

async def update_booking_status(booking_id: str, status: str, pesan_admin: str) -> bool:
    try:
        oid = ObjectId(booking_id)
    except Exception:
        return False
        
    booking = await bookings.find_one({"_id": oid})
    if not booking:
        return False

    if status == "confirmed":
        from app.services.loan_service import create_loan
        loan_data = {
            "member_id": booking["user_id"],
            "book_id": booking["book_id"],
            "tanggal_pinjam": booking.get("tanggal_pinjam"),
            "tanggal_kembali": booking.get("tanggal_kembali")
        }
        result = await create_loan(loan_data)
        if "error" in result:
            return False

    result = await bookings.update_one(
        {"_id": oid},
        {"$set": {
            "status": status,
            "pesan_admin": pesan_admin,
            "tanggal_update": datetime.utcnow().strftime("%Y-%m-%d %H:%M")
        }}
    )
    return result.modified_count > 0
