from fastapi import APIRouter, HTTPException
from bson import ObjectId
from database import mahasiswa_collection
from models import Mahasiswa, UpdateMahasiswa

router = APIRouter()

def str_id(data):
    data["_id"] = str(data["_id"])
    return data

# CREATE — Tambah mahasiswa baru
@router.post("/mahasiswa")
async def tambah_mahasiswa(data: Mahasiswa):
    result = await mahasiswa_collection.insert_one(data.dict())
    return {"message": "Mahasiswa berhasil ditambahkan", "id": str(result.inserted_id)}

# READ ALL — Ambil semua mahasiswa
@router.get("/mahasiswa")
async def get_semua_mahasiswa():
    mahasiswa = []
    async for m in mahasiswa_collection.find():
        mahasiswa.append(str_id(m))
    return mahasiswa

# READ ONE — Ambil mahasiswa berdasarkan ID
@router.get("/mahasiswa/{id}")
async def get_mahasiswa(id: str):
    m = await mahasiswa_collection.find_one({"_id": ObjectId(id)})
    if not m:
        raise HTTPException(status_code=404, detail="Mahasiswa tidak ditemukan")
    return str_id(m)

# UPDATE — Update data mahasiswa
@router.put("/mahasiswa/{id}")
async def update_mahasiswa(id: str, data: UpdateMahasiswa):
    update_data = {k: v for k, v in data.dict().items() if v is not None}
    result = await mahasiswa_collection.update_one(
        {"_id": ObjectId(id)}, {"$set": update_data}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Mahasiswa tidak ditemukan")
    return {"message": "Data berhasil diupdate"}

# DELETE — Hapus mahasiswa
@router.delete("/mahasiswa/{id}")
async def hapus_mahasiswa(id: str):
    result = await mahasiswa_collection.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Mahasiswa tidak ditemukan")
    return {"message": "Mahasiswa berhasil dihapus"}