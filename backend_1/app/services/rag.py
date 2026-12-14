
# from dataclasses import dataclass
# import uuid

# from langchain_core.documents import Document
# from langchain_core.output_parsers import StrOutputParser
# from langchain_core.prompts import ChatPromptTemplate
# from langchain_core.runnables import RunnableConfig
# from langchain_groq import ChatGroq
# from groq import RateLimitError

# from app.config import Settings
# from app.schemas import Source
# from app.services.conversation_store import ConversationStore
# from app.services.loaders import LoadedUpload
# from app.services.prompts import ANSWER_PROMPT, REWRITE_PROMPT
# from app.services.retrieval import HybridRetriever
# from app.services.splitting import split_documents
# from app.services.guardrails import check_input, check_output, redact_pii


# @dataclass(frozen=True)
# class IngestedDocument:
#     document_id: str
#     metadata: dict
#     chunks_indexed: int


# class RagService:
#     def __init__(
#         self,
#         *,
#         settings: Settings,
#         retriever: HybridRetriever,
#         conversation_store: ConversationStore,
#     ):
#         self._settings = settings
#         self._retriever = retriever
#         self._conversation_store = conversation_store
#         self._answer_chain = None
#         self._llms = None  # list[ChatGroq], one per API key, built lazily
#         self._active_key_index = 0
#         self._rewriter = None

#     def ingest_document_batch(self, uploads: list[LoadedUpload]) -> list[IngestedDocument]:
#         results: list[IngestedDocument] = []
#         all_chunks: list[Document] = []

#         for upload in uploads:
#             document_id = str(uuid.uuid4())
#             prepared = []
#             for doc in upload.docs:
#                 doc.metadata = {**upload.metadata, **doc.metadata}
#                 prepared.append(doc)
#             chunks = split_documents(prepared, document_id, self._settings)
#             all_chunks.extend(chunks)
#             results.append(
#                 IngestedDocument(
#                     document_id=document_id,
#                     metadata=upload.metadata,
#                     chunks_indexed=len(chunks),
#                 )
#             )

#         if all_chunks:
#             self._retriever.add_documents(all_chunks)
#             by_document: dict[str, list[Document]] = {}
#             for doc in all_chunks:
#                 by_document.setdefault(str(doc.metadata["document_id"]), []).append(doc)
#             for result in results:
#                 docs_for_id = by_document.get(result.document_id, [])
#                 self._retriever.register_document(
#                     document_id=result.document_id,
#                     filename=result.metadata.get("filename", "unknown"),
#                     chunk_rows=[
#                         {"chunk_id": str(doc.metadata["chunk_id"]), "metadata": doc.metadata}
#                         for doc in docs_for_id
#                     ],
#                 )
#         return results

#     # Chat query with conversation history
#     def chat_query(
#         self,
#         *,
#         conversation_id: str,
#         question: str,
#         filters: dict | None = None,
#     ) -> tuple[str, list[Source], str]:
#         # GUARDRAIL: validate + sanitize input BEFORE anything touches the LLM or history
#         input_check = check_input(question)
#         if not input_check.allowed:
#             raise ValueError(input_check.reason)
#         question = redact_pii(question)

#         if _is_greeting(question):
#             answer = GREETING_REPLY
#             self._conversation_store.append_exchange(conversation_id, question, answer)
#             return answer, [], question

#         history = self._conversation_store.get_messages(conversation_id)

#         rewritten = self._get_rewriter().invoke(
#             {"chat_history": history, "question": question},
#             config=RunnableConfig(
#                 run_name="query-rewrite",
#                 tags=["rag", "rewrite"],
#                 metadata={"conversation_id": conversation_id},
#             ),
#         )

#         docs = self._retriever.retrieve(rewritten, filters)
#         sources = to_sources(docs)

#         answer = self._answer(question=question, sources=sources)

#         # GUARDRAIL: check output before persisting/returning
#         output_check = check_output(answer, sources)
#         if not output_check.allowed:
#             answer = "I couldn't generate a reliable answer to that. Could you rephrase?"

#         self._conversation_store.append_exchange(conversation_id, question, answer)

#         return answer, sources, rewritten

