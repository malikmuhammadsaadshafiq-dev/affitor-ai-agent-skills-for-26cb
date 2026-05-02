from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from api.database import get_db
from api.models import Run
from api.schemas import RunOut
from api.auth import get_current_user

router = APIRouter(prefix="/api/runs", tags=["runs"])


@router.get("", response_model=list[RunOut])
async def get_runs(
    db: AsyncSession = Depends(get_db),
    user=Depends(get_current_user),
):
    result = await db.execute(
        select(Run)
        .where(Run.user_id == user["id"])
        .order_by(Run.created_at.desc())
        .limit(100)
    )
    return result.scalars().all()


@router.post("/{run_id}/favorite", response_model=RunOut)
async def toggle_favorite(
    run_id: int,
    db: AsyncSession = Depends(get_db),
    user=Depends(get_current_user),
):
    run = await db.scalar(
        select(Run).where(Run.id == run_id, Run.user_id == user["id"])
    )
    if not run:
        raise HTTPException(status_code=404, detail="Run not found")
    run.favorited = not run.favorited
    await db.commit()
    await db.refresh(run)
    return run
