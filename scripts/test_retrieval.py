from backend.app.config import settings

from backend.app.rag.retriever import (
    retrieve_documents
)

# query = "What is third normal form?"
query = "What is distributed system?"

documents = retrieve_documents(
    query=query,
    collection_name=settings.academic_collection,
    top_k=3
)

for index, document in enumerate(documents, 1):

    print(f"\nResult {index}")

    print("Metadata:", document.metadata)

    print(document.page_content)