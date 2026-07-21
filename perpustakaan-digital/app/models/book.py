from pydantic import BaseModel
from typing import List, Optional

class BookCreate(BaseModel):
    judul: str
    penulis: str
    genre: List[str]
    tahun_terbit: int
    stok: int
    deskripsi: Optional[str] = ""
    cover_image: Optional[str] = ""

class BookUpdate(BaseModel):
    judul: Optional[str] = None
    penulis: Optional[str] = None
    genre: Optional[List[str]] = None
    tahun_terbit: Optional[int] = None
    stok: Optional[int] = None
    deskripsi: Optional[str] = None
    cover_image: Optional[str] = None

class BookResponse(BaseModel):
    id: str
    judul: str
    penulis: str
    genre: List[str]
    tahun_terbit: int
    stok: int
    deskripsi: Optional[str] = ""
    cover_image: Optional[str] = ""
