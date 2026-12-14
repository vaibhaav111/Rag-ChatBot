

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  

from app.api import router
from app.config import get_settings


def create_app() -> FastAPI:
    # Load settings (creates .data folder)
    settings = get_settings()
    
    app = FastAPI(
        title="LangChain Production RAG",
        version="0.2.0",
        docs_url="/docs",
        redoc_url="/redoc",
    )

    allowed_origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
    if settings.app_env != "local":
        # In non-local envs, set your real deployed frontend origin here
        # instead of leaving the dev origins in place.
        allowed_origins = allowed_origins
    app.add_middleware(
        CORSMiddleware,
        allow_origins=allowed_origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/health")
    def health() -> dict:
        return {"status": "healthy"}

    
    app.include_router(router)

    return app


app = create_app()