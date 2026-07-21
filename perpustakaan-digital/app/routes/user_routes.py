from fastapi import APIRouter, HTTPException, status
from app.models.user import UserRegister, UserLogin, AdminLogin, UserResponse
from app.services import user_service

router = APIRouter(prefix="/users", tags=["🔑 Autentikasi"])

@router.post("/register", summary="Daftarkan user baru")
async def register_user(user: UserRegister):
    try:
        user_id = await user_service.register_user(user.dict())
        return {"message": "Registrasi berhasil", "id": user_id}
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e)
        )

@router.post("/login", summary="Login user biasa")
async def login_user(credentials: UserLogin):
    user = await user_service.authenticate_user(
        credentials.email,
        credentials.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email atau password salah"
        )
    return {
        "message": "Login berhasil",
        "user": user
    }

@router.post("/admin/login", summary="Login khusus Admin")
async def login_admin(credentials: AdminLogin):
    user = await user_service.authenticate_admin(
        credentials.email,
        credentials.password
    )
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email atau password admin salah, atau akun bukan admin"
        )
    return {
        "message": "Login admin berhasil",
        "user": user
    }
