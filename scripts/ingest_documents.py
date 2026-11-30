import hashlib
from pathlib import Path

from backend.app.config import settings

from backend.app.rag.ingestion import (
    load_pdf,
    split_documents
)

from backend.app.rag.retriever import (
    get_vector_store
)


def ingest_directory(
    directory: str,
    collection_name: str,
    category: str
):

    vector_store = get_vector_store(
        collection_name
    )

    for file_path in Path(directory).rglob("*.pdf"):

        documents = load_pdf(
            file_path=str(file_path),
            category=category,
            subject=file_path.parent.name
        )

        chunks = split_documents(documents)

        if not chunks:
            print(f"Skipped: {file_path.name}")
            continue

        ids = [
            hashlib.sha256(
                f"{file_path}:{i}:{chunk.page_content}"
                .encode()
            ).hexdigest()
            for i, chunk in enumerate(chunks)
        ]

        vector_store.add_documents(
            documents=chunks,
            ids=ids
        )

        print(
            f"Ingested {file_path.name}: "
            f"{len(chunks)} chunks"
        )


if __name__ == "__main__":

    ingest_directory(
        directory="data/raw/academic",
        collection_name=settings.academic_collection,
        category="academic"
    )

    ingest_directory(
        directory="data/raw/administrative",
        collection_name=settings.admin_collection,
        category="administrative"
    )