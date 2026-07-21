from pydantic import BaseModel
from typing import Optional

class MemberCreate(BaseModel):
    nama: str
    email: str
    no_hp: str

class MemberUpdate(BaseModel):
    nama: Optional[str] = None
    email: Optional[str] = None
    no_hp: Optional[str] = None
    status: Optional[str] = None  # "aktif" | "nonaktif"
