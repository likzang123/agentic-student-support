
import logging
import time

from uuid import uuid4

from backend.app.agents.orchestrator import (
    orchestrator_agent
)

from backend.app.agents.tutor_agent import (
    tutor_agent
)

from backend.app.agents.enquiry_agent import (
    enquiry_agent
)

from backend.app.schemas.orchestrator import (
    DelegatedTask
)

from backend.app.schemas.chat import (
    AgentResult,
    ChatResponse
)


logger = logging.getLogger(__name__)


# ============================================================
# Step 1: Register supported specialised agents
# ============================================================

AGENT_REGISTRY = {
    "tutor": tutor_agent,
    "enquiry": enquiry_agent
}


AGENT_LABELS = {
    "tutor": "Tutor Agent",
    "enquiry": "Enquiry Agent",
    "memory": "Memory Agent"
}


# ============================================================
# Step 2: Calculate processing latency
# ============================================================

def elapsed_ms(start_time: float) -> float:

    return round(
        (time.perf_counter() - start_time) * 1000,
        3
    )


# ============================================================
# Step 3: Normalise source metadata
# ============================================================

def normalise_sources(sources):

    if not isinstance(sources, list):
        return []

    normalised = []

    # Expose only recognised reference metadata.
    # Do not expose private paths or arbitrary metadata.
    allowed_fields = {
        "source_id",
        "title",
        "filename",
        "page",
        "page_number"
    }

    for source in sources:

        if not isinstance(source, dict):
            continue

        reference = {
            key: value
            for key, value in source.items()
            if key in allowed_fields
            and isinstance(
                value,
                (str, int, float, bool)
            )
        }

        if reference:
            normalised.append(reference)

    return normalised


# ============================================================
# Step 4: Execute an individual delegated task
# ============================================================

def execute_task(
    task: DelegatedTask,
    memory_context: str = ""
) -> AgentResult:

    start_time = time.perf_counter()

    # Memory execution requires session management.
    # Do not claim that a preference has been saved.
    if task.agent == "memory":

        return AgentResult(
            agent="memory",
            task=task.task,
            status="not_available",
            response=(
                "Persistent memory operations are not "
                "available in the current chat integration."
            ),
            execution_time_ms=elapsed_ms(start_time)
        )

    handler = AGENT_REGISTRY.get(task.agent)

    if handler is None:

        return AgentResult(
            agent=task.agent,
            task=task.task,
            status="failed",
            response="The requested agent is unavailable.",
            error="agent_unavailable",
            execution_time_ms=elapsed_ms(start_time)
        )

    try:

        # Execute the actual specialised agent
        result = handler(
            query=task.task,
            memory_context=memory_context,
            retrieval_query=task.retrieval_query
        )

        if not isinstance(result, dict):

            raise ValueError(
                "Invalid agent response."
            )

        if result.get("agent") != task.agent:

            raise ValueError(
                "Unexpected responding agent."
            )

        agent_status = result.get("status")

        answer = result.get("answer", "")

        if not isinstance(answer, str):

            raise ValueError(
                "Invalid agent answer format."
            )

        answer = answer.strip()

        if not answer:

            raise ValueError(
                "Agent returned an empty answer."
            )

        # Successful task execution
        if agent_status == "completed":

            status = "completed"

        # Controlled knowledge limitation
        elif agent_status == "insufficient_evidence":

            status = "insufficient_evidence"

        # Other unsuccessful agent outcomes
        else:

            status = "failed"

        return AgentResult(
            agent=task.agent,
            task=task.task,
            status=status,
            response=answer,
            sources=normalise_sources(
                result.get("sources", [])
            ),
            escalation_required=(
                result.get("escalation_required") is True
            ),
            error=(
                "agent_execution_failed"
                if status == "failed"
                else None
            ),
            execution_time_ms=elapsed_ms(start_time)
        )

    except Exception as error:

        logger.error(
            "agent=%s execution_error=%s",
            task.agent,
            type(error).__name__
        )

        return AgentResult(
            agent=task.agent,
            task=task.task,
            status="failed",
            response=(
                "The specialised agent could not "
                "complete this request. "
                "Please try again later."
            ),
            error="agent_execution_failed",
            execution_time_ms=elapsed_ms(start_time)
        )


# ============================================================
# Step 5: Aggregate specialised agent responses
# ============================================================

def aggregate_responses(
    results: list[AgentResult]
) -> str:

    if not results:

        return (
            "No specialised agent response "
            "was available."
        )

    if len(results) == 1:

        return results[0].response

    sections = []

    for index, result in enumerate(
        results,
        start=1
    ):

        agent_label = AGENT_LABELS.get(
            result.agent,
            result.agent
        )

        sections.append(
            f"## Task {index} — {agent_label}\n\n"
            f"{result.response}"
        )

    return "\n\n---\n\n".join(sections)


