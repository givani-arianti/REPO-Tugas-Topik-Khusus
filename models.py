from pydantic import BaseModel
from typing import Optional

class Mahasiswa(BaseModel):
    nim: str
    nama: str
    jurusan: str
    angkatan: int
    ipk: float

class UpdateMahasiswa(BaseModel):
    nama: Optional[str] = None
    jurusan: Optional[str] = None
    angkatan: Optional[int] = None
    ipk: Optional[float] = None