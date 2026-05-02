import json
from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from api.database import get_db, SessionLocal
from api.models import Skill, Run
from api.schemas import SkillOut, SkillDetail, SkillRunRequest
from api.auth import get_optional_user
from api.llm import stream_skill

router = APIRouter(prefix="/api/skills", tags=["skills"])


@router.get("", response_model=list[SkillOut])
async def list_skills(
    category: str | None = Query(None),
    tag: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    q = select(Skill).order_by(Skill.category, Skill.name)
    if category:
        q = q.where(Skill.category == category)
    if tag:
        q = q.where(Skill.tags.contains(tag))
    result = await db.execute(q)
    return result.scalars().all()


@router.get("/{slug}", response_model=SkillDetail)
async def get_skill(slug: str, db: AsyncSession = Depends(get_db)):
    skill = await db.scalar(select(Skill).where(Skill.slug == slug))
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    return skill


@router.post("/{slug}/run")
async def run_skill(
    slug: str,
    body: SkillRunRequest,
    db: AsyncSession = Depends(get_db),
    user=Depends(get_optional_user),
):
    skill = await db.scalar(select(Skill).where(Skill.slug == slug))
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")

    try:
        prompt = skill.prompt_template.format(**body.inputs) if body.inputs else skill.prompt_template
    except (KeyError, ValueError):
        prompt = f"{skill.prompt_template}\n\nUser context: {json.dumps(body.inputs)}"

    skill_id = skill.id
    user_id = user["id"] if user else None
    inputs_str = json.dumps(body.inputs)

    async def sse_generator():
        collected: list[str] = []
        yield "data: [START]\n\n"
        try:
            async for chunk in stream_skill(prompt):
                collected.append(chunk)
                safe = chunk.replace("\n", "\\n")
                yield f"data: {safe}\n\n"
        except Exception as e:
            yield f"data: [ERROR] {str(e)}\n\n"
        yield "data: [DONE]\n\n"
        async with SessionLocal() as save_db:
            save_db.add(Run(
                user_id=user_id,
                skill_id=skill_id,
                inputs_json=inputs_str,
                output_text="".join(collected),
            ))
            await save_db.commit()

    return StreamingResponse(sse_generator(), media_type="text/event-stream")
