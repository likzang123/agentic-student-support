
from fastapi import APIRouter

from backend.app.schemas.chat import (
    ChatRequest,
    ChatResponse
)

from backend.app.services.chat_service import (
    process_chat
)


router = APIRouter(
    prefix="/api",
    tags=["Chat"]
)


@router.post(
    "/chat",
    response_model=ChatResponse,
    summary="Process a student chat request",
    description=(
        "Routes student requests to specialised "
        "AI agents and returns an aggregated response."
    )
)
def chat(request: ChatRequest) -> ChatResponse:

    return process_chat(
        message=request.message
    )