# ============================================================
# Step 6: Determine the overall execution status
# ============================================================

def determine_execution_status(
    results: list[AgentResult]
):

    if not results:
        return "execution_error"

    completed_count = sum(
        result.status == "completed"
        for result in results
    )

    if completed_count == len(results):
        return "completed"

    if completed_count > 0:
        return "partial_success"

    if all(
        result.status == "insufficient_evidence"
        for result in results
    ):
        return "insufficient_evidence"

    return "execution_error"


# ============================================================
# Step 7: Process the complete student request
# ============================================================

def process_chat(
    message: str
) -> ChatResponse:

    start_time = time.perf_counter()

    request_id = str(uuid4())

    try:

        # Persistent memory will be integrated later.
        memory_context = ""

        # --------------------------------------------
        # Stage A: Generate the routing decision
        # --------------------------------------------

        routing = orchestrator_agent(
            query=message,
            memory_context=memory_context
        )

        request_id = routing.get(
            "request_id",
            request_id
        )

        routing_status = routing.get("status")

        intent = routing.get("intent")

        routing_time = routing.get(
            "routing_time_ms",
            0.0
        )

        # --------------------------------------------
        # Stage B: Handle clarification
        # --------------------------------------------

        if routing_status == "clarification_required":

            question = routing.get(
                "clarification_question",
                ""
            )

            return ChatResponse(
                request_id=request_id,
                status="clarification_required",
                intent=intent,
                response=question,
                requires_clarification=True,
                clarification_question=question,
                routing_time_ms=routing_time,
                total_time_ms=elapsed_ms(start_time)
            )

        # --------------------------------------------
        # Stage C: Handle direct responses
        # --------------------------------------------

        if routing_status == "direct_response":

            return ChatResponse(
                request_id=request_id,
                status="direct_response",
                intent=intent,
                response=routing.get(
                    "direct_response",
                    ""
                ),
                routing_time_ms=routing_time,
                total_time_ms=elapsed_ms(start_time)
            )

        # --------------------------------------------
        # Stage D: Handle routing failures
        # --------------------------------------------

        if routing_status in (
            "invalid_input",
            "routing_error"
        ):

            return ChatResponse(
                request_id=request_id,
                status=routing_status,
                intent=intent,
                response=routing.get(
                    "direct_response",
                    "Unable to process the request."
                ),
                routing_time_ms=routing_time,
                total_time_ms=elapsed_ms(start_time)
            )

        if routing_status != "routed":

            raise ValueError(
                "Unexpected routing status."
            )

        # --------------------------------------------
        # Stage E: Validate delegated tasks
        # --------------------------------------------

        tasks = [
            DelegatedTask.model_validate(task)
            for task in routing.get("tasks", [])
        ]

        if not tasks:

            raise ValueError(
                "No delegated tasks available."
            )

        # --------------------------------------------
        # Stage F: Execute specialised agents
        # --------------------------------------------

        results = []

        agents_used = []

        for task in tasks:

            result = execute_task(
                task=task,
                memory_context=memory_context
            )

            results.append(result)

            if (
                task.agent in AGENT_REGISTRY
                and task.agent not in agents_used
            ):

                agents_used.append(task.agent)

        # --------------------------------------------
        # Stage G: Aggregate responses
        # --------------------------------------------

        final_response = aggregate_responses(
            results
        )

        final_status = determine_execution_status(
            results
        )

        # --------------------------------------------
        # Stage H: Record execution metadata
        # --------------------------------------------

        logger.info(
            "request_id=%s intent=%s status=%s "
            "agents=%s total_time_ms=%s",
            request_id,
            intent,
            final_status,
            agents_used,
            elapsed_ms(start_time)
        )

        # --------------------------------------------
        # Stage I: Return the final chat response
        # --------------------------------------------

        return ChatResponse(
            request_id=request_id,
            status=final_status,
            intent=intent,
            response=final_response,
            agents_used=agents_used,
            agent_results=results,
            routing_time_ms=routing_time,
            total_time_ms=elapsed_ms(start_time)
        )

    except Exception as error:

        logger.error(
            "request_id=%s chat_error=%s",
            request_id,
            type(error).__name__
        )

        return ChatResponse(
            request_id=request_id,
            status="execution_error",
            response=(
                "The system could not complete "
                "your request. Please try again later."
            ),
            total_time_ms=elapsed_ms(start_time)
        )
