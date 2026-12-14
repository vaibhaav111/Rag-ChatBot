
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from typing import Annotated
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status, Form
from app.config import Settings, get_settings
from app.dependencies import get_rag_service
from app.schemas import AuthTestResponse, UploadedDocument, UploadResponse
from app.security import require_api_key
from app.services.loaders import load_uploads
from app.services.rag import RagService
from app.schemas import (
    QueryRequest,
    QueryResponse,
    UploadedDocument,
    UploadResponse,
    DeleteResponse,
    ChatQueryRequest, 
    ListDocumentsResponse,
    ListConversationsResponse,
    ConversationSummary,
    ConversationMessagesResponse,
    ConversationMessage,
    DeleteConversationResponse,
)
from app.dependencies import get_conversation_store
from app.services.conversation_store import ConversationStore
from fastapi.responses import StreamingResponse
import json
from fastapi import HTTPException



router = APIRouter(prefix="/v1", dependencies=[Depends(require_api_key)])

@router.get("/test-auth", response_model=AuthTestResponse)
def test_auth() -> AuthTestResponse:
    return AuthTestResponse(message="Authenticated!")

#  Accept one file + inject settings and RAG service automatically
@router.post("/documents/upload", response_model=UploadResponse)
async def upload_documents(
    file: UploadFile = File(...),  # Single file 
    settings: Settings = Depends(get_settings),
    rag: RagService = Depends(get_rag_service),
) -> UploadResponse:
    # Wrap single file in list 
    files = [file]

    # Validate: at least one file 
    if not files:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Upload at least one file.",
        )
    
     # Validate: don't exceed max file count limit
    if len(files) > settings.max_upload_files:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Upload at most {settings.max_upload_files} files at once.",
        )

    # Read + parse file with size/concurrency limits
    loaded = await load_uploads(
        files=files,
        max_upload_mb=settings.max_upload_mb,
        max_total_upload_mb=settings.max_total_upload_mb,
        concurrency=settings.upload_load_concurrency,
    )

    # Chunk + store in all backends + register metadata
    ingested = rag.ingest_document_batch(loaded)

    documents = [
        UploadedDocument(
            document_id=item.document_id,
            filename=item.metadata["filename"],
            chunks_indexed=item.chunks_indexed,
        )
        for item in ingested
    ]
    # Return per-document details + aggregate totals
    return UploadResponse(
        documents=documents,
        files_uploaded=len(documents),
        chunks_indexed=sum(item.chunks_indexed for item in documents),
    )


#Query endpoint
@router.post("/query", response_model=QueryResponse)
def query(
    request: QueryRequest,
    rag: RagService = Depends(get_rag_service),
) -> QueryResponse:
    answer, sources = rag.query(request.question, request.filters)
    return QueryResponse(answer=answer, sources=sources)


@router.delete("/documents/{document_id}", response_model=DeleteResponse)
def delete_document(
    document_id: str,
    rag: RagService = Depends(get_rag_service),
) -> DeleteResponse:
    rag.delete_document(document_id)
    return DeleteResponse(document_id=document_id, deleted=True)


# Chat query endpoint
@router.post("/chat/query", response_model=QueryResponse)
def chat_query(
    request: ChatQueryRequest,
    rag: RagService = Depends(get_rag_service),
) -> QueryResponse:
    answer, sources, rewritten = rag.chat_query(
        conversation_id=request.conversation_id,
        question=request.question,
        filters=request.filters,
    )
    return QueryResponse(answer=answer, sources=sources, rewritten_question=rewritten)


# Streaming chat query endpoint (Server-Sent Events)
@router.post("/chat/query/stream")
def chat_query_stream(
    request: ChatQueryRequest,
    rag: RagService = Depends(get_rag_service),
) -> StreamingResponse:
    def event_generator():
        for event in rag.chat_query_stream(
            conversation_id=request.conversation_id,
            question=request.question,
            filters=request.filters,
        ):
            yield f"data: {json.dumps(event)}\n\n"

    return StreamingResponse(event_generator(), media_type="text/event-stream")

@router.get("/documents", response_model=ListDocumentsResponse)
def list_documents(
    rag: RagService = Depends(get_rag_service),
) -> ListDocumentsResponse:
    documents = rag.list_documents()
    return ListDocumentsResponse(
        documents=documents,
        total=len(documents),
    )


# Conversation/session endpoints

@router.get("/conversations", response_model=ListConversationsResponse)
def list_conversations(
    conversation_store: ConversationStore = Depends(get_conversation_store),
) -> ListConversationsResponse:
    rows = conversation_store.list_conversations()
    conversations = [
        ConversationSummary(
            conversation_id=row["conversation_id"],
            title=row["title"],
            last_message_at=str(row["last_message_at"]),
        )
        for row in rows
    ]
    return ListConversationsResponse(conversations=conversations, total=len(conversations))


@router.get("/conversations/{conversation_id}/messages", response_model=ConversationMessagesResponse)
def get_conversation_messages(
    conversation_id: str,
    conversation_store: ConversationStore = Depends(get_conversation_store),
) -> ConversationMessagesResponse:
    messages = conversation_store.get_messages(conversation_id, limit=1000)
    return ConversationMessagesResponse(
        conversation_id=conversation_id,
        messages=[
            ConversationMessage(role=msg.type, content=str(msg.content))
            for msg in messages
        ],
    )


@router.delete("/conversations/{conversation_id}", response_model=DeleteConversationResponse)
def delete_conversation(
    conversation_id: str,
    conversation_store: ConversationStore = Depends(get_conversation_store),
) -> DeleteConversationResponse:
    conversation_store.delete_conversation(conversation_id)
    return DeleteConversationResponse(conversation_id=conversation_id, deleted=True)

@router.post("/query", response_model=QueryResponse)
def query(request: QueryRequest, rag: RagService = Depends(get_rag_service)) -> QueryResponse:
    try:
        answer, sources = rag.query(request.question, request.filters)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    return QueryResponse(answer=answer, sources=sources)