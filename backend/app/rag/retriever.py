from langchain_chroma import Chroma

from backend.app.config import settings

from backend.app.rag.embeddings import (
    get_embedding_model
)


def get_vector_store(collection_name: str):

    return Chroma(
        collection_name=collection_name,
        embedding_function=get_embedding_model(),
        persist_directory=(
            settings.chroma_persist_directory
        )
    )


def retrieve_documents(
    query: str,
    collection_name: str,
    top_k: int = 3
):

    vector_store = get_vector_store(
        collection_name
    )

    return vector_store.similarity_search(
        query=query,
        k=top_k
    )