#     # Streaming version of chat_query — yields answer chunks as they come
#     # from the LLM, then saves the full exchange once the stream ends.
#     #
#     # IMPORTANT: every path below ends with a "chunk" carrying human-readable
#     # text, followed by a "done". We deliberately do NOT rely on a bare
#     # "error" event type here — if the frontend doesn't have a handler for
#     # "error", that event renders as nothing and the user sees a blank
#     # bubble. Sending the message as a normal "chunk" guarantees it's always
#     # visible, regardless of what the frontend does or doesn't handle.
#     def chat_query_stream(
#         self,
#         *,
#         conversation_id: str,
#         question: str,
#         filters: dict | None = None,
#     ):
#         # GUARDRAIL: validate + sanitize input before starting the stream.
#         input_check = check_input(question)
#         if not input_check.allowed:
#             message = input_check.reason or "I can't help with that request."
#             self._conversation_store.append_exchange(conversation_id, question, message)
#             yield {"type": "chunk", "content": message}
#             yield {"type": "done", "sources": [], "rewritten_question": question, "blocked": True}
#             return

#         question = redact_pii(question)

#         if _is_greeting(question):
#             answer = GREETING_REPLY
#             self._conversation_store.append_exchange(conversation_id, question, answer)
#             yield {"type": "chunk", "content": answer}
#             yield {"type": "done", "sources": [], "rewritten_question": question}
#             return

#         history = self._conversation_store.get_messages(conversation_id)

#         full_answer = ""
#         rewritten = question
#         sources: list[Source] = []
#         try:
#             rewritten = self._get_rewriter().invoke(
#                 {"chat_history": history, "question": question},
#                 config=RunnableConfig(
#                     run_name="query-rewrite",
#                     tags=["rag", "rewrite"],
#                     metadata={"conversation_id": conversation_id},
#                 ),
#             )

#             docs = self._retriever.retrieve(rewritten, filters)
#             sources = to_sources(docs)
#             context = "\n\n".join(
#                 f"[{index}] (source: {source.metadata.get('filename', 'unknown')}) {source.content}"
#                 for index, source in enumerate(sources, start=1)
#             )

#             for token in self._stream_with_fallback(ANSWER_PROMPT, {"question": question, "context": context}):
#                 full_answer += token
#                 yield {"type": "chunk", "content": token}

#             # GUARDRAIL: the LLM can legitimately stream zero tokens (empty
#             # finish, transient provider hiccup, etc). Without this check the
#             # generator would go straight to "done" with nothing ever sent,
#             # so the user sees a blank response instead of any message at all.
#             if not full_answer.strip():
#                 full_answer = "I couldn't generate a reliable answer to that. Could you rephrase?"
#                 yield {"type": "chunk", "content": full_answer}

#             self._conversation_store.append_exchange(conversation_id, question, full_answer)

#             yield {
#                 "type": "done",
#                 "sources": [s.model_dump() for s in sources],
#                 "rewritten_question": rewritten,
#             }
#         except RuntimeError as exc:
#             # Raised by _invoke_with_fallback / _stream_with_fallback when every
#             # configured Groq key is rate-limited (e.g. daily token cap hit).
#             # Sent as a visible chunk (not a bare "error" event) so it always
#             # shows up in the chat instead of a blank bubble.
#             message = "All configured API keys are currently rate-limited. Please try again shortly."
#             self._conversation_store.append_exchange(conversation_id, question, message)
#             yield {"type": "chunk", "content": message}
#             yield {
#                 "type": "done",
#                 "sources": [s.model_dump() for s in sources],
#                 "rewritten_question": rewritten,
#                 "rate_limited": True,
#             }
#         except Exception as exc:
#             # Catch any unexpected errors during streaming and still send
#             # something visible instead of leaving the bubble blank.
#             message = "An error occurred while generating the response. Please try again."
#             self._conversation_store.append_exchange(conversation_id, question, message)
#             yield {"type": "chunk", "content": message}
#             yield {
#                 "type": "done",
#                 "sources": [s.model_dump() for s in sources],
#                 "rewritten_question": rewritten,
#                 "error": True,
#             }



#     def query(self, question: str, filters: dict | None = None) -> tuple[str, list[Source]]:
#         # GUARDRAIL: validate + sanitize input BEFORE anything touches the LLM
#         input_check = check_input(question)
#         if not input_check.allowed:
#             raise ValueError(input_check.reason)
#         question = redact_pii(question)

#         if _is_greeting(question):
#             return GREETING_REPLY, []

#         docs = self._retriever.retrieve(question, filters)
#         sources = to_sources(docs)
#         answer = self._answer(question=question, sources=sources)

