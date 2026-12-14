
from pydantic import BaseModel, Field


class Source(BaseModel):
    document_id: str
    chunk_id: str
    score: float
    content: str
    metadata: dict


class UploadedDocument(BaseModel):
    document_id: str
    filename: str
    chunks_indexed: int


class UploadResponse(BaseModel):
    documents: list[UploadedDocument]
    files_uploaded: int
    chunks_indexed: int


class AuthTestResponse(BaseModel):
    message: str


class QueryRequest(BaseModel):
    question: str = Field(min_length=1, max_length=4000)
    filters: dict | None = None


class ChatQueryRequest(QueryRequest):
    conversation_id: str = Field(min_length=1, max_length=120)


class QueryResponse(BaseModel):
    answer: str
    sources: list[Source]
    rewritten_question: str | None = None


class DeleteResponse(BaseModel):
    document_id: str
    deleted: bool

# Sends a list of all uploaded files to the user.
class ListDocumentsResponse(BaseModel):
    documents: list[UploadedDocument]
    total: int

# Represents one single chat in the sidebar list.
class ConversationSummary(BaseModel):
    conversation_id: str
    title: str
    last_message_at: str

#  Sends the entire list of chats to the user's sidebar.
class ListConversationsResponse(BaseModel):
    conversations: list[ConversationSummary]
    total: int

# Represents one single bubble in the chat window ("user" or "assistant").
class ConversationMessage(BaseModel):
    role: str
    content: str

# Sends the full history of one specific chat when the user clicks on it.
class ConversationMessagesResponse(BaseModel):
    conversation_id: str
    messages: list[ConversationMessage]

# Confirms that a chat was successfully deleted.
class DeleteConversationResponse(BaseModel):
    conversation_id: str
    deleted: bool