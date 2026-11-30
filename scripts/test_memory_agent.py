
import json
import time

from pathlib import Path
from datetime import datetime
from uuid import uuid4

from backend.app.config import settings

from backend.app.database.connection import (
    init_database,
    SessionLocal
)

from backend.app.database.models import User

from backend.app.agents.memory_agent import memory_agent


def run_tests():

    init_database()

    results = []

    # Use unique synthetic test users
    user_id = f"test_user_{uuid4().hex}"
    other_user_id = f"test_user_{uuid4().hex}"

    def test(test_id, description, function):

        start_time = time.perf_counter()

        try:

            function()

            status = "PASS"
            error_message = ""

        except Exception as error:

            status = "FAIL"
            error_message = str(error)

        latency = round(
            (time.perf_counter() - start_time) * 1000,
            3
        )

        result = {
            "test_id": test_id,
            "description": description,
            "result": status,
            "latency_ms": latency,
            "error": error_message
        }

        results.append(result)

        print(
            f"{test_id} | {description} | "
            f"{status} | {latency} ms"
        )

        if error_message:
            print("Error:", error_message)

    # Prepare independent test sessions
    session_id = memory_agent.start_session(
        user_id
    )["session_id"]

    second_session_id = memory_agent.start_session(
        user_id
    )["session_id"]

    memory_agent.start_session(other_user_id)

    # M01: Unique session creation
    def test_session():

        assert session_id
        assert second_session_id
        assert session_id != second_session_id

    # M02: Store user message
    def test_user_message():

        memory_agent.store_message(
            user_id,
            session_id,
            "user",
            "Explain database normalisation."
        )

        history = memory_agent.get_history(
            user_id,
            session_id
        )

        assert history[-1]["role"] == "user"

        assert history[-1]["content"] == (
            "Explain database normalisation."
        )

    # M03: Store assistant message
    def test_assistant_message():

        memory_agent.store_message(
            user_id,
            session_id,
            "assistant",
            "Normalisation reduces data redundancy."
        )

        history = memory_agent.get_history(
            user_id,
            session_id
        )

        assert history[-1]["role"] == "assistant"

    # M04: Retrieve chronological history
    def test_history():

        history = memory_agent.get_history(
            user_id,
            session_id
        )

        assert len(history) == 2
        assert history[0]["role"] == "user"
        assert history[1]["role"] == "assistant"

    # M05: Save preference
    def test_save_preference():

        result = memory_agent.remember_preference(
            user_id,
            "explanation_level",
            "beginner",
            consent=True
        )

        assert result["status"] == "completed"

    # M06: Preference across sessions
    def test_persistent_preference():

        context = memory_agent.get_context(
            user_id,
            second_session_id
        )

        assert context["user_preferences"][
            "explanation_level"
        ] == "beginner"

    # M07: Update preference
    def test_update_preference():

        memory_agent.remember_preference(
            user_id,
            "explanation_level",
            "advanced",
            consent=True
        )

        preferences = memory_agent.get_preferences(
            user_id
        )

        assert preferences[
            "explanation_level"
        ] == "advanced"

    # M08: Consent requirement
    def test_consent():

        result = memory_agent.remember_preference(
            user_id,
            "answer_length",
            "concise",
            consent=False
        )

        assert result["status"] == "consent_required"

        assert "answer_length" not in (
            memory_agent.get_preferences(user_id)
        )

    # M09: Invalid preference
    def test_invalid_preference():

        result = memory_agent.remember_preference(
            user_id,
            "unsupported_key",
            "test_value",
            consent=True
        )

        assert result["status"] == "invalid_preference"

        assert "unsupported_key" not in (
            memory_agent.get_preferences(user_id)
        )

    # M10: Session isolation
    def test_session_isolation():

        history = memory_agent.get_history(
            user_id,
            second_session_id
        )

        assert history == []

    # M11: User isolation
    def test_user_isolation():

        try:

            memory_agent.get_history(
                other_user_id,
                session_id
            )

        except PermissionError:

            assert memory_agent.get_preferences(
                other_user_id
            ) == {}

            return

        raise AssertionError(
            "Unauthorised access was permitted."
        )

    # M12: Combined memory context
    def test_combined_context():

        context = memory_agent.get_context(
            user_id,
            session_id
        )

        assert len(
            context["conversation_history"]
        ) == 2

        assert context["user_preferences"][
            "explanation_level"
        ] == "advanced"

    # M13: Delete preference
    def test_delete_preference():

        result = memory_agent.forget_preference(
            user_id,
            "explanation_level"
        )

        assert result["status"] == "completed"

        assert "explanation_level" not in (
            memory_agent.get_preferences(user_id)
        )

    # M14: Clear conversation
    def test_clear_history():

        result = memory_agent.clear_conversation(
            user_id,
            session_id
        )

        assert result["deleted_messages"] == 2

        assert memory_agent.get_history(
            user_id,
            session_id
        ) == []

    # M15: History limit
    def test_history_limit():

        limit = settings.memory_history_limit

        for i in range(limit + 5):

            memory_agent.store_message(
                user_id,
                session_id,
                "user",
                f"Test message {i}"
            )

        history = memory_agent.get_history(
            user_id,
            session_id
        )

        assert len(history) == limit

        assert history[0]["content"] == (
            "Test message 5"
        )

        assert history[-1]["content"] == (
            f"Test message {limit + 4}"
        )

    test_cases = [
        ("M01", "Create unique sessions", test_session),
        ("M02", "Store user message", test_user_message),
        ("M03", "Store assistant message", test_assistant_message),
        ("M04", "Retrieve history", test_history),
        ("M05", "Save preference", test_save_preference),
        ("M06", "Cross-session preference", test_persistent_preference),
        ("M07", "Update preference", test_update_preference),
        ("M08", "Consent requirement", test_consent),
        ("M09", "Reject invalid preference", test_invalid_preference),
        ("M10", "Session isolation", test_session_isolation),
        ("M11", "User isolation", test_user_isolation),
        ("M12", "Combined memory context", test_combined_context),
        ("M13", "Delete preference", test_delete_preference),
        ("M14", "Clear conversation", test_clear_history),
        ("M15", "History limit", test_history_limit)
    ]

    print("=" * 70)
    print("MEMORY AGENT FUNCTIONAL TESTING")
    print("=" * 70)

    try:

        for test_id, description, function in test_cases:

            test(test_id, description, function)

    finally:

        # Remove synthetic test users and their data
        with SessionLocal.begin() as db:

            for test_user_id in (
                user_id,
                other_user_id
            ):

                user = db.get(User, test_user_id)

                if user is not None:
                    db.delete(user)

    output_directory = Path("evaluation/results")

    output_directory.mkdir(
        parents=True,
        exist_ok=True
    )

    timestamp = datetime.now().strftime(
        "%Y%m%d_%H%M%S"
    )

    output_file = output_directory / (
        f"memory_agent_results_{timestamp}.json"
    )

    with open(
        output_file,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            results,
            file,
            indent=4,
            ensure_ascii=False
        )

    passed = sum(
        result["result"] == "PASS"
        for result in results
    )

    failed = len(results) - passed

    print("\n" + "=" * 70)
    print("TESTING COMPLETED")
    print("Total tests:", len(results))
    print("Passed:", passed)
    print("Failed:", failed)

    print(
        "Pass rate:",
        round(passed / len(results) * 100, 2),
        "%"
    )

    print("Results saved to:", output_file)
    print("=" * 70)


if __name__ == "__main__":

    run_tests()
