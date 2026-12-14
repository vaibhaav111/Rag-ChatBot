
from functools import lru_cache

from fastapi import Depends

from app.config import Settings, get_settings
from app.runtime import configure_runtime
from app.services.bm25_cache import BM25DocumentCache
from app.services.document_store import DocumentStore
from app.services.rag import RagService
from app.services.retrieval import HybridRetriever
from app.services.vector_store import build_embeddings, build_vector_store
from app.services.conversation_store import ConversationStore


@lru_cache
def get_bm25_cache() -> BM25DocumentCache:
    settings = get_settings()
    return BM25DocumentCache(settings.data_dir / "bm25_documents.jsonl")


@lru_cache
def get_document_store() -> DocumentStore:
    settings = get_settings()
    return DocumentStore(settings.database_url)


@lru_cache
def get_hybrid_retriever() -> HybridRetriever:
    settings = get_settings()
    configure_runtime(settings)
    embeddings = build_embeddings(settings)
    vector_store = build_vector_store(settings, embeddings)
    return HybridRetriever(
        settings=settings,
        vector_store=vector_store,
        bm25_cache=get_bm25_cache(),
        document_store=get_document_store(),
    )


def get_rag_service(settings: Settings = Depends(get_settings)) -> RagService:
    configure_runtime(settings)
    return RagService(
        settings=settings,
        retriever=get_hybrid_retriever(),
        conversation_store=get_conversation_store(),
    )


#Conversation store dependency
@lru_cache
def get_conversation_store() -> ConversationStore:
    settings = get_settings()
    return ConversationStore(settings.database_url)