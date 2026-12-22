
from pydantic import Field

from pydantic_settings import (
    BaseSettings,
    SettingsConfigDict
)


class Settings(BaseSettings):

    # ========================================================
    # Large Language Model configuration
    # ========================================================

    openai_api_key: str = ""

    llm_model: str = ""

    embedding_model: str = "text-embedding-3-small"

    # ========================================================
    # Database configuration
    # ========================================================

    database_url: str = "sqlite:///./student_support.db"

    # ========================================================
    # Vector database configuration
    # ========================================================

    chroma_persist_directory: str = "./chroma_db"

    academic_collection: str = "academic_materials"

    admin_collection: str = "administrative_faqs"

    retrieval_top_k: int = 3

    # ========================================================
    # Agent configuration
    # ========================================================

    max_agent_steps: int = 5

    memory_history_limit: int = 10

    orchestrator_max_tasks: int = 3

    orchestrator_max_input_length: int = 5000

    # ========================================================
    # Identity credential configuration
    # ========================================================

    identity_token_bytes: int = Field(
        default=32,
        ge=32,
        le=64
    )

    identity_token_expiry_days: int = Field(
        default=30,
        ge=1,
        le=365
    )

    # ========================================================
    # Environment configuration
    # ========================================================

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


# Shared application settings
settings = Settings()
