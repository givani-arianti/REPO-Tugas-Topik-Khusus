import motor.motor_asyncio
from elasticsearch import AsyncElasticsearch
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("DB_NAME", "perpustakaan")
ELASTIC_HOST = os.getenv("ELASTIC_HOST", "http://localhost:9200")

# Koneksi MongoDB
client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]

# Koneksi Elasticsearch
es = AsyncElasticsearch([ELASTIC_HOST])
