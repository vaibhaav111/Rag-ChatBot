from langchain_core.documents import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.config import Settings


def split_documents(docs: list[Document], document_id: str, settings: Settings) -> list[Document]:
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=settings.chunk_size,
        chunk_overlap=settings.chunk_overlap,
        separators=["\n\n", "\n", ". ", " ", ""],
    )
    chunks = splitter.split_documents(docs)
    for index, chunk in enumerate(chunks):
        chunk_id = f"{document_id}:{index:05d}"
        chunk.metadata = {
            **chunk.metadata,
            "document_id": document_id,
            "chunk_id": chunk_id,
            "chunk_index": index,
        }
    return chunks