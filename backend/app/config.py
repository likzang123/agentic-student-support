from pydantic_settings import (
    BaseSettings,
    SettingsConfigDict
)


class Settings(BaseSettings):

    openai_api_key: str = ""
    llm_model: str = ""

    embedding_model: str = "text-embedding-3-small"

    database_url: str = "sqlite:///./student_support.db"

    chroma_persist_directory: str = "./chroma_db"

    academic_collection: str = "academic_materials"

    admin_collection: str = "administrative_faqs"

    retrieval_top_k: int = 3

    max_agent_steps: int = 5

    memory_history_limit: int = 10

    orchestrator_max_tasks: int = 3
    orchestrator_max_input_length: int = 5000

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()