from pydantic import BaseModel
from typing import Optional

class LoanCreate(BaseModel):
    member_id: str
    book_id: str
    tanggal_pinjam: str   # Format: YYYY-MM-DD
    tanggal_kembali: str  # Format: YYYY-MM-DD

class LoanUpdate(BaseModel):
    status: Optional[str] = None  # "dipinjam" | "dikembalikan"
