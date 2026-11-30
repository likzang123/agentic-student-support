
from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from backend.app.config import settings


# Create database engine
engine = create_engine(
    settings.database_url,
    connect_args={"check_same_thread": False}
)


# Enable SQLite foreign key constraints
@event.listens_for(engine, "connect")
def enable_foreign_keys(dbapi_connection, connection_record):

    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA foreign_keys=ON")
    cursor.close()


# Create database session factory
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    expire_on_commit=False
)


# Base class for database models
class Base(DeclarativeBase):
    pass


# Initialise database tables
def init_database():

    from backend.app.database import models

    Base.metadata.create_all(bind=engine)
