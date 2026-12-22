
import json

from backend.app.config import settings
from backend.app.database import repository


# ============================================================
# Supported non-sensitive user preferences
# ============================================================

ALLOWED_PREFERENCES = {
    "explanation_level": {
        "beginner",
        "intermediate",
        "advanced"
    },
    "answer_length": {
        "concise",
        "detailed"
    },
    "response_format": {
        "paragraph",
        "bullet_points",
        "step_by_step"
    },
    "preferred_language": {
        "english",
        "malay",
        "chinese"
    }
}


# ============================================================
# Memory Agent
# ============================================================

class MemoryAgent:
    """
    Manages short-term conversation memory and authorised
    long-term user preferences through the database repository.

    User identity must be established by the calling service.
    Session ownership is enforced by the database repository.
    """

    # ========================================================
    # 1. Create a conversation session
    # ========================================================

    def start_session(self, user_id: str):
        """Create a new conversation session for a user."""

        session_id = repository.create_session(
            user_id=user_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "user_id": user_id,
            "session_id": session_id
        }

    # ========================================================
    # 2. Store conversation messages
    # ========================================================

    def store_message(
        self,
        user_id: str,
        session_id: str,
        role: str,
        content: str
    ):
        """Store a message in an authorised conversation."""

        repository.save_message(
            user_id=user_id,
            session_id=session_id,
            role=role,
            content=content
        )

        return {
            "agent": "memory",
            "status": "completed"
        }

    # ========================================================
    # 3. Retrieve short-term conversation memory
    # ========================================================

    def get_history(
        self,
        user_id: str,
        session_id: str
    ):
        """Retrieve recent messages from an authorised session."""

        return repository.get_recent_messages(
            user_id=user_id,
            session_id=session_id,
            limit=settings.memory_history_limit
        )

    # ========================================================
    # 4. Save authorised long-term preferences
    # ========================================================

    def remember_preference(
        self,
        user_id: str,
        key: str,
        value: str,
        consent: bool = False
    ):
        """Save a supported preference with explicit consent."""

        # Require explicit user consent
        if consent is not True:

            return {
                "agent": "memory",
                "status": "consent_required",
                "message": (
                    "Permission is required before "
                    "saving this preference."
                )
            }

        # Normalise preference key and value
        key = key.strip().lower()
        value = value.strip().lower()

        # Validate supported preferences
        if (
            key not in ALLOWED_PREFERENCES
            or value not in ALLOWED_PREFERENCES[key]
        ):

            return {
                "agent": "memory",
                "status": "invalid_preference",
                "message": (
                    "This preference is not supported."
                )
            }

        # Persist the authorised preference
        repository.save_preference(
            user_id=user_id,
            key=key,
            value=value
        )

        return {
            "agent": "memory",
            "status": "completed",
            "message": "Preference saved successfully."
        }

    # ========================================================
    # 5. Retrieve long-term user preferences
    # ========================================================

    def get_preferences(self, user_id: str):
        """Retrieve the saved preferences of a user."""

        return repository.get_preferences(
            user_id=user_id
        )

    # ========================================================
    # 6. Combine short-term and long-term memory
    # ========================================================

    def get_context(
        self,
        user_id: str,
        session_id: str
    ):
        """Combine conversation history and user preferences."""

        history = self.get_history(
            user_id=user_id,
            session_id=session_id
        )

        preferences = self.get_preferences(
            user_id=user_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "conversation_history": history,
            "user_preferences": preferences
        }

    # ========================================================
    # 7. Format memory context for specialised agents
    # ========================================================

    def format_context(
        self,
        user_id: str,
        session_id: str
    ):
        """Serialise authorised memory context into JSON."""

        context = self.get_context(
            user_id=user_id,
            session_id=session_id
        )

        return json.dumps(
            {
                "conversation_history":
                    context["conversation_history"],
                "user_preferences":
                    context["user_preferences"]
            },
            ensure_ascii=False,
            indent=2
        )

    # ========================================================
    # 8. Delete a saved user preference
    # ========================================================

    def forget_preference(
        self,
        user_id: str,
        key: str
    ):
        """Remove a saved preference belonging to the user."""

        deleted = repository.delete_preference(
            user_id=user_id,
            key=key.strip().lower()
        )

        return {
            "agent": "memory",
            "status": (
                "completed" if deleted
                else "not_found"
            )
        }

    # ========================================================
    # 9. Clear short-term conversation memory
    # ========================================================

    def clear_conversation(
        self,
        user_id: str,
        session_id: str
    ):
        """Clear messages without deleting the session itself."""

        deleted_count = repository.clear_history(
            user_id=user_id,
            session_id=session_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "deleted_messages": deleted_count
        }

    # ========================================================
    # 10. Delete an authorised conversation session
    # ========================================================

    def delete_conversation(
        self,
        user_id: str,
        session_id: str
    ):
        """Delete a conversation after repository ownership checks."""

        repository.delete_session(
            user_id=user_id,
            session_id=session_id
        )

        return {
            "agent": "memory",
            "status": "completed"
        }


# ============================================================
# Shared Memory Agent instance
# ============================================================

memory_agent = MemoryAgent()
