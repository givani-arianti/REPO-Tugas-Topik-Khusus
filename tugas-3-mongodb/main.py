from fastapi import FastAPI
from routes import router

app = FastAPI(title="Aplikasi Data Mahasiswa", version="1.0.0")

app.include_router(router)

@app.get("/")
async def root():
    return {"message": "Selamat datang di API Data Mahasiswa!"}