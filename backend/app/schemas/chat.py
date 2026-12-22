
from typing import Literal, Any

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator
)

from backend.app.config import settings

from backend.app.schemas.orchestrator import (
    AgentName,
    IntentType
)


# Supported chat execution statuses
ChatStatus = Literal[
    "completed",
    "partial_success",
    "insufficient_evidence",
    "clarification_required",
    "direct_response",
    "invalid_input",
    "routing_error",
    "execution_error"
]


# Student chat request
class ChatRequest(BaseModel):

    model_config = ConfigDict(extra="forbid")

    message: str = Field(
        min_length=1,
        max_length=settings.orchestrator_max_input_length,
        description="The student's message."
    )

    @field_validator("message")
    @classmethod
    def validate_message(cls, value: str) -> str:

        value = value.strip()

        if not value:
            raise ValueError(
                "Message cannot be empty."
            )

        return value


# Individual specialised agent result
class AgentResult(BaseModel):

    agent: AgentName

    task: str

    status: Literal[
        "completed",
        "insufficient_evidence",
        "not_available",
        "failed"
    ]

    response: str = ""

    sources: list[dict[str, Any]] = Field(
        default_factory=list
    )

    escalation_required: bool = False

    error: str | None = None

    execution_time_ms: float = Field(
        default=0.0,
        ge=0
    )


# Complete student-facing chat response
class ChatResponse(BaseModel):

    request_id: str

    status: ChatStatus

    intent: IntentType | None = None

    response: str

    agents_used: list[AgentName] = Field(
        default_factory=list
    )

    agent_results: list[AgentResult] = Field(
        default_factory=list
    )

    requires_clarification: bool = False

    clarification_question: str = ""

    routing_time_ms: float = Field(
        default=0.0,
        ge=0
    )

    total_time_ms: float = Field(
        default=0.0,
        ge=0
    )
