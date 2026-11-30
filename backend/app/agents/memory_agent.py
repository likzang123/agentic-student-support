
import json

from backend.app.config import settings

from backend.app.database import repository


# Supported non-sensitive preferences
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


class MemoryAgent:

    # Create a conversation session
    def start_session(self, user_id: str):

        session_id = repository.create_session(
            user_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "user_id": user_id,
            "session_id": session_id
        }

    # Store conversation message
    def store_message(
        self,
        user_id: str,
        session_id: str,
        role: str,
        content: str
    ):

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

    # Retrieve short-term memory
    def get_history(
        self,
        user_id: str,
        session_id: str
    ):

        return repository.get_recent_messages(
            user_id=user_id,
            session_id=session_id,
            limit=settings.memory_history_limit
        )

    # Save authorised long-term preference
    def remember_preference(
        self,
        user_id: str,
        key: str,
        value: str,
        consent: bool = False
    ):

        if consent is not True:

            return {
                "agent": "memory",
                "status": "consent_required",
                "message": (
                    "Permission is required before "
                    "saving this preference."
                )
            }

        key = key.strip().lower()
        value = value.strip().lower()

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

    # Retrieve long-term preferences
    def get_preferences(self, user_id: str):

        return repository.get_preferences(
            user_id
        )

    # Combine short-term and long-term memory
    def get_context(
        self,
        user_id: str,
        session_id: str
    ):

        history = self.get_history(
            user_id,
            session_id
        )

        preferences = self.get_preferences(
            user_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "conversation_history": history,
            "user_preferences": preferences
        }

    # Format memory for other agents
    def format_context(
        self,
        user_id: str,
        session_id: str
    ):

        context = self.get_context(
            user_id,
            session_id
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

    # Delete a saved preference
    def forget_preference(
        self,
        user_id: str,
        key: str
    ):

        deleted = repository.delete_preference(
            user_id,
            key.strip().lower()
        )

        return {
            "agent": "memory",
            "status": (
                "completed" if deleted
                else "not_found"
            )
        }

    # Clear short-term memory
    def clear_conversation(
        self,
        user_id: str,
        session_id: str
    ):

        deleted_count = repository.clear_history(
            user_id,
            session_id
        )

        return {
            "agent": "memory",
            "status": "completed",
            "deleted_messages": deleted_count
        }

    # Delete conversation session
    def delete_conversation(
        self,
        user_id: str,
        session_id: str
    ):

        repository.delete_session(
            user_id,
            session_id
        )

        return {
            "agent": "memory",
            "status": "completed"
        }


# Shared Memory Agent instance
memory_agent = MemoryAgent()
