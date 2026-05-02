from fastapi import APIRouter, Depends, Request, HTTPException
from fastapi.responses import RedirectResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from api.database import get_db
from api.models import AffiliateLink, Click, Conversion
from api.schemas import ClickRequest, ConversionCreate

router = APIRouter(prefix="/api/tracking", tags=["tracking"])


@router.post("/click")
async def log_click(
    body: ClickRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    link = await db.scalar(
        select(AffiliateLink).where(AffiliateLink.slug == body.link_slug)
    )
    if not link:
        raise HTTPException(status_code=404, detail="Affiliate link not found")

    click = Click(
        link_id=link.id,
        ip=request.client.host if request.client else "",
        ua=request.headers.get("user-agent", ""),
        referrer=request.headers.get("referer", ""),
    )
    db.add(click)
    await db.commit()
    await db.refresh(click)

    return RedirectResponse(url=link.target_url, status_code=302)


@router.post("/conversion")
async def log_conversion(
    body: ConversionCreate,
    db: AsyncSession = Depends(get_db),
):
    click = await db.scalar(select(Click).where(Click.id == body.click_id))
    if not click:
        raise HTTPException(status_code=404, detail="Click not found")

    conversion = Conversion(click_id=body.click_id, amount=body.amount)
    db.add(conversion)
    await db.commit()
    await db.refresh(conversion)
    return {"id": conversion.id, "click_id": conversion.click_id, "amount": conversion.amount}
