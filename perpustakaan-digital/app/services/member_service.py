from app.config import db
from bson import ObjectId
from datetime import datetime

collection = db["members"]

def serialize(doc) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc

async def create_member(data: dict) -> str:
    data["status"] = "aktif"
    data["tanggal_daftar"] = datetime.utcnow().strftime("%Y-%m-%d")
    result = await collection.insert_one(data)
    return str(result.inserted_id)

async def get_all_members() -> list:
    members = await collection.find().to_list(100)
    return [serialize(m) for m in members]

async def get_member(member_id: str) -> dict:
    member = await collection.find_one({"_id": ObjectId(member_id)})
    return serialize(member) if member else None

async def update_member(member_id: str, data: dict) -> dict:
    data = {k: v for k, v in data.items() if v is not None}
    await collection.update_one(
        {"_id": ObjectId(member_id)},
        {"$set": data}
    )
    return await get_member(member_id)

async def delete_member(member_id: str):
    await collection.delete_one({"_id": ObjectId(member_id)})
