from sqlalchemy import select
from api.database import SessionLocal
from api.models import Skill
from api.seed_research import RESEARCH_SKILLS
from api.seed_content import CONTENT_SKILLS
from api.seed_optimization import OPTIMIZATION_SKILLS
from api.seed_tracking import TRACKING_SKILLS
from api.seed_compliance import COMPLIANCE_SKILLS

ALL_SKILLS = (
    RESEARCH_SKILLS
    + CONTENT_SKILLS
    + OPTIMIZATION_SKILLS
    + TRACKING_SKILLS
    + COMPLIANCE_SKILLS
)


async def seed_skills() -> None:
    """Idempotent seed: insert only missing skills."""
    async with SessionLocal() as db:
        for skill_data in ALL_SKILLS:
            existing = await db.scalar(
                select(Skill).where(Skill.slug == skill_data["slug"])
            )
            if not existing:
                db.add(Skill(**skill_data))
        await db.commit()
