from pydantic import BaseModel
from typing import Optional

class BookingCreate(BaseModel):
    book_id: str
    tanggal_pinjam: str
    tanggal_kembali: str
    catatan: Optional[str] = ""

class BookingStatusUpdate(BaseModel):
    status: str  # "confirmed" | "rejected"
    pesan_admin: Optional[str] = ""
