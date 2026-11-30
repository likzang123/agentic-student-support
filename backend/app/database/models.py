
from datetime import datetime, timezone

from sqlalchemy import (
    String,
    Text,
    Integer,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    CheckConstraint
)

from sqlalchemy.orm import Mapped, mapped_column

from backend.app.database.connection import Base


def utc_now():

    return datetime.now(timezone.utc)


# User table
class User(Base):

    __tablename__ = "users"

    user_id: Mapped[str] = mapped_column(
        String(100),
        primary_key=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now
    )


# Conversation session table
class ConversationSession(Base):

    __tablename__ = "sessions"

    session_id: Mapped[str] = mapped_column(
        String(100),
        primary_key=True
    )

    user_id: Mapped[str] = mapped_column(
        ForeignKey(
            "users.user_id",
            ondelete="CASCADE"
        ),
        index=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now
    )


# Conversation message table
class Message(Base):

    __tablename__ = "messages"

    __table_args__ = (
        CheckConstraint(
            "role IN ('user', 'assistant')",
            name="valid_message_role"
        ),
    )

    message_id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    session_id: Mapped[str] = mapped_column(
        ForeignKey(
            "sessions.session_id",
            ondelete="CASCADE"
        ),
        index=True
    )

    role: Mapped[str] = mapped_column(
        String(20)
    )

    content: Mapped[str] = mapped_column(
        Text
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now
    )


# Long-term preference table
class UserPreference(Base):

    __tablename__ = "preferences"

    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "preference_key",
            name="unique_user_preference"
        ),
    )

    preference_id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    user_id: Mapped[str] = mapped_column(
        ForeignKey(
            "users.user_id",
            ondelete="CASCADE"
        ),
        index=True
    )

    preference_key: Mapped[str] = mapped_column(
        String(100)
    )

    preference_value: Mapped[str] = mapped_column(
        Text
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=utc_now,
        onupdate=utc_now
    )
