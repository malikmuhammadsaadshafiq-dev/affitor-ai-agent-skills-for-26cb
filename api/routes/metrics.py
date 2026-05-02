from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from api.database import get_db
from api.models import Click, Conversion, AffiliateLink
from api.schemas import MetricsOut
from api.auth import get_current_user

router = APIRouter(prefix="/api/metrics", tags=["metrics"])


@router.get("", response_model=MetricsOut)
async def get_metrics(
    db: AsyncSession = Depends(get_db),
    user=Depends(get_current_user),
):
    link_ids_result = await db.execute(
        select(AffiliateLink.id).where(AffiliateLink.user_id == user["id"])
    )
    link_ids = [row[0] for row in link_ids_result.all()]

    if not link_ids:
        return MetricsOut(total_clicks=0, total_conversions=0, total_revenue=0.0, epc=0.0)

    total_clicks = await db.scalar(
        select(func.count(Click.id)).where(Click.link_id.in_(link_ids))
    ) or 0

    conv_row = (
        await db.execute(
            select(func.count(Conversion.id), func.coalesce(func.sum(Conversion.amount), 0.0))
            .join(Click, Conversion.click_id == Click.id)
            .where(Click.link_id.in_(link_ids))
        )
    ).one()

    total_conv = conv_row[0] or 0
    total_rev = float(conv_row[1] or 0.0)
    epc = round(total_rev / total_clicks, 4) if total_clicks > 0 else 0.0

    return MetricsOut(
        total_clicks=total_clicks,
        total_conversions=total_conv,
        total_revenue=total_rev,
        epc=epc,
    )