#         # GUARDRAIL: check output before returning
#         output_check = check_output(answer, sources)
#         if not output_check.allowed:
#             answer = "I couldn't generate a reliable answer to that. Could you rephrase?"

#         return answer, sources

#     def delete_document(self, document_id: str) -> None:
#         self._retriever.delete_document(document_id)

#     def list_documents(self) -> list[dict]:
#         return self._retriever.list_documents()

#     def _answer(self, *, question: str, sources: list[Source]) -> str:
#         context = "\n\n".join(
#             f"[{index}] (source: {source.metadata.get('filename', 'unknown')}) {source.content}"
#             for index, source in enumerate(sources, start=1)
#         )
#         return self._invoke_with_fallback(ANSWER_PROMPT, {"question": question, "context": context})

#     def _get_llms(self) -> list[ChatGroq]:
#         """One ChatGroq client per configured API key, built once and reused."""
#         if self._llms is None:
#             self._llms = [
#                 ChatGroq(
#                     api_key=key,
#                     model=self._settings.groq_chat_model,
#                     temperature=0.6,
#                     max_tokens=4096,
#                 )
#                 for key in self._settings.groq_api_key_list
#             ]
#         return self._llms

#     def _iter_llms_from_active(self):
#         """Yields (index, llm) starting from the last key known to work,
#         wrapping around — so a key that was rate-limited earlier isn't
#         retried first on every single request."""
#         llms = self._get_llms()
#         count = len(llms)
#         for offset in range(count):
#             index = (self._active_key_index + offset) % count
#             yield index, llms[index]

#     def _invoke_with_fallback(self, prompt_template, inputs: dict, config=None) -> str:
#         last_error: Exception | None = None
#         for index, llm in self._iter_llms_from_active():
#             try:
#                 chain = prompt_template | llm | StrOutputParser()
#                 result = chain.invoke(inputs, config=config) if config else chain.invoke(inputs)
#                 self._active_key_index = index  # remember the key that worked
#                 return result
#             except RateLimitError as exc:
#                 last_error = exc
#                 continue
#         raise RuntimeError(
#             "All configured Groq API keys are currently rate-limited. Please try again shortly."
#         ) from last_error

#     def _stream_with_fallback(self, prompt_template, inputs: dict):
#         """Streams tokens, falling back to the next key only if a key fails
#         BEFORE it has yielded anything — once a key starts streaming, we
#         commit to it, since switching mid-stream would duplicate text."""
#         last_error: Exception | None = None
#         for index, llm in self._iter_llms_from_active():
#             yielded_any = False
#             try:
#                 chain = prompt_template | llm | StrOutputParser()
#                 for token in chain.stream(inputs):
#                     yielded_any = True
#                     yield token
#                 self._active_key_index = index
#                 return
#             except RateLimitError as exc:
#                 last_error = exc
#                 if yielded_any:
#                     raise
#                 continue
#         raise RuntimeError(
#             "All configured Groq API keys are currently rate-limited. Please try again shortly."
#         ) from last_error

#     def _get_answer_chain(self):
#         # Kept for backward compatibility with any other call sites; prefer
#         # _invoke_with_fallback / _stream_with_fallback for new code.
#         if self._answer_chain is None:
#             self._answer_chain = ANSWER_PROMPT | self._get_llms()[self._active_key_index] | StrOutputParser()
#         return self._answer_chain

#     def _get_rewriter(self):
#         class _RewriterWithFallback:
#             def __init__(self, rag_service: "RagService"):
#                 self._rag = rag_service

#             def invoke(self, inputs: dict, config=None) -> str:
#                 return self._rag._invoke_with_fallback(REWRITE_PROMPT, inputs, config=config)

#         if self._rewriter is None:
#             self._rewriter = _RewriterWithFallback(self)
#         return self._rewriter


# GREETING_WORDS = {"hi", "hello", "hey", "hii", "helo", "hey there", "good morning", "good afternoon", "good evening"}
# GREETING_REPLY = "Hi! Welcome to the RAG chatbot. Upload a document or ask me a question and I'll help you find the answer."


# def _is_greeting(question: str) -> bool:
#     return question.strip().lower().strip("!.? ") in GREETING_WORDS


