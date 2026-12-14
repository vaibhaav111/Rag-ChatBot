#Load all the settings from the .env file into a single Python object we use the config file 
# and Store that object in the cache.


from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    app_env: str = "local"
    app_api_key: str = Field(min_length=8)
    database_url: str = Field(min_length=1)

    # groq (chat model) - comma-separated list of keys for fallback/rotation
    groq_api_keys: str = Field(min_length=1)
    # groq_chat_model: str = "llama-3.3-70b-versatile"
    groq_chat_model: str = "openai/gpt-oss-120b"

    @property
    def groq_api_key_list(self) -> list[str]:
        return [key.strip() for key in self.groq_api_keys.split(",") if key.strip()]

    # huggingface embeddings (local, no API key needed)
    hf_embedding_model: str = "BAAI/bge-large-en-v1.5"

    pinecone_api_key: str = Field(min_length=1)
    pinecone_index_name: str = "langchain-production-rag"
    pinecone_cloud: str = "aws"
    pinecone_region: str = "us-east-1"

    langsmith_tracing: bool = False
    langsmith_api_key: str | None = None
    langsmith_project: str = "langchain-production-rag"

    data_dir: Path = Path(".data")
    chunk_size: int = 900
    chunk_overlap: int = 200
    top_k_dense: int = 10
    top_k_sparse: int = 10
    top_k_final: int = 6

    max_upload_mb: int = 25
    max_upload_files: int = 25
    max_total_upload_mb: int = 250
    upload_load_concurrency: int = 8

    @property
    def embedding_dimension(self) -> int:
        return 1024  # BAAI/bge-large-en-v1.5 output dimension, try 768


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.data_dir.mkdir(parents=True, exist_ok=True)
    return settings