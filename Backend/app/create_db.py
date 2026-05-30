import asyncio

from app.db import engine, Base
from app.models.agent import Agent

async def init():

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

asyncio.run(init())