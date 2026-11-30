
from uuid import uuid4

from sqlalchemy import select, delete

from backend.app.database.connection import SessionLocal

from backend.app.database.models import (
    User,
    ConversationSession,
    Message,
    UserPreference
)


# Create user if not already registered
def create_user(user_id: str):

    if not user_id.strip():
        raise ValueError("User ID cannot be empty.")

    with SessionLocal.begin() as db:

        user = db.get(User, user_id)

        if user is None:

            user = User(user_id=user_id)
            db.add(user)

    return user_id


# Create a new conversation session
def create_session(user_id: str):

    create_user(user_id)

    session_id = str(uuid4())

    with SessionLocal.begin() as db:

        session = ConversationSession(
            session_id=session_id,
            user_id=user_id
        )

        db.add(session)

    return session_id


# Verify session ownership
def verify_session_owner(db, user_id, session_id):

    session = db.get(
        ConversationSession,
        session_id
    )

    if session is None:

        raise ValueError("Session does not exist.")

    if session.user_id != user_id:

        raise PermissionError(
            "Access to this session is denied."
        )

    return session


# Save a conversation message
def save_message(
    user_id: str,
    session_id: str,
    role: str,
    content: str
):

    if role not in ("user", "assistant"):

        raise ValueError("Invalid message role.")

    if not content.strip():

        raise ValueError("Message cannot be empty.")

    with SessionLocal.begin() as db:

        verify_session_owner(
            db,
            user_id,
            session_id
        )

        message = Message(
            session_id=session_id,
            role=role,
            content=content
        )

        db.add(message)


# Retrieve recent conversation history
def get_recent_messages(
    user_id: str,
    session_id: str,
    limit: int = 10
):

    if limit < 1:

        raise ValueError("Limit must be positive.")

    with SessionLocal() as db:

        verify_session_owner(
            db,
            user_id,
            session_id
        )

        statement = (
            select(Message)
            .where(Message.session_id == session_id)
            .order_by(Message.message_id.desc())
            .limit(limit)
        )

        messages = db.scalars(statement).all()

        # Restore chronological order
        messages = list(reversed(messages))

        return [
            {
                "role": message.role,
                "content": message.content
            }
            for message in messages
        ]


# Save or update a user preference
def save_preference(
    user_id: str,
    key: str,
    value: str
):

    create_user(user_id)

    with SessionLocal.begin() as db:

        statement = select(UserPreference).where(
            UserPreference.user_id == user_id,
            UserPreference.preference_key == key
        )

        preference = db.scalar(statement)

        if preference is None:

            preference = UserPreference(
                user_id=user_id,
                preference_key=key,
                preference_value=value
            )

            db.add(preference)

        else:

            preference.preference_value = value


# Retrieve user preferences
def get_preferences(user_id: str):

    with SessionLocal() as db:

        statement = select(UserPreference).where(
            UserPreference.user_id == user_id
        )

        preferences = db.scalars(statement).all()

        return {
            preference.preference_key:
            preference.preference_value
            for preference in preferences
        }


# Delete a specific user preference
def delete_preference(
    user_id: str,
    key: str
):

    with SessionLocal.begin() as db:

        statement = delete(UserPreference).where(
            UserPreference.user_id == user_id,
            UserPreference.preference_key == key
        )

        result = db.execute(statement)

        return result.rowcount > 0


# Clear conversation history
def clear_history(
    user_id: str,
    session_id: str
):

    with SessionLocal.begin() as db:

        verify_session_owner(
            db,
            user_id,
            session_id
        )

        statement = delete(Message).where(
            Message.session_id == session_id
        )

        result = db.execute(statement)

        return result.rowcount


# Delete an entire user session
def delete_session(
    user_id: str,
    session_id: str
):

    with SessionLocal.begin() as db:

        session = verify_session_owner(
            db,
            user_id,
            session_id
        )

        db.delete(session)
