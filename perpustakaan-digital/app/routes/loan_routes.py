from fastapi import APIRouter, HTTPException
from app.models.loan import LoanCreate
from app.services import loan_service

router = APIRouter(prefix="/loans", tags=["📋 Peminjaman"])

@router.post("/", summary="Pinjam buku")
async def pinjam_buku(loan: LoanCreate):
    result = await loan_service.create_loan(loan.dict())
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return {"message": "Peminjaman berhasil dicatat"}

@router.get("/", summary="Lihat semua peminjaman")
async def get_all_loans():
    return await loan_service.get_all_loans()

@router.get("/{loan_id}", summary="Detail peminjaman")
async def get_loan(loan_id: str):
    loan = await loan_service.get_loan(loan_id)
    if not loan:
        raise HTTPException(status_code=404, detail="Data peminjaman tidak ditemukan")
    return loan

@router.put("/{loan_id}/kembalikan", summary="Kembalikan buku")
async def kembalikan_buku(loan_id: str):
    result = await loan_service.return_book(loan_id)
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
    return {"message": "Buku berhasil dikembalikan"}
