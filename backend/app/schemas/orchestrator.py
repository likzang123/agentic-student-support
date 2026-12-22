
from typing import Literal

from pydantic import BaseModel, Field


# Define supported agent names
AgentName = Literal[
    "tutor",
    "enquiry",
    "memory"
]


# Define supported student intents
IntentType = Literal[
    "academic",
    "administrative",
    "multi_intent",
    "memory_management",
    "ambiguous",
    "general",
    "out_of_scope"
]


# Define a delegated task
class DelegatedTask(BaseModel):

    agent: AgentName

    task: str = Field(
        min_length=1,
        description=(
            "A clear standalone task for the "
            "selected specialised agent."
        )
    )

    retrieval_query: str = Field(
        default="",
        description=(
            "A standalone search query for "
            "academic or administrative retrieval."
        )
    )


# Define the complete routing decision
class RoutingDecision(BaseModel):

    intent: IntentType

    tasks: list[DelegatedTask] = Field(
        default_factory=list
    )

    requires_clarification: bool = False

    clarification_question: str = ""

    direct_response: str = ""

    decision_summary: str = Field(
        description=(
            "A brief operational explanation "
            "of the selected routing decision."
        )
    )
