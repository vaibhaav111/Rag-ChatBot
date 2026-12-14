
import json

from langchain_core.messages import AIMessage, BaseMessage, HumanMessage
from psycopg.rows import tuple_row
from psycopg_pool import ConnectionPool


class ConversationStore:
    def __init__(self, database_url: str):
        self._pool = ConnectionPool(
            conninfo=database_url,
            min_size=1,
            max_size=10,
            kwargs={"autocommit": True, "row_factory": tuple_row},
        )
        self._init_db()

    def _init_db(self) -> None:
        with self._pool.connection() as conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS conversation_messages (
                    id BIGSERIAL PRIMARY KEY,
                    conversation_id TEXT NOT NULL,
                    role TEXT NOT NULL CHECK (role IN ('human', 'ai')),
                    content TEXT NOT NULL,
                    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
                )
                """
            )
            conn.execute(
                """
                CREATE INDEX IF NOT EXISTS idx_conversation_messages_conversation
                ON conversation_messages (conversation_id, id)
                """
            )

    def get_messages(self, conversation_id: str, limit: int = 12) -> list[BaseMessage]:
        with self._pool.connection() as conn:
            rows = conn.execute(
                """
                SELECT role, content
                FROM conversation_messages
                WHERE conversation_id = %s
                ORDER BY id DESC
                LIMIT %s
                """,
                (conversation_id, limit),
            ).fetchall()

        rows.reverse()
        messages: list[BaseMessage] = []
        for role, content in rows:
            if role == "human":
                messages.append(HumanMessage(content=content))
            elif role == "ai":
                messages.append(AIMessage(content=content))
        return messages

    def append_exchange(self, conversation_id: str, question: str, answer: str) -> None:
        with self._pool.connection() as conn:
            with conn.transaction():
                conn.execute(
                    """
                    INSERT INTO conversation_messages (conversation_id, role, content)
                    VALUES (%s, %s, %s)
                    """,
                    (conversation_id, "human", question),
                )
                conn.execute(
                    """
                    INSERT INTO conversation_messages (conversation_id, role, content)
                    VALUES (%s, %s, %s)
                    """,
                    (conversation_id, "ai", answer),
                )

    def list_conversations(self) -> list[dict]:
        with self._pool.connection() as conn:
            rows = conn.execute(
                """
                SELECT
                    conversation_id,
                    MIN(content) FILTER (WHERE role = 'human') AS first_message,
                    MAX(created_at) AS last_message_at
                FROM conversation_messages
                GROUP BY conversation_id
                ORDER BY last_message_at DESC
                """
            ).fetchall()

        conversations = []
        for conversation_id, first_message, last_message_at in rows:
            title = (first_message or "New conversation").strip()
            if len(title) > 60:
                title = title[:57] + "..."
            conversations.append(
                {
                    "conversation_id": conversation_id,
                    "title": title,
                    "last_message_at": last_message_at,
                }
            )
        return conversations

    def delete_conversation(self, conversation_id: str) -> None:
        with self._pool.connection() as conn:
            conn.execute(
                "DELETE FROM conversation_messages WHERE conversation_id = %s",
                (conversation_id,),
            )

    def export(self, conversation_id: str) -> str:
        messages = self.get_messages(conversation_id, limit=1000)
        return json.dumps(
            [{"type": msg.type, "content": str(msg.content)} for msg in messages],
            ensure_ascii=True,
            indent=2,
        )

    def close(self) -> None:
        self._pool.close()