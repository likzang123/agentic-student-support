# from langchain_openai import OpenAIEmbeddings

# from backend.app.config import settings


# def get_embedding_model():

#     return OpenAIEmbeddings(
#         model=settings.embedding_model,
#         api_key=settings.openai_api_key
#     )


from functools import lru_cache

from langchain_huggingface import HuggingFaceEmbeddings

from backend.app.config import settings


@lru_cache(maxsize=1)
def get_embedding_model():

    return HuggingFaceEmbeddings(
        model_name=settings.embedding_model,
        model_kwargs={
            "device": "cpu"
        },
        encode_kwargs={
            "normalize_embeddings": True
        }
    )
