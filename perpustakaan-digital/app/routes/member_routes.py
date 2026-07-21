from fastapi import APIRouter, HTTPException
from app.models.member import MemberCreate, MemberUpdate
from app.services import member_service

router = APIRouter(prefix="/members", tags=["👤 Anggota"])

@router.post("/", summary="Daftarkan anggota baru")
async def create_member(member: MemberCreate):
    member_id = await member_service.create_member(member.dict())
    return {"message": "Anggota berhasil didaftarkan", "id": member_id}

@router.get("/", summary="Lihat semua anggota")
async def get_all_members():
    return await member_service.get_all_members()

@router.get("/{member_id}", summary="Detail anggota")
async def get_member(member_id: str):
    member = await member_service.get_member(member_id)
    if not member:
        raise HTTPException(status_code=404, detail="Anggota tidak ditemukan")
    return member

@router.put("/{member_id}", summary="Update data anggota")
async def update_member(member_id: str, member: MemberUpdate):
    updated = await member_service.update_member(member_id, member.dict())
    if not updated:
        raise HTTPException(status_code=404, detail="Anggota tidak ditemukan")
    return updated

@router.delete("/{member_id}", summary="Hapus anggota")
async def delete_member(member_id: str):
    await member_service.delete_member(member_id)
    return {"message": "Anggota berhasil dihapus"}
