from app.config import db
from bson import ObjectId
from datetime import datetime
from dateutil.relativedelta import relativedelta

collection = db["loans"]
books_col = db["books"]

def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

async def create_loan(data: dict):
    # Validasi format tanggal
    try:
        tgl_pinjam = datetime.strptime(data["tanggal_pinjam"], "%Y-%m-%d")
        tgl_kembali = datetime.strptime(data["tanggal_kembali"], "%Y-%m-%d")
    except ValueError:
        return {"error": "Format tanggal tidak valid. Gunakan format YYYY-MM-DD"}

    # Validasi tanggal kembali harus setelah tanggal pinjam
    if tgl_kembali <= tgl_pinjam:
        return {"error": "Tanggal kembali harus setelah tanggal pinjam"}

    # Validasi maksimal 1 bulan
    max_kembali = tgl_pinjam + relativedelta(months=1)
    if tgl_kembali > max_kembali:
        return {"error": f"Batas pengembalian maksimal 1 bulan ({max_kembali.strftime('%d-%m-%Y')})"}

    # Cek stok buku
    book = await books_col.find_one({"_id": ObjectId(data["book_id"])})
    if not book:
        return {"error": "Buku tidak ditemukan"}
    if book["stok"] < 1:
        return {"error": "Stok buku habis, tidak bisa dipinjam"}

    data["status"] = "dipinjam"
    data["created_at"] = datetime.utcnow().isoformat()
    await collection.insert_one(data)

    # Kurangi stok buku
    await books_col.update_one(
        {"_id": ObjectId(data["book_id"])},
        {"$inc": {"stok": -1}}
    )
    return {"success": True}

async def get_all_loans() -> list:
    loans = await collection.find().to_list(100)
    return [serialize(l) for l in loans]

async def get_loan(loan_id: str) -> dict:
    loan = await collection.find_one({"_id": ObjectId(loan_id)})
    return serialize(loan) if loan else None

async def return_book(loan_id: str):
    loan = await collection.find_one({"_id": ObjectId(loan_id)})
    if not loan:
        return {"error": "Data peminjaman tidak ditemukan"}
    if loan["status"] == "dikembalikan":
        return {"error": "Buku sudah dikembalikan sebelumnya"}

    await collection.update_one(
        {"_id": ObjectId(loan_id)},
        {"$set": {"status": "dikembalikan"}}
    )
    # Tambah stok buku kembali
    await books_col.update_one(
        {"_id": ObjectId(loan["book_id"])},
        {"$inc": {"stok": 1}}
    )
    return {"success": True}
