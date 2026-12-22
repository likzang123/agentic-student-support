# from fastapi import FastAPI


# app = FastAPI(
#     title="Agentic AI Student Support System",
#     description=(
#         "Multi-Agent System for Student Learning "
#         "and Enquiry Management"
#     ),
#     version="1.0.0"
# )


# @app.get("/")
# def root():
#     return {
#         "message": "Agentic AI Student Support System",
#         "status": "running"
#     }


# @app.get("/health")
# def health_check():
#     return {
#         "status": "healthy"
#     }


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.routers.chat import router as chat_router

# Initialise the FastAPI application
app = FastAPI(
    title="Agentic AI Student Support System",
    description=(
        "Multi-Agent System for Student Learning "
        "and Enquiry Management"
    ),
    version="1.0.0"
)


# Allowed frontend origins for local development
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
]


# Configure Cross-Origin Resource Sharing (CORS)
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

app.include_router(chat_router)

# Root endpoint
@app.get("/", tags=["System"])
def root():
    return {
        "message": "Agentic AI Student Support System",
        "status": "running"
    }


# Health-check endpoint
@app.get("/health", tags=["System"])
def health_check():
    return {
        "status": "healthy"
    }
