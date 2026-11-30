# from backend.app.config import settings
# from backend.app.rag.retriever import retrieve_documents

# # query = "How can I borrow books from the library?"
# query = "How many semesters are there in a year?"

# documents = retrieve_documents(
#     query=query,
#     collection_name=settings.admin_collection,
#     top_k=settings.retrieval_top_k
# )

# print("=" * 70)
# print("ADMINISTRATIVE RETRIEVAL TEST")
# print("=" * 70)

# print("Question:", query)
# print("Retrieved documents:", len(documents))

# for i, document in enumerate(documents, start=1):

#     print("\n" + "=" * 70)
#     print("Source", i)
#     print("Metadata:", document.metadata)
#     print("\nContent:")
#     print(document.page_content)


from backend.app.config import settings
from backend.app.rag.retriever import retrieve_documents


query = input("Enter your enquiry: ")

documents = retrieve_documents(
    query=query,
    collection_name=settings.admin_collection,
    top_k=settings.retrieval_top_k
)

print("=" * 70)
print("ADMINISTRATIVE RETRIEVAL TEST")
print("=" * 70)

print("Question:", query)
print("Collection:", settings.admin_collection)
print("Retrieved documents:", len(documents))

for i, document in enumerate(documents, start=1):

    print("\n" + "=" * 70)
    print("Source:", i)
    print("Metadata:", document.metadata)
    print("\nContent:")
    print(document.page_content)
