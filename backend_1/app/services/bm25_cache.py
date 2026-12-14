import json
from pathlib import Path

from langchain_core.documents import Document


class BM25DocumentCache:
    def __init__(self, path: Path):
        self._path = path
        self._path.parent.mkdir(parents=True, exist_ok=True)

#Reads all documents from the JSONL file; returns empty list if file doesn't exist
    def load(self) -> list[Document]:
        if not self._path.exists():
            return []
        docs: list[Document] = []
        for line in self._path.read_text(encoding="utf-8").splitlines():
            if not line.strip():
                continue
            row = json.loads(line)
            docs.append(Document(page_content=row["page_content"], metadata=row["metadata"]))
        return docs
    
#Adds new documents to the end of the file without rewriting existing content
    def append(self, docs: list[Document]) -> None:
        with self._path.open("a", encoding="utf-8") as handle:
            for doc in docs:
                handle.write(
                    json.dumps(
                        {"page_content": doc.page_content, "metadata": doc.metadata},
                        ensure_ascii=True,
                    )
                    + "\n"
                )

#Removes all chunks belonging to a specific document_id,by rewriting the entire file without them
    def delete_document(self, document_id: str) -> None:
        docs = [doc for doc in self.load() if doc.metadata.get("document_id") != document_id]
        with self._path.open("w", encoding="utf-8") as handle:
            for doc in docs:
                handle.write(
                    json.dumps(
                        {"page_content": doc.page_content, "metadata": doc.metadata},
                        ensure_ascii=True,
                    )
                    + "\n"
                )