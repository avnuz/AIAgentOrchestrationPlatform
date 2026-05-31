from fastapi import APIRouter
from sqlalchemy import select
from fastapi import HTTPException

from app.db import SessionLocal
from app.models.agent import Agent


router = APIRouter(prefix="/agents")

@router.post("")
async def create_agent(payload: dict):

    async with SessionLocal() as session:

        agent = Agent(
            name=payload["name"],
            role=payload["role"],
            system_prompt=payload["system_prompt"],
            model=payload["model"]
        )

        session.add(agent)

        await session.commit()

        return {
            "message": "Agent created"
        }
    
@router.get("")
async def get_agents():

    async with SessionLocal() as session:

        result = await session.execute(
            select(Agent)
        )

        agents = result.scalars().all()

        return agents
    


@router.get("/{id}")
async def get_agent_by_id(id: int):

    async with SessionLocal() as session:

        agent = await session.get(Agent, id)

        if not agent:
            raise HTTPException(
                status_code=404,
                detail="Agent not found"
            )

        return agent