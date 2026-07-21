from fastapi import APIRouter, HTTPException, status, Header
from app.models.booking import BookingCreate, BookingStatusUpdate
from app.services import booking_service

router = APIRouter(prefix="/bookings", tags=["📋 Booking"])

@router.post("/", summary="User buat booking buku")
async def create_booking(
    payload: BookingCreate,
    x_user_id: str = Header(...),
    x_user_email: str = Header(...),
    x_user_nama: str = Header(...)
):
    try:
        booking_id = await booking_service.create_booking(
            user_id=x_user_id,
            user_email=x_user_email,
            user_nama=x_user_nama,
            book_id=payload.book_id,
            tanggal_pinjam=payload.tanggal_pinjam,
            tanggal_kembali=payload.tanggal_kembali,
            catatan=payload.catatan or ""
        )
        return {"message": "Booking berhasil dibuat", "id": booking_id}
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

@router.get("/", summary="Admin: lihat semua booking")
async def get_all_bookings():
    return await booking_service.get_all_bookings()

@router.get("/pending-count", summary="Jumlah booking pending")
async def get_pending_count():
    count = await booking_service.get_pending_count()
    return {"count": count}

@router.get("/confirmed-users", summary="Admin: list user dari booking yang confirmed")
async def get_confirmed_users():
    return await booking_service.get_confirmed_booking_users()

@router.get("/my", summary="User: lihat booking milik sendiri")
async def get_my_bookings(x_user_id: str = Header(...)):
    return await booking_service.get_user_bookings(x_user_id)

@router.patch("/{booking_id}/status", summary="Admin: konfirmasi atau tolak booking")
async def update_status(booking_id: str, payload: BookingStatusUpdate):
    if payload.status not in ("confirmed", "rejected"):
        raise HTTPException(status_code=400, detail="Status harus 'confirmed' atau 'rejected'")
    ok = await booking_service.update_booking_status(booking_id, payload.status, payload.pesan_admin or "")
    if not ok:
        raise HTTPException(status_code=404, detail="Booking tidak ditemukan")
    return {"message": f"Booking berhasil di-{payload.status}"}
