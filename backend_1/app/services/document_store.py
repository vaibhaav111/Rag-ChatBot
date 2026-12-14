import json
from sqlalchemy import create_engine, text

class DocumentStore:
    # Creates the documents table if it doesn’t exist (idempotent)
    def __init__(self, database_url: str):
        self._engine = create_engine(database_url)
        with self._engine.begin() as conn:
            conn.execute(text("""
                CREATE TABLE IF NOT EXISTS documents (
                    document_id TEXT NOT NULL,
                    chunk_id TEXT NOT NULL,
                    filename TEXT NOT NULL,
                    metadata JSONB NOT NULL,
                    PRIMARY KEY (document_id, chunk_id)
                )
            """))

    def add_chunks(self, document_id: str, filename: str, chunk_rows: list[dict]) -> None:
        # Inserts chunk metadata; skips duplicates via ON CONFLICT DO NOTHING
        with self._engine.begin() as conn:
            for row in chunk_rows:
                conn.execute(
                    text("""INSERT INTO documents (document_id, chunk_id, filename, metadata)
                             VALUES (:document_id, :chunk_id, :filename, :metadata)
                             ON CONFLICT (document_id, chunk_id) DO NOTHING"""),
                    {
                        "document_id": document_id,
                        "chunk_id": row["chunk_id"],
                        "filename": filename,
                        "metadata": json.dumps(row["metadata"]),
                    },
                )

    def list_documents(self) -> list[dict]:
        # Returns all documents with their chunk counts (for UI/dashboard)
        with self._engine.begin() as conn:
            rows = conn.execute(text("""
                SELECT document_id, filename, COUNT(*) as chunks_indexed
                FROM documents GROUP BY document_id, filename
            """)).mappings().all()
        return [dict(r) for r in rows]

    def get_chunk_ids(self, document_id: str) -> list[str]:
        #  Gets all chunk IDs for a document (used before deleting from vector store)
        with self._engine.begin() as conn:
            rows = conn.execute(
                text("SELECT chunk_id FROM documents WHERE document_id = :d"),
                {"d": document_id},
            ).all()
        return [r[0] for r in rows]

    def delete_document(self, document_id: str) -> None:
        # Removes all chunks of a document in one transaction
        with self._engine.begin() as conn:
            conn.execute(text("DELETE FROM documents WHERE document_id = :d"), {"d": document_id})