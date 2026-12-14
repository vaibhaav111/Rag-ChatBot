
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_pinecone import PineconeVectorStore
from pinecone import Pinecone, ServerlessSpec

from app.config import Settings


def build_embeddings(settings: Settings) -> HuggingFaceEmbeddings:
    return HuggingFaceEmbeddings(
        model_name=settings.hf_embedding_model,
        model_kwargs={"device": "cpu"},  # switch to "cuda" if you have a GPU
        encode_kwargs={"normalize_embeddings": True},  # required for cosine similarity with bge models
    )


def build_vector_store(settings: Settings, embeddings: HuggingFaceEmbeddings) -> PineconeVectorStore:
    pc = Pinecone(api_key=settings.pinecone_api_key)
    if not pc.has_index(settings.pinecone_index_name):
        pc.create_index(
            name=settings.pinecone_index_name,
            dimension=settings.embedding_dimension,
            metric="cosine",
            spec=ServerlessSpec(cloud=settings.pinecone_cloud, region=settings.pinecone_region),
        )
    index = pc.Index(settings.pinecone_index_name)
    return PineconeVectorStore(index=index, embedding=embeddings)