"""Creating Database Connection"""

import os

from dotenv import load_dotenv

from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker #creates db sessions. A session is used to: insert, fetch, update and delete data. think of it as - temporaary connection for executing DB operations
from sqlalchemy.orm import declarative_base

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

engine = create_async_engine(DATABASE_URL) #creates the main database connection engine - main bridge between app and database
#engine : manages DB connections, connection pooling, executes queries, handles async communication

SessionLocal = async_sessionmaker(
    bind=engine, #attaches session to the database engine means use engine to talk to DB
    expire_on_commit=False #prevents object data from disappearing after commit
) #creates reusable DB sessions

Base = declarative_base() #creates the parent class for all models for ex: class Agent(Base):
#this allows SQLAlchemy to: detect  tables, generate schema, and create tables automatically