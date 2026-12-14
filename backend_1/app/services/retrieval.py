
from collections import defaultdict

from langchain_community.retrievers import BM25Retriever
from langchain_core.documents import Document
from langchain_pinecone import PineconeVectorStore

from app.config import Settings
from app.services.bm25_cache import BM25DocumentCache
from app.services.document_store import DocumentStore


class HybridRetriever:
    def __init__(
        self,
        *,
        settings: Settings,
        vector_store: PineconeVectorStore,
        bm25_cache: BM25DocumentCache,
        document_store: DocumentStore,
    ):
        self._settings = settings
        self._vector_store = vector_store
        self._bm25_cache = bm25_cache
        self._document_store = document_store
#Writes chunks to both Pinecone (for semantic search) and BM25 cache (for keyword search), using chunk_id as the unique 
# identifier. Returns the list of IDs added.
    def add_documents(self, docs: list[Document]) -> list[str]:
        ids = [str(doc.metadata["chunk_id"]) for doc in docs]
        self._vector_store.add_documents(docs, ids=ids)
        self._bm25_cache.append(docs)
        return ids
    
# Registers a document in the database with its chunk metadata, allowing for tracking and management of documents and their chunks.
    def register_document(self, *, document_id: str, filename: str, chunk_rows: list[dict]) -> None:
        self._document_store.add_chunks(document_id=document_id, filename=filename, chunk_rows=chunk_rows)

    def delete_document(self, document_id: str) -> None:
        ids = self._document_store.get_chunk_ids(document_id)
        if ids:
            self._vector_store.delete(ids=ids)
        self._document_store.delete_document(document_id)
        self._bm25_cache.delete_document(document_id)

    def list_documents(self) -> list[dict]:
        return self._document_store.list_documents()

    def retrieve(self, query: str, filters: dict | None = None) -> list[tuple[Document, float]]:
        dense = self._dense_search(query, filters)
        sparse = self._sparse_search(query, filters)
        return reciprocal_rank_fusion(dense=dense, sparse=sparse)[: self._settings.top_k_final]

    def _dense_search(self, query: str, filters: dict | None) -> list[Document]:
        docs_with_scores = self._vector_store.similarity_search_with_score(
            query,
            k=self._settings.top_k_dense,
            filter=filters,
        )
        docs = []
        for doc, score in docs_with_scores:
            doc.metadata["dense_score"] = float(score)
            docs.append(doc)
        return docs

    def _sparse_search(self, query: str, filters: dict | None) -> list[Document]:
        docs = self._bm25_cache.load()
        if filters:
            docs = [doc for doc in docs if metadata_matches(doc.metadata, filters)]
        if not docs:
            return []
        retriever = BM25Retriever.from_documents(docs)
        retriever.k = self._settings.top_k_sparse
        return retriever.invoke(query)


def reciprocal_rank_fusion(
    *,
    dense: list[Document],
    sparse: list[Document],
    k: int = 60,
) -> list[tuple[Document, float]]:
    scores: defaultdict[str, float] = defaultdict(float)
    docs_by_id: dict[str, Document] = {}

    for rank, doc in enumerate(dense, start=1):
        chunk_id = str(doc.metadata["chunk_id"])
        docs_by_id[chunk_id] = doc
        scores[chunk_id] += 1.0 / (k + rank)

    for rank, doc in enumerate(sparse, start=1):
        chunk_id = str(doc.metadata["chunk_id"])
        docs_by_id.setdefault(chunk_id, doc)
        scores[chunk_id] += 1.0 / (k + rank)

    return sorted(
        ((docs_by_id[chunk_id], score) for chunk_id, score in scores.items()),
        key=lambda item: item[1],
        reverse=True,
    )


def metadata_matches(metadata: dict, filters: dict) -> bool:
    for key, expected in filters.items():
        if metadata.get(key) != expected:
            return False
    return True