# def to_sources(docs: list[tuple[Document, float]]) -> list[Source]:
#     sources: list[Source] = []
#     for doc, score in docs:
#         metadata = dict(doc.metadata)
#         sources.append(
#             Source(
#                 document_id=str(metadata.get("document_id", "")),
#                 chunk_id=str(metadata.get("chunk_id", "")),
#                 score=float(score),
#                 content=doc.page_content[:1400],
#                 metadata=metadata,
#             )
#         )
#     return sources


from dataclasses import dataclass
import uuid

from langchain_core.documents import Document
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableConfig
from langchain_groq import ChatGroq
from groq import RateLimitError

from app.config import Settings
from app.schemas import Source
from app.services.conversation_store import ConversationStore
from app.services.loaders import LoadedUpload
from app.services.prompts import ANSWER_PROMPT, REWRITE_PROMPT
from app.services.retrieval import HybridRetriever
from app.services.splitting import split_documents
from app.services.guardrails import check_input, check_output, redact_pii


@dataclass(frozen=True)
class IngestedDocument:
    document_id: str
    metadata: dict
    chunks_indexed: int


class RagService:
    def __init__(
        self,
        *,
        settings: Settings,
        retriever: HybridRetriever,
        conversation_store: ConversationStore,
    ):
        self._settings = settings
        self._retriever = retriever
        self._conversation_store = conversation_store
        self._answer_chain = None
        self._llms = None  # list[ChatGroq], one per API key, built lazily
        self._active_key_index = 0
        self._rewriter = None

    def ingest_document_batch(self, uploads: list[LoadedUpload]) -> list[IngestedDocument]:
        # Takes parsed files, splits them into searchable chunks, stores them
        # in all search backends, and returns a summary of what was stored.
        results: list[IngestedDocument] = []
        all_chunks: list[Document] = []

        for upload in uploads:
            # Step 1: Generate unique ID and merge source metadata into each document
            document_id = str(uuid.uuid4())
            prepared = []
            for doc in upload.docs:
                doc.metadata = {**upload.metadata, **doc.metadata}
                prepared.append(doc)
            # Step 2: Split documents into chunks with IDs and position metadata
            chunks = split_documents(prepared, document_id, self._settings)
            all_chunks.extend(chunks)
            # Track ingestion result for this file
            results.append(
                IngestedDocument(
                    document_id=document_id,
                    metadata=upload.metadata,
                    chunks_indexed=len(chunks),
                )
            )

        if all_chunks:
            # Step 3: Save all chunks to vector store and BM25 cache in one batch
            self._retriever.add_documents(all_chunks)
            # Step 4: Group chunks by document and register each in the DB
            by_document: dict[str, list[Document]] = {}
            for doc in all_chunks:
                by_document.setdefault(str(doc.metadata["document_id"]), []).append(doc)
            for result in results:
                docs_for_id = by_document.get(result.document_id, [])
                self._retriever.register_document(
                    document_id=result.document_id,
                    filename=result.metadata.get("filename", "unknown"),
                    chunk_rows=[
                        {"chunk_id": str(doc.metadata["chunk_id"]), "metadata": doc.metadata}
                        for doc in docs_for_id
                    ],
                )
        return results

    # Chat query with conversation history
    def chat_query(
        self,
        *,
        conversation_id: str,
        question: str,
        filters: dict | None = None,
    ) -> tuple[str, list[Source], str]:
        # GUARDRAIL: validate + sanitize input BEFORE anything touches the LLM or history
        input_check = check_input(question)
        if not input_check.allowed:
            raise ValueError(input_check.reason)
        question = redact_pii(question)

        if _is_greeting(question):
            answer = GREETING_REPLY
            self._conversation_store.append_exchange(conversation_id, question, answer)
            return answer, [], question

        history = self._conversation_store.get_messages(conversation_id)

        rewritten = self._get_rewriter().invoke(
            {"chat_history": history, "question": question},
            config=RunnableConfig(
                run_name="query-rewrite",
                tags=["rag", "rewrite"],
                metadata={"conversation_id": conversation_id},
            ),
        )

        docs = self._retriever.retrieve(rewritten, filters)
        sources = to_sources(docs)

        answer = self._answer(question=question, sources=sources, history=history)

        # GUARDRAIL: check output before persisting/returning
        output_check = check_output(answer, sources)
        if not output_check.allowed:
            answer = "I couldn't generate a reliable answer to that. Could you rephrase?"

        self._conversation_store.append_exchange(conversation_id, question, answer)

        return answer, sources, rewritten

    # Streaming version of chat_query — yields answer chunks as they come
    # from the LLM, then saves the full exchange once the stream ends.
    #
    # IMPORTANT: every path below ends with a "chunk" carrying human-readable
    # text, followed by a "done". We deliberately do NOT rely on a bare
    # "error" event type here — if the frontend doesn't have a handler for
    # "error", that event renders as nothing and the user sees a blank
    # bubble. Sending the message as a normal "chunk" guarantees it's always
    # visible, regardless of what the frontend does or doesn't handle.
    def chat_query_stream(
        self,
        *,
        conversation_id: str,
        question: str,
        filters: dict | None = None,
    ):
        # GUARDRAIL: validate + sanitize input before starting the stream.
        input_check = check_input(question)
        if not input_check.allowed:
            message = input_check.reason or "I can't help with that request."
            self._conversation_store.append_exchange(conversation_id, question, message)
            yield {"type": "chunk", "content": message}
            yield {"type": "done", "sources": [], "rewritten_question": question, "blocked": True}
            return

        question = redact_pii(question)

        if _is_greeting(question):
            answer = GREETING_REPLY
            self._conversation_store.append_exchange(conversation_id, question, answer)
            yield {"type": "chunk", "content": answer}
            yield {"type": "done", "sources": [], "rewritten_question": question}
            return

        history = self._conversation_store.get_messages(conversation_id)

        full_answer = ""
        rewritten = question
        sources: list[Source] = []
        try:
            rewritten = self._get_rewriter().invoke(
                {"chat_history": history, "question": question},
                config=RunnableConfig(
                    run_name="query-rewrite",
                    tags=["rag", "rewrite"],
                    metadata={"conversation_id": conversation_id},
                ),
            )

            docs = self._retriever.retrieve(rewritten, filters)
            sources = to_sources(docs)
            context = "\n\n".join(
                f"[{index}] (source: {source.metadata.get('filename', 'unknown')}) {source.content}"
                for index, source in enumerate(sources, start=1)
            )

            for token in self._stream_with_fallback(
                ANSWER_PROMPT, {"question": question, "context": context, "chat_history": history}
            ):
                full_answer += token
                yield {"type": "chunk", "content": token}

            # GUARDRAIL: the LLM can legitimately stream zero tokens (empty
            # finish, transient provider hiccup, etc). Without this check the
            # generator would go straight to "done" with nothing ever sent,
            # so the user sees a blank response instead of any message at all.
            if not full_answer.strip():
                full_answer = "I couldn't generate a reliable answer to that. Could you rephrase?"
                yield {"type": "chunk", "content": full_answer}

            self._conversation_store.append_exchange(conversation_id, question, full_answer)

            yield {
                "type": "done",
                "sources": [s.model_dump() for s in sources],
                "rewritten_question": rewritten,
            }
        except RuntimeError as exc:
            # Raised by _invoke_with_fallback / _stream_with_fallback when every
            # configured Groq key is rate-limited (e.g. daily token cap hit).
            # Sent as a visible chunk (not a bare "error" event) so it always
            # shows up in the chat instead of a blank bubble.
            message = "All configured API keys are currently rate-limited. Please try again shortly."
            self._conversation_store.append_exchange(conversation_id, question, message)
            yield {"type": "chunk", "content": message}
            yield {
                "type": "done",
                "sources": [s.model_dump() for s in sources],
                "rewritten_question": rewritten,
                "rate_limited": True,
            }
        except Exception as exc:
            # Catch any unexpected errors during streaming and still send
            # something visible instead of leaving the bubble blank.
            message = "An error occurred while generating the response. Please try again."
            self._conversation_store.append_exchange(conversation_id, question, message)
            yield {"type": "chunk", "content": message}
            yield {
                "type": "done",
                "sources": [s.model_dump() for s in sources],
                "rewritten_question": rewritten,
                "error": True,
            }



    def query(self, question: str, filters: dict | None = None) -> tuple[str, list[Source]]:
        # GUARDRAIL: validate + sanitize input BEFORE anything touches the LLM
        input_check = check_input(question)
        if not input_check.allowed:
            raise ValueError(input_check.reason)
        question = redact_pii(question)

        if _is_greeting(question):
            return GREETING_REPLY, []

        docs = self._retriever.retrieve(question, filters)
        sources = to_sources(docs)
        answer = self._answer(question=question, sources=sources)

        # GUARDRAIL: check output before returning
        output_check = check_output(answer, sources)
        if not output_check.allowed:
            answer = "I couldn't generate a reliable answer to that. Could you rephrase?"

        return answer, sources

    def delete_document(self, document_id: str) -> None:
        self._retriever.delete_document(document_id)

    def list_documents(self) -> list[dict]:
        return self._retriever.list_documents()

    def _answer(self, *, question: str, sources: list[Source], history: list | None = None) -> str:
        context = "\n\n".join(
            f"[{index}] (source: {source.metadata.get('filename', 'unknown')}) {source.content}"
            for index, source in enumerate(sources, start=1)
        )
        return self._invoke_with_fallback(
            ANSWER_PROMPT, {"question": question, "context": context, "chat_history": history or []}
        )

    def _get_llms(self) -> list[ChatGroq]:
        """One ChatGroq client per configured API key, built once and reused."""
        if self._llms is None:
            self._llms = [
                ChatGroq(
                    api_key=key,
                    model=self._settings.groq_chat_model,
                    temperature=0.6,
                    max_tokens=4096,
                )
                for key in self._settings.groq_api_key_list
            ]
        return self._llms

    def _iter_llms_from_active(self):
        """Yields (index, llm) starting from the last key known to work,
        wrapping around — so a key that was rate-limited earlier isn't
        retried first on every single request."""
        llms = self._get_llms()
        count = len(llms)
        for offset in range(count):
            index = (self._active_key_index + offset) % count
            yield index, llms[index]

    def _invoke_with_fallback(self, prompt_template, inputs: dict, config=None) -> str:
        last_error: Exception | None = None
        for index, llm in self._iter_llms_from_active():
            try:
                chain = prompt_template | llm | StrOutputParser()
                result = chain.invoke(inputs, config=config) if config else chain.invoke(inputs)
                self._active_key_index = index  # remember the key that worked
                return result
            except RateLimitError as exc:
                last_error = exc
                continue
        raise RuntimeError(
            "All configured Groq API keys are currently rate-limited. Please try again shortly."
        ) from last_error

    def _stream_with_fallback(self, prompt_template, inputs: dict):
        """Streams tokens, falling back to the next key only if a key fails
        BEFORE it has yielded anything — once a key starts streaming, we
        commit to it, since switching mid-stream would duplicate text."""
        last_error: Exception | None = None
        for index, llm in self._iter_llms_from_active():
            yielded_any = False
            try:
                chain = prompt_template | llm | StrOutputParser()
                for token in chain.stream(inputs):
                    yielded_any = True
                    yield token
                self._active_key_index = index
                return
            except RateLimitError as exc:
                last_error = exc
                if yielded_any:
                    raise
                continue
        raise RuntimeError(
            "All configured Groq API keys are currently rate-limited. Please try again shortly."
        ) from last_error

    def _get_answer_chain(self):
        # Kept for backward compatibility with any other call sites; prefer
        # _invoke_with_fallback / _stream_with_fallback for new code.
        if self._answer_chain is None:
            self._answer_chain = ANSWER_PROMPT | self._get_llms()[self._active_key_index] | StrOutputParser()
        return self._answer_chain

    def _get_rewriter(self):
        class _RewriterWithFallback:
            def __init__(self, rag_service: "RagService"):
                self._rag = rag_service

            def invoke(self, inputs: dict, config=None) -> str:
                return self._rag._invoke_with_fallback(REWRITE_PROMPT, inputs, config=config)

        if self._rewriter is None:
            self._rewriter = _RewriterWithFallback(self)
        return self._rewriter


GREETING_WORDS = {"hi", "hello", "hey", "hii", "helo", "hey there", "good morning", "good afternoon", "good evening"}
GREETING_REPLY = "Hi! Welcome to the RAG chatbot. Upload a document or ask me a question and I'll help you find the answer."


def _is_greeting(question: str) -> bool:
    return question.strip().lower().strip("!.? ") in GREETING_WORDS


def to_sources(docs: list[tuple[Document, float]]) -> list[Source]:
    sources: list[Source] = []
    for doc, score in docs:
        metadata = dict(doc.metadata)
        sources.append(
            Source(
                document_id=str(metadata.get("document_id", "")),
                chunk_id=str(metadata.get("chunk_id", "")),
                score=float(score),
                content=doc.page_content[:1400],
                metadata=metadata,
            )
        )
    return sources