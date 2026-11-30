
from uuid import uuid4

from backend.app.database.connection import (
    init_database,
    SessionLocal
)

from backend.app.database.models import User

from backend.app.agents.memory_agent import memory_agent
from backend.app.agents.tutor_agent import tutor_agent


def run_test():

    init_database()

    user_id = f"integration_test_{uuid4().hex}"

    try:

        session = memory_agent.start_session(
            user_id
        )

        session_id = session["session_id"]

        # Save an authorised preference
        memory_agent.remember_preference(
            user_id,
            "explanation_level",
            "beginner",
            consent=True
        )

        # First academic question
        question_1 = (
            "Explain distributed systems."
        )

        context_1 = memory_agent.format_context(
            user_id,
            session_id
        )

        response_1 = tutor_agent(
            query=question_1,
            memory_context=context_1
        )

        memory_agent.store_message(
            user_id,
            session_id,
            "user",
            question_1
        )

        memory_agent.store_message(
            user_id,
            session_id,
            "assistant",
            response_1["answer"]
        )

        print("\nFIRST QUESTION:")
        print(question_1)

        print("\nFIRST RESPONSE:")
        print(response_1["answer"])

        # Context-dependent follow-up
        question_2 = (
            "Can you give me an example?"
        )

        context_2 = memory_agent.format_context(
            user_id,
            session_id
        )

        print("\nMEMORY CONTEXT:")
        print(context_2)

        # Manually rewritten retrieval query
        response_2 = tutor_agent(
            query=question_2,
            memory_context=context_2,
            retrieval_query=(
                "Give an example of distributed systems."
            )
        )

        memory_agent.store_message(
            user_id,
            session_id,
            "user",
            question_2
        )

        memory_agent.store_message(
            user_id,
            session_id,
            "assistant",
            response_2["answer"]
        )

        print("\nFOLLOW-UP QUESTION:")
        print(question_2)

        print("\nFOLLOW-UP RESPONSE:")
        print(response_2["answer"])

        print("\nSOURCES:")
        print(response_2["sources"])

        print("\nFINAL CONVERSATION HISTORY:")

        print(
            memory_agent.format_context(
                user_id,
                session_id
            )
        )

    finally:

        # Remove synthetic integration test data
        with SessionLocal.begin() as db:

            user = db.get(User, user_id)

            if user is not None:
                db.delete(user)


if __name__ == "__main__":

    run_test()
