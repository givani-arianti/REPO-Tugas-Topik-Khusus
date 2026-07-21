from app.config import es

INDEX = "books"

async def create_index():
    """Buat index Elasticsearch jika belum ada"""
    exists = await es.indices.exists(index=INDEX)
    if not exists:
        await es.indices.create(index=INDEX, body={
            "mappings": {
                "properties": {
                    "judul":        {"type": "text"},
                    "penulis":      {"type": "text"},
                    "genre":        {"type": "keyword"},
                    "tahun_terbit": {"type": "integer"},
                    "stok":         {"type": "integer"},
                    "deskripsi":    {"type": "text"}
                }
            }
        })
        print(f"✅ Index '{INDEX}' berhasil dibuat")

async def index_book(book_id: str, book_data: dict):
    """Simpan atau update data buku ke Elasticsearch"""
    await es.index(index=INDEX, id=book_id, document=book_data)

async def delete_book_index(book_id: str):
    """Hapus data buku dari Elasticsearch"""
    await es.delete(index=INDEX, id=book_id, ignore_status=[404])

async def search_books(query: str, genre: str = None):
    """Cari buku berdasarkan keyword dan filter genre"""
    must = [{
        "multi_match": {
            "query": query,
            "fields": ["judul^3", "penulis^2", "deskripsi"],
            "fuzziness": "AUTO"
        }
    }]

    filter_ = []
    if genre:
        filter_.append({"term": {"genre": genre}})

    body = {
        "query": {
            "bool": {
                "must": must,
                "filter": filter_
            }
        }
    }

    result = await es.search(index=INDEX, body=body)
    hits = result["hits"]["hits"]
    return [{"id": h["_id"], **h["_source"]} for h in hits]
