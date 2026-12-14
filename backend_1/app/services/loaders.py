
import asyncio
import json
import os
from dataclasses import dataclass
from pathlib import Path
from tempfile import NamedTemporaryFile

import pandas as pd
from fastapi import HTTPException, UploadFile, status
from langchain_core.documents import Document
from langchain_community.document_loaders import PyPDFLoader, TextLoader, Docx2txtLoader

SUPPORTED_EXTENSIONS = {".pdf", ".txt", ".md", ".csv", ".json", ".docx"}


@dataclass(frozen=True)
class LoadedUpload:
    docs: list[Document]
    metadata: dict


async def load_uploads(
    *,
    files: list[UploadFile],
    max_upload_mb: int,
    max_total_upload_mb: int,
    concurrency: int,
) -> list[LoadedUpload]:
    max_file_bytes = max_upload_mb * 1024 * 1024
    max_total_bytes = max_total_upload_mb * 1024 * 1024
    #Limits how many files can be read or parsed at once, always allowing at least one to avoid freezing.
    semaphore = asyncio.Semaphore(max(1, concurrency)) 

    async def read_one(file: UploadFile) -> tuple[UploadFile, bytes]:
        # Read one file's content. The semaphore limits how many files
        # can be read at the same time to avoid overloading the server.
        async with semaphore:
            content = await file.read()
        return file, content

    raw_files = await asyncio.gather(*(read_one(file) for file in files))
    # Start reading all files in parallel (limited by semaphore).
    # Waits for all reads to finish before checking total size.
    total_bytes = sum(len(content) for _, content in raw_files)
    if total_bytes > max_total_bytes:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Combined upload is larger than {max_total_upload_mb} MB.",
        )

    for file, content in raw_files:
        if len(content) > max_file_bytes:
            filename = file.filename or "uploaded-file"
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail=f"{filename} is larger than {max_upload_mb} MB.",
            )

    async def parse_one(file: UploadFile, content: bytes) -> LoadedUpload:
         # Parse file content in a separate thread so we don't block
         # the main async loop. Also limited by the same semaphore.
        async with semaphore:
            return await asyncio.to_thread(load_upload_bytes, file.filename, content)

    return await asyncio.gather(*(parse_one(file, content) for file, content in raw_files))


def load_upload_bytes(filename: str | None, content: bytes) -> LoadedUpload:
      # Validate file extension and route to the correct format-specific loader.
      # Returns parsed documents with source metadata; runs sync in a thread.
    safe_filename = filename or "uploaded-file"
    extension = Path(safe_filename).suffix.lower()
    if extension not in SUPPORTED_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type for {safe_filename}: {extension}.",
        )

    metadata = {"filename": safe_filename, "extension": extension}
    if extension == ".pdf":
        docs = _load_pdf(content, metadata)
    elif extension in {".txt", ".md"}:
        docs = _load_text(content, extension, metadata)
    elif extension == ".csv":
        docs = _load_csv(content, metadata)
    elif extension == ".json":
        docs = _load_json(content, metadata)
    elif extension == ".docx":
        docs = _load_docx(content, metadata)
    else:
        raise HTTPException(status_code=400, detail="Unsupported file type.")

    return LoadedUpload(docs=docs, metadata=metadata)


def _write_temp_file(content: bytes, suffix: str) -> str:
   # Save bytes to a temporary file because some loaders only work
    # with file paths, not raw bytes. Caller must delete this file later.
    tmp = NamedTemporaryFile(suffix=suffix, delete=False)
    try:
        tmp.write(content)
        tmp.flush() #It ensures nothing is left in memory and everything is written to the file.
    finally:
        tmp.close()
    return tmp.name


def _load_pdf(content: bytes, metadata: dict) -> list[Document]:
    # Save PDF to a temp file because PyPDFLoader only accepts file paths.
    # Always delete the temp file afterward, even if parsing fails.
    path = _write_temp_file(content, ".pdf")
    try:
        docs = PyPDFLoader(path).load()
    finally:
        _safe_unlink(path)
    for doc in docs:
        doc.metadata.update(metadata)
    return docs


def _load_text(content: bytes, suffix: str, metadata: dict) -> list[Document]:
    # Save text/markdown to a temp file because TextLoader needs a path.
    # Auto-detects encoding to handle non-UTF8 files gracefully.
    path = _write_temp_file(content, suffix)
    try:
        docs = TextLoader(path, encoding="utf-8", autodetect_encoding=True).load()
    finally:
        _safe_unlink(path)
    for doc in docs:
        doc.metadata.update(metadata)
    return docs


def _load_csv(content: bytes, metadata: dict) -> list[Document]:
    # Convert CSV to text so the LLM can read it.
    # Uses a temp file because pandas needs a file path.
    path = _write_temp_file(content, ".csv")
    try:
        frame = pd.read_csv(path)
    finally:
        _safe_unlink(path)
    text = frame.to_csv(index=False)
    return [Document(page_content=text, metadata=metadata)]


def _load_json(content: bytes, metadata: dict) -> list[Document]:
    # Parse JSON directly from bytes (no temp file needed).
    # Pretty-print so it's easier for the LLM to understand.
    parsed = json.loads(content.decode("utf-8", errors="replace"))
    text = json.dumps(parsed, ensure_ascii=True, indent=2)
    return [Document(page_content=text, metadata=metadata)]


def _load_docx(content: bytes, metadata: dict) -> list[Document]:
    # Save DOCX to a temp file because Docx2txtLoader only works with paths.
    # Always clean up the temp file when done.
    path = _write_temp_file(content, ".docx")
    try:
        docs = Docx2txtLoader(path).load()
    finally:
        _safe_unlink(path)
    for doc in docs:
        doc.metadata.update(metadata)
    return docs


def _safe_unlink(path: str) -> None:
     # Delete a temp file. Ignore errors if deletion fails
    # so we don't crash the whole upload process.
    try:
        os.unlink(path)
    except OSError:
        pass