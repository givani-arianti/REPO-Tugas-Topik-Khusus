from app.config import db
from bson import ObjectId
from datetime import datetime
import hashlib
import os

collection = db["users"]

def hash_password(password: str) -> str:
    salt = os.urandom(16)
    db_password = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt,
        100000
    )
    return salt.hex() + ":" + db_password.hex()

def verify_password(password: str, hashed: str) -> bool:
    try:
        salt_hex, key_hex = hashed.split(":")
        salt = bytes.fromhex(salt_hex)
        key = bytes.fromhex(key_hex)
        new_key = hashlib.pbkdf2_hmac(
            'sha256',
            password.encode('utf-8'),
            salt,
            100000
        )
        return new_key == key
    except Exception:
        return False

def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    if "password_hash" in doc:
        del doc["password_hash"]
    return doc

async def register_user(data: dict) -> str:
    # Check if email already exists
    existing = await collection.find_one({"email": data["email"]})
    if existing:
        raise ValueError("Email sudah terdaftar")

    # Default role = user
    if "role" not in data:
        data["role"] = "user"

    # Hash password
    data["password_hash"] = hash_password(data["password"])
    del data["password"]

    data["tanggal_daftar"] = datetime.utcnow().strftime("%Y-%m-%d")
    result = await collection.insert_one(data)
    return str(result.inserted_id)

async def authenticate_user(email: str, password: str) -> dict:
    """Login untuk semua user (admin maupun user biasa)."""
    user = await collection.find_one({"email": email})
    if not user:
        return None

    if verify_password(password, user["password_hash"]):
        return serialize(user)
    return None

async def authenticate_admin(email: str, password: str) -> dict:
    """Login khusus admin — hanya user dengan role='admin' yang diizinkan."""
    user = await collection.find_one({"email": email, "role": "admin"})
    if not user:
        return None

    if verify_password(password, user["password_hash"]):
        return serialize(user)
    return None

async def create_default_admin():
    existing = await collection.find_one({"email": "admin@perpustakaan.com"})
    if not existing:
        default_admin = {
            "nama": "Administrator",
            "email": "admin@perpustakaan.com",
            "role": "admin",
            "password_hash": hash_password("admin123"),
            "tanggal_daftar": datetime.utcnow().strftime("%Y-%m-%d")
        }
        await collection.insert_one(default_admin)
        print("Akun administrator default (admin@perpustakaan.com / admin123) telah dibuat di database.")
