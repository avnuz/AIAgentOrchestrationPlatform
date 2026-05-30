from sqlalchemy import Column, Integer, String, Text, Boolean
from app.db import Base

class Agent(Base):

    __tablename__ = "agents"

    id  = Column(Integer, primary_key=True)
    name = Column(String)
    role = Column(String)
    system_prompt =  Column(Text)
    model = Column(String)
    memory_enabled = Column(Boolean, default=True)