from pathlib import Path

import pymupdf

from langchain_core.documents import Document
from langchain_text_splitters import (
    RecursiveCharacterTextSplitter
)


# Extract text and metadata from PDF files
def load_pdf(
    file_path: str,
    category: str,
    subject: str
) -> list[Document]:

    documents = []

    with pymupdf.open(file_path) as pdf:

        for page_number, page in enumerate(pdf):

            text = page.get_text().strip()

            if not text:
                continue

            document = Document(
                page_content=text,
                metadata={
                    "source": Path(file_path).name,
                    "page": page_number + 1,
                    "category": category,
                    "subject": subject
                }
            )

            documents.append(document)

    return documents


# Split documents into smaller searchable chunks
def split_documents(
    documents: list[Document]
) -> list[Document]:

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=150
    )

    return splitter.split_documents(documents)
