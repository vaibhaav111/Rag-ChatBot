
import os

from app.config import Settings


def configure_runtime(settings: Settings) -> None:
    os.environ["GROQ_API_KEYS"] = settings.groq_api_keys
    os.environ["PINECONE_API_KEY"] = settings.pinecone_api_key
    os.environ["LANGSMITH_TRACING"] = "true" if settings.langsmith_tracing else "false"
    os.environ["LANGSMITH_PROJECT"] = settings.langsmith_project
    if settings.langsmith_api_key:
        os.environ["LANGSMITH_API_KEY"] = settings.langsmith_api